// Shared shell for every city. A city registers itself with TRAVEL.city({...}); see HUONG-DAN.md.
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms)), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tap = (e, f) => { if (typeof e === 'string') e = $(e); if (e) e.onclick = f; };
const num = v => String(Math.round(v * 100) / 100).replace('-', '−').replace('.', ','), vn = v => String(v).replace(/\B(?=(\d{3})+$)/g, '.');
const fr = (a, b) => `<span class="fr"><u>${a}</u><span>${b}</span></span>`, two = i => String(i).padStart(2, '0');
const say = (c, t) => `<div class="say ${c}">${t}</div>`;
// a host app may set window.TRAVEL_HOST = {base, load(), save(data), exit(), exitLabel, about, city, src(city, file), start(), menu(), who(), none()} before this file runs
const HOST = window.TRAVEL_HOST || {}, BASE = HOST.base || '', kept = (HOST.load && HOST.load()) || {};
const G = {tab: '', city: null, act: null, step: 0, grade: kept.grade || 8, done: {...kept.done}, st: {}, moved: false}, C = {}, order = [], keep = () => HOST.save && HOST.save({grade: G.grade, city: G.city, done: {...G.done}});
const file_ = HOST.src || ((c, f) => `${BASE}c/${c}/${f}`), at_ = (c, f) => f.includes(':') ? file_(...f.split(':')) : file_(c, f), url = f => at_(G.city, f), me = () => C[G.city], isDone = (c, a) => !!G.done[c + '/' + a], all = c => !!C[c] && C[c].acts.every(a => isDone(c, a.id)), J = () => JOURNEY[G.grade], here = () => J().map(j => j[1]).filter(k => C[k]);

// ---------- look around ----------
let L = null, cv, cx, at = 0, goal = 0, drawn = '';
const okk = i => i && i.complete && i.naturalWidth;
function looker(c) {
  const k = C[c].look; if (!k) return null; if (C[c]._l) return C[c]._l;
  const o = C[c]._l = {n: k.n, key: k.key, fx: k.fx || [.5, .5], fm: [], km: {}}, pic = s => { const i = new Image(); i.decoding = 'async'; i.onload = () => { drawn = ''; }; i.src = at_(k.from || c, s); return i; };
  (async () => { for (const f of [0, k.n - 1, k.n >> 1, k.n >> 2, 3 * k.n >> 2, ...Array(k.n).keys()]) if (!o.fm[f]) { o.fm[f] = pic(`r${two(f)}.webp`); if (f % 3 === 0) await wait(60); } k.key.slice(1).forEach(f => { o.km[f] = pic(`k${two(f)}.webp`); }); })(); return o;
}
function draw() {
  if (!cv || !L) return; const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(devicePixelRatio || 1, 2); if (!w) return;
  if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); drawn = ''; }
  const f = Math.round(at), rest = Math.abs(goal - at) < .02 && L.key.includes(f), id = f + (rest && okk(L.km[f]) ? 'k' : ''); if (id === drawn) return;
  let im = rest && okk(L.km[f]) ? L.km[f] : null; for (let d = 0; !im && d < L.n; d++) im = okk(L.fm[f - d]) ? L.fm[f - d] : okk(L.fm[f + d]) ? L.fm[f + d] : null; if (!im) return; drawn = id;
  const s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight), W = im.naturalWidth * s, H = im.naturalHeight * s, t = f / (L.n - 1), n = cv.width < cv.height * .8 ? 1 : .4, a = .5 + (L.fx[0] - .5) * n, b = .5 + (L.fx[1] - .5) * n;
  cx.drawImage(im, Math.min(0, Math.max(cv.width - W, cv.width / 2 - W * (a + (b - a) * t))), Math.min(0, Math.max(cv.height - H, cv.height * .46 - H * .5)), W, H);
}
function tick() { requestAnimationFrame(tick); if (G.tab !== 'home' || !L) return; at = Math.abs(goal - at) > .02 ? at + (goal - at) * .16 : goal; draw(); }
function lookable(el) {
  let x0 = null, a0 = 0; const set = v => { goal = Math.max(0, Math.min(L.n - 1, v)); };
  el.onpointerdown = e => { x0 = e.clientX; a0 = goal; el.setPointerCapture(e.pointerId); }; el.onpointermove = e => { if (x0 === null) return; set(a0 + (x0 - e.clientX) / innerWidth * L.n * 1.08); if (!G.moved && Math.abs(x0 - e.clientX) > 40) { G.moved = true; const h = $('.hint'); if (h) h.style.visibility = 'hidden'; } };
  el.onpointerup = el.onpointercancel = () => { if (x0 === null) return; x0 = null; goal = L.key.reduce((b, k) => Math.abs(k - goal) < Math.abs(b - goal) ? k : b); }; el.onkeydown = e => { if (e.key === 'ArrowRight') set(goal + 2); if (e.key === 'ArrowLeft') set(goal - 2); };
}

