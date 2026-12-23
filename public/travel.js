/* The world for 11 to 14: maths on a trip around big cities. It is a page of its own (du-lich/) shown in a frame over the
   welcome screen, because its styles are general ones and must never meet the young children's. This file opens and closes it;
   du-lich/app.js is its other half and talks to ddTravel.host. Progress is `ddp-dl` in the child's own data:
   {city, done: {"da-nang/cau": 1}, grade, bag: {found things}, best: {levels}}. du-lich/ writes it, the app's sync carries it to the family's other devices. */
window.ddTravel=(()=>{
const CSS=`
#dlBox{position:fixed;inset:0;z-index:97;background:#0f2d3a;color:#fff;font-family:Nunito,system-ui,sans-serif}
#dlBox iframe{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;visibility:hidden}
#dlBox.dl-ok iframe{opacity:1;visibility:visible;transition:opacity .25s}
.dl-w{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;padding:24px;text-align:center}
.dl-w b{font-size:22px;font-weight:700;line-height:1.3}.dl-w p{margin:0 0 8px;max-width:34ch;font-size:16px;font-weight:500;line-height:1.5;color:#c8dbe2}
.dl-w button{width:min(300px,78vw);min-height:52px;padding:8px 20px;border:0;border-radius:8px;background:#ffb400;color:#221700;font:700 17px/1.3 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.dl-w button+button{border:1.5px solid rgba(255,255,255,.6);background:none;color:#fff}
#dlBox.dl-ok .dl-w{display:none}
#dlIn{position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}
`;
/* a: {name, isNew, setName, opened, closed, age, save} */
let A=null,box=null,fr=null,still=[],late=0;
const flag=v=>{try{v===undefined||(v?sessionStorage.setItem('dl-open','1'):sessionStorage.removeItem('dl-open'));return sessionStorage.getItem('dl-open')==='1'}catch(e){return false}};
const inner=()=>{try{return fr&&fr.contentWindow}catch(e){return null}};
/* the notch and the home bar: a frame does not get them everywhere, so the app measures them and hands them over */
function insets(){const w=inner();if(!w||!w.document||!w.document.documentElement)return;let p=document.getElementById('dlIn');if(!p){p=document.createElement('div');p.id='dlIn';document.body.appendChild(p)}
  const s=getComputedStyle(p);for(const k of['Top','Right','Bottom','Left'])w.document.documentElement.style.setProperty('--sa'+k[0].toLowerCase(),s['padding'+k])}
function wait(html){const w=box&&box.querySelector('.dl-w');if(w)w.innerHTML=html}
function load(){clearTimeout(late);wait('<b>Đang mở Toán du lịch</b>');if(fr)fr.remove();fr=document.createElement('iframe');fr.title='Toán du lịch';fr.src='du-lich/';fr.onload=()=>{const w=inner();let ok=false;try{ok=!!(w&&w.TRAVEL_HOST)}catch(e){}if(ok)insets();else fail()};box.appendChild(fr);late=setTimeout(()=>{if(box&&!box.classList.contains('dl-ok'))fail()},20000)}
function fail(){clearTimeout(late);if(!box)return;box.classList.remove('dl-ok');wait('<b>Chưa mở được Toán du lịch</b><p>Lần mở đầu tiên cần có mạng. Những thành phố bạn đã mở thì sau đó xem được cả khi mất mạng.</p><button type="button" data-dl="again">Thử lại</button><button type="button" data-dl="out">Quay lại</button>')}
function open(){if(box||!A)return;if(!document.getElementById('dlCss')){const s=document.createElement('style');s.id='dlCss';s.textContent=CSS;document.head.appendChild(s)}
  box=document.createElement('div');box.id='dlBox';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Toán du lịch');box.innerHTML='<div class="dl-w"></div>';
  box.addEventListener('click',e=>{const b=e.target.closest('[data-dl]');if(!b)return;e.stopPropagation();b.dataset.dl==='again'?load():close()});
  still=[...document.body.children].filter(e=>!e.inert&&!/^(SCRIPT|STYLE)$/.test(e.tagName));still.forEach(e=>{e.inert=true});document.body.appendChild(box);flag(true);A.opened();load()}
function close(){if(!box)return;clearTimeout(late);box.remove();box=fr=null;still.forEach(e=>{e.inert=false});still=[];flag(false);A.closed()}
addEventListener('resize',()=>{if(box)insets()});
const host={
  name:()=>A.isNew()?'':A.name(),isNew:()=>A.isNew(),setName:n=>A.setName(n),
  ready(){if(!box)return;clearTimeout(late);insets();box.classList.add('dl-ok');try{fr.contentWindow.focus()}catch(e){}},
  fail,exit(to){close();if(to==='age')A.age();if(to==='save')A.save()}
};
return{init(a){A=a},open,close,host,get isOpen(){return!!box},get wasOpen(){return flag()},
  /* true while a new version of the app must not reload the page: an activity, a reward or the first questions are on screen */
  get busy(){if(!box)return false;try{const t=inner().TRAVEL;if(t&&'busy'in t)return!!t.busy;return!t||!/^(home|trip|pass)$/.test(t.G.tab)||!!fr.contentDocument.querySelector('#dlHello,.ab')}catch(e){return true}}}
})();
