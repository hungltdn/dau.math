/* The first screen for a new child: how old are you? Every age group has a world of its own.
   Only the group is kept, never a birth date: `ddp-age` in the child's own data. It travels with the rest of the progress,
   so older versions of the app carry it along untouched. A child who already plays is never asked; the camera button has "Đổi lứa tuổi".
   To open a world: give it start(). It then runs when a child of that age presses "Vào chơi" on the welcome screen. */
window.ddAge=(()=>{
const tele=()=>document.documentElement.classList.contains('tv');
const WORLDS=[
  {id:'5-7',t:'5 đến 7',g:'Mầm non, lớp 1, lớp 2',home:1},
  {id:'8-10',t:'8 đến 10',g:'Lớp 3, lớp 4, lớp 5',img:'age-vu-tru.webp',start:null,
    p:'Thế giới cho lớp 3 đến lớp 5 đang được làm, chưa mở.',q:'Trong lúc chờ, bạn chơi thế giới Đậu Đen nhé. Bài ở đó dành cho 5 đến 7 tuổi, hợp để ôn lại.'},
  {id:'11-14',t:'11 đến 14',g:'Lớp 6 đến lớp 9',img:'age-da-nang.webp',get on(){return tele()?'Chưa có trên tivi':'Đã mở lớp 8'},get start(){return tele()?null:()=>window.ddTravel&&ddTravel.open()},
    /* a remote cannot drag and draw as the lessons there ask, so a television says where to play it */
    p:'Toán du lịch lớp 8 chơi trên điện thoại, iPad và máy tính. Bản cho tivi chưa có.',q:'Trên tivi, bạn xem thử thế giới Đậu Đen nhé. Bài ở đó dành cho 5 đến 7 tuổi nên sẽ dễ với bạn.'}
];
const CSS=`
#ageScr{position:fixed;inset:0;z-index:94;display:flex;flex-direction:column;background:#fff;color:#14262e;font-family:Nunito,system-ui,sans-serif;text-align:left;overflow:hidden auto;overscroll-behavior:contain}
html.intro #ageScr{z-index:96}
#ageScr button{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation;cursor:pointer}
#ageScr button:focus-visible{outline:5px solid #ffb400;outline-offset:-5px}
.ag-h{flex:none;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:calc(16px + env(safe-area-inset-top,0px)) max(22px,env(safe-area-inset-right,0px)) 14px max(22px,env(safe-area-inset-left,0px))}
.ag-h h1{margin:0;font-family:var(--F);font-size:clamp(25px,min(7.4vw,5.4vh),50px);font-weight:800;line-height:1.28;overflow-wrap:anywhere}
.ag-h p{margin:3px 0 0;font-size:clamp(14px,2vw,18px);font-weight:500;line-height:1.4;color:#4b6069}
.ag-x{flex:none;min-height:46px;padding:8px 18px;border:2px solid #14262e;border-radius:12px;background:#fff;font-size:16px!important;font-weight:700!important}
.ag-w{flex:1 0 auto;display:grid;grid-template-rows:repeat(3,minmax(132px,1fr))}
.ag-b{position:relative;display:block;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:#25195a;text-align:left;overflow:hidden}
.ag-b>.ag-pic{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% 50%;transition:transform .5s cubic-bezier(.2,.7,.3,1)}
.ag-b:active>.ag-pic{transform:scale(1.04)}
.ag-b::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,22,40,.78),rgba(10,22,40,.5) 38%,rgba(10,22,40,0) 68%)}
.ag-b.ag-home{background:#8fd6ff}.ag-b.ag-home::after{display:none}
.ag-t{position:absolute;z-index:2;left:max(22px,env(safe-area-inset-left,0px));top:50%;transform:translateY(-50%);display:grid;justify-items:start;color:#fff}
.ag-home .ag-t{color:#14384a}
.ag-t b{font-family:var(--F);font-size:clamp(34px,min(10.4vw,7vh),66px);font-weight:800;line-height:1.05;white-space:nowrap}
.ag-t em{margin-top:4px;font-style:normal;font-size:clamp(14px,2.1vw,19px);font-weight:600;line-height:1.35}
.ag-t u{margin-top:8px;padding:4px 11px;border-radius:8px;background:#fff;color:#14262e;font-size:13px;font-weight:700;line-height:1.35;text-decoration:none}
.ag-t u.ag-on{background:#ffb400}
.ag-a{position:absolute;inset:0;overflow:hidden}
.ag-a i{position:absolute;border-radius:50%}
.ag-a .ag-g1{left:-20%;bottom:-62%;width:95%;height:100%;background:#93d77d}.ag-a .ag-g2{right:-16%;bottom:-58%;width:88%;height:100%;background:#6cc05f}
.ag-a svg{position:absolute;right:35%;top:9%;width:20%;max-width:120px}
.ag-a img{position:absolute;width:auto}
.ag-a .ag-i1{height:62%;right:36%;bottom:20%}.ag-a .ag-i2{height:88%;right:3%;bottom:5%}.ag-a .ag-i3{height:43%;right:41%;bottom:5%}.ag-a .ag-i4{height:36%;right:30%;bottom:3%}
.ag-f{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px max(22px,env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) max(22px,env(safe-area-inset-left,0px));font-size:16px;font-weight:600}
.ag-e{flex:none;height:env(safe-area-inset-bottom,0px)}
#ageScr.ag-one{background:#0d1b2c;color:#fff}
.ag-d{position:relative;flex:1 0 auto;display:flex;flex-direction:column;justify-content:flex-end;min-height:100%}
.ag-d>.ag-pic{position:absolute;left:0;top:0;width:100%;height:68%;object-fit:cover;object-position:72% 50%}
.ag-d::before{content:"";position:absolute;z-index:1;inset:0;background:linear-gradient(rgba(13,27,44,0) 26%,rgba(13,27,44,.82) 52%,#0d1b2c 68%)}
.ag-m{position:relative;z-index:2;width:min(640px,100%);padding:36vh max(24px,env(safe-area-inset-right,0px)) calc(22px + env(safe-area-inset-bottom,0px)) max(24px,env(safe-area-inset-left,0px))}
.ag-m h1{margin:0 0 10px;font-family:var(--F);font-size:clamp(32px,min(9vw,7vh),58px);font-weight:800;line-height:1.28}
.ag-m p{margin:0 0 10px;font-size:clamp(17px,2.2vw,20px);font-weight:500;line-height:1.5}
.ag-m p+p{color:#c9d5e2}
.ag-r{display:grid;gap:10px;margin-top:20px}
#ageScr .ag-r button{color:#14262e;font-family:var(--F)}#ageScr .ag-r button+button{color:#fff}
.ag-r button{min-height:56px;padding:12px 20px;border:0;border-radius:14px;background:#ffb400;font-size:18px;font-weight:800}
.ag-r button+button{border:2px solid rgba(255,255,255,.55);background:none;font-weight:700}
@media (max-width:699px) and (orientation:portrait){.ag-a svg{right:5%;top:6%}.ag-a .ag-i1{height:56%;right:28%;bottom:27%}.ag-a .ag-i3{height:40%;right:36%}.ag-a .ag-i4{height:30%;right:27%}}
@media (min-width:700px) and (orientation:portrait){.ag-h{padding-inline:40px}.ag-t{left:40px}.ag-f{padding-inline:40px}.ag-t u{font-size:16px}.ag-t em{font-size:20px}.ag-h p{font-size:19px}.ag-f{font-size:18px}.ag-m p{font-size:21px}.ag-m{padding-inline:48px;padding-bottom:44px}.ag-r{grid-template-columns:1.3fr 1fr}}
@media (orientation:landscape){
  .ag-w{grid-template-rows:minmax(190px,1fr);grid-template-columns:repeat(3,1fr)}
  .ag-t{top:0;transform:none;left:0;right:0;padding:clamp(16px,4.4vh,38px) 12px 0 clamp(20px,2.6vw,40px)}.ag-b:first-child .ag-t{padding-left:max(clamp(20px,2.6vw,40px),env(safe-area-inset-left,0px))}
  .ag-t b{font-family:var(--F);font-size:clamp(30px,4.5vw,62px)}.ag-t em{font-size:clamp(14px,1.5vw,19px)}
  .ag-b::after{background:linear-gradient(rgba(10,22,40,.8),rgba(10,22,40,.45) 34%,rgba(10,22,40,0) 62%)}
  .ag-a .ag-g1{bottom:-74%}.ag-a .ag-g2{bottom:-76%}.ag-a svg{right:8%;top:39%;width:24%}
  .ag-a img{height:auto}.ag-a .ag-i1{height:auto;width:38%;right:auto;left:4%;bottom:15%}.ag-a .ag-i2{height:auto;width:56%;right:2%;bottom:7%}.ag-a .ag-i3{height:auto;width:27%;right:auto;left:9%;bottom:4%}.ag-a .ag-i4{height:auto;width:19%;right:auto;left:36%;bottom:3%}
  .ag-d{justify-content:center}.ag-d>.ag-pic{left:auto;right:0;width:62%;height:100%}
  .ag-d::before{background:linear-gradient(90deg,#0d1b2c 40%,rgba(13,27,44,.72) 56%,rgba(13,27,44,0) 78%)}
  .ag-m{width:min(56%,640px);padding-top:24px;padding-left:max(clamp(24px,5vw,72px),env(safe-area-inset-left,0px));padding-right:12px}
}
@media (orientation:landscape) and (min-height:700px){.ag-m p{font-size:21px}.ag-r button{font-size:20px;min-height:62px}.ag-f{font-size:18px}}
@media (orientation:landscape) and (max-height:500px){
  .ag-h{padding-top:calc(8px + env(safe-area-inset-top,0px));padding-bottom:8px}.ag-h h1{font-size:23px}.ag-h p{font-size:13px;margin:0}
  .ag-t{padding-top:12px}.ag-f{padding-top:6px;padding-bottom:calc(6px + env(safe-area-inset-bottom,0px))}.ag-x{min-height:44px;padding-block:6px}
  .ag-a img.ag-i1{width:auto;height:44%}.ag-a img.ag-i2{width:auto;height:58%}.ag-a img.ag-i3{width:auto;height:27%}.ag-a img.ag-i4{width:auto;height:21%}.ag-a svg{display:none}
  .ag-m{padding-block:14px calc(14px + env(safe-area-inset-bottom,0px))}.ag-m h1{font-size:28px;margin-bottom:4px}.ag-m p{font-size:15px;margin-bottom:6px;line-height:1.42}.ag-r{grid-template-columns:auto auto;margin-top:12px}.ag-r button{min-height:48px;font-size:16px;padding:8px 14px}
}
@media (prefers-reduced-motion:no-preference){#ageScr{animation:agIn .28s ease both}@keyframes agIn{from{opacity:0}}#ageScr.ag-bye{opacity:0;transition:opacity .25s}}
`;
const ART='<span class="ag-a" aria-hidden="true"><i class="ag-g1"></i><svg viewBox="0 0 120 56"><path d="M22 54a20 20 0 0 1 2-40 30 30 0 0 1 55-3 22 22 0 0 1 20 43z" fill="#fff"/></svg><i class="ag-g2"></i><img class="ag-i1" src="in-lv3.webp" alt=""><img class="ag-i2" src="in-rex.webp" alt=""><img class="ag-i3" src="in-green.webp" alt=""><img class="ag-i4" src="in-yellow.webp" alt=""></span>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
/* a: {get, set, fam, name, sfx}. o: {mode, after}. mode: new = a new device, kid = a child just added, change = from the parents' sheet */
let A=null,el=null,o=null,still=[];
const init=a=>{A=a};
const age=()=>{const v=A&&A.get();return WORLDS.some(w=>w.id===v)?v:''},world=()=>WORLDS.find(w=>w.id===age());
function open(opt){if(!A||el)return;o=opt||{mode:'new'};if(!document.getElementById('ageCss')){const s=document.createElement('style');s.id='ageCss';s.textContent=CSS;document.head.appendChild(s)}
  el=document.createElement('div');el.id='ageScr';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.addEventListener('click',tap);list();
  /* nothing behind this screen can be reached with a keyboard, a remote or a screen reader */
  still=[...document.body.children].filter(e=>!e.inert&&!/^(SCRIPT|STYLE)$/.test(e.tagName)&&!/^(modal|toast|upd|fx)$/.test(e.id));still.forEach(e=>{e.inert=true});document.body.appendChild(el)}
function shut(){if(!el)return;const e=el;el=null;still.forEach(x=>{x.inert=false});still=[];e.inert=true;e.style.pointerEvents='none';e.classList.add('ag-bye');setTimeout(()=>e.remove(),280)}
function head(){const n=esc(A.name());return o.mode==='kid'?[`${n} mấy tuổi?`,'Mỗi lứa tuổi có một thế giới riêng.']:o.mode==='change'?['Đổi lứa tuổi',`Sao, hạt vàng và quà của ${n} vẫn giữ nguyên.`]:['Bạn bao nhiêu tuổi?','Mỗi lứa tuổi có một thế giới riêng.']}
function list(){const[h,p]=head(),cur=o.mode==='change'?age():'';el.className='';el.setAttribute('aria-label','Chọn độ tuổi');
  el.innerHTML=`<div class="ag-h"><div><h1>${h}</h1><p>${p}</p></div>${o.mode==='change'?'<button type="button" class="ag-x" data-ag="x">Đóng</button>':''}</div>
  <div class="ag-w">${WORLDS.map(w=>`<button type="button" class="ag-b${w.home?' ag-home':''}" data-ag="${w.id}"${cur?` aria-pressed="${cur===w.id}"`:''}>${w.home?ART:`<img class="ag-pic" src="${w.img}" alt="">`}<span class="ag-t"><b>${w.t}</b><em>${w.g}</em>${cur===w.id?'<u class="ag-on">Đang chọn</u>':w.on?`<u>${w.on}</u>`:w.home||w.start?'':'<u>Đang làm</u>'}</span></button>`).join('')}</div>
  ${o.mode==='new'&&A.fam()?'<div class="ag-f"><span>Đã có mã gia đình?</span><button type="button" class="ag-x" data-fam="join">Nhập mã</button></div>':'<div class="ag-e"></div>'}`;el.scrollTop=0}
/* a world that is still being made: say so, and offer the one that is ready */
function one(w){el.className='ag-one';el.setAttribute('aria-label',w.t+' tuổi');el.innerHTML=`<div class="ag-d"><img class="ag-pic" src="${w.img}" alt=""><div class="ag-m"><h1>${w.t} tuổi</h1><p>${w.p}</p><p>${w.q}</p><div class="ag-r"><button type="button" data-ag="ok">Vào thế giới Đậu Đen</button><button type="button" data-ag="back">Chọn tuổi khác</button></div></div></div>`;el.scrollTop=0;el.dataset.w=w.id;const b=el.querySelector('[data-ag=ok]');b.focus({preventScroll:true})}
/* on a new device a world of its own opens at once: it asks the name itself */
function pick(w){A.set(w.id);A.sfx('win');const after=o.after,now=o.mode==='new'&&w.start;shut();after&&after(w);now&&w.start()}
function tap(e){const b=e.target.closest('[data-ag]');if(!b||!el)return;e.stopPropagation();const k=b.dataset.ag;
  if(k==='x'){A.sfx('swish');const f=o.after;shut();f&&f(null);return}
  if(k==='back'){A.sfx('swish');list();return}
  const w=WORLDS.find(x=>x.id===(k==='ok'?el.dataset.w:k));if(!w)return;
  if(k!=='ok'&&!w.home&&!w.start){A.sfx('sel');one(w);return}
  pick(w)}
return{WORLDS,init,open,shut,age,world,get isOpen(){return!!el},get mode(){return el?o.mode:''}}})();
