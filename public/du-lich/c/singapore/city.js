// Singapore, grade 8: polynomials in several variables through a hawker centre bill. CSS prefix: sg-
(() => {
const {num, say} = TRAVEL, i = t => `<i>${t}</i>`, X = i('x'), Y = i('y'), Z = i('z'), N = i('n'), m = t => `<span class="m">${t}</span>`, M2 = '<sup>2</sup>';
document.head.insertAdjacentHTML('beforeend', `<style>
.sg-bill{display:grid;gap:8px}.sg-row{display:grid;grid-template-columns:58px 1fr;gap:10px;align-items:center;font-size:14px;color:var(--soft)}.sg-chips{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.sg-chip{border:1.5px solid var(--line);border-radius:8px;min-height:46px;text-align:center;font:700 19px/1.1 ST,MA,serif;color:var(--ink);background:#fff}.sg-chip.sel{border-color:var(--gold);background:#fff4d6}.sg-chip.used{border-style:dashed;color:#a9b7bd}.sg-chip[disabled]{cursor:default}
.sg-sum{border-top:2px solid var(--gold);padding-top:9px;font-size:20px;min-height:42px}
.sg-long{font-size:clamp(16px,5.1vw,21px);white-space:nowrap}.sg-o{font-size:20px;font-weight:700}
.sg-four{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.sg-four button{border:1.5px solid var(--line);border-radius:8px;min-height:50px;text-align:center;font:700 19px/1.1 ST,MA,serif}
.sg-plus{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sg-plus button{border:1.5px solid var(--line);border-radius:8px;min-height:54px;text-align:center;font-weight:700;font-size:15.5px;padding:4px 8px}.sg-plus .sel{border-color:var(--ok);background:#e5f5ec;color:var(--ok)}
.sg-gl{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s;pointer-events:none}.sg-tip{font-size:14px;color:#ffd98a}
</style>`);
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 46}" font-weight="700" ${o.m ? 'font-family="ST,MA,serif" font-style="' + (o.it === 0 ? 'normal' : 'italic') + '"' : ''} fill="#fff" stroke="#0f2d3a" stroke-width="11" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const svg = g => `<svg viewBox="0 0 1300 1300" preserveAspectRatio="xMidYMid slice">${g}</svg>`, pin = (x, y, t) => `<circle cx="${x}" cy="${y}" r="42" fill="#fff"/><text x="${x}" y="${y + 17}" text-anchor="middle" font-family="ST,MA,serif" font-style="italic" font-size="58" fill="#0f2d3a">${t}</text>`;
const table = x => svg(`<image href="${x.img('ban-an.webp')}" width="1300" height="1300"/>${pin(...PIN.x, 'x')}${pin(...PIN.y, 'y')}${pin(...PIN.z, 'z')}`), PIN = {x: [330, 700], y: [935, 385], z: [215, 430]};

// ---------- 1. merge two bills, take one person out, share the rest. x: chicken rice, y: one satay stick, z: lime juice ----------
const B1 = [['x', 3], ['y', 10], ['z', 2]], B2 = [['y', 5], ['z', 4], ['', -3], ['x', 2]], term = ([v, k]) => v ? k + i(v) : num(k);
const dish = {x: 'dĩa cơm gà', y: 'xiên satay', z: 'li nước chanh', '': 'phiếu giảm giá'};
function merge(x) {
  if (!merge.pre) { merge.pre = new Image(); merge.pre.src = x.img('satay.webp'); }
  const s = x.s; s.got = s.got || []; const done = s.got.length === 3, sum = ['x', 'y', 'z'].filter(v => s.got.includes(v)).map(v => term([v, B1.find(q => q[0] === v)[1] + B2.find(q => q[0] === v)[1]])).join(' + ');
  const row = (B, r) => B.map((q, j) => { const u = s.got.includes(q[0]) || (done && !q[0]); return `<button class="sg-chip ${u ? 'used' : ''} ${s.a && s.a[0] === r && s.a[1] === j ? 'sel' : ''}" data-r="${r}" data-j="${j}" ${u ? 'disabled' : ''}>${term(q)}</button>`; }).join('');
  return {view: table(x), title: 'Hai bàn, một hoá đơn', text: `Một dĩa cơm gà giá ${X} đô, một xiên satay ${Y} đô, một li nước chanh ${Z} đô. Bấm từng cặp gộp được với nhau.`,
    body: `<div class="sg-bill"><div class="sg-row"><span>Bàn 1</span><div class="sg-chips">${row(B1, 0)}</div></div><div class="sg-row"><span>Bàn 2</span><div class="sg-chips">${row(B2, 1)}</div></div></div><div class="eq m sg-sum">${i('P')} = ${sum || '...'}${done ? ' − 3' : ''}</div>${done ? say('ok', `<b>Xong, P đã được thu gọn.</b> 3${m(X)} và 2${m(X)} là hai đơn thức đồng dạng nên cộng được. −3 là phiếu giảm giá nên đứng riêng.`) : s.no ? say('no', s.no) : say('', s.got.length ? 'Còn cặp nào cùng món nữa không? Gói khăn giấy trên bàn là để giữ chỗ, ở đây gọi là chope.' : 'Chọn một ô ở bàn 1 và một ô ở bàn 2. Cơm gà này do người gốc Hải Nam mang tới Singapore.')}`, ok: done, next: 'Minh trả riêng',
    wire: x => x.root.querySelectorAll('.sg-chip').forEach(b => b.onclick = () => {
      const r = +b.dataset.r, j = +b.dataset.j, s = x.s; s.no = ''; if (!s.a || s.a[0] === r) { s.a = s.a && s.a[1] === j ? null : [r, j]; return x.update(); }
      const p = (r ? B1 : B2)[s.a[1]], q = (r ? B2 : B1)[j]; s.a = null;
      if (p[0] === q[0]) s.got = [...s.got, p[0]]; else s.no = `<b>Không đồng dạng thì không gộp được.</b> ${Math.abs(p[1])} ${p[0] ? dish[p[0]] : 'đô giảm giá'} và ${Math.abs(q[1])} ${q[0] ? dish[q[0]] : 'đô giảm giá'} có giá khác nhau.`; x.update(); })};
}
const minus = x => ({view: table(x), title: 'Minh trả phần của mình', text: `Minh ăn một dĩa cơm gà, 5 xiên satay và dùng phiếu 3 đô. Các bạn còn lại trả bao nhiêu?`,
  body: `<div class="eq m sg-long">(5${X} + 15${Y} + 6${Z} − 3) − (${X} + 5${Y} − 3)</div>`,
  ask: {cols: 1, cls: 'm', idle: 'Bỏ ngoặc có dấu trừ đằng trước thì dấu bên trong đổi thế nào?', right: `<b>Phiếu 3 đô đi theo Minh.</b> Thử ${m(`${X} = 6, ${Y} = 1, ${Z} = 2`)}: 54 − 8 = 46, đa thức này cũng ra 46.`,
    opts: [[`<span class="sg-o">4${X} + 10${Y} + 6${Z} − 6</span>`, 0, '<b>Số 3 bị trừ hai lần.</b> −(−3) là +3, nên −3 + 3 = 0.'], [`<span class="sg-o">4${X} + 10${Y} + 6${Z}</span>`, 1], [`<span class="sg-o">4${X} + 10${Y} + 6${Z} − 3</span>`, 0, '<b>Phiếu là của Minh.</b> Minh dùng rồi thì phần còn lại không được giảm nữa: −3 − (−3) = 0.']]}});
const share = x => { const g = x.slider('n', {min: 2, max: 9, value: 3, label: 'Số bạn trong nhóm'}), n = x.s.n; return {view: `<img class="bg" alt="Dĩa satay với nước chấm đậu phộng" src="${x.img('satay.webp')}"><div class="mt"><small>Cả nhóm trả</small><small>Mỗi bạn</small><b>${16 * n} đô</b><b>16 đô</b></div>`,
  title: 'Chia đều cho cả nhóm', text: `${N} bạn, ai cũng một dĩa cơm gà và 10 xiên satay. Cả nhóm trả ${m(`${N}${X} + 10${N}${Y}`)}. Kéo để đổi số bạn, với ${m(`${X} = 6`)}, ${m(`${Y} = 1`)}.`,
  body: `${g}<div class="eq m">(${N}${X} + 10${N}${Y}) : ${N} = ?</div>`,
  ask: {cls: 'm qs', idle: `Đang có ${n} bạn. Phần của mỗi bạn có đổi theo ${m(N)} không?`, right: `<b>Chia từng hạng tử cho ${m(N)}.</b> Nhóm đông hay ít thì mỗi người vẫn trả chừng đó. Văn hoá ăn chung ở hawker được UNESCO ghi danh năm 2020.`,
    opts: [[`${X} + 10${N}${Y}`, 0, `<b>Mới chia tiền cơm.</b> Tiền satay cũng phải chia cho ${m(N)}.`], [`${N}${X} + 10${Y}`, 0, `<b>Mới chia tiền satay.</b> Tiền cơm cũng phải chia cho ${m(N)}.`], [`${X} + 10${Y}`, 1]]}}; };

// ---------- 2. living wall panel: (x + 3)(x + 2) ----------
const LAB = [`${X}${M2}`, `3${X}`, `2${X}`, '6'], SP = 'gplr';
function wall(x, v, o = {}) {
  const c = 88, W = (v + 3) * c, H = (v + 2) * c, x0 = 650 - W / 2 + 20, y0 = 650 - H / 2 + 22; let s = '';
  for (let r = 0; r < v + 2; r++) for (let k = 0; k < v + 3; k++) { const q = (r >= v ? 2 : 0) + (k >= v ? 1 : 0), dim = o.on !== undefined && o.on !== q; s += `<image href="${x.img(`cay-${SP[q]}.webp`)}" x="${x0 + k * c - 5}" y="${y0 + r * c - 5}" width="${c + 10}" height="${c + 10}" ${dim ? 'opacity=".38"' : ''}/>`; }
  const ln = (a, b, d, e, w = 7) => `<path d="M${a} ${b}L${d} ${e}" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`, xs = x0 + v * c, ys = y0 + v * c, t = o.t || [];
  const put = (q, a, b) => t[q] ? `<text x="${a}" y="${b + 22}" text-anchor="middle" font-family="ST,MA,serif" font-size="74" fill="#fff" stroke="#0f2d3a" stroke-width="16" paint-order="stroke" stroke-linejoin="round">${t[q]}</text>` : '';
  return svg(`<image href="${x.img('than-cay.webp')}" width="1300" height="1300"/><rect x="${x0 - 14}" y="${y0 - 14}" width="${W + 28}" height="${H + 28}" fill="#14261d" stroke="#fff" stroke-width="7"/>${s}${ln(xs, y0, xs, y0 + H)}${ln(x0, ys, x0 + W, ys)}
   ${T(x0 + v * c / 2, y0 - 34, o.num ? v : 'x', {m: !o.num, s: 60})}${T(xs + 1.5 * c, y0 - 34, '3', {s: 52})}${T(x0 - 50, y0 + v * c / 2 + 18, o.num ? v : 'x', {m: !o.num, s: 60})}${T(x0 - 50, ys + c + 18, '2', {s: 52})}
   ${put(0, x0 + v * c / 2, y0 + v * c / 2)}${put(1, xs + 1.5 * c, y0 + v * c / 2)}${put(2, x0 + v * c / 2, ys + c)}${put(3, xs + 1.5 * c, ys + c)}`);
}
const TX = ['<tspan font-style="italic">x</tspan><tspan dy="-26" font-size="46">2</tspan>', '3<tspan font-style="italic">x</tspan>', '2<tspan font-style="italic">x</tspan>', '6'];
const grow = x => { const g = x.slider('v', {min: 1, max: 6, value: 2, label: 'Cạnh ô vuông ban đầu'}), v = x.s.v, n = (v + 3) * (v + 2), hit = n === 56; return {view: wall(x, v, {num: 1}), title: 'Ghép tấm vườn đứng', text: `Thân Siêu cây phủ bằng những tấm vườn đứng. Tấm này là ô vuông cạnh ${X} chậu, nối thêm 3 cột và 2 hàng. Kéo tới khi đủ 56 chậu.`,
  body: `${g}<div class="eq m">(${v} + 3)(${v} + 2) = ${n}</div>${hit ? say('ok', `<b>Đúng, ${m(X)} = 5.</b> 8 cột, 7 hàng, 56 chậu.`) : say('', n < 56 ? 'Chưa đủ 56 chậu. Tăng cạnh ô vuông lên.' : 'Quá 56 chậu rồi. Giảm bớt.')}`, ok: hit, next: 'Thay số bằng chữ'}; };
function parts(x) {
  const s = x.s, k = s.k || 0, OPT = [['6', 3], [`${X}${M2}`, 0], ['5', -1], [`3${X}`, 1], [`2${X}`, 2]], WHAT = [`Mảng xanh đậm rộng ${m(X)}, cao ${m(X)}.`, `Mảng hồng rộng 3, cao ${m(X)}.`, `Mảng xanh nõn rộng ${m(X)}, cao 2.`, 'Mảng đỏ rộng 3, cao 2.'], done = k > 3;
  return {view: wall(x, 5, {on: done ? undefined : k, t: TX.map((t, j) => j < k ? t : '')}), title: 'Bốn mảng màu, bốn tích', text: done ? `Cả tấm là ${m(`(${X} + 3)(${X} + 2)`)}, cũng là bốn mảng cộng lại.` : `${WHAT[k]} Mảng này có bao nhiêu chậu?`,
    body: `<div class="sg-four">${OPT.map(([t, q]) => `<button data-q="${q}" ${done ? 'disabled' : ''}>${t}</button>`).join('')}</div>${done ? say('ok', '<b>Đủ bốn mảng.</b> Không mảng nào bị bỏ sót.') : s.no ? say('no', s.no) : say('', 'Số chậu bằng số cột nhân số hàng.')}`, ok: done, next: 'Cộng lại',
    wire: x => x.root.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const q = +b.dataset.q, s = x.s, k = s.k || 0; s.no = ''; if (k > 3) return; if (q === k) s.k = k + 1; else s.no = q < 0 ? (k === 3 ? '<b>3 + 2 là cộng hai cạnh.</b> Đếm chậu thì phải nhân.' : '<b>Chưa đúng.</b> Lấy số cột nhân số hàng của mảng đang sáng.') : '<b>Chưa đúng.</b> Lấy số cột nhân số hàng của mảng đang sáng.'; x.update(); })};
}
const total = x => ({view: wall(x, 5, {t: TX}), title: 'Khai triển thành một đa thức', text: `${m(`(${X} + 3)(${X} + 2)`)} bằng đa thức nào?`,
  ask: {cls: 'm qs', idle: 'Hai mảng nào cộng được với nhau?', right: `<b>3${m(X)} + 2${m(X)} = 5${m(X)}.</b> Thử ${m(`${X} = 5`)}: 25 + 25 + 6 = 56, đúng số chậu lúc nãy.`,
    opts: [[`${X}${M2} + 6`, 0, `<b>Thiếu hai mảng bên cạnh.</b> Thử ${m(`${X} = 5`)}: 25 + 6 = 31, chưa tới 56 chậu.`], [`${X}${M2} + 5${X} + 6`, 1], [`${X}${M2} + 5${X} + 5`, 0, '<b>Mảng đỏ có 3 · 2 = 6 chậu.</b> 5 là 3 + 2.']]}});