// ---------- screens ----------
const tabs = on => `<nav class="tabs">${[['home', me().name], ['trip', 'Hành trình'], ['pass', 'Hộ chiếu']].map(([k, n]) => `<button data-tab="${k}" class="${on === k ? 'on' : ''}">${n}</button>`).join('')}</nav>`;
function open(id, city) { if (city) { if (city !== G.city) { at = goal = 0; G.moved = false; } if (city !== G.city) { G.city = city; if (G.tab) keep(); } } $$('.scr').forEach(s => s.classList.toggle('on', s.id === id)); G.tab = id; ({home, act, trip, pass, fire})[id](); $('#' + id).scrollTop = 0; $$('#' + id + ' [data-tab]').forEach(b => tap(b, () => open(b.dataset.tab))); }
const spot = c => J().findIndex(j => j[1] === c);
function home() {
  if (spot(G.city) < 0) G.grade = me().grade || 8;
  const c = me(); L = looker(G.city); drawn = '';
  $('#home').innerHTML = `<div class="pan" id="pan" tabindex="0" aria-label="Kéo ngang để ngắm ${c.name}"><img alt="${c.name}, hình dựng 3D" src="${L ? at_(c.look.from || G.city, 'k00.webp') : url('home.webp')}">${L ? '<canvas id="cv"></canvas>' : ''}</div><div class="shade"></div>
  <div class="hd"><div><h1>${c.name}</h1><p>Điểm ${spot(G.city) + 1} trong ${J().length} của hành trình lớp ${G.grade}</p></div>${HOST.menu ? '<button id="abt">Tuỳ chọn</button>' : HOST.exit ? `<button id="out">${HOST.exitLabel || 'Thoát'}</button>` : HOST.about === false ? '' : '<button id="abt">Về bản này</button>'}</div>
  <div class="dock">${all(G.city) ? `<div class="cards" style="grid-template-columns:1fr;max-width:560px;margin-bottom:8px"><button class="btn" id="fi">${c.reward.go}</button></div>` : L ? `<p class="hint" ${G.moved ? 'style="visibility:hidden"' : ''}>${c.hint || 'Kéo ngang để ngắm quanh'}</p>` : ''}
  <div class="cards">${c.acts.map(a => `<button class="cd" data-a="${a.id}"><i style="background-image:url(${url(a.thumb)})"></i><span><b>${a.name}</b><small>${a.sub}</small></span><em>${isDone(G.city, a.id) ? 'Đã xong' : ''}</em></button>`).join('')}</div>${tabs('home')}</div>`;
  if (L) { cv = $('#cv'); cx = cv.getContext('2d'); draw(); lookable($('#pan')); }
  $$('[data-a]').forEach(b => tap(b, () => { G.act = b.dataset.a; G.step = 0; delete G.st[G.city + '/' + G.act]; open('act'); })); tap('#fi', () => open('fire')); tap('#abt', about); tap('#out', () => { keep(); HOST.exit(); });
}
function about() {
  const li = a => `<ul>${a.map(t => `<li>${t}</li>`).join('')}</ul>`;
  if (HOST.menu) {
    const who = HOST.who ? HOST.who() : '', M = HOST.menu();
    $('#home').insertAdjacentHTML('beforeend', `<div class="ab"><div><h2>Tuỳ chọn</h2>${who ? '<p class="who"></p>' : ''}<div class="mn">${M.map((m, i) => `<button class="btn l" data-m="${i}">${m[0]}</button>`).join('')}</div><h3>Hình và số liệu của ${me().name}</h3>${li(['Cảnh là hình 3D dựng riêng, không phải ảnh chụp.', ...me().about, 'Đáp số đã được tính kiểm lại, chưa có giáo viên đọc duyệt.'])}<button class="btn" id="abx">Đóng</button></div></div>`);
    if (who) $('.ab .who').textContent = 'Hộ chiếu của ' + who;
    $$('.ab [data-m]').forEach(b => tap(b, () => { keep(); M[+b.dataset.m][1](); })); tap('#abx', () => $('.ab').remove()); return;
  }
  $('#home').insertAdjacentHTML('beforeend', `<div class="ab"><div><h2>Về bản xem thử</h2><h3>Dùng được</h3>${li([`${here().length} thành phố: ${here().map(k => C[k].name).join(', ')}. Mỗi nơi có ba hoạt động, một cảnh thưởng và một con dấu`])}<h3>Mới để xem</h3>${li(['Các điểm chưa có dòng "Mở được" trong Hành trình', 'Hộ chiếu mất khi đóng trang, vì trang chưa lưu gì'])}<h3>Hình và số liệu của ${me().name}</h3>${li(['Cảnh là hình 3D dựng riêng, không phải ảnh chụp.', ...me().about, 'Bài học chưa có giáo viên đọc lại.'])}<button class="btn" id="abx">Đóng</button></div></div>`); tap('#abx', () => $('.ab').remove());
}

