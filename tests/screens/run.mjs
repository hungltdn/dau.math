// Opens every screen at phone and tablet sizes and fails when something overlaps, is covered or is cut off.
//   node run.mjs                       all screens, all sizes
//   node run.mjs --size iphone-11      one size (comma separated for more)
//   node run.mjs --only "quà"          screens whose name matches
//   node run.mjs --no-travel           without the world for 11 to 14 (--only "du lịch" --no-questions for only that)
//   node run.mjs --part 1/4            a quarter of the questions and lessons, to run four at the same time
//   node run.mjs --shots out           also save a picture of every screen
import fs from 'node:fs';
import path from 'node:path';
import { serve, browser, audit, SIZES } from './lib.mjs';
import { screens, questions, trips, student, seed, allow } from './screens.mjs';

const arg = n => { const i = process.argv.indexOf('--' + n); return i < 0 ? '' : process.argv[i + 1] || ''; };
const sizes = arg('size') ? arg('size').split(',') : Object.keys(SIZES), only = arg('only') && new RegExp(arg('only'), 'i'), shots = arg('shots'), part = arg('part') && arg('part').split('/').map(Number);
sizes.forEach(s => { if (!SIZES[s]) { console.error(`No size "${s}". Known: ${Object.keys(SIZES).join(', ')}`); process.exit(2); } });
const QUESTION_SIZES = ['iphone-se', 'iphone-11', 'ipad-mini', 'iphone-se-ngang', 'ipad-mini-ngang', 'tivi'];
if (shots) fs.mkdirSync(shots, { recursive: true });