// ---------- 3. "++" on a restaurant menu: 10% service, then 9% tax on the total ----------
function plus(x) {
  const s = x.s, a = !!s.a, b = !!s.b, v = 20 * (a ? 1.1 : 1) * (b ? 1.09 : 1);
  const steps = !s.first ? '20' : s.first === 'a' ? `20 · 1,1 = 22${b ? '<br>22 · 1,09 = 23,98' : ''}` : `20 · 1,09 = 21,80${a ? '<br>21,80 · 1,1 = 23,98' : ''}`, both = a && b;
  return {view: `<img class="bg" alt="Dĩa satay" src="${x.img('satay.webp')}"><div class="mt"><small>Trong thực đơn</small><small>Phải trả</small><b>20++</b><b>${v.toFixed(2).replace('.', ',').replace(',00', '')} đô</b></div>`, title: 'Hai dấu cộng ở thực đơn',
    text: 'Ở quầy hawker, dĩa satay 20 đô thì trả 20 đô. Nhà hàng ghi 20++ là còn hai khoản nữa. Bấm để cộng từng khoản.',
    body: `<div class="sg-plus"><button data-p="a" class="${a ? 'sel' : ''}">+ 10% phí phục vụ</button><button data-p="b" class="${b ? 'sel' : ''}">+ 9% thuế</button></div><div class="eq m">${steps}</div>${both ? say('ok', '<b>23,98 đô.</b> Bấm bỏ rồi cộng theo thứ tự ngược lại xem có khác không.') : say('', a || b ? 'Khoản thứ hai tính trên số tiền mới.' : 'Cộng khoản nào trước cũng được.')}`, ok: both, next: 'Soát lại hoá đơn',
    wire: x => x.root.querySelectorAll('[data-p]').forEach(q => q.onclick = () => { const k = q.dataset.p, s = x.s, o = k === 'a' ? 'b' : 'a'; s[k] = s[k] ? 0 : 1; if (s[k] && !s[o]) s.first = k; else if (!s[k]) s.first = s[o] ? o : ''; x.update(); })};
}
const check = x => ({view: `<img class="bg" alt="Dĩa satay" src="${x.img('satay.webp')}"><div class="mt"><small>Gộp 19%</small><small>Hoá đơn thật</small><b>23,80</b><b>23,98</b></div>`, title: 'Tiền lệch ở đâu ra?', text: 'Bạn cùng bàn cộng 10% với 9% thành 19%, ra 23,80 đô. Vì sao thiếu 0,18 đô?',
  ask: {cols: 1, idle: 'Thử tìm xem 0,18 là 9% của số nào.', right: '<b>Đúng, 9% của 2 đô là 0,18 đô.</b> Tăng 10% rồi tăng tiếp 9% không giống tăng một lần 19%.',
    opts: [['Thuế 9% còn tính trên cả 2 đô phí phục vụ', 1], ['Phải tính 9% trước rồi mới tính 10%', 0, '<b>Đổi thứ tự vẫn ra 23,98.</b> 20 · 1,09 · 1,1 bằng 20 · 1,1 · 1,09.'], ['Máy tính tiền tự làm tròn lên', 0, '<b>Không có làm tròn nào cả.</b> 20 · 1,1 · 1,09 đúng bằng 23,98.']]}});

