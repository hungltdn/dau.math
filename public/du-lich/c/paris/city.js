// Paris: regular square pyramid (lateral area on a glass model, volume with chocolate). Review: powers, through croissant dough.
(() => {
const {num, vn, fr, say} = TRAVEL;
document.head.insertAdjacentHTML('beforeend', '<style>.paris-ply{display:block;width:100%;height:64px;border-radius:6px}.paris-fd img{transition:opacity .45s}@media(max-height:760px){.paris-ply{height:26px}}</style>');
// a camera like the one in the 3D file: position, target, vertical angle, 1300 px square
const cam = (p, t, deg) => { const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), nrm = a => { const l = Math.hypot(...a); return a.map(v => v / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const f = nrm(sub(t, p)), r = nrm(crs(f, [0, 0, 1])), u = crs(r, f), k = 650 / Math.tan(deg * Math.PI / 360); return q => { const d = sub(q, p), z = dot(d, f); return [650 + dot(d, r) / z * k, 650 - dot(d, u) / z * k].map(v => Math.round(v * 10) / 10); }; };
const lab = (a, t, dy = 0, an = 'middle', dx = 0) => `<text x="${a[0] + dx}" y="${a[1] + dy}" text-anchor="${an}" font-size="42" font-weight="700" fill="#fff" stroke="#0f2d3a" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const line = (a, b, c, w = 7, d = '') => `<path d="M${a}L${b}" stroke="${c}" stroke-width="${w}" fill="none" ${d ? `stroke-dasharray="${d}"` : ''} stroke-linecap="round"/>`;
const svg = (img, g) => `<svg id="paris-sv" viewBox="0 0 1300 1300" preserveAspectRatio="xMidYMid slice"><image href="${img}" width="1300" height="1300"/>${g}</svg>`;

// ---------- 1. glass pyramid: base 35 m, slant height 28 m. Model unit = 10 m ----------
const G = cam([-4.6, -12.2, 10.2], [0, -.15, .5], 37), A = 35, D = 28, H = Math.sqrt(D * D - A * A / 4), U = A / 20, S = G([0, 0, H / 10]);
const slant = t => Math.hypot(D, t - A / 2);
const foot = t => G([-U + t / 10, -U, .02]);
function ladder(x) {
  const t = x.s.t, L = slant(t), hit = t === A / 2, F = foot(t), mid = [(S[0] + F[0]) / 2, (S[1] + F[1]) / 2], c = hit ? '#ffb400' : '#ff4b2b';
  return {hit, L, svg: svg(x.img('glass.webp'), `<path d="M${foot(0)}L${foot(A)}L${S}Z" fill="#fff" opacity=".22"/>${line(foot(0), foot(A), '#fff', 7)}${hit ? line(S, F, '#0f2d3a', 15) + line(S, F, c, 9) + `<path d="M${foot(17.5 + 3)}L${G([.3, -U + .3 * U / 2.8, .3 * H / 10 / 2.8])}L${G([0, -U + .3 * U / 2.8, .3 * H / 10 / 2.8])}" fill="none" stroke="#ffb400" stroke-width="5"/>` : line(S, F, '#fff', 15) + line(S, F, c, 8)}
    ${lab(mid, num(Math.round(L * 10) / 10) + ' m', 14, t > 20 ? 'end' : 'start', t > 20 ? -24 : 24)}${lab(foot(A / 2), '35 m', 104, 'middle', 0)}<g style="cursor:grab"><circle cx="${F[0]}" cy="${F[1]}" r="70" fill="transparent"/><circle cx="${F[0]}" cy="${F[1]}" r="25" fill="#0f2d3a" stroke="#fff" stroke-width="7"/></g>`)};
}
const TH0 = Math.PI - Math.acos(A / 2 / D);
function net(x, p) { // four faces, hinged on the base edges, p from 0 (standing) to 1 (flat on the paper)
  const th = TH0 * (1 - p), o = U + D / 10 * Math.cos(th), z = D / 10 * Math.sin(th) + .02, q = [[[-U, -U], [U, -U], [0, -o]], [[U, -U], [U, U], [o, 0]], [[U, U], [-U, U], [0, o]], [[-U, U], [-U, -U], [-o, 0]]];
  const face = k => `<path d="M${G([...q[k][0], .02])}L${G([...q[k][1], .02])}L${G([...q[k][2], z])}Z" fill="#ffb400" fill-opacity="${.18 + .27 * p}" stroke="#ffb400" stroke-width="6" stroke-linejoin="round"/>`, m = G([0, -U, .02]), tip = G([0, -o, z]);
  return svg(x.img('glass.webp'), [2, 1, 3, 0].map(face).join('') + (p > .98 ? line(m, tip, '#fff', 7, '3 15') + lab([(m[0] + tip[0]) / 2, (m[1] + tip[1]) / 2], '28 m', 22, 'start', 26) + lab(m, '35 m', -26) : ''));
}

// ---------- 2. chocolate: block and box share a 6 cm base and a 4.5 cm height. Model unit = 1.5 cm ----------
const K = cam([-3.4, -16.5, 12.6], [-.35, 1.45, .8], 42), ro = (x, y) => { const c = Math.cos(.3), s = Math.sin(.3); return [-3.1 + x * c - y * s, -2 + x * s + y * c]; };
const pour = (x, n) => `<div class="paris-fd">${[0, 1, 2, 3].map(i => `<img class="bg" alt="${i === n ? `Đã đổ ${n} khối sô cô la vào hộp` : ''}" src="${x.img(`choc${i}.webp`)}" style="opacity:${i <= n ? 1 : 0}">`).join('')}</div>`;
function sized(x) {
  const a = K([...ro(-2, -2), 0]), b = K([...ro(2, -2), 0]), o = K([...ro(0, 0), 0]), t = K([...ro(0, 0), 3]), dn = (p, d) => [p[0], p[1] + d];
  return svg(x.img('choc0.webp'), line(o, t, '#fff', 13) + line(o, t, '#ffb400', 7, '4 14') + `<circle cx="${o[0]}" cy="${o[1]}" r="10" fill="#ffb400"/>` + lab([(o[0] + t[0]) / 2, (o[1] + t[1]) / 2], '4,5 cm', 30, 'start', 22) + line(dn(a, 26), dn(b, 26), '#ffb400', 8) + lab([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], '6 cm', 88, 'middle', 26));
}

// ---------- 3. croissant dough: every letter fold triples the butter layers ----------
const ply = n => { const N = 3 ** n, h = 64 / (2 * N + 1); return `<svg class="paris-ply" viewBox="0 0 400 64" preserveAspectRatio="none" role="img" aria-label="${N} lớp bơ"><rect width="400" height="64" fill="#d99b4a"/>${`<path d="${Array.from({length: N}, (_, i) => `M0 ${(h * (2 * i + 1)).toFixed(3)}h400v${h.toFixed(3)}h-400z`).join('')}" fill="#ffe9a8"/>`}</svg>`; };
const bun = x => `<img class="bg" alt="Hai chiếc bánh sừng bò và một tách sô cô la nóng" src="${x.img('croissant.webp')}">`;

TRAVEL.city({
  id: 'paris', name: 'Paris', hint: 'Kéo ngang, bay từ sông Seine lên các mái nhà', look: {n: 24, key: [0, 8, 16, 23], fx: [.5, .5]},
  acts: [
    {id: 'kinh', name: 'Kính cho kim tự tháp Louvre', sub: 'Diện tích xung quanh, bài mới', thumb: 't-glass.webp', note: ['Kính cho kim tự tháp Louvre', 'S = 70 · 28 = 1.960 m²'], steps: [
      x => { if (Math.abs(x.s.t - A / 2) < 2.25) x.s.t = A / 2; /* magnet: every other stop reads at least 28,1 m */ const sl = x.slider('t', {min: 0, max: 35, step: .5, value: 3, label: 'Vị trí chân đường leo trên cạnh đáy'}), v = ladder(x); return {view: v.svg, title: 'Đường nào lên đỉnh ngắn nhất?', text: 'Cửa chính của bảo tàng Louvre là một kim tự tháp kính, mở năm 1989. Dời chân đường leo tới chỗ ngắn nhất.', body: sl + (v.hit ? say('ok', '<b>Ngắn nhất: 28 m, ở chính giữa cạnh đáy.</b> Đoạn vuông góc này gọi là trung đoạn.') : say('', `Đang dài ${num(Math.round(v.L * 10) / 10)} m. ${x.s.t < A / 2 ? 'Dời sang phải xem sao.' : 'Dời sang trái xem sao.'}`)), ok: v.hit, next: 'Mở các mặt kính ra',
        wire() { const sv = x.root.querySelector('#paris-sv'), a = foot(0), b = foot(A), mv = e => { const m = sv.getScreenCTM().inverse(), X = m.a * e.clientX + m.e, Y = m.d * e.clientY + m.f, dx = b[0] - a[0], dy = b[1] - a[1], k = ((X - a[0]) * dx + (Y - a[1]) * dy) / (dx * dx + dy * dy); x.s.t = Math.max(0, Math.min(A, Math.round(k * A * 2) / 2)); x.update(); }; sv.onpointerdown = e => { x.s.on = true; try { sv.setPointerCapture(e.pointerId); } catch (_) {} mv(e); }; sv.onpointermove = e => { if (x.s.on) mv(e); }; sv.onpointerup = sv.onpointercancel = () => { x.s.on = false; }; }}; },
      x => { const sl = x.slider('p', {min: 0, max: 100, value: 0, label: 'Mở bốn mặt kính'}), p = x.s.p, ok = p > 98; return {view: net(x, p / 100), title: 'Trải bốn mặt kính ra bàn', text: 'Bốn mặt bên gắn bản lề ở cạnh đáy. Kéo để ngả chúng xuống bản vẽ.', body: sl + (ok ? say('ok', '<b>Bốn tam giác bằng nhau,</b> đáy 35 m, cao 28 m. Ô vuông ở giữa là sàn.') : say('', 'Kéo tới khi cả bốn mặt nằm phẳng.')), ok, next: 'Tính lượng kính'}; },
      x => ({view: net(x, 1), title: 'Cần bao nhiêu mét vuông kính?', text: 'Chỉ bốn mặt bên lắp kính. Đó là diện tích xung quanh của hình chóp tứ giác đều.', ask: {idle: 'Tính một tam giác trước, rồi nghĩ xem có mấy tam giác.', right: '<b>70 · 28 = 1.960 m².</b> Nửa chu vi đáy nhân trung đoạn. Bảo tàng ghi khoảng 2.000 m² kính, rất sát.', opts: [['3.185 m²', 0, '<b>Bạn đã cộng cả đáy</b> 35 · 35 = 1.225 m². Đáy là sàn, không lắp kính.'], ['490 m²', 0, '<b>Đây mới là một mặt:</b> 35 · 28 : 2 = 490. Hình chóp này có bốn mặt bên.'], ['1.960 m²', 1]]}}),
    ]},
    {id: 'socola', name: 'Đổ đầy hộp sô cô la', sub: 'Thể tích hình chóp, bài mới', thumb: 't-choc0.webp', note: ['Khối sô cô la', '6 · 6 · 4,5 : 3 = 54 cm³'], steps: [
      x => { const sl = x.slider('n', {min: 0, max: 3, value: 0, label: 'Số khối đã đổ vào hộp'}), n = x.s.n; return {view: pour(x, n), title: 'Mấy khối thì đầy hộp?', text: 'Hộp kính và khối sô cô la có cùng đáy, cùng chiều cao. Nấu chảy từng khối rồi đổ vào hộp.', body: sl + (n === 3 ? say('ok', '<b>Đúng 3 khối thì đầy.</b> Vậy thể tích hình chóp bằng một phần ba thể tích cái hộp.') : say('', ['Đoán trước đã, rồi kéo để đổ khối đầu tiên.', 'Một khối mới dâng tới vạch thứ nhất.', 'Hai khối, tới vạch thứ hai.'][n])), ok: n === 3, next: 'Tính một khối'}; },
      x => ({view: sized(x), title: 'Một khối là bao nhiêu?', text: 'Đáy là hình vuông cạnh 6 cm, khối cao 4,5 cm.', ask: {idle: 'Nhớ lại: mấy khối mới đầy một hộp?', right: '<b>6 · 6 · 4,5 : 3 = 54 cm³.</b> Diện tích đáy nhân chiều cao, rồi chia 3.', opts: [['162 cm³', 0, '<b>162 là cả cái hộp.</b> Hộp chứa được 3 khối như thế này.'], ['54 cm³', 1], ['9 cm³', 0, '<b>Đáy là hình vuông 6 · 6 = 36 cm²,</b> bạn mới nhân một cạnh 6 cm.']]}}),
    ]},
    {id: 'banh', name: 'Gấp bột bánh sừng bò', sub: 'Luỹ thừa, ôn của lớp 6', thumb: 't-croissant.webp', note: ['Bột bánh sừng bò', '3 lần gấp ba: 3³ = 27 lớp bơ'], steps: [
      x => { const sl = x.slider('n', {min: 0, max: 4, value: 0, label: 'Số lần gấp ba'}), n = x.s.n, N = 3 ** n; return {view: bun(x), title: 'Gấp mấy lần được 27 lớp bơ?', text: 'Bọc bơ trong bột, cán mỏng, gấp làm ba, rồi cán tiếp. Ban đầu chỉ có một lớp bơ.', body: `${ply(n)}${sl}<div class="eq m">3<sup>${n}</sup> = ${N} lớp bơ</div>` + (n === 3 ? say('ok', '<b>Đúng 3 lần.</b> Lớp bơ xen giữa lớp bột làm vỏ bánh tơi thành từng lá.') : say('', n < 3 ? 'Chưa đủ. Gấp thêm.' : 'Quá 27 rồi, bớt một lần.')), ok: n === 3, next: 'Xem cách tính của bạn khác'}; },
      x => ({view: bun(x), title: 'Bạn cùng nhóm tính khác', text: '“Gấp 3 lần, mỗi lần làm ba, vậy là 3 · 3 = 9 lớp.” Bạn thấy sao?', ask: {cols: 1, idle: 'Đếm số lớp sau từng lần gấp.', right: '<b>1, 3, 9, 27.</b> Bánh sừng bò có gốc từ bánh kipferl của Áo. Một tiệm bánh kiểu Vienna mở ở Paris khoảng năm 1838 đã mang kipferl tới đây.', opts: [['Mỗi lần gấp nhân số lớp với 3, nên là 3 · 3 · 3', 1], ['Đúng rồi, 3 lần nhân 3 lớp là 9', 0, '<b>9 lớp là sau hai lần gấp.</b> Lần thứ ba, cả 9 lớp ấy lại được gấp làm ba.']]}}),
    ]},
  ],
  reward: {go: 'Xem bình minh sau tháp Eiffel', title: 'Bình minh ở Paris', text: 'Tháp cao 330 m, khung sắt nặng 7.300 tấn. Nếu thu nhỏ mỗi chiều đúng 1.000 lần thành món quà cao 33 cm, khung ấy chỉ còn nặng 7,3 g.', scenes: [['k00', 'Chiều'], ['dusk', 'Hoàng hôn'], ['dawn', 'Bình minh']], from: 1, to: 2},
  stamp: {line: 'S = 1.960 m²', art: '<g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M62 118Q80 98 84 56M106 118Q88 98 84 56" stroke-width="5"/><path d="M70 104H98M77 86H91" stroke-width="4"/><path d="M74 118Q84 101 94 118" stroke-width="3"/><path d="M84 56V50" stroke-width="3"/><path d="M112 118L142 82L172 118Z" stroke-width="5"/><path d="M142 82L132 118" stroke-width="3"/><path d="M24 118H180" stroke-width="3"/><path d="M26 108Q36 102 46 108" stroke-width="3"/></g>'},
  about: ['Tháp, cầu và dòng sông đặt theo vị trí thật. Nhà cửa, cây và thuyền là tưởng tượng.', 'Đèn đêm của tháp Eiffel có bản quyền, nên ở đây chỉ có cảnh ban ngày, hoàng hôn và bình minh.', 'Kim tự tháp trên bàn là mô hình kính dựng riêng cho bài học, không phải hình của công trình ở Louvre.', 'Bảo tàng Louvre ghi đáy rộng 35 m và khoảng 2.000 m² kính. Trung đoạn 28 m là số tính ra từ chiều cao 21,64 m và cạnh 35,42 m rồi làm tròn.', 'Chưa có bài riêng cho hình chóp tam giác đều.', 'Khối sô cô la, chiếc hộp và số lần gấp bột là số của bài tập.'],
});
})();