// ---------- activities ----------
// keep elements in place while their content changes, so a finger can stay on a slider or a dragged shape
function morph(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b); return; } if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; } if (a.nodeType !== 1) return;
  for (const t of [...a.attributes]) if (!b.hasAttribute(t.name)) a.removeAttribute(t.name); for (const t of b.attributes) if (a.getAttribute(t.name) !== t.value) a.setAttribute(t.name, t.value);
  if (a.nodeName === 'INPUT' && a.value !== b.getAttribute('value')) a.value = b.getAttribute('value'); if (a.nodeName === 'BUTTON') a.disabled = b.hasAttribute('disabled');
  const x = [...a.childNodes], y = [...b.childNodes]; y.forEach((n, i) => x[i] ? morph(x[i], n) : a.appendChild(n)); x.slice(y.length).forEach(n => n.remove());
}
function act() {
  const a = me().acts.find(q => q.id === G.act), key = G.city + '/' + a.id, x = {s: G.st[key] = G.st[key] || {}, step: G.step, img: url, num, vn, fr, say, root: $('#act'), update: () => render(true),
    slider: (k, o) => { if (x.s[k] === undefined) x.s[k] = o.value; return `<input type="range" data-bind="${k}" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${x.s[k]}" aria-label="${o.label}" ${o.flip ? 'style="direction:rtl"' : ''}>`; }};
  function render(soft) {
    const r = a.steps[G.step](x), q = r.ask, p = x.s['pick' + G.step], hit = q && p !== undefined && q.opts[p], ok = q ? !!(hit && hit[1]) : r.ok !== false;
    const ask = q ? `<div class="op ${q.cols === 1 ? 't' : 'r'}" ${q.cols === 2 ? 'style="grid-template-columns:1fr 1fr"' : ''}>${q.opts.map((o, i) => `<button data-o="${i}" class="${q.cls || ''} ${p === i ? (o[1] ? 'ok' : 'no') : ''}">${o[0]}</button>`).join('')}</div>${p === undefined ? say('', q.idle || '') : ok ? say('ok', q.right) : say('no', hit[2])}` : '', last = G.step === a.steps.length - 1;
    const html = `<div class="in"><div class="vw"><button class="cl" id="cl">Đóng</button><div class="pg">${a.steps.map((_, i) => `<i class="${i <= G.step ? 'on' : ''}"></i>`).join('')}</div>${r.view}</div><div class="pn"><h1>${r.title}</h1>${r.text ? `<p>${r.text}</p>` : ''}${r.body || ''}${ask}<button class="btn" id="nx" ${ok ? '' : 'disabled'}>${r.next || (last ? 'Ghi vào hộ chiếu' : 'Tiếp')}</button></div></div>`;
    if (soft && $('#act .in')) { const t = document.createElement('template'); t.innerHTML = html; morph($('#act .in'), t.content.firstChild); } else { $('#act').innerHTML = html; }
    tap('#cl', () => open('home')); $$('#act [data-o]').forEach(b => tap(b, () => { x.s['pick' + G.step] = +b.dataset.o; render(true); })); $$('#act [data-bind]').forEach(i => { i.oninput = () => { x.s[i.dataset.bind] = +i.value; render(true); }; });
    tap('#nx', () => { if (last) { G.done[key] = 1; keep(); open('home'); } else { G.step++; act(); } }); if (r.wire) r.wire(x);
  }
  render();
}

