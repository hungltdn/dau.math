import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Sample data and the list of screens. To cover a new screen, add one line to `screens`.
const day = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const iso = n => { const d = day(n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const vn = n => { const d = day(n); return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };
const GIFTS = [['Đi khu vui chơi', 10], ['Ăn bánh kẹp', 9], ['Đi thăm ông bà ngoại ở Hội An cuối tuần', 8.5], ['Tấm hình dán', 8], ['Đi xem phim', 9.5], ['Uống trà sữa', 8]];

/* a child who has played for a while: long lists, long names, full bags */
export function seed() {
  const stars = {}, hatched = {}; for (let i = 0; i < 20; i++) stars[i] = 1 + i % 3; for (let i = 1; i < 20; i += 2) hatched[i] = 1;
  const log = {}; [0, -1, -2, -4].forEach((n, i) => log[iso(n)] = { q: 24 + i * 9, ok: 17 + i * 6, s: 600, k: { z1: [9, 4], n5: [8, 5] } });
  return {
    'dd-profiles': { list: [{ s: 'dau-den', n: 'Đậu Đen', u: 1, b: '23-12' }, { s: 'be-2', n: 'Nguyễn Hoàng Bảo Ngọc', u: 1 }, { s: 'be-3', n: 'Mít', u: 1 }], active: 'dau-den' },
    'dd-here': ['dau-den', 'be-2', 'be-3'],
    'ddp-v1': { lv: 'kho', coins: 12345, stars, hatched, chars: ['xanh', 'do', 'phong', 'metrang', 'meden', 'nanh', 'bi', 'dieu', 'bap', 'sen'], garden: [{ id: 'xoai', x: 30, y: 60 }, { id: 'nha', x: 60, y: 70 }], bag: { hoa: 2, rao: 11, coixay: 1 }, quest: null, seen: 20, hello: 1, buddy: 'do', sets: {} },
    'ddp-log': log, 'ddp-days': { L: [iso(0), iso(-1), iso(-2)] }, 'ddp-allth': true, 'ddp-thnew': 1, 'ddp-placed': 1, 'ddp-frq': 1, 'ddp-fr': 'dau', 'ddp-view': 'map', 'ddp-gh': 0, 'dd2-voice': false,
    'ddp-world': Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(z => [z, { n: 12, d: 0, s: 0 }])),
    'dd2-rw': ['Đi khu vui chơi', 'Ăn bánh kẹp', 'Tấm hình dán'],
    'dd2-gifts': GIFTS.map(([g, s], i) => ({ d: vn(-i), s, g, name: 'Tổng hợp', given: false })).concat([{ d: vn(-9), s: 9, g: 'Đi bơi', name: 'Tổng hợp', given: true }]),
    'dd2-tests': [10, 9, 8.5, 4, 7.5, 6, 2.5, 8, 9].map((s, i) => ({ d: vn(-i), name: 'Tổng hợp', s, t: 300, ok: 8, n: 10 })),
    'dd2-stats': { z1: { t: 9, w: 4 }, n5: { t: 8, w: 5 } }
  };
}

const T = 'window.__t', wait = (p, ms) => p.waitForTimeout(ms);
const open = (p, js, ms = 250) => p.evaluate(js).then(() => wait(p, ms));
const gifts = n => `${T}.store.set('dd2-gifts',${JSON.stringify(seed()['dd2-gifts'])}.slice(0,${n}));`;
const parent = (pg, pre = '') => p => open(p, `${pre}openParent();${T}.pg='${pg}';document.querySelector('#ov').innerHTML=parentHTML()`, 120);
const tab = (v, ms = 500) => p => open(p, `go('${v}',true)`, ms);
const sheet = js => p => open(p, `go('map',true);${js}`, 300);
/* one question of a given kind, before and after the answer is explained */
/* help: 0 the question, 1 to 3 the steps of the hint, 4 the way shown after the last miss. No lesson first: every kind counts as taught */
const play = (kind, vert, help) => p => open(p, `(()=>{const t=${T},sk=t.store.get('ddp-sk',{});ddBai.ds().forEach(x=>{(sk[x]=sk[x]||{b:0}).t='2026-01-01'});t.store.set('ddp-sk',sk);localStorage.setItem('dd-vert','${vert ? 1 : 0}');startPlay(0,true);const v=document.querySelector('.vtog [data-v="${vert ? 1 : 0}"]');v&&v.click();const qs=t.P.qs;qs[0]=t.G['${kind}']();renderQ();${help === 4 ? "answer(-1);answer(-1);answer(-1);const d=document.querySelector('#hintBox details');if(d)d.open=true;" : help ? `t.P.h=${help - 1};ddBai.goi(qs[0],t.P,document.querySelector('#qa'));` : ''}})()`, help ? 400 : 120);
/* one step of the lesson of a kind, with every tap done */
const lesson = (kind, i, taps) => p => open(p, `(()=>{const t=${T};startPlay(0,true);ddBai.bai('${kind}',document.querySelector('#ov'),{x:'✕',spk:'♪',xong(){}});for(let n=0;n<${i};n++){for(let g=0;g<30&&!document.querySelector('#ov [data-bh=tiep]');g++){const c=document.querySelector('#ov [data-bh=cham]');if(c)c.click();else document.querySelectorAll('#ov [data-bhc]').forEach(b=>b.click())}document.querySelector('#ov [data-bh=tiep]').click()}${taps ? "for(let g=0;g<30;g++){const c=document.querySelector('#ov [data-bh=cham]');if(!c)break;c.click()}" : ''}})()`, 120);
const result = (right, i = 1) => p => open(p, `(()=>{const t=${T};startPlay(${i},true);const P=t.P;P.k=P.qs.length-1;P.res=P.qs.map((_,k)=>({ok:true,first:k<${right}}));results()})()`, 1200);
let visit = 0;
const learn = (view, js, ms = 500) => async p => {
  const q = 'v=' + ++visit;
  await p.evaluate(`${T}.store.set('dd2-view','${view}');(()=>{const f=document.querySelector('#learn');f.dataset.early='';f.src='hoc-toan.html?${q}#embed';go('learn',true)})()`);
  let f; for (let n = 0; n < 300 && !f; n++) { await wait(p, 100); const x = p.frames().find(x => x.url().includes(q + '#')); if (x && await x.evaluate('!!window.__t&&!!document.querySelector("#game").children.length').catch(() => false)) f = x; }
  if (!f) throw new Error('the practice page did not start');
  if (js) await f.evaluate(js); await wait(p, ms); return f;
};
const test = score => `(()=>{const t=${T},qs=buildTest(-1,0),n=qs.length,ok=Math.round(n*${score}/10);t.S={lv:-1,df:0,qs,i:n-1,tries:0,typed:'',res:qs.map((_,i)=>({ok:i<ok,first:i<ok,given:0})),phase:'end',done:true,mode:'test',start:Date.now()-3e5};finishTest();t.S.phase='end';t.S.counted=1;render()})()`;
const land = z => async p => { await open(p, `go('map',true);{const b=document.querySelector('[data-land="${z}"]');b.scrollIntoView({block:'center'});landOpen(b,${z})}`, 100); await p.waitForSelector('#land.on .wm-q.in', { timeout: 30000 }); await wait(p, 1000); };
const space = (js, ms = 2500) => async p => { await open(p, `go('map',true);{const b=document.querySelector('[data-land="7"]');b.scrollIntoView({block:'center'});landOpen(b,7)}`, 100); await p.waitForSelector('#land.on.s3 .s3-c button', { timeout: 30000 }); await wait(p, 1500); if (js) await open(p, js, ms); };
/* a finger on "Đã trao" of the second gift must hand over that gift and no other */
const handOver = async p => {
  await parent('gift', gifts(3))(p); const b = p.locator('[data-pgift="1"]'); await b.scrollIntoViewIfNeeded(); const q = await b.boundingBox(); await p.touchscreen.tap(q.x + q.width / 2, q.y + q.height / 2); await wait(p, 200);
  const g = await p.evaluate(`${T}.store.get('dd2-gifts',[]).map(x=>x.given)`); if (String(g) !== 'false,true,false') throw new Error('"Đã trao" handed over the wrong gift: ' + g);
};
const khoi = (mode, js, ms = 1200) => async p => { await p.waitForFunction('!ddKhoi.isOpen&&!document.querySelector("#khoi,#land")', null, { timeout: 10000 }); await p.evaluate(`khoiOpen(document.body,'${mode}')`); await p.waitForFunction('window.ddKP&&ddKP.isOpen', null, { timeout: 30000 }); await wait(p, ms); if (js) { await p.evaluate(js); await wait(p, ms); } };
const JOBS = ['cau', 'nha', 'duong', 'cong', 'ruong', 'coixay'];

const age = id => p => open(p, `document.querySelector('[data-ag="${id}"]').click()`, 400);

/* the travel world (public/du-lich/) runs in a frame; every open city is walked: each step, each answer, each slider at both ends */
const trip = async (p, js, ms = 250) => { await p.waitForSelector('#dlBox.dl-ok', { timeout: 30000 }); const f = p.frames().find(x => x.url().includes('du-lich/')); await f.waitForSelector('body[data-ready]', { timeout: 30000 }); if (js) await f.evaluate(js); await wait(p, ms); return f; };
export const student = city => ({ 'dd-profiles': { list: [{ s: 'be-2', n: 'Nguyễn Hoàng Bảo Ngọc', u: 1 }], active: 'be-2' }, 'ddp-age': '11-14', 'ddp-dl': { city, done: {}, grade: 8 } });
export function trips() {
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../public/du-lich'), W = {}, out = [];
  new Function('window', fs.readFileSync(path.join(dir, 'cities.js'), 'utf8'))(W);
  const at = (name, js, ms) => out.push(['du lịch ' + name, p => trip(p, `(()=>{const T=TRAVEL,G=T.G,q=document.querySelector('.ab');q&&q.remove();${js}})()`, ms)]);
  for (const id of W.CITIES) {
    let c; new Function('TRAVEL', 'document', 'window', fs.readFileSync(path.join(dir, 'c', id, 'city.js'), 'utf8'))({ city: x => { c = x; }, num: String, vn: String, fr: (a, b) => a + '/' + b, say: (a, b) => b }, { head: { insertAdjacentHTML() {}, append() {}, appendChild() {} }, createElement: () => ({}), body: {} }, {});
    const home = `G.done={};T.open('home','${id}');`, all = `T.C['${id}'].acts.forEach(a=>G.done['${id}/'+a.id]=1);`;
    at(id, home); at(id + ': tuỳ chọn', home + `document.querySelector('#abt').click()`); at(id + ': xong', home + all + `T.open('home')`); at(id + ': cảnh thưởng', home + all + `T.open('fire')`, 500); at(id + ': hộ chiếu', home + all + `T.open('pass')`);
    for (const a of c.acts) a.steps.forEach((_, s) => {
      const go = st => `G.city='${id}';G.act='${a.id}';G.step=${s};G.st['${id}/${a.id}']=${st};T.open('act');`, n = `${id}: ${a.id} ${s + 1}`;
      at(n, go('{}'));
      for (const i of [0, 1, 2, 3]) at(`${n}, ý ${i + 1}`, go('{}') + `if(!document.querySelector('#act [data-o="${i}"]'))return;` + go(`{pick${s}:${i}}`), 60);
      for (const q of [0, 1]) at(`${n}, thanh kéo ${q}`, go('{}') + `document.querySelectorAll('#act [data-bind]').forEach(i=>{i.value=+i.min+(i.max-i.min)*${q};i.oninput()})`, 60);
    });
  }
  for (const g of [6, 7, 8, 9]) at('hành trình lớp ' + g, `G.grade=${g};T.open('trip')`);
  return out;
}

/* [name, how to get there, options]. options.phone: only on small screens (the long lists of question kinds) */
export const screens = [
  ['chào: ba bé', p => open(p, '1', 100), { intro: true }],
  ['chào: bé mới', p => open(p, `document.querySelector('[data-ag="5-7"]').click()`, 500), { intro: true, fresh: true }],
  ['chọn tuổi', p => open(p, '1', 400), { intro: true, fresh: true }],
  ['chọn tuổi: 8 đến 10', age('8-10'), { intro: true, fresh: true }], ['chọn tuổi: 11 đến 14, hỏi tên và lớp', async p => { await age('11-14')(p); return await p.evaluate(`document.documentElement.classList.contains('tv')`) ? null : trip(p); /* a television says where to play it */ }, { intro: true, fresh: true }],
  ['chọn tuổi: nhập mã', p => open(p, `document.querySelector('#ageScr [data-fam=join]').click()`, 600), { intro: true, fresh: true }],
  ['chọn tuổi: bé mới thêm', p => open(p, `${T}.ST.stars={};${T}.ST.sets={};${T}.ST.coins=0;['ddp-log','ddp-world','ddp-age'].forEach(k=>localStorage.removeItem(k));${T}.PRO.me.n='Nguyễn Hoàng Bảo Ngọc';ageNewKid()`, 500), { intro: true }],
  ['đổi lứa tuổi', p => open(p, `localStorage.setItem('ddp-age','"8-10"');kidSheet(${T}.PRO.active);document.querySelector('#kAge').click()`, 500), { intro: true }],
  ['bản đồ', tab('map', 900)],
  ['bản đồ: trạm', sheet('openStation(20)')], ['bản đồ: trạm đã qua', sheet('openStation(3)')], ['bản đồ: trạm khóa', sheet('openStation(40)')],
  ['bản đồ: đổi bản đồ', sheet(`${T}.themeSheet()`)], ['bản đồ: cấp độ', sheet('levelSheet()')], ['bản đồ: làm thử', sheet(`${T}.store.set('ddp-placed',0);const s=${T}.ST,k=s.stars;s.stars={};placeAsk();s.stars=k`)],
  ['bản đồ: thông báo dài', p => open(p, `go('map',true);${T}.toast('Giọng đọc đang tắt. Bấm nút loa xanh ở góc trên để bật.')`, 500)],
  ['bạn nhỏ', tab('col')], ['bạn nhỏ: một bạn', p => open(p, `go('col',true);openChar(3)`, 350)], ['bạn nhỏ: bộ sưu tập', p => open(p, `go('col',true);friendSheet()`, 350)],
  ['khu vườn', tab('garden', 1200)], ['khu vườn: cửa hàng', p => open(p, `go('garden',true);document.querySelector('[data-gd=shop]').click()`, 900)], ['khu vườn: túi đồ', p => open(p, `go('garden',true);document.querySelector('[data-gd=bag]').click()`, 900)],
  ['nhiệm vụ', tab('quest')],
  ['múa', p => open(p, `go('map',true);document.querySelector('#meBtn').click()`, 1200)],
  ['bài hôm nay', p => open(p, `startDay()`)], ['bài hôm nay: xong', p => open(p, `(()=>{const t=${T};startDay();const P=t.P;P.res=P.qs.map((_,i)=>({ok:true,first:i<8}));P.k=9;results()})()`, 900)],
  ['làm bài: thoát', p => open(p, `startPlay(0,true);document.querySelector('[data-a=quit]').click()`)],
  ['làm bài: giấy nháp', p => open(p, `(()=>{const sk=JSON.parse(localStorage['ddp-sk']||'{}');ddBai.ds().forEach(k=>{(sk[k]=sk[k]||{b:0}).t='2026-01-01'});localStorage['ddp-sk']=JSON.stringify(sk);startPlay(0,true);document.querySelector('[data-nhap]').click()})()`, 700)],
  ['kết quả: 3 sao', result(8)], ['kết quả: sai nhiều', result(1)], ['kết quả: sai toán lời văn', result(1, 15)],
  ['ấp trứng', p => open(p, `hatch(1)`)], ['ấp trứng: nở', async p => { await open(p, 'hatch(1)'); for (let i = 0; i < 3; i++) await open(p, `document.querySelector('#egg').onclick()`, 60); await wait(p, 1200); }],
  ['bố mẹ', parent('')], ['bố mẹ: cổng', sheet(`document.querySelector('#pBtn').click()`)],
  ['bố mẹ: các bé', parent('kids')], ['bố mẹ: nhiều máy', parent('sync')], ['bố mẹ: giọng đọc', parent('voice')], ['bố mẹ: xóa', parent('del')],
  ['bố mẹ: quà, không có món chờ', parent('gift', gifts(0))], ['bố mẹ: quà, 1 món chờ', parent('gift', gifts(1))], ['bố mẹ: quà, 2 món chờ', parent('gift', gifts(2))], ['bố mẹ: quà, 6 món chờ', parent('gift', gifts(7))],
  ['bố mẹ: bấm Đã trao', handOver],
  ['bố mẹ: chưa có quà, chưa có điểm', parent('gift', gifts(0) + `${T}.store.set('dd2-rw',['','','']);${T}.store.set('dd2-tests',[]);`)],
  ['bố mẹ: chọn quà', p => parent('gift')(p).then(() => open(p, 'giftSheet(1)', 350))], ['bố mẹ: sửa bé', p => parent('kids')(p).then(() => open(p, `kidSheet('be-2')`, 350))],
  ['bố mẹ: có mã gia đình', parent('sync'), { family: true }], ['bố mẹ: thêm về mã', p => parent('sync')(p).then(() => open(p, `document.querySelector('[data-fam=more]').click()`, 350)), { family: true }], ['bố mẹ: nhập mã', p => parent('sync')(p).then(() => open(p, `document.querySelector('[data-fam=join]').click()`, 600))],
  ['học toán: luyện tập', learn('practice')], ['học toán: luyện tập xong', learn('practice', `(()=>{const S=${T}.S;S.i=S.qs.length-1;S.res=S.qs.map((_,i)=>({ok:true,first:i<6}));S.phase='end';render()})()`)],
  ['học toán: bài học', learn('lesson')], ['học toán: trước kiểm tra', learn('test')], ['học toán: kiểm tra', learn('test', `document.querySelector('[data-a=startTest]').click()`, 900)],
  ['học toán: điểm cao, hộp quà', learn('test', test(9))], ['học toán: mở quà', learn('test', test(9) + `;${T}.S.giftOpen=true;render()`)], ['học toán: điểm thấp', learn('test', test(4))],
  ...[0, 1, 2, 3, 4, 5, 6].map(z => [`vùng đất ${z + 1}`, land(z)]),
  ['vũ trụ', space(), { flat: true }], ['vũ trụ: bay tới Sao Mộc', space(`document.querySelector('#land .sp [data-i="5"]').click()`), { flat: true }], ['vũ trụ: Ngân Hà', space(`document.querySelector('#land .sp [data-g]').click()`, 6000), { flat: true }], ['vũ trụ: xưởng sơn', space(`document.querySelector('#land .s3k').click()`, 900), { flat: true }],
  ['làng khối', khoi('lang')], ...JOBS.map(j => [`làng khối: việc ${j}`, khoi('lang', `ddKP._().P.act('${j}')`, 1500)]), ['làng khối: dạo chơi', khoi('lang', `document.querySelector('#khoi [data-k=walk]').click()`)],
  ['đảo khối', khoi('dao')], ...[1, 2, 3].map(i => [`đảo khối: thẻ ${i + 1}`, khoi('dao', `document.querySelector('#khoi [data-k=tab${i}]').click()`, 500)])
];
export const questions = (kinds, bai) => [...kinds.flatMap(k => [[`câu ${k}`, play(k, 0, 0)], [`câu ${k}: đặt dọc`, play(k, 1, 0)], [`câu ${k}: gợi ý 1`, play(k, 1, 1)], [`câu ${k}: gợi ý 2`, play(k, 0, 2)], [`câu ${k}: bài mẫu`, play(k, 1, 3)], [`câu ${k}: cách giải`, play(k, 1, 4)]]),
  ...bai.flatMap(([k, n]) => Array.from({ length: n }, (_, i) => [`bài mới ${k} ${i + 1}`, lesson(k, i, i % 2)]))];

/* Parts that lie on top of others on purpose, or that the check cannot judge. Keep each entry narrow and say why. */
export const allow = {
  ellipsis: ['.pl button>span', '.who-k span' /* long names of children end in … */],
  skip: ['.ix-p' /* welcome screen: the friends stand partly behind the egg */, '.hatw' /* the party hat on the child's picture */],
  unit: ['.ix-nm' /* the child's name: its letters touch by design */],
  fixedOk: ['#gw' /* the garden fills the screen */, '.quitbar' /* the "leave this station?" bar */]
};
