// Test server, browser and the layout audit. Nothing in this folder is shipped: Cloudflare serves public/ only.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PUB = path.join(ROOT, 'public');
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', mp3: 'audio/mpeg', webmanifest: 'application/json' };

/* The app keeps its state in block-scoped variables. The server adds one line to the served copy so the
   check can reach them; the files in public/ are never changed. */
const HOOK = {
  'index.html': ['window.__t={G,CH,IT,NODES,NBASE,LEVELS,THEMES,PRO,store,toast,themeSheet,get P(){return P},set P(v){P=v},get ST(){return ST},set pg(v){pPg=v},get m3Ready(){return!!M3||m3Off}};', "\n}\n</script>\n<script>"],
  'hoc-toan.html': ['window.__t={G,LV,LES,store,get S(){return S},set S(v){S=v}};', '\n}\n</script>\n']
};
export function serve() {
  const srv = http.createServer((q, r) => {
    let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (p.startsWith('/api/')) { r.writeHead(200, { 'content-type': 'application/json' }); r.end('{"rev":0,"docs":{}}'); return; }
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(PUB, p);
    if (!f.startsWith(PUB) || !fs.existsSync(f) || p === '/sw.js') { r.writeHead(404); r.end(); return; }
    let b = fs.readFileSync(f);
    const h = HOOK[p.slice(1)];
    if (h) {
      const s = b.toString(), at = s.lastIndexOf(h[1]);
      if (at < 0) throw new Error(`tests/screens: the hook no longer fits public${p}; update HOOK in lib.mjs`);
      b = s.slice(0, at) + '\n' + h[0] + s.slice(at);
    }
    r.writeHead(200, { 'content-type': TYPES[p.split('.').pop()] || 'application/octet-stream' }); r.end(b);
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${srv.address().port}/`, close: () => srv.close() })));
}

/* A browser: $CHROME if set, else one downloaded once into the system's temp folder. */
const VER = '161.0.8219.4';
export async function browser() {
  let exe = process.env.CHROME;
  if (!exe) {
    const dir = path.join(os.tmpdir(), 'dau-chrome-' + VER);
    exe = path.join(dir, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
    if (!fs.existsSync(exe)) {
      fs.mkdirSync(dir, { recursive: true });
      const zip = path.join(dir, 'c.zip');
      execFileSync('curl', ['-fsSL', '-o', zip, `https://storage.googleapis.com/chrome-for-testing-public/${VER}/linux64/chrome-headless-shell-linux64.zip`]);
      execFileSync('unzip', ['-q', '-o', zip, '-d', dir]);
    }
  }
  return chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--hide-scrollbars'] });
}

/* name: width, height, notch insets (top, right, bottom, left) as the installed app sees them */
export const SIZES = {
  'iphone-se': [375, 667, 20, 0, 0, 0],
  'iphone-11': [414, 896, 48, 0, 34, 0],
  'iphone-15': [393, 852, 59, 0, 34, 0],
  'iphone-pro-max': [440, 956, 62, 0, 34, 0],
  'ipad-mini': [744, 1133, 24, 0, 20, 0],
  'ipad-pro': [1024, 1366, 24, 0, 20, 0],
  'iphone-se-ngang': [667, 375, 0, 0, 0, 0],
  'iphone-15-ngang': [852, 393, 0, 59, 21, 59],
  'ipad-mini-ngang': [1133, 744, 24, 0, 20, 0],
  'ipad-pro-ngang': [1366, 1024, 24, 0, 20, 0],
  /* a television: the page is laid out at 1280 x 720 and steered with a remote (public/tv.js) */
  'tivi': [1280, 720, 0, 0, 0, 0],
};

/* Runs in the page. Returns a list of {rule, what, by}. Every text and every button is scrolled to the middle
   of the screen (or as near as the page allows) and must then be readable:
   - outside: part of it is past the edge of the screen and no scrolling brings it back
   - cut: part of it is hidden by a box that does not scroll
   - spill: the letters run past the coloured box they are written in
   - covered: something opaque lies on top of it
   - hidden: nothing of it reaches the screen, though the page counts it as shown
   - overlap: another text or button is drawn through it
   - invisible: letters in the colour of the box behind them
   - floating: a pinned (position: fixed) element sits inside a scrolling page, the cause of the Dec 23 gift bug
   - wide: the page itself is wider than the screen */