// ---------- reward: light show mixed live from three separately rendered light groups ----------
const PAL = [[1.25, .16, 1.7], [.10, .60, 1.9], [1.9, .52, .12], [.12, 1.5, .55], [1.9, .12, .30], [1.5, 1.0, .14]];
function show({root, layer, img, calm}) {
  const cv = document.createElement('canvas'), base = root.querySelector('.bg[data-i="2"]'), tip = root.querySelector('.sg-tip'); cv.className = 'sg-gl'; cv.width = cv.height = 1300; cv.setAttribute('aria-label', 'Vườn Siêu cây ban đêm, chạm để đổi màu đèn'); root.insertBefore(cv, root.querySelector('.shade'));
  const gl = cv.getContext('webgl', {alpha: false}); if (!gl) { cv.remove(); tip.remove(); return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision highp float;varying vec2 u;uniform sampler2D L,R;uniform vec3 a,b,c;vec3 q(vec3 x){return (x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);}void main(){vec3 l=texture2D(L,u).rgb,r=texture2D(R,u).rgb;l=l*l*4.;r=r*r*4.;vec3 x=r+l.r*a+l.g*b+l.b*c;x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;x=q(x);x=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x;gl_FragColor=vec4(pow(clamp(x,0.,1.),vec3(.4545)),1.);}'));
  gl.linkProgram(p); gl.useProgram(p); const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const lo = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(lo); gl.vertexAttribPointer(lo, 2, gl.FLOAT, false, 0, 0);
  let ready = 0; ['L', 'R'].forEach((n, k) => { const im = new Image(); im.onload = () => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(gl.getUniformLocation(p, n), k); ready++; }; im.src = img(`den-${n}.webp`); });
  const idx = [0, 1, 2], cur = idx.map(k => [...PAL[k]]), hit = [0, 0, 0]; let ac, on = 0, t0 = performance.now();
  // which group is under the finger: centre and outer tall trees are A, left ones B, right ones C
  layer.style.touchAction = 'manipulation'; layer.onclick = e => { if (!on) return; const r = cv.getBoundingClientRect(), s = Math.max(r.width, r.height), [ox, oy] = getComputedStyle(cv).objectPosition.split(' ').map(v => parseFloat(v) / 100), px = (e.clientX - r.left - (r.width - s) * ox) / s, py = (e.clientY - r.top - (r.height - s) * oy) / s, k = Math.abs(px - .49) < .17 && py < .42 || Math.abs(px - .49) < .07 || px < .13 && py < .55 || px > .85 && py < .55 ? 0 : px < .49 ? 1 : 2;
    idx[k] = (idx[k] + 1) % PAL.length; if (idx[k] === idx[(k + 1) % 3] || idx[k] === idx[(k + 2) % 3]) idx[k] = (idx[k] + 1) % PAL.length; if (idx[k] === idx[(k + 1) % 3] || idx[k] === idx[(k + 2) % 3]) idx[k] = (idx[k] + 1) % PAL.length; hit[k] = 1;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const f = [523.25, 587.33, 659.25, 783.99, 880, 1046.5][idx[k]]; [1, 2, 3].forEach((h, j) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * h / 2; g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime([.10, .04, .015][j], ac.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + 1.6 / h); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + 1.7); }); } catch (_) {} };
  const U = ['a', 'b', 'c'].map(n => gl.getUniformLocation(p, n)); let last = t0;
  (function loop(now) { if (!cv.isConnected) { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); if (ac) ac.close(); return; } requestAnimationFrame(loop); if (!root.classList.contains('on')) return;
    const want = ready === 2 && base.style.opacity === '1'; if (want !== on) { on = want; cv.style.opacity = on ? 1 : 0; layer.style.cursor = on ? 'pointer' : ''; if (tip) tip.style.visibility = on ? '' : 'hidden'; } if (!on) return;
    const dt = Math.min(.1, (now - last) / 1000 || 0), t = (now - t0) / 1000; last = now; cur.forEach((c, k) => { hit[k] *= Math.exp(-dt * 2.2); const w = calm ? 1 : .80 + .28 * Math.sin(t * 1.5 - k * 2.1); PAL[idx[k]].forEach((v, j) => { c[j] += (v - c[j]) * Math.min(1, dt * 5); }); gl.uniform3f(U[k], ...c.map(v => v * (w + hit[k] * .9))); }); gl.drawArrays(gl.TRIANGLES, 0, 3); })(t0);
}

