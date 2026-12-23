// Lessons, hints and the way: rules every kind of question must keep.   node bai.mjs
//  - the first two hints and their pictures never hold the answer; the worked example has another answer
//  - every sentence a child hears is in the recorded voice (words missing there are listed)
//  - the way through the map never moves stars, steps back when it is hard and skips what is solid
import { serve, browser } from './lib.mjs';
const srv = await serve(), br = await browser(), p = await (await br.newContext({ serviceWorkers: 'block' })).newPage(), bad = [];
p.on('pageerror', e => bad.push('page error: ' + e.message));
await p.goto(srv.url); await p.waitForFunction('!!window.__t');
const N = +(process.argv[2] || 200);
const r = await p.evaluate(N => {
  const { G } = window.__t, out = [], miss = {}, leak = {}, text = h => { const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('.clk,.nts,.shp,.bh-dg em').forEach(e => e.remove()); return [...d.querySelectorAll('text,b,span,p,mark,i,em')].filter(e => !e.children.length).map(e => e.textContent).join(' | ') + ' | ' + d.textContent; };
  const nums = s => (String(s).match(/\d+/g) || []).map(Number), hear = (k, t) => { if (!t) { out.push(k + ': a step without words'); return; } if (/undefined|NaN|null/.test(t)) out.push(`${k}: "${t}"`); for (const w of ddBai.thieu(t)) (miss[w] = miss[w] || new Set()).add(k); };
  let n = 0;
  for (const k of ddBai.ds()) {
    const d = ddBai.get(k); if (!d.lop || !d.cd || !d.yc && !d.cu) out.push(k + ': grade, topic or requirement missing');
    d.nen.forEach(x => { if (!ddBai.get(x)) out.push(`${k}: comes after ${x}, which does not exist`); });
    for (let i = 0; i < N; i++) {
      const q = G[k](); n++; if (q.k !== k) out.push(k + ': wrong key in the question'); if (JSON.stringify(JSON.parse(JSON.stringify(q))) !== JSON.stringify(q)) out.push(k + ': the question does not survive saving');
      if (!ddBai.dung(q, JSON.parse(JSON.stringify(q.ans)))) out.push(k + ': its own answer is refused');
      const P = ddBai.parts(q), a = ddBai.dap(q), known = nums([q.expr, q.story, q.say, q.hoi, q.t, (q.choice || []).join(' ')].join(' ')), own = nums(a).filter(v => !known.includes(v));
      if (!P.dau && i === 0) out.push(k + ': no second hint');
      for (const [nm, s] of [['hint 1', P.xem], ['hint 2', P.dau]]) if (s) { hear(k, s.say); const said = nums(s.say), seen = nums(text(s.h)); if (/undefined|NaN/.test(s.h)) out.push(`${k}: ${nm} has a broken picture`);
        /* counting up to the answer's neighbours is fine, the answer itself is not */
        for (const v of own) if (typeof q.ans === 'number' && v === q.ans && !d.fig && (said.includes(v) || seen.includes(v))) (leak[k + ': ' + nm] = leak[k + ': ' + nm] || []).push(`holds the answer ${a}: "${s.say}" [${seen}] for ${ddBai.tit(q).slice(0, 80)}`);
        if (typeof q.ans !== 'number' && q.chon && new RegExp('(^|[^\\p{L}])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'iu').test(s.say) && !new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(q.say + q.hoi + q.expr)) out.push(`${k}: ${nm} says the answer "${a}": "${s.say}"`); }
      P.giai.forEach(s => hear(k, s.say)); const last = P.giai[P.giai.length - 1]; if (typeof q.ans === 'number' && !q.choice && !q.chon && !nums(last.say).includes(q.ans)) out.push(`${k}: the solution does not end with the answer ${q.ans}: "${last.say}"`);
      if (i < 20) { const m = ddBai.mau(q); if (JSON.stringify(m) === JSON.stringify(q)) out.push(k + ': the worked example is the question itself'); }
      if (typeof q.ans === 'number') for (const v of [q.ans + 1, q.ans - 1, q.ans + 10, 0, 7]) if (v !== q.ans && v >= 0) { const t = ddBai.loi(q, v); if (t) { hear(k, t); if (own.includes(q.ans) && nums(t).includes(q.ans)) out.push(`${k}: the reply to ${v} gives the answer: ${t}`); } }
      if (q.say) hear(k, q.say); if (q.story) hear(k, q.story);
    }
    if (typeof d.day === 'function') { const L = d.day(d.vd ? d.vd() : null); if (L.length < 2 || L.length > 5) out.push(k + ': a lesson of ' + L.length + ' steps'); L.forEach(s => { if (s.say) hear(k, s.say); for (let i = 0; i <= (s.cham || 0); i++) { const h = typeof s.h === 'function' ? s.h(i) : s.h; if (/undefined|NaN/.test(h)) out.push(`${k}: lesson picture ${i} is broken`); if (s.cham && i) hear(k, s.dem ? s.dem(i) : String(i)); } if (s.hoi) { hear(k, s.hoi.say); if (!s.hoi.chon.some(v => v === s.hoi.ans)) out.push(k + ': the check has no right answer'); } }); } else out.push(k + ': no lesson');
    hear(k, ddBai.ten(k) + '.');
  }
  /* the same number can turn up by chance (three groups, 12 on the clock); a real leak turns up often */
  for (const [w, L] of Object.entries(leak)) if (L.length > N * .22) out.push(`${w} ${L.length} of ${N} times ${L[0]}`);
  return { n, out: [...new Set(out)], miss: Object.fromEntries(Object.entries(miss).map(([w, s]) => [w, [...s].slice(0, 4).join(' ')])) };
}, N);
bad.push(...r.out);
/* the way */
const w = await p.evaluate(() => {
  const t = window.__t, out = [], nodes = t.NODES.map(n => ({ z: n.z, boss: n.boss })), ten = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], cu = lv => t.LEVELS[lv].s ? t.LEVELS[lv].s.map(s => ({ t: s[0], k: s[1].split(' ') })) : t.NBASE, go = o => ddBai.duong(Object.assign({ lv: 'de', nodes, stars: {}, cu: cu('de'), lt: {}, ten }, o));
  const put = (k, h, b = 0) => { const s = JSON.parse(localStorage.getItem('ddp-sk') || '{}'); s[k] = { b, l: '2026-01-01', d: '2026-01-02', h }; localStorage.setItem('ddp-sk', JSON.stringify(s)); const a = JSON.parse(localStorage.getItem('dd2-stats') || '{}'); a[k] = { t: h.length, w: [...h].filter(c => c !== '1').length }; localStorage.setItem('dd2-stats', JSON.stringify(a)); }, clear = () => ['ddp-sk', 'dd2-stats'].forEach(k => localStorage.removeItem(k));
  const is = (n, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) out.push(`${n}: got ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`); };
  clear(); let W = go({}); is('a new child starts with counting', W[0].k, ['e1']); is('length', W.length, 50); if (W.some(a => !a.k.length || !a.t)) out.push('a station teaches nothing');
  /* an old save: finished stations keep what they taught */
  const st = {}; for (let i = 0; i < 20; i++) st[i] = 2; W = go({ stars: st }); is('old stations unchanged', W.slice(0, 20).map(a => a.k), cu('de').slice(0, 20).map(a => a.k));
  if (['e1', 'e2', 'e3', 'e4', 'e5', 'e6'].includes(W[20].k.join())) out.push('an old child is sent back to ' + W[20].k);
  /* solid skills are passed over */
  put('e1', '11111111'); put('e2', '11111111'); W = go({}); if (W[0].k.some(k => /^e[12]$/.test(k))) out.push('solid skills still asked first: ' + W[0].k);
  /* too hard: one step back, then the same lesson again */
  clear(); put('e4', '0g0g00'); W = go({ stars: { 0: 2, 1: 2, 2: 2 }, lt: { 0: { k: ['e1'], t: 'a', x: 1 }, 1: { k: ['e2'], t: 'b', x: 1 }, 2: { k: ['e7'], t: 'c', x: 1 }, 3: { k: ['e4'], t: 'Cộng trong 10', f: 1 } } }); is('step back', [W[3].k, W[3].lui], [['e3'], 1]);
  put('e3', '1111'); W = go({ stars: { 0: 2, 1: 2, 2: 2, 3: 2 }, lt: { 0: { k: ['e1'], t: 'a', x: 1 }, 1: { k: ['e2'], t: 'b', x: 1 }, 2: { k: ['e7'], t: 'c', x: 1 }, 3: { k: ['e3'], t: 'Cộng trong 5', lui: 1, x: 1 } } }); if (W.slice(4, 12).every(a => !a.k.includes('e4'))) out.push('the hard lesson does not come back');
  /* the first try: children who can do everything up to rung n start right after it */
  clear(); const T = ['e2', 'e4', 'e6', 'e9', 'e11', 'v6', 's2', 'e12', 'e13', 'a1', 's3', 'v7', 'v9', 'n3', 'm2'], land = [];
  for (let c = -1; c < T.length; c++) { clear(); const s = ddBai.thu.moi(); while (!ddBai.thu.het(s)) ddBai.thu.ket(s, T.indexOf(ddBai.thu.ma(s)) <= c); const x = ddBai.thu.xong(s); land.push(`${c < 0 ? '-' : T[c]}>${s.lo < 0 ? '-' : T[s.lo]} (${s.n}) ${x.lv} ${x.t}`); if (Math.abs(s.lo - c) > 1) out.push('placement misses: ' + land[land.length - 1]); if (s.lo > c) out.push('placement too high: ' + land[land.length - 1]); }
  clear(); return { out, land };
});
bad.push(...w.out); console.log(w.land.join('\n'));
await br.close(); srv.close();
console.log(`\n${r.n} questions of ${'every'} kind. Words not in the recorded voice: ${Object.keys(r.miss).length}`); if (process.argv.includes('--tu')) console.log(Object.entries(r.miss).map(([w, k]) => `${w}  (${k})`).join('\n'));
const seen = {}; bad.filter(b => { const k = b.split(' ').slice(0, 5).join(' '); return !(seen[k] = (seen[k] || 0) + 1) || seen[k] < 3; }).forEach(b => console.log('PROBLEM  ' + b)); console.log(bad.length ? bad.length + ' problems' : 'no problems');
process.exit(bad.length ? 1 : 0);