// ---------- reward, journey, passport ----------
const STAMP = (c, ink = '#b3311b') => `<svg viewBox="0 0 200 170" style="color:${ink}"><g fill="none" stroke="currentColor"><rect x="5" y="5" width="190" height="160" rx="14" stroke-width="5"/><rect x="14" y="14" width="172" height="142" rx="8" stroke-width="2"/></g>${c.stamp.art}<text x="100" y="42" text-anchor="middle" font-family="PH,BV" font-weight="800" font-size="${c.name.length > 8 ? 23 : 28}" fill="currentColor">${c.name.toUpperCase()}</text><text x="100" y="140" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${c.stamp.line}</text></svg>`;
async function fire() {
  const c = me(), w = c.reward, n = w.scenes.length, id = G.city;
  $('#fire').innerHTML = `${w.scenes.map((s, i) => `<img class="bg" data-i="${i}" alt="" src="${url(s[0] + '.webp')}" style="opacity:${i === (w.from || 0) ? 1 : 0};${s[2] ? `object-position:${s[2]}` : ''}">`).join('')}<div class="shade"></div><div class="ly"></div><div class="ink" style="opacity:0">${STAMP(c, '#fff')}</div><div class="tx"><h1>${w.title}</h1><p>${w.text}</p>${n > 1 ? `<div class="tm" style="grid-template-columns:repeat(${n},1fr)">${w.scenes.map((s, i) => `<button data-t="${i}">${s[1]}</button>`).join('')}</div>` : ''}${w.body || ''}<button class="btn" id="gp">Xem hộ chiếu</button></div>`;
  const set = k => { $$('#fire .bg').forEach(i => i.style.opacity = +i.dataset.i === k ? 1 : 0); $$('#fire [data-t]').forEach(b => b.classList.toggle('on', +b.dataset.t === k)); }; $$('#fire [data-t]').forEach(b => tap(b, () => set(+b.dataset.t))); tap('#gp', () => open('pass'));
  if (w.wire) w.wire({root: $('#fire'), layer: $('#fire .ly'), img: url, calm}); await wait(calm ? 0 : 900); if (G.tab !== 'fire' || G.city !== id) return; set(w.to ?? n - 1); await wait(calm ? 0 : 1500); const i = $('#fire .ink'); if (i) { i.style.opacity = 1; if (!calm) i.animate([{transform: 'rotate(-9deg) scale(1.7)', opacity: 0}, {transform: 'rotate(-9deg) scale(1)', opacity: 1}], {duration: 260, easing: 'ease-in'}); }
}
const LEG = ['Chặng 1, tháng 9 và 10', 'Chặng 2, tháng 11 và 12', 'Chặng 3, tháng 1 đến 3', 'Chặng 4, tháng 4 và 5'];
const opened = J => J.filter(j => CITIES.includes(j[1])).length;
const note = J => {
  const n = opened(J); if (n === J.length) return '';
  return `<div class="nw"><b>${n ? `Đã mở ${n} trong ${J.length} điểm.` : `Hành trình lớp ${G.grade} đang được làm, chưa mở.`}</b> ${n ? 'Các điểm còn lại đang được làm.' : 'Trong lúc chờ, bạn đi thử hành trình lớp 8 nhé.<button class="btn" data-g8>Xem hành trình lớp 8</button>'}</div>`;
};
function trip() {
  const J = JOURNEY[G.grade]; let leg = 0;
  $('#trip').innerHTML = `<div class="wrap"><h1>Hành trình lớp ${G.grade}</h1>${opened(J) ? `<p>${J.length} điểm đến là ${J.length} chủ đề Toán của năm học. Đi hết một vòng là học hết chương trình.</p>` : ''}${note(J)}<div class="gd">${[6, 7, 8, 9].map(g => `<button data-g="${g}" class="${g === G.grade ? 'on' : ''}">Lớp ${g}</button>`).join('')}</div>${(opened(J) ? J : []).map(j => { const live = C[j[1]], h = j[0] !== leg ? `<div class="leg">${LEG[(leg = j[0]) - 1]}</div>` : ''; return `${h}<button class="st ${live ? (all(j[1]) ? 'done' : 'now') : ''}" data-c="${live ? j[1] : ''}"><u></u><span class="g"><span><b class="d">${j[2]}</b><small class="pl">${j[3]}</small><small><strong>${j[4]}</strong></small></span><small>${j[5]}. Món ở đây: ${j[6]}.${live ? '<small class="go">Mở được</small>' : CITIES.includes(j[1]) ? '<small class="soon">Cần có mạng để mở</small>' : '<small class="soon">Đang làm</small>'}</small>${live ? `<img alt="" loading="lazy" src="${live.look ? at_(live.look.from || j[1], 'k00.webp') : at_(j[1], 'home.webp')}">` : ''}</span></button>`; }).join('')}</div>${tabs('trip')}`;
  tap('#trip [data-g8]', () => $('#trip [data-g="8"]').click()); $$('#trip [data-g]').forEach(b => tap(b, async () => { G.grade = +b.dataset.g; await load(); if (!here().includes(G.city) && here().length) G.city = here()[0]; keep(); open('trip'); })); $$('#trip [data-c]').forEach(b => tap(b, () => b.dataset.c ? open('home', b.dataset.c) : b.animate([{opacity: .4}, {opacity: 1}], 250)));
}
function pass() {
  if (!opened(J())) G.grade = me().grade || 8;
  const got = here().filter(all); $('#pass').innerHTML = `<div class="wrap"><h1>Hộ chiếu</h1><p>${got.length ? 'Mỗi con dấu giữ lại một thứ chính bạn đã tính ra.' : `Xong ba hoạt động ở ${me().name} thì con dấu đầu tiên hiện ở đây.`}</p><div class="sts">${J().map((j, i) => `<div class="sp">${C[j[1]] && all(j[1]) ? `<div style="transform:rotate(${[-6, 4, -3, 7][i % 4]}deg);width:100%;height:100%">${STAMP(C[j[1]])}</div>` : j[2]}</div>`).join('')}</div>${[G.city, ...here().filter(k => k !== G.city && C[k].acts.some(a => isDone(k, a.id)))].map(k => `<div class="nt"><h2>Sổ tay ${C[k].name}</h2>${C[k].acts.map(a => `<div><b>${a.note[0]}</b>${isDone(k, a.id) ? a.note[1] : 'Chưa làm'}</div>`).join('')}</div>`).join('')}</div>${tabs('pass')}`;
}

