// Sydney: phân thức đại số (new). Reviews: Pythagore, xác suất.
(() => {
const {num, fr, say} = TRAVEL, i = t => `<i>${t}</i>`, X = i('x');
const css = document.createElement('style'); css.textContent = '.sydney-sum{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:6px;align-items:end;text-align:center}.sydney-sum small{display:block;font-size:13px;color:var(--soft);line-height:1.25}.sydney-sum b{font-family:SO,BV,sans-serif;font-weight:800;font-size:23px;line-height:1.2;white-space:nowrap}.sydney-sum u{text-decoration:none;font-size:22px;line-height:32px;color:var(--soft)}.sydney-hit b{color:var(--ok)}'; document.head.append(css);
const txt = (px, py, t, o = {}) => `<text x="${px}" y="${py}" text-anchor="${o.a || 'middle'}" font-size="${o.f || 44}" font-weight="700" fill="${o.c || '#fff'}" stroke="#0f2d3a" stroke-width="11" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const svg = (x, pic, alt, g) => `<svg id="sv" viewBox="0 0 1300 1300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt}"><image href="${x.img(pic)}" width="1300" height="1300"/>${g}</svg>`;

// ferry: 24 km each way, current 4 km/h. The picture shows where both ferries are after one hour
const KM = 24, CUR = 4, V = [4, 8, 12, 16, 20, 28], down = v => KM / (v + CUR), up = v => v > CUR ? KM / (v - CUR) : Infinity;
const LANE = {down: [285, 1010, 758], up: [1010, 285, 593]};   // from px, to px, lane height in the picture
const hours = h => h === Infinity ? 'mãi không tới' : num(h) + ' giờ';
function river(x, v, lab) {
  const q = (k, s) => { const [a, b] = LANE[k]; return a + (b - a) * Math.min(1, s / KM); }, dx = q('down', v + CUR), ux = q('up', Math.max(0, v - CUR));
  const line = (k, p) => { const [a, , y] = LANE[k]; return `<path d="M${a} ${y + 14}H${p}" stroke="#ffb400" stroke-width="7" stroke-linecap="round" opacity=".9"/><circle cx="${a}" cy="${y + 14}" r="11" fill="#ffb400"/>`; };
  const cl = p => Math.max(420, Math.min(880, p)), arrow = [400, 610, 820].map(p => `<path d="M${p} 664h74m-20 -15l20 15l-20 15" fill="none" stroke="#d8f0f2" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`).join('');
  return svg(x, 'river.webp', 'Hai chuyến phà trên sông, nhìn từ trên cao', `${line('up', ux)}${line('down', dx)}<image href="${x.img('boat-u.webp')}" x="${ux - 650}" y="0" width="1300" height="1300"/><image href="${x.img('boat-d.webp')}" x="${dx - 650}" y="0" width="1300" height="1300"/>${arrow}${txt(cl(ux), 516, lab[0])}${txt(cl(dx), 866, lab[1])}`);
}
const lesson = x => river(x, 20, ['ngược dòng: x − 4', 'xuôi dòng: x + 4']);

// sail: right triangle, mast 12 m, boom b, edge rope c. Pixel positions come from the render camera
const HEAD = [814, 138], TACK = [818, 1024], PM = 75, corner = b => [TACK[0] - PM * b, TACK[1]];
function sail(x, b, done) {
  const c = Math.hypot(12, b), hit = b === 5, C = corner(b), col = hit ? '#ffb400' : '#ff4b2b';
  return svg(x, 'mast.webp', 'Thuyền buồm trước cầu Cảng Sydney', `<path d="M${HEAD}L${TACK}L${C}Z" fill="${hit ? '#ffb400' : '#ffffff'}" opacity="${hit ? .32 : .28}"/><path d="M${TACK[0]} ${TACK[1] - 44}h-44v44" fill="none" stroke="#0f2d3a" stroke-width="6"/>
  <path d="M${HEAD}L${TACK}" stroke="#0f2d3a" stroke-width="9" stroke-linecap="round"/><path d="M${TACK}L${C}" stroke="#0f2d3a" stroke-width="9" stroke-linecap="round"/><path d="M${HEAD}L${C}" stroke="${col}" stroke-width="10" stroke-linecap="round"/>
  ${txt(TACK[0] + 24, 640, '12 m', {a: 'start'})}${txt((TACK[0] + C[0]) / 2, TACK[1] + 62, done === 1 ? 'b' : num(b) + ' m')}${txt((HEAD[0] + C[0]) / 2 - 30, 560, done ? '13 m' : num(c) + ' m', {a: 'end', c: hit ? '#ffd467' : '#fff'})}
  ${done ? '' : `<g style="cursor:grab"><circle cx="${C[0]}" cy="${C[1]}" r="70" fill="transparent"/><circle cx="${C[0]}" cy="${C[1]}" r="25" fill="#fff" stroke="#0f2d3a" stroke-width="7"/></g>`}`);
}

// pies: tray positions from the render camera, in rows from the back
const PIE = [[342, 457], [547, 457], [753, 457], [958, 457], [318, 618], [539, 618], [761, 618], [982, 618], [291, 806], [530, 806], [770, 806], [1009, 806]], ORD = [5, 2, 8, 11, 0, 7, 9, 3, 4, 10, 6, 1], TAKEN = 6;
function tray(x, k, gone) {
  const r = n => [92 + (n >> 2) * 8, 66 + (n >> 2) * 7];
  return svg(x, 'pie.webp', 'Khay mười hai chiếc bánh nhân thịt', ORD.slice(0, k).map(n => { const [a, b] = r(n), [u, v] = PIE[n]; return `<ellipse cx="${u}" cy="${v}" rx="${a}" ry="${b}" fill="#ffb400" fill-opacity=".20" stroke="#ffb400" stroke-width="9"/>${txt(u, v + 15, 'bò')}`; }).join('') + (gone ? `<ellipse cx="${PIE[TAKEN][0]}" cy="${PIE[TAKEN][1] + 4}" rx="112" ry="88" fill="#1b2226" opacity=".93"/>${txt(PIE[TAKEN][0], PIE[TAKEN][1] + 18, 'đã lấy', {f: 38})}` : ''));
}

TRAVEL.city({
  id: 'sydney', name: 'Sydney', hint: 'Kéo ngang để ngắm quanh cầu Cảng', look: {n: 24, key: [0, 8, 16, 23], fx: [.34, .68]},
  acts: [
    {id: 'pha', name: 'Phà xuôi, phà ngược', sub: 'Phân thức, bài mới', thumb: 't-pha.webp', note: ['Phà trên sông Parramatta', 'Cả đi lẫn về hết 48x : (x² − 16) giờ, x = 20 thì 2,5 giờ'], steps: [
      x => { const sl = x.slider('k', {min: 0, max: 5, value: 0, label: 'Tốc độ của phà khi nước đứng yên'}), v = V[x.s.k], a = down(v), b = up(v), T = a + b, hit = v === 20;
        return {view: river(x, v, [`ngược dòng: ${v - CUR} km/h`, `xuôi dòng: ${v + CUR} km/h`]), title: 'Cả đi lẫn về', text: `Mỗi lượt 24 km, nước chảy 4 km/h. Chỉnh máy để cả hai lượt hết đúng 2,5 giờ. Hình là lúc phà đã chạy 1 giờ, tốc độ máy <b>${v} km/h</b>.`,
          body: `${sl}<div class="sydney-sum ${hit ? 'sydney-hit' : ''}"><div><small>xuôi</small><b>${hours(a)}</b></div><u>+</u><div><small>ngược</small><b>${b === Infinity ? '?' : hours(b)}</b></div><u>=</u><div><small>tổng</small><b>${b === Infinity ? '?' : hours(T)}</b></div></div>` + (hit ? say('ok', '<b>Đúng 2,5 giờ.</b> Giờ viết thành công thức để tính cho mọi tốc độ.') : say('', v === 4 ? 'Máy chạy 4 km/h, nước đẩy lùi 4 km/h: phà ngược dòng đứng yên.' : T > 2.5 ? 'Còn lâu quá. Cho máy chạy nhanh hơn.' : 'Nhanh quá rồi. Giảm máy lại.')), ok: hit, next: 'Viết công thức'}; },
      x => ({view: lesson(x), title: 'Lượt ngược dòng', text: `Gọi tốc độ máy là ${X} km/h. Lượt ngược dòng 24 km mất bao nhiêu giờ?`, ask: {idle: `Nhớ lại lúc máy chạy 4 km/h: phà đứng yên, không có thời gian nào để ghi.`, right: `<b>Đúng, và ${X} phải khác 4.</b> Khi ${X} = 4 thì mẫu bằng 0, phân thức không xác định. Phà cần ${X} lớn hơn 4 mới tới nơi.`, opts: [[fr(24, `${X} + 4`), 0, '<b>Đó là lượt xuôi dòng.</b> Ngược dòng, nước cản phà nên tốc độ bị bớt 4.'], [fr(`${X} − 4`, 24), 0, '<b>Phân thức đang lộn ngược.</b> Thời gian là quãng đường chia cho tốc độ.'], [fr(24, `${X} − 4`), 1]]}}),
      x => ({view: lesson(x), title: 'Cộng hai lượt', body: `<div class="eq">${fr(24, `${X} + 4`)} + ${fr(24, `${X} − 4`)}</div>`, ask: {idle: `Hai mẫu khác nhau. Mẫu chung là (${X} + 4)(${X} − 4).`, right: `<b>24(${X} − 4) + 24(${X} + 4) = 48${X}.</b> Thử ${X} = 20: 960 : 384 = 2,5 giờ, khớp với lúc bạn chỉnh máy.`, opts: [[fr(48, `2${X}`), 0, `<b>Không cộng tử với tử, mẫu với mẫu.</b> Thử ${X} = 20: 48 : 40 chỉ được 1,2 giờ.`], [fr(`48${X}`, `${X}² − 16`), 1], [fr(48, `${X}² − 16`), 0, `<b>Quy đồng mẫu thì tử cũng phải nhân theo.</b> 24 thành 24(${X} − 4) và 24(${X} + 4).`]]}}),
      x => ({view: lesson(x), title: 'Tốc độ cả chuyến', text: '<b>Nâng cao.</b> Xuôi được nước đẩy, ngược bị nước cản. Tính cả chuyến 48 km, mỗi giờ phà đi được bao nhiêu km?', body: `<div class="eq">48 : ${fr(`48${X}`, `${X}² − 16`)}</div>`, ask: {idle: 'Chia cho một phân thức là nhân với phân thức nghịch đảo.', right: `<b>${X} = 20 thì được 384 : 20 = 19,2 km/h,</b> chưa tới 20. Phà ở lượt ngược dòng lâu hơn nên phần bị cản nặng hơn.`, opts: [[fr(`${X}² − 16`, X), 1], [X, 0, `<b>Hai lượt không bù nhau.</b> Với ${X} = 20, lượt ngược mất 1,5 giờ, lượt xuôi chỉ 1 giờ.`], [fr(X, `${X}² − 16`), 0, '<b>Bạn đang chia ngược.</b> Đây là thời gian chia cho quãng đường. Tốc độ là quãng đường chia cho thời gian.']]}}),
    ]},
    {id: 'buom', name: 'Căng buồm qua cầu', sub: 'Định lí Pythagore, ôn lại', thumb: 't-buom.webp', note: ['Cánh buồm', '13² − 12² = 25, nên cạnh đáy dài 5 m'], steps: [
      x => { const sl = x.slider('b', {min: 3, max: 8, step: .5, value: 8, label: 'Độ dài cạnh đáy của cánh buồm', flip: true}), b = x.s.b, c = Math.hypot(12, b), hit = b === 5;
        return {view: sail(x, b), title: 'Căng dây vừa khít', text: 'Buồm là một tam giác vuông, cạnh dọc cột dài 12 m. Kéo góc dưới tới khi dây viền chéo vừa hết 13 m.', body: sl + (hit ? say('ok', '<b>Vừa khít.</b> Cạnh đáy 5 m, dây viền 13 m.') : say('', c > 13 ? `Cần ${num(c)} m dây, mà bạn chỉ có 13 m. Thu góc buồm vào.` : `Mới dùng ${num(c)} m, dây còn thừa. Kéo góc buồm ra.`)), ok: hit, next: 'Tính không cần kéo',
          wire() { const sv = x.root.querySelector('#sv'), mv = e => { const t = sv.getScreenCTM().inverse(), u = t.a * e.clientX + t.e; x.s.b = Math.max(3, Math.min(8, Math.round((TACK[0] - u) / PM * 2) / 2)); x.update(); }; sv.onpointerdown = e => { x.s.on = true; try { sv.setPointerCapture(e.pointerId); } catch (_) {} mv(e); }; sv.onpointermove = e => { if (x.s.on) mv(e); }; sv.onpointerup = sv.onpointercancel = () => { x.s.on = false; }; }}; },
      x => ({view: sail(x, 5, 1), title: 'Tính cạnh đáy', text: `Góc vuông nằm ở chân cột buồm. Dòng nào tìm đúng cạnh đáy ${i('b')}?`, ask: {cols: 1, idle: 'Cạnh nào đối diện với góc vuông?', right: `<b>${i('b')}² = 169 − 144 = 25, nên ${i('b')} = 5 m.</b> Cả cánh buồm rộng 12 · 5 : 2 = 30 m².`, opts: [[`${i('b')} = 13 − 12`, 0, '<b>Trừ bình phương, không trừ độ dài.</b> Thử lại: 12² + 1² = 145, chưa bằng 13² = 169.'], [`${i('b')}² = 13² + 12²`, 0, '<b>13 m là cạnh huyền.</b> Cạnh góc vuông phải ngắn hơn cạnh huyền, nên ở đây là phép trừ.'], [`${i('b')}² = 13² − 12²`, 1]]}}),
    ]},
    {id: 'banh', name: 'Bốc bánh nhân thịt', sub: 'Xác suất, ôn lại', thumb: 't-banh.webp', note: ['Khay bánh nhân thịt', 'Còn 11 chiếc, 4 chiếc nhân bò: 4/11'], steps: [
      x => { const sl = x.slider('k', {min: 0, max: 12, value: 9, label: 'Số bánh nhân bò'}), k = x.s.k, hit = k === 4;
        return {view: tray(x, k), title: 'Khay bánh bí mật', text: 'Khay có 12 chiếc, nhân bò hoặc nhân gà, bên ngoài giống hệt nhau. Xếp mấy chiếc nhân bò để lấy bừa một chiếc thì xác suất trúng bò là 1/3?', body: `${sl}<div class="eq">${fr(k, 12)}</div>` + (hit ? say('ok', '<b>4 trên 12 là 1/3.</b> Người bán biết, còn bạn thì phải bốc.') : say('', k > 4 ? 'Trúng bò dễ quá. Bớt nhân bò đi.' : 'Ít nhân bò quá. Thêm vào.')), ok: hit, next: 'Mời bạn bốc trước'}; },
      x => ({view: tray(x, 4, true), title: 'Bạn đi trước một lượt', text: 'Bạn cùng nhóm lấy trước một chiếc, cắn thử thì ra nhân gà. Tới lượt bạn, xác suất trúng nhân bò là bao nhiêu?', ask: {idle: 'Đếm lại xem trên khay còn gì.', right: '<b>Còn 11 chiếc, vẫn 4 chiếc nhân bò.</b> Người Úc cầm bánh trên tay, ăn nóng với sốt cà chua, nhất là khi xem bóng.', opts: [[fr(4, 11), 1], [fr(4, 12), 0, '<b>Khay không còn 12 chiếc.</b> Một chiếc đã được lấy đi.'], [fr(3, 11), 0, '<b>Chiếc bị lấy là nhân gà.</b> Số bánh nhân bò vẫn còn nguyên 4.']]}}),
    ]},
  ],
  reward: {go: 'Sắp giao thừa, ra xem pháo hoa', title: 'Giao thừa', text: 'Đêm 31/12, hơn một triệu người ra quanh cảng xem pháo hoa. Vòm cầu Cảng rộng 503 m, đỉnh cao 134 m, có từ năm 1932. Vịnh nơi phà cập bến có tên cổ là Warrane.', scenes: [['k00', 'Sáng', '22% 50%'], ['dusk', 'Hoàng hôn', '50% 50%'], ['night', 'Nửa đêm', '62% 50%']], from: 1, to: 2},
  stamp: {line: '48x : (x² − 16)', art: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M34 98Q100 22 166 98" stroke-width="6"/><path d="M46 98Q100 44 154 98" stroke-width="3"/><path d="M60 74V92M76 62V92M92 56V92M108 56V92M124 62V92M140 74V92" stroke-width="2.4"/><path d="M20 93H180" stroke-width="4"/><path d="M27 66V104M34 66V104M27 66H34M166 66V104M173 66V104M166 66H173" stroke-width="3"/><path d="M66 107H126L118 117H74Z" fill="currentColor" stroke-width="2"/><path d="M78 106V101H112V106" stroke-width="3"/><path d="M24 112H52M140 112H176" stroke-width="3"/></g>'},
  about: ['Nhà cửa, bờ sông và tàu thuyền quanh cầu là tưởng tượng, vẽ theo kiểu ở đây.', 'Nhà hát Con Sò không có trong cảnh, vì đơn vị quản lí giữ quyền với hình ảnh của nhà hát.', 'Cầu Cảng: vòm 503 m, đỉnh cao 134 m, thông xe 19/3/1932. Phà chạy trên sông Parramatta từ năm 1831. Có hôm nước ròng quá thấp, đoạn cuối phải đổi sang xe buýt.', 'Quãng 24 km, dòng chảy 4 km/h, tốc độ phà, cỡ buồm và số bánh là số của bài tập, không phải số thật.'],
});
})();
