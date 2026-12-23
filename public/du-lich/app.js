/* Joins the shared travel page (core.js) to the app: saved progress, versioned files, the first questions, the way out. */
(() => {
const KEY = 'ddp-dl', FILES = window.CITY_FILES || {};
const app = (() => { try { return parent !== window && parent.ddTravel && parent.ddTravel.isOpen ? parent.ddTravel.host : null; } catch (e) { return null; } })();
const read = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); return d && typeof d === 'object' ? d : null; } catch (e) { return null; } };
/* same order every time, so two devices never see a difference where there is none (the app's sync does the same) */
const unite = (x, y, big) => { const d = {...y, ...x}, r = {}; Object.keys(d).sort().forEach(k => { r[k] = big ? Math.max((x || {})[k] || 0, (y || {})[k] || 0) : d[k]; }); return r; }, some = r => Object.keys(r).length ? r : undefined;
const write = (d, o = {}) => { try { localStorage.setItem(KEY, JSON.stringify({bag: some(unite(d.bag, o.bag)), best: some(unite(d.best, o.best, 1)), city: d.city, done: unite(d.done, o.done), grade: d.grade})); } catch (e) {} };
const saved = read(), out = to => app ? app.exit(to) : location.assign('../');
const openIn = g => JOURNEY[g].filter(j => CITIES.includes(j[1])).length;
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };

window.TRAVEL_HOST = {
  load: read,
  /* what is on the device may be newer than what this page knows: never lose a stop */
  save: d => write(d, read() || {}),
  src: (c, f) => `c/${c}/${f}${FILES[c] ? '?v=' + FILES[c].v : ''}`,
  asset: f => `a/${f}${(window.SHELL_FILES || {})[f] ? '?v=' + window.SHELL_FILES[f] : ''}`,
  /* a student whose grade has no open stop yet starts at its journey, which says so */
  start: () => { if (app) app.ready(); if (!saved) hello(); if (!saved || !saved.grade || openIn(saved.grade)) return 'home'; TRAVEL.G.grade = saved.grade; return 'trip'; },
  who: () => app ? app.name() : '',
  menu: () => [['Đổi người chơi', () => out()], ['Đổi lứa tuổi', () => out('age')], ...(app && !app.isNew() ? [['Lưu sang máy khác', () => out('save')]] : [])],
  none: () => { if (app) { app.fail(); return; } const n = el('<div id="dlHello"><div class="dl-in"><h1>Chưa mở được</h1><p>Lần mở đầu tiên cần có mạng.</p><button class="btn">Thử lại</button></div></div>'); n.querySelector('button').onclick = () => location.reload(); document.body.appendChild(n); }
};

/* first visit: whose passport is it, and which grade */
function hello() {
  const T = window.TRAVEL, c = T.G.city, ask = app && app.isNew();
  const h = el(`<div id="dlHello" role="dialog" aria-label="Toán du lịch"><img class="dl-bg" alt="" src="${TRAVEL_HOST.src(c, (T.C[c].look ? 'k00' : 'home') + '.webp')}"><div class="dl-sh"></div><div class="dl-in"><h1>Toán du lịch</h1><p>Mỗi thành phố là một chủ đề Toán. Làm xong ba hoạt động, bạn nhận một con dấu vào hộ chiếu.</p>
  <form class="dl-f">${ask ? '<label>Tên bạn<input id="dlName" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="done"></label>' : ''}<b>Bạn học lớp mấy?</b><div class="dl-g">${[6, 7, 8, 9].map(g => `<button type="button" data-dlg="${g}" class="${openIn(g) ? 'dl-on' : ''}">Lớp ${g}<small>${openIn(g) ? `Đã mở ${openIn(g)} điểm` : 'Đang làm'}</small></button>`).join('')}</div></form></div></div>`);
  const name = h.querySelector('#dlName'); h.querySelector('form').onsubmit = e => { e.preventDefault(); if (name) name.blur(); };
  h.querySelectorAll('[data-dlg]').forEach(b => { b.onclick = async () => {
    const g = +b.dataset.dlg, v = name && name.value.trim(); h.style.pointerEvents = 'none';
    if (v) try { await app.setName(v); } catch (e) {}
    T.G.grade = g; await T.load(); if (openIn(g)) T.G.city = CITIES.find(k => T.C[k] && JOURNEY[g].some(j => j[1] === k)) || T.G.city; const d = read(); if (d && d.done) T.G.done = {...d.done}; TRAVEL_HOST.save({grade: g, city: T.G.city, done: T.G.done}); h.remove(); T.open(openIn(g) ? 'home' : 'trip');
  }; });
  document.body.appendChild(h);
}

/* another device of the family finished something: the app has just written it here */
let t = 0; addEventListener('storage', e => { if (e.key !== KEY && e.key !== null) return; clearTimeout(t); t = setTimeout(() => { const d = read(); if (d && window.TRAVEL && !document.getElementById('dlHello')) TRAVEL.sync(d); }, 120); });

/* an opened city also works without a network later: fetch what the first look did not need, one file at a time.
   sw.js keeps it. Other cities are left alone. */
const got = new Set(); let busy = false;
setInterval(async () => {
  const T = window.TRAVEL, c = T && T.G.city, S = navigator.serviceWorker; if (busy || !c || !FILES[c] || got.has(c) || document.hidden || !navigator.onLine || !S || !S.controller || (navigator.connection || {}).saveData) return;
  busy = true; try { for (const f of FILES[c].f) { if (T.G.city !== c) throw 0; const r = await fetch(TRAVEL_HOST.src(c, f)); if (!r.ok) throw 0; await r.blob(); } got.add(c); } catch (e) {} busy = false;
}, 5000);
})();
