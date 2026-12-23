// Every new lesson kind of grades 1 and 2 (public/bai-them.js) on every screen size: the question, the question half done, the hints,
// the solution, every step of its lesson. Fails on overlaps, cut or covered parts, broken buttons and errors.
//   node bai-them.mjs [--size iphone-11,tivi] [--only l2_] [--shots out]
import fs from 'node:fs';
import path from 'node:path';
import { serve, browser, audit, SIZES } from './lib.mjs';
import { seed, allow } from './screens.mjs';
const arg = n => { const i = process.argv.indexOf('--' + n); return i < 0 ? '' : process.argv[i + 1] || ''; };
const sizes = arg('size') ? arg('size').split(',') : Object.keys(SIZES), shots = arg('shots'), only = new RegExp(arg('only') || '.');
if (shots) fs.mkdirSync(shots, { recursive: true });
const srv = await serve(), br = await browser(), bad = new Map(), scroll = new Map(); let n = 0;
const add = (m, k, sz) => { const o = bad.get(m) || bad.set(m, { k: new Set(), s: new Set() }).get(m); o.k.add(k); o.s.add(sz); };

/* ---------- these run in the page ---------- */
const start = ([k, fresh]) => {
  const sk = __t.store.get('ddp-sk', {}), st = __t.store.get('dd2-stats', {}), but = o => Object.fromEntries(Object.entries(o).filter(e => e[0] !== k));
  if (fresh) { __t.store.set('ddp-sk', but(sk)); __t.store.set('dd2-stats', but(st)); }
  startPlay(0, true); const P = __t.P; P.qs[0] = __t.G[k](); renderQ();
};
const below = () => { const e = document.querySelector('#ov'), q = [...document.querySelectorAll('#ov [data-bt=xong],#ov .choices button,#ov .pad button,#ov [data-bh=tiep],#ov [data-bh=lam]')].map(b => b.getBoundingClientRect().bottom); return Math.round(Math.max(0, ...q) + e.scrollTop - innerHeight); };
const press = () => { const g = document.querySelector('#bhRg'), L = [...g.querySelectorAll('[data-bt]:not([disabled])')].filter(b => b.dataset.bt !== 'xong'); if (!L.length) return null; const b = L[Math.floor(Math.random() * L.length)], was = g.innerHTML, id = b.dataset.bt; b.click(); return [id, was !== g.innerHTML]; };
const solution = i => { const s = ddBai.parts(__t.P.qs[0]).giai[i]; document.querySelector('#hintBox .bh-st').innerHTML = typeof s.h === 'function' ? s.h(s.cham || 0) : s.h; document.querySelector('#hintBox .bh-cap').textContent = s.say; };
const right = k => { startPlay(0, true); const P = __t.P; P.qs[0] = __t.G[k](); renderQ(); answer(P.qs[0].ans); return P.done && P.res[0].kq; };
const quiet = s => {
  if (!sessionStorage.seeded) { sessionStorage.seeded = 1; for (const k in s) localStorage.setItem(k, JSON.stringify(s[k])); }
  for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) if (C) for (const f of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements']) if (C.prototype[f]) C.prototype[f] = () => {};
};