const srv = await serve(), br = await browser(), problems = [], failed = []; let done = 0, texts = 0;
async function page(size, o = {}) {
  const [w, h, t, r, b, l] = SIZES[size];
  const cx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' });
  const p = await cx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(String(e.message || e)));
  const c = await cx.newCDPSession(p); await c.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: t, right: r, bottom: b, left: l, topMax: t, rightMax: r, bottomMax: b, leftMax: l } });
  const s = o.travel ? student('hoi-an') : o.fresh ? {} : seed(); if (o.family) s['dd-fam'] = 'ABCDEFGHJKMN';
  await p.addInitScript(s => { if (window.top === window && !sessionStorage.seeded) { sessionStorage.seeded = 1; for (const k in s) localStorage.setItem(k, k === 'dd-fam' ? JSON.stringify(s[k]) : JSON.stringify(s[k])); } }, s);
  /* no graphics card here: painting the 3D worlds would take most of the time, and the check reads the texts and buttons over them */
  if (!shots || o.flat) await p.addInitScript(() => { for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) if (C) for (const f of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements']) if (C.prototype[f]) C.prototype[f] = () => {}; });
  await p.goto(srv.url + (size === 'tivi' ? '?tv' : '')); await p.waitForFunction('!!window.__t'); await p.evaluate('document.fonts.ready');
  if (!o.intro) { await p.evaluate(`document.querySelector('#introGo').click()`); await p.waitForFunction(`!document.querySelector('#intro')`, null, { timeout: 20000 }); await p.waitForFunction('window.__t.m3Ready', null, { timeout: 60000 }); }
  return p;
}
const RESET = `(()=>{try{ddLand.close()}catch(e){}try{window.ddKP&&ddKP.isOpen&&ddKP.close()}catch(e){}closeModal();const n=document.querySelector('#nhap');n&&n.classList.remove('on');document.querySelector('#dance').hidden||document.querySelector('#dance').click();window.__t.P=null;closeOv();document.querySelector('#toast').classList.remove('on');const s=${JSON.stringify({})};})()`;
async function one(p, size, [name, go]) {
  let where = p; const t0 = Date.now();
  try {
    const f = await go(p); if (f && f.evaluate) where = f;
    /* let every movement that has an end come to its end */
    await where.evaluate(() => Promise.race([Promise.all(document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().endTime < 1e5).map(a => a.finished.catch(() => 0))), new Promise(r => setTimeout(r, 5000))]).then(() => new Promise(r => requestAnimationFrame(() => r()))));
    const r = await where.evaluate(audit, allow); texts += r.n; done++;
    if (process.argv.includes('--debug')) console.error(size, name, r.root, r.n, Date.now() - t0 + ' ms');
    if (!r.n) failed.push(`${size} · ${name}: nothing to read on this screen`);
    r.bad.forEach(b => problems.push({ size, name, ...b }));
    if (p.errors.length) { failed.push(`${size} · ${name}: ${[...new Set(p.errors)].join(' | ')}`); p.errors = []; }
    if (shots) await p.screenshot({ path: path.join(shots, `${size}__${name.replace(/[^\p{L}\p{N}]+/gu, '-')}.png`) });
  } catch (e) { failed.push(`${size} · ${name}: ${String(e.message || e).split('\n')[0]}`); }
}
async function size(sz) {
  const pick = L => L.filter(s => !only || only.test(s[0]));
  for (const s of pick(screens.filter(s => s[2]))) { const p = await page(sz, s[2]); await one(p, sz, s); await p.context().close(); }
  const L = pick(screens.filter(s => !s[2])); let p = null;
  if (L.length) p = await page(sz);
  const sd = seed();
  for (const s of L) { await p.evaluate(([r, sd]) => { eval(r); for (const k of ['dd2-gifts', 'dd2-rw', 'dd2-tests', 'ddp-placed']) localStorage.setItem(k, JSON.stringify(sd[k])); }, [RESET, sd]).catch(() => {}); await p.waitForTimeout(450); await one(p, sz, s); }
  if (p) await p.context().close();
  if (QUESTION_SIZES.includes(sz) && !process.argv.includes('--no-questions')) { p = await page(sz); const Q = pick(questions(await p.evaluate('Object.keys(__t.G)'), await p.evaluate(`Object.values(ddBai.ds().reduce((o,k)=>{const d=ddBai.get(k);if(d.day&&!o[d.ho])o[d.ho]=[k,d.day(d.vd?d.vd():null).length];return o},{}))`))).filter((_, i) => !part || i % part[1] === part[0] - 1); /* away from the map, so that nothing is painted behind the questions */ await p.evaluate(`go('quest',true)`); for (const q of Q) { await p.evaluate(`closeModal();window.__t.P=null`); await one(p, sz, q); } await p.context().close(); }
  const R = process.argv.includes('--no-travel') || sz === 'tivi' ? [] : pick(trips()); if (R.length) { p = await page(sz, { travel: true, intro: true }); for (const t of R) await one(p, sz, t); await p.context().close(); }
}
const queue = [...sizes], n = Math.min(+arg('jobs') || 4, queue.length);
await Promise.all(Array.from({ length: n }, async () => { while (queue.length) { const s = queue.shift(), t = Date.now(); await size(s); console.error(`${s}: done in ${Math.round((Date.now() - t) / 1000)} s`); } }));
await br.close(); srv.close();

const by = new Map(); problems.forEach(p => { const k = `${p.rule}\t${p.what}\t${p.by}`; (by.get(k) || by.set(k, []).get(k)).push(p); });
for (const [k, L] of [...by].sort((a, b) => b[1].length - a[1].length)) { const [rule, what, b] = k.split('\t'); console.log(`\n${rule.toUpperCase()}  ${what}${b ? `\n   by ${b}` : ''}${L[0].px !== '' ? `\n   up to ${Math.max(...L.map(x => +x.px || 0))}px` : ''}\n   ${[...new Set(L.map(x => x.size))].join(', ')}\n   ${[...new Set(L.map(x => x.name))].slice(0, 6).join(' | ')}${new Set(L.map(x => x.name)).size > 6 ? ' | …' : ''}`); }
failed.forEach(f => console.log('\nCOULD NOT CHECK  ' + f));
console.log(`\n${done} screens, ${texts} texts and buttons checked at ${sizes.length} sizes: ${by.size} problems, ${failed.length} not checked.`);
if (arg('json')) fs.writeFileSync(arg('json'), JSON.stringify(problems));
process.exit(by.size || failed.length ? 1 : 0);