export function audit(opt) {
  const out = [], W = innerWidth, H = innerHeight, skip = opt.skip || [];
  const scope = [...document.querySelectorAll('#dlHello,.ab,#khoi,#land,.s3-p,#dance:not([hidden]),#modal.open,#ageScr,.nhap.on,.nhap:not([hidden]),#ov.open,#intro')].filter(e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().height > 0);
  const order = ['khoi', 'land', 'dance', 'modal', 'ageScr', 'nhap', 'ov', 'intro'];
  const rank = e => { if (e.matches('.s3-p')) return -1; const i = order.indexOf(e.id || 'nhap'); return i < 0 ? 9 : i; };
  const root = scope.sort((a, b) => rank(a) - rank(b))[0] || document.body;
  const css = e => getComputedStyle(e);
  const name = e => { const t = (e.getAttribute && e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50); const c = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : ''; return `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${c}${t ? ` "${t}"` : ''}`; };
  const skipped = e => skip.some(s => e.closest(s));
  const seen = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true });
  const add = (rule, e, by, px) => out.push({ rule, what: name(e), by: by ? name(by) : '', px: px === undefined ? '' : Math.round(px) });
  const st = document.createElement('style'); st.textContent = '*{pointer-events:auto!important;scroll-behavior:auto!important}#fx,#snow{pointer-events:none!important}'; document.head.append(st);

  const items = [];
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode, e = n.parentElement;
    if (!n.data.trim() || !e || e.closest('svg,script,style,noscript,option,[hidden]') || !seen(e)) continue;
    items.push({ e, n, text: true });
  }
  root.querySelectorAll('button,input:not([type=file]),select,textarea,label.btn,.gt,.mec img').forEach(e => { if (seen(e) && !e.closest('[hidden]') && e.getBoundingClientRect().width > 0) items.push({ e, ctl: true }); });
  const rects = it => {
    if (!it.text) return [it.e.getBoundingClientRect()];
    const r = document.createRange(); r.selectNodeContents(it.n);
    /* the line box is taller than the letters: keep the part the letters fill */
    return [...r.getClientRects()].filter(q => q.width > 1 && q.height > 1).map(q => { const f = parseFloat(css(it.e).fontSize), c = (q.top + q.bottom) / 2, h = Math.min(q.height, f * .95); return new DOMRect(q.left, c - h / 2, q.width, h); });
  };
  const parentOf = e => { const p = css(e).position; return p === 'fixed' ? null : p === 'absolute' ? e.offsetParent || e.parentElement : e.parentElement; };
  const clips = e => { const L = []; for (let p = parentOf(e), c = e; p && p !== document.documentElement; c = p, p = parentOf(p)) { if (p === document.body) break; const s = css(p); if (s.overflowX !== 'visible' || s.overflowY !== 'visible') L.push([p, s.overflowX, s.overflowY]); } return L; };
  const scrolls = v => v === 'auto' || v === 'scroll';
  const paints = (e, x, y) => {
    if (/^(IMG|VIDEO|INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) return true;
    if (e.tagName === 'CANVAS') return e.id !== 'fx' && e.id !== 'snow';
    if (e instanceof SVGElement) return e.tagName !== 'svg';
    for (let p = e; p; p = p.parentElement) if (+css(p).opacity < .5) return false;
    const s = css(e), m = /rgba?\(([^)]+)\)/.exec(s.backgroundColor), a = m ? m[1].split(/[ ,/]+/).filter(Boolean) : [];
    return a.length && (a.length < 4 || +a[3] > .35) || s.backgroundImage !== 'none';
  };
  const pin = e => { for (let p = e; p && p !== document.body; p = p.parentElement) if (/fixed|sticky/.test(css(p).position) && !p.matches('.scr')) return p; return null; }; /* .scr: a whole page of the travel world, its list scrolls under the tab bar */
  const scroller = e => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (scrolls(css(p).overflowY) && p.scrollHeight > p.clientHeight + 1) return p; return null; };
  const rgb = v => { const m = /rgba?\(([^)]+)\)/.exec(v); return m && m[1].split(/[ ,/]+/).filter(Boolean).map(Number); };
  const lum = c => c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  /* letters in nearly the same colour as the plain box behind them; pictures and outlined letters are left out */
  const contrast = (e, q) => {
    const s = css(e), t = rgb(s.webkitTextFillColor || s.color); if (!t || !q || s.webkitTextStrokeWidth !== '0px' || s.textShadow !== 'none') return null;
    const L = document.elementsFromPoint(q.left + q.width / 2, q.top + q.height / 2), k = L.indexOf(e); if (k < 0) return null;
    for (const p of L.slice(k)) { const v = css(p), b = rgb(v.backgroundColor); if (v.backgroundImage !== 'none' || /^(CANVAS|IMG|VIDEO)$/.test(p.tagName) || p instanceof SVGElement) return null; if (b && b.length === 4 && b[3] > 0 && b[3] < .9) return null; if (b && (b.length < 4 || b[3] >= .9)) { const x = lum(t), y = lum(b); return [(Math.max(x, y) + .05) / (Math.min(x, y) + .05), p]; } }
    return null;
  };
  const same = (a, b) => (opt.unit || []).some(s => a.closest(s) && a.closest(s) === b.closest(s)) || a === b || a.contains(b) || b.contains(a) || (a.closest('button,label,select') && a.closest('button,label,select') === b.closest('button,label,select'));
  items.forEach(it => { it.pin = pin(it.e); });
  const keep = [scrollX, scrollY, ...[...document.querySelectorAll('*')].filter(e => e.scrollTop || e.scrollLeft).map(e => [e, e.scrollTop, e.scrollLeft])];

  if (document.documentElement.scrollWidth > W + 1) { const e = [...document.querySelectorAll('body *')].filter(seen).filter(e => css(e).position !== 'fixed').sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right).find((e, i, L) => Math.abs(e.getBoundingClientRect().right - L[0].getBoundingClientRect().right) < 1 && !e.children.length) || document.body; add('wide', e, null, document.documentElement.scrollWidth - W); }
  root.querySelectorAll('*').forEach(e => { if (css(e).position === 'fixed' && !skipped(e) && seen(e) && e !== root) { for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) if (p.id === 'sheet' || p.id === 'ov' || p.classList.contains('vw')) { if (!(opt.fixedOk || []).some(s => e.matches(s))) add('floating', e, p); break; } } });

  /* the pictures of the lessons: nothing may be drawn past the edge of the picture, nor past the panel it stands in (5: the line box of a number is taller than the number) */
  root.querySelectorAll('svg.bh-v').forEach(e => {
    if (!seen(e)) return; const v = e.viewBox.baseVal, b = e.getBBox(), px = Math.max(v.x - b.x, b.x + b.width - v.x - v.width, v.y - b.y, b.y + b.height - v.y - v.height), q = e.getBoundingClientRect(), h = e.parentElement.getBoundingClientRect();
    if (px > 5) add('drawn past the picture', e, null, px); if (Math.max(h.left - q.left, q.right - h.right) > 2) add('wider than its panel', e, null, Math.max(h.left - q.left, q.right - h.right));
  });
  for (const it of items) {
    if (skipped(it.e)) continue;
    const e = it.e, C = clips(e);
    const pinned = pin(e), box = scroller(e);
    let bad = null;
    /* a list may pass under the top bar: only what stays hidden wherever the list is scrolled counts */
    for (const shift of pinned === root && root !== document.body && !box ? [0] : [0, -.24, .24, -.14, .14, -.35, .35]) {
    e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); if (shift) { (box || document.scrollingElement).scrollTop += shift * H; }
    bad = null;
    for (const q of rects(it)) {
      if (bad) break;
      /* past the edge of the screen */
      const over = Math.max(-q.left, q.right - W, -q.top, q.bottom - H), tol = it.text ? 1.5 : 3;
      const canX = C.some(c => scrolls(c[1])), canY = C.some(c => scrolls(c[2])) || (!C.some(() => 0) && document.documentElement.scrollHeight > H + 1 && root === document.body && !(function f(p) { return p && (css(p).position === 'fixed' || f(p.parentElement)); })(e));
      if (-q.left > tol && !canX || q.right - W > tol && !canX || -q.top > tol && !canY || q.bottom - H > tol && !canY) { bad = ['outside', null, over]; break; }
      /* hidden by a box that does not scroll */
      for (const [p, ox, oy] of C) {
        if ((opt.ellipsis || []).some(s => e.matches(s))) break;
        const b = p.getBoundingClientRect(), dx = Math.max(b.left - q.left, q.right - b.right), dy = Math.max(b.top - q.top, q.bottom - b.bottom);
        if (dx > (it.text ? 1.5 : 4) && !scrolls(ox)) { bad = ['cut', p, dx]; break; }
        if (dy > (it.text ? q.height * .22 : 5) && !scrolls(oy)) { bad = ['cut', p, dy]; break; }
        if (scrolls(ox) && scrolls(oy)) break;
      }
      if (bad) break;
      /* letters that run past the box they are written in */
      if (it.text && !(opt.ellipsis || []).some(s => e.matches(s))) for (let p = e; p && p !== root; p = p.parentElement) { const v = css(p), g = rgb(v.backgroundColor); if (scrolls(v.overflowX)) break; if (g && (g.length < 4 || g[3] > .5) && v.display !== 'inline') { const b = p.getBoundingClientRect(), d = Math.max(b.left - q.left, q.right - b.right); if (d > 2) bad = ['spill', p, d]; break; } }
      if (bad) break;
      /* covered or drawn through */
      let shown = false, on = false;
      const xs = [.08, .3, .5, .7, .92], ys = it.text ? [.3, .5, .7] : [.12, .5, .88];
      for (const fy of ys) { for (const fx of xs) {
        const x = q.left + q.width * fx, y = q.top + q.height * fy; if (x < 0 || y < 0 || x >= W || y >= H) continue;
        on = true;
        const S = document.elementsFromPoint(x, y); if (!S.some(o => same(o, e) && !o.contains(e) || o === e)) continue; /* a round corner */
        shown = true;
        for (const o of S) {
          if (same(o, e)) break;
          if (o.closest('#toast,#upd') && !e.closest('#toast,#upd') || skipped(o)) continue;
          if (paints(o, x, y)) { bad = ['covered', o, 0]; break; }
        }
        if (bad) break;
      } if (bad) break; }
      if (!bad && on && !shown) bad = ['hidden', null, 0];
      if (bad) break;
      for (const jt of items) {
        if (jt === it || same(jt.e, e) || skipped(jt.e) || (!it.text && jt.text)) continue;
        /* the pinned one of a pair is judged from the other side; a passing message may cover things */
        if (pinned !== jt.pin && pinned && !jt.pin || jt.e.closest('#toast') || e.closest('#toast')) continue;
        for (const p of rects(jt)) {
          const w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
          if (w < 3 || h < (it.text && jt.text ? Math.min(p.height, q.height) * .18 : 4)) continue;
          const x = Math.max(p.left, q.left) + w / 2, y = Math.max(p.top, q.top) + h / 2, L = document.elementsFromPoint(x, y), a = L.findIndex(o => o === e || e.contains(o)), b = L.findIndex(o => o === jt.e || jt.e.contains(o));
          if (a < 0 || b < 0) continue;
          if (L.slice(Math.min(a, b), Math.max(a, b)).some((o, i) => i && paints(o, x, y) && !o.contains(e) && !o.contains(jt.e))) continue;
          bad = ['overlap', jt.e, h]; break;
        }
        if (bad) break;
      }
    }
    if (!bad) break;
    }
    if (!bad && it.text) { const c = contrast(e, rects(it)[0]); if (c && c[0] < 1.35) bad = ['invisible', c[1]]; }
    if (bad) add(bad[0], e, bad[1], bad[2]);
  }
  scrollTo(keep[0], keep[1]); document.querySelectorAll('*').forEach(e => { if (e.scrollTop) e.scrollTop = 0; if (e.scrollLeft) e.scrollLeft = 0; }); keep.slice(2).forEach(([e, t, l]) => { e.scrollTop = t; e.scrollLeft = l; });
  st.remove();
  const uniq = new Map(); out.forEach(o => { const k = o.rule + o.what + o.by; if (!uniq.has(k)) uniq.set(k, o); });
  return { n: items.length, root: root.id || root.className || root.tagName, bad: [...uniq.values()] };
}