async function run(sz) {
  const [w, h, t, r, b, l] = SIZES[sz], cx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'vi-VN' });
  const p = await cx.newPage(); let now = 'start'; p.on('pageerror', e => add('page error: ' + e.message, now, sz));
  const c = await cx.newCDPSession(p); await c.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: t, right: r, bottom: b, left: l, topMax: t, rightMax: r, bottomMax: b, leftMax: l } });
  await p.addInitScript(quiet, seed());
  await p.goto(srv.url + (sz === 'tivi' ? '?tv' : '')); await p.waitForFunction('!!window.__t'); await p.evaluate('document.fonts.ready');
  const tap = s => p.evaluate(s => document.querySelector(s).click(), s);
  await tap('#introGo'); await p.waitForFunction(`!document.querySelector('#intro')`, null, { timeout: 20000 });
  const keys = (await p.evaluate(() => ddBai.ds().filter(k => /^l[12]_/.test(k)))).filter(k => only.test(k));
  const look = async (name, k, shot) => {
    const o = await p.evaluate(below); if (o > 0) scroll.set(`${sz} ${k} ${name}`, o);
    if (shot && shots) await p.screenshot({ type: 'jpeg', quality: 55, path: path.join(shots, `${sz}__${k}__${name}.jpg`) });
    const a = await p.evaluate(audit, allow); n++;
    if (!a.n) add('nothing on the screen', k + ' ' + name, sz);
    a.bad.forEach(x => add(`${x.rule}: ${x.what}${x.by ? ' by ' + x.by : ''}`.replace(/\d+/g, '#'), k + ' ' + name, sz));
  };
  for (const k of keys) {
    now = k;
    try {
      /* the lesson, as a child who meets the kind for the first time */
      await p.evaluate(start, [k, true]);
      if (!await p.$('.bh-bai')) add('no lesson on the first meeting', k, sz);
      else for (let i = 0; i < 6 && await p.$('.bh-bai'); i++) {
        await look('bai' + (i + 1), k, true);
        for (let j = 0; j < 14 && await p.$('[data-bh=cham]'); j++) await tap('[data-bh=cham]');
        const x = await p.$$('[data-bhc]');
        if (x.length) { for (const e of x) { if (await p.$('[data-bh=tiep]')) break; await e.evaluate(e => e.click()); } await look('bai' + (i + 1) + 'x', k, false); }
        if (!await p.$('[data-bh=tiep]')) { add('the lesson cannot go on', k + ' step ' + (i + 1), sz); break; }
        await tap('[data-bh=tiep]'); await p.waitForTimeout(60);
      }
      /* the question, then the question half done */
      await p.waitForSelector('#qa', { timeout: 3000 }); await p.evaluate(() => document.querySelectorAll('.bub.on').forEach(e => e.classList.remove('on'))); await p.waitForTimeout(120); await look('cau', k, true);
      if (await p.$('#bhRg')) {
        let works = 0; for (let j = 0; j < 7; j++) { const x = await p.evaluate(press); if (!x) break; if (x[1]) works++; }
        if (!works) add('no button of the hands-on part does anything', k, sz);
        await look('dang-lam', k, true);
      }
      /* the three hints and every step of the solution */
      for (const [name, s] of [['goi1', '[data-a=hint]'], ['goi2', '[data-bh=them]'], ['goi3', '[data-bh=them]']]) { await tap(s); await p.waitForTimeout(40); await look(name, k, true); }
      await tap('[data-bh=lam]'); if (await p.$('.bh-goi')) add('the hint does not close', k, sz);
      await p.evaluate(() => { for (let i = 0; i < 3 && !__t.P.done; i++) answer(null); }); await p.waitForTimeout(60);
      /* the friend's words float over the top for two seconds: they must not lie on the question */
      await p.waitForTimeout(250); await look('loi-ban', k, true);
      await p.evaluate(() => document.querySelectorAll('.bub.on').forEach(e => e.classList.remove('on')));
      if (!await p.$('#hintBox .bh-gi')) { add('no solution after three misses', k, sz); continue; }
      const m = await p.evaluate(() => { stopAll(); return ddBai.parts(__t.P.qs[0]).giai.length; });
      for (let i = 0; i < m; i++) { await p.evaluate(solution, i); await look('giai' + (i + 1), k, i === m - 1); }
      const ok = await p.evaluate(right, k); if (ok !== '1') add('the right answer is not taken: ' + ok, k, sz);
    } catch (e) { add('stopped: ' + String(e.message).split('\n')[0], k, sz); }
  }
  await cx.close(); console.error(sz, 'done');
}
const Q = [...sizes];
await Promise.all([0, 1, 2, 3].map(async () => { while (Q.length) { const s = Q.shift(); try { await run(s); } catch (e) { add('size stopped: ' + e.message.split('\n')[0], '-', s); } } }));
await br.close(); srv.close();
for (const [m, o] of [...bad].sort((a, b) => b[1].k.size - a[1].k.size)) console.log(`${m}\n   ${[...o.s].join(', ')}\n   ${[...o.k].slice(0, 8).join(' | ')}${o.k.size > 8 ? ` … ${o.k.size}` : ''}`);
/* not an error: the child has to scroll to reach the button */
const by = {}; scroll.forEach((v, k) => { const [s, q, a] = k.split(' '), g = `${s} ${/^bai/.test(a) ? 'bài' : /^goi/.test(a) ? 'gợi ý' : 'câu'}`; (by[g] = by[g] || []).push([`${q}:${a}`, v]); });
for (const g in by) console.log(`SCROLL ${g} (${by[g].length}): ${by[g].sort((a, b) => b[1] - a[1]).slice(0, 14).map(x => x.join('+')).join(' ')}`);
console.log(`\n${n} screens checked at ${sizes.length} sizes: ${bad.size} problems.`);
process.exit(bad.size ? 1 : 0);