// take in progress that another device saved, without disturbing an open activity
function sync(d) { G.done = {...((d && d.done) || {})}; if (/^(home|trip|pass)$/.test(G.tab) && !$('.ab')) { const id = G.tab, y = $('#' + id).scrollTop; open(id); $('#' + id).scrollTop = y; } }
window.TRAVEL = {G, C, sync, open, act, load, num, vn, fr, say, set goal(v) { goal = v; }, get at() { return at; }, city(c) { C[c.id] = c; }};
addEventListener('resize', () => { drawn = ''; if (G.tab === 'home') draw(); });
// stops of a grade load when that grade is first opened
async function load() {
  for (const id of J().map(j => j[1])) if (CITIES.includes(id) && !C[id]) await new Promise(r => { const s = document.createElement('script'); s.src = file_(id, 'city.js'); s.onload = () => { if (C[id]) order.push(id); r(); }; s.onerror = r; document.body.appendChild(s); });
}
(async () => {
  await load(); if (!here().length) { G.grade = 8; await load(); } if (!here().length && HOST.none) { HOST.none(); return; }
  const want = HOST.city || kept.city, first = CITIES.find(k => here().includes(k)); G.city = here().includes(want) ? want : first; open((HOST.start && HOST.start()) || 'home'); requestAnimationFrame(tick); document.body.dataset.ready = 1;
})();
})();