TRAVEL.city({
  id: 'singapore', name: 'Singapore', hint: 'Kéo ngang để ngắm quanh vườn Siêu cây', look: {n: 24, key: [0, 8, 16, 23], fx: [.5, .5]},
  acts: [
    {id: 'hoadon', name: 'Gộp hoá đơn hawker', sub: 'Đa thức nhiều biến, bài mới', thumb: 't-ban-an.webp', note: ['Hoá đơn hai bàn', 'P = 5x + 15y + 6z − 3. Chia đều thì mỗi bạn x + 10y'], steps: [merge, minus, share]},
    {id: 'vuon', name: 'Tấm vườn trên Siêu cây', sub: 'Đa thức một biến, ôn lớp 7', thumb: 't-than-cay.webp', note: ['Tấm vườn đứng', '(x + 3)(x + 2) = x² + 5x + 6, đủ 56 chậu khi x = 5'], steps: [grow, parts, total]},
    {id: 'cong', name: 'Giá 20++ là bao nhiêu?', sub: 'Phần trăm, ôn lớp 6', thumb: 't-satay.webp', note: ['Giá 20++', '20 · 1,1 · 1,09 = 23,98 đô'], steps: [plus, check]},
  ],
  reward: {go: 'Tối rồi, xem Siêu cây lên đèn', title: 'Siêu cây lên đèn', text: 'Vườn có 18 Siêu cây cao 25 tới 50 m, thân phủ cây thật. Tối nào đèn cũng sáng theo nhạc lúc 19:45 và 20:45.', scenes: [['k08', 'Chiều', '50% 50%'], ['hoang-hon', 'Hoàng hôn', '50% 50%'], ['dem', 'Tối', '50% 50%']], from: 1, to: 2,
    body: '<p class="sg-tip" style="visibility:hidden">Chạm vào từng cụm cây để đổi màu đèn</p>', wire: show},
  stamp: {line: '5x + 15y + 6z − 3', art: '<g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M92 118Q95 92 90 78Q84 62 66 56M108 118Q105 92 110 78Q116 62 134 56M100 118V58M96 80Q93 64 82 55M104 80Q107 64 118 55" stroke-width="4"/><path d="M64 55Q100 48 136 55" stroke-width="5"/><path d="M44 118Q46 100 43 90Q39 80 27 76M54 118Q52 100 55 90Q59 80 71 76M49 118V78" stroke-width="3.5"/><path d="M25 75Q49 70 73 75" stroke-width="4"/><path d="M146 118Q148 100 145 90Q141 80 129 76M156 118Q154 100 157 90Q161 80 173 76M151 118V78" stroke-width="3.5"/><path d="M127 75Q151 70 175 75" stroke-width="4"/><path d="M28 100Q100 88 172 100" stroke-width="4"/><path d="M20 120H180" stroke-width="3"/></g>'},
  about: ['Cách sắp cây, bờ hồ và nhà cao tầng phía sau là tưởng tượng. Hai biểu tượng có quy định riêng về sử dụng hình là Merlion và khách sạn Marina Bay Sands thì không vẽ.', 'Giá món, phiếu giảm 3 đô và tấm vườn 56 chậu là số của bài tập.', 'Có thật: 18 Siêu cây cao 25 tới 50 m, lối đi trên không dài 128 m, hai suất đèn 19:45 và 20:45, phí phục vụ thường là 10% và thuế 9% tính trên cả phí phục vụ.', 'Văn hoá hawker được UNESCO ghi danh năm 2020. Gói khăn giấy trên bàn là cách giữ chỗ, gọi là chope.'],
});
})();
