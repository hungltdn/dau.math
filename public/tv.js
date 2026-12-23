/* Television: the same app, steered with a remote. Loaded only when the page runs on a TV (see the first script in index.html).
   Arrows move one bright ring to the nearest thing you can press, OK presses it, Back closes what is on top.
   Canvas games say what the ring can stand on through tv() (world.js, khoi-play.js); this file knows nothing about their rules. */
window.ddTV=(()=>{
const D=document,W=window,root=D.documentElement,$1=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],CL=(v,a,b)=>Math.max(a,Math.min(b,v)),now=()=>performance.now();
const mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const mk=(t,c,h='',p=D.body)=>{const e=D.createElement(t);e.className=c;e.innerHTML=h;p.appendChild(e);return e};
const snd=k=>{try{sfx(k)}catch(e){}},speak=t=>{try{say(t)}catch(e){}};

/* ---------- words: what a finger does, said for a remote ---------- */
const WORDS=[
 [/Con chạm vào trứng ba lần để ấp nhé!/,'Con bấm OK ba lần để ấp trứng nhé!'],[/Chạm vào trứng để ấp!/,'Bấm OK để ấp trứng!'],[/Trứng nứt rồi! Chạm nữa đi!/,'Trứng nứt rồi! Bấm OK nữa đi!'],[/Chạm để đóng/,'Bấm OK để đóng'],
 [/Con chạm tay vào từng bạn, đếm to lên nhé!/,'Con chỉ từng bạn và đếm to lên nhé!'],[/[Cc]on chạm vào từng (bạn|đĩa) để/,'Con bấm OK để'],[/Con chạm để/,'Con bấm OK để'],[/Con chạm cho/,'Con bấm OK cho'],
 [/Chạm vào một bạn để nghe bạn nói nhé\./,'Chọn một bạn rồi bấm OK để nghe bạn nói nhé.'],[/Kéo để đi khắp vườn/,'Bấm mũi tên để đi khắp vườn'],[/Chạm vào món quà để đổi/,'Chọn món quà rồi bấm OK để đổi'],
 [/Chạm vào núi để đào\./,'Chọn chỗ đào rồi bấm OK.'],[/Con chạm vào từng ô để xếp cột nhé!/,'Con chọn từng ô rồi bấm OK để xếp cột nhé!'],[/Con chọn khối rồi chạm vào đất để xây nhé!/,'Con chọn khối, bấm mũi tên lên để ra đảo, rồi bấm OK để xây nhé!'],
 [/Kéo một hàng/,'Đặt một hàng'],[/Kéo một tấm/,'Đặt một tấm'],[/Con chạm vào chỗ có nước nhé!/,'Con chọn chỗ có nước nhé!'],[/Con chạm rồi kéo chéo để đặt cả tấm\./,'Con bấm OK, đi chéo ra, rồi bấm OK lần nữa để đặt cả tấm.'],[/Con chạm rồi kéo để đặt cả hàng\./,'Con bấm OK, đi tới cuối hàng, rồi bấm OK lần nữa.'],
 [/Kéo nút tròn để đi, bấm nút mũi tên để nhảy\./,'Bấm mũi tên để đi, bấm OK để nhảy.'],[/Kéo để nhìn quanh/,'Bấm mũi tên để nhìn quanh'],[/Kéo tàu vào vòng có đáp án đúng/,'Lái tàu vào vòng có đáp án đúng'],[/Kéo để lái, nhặt sao và né đá/,'Bấm mũi tên để lái, nhặt sao và né đá'],
 [/Chạm vào xe để|chạm vào xe để/,'chọn cái xe để'],[/chạm vào quả cân để/,'chọn quả cân để'],[/Con kéo một khung chữ nhật có/,'Con vẽ một khung chữ nhật có'],[/Con vuốt qua giữa quả để cắt nhé\./,'Con xoay dao rồi bấm OK để cắt nhé.'],[/Kéo tay để/g,'Bấm mũi tên để'],[/kéo tay để/g,'bấm mũi tên để'],[/Chạm hai lần/g,'Bấm OK'],[/Con chạm vào/g,'Con chọn'],[/(^|[ ,.])Chạm vào/g,'$1Chọn']];
const words=t=>{if(!t||!/[Cc]hạm|[Kk]éo|vuốt/.test(t))return t;for(const[a,b]of WORDS)t=t.replace(a,b);return t};
const reword=n=>{if(n.nodeType===3){const t=words(n.data);if(t!==n.data)n.data=t}else if(n.nodeType===1&&!/^(SCRIPT|STYLE|svg|CANVAS)$/i.test(n.tagName)){if(n.childElementCount>400)return;const w=D.createTreeWalker(n,4);let q;while(q=w.nextNode()){const t=words(q.data);if(t!==q.data)q.data=t}for(const e of n.matches('[aria-label]')?[n]:[]){e.setAttribute('aria-label',words(e.getAttribute('aria-label')))}}};
new MutationObserver(L=>{for(const m of L)m.addedNodes.forEach(reword)}).observe(D.body,{childList:true,subtree:true});reword(D.body);
if(W.__dd)__dd.say(f=>(t,...a)=>f(words(t),...a));

/* ---------- steady picture: draw at the size the chip can keep up with ---------- */
const Q=[1.5,1.25,1,.85,.7];let qi=/tv=xem/.test(location.href)?1:2;{const q=+mem('dd-tv-q');if(q>=0&&q<Q.length&&mem('dd-tv-q')!==null)qi=q}
try{Object.defineProperty(W,'devicePixelRatio',{configurable:true,get:()=>Q[qi]})}catch(e){}
let fN=0,fT=0,fB=0;const pace=dt=>{if(D.hidden||dt>400){fN=fT=0;return}fN++;fT+=dt;if(fT<2600)return;const f=fN/fT*1000;fN=fT=0;if(f<27){if(++fB>1&&qi<Q.length-1&&heavy()){fB=0;qi++;mem('dd-tv-q',qi);W.dispatchEvent(new Event('resize'))}}else fB=0};
const heavy=()=>!(W.ddKhoi&&ddKhoi.isOpen&&!ddKP);

/* ---------- the ring, its name plate and the line of help ---------- */
const ring=mk('div','tvr','<i></i>'),tip=mk('div','tvt'),bar=mk('div','tvb'),card=mk('div','tvm');ring.hidden=tip.hidden=bar.hidden=card.hidden=true;
[ring,tip,bar,card].forEach(e=>e.setAttribute('aria-hidden','true'));

/* ---------- what is on top right now ---------- */
const VIS=e=>{if(!e||!e.isConnected||e.hidden)return false;const r=e.getBoundingClientRect();return r.width>6&&r.height>6};
const K=()=>W.ddKhoi&&ddKhoi.isOpen&&W.ddKP&&ddKP.isOpen?$1('#khoi'):null,LA=()=>W.ddLand&&ddLand.isOpen?$1('#land'):null,V=()=>W.__dd?__dd.view:'map',Pl=()=>W.__dd?__dd.P:null;
let over=null;/* our own layer: keyboard, rest, goodbye */
function top(){
  if(over)return{n:'tv',e:over.e};
  const d=$1('#dance');if(d&&!d.hidden)return{n:'dance',e:d};
  const nc=$1('#ncP');if(nc)return{n:'nc',e:nc};
  const i=$1('#intro:not(.out)');
  const m=$1('#modal.open');if(m)return{n:'modal',e:$1('.sh',m)||m};
  const ag=$1('#ageScr');if(ag&&!ag.hidden&&VIS(ag))return{n:'age',e:ag};
  const k=K();if(k)return{n:'khoi',e:k};
  const l=LA();if(l){const p=$$('.s3-p:not(.bye)',l).pop();return p?{n:'pop',e:p}:{n:'land',e:l}}
  const o=$1('#ov.open');if(o){const q=$1('.quitbar',o);return q?{n:'quit',e:q}:{n:o.classList.contains('parent')?'parent':'play',e:o}}
  if(i)return{n:'intro',e:i};
  return{n:'page',e:D.body}
}
const SEL='button,a[href],input:not([type=hidden]):not([type=file]),select,textarea,summary,#pile.tap,[role=button],[data-a],[data-dance],[data-n]';
const HIDE='#thePad,#fsBtn,#snow,#nhap,.tvr,.tvt,.tvb,[data-nhap],.kjs,.kjz,.grab';
const okEl=e=>!e.disabled&&!e.closest(HIDE)&&VIS(e)&&(()=>{const c=(e.ownerDocument.defaultView||W).getComputedStyle(e);return c.visibility!=='hidden'&&c.pointerEvents!=='none'&&+c.opacity>.05})()&&!(e.parentElement&&e.parentElement.closest('button,[role=button]'));
/* a thing the ring can stand on: a DOM element or a spot on a canvas */
const El=(e,ox=0,oy=0)=>({e,ox,oy,get r(){const b=e.getBoundingClientRect();return{x:b.left+ox,y:b.top+oy,w:b.width,h:b.height}}});
const Pt=o=>({p:o,id:o.id,get r(){return{x:o.x-o.w/2,y:o.y-o.h/2,w:o.w,h:o.h}}});
let ptL=[],ptT=0,soon=false;
const points=t=>{let L=[];try{if(t.n==='land'){const S=ddLand._t().S;if(S&&S.tv)L=S.tv();else if(/\b(fly|gal|gaze|sys)\b/.test(t.e.className))L=[sky(t.e)]}else if(t.n==='khoi'){L=ddKP.tv();soon=!L;L=L||[]}else if(t.n==='page'&&V()==='garden'&&$1('#scene canvas'))L=[isle()]}catch(e){console.warn('tv',e)}ptT=now();return ptL=L.map(Pt)};
function list(t){
  const L=[];
  if(t.n==='page'){
    for(const c of D.body.children){if(c.id==='learn'||/^(SCRIPT|STYLE|CANVAS|IFRAME)$/.test(c.tagName)||c.matches('#ov,#modal,#intro,#ageScr,#dance,#land,#khoi,.tvo'))continue;if(c.matches(SEL)){if(okEl(c))L.push(El(c))}$$(SEL,c).forEach(e=>okEl(e)&&L.push(El(e)))}
    if(V()==='learn'){const f=$1('#learn');try{const d=f.contentDocument,b=f.getBoundingClientRect(),m=learnTop(d);$$(SEL,m).forEach(e=>okEl(e)&&L.push(El(e,b.left,b.top)))}catch(e){}}
  }else $$(SEL,t.e).forEach(e=>okEl(e)&&L.push(El(e)));
  return L.concat(points(t))
}
/* inside the lesson page: its own sheets sit on top of it */
const learnTop=d=>{const w=d.defaultView,x=d.elementFromPoint(w.innerWidth/2,w.innerHeight*.5);let e=x;while(e&&e.parentElement&&e.parentElement!==d.body)e=e.parentElement;return e&&w.getComputedStyle(e).position==='fixed'&&e.offsetHeight>w.innerHeight*.7&&$$(SEL,e).length?e:d.body};

/* ---------- focus ---------- */
let F=null,lay='',saw=0,lastR=null,keep={},auto=true;/* auto: nobody has moved the ring yet on this screen */
const same=(a,b)=>!!a&&!!b&&(a.e?a.e===b.e:!!b.p&&a.id===b.id);
const sig=f=>f.p?'p:'+f.id:f.e.id?'#'+f.e.id:f.e.tagName+JSON.stringify(f.e.dataset)+(f.e.className||'').toString().replace(/\b(on|hey|hit|tap|tvf)\b/g,'').trim()+(f.e.childElementCount?'':f.e.textContent).slice(0,24);
const sc=f=>{const r=f.r;return{x:r.x+r.w/2,y:r.y+r.h/2}};
const alive=f=>!!f&&(f.p?ptL.some(q=>q.id===f.id):okEl(f.e));
/* where the ring starts on each screen: the thing a child most likely wants */
const first=(t,L)=>{const q=s=>{for(const x of s.split('|')){const f=L.find(f=>f.e&&f.e.matches(x));if(f)return f}},pt=L.filter(f=>f.p);
  switch(t.n){
    case'age':return q('.ag-b|.ag-r button|button');
    case'intro':return q('#whoIn')&&!$1('#introGo')?q('#whoIn'):q('#introGo');
    case'modal':return q('.playbtn|.btn.big|[aria-pressed=true]|[aria-selected=true]|.btn:not(.ghost)')||L.find(f=>f.e&&!f.e.matches('.shx,[data-a=closeModal]'));
    case'play':return q('[data-a=next]|[data-bh=cham]|[data-bh=tiep]|[data-bhc]|[data-bh=lam]|.egg|[data-a=hatch]|.res .btn.big|.res .btn|.ecard .btn|.pad [data-k="5"]|.choices [data-c="0"]');
    case'quit':return q('[data-a=quitNo]');
    case'nc':return q('.nc-f [data-n=more]|.nc-pad [data-v="5"]|.nc-gap|.nc-pk button|[data-n=step]|[data-n=rs]:not(:disabled)|[data-n=gs]|.nc-f .btn');
    case'parent':return q('.pl|.pk-h|button:not([data-a=closeParent]):not([data-pg=""]):not([data-a^=reset])|[data-pg=""]');
    case'land':{const e=q('.wm-e button');if(e)return e;if(pt.length){if(t.e.classList.contains('s3'))return q('.s3-c button')||pt[0];return pt.length>6?pt[pt.length>>1]:pt[0]}return q('.wm-b .go|.wm-b button|.s3-c button')}
    case'khoi':if(soon)return null;return q('.kp.go')&&!pt.length?q('.kp.go'):pt.length?pt.find(p=>p.id==='isl')||near(pt,{x:innerWidth/2,y:innerHeight*.45}):q('.kl|.kp.go')||($1('.kl',t.e)?null:q('.kp|button:not(.kx)'));
    case'pop':return q('[aria-pressed=true]|.x');
    case'tv':return q('[data-first]|button');
    case'page':switch(V()){case'map':return L.find(f=>f.e&&f.e.dataset.node===String(cur()));case'learn':return q('[data-a=next]|#pile.tap|[data-lpick="0"]|[data-lk="5"]|.choices [data-c="0"]|.pad [data-k="5"]|.pad button|[data-a=startTest]|[data-a=newTest]|[data-a=again]|[data-a=retry]|[data-a=ldrill]|#lnext')||(learnBusy()?null:L.find(f=>f.oy>0||f.ox>0));case'garden':return pt[0]||q('[data-gt]');case'quest':return q('button.nc-go|.qc .btn')||q('#view button');case'col':return q('[data-char]');default:return L.find(f=>f.e&&$1('#view').contains(f.e))}
  }};
const learnBusy=()=>{try{return!!$1('#lnext',$1('#learn').contentDocument)}catch(e){return false}};const cur=()=>W.__dd?__dd.node:0;
const near=(L,c)=>{let b=null,d=1e9;for(const f of L){const p=sc(f),k=Math.hypot(p.x-c.x,p.y-c.y);if(k<d){d=k;b=f}}return b};
const place=t=>t.n+(t.n==='page'?':'+V():t.n==='land'?':'+(t.e.className.match(/\b(won|fly|gal|sys)\b/)||[''])[0]:'');
function set(f,o={}){if(!f)return;const ch=!same(F,f);if(ch&&F&&F.p&&F.p.off)try{F.p.off()}catch(e){}if(ch&&F&&F.e)F.e.classList.remove('tvf');F=f;lastR=f.r;saw=now();if(f.e)f.e.classList.add('tvf');if(o.show!==false)reveal(f,o.fast);if(ch&&o.tick)snd('tick');if(ch){label();if(f.e&&!f.e.closest('#tabbar,.hud'))keep[lay]=sig(f)}}
/* once in a while, and after every key: is the ring still on something real? */
function settle(force){
  const t=top(),p=place(t);
  if(p!==lay){const was=lay;lay=p;auto=true;F&&F.e&&F.e.classList.remove('tvf');try{F&&F.p&&F.p.off&&F.p.off()}catch(e){}F=null;card.hidden=true;root.dataset.tv=t.n==='khoi'&&$1('.kdk',t.e)?'dao':t.n;hold0=null;
    const L=list(t),b=keep[p]&&/^page:map|^page:col|^khoi|^parent/.test(p)&&was&&!/^page:/.test(was)?L.find(f=>sig(f)===keep[p]):null,f=b||first(t,L);wait=f?0:now()+15000;set(f||L.find(f=>f.e&&f.e.matches('#tabbar [aria-selected=true]'))||(/land|khoi/.test(t.n)?null:L[0]),{fast:/^page/.test(p)&&p.endsWith('map')});help(t);return}
  /* the screen was still being drawn: step in as soon as it is there */
  if(wait&&!force){if(now()>wait||!auto){wait=0;if(!F&&t.n!=='land')set(list(t)[0])}else{const f=first(t,list(t));if(f){wait=0;set(f);help(t);return}}}
  const sn=soon;if(t.n==='land'||t.n==='khoi'||t.n==='page'&&V()==='garden')if(force||ptL.length<15||now()-ptT>160)points(t);
  if(t.n==='khoi'&&sn&&!soon&&ptL.length){set(first(t,list(t)));return}
  /* a new round is ready: from the buttons back to the picture, unless the child went to the buttons */
  if(t.n==='land'&&ptL.length&&auto&&F&&F.e&&!t.e.classList.contains('s3')){set(first(t,list(t)));return}
  if(F&&F.p){const q=ptL.find(q=>q.id===F.id);if(q){F=q;return}}else if(F&&okEl(F.e)){if(!SC.size&&now()-saw<4000&&now()-saw>250&&t.n!=='land')reveal(F);return}
  /* it went away: the same button drawn again, else what this screen starts with, else the nearest */
  if(!force&&now()-gone<90)return;if(!gone){gone=now();if(!force)return}
  const L=list(t);if(!L.length){F=null;return}gone=0;
  if(soon){F=null;return}const s=F&&sig(F),f=s&&L.find(f=>sig(f)===s),pf=first(t,L),go=t.n==='play'&&pf&&pf.e&&pf.e.matches('[data-a=next],.btn,[data-bh],[data-bhc]');
  set(go?pf:f||(F&&F.p&&lastR?near(L.filter(q=>q.p),{x:lastR.x+lastR.w/2,y:lastR.y+lastR.h/2}):0)||pf||(lastR&&t.n!=='land'&&!soon&&(force||!learnBusy())&&near(L,{x:lastR.x+lastR.w/2,y:lastR.y+lastR.h/2}))||(t.n==='land'||soon||!force&&t.n==='page'&&V()==='learn'&&learnBusy()?null:L[0]));if(t.n==='land'){auto=true;if(!(F&&(F.p||t.e.contains(F.e)&&okEl(F.e))))F=null}help(t)
}
let gone=0,wait=0;

/* ---------- moving ---------- */
const gap=(a0,a1,b0,b1)=>Math.max(0,b0-a1,a0-b1);
function nextTo(L,a,dir){const h=dir==='left'||dir==='right',s=dir==='left'||dir==='up'?-1:1;let best=null,bs=1e9;const ax=a.x+a.w/2,ay=a.y+a.h/2;
  for(const f of L){if(same(f,F))continue;const b=f.r,bx=b.x+b.w/2,by=b.y+b.h/2,main=h?(bx-ax)*s:(by-ay)*s;if(main<=3)continue;
    const edge=h?(s>0?b.x-(a.x+a.w):a.x-(b.x+b.w)):(s>0?b.y-(a.y+a.h):a.y-(b.y+b.h)),ov=h?gap(a.y,a.y+a.h,b.y,b.y+b.h):gap(a.x,a.x+a.w,b.x,b.x+b.w);
    if(edge<-Math.min(h?a.w:a.h,h?b.w:b.h)*.5)continue;const side=Math.abs(h?by-ay:bx-ax);if(ov>0&&ov>Math.max(60,edge+40)*2.4)continue;
    const k=Math.max(0,edge)+ov*2.6+side*.22;if(k<bs){bs=k;best=f}}
  return best}
const RAIL='#tabbar .tb',inRail=f=>f&&f.e&&f.e.closest('#tabbar'),inHud=f=>f&&f.e&&f.e.closest('.hud');
function move(dir,n){
  const t=top();settle(true);if(!F){const L=list(t);if(t.n==='land'&&L.length)set(near(L,{x:innerWidth/2,y:dir==='up'?0:innerHeight}));return}auto=false;
  if(F.p&&F.p.key){if(F.p.key(dir,n)!==false){settle(true);return}}
  let L=list(t),to=null;
  if(t.n==='page'){
    const tabs=L.filter(inRail),sel=tabs.find(f=>f.e.getAttribute('aria-selected')==='true'),body=L.filter(f=>!inRail(f)&&!inHud(f)),hud=L.filter(inHud);
    if(inRail(F)){if(dir==='up'||dir==='down'){const i=tabs.findIndex(f=>same(f,F))+(dir==='up'?-1:1);to=tabs[i]||(dir==='up'?hud[0]:null)}else if(dir==='right'){const s=keep[lay];to=body.find(f=>sig(f)===s&&inView(f))||first(t,L)||body[0]}}
    else if(inHud(F)){to=dir==='down'?body.find(f=>sig(f)===keep[lay])||first(t,L)||body[0]:dir==='up'?null:nextTo(hud,F.r,dir)||(dir==='left'?sel:null)}
    else if(V()==='map'&&F.e&&F.e.matches('[data-node],[data-land]')&&(dir==='up'||dir==='down')){const P=body.filter(f=>f.e.matches('[data-node],[data-land]')).map(f=>({f,y:sc(f).y})).sort((a,b)=>a.y-b.y),i=P.findIndex(q=>same(q.f,F))+(dir==='up'?-1:1);to=P[i]&&P[i].f||(dir==='up'?hud[0]:null)}
    else{const onMap=V()==='map',isN=f=>f.e&&f.e.matches('[data-node],[data-land]'),fixed=onMap?body.filter(f=>!isN(f)&&!(f.e.matches('[data-dance]'))):body;to=nextTo(fixed,F.r,dir);
      if(onMap&&!isN(F)&&(dir==='left'||dir==='right')&&(!to||Math.abs(sc(to).x-sc(F).x)>innerWidth*.4)&&(dir==='left')===(sc(F).x>innerWidth/2))to=body.find(f=>sig(f)===mapAt&&inView(f))||near(body.filter(f=>isN(f)&&inView(f)),sc(F));
      if(onMap&&isN(F)&&dir==='left')to=body.find(f=>f.e.id==='dayBtn')||sel;if(!to&&dir==='left')to=sel;if(!to&&dir==='up'&&!scrollMore(-1))to=near(hud,sc(F))}
    if(F.e&&F.e.matches('[data-node],[data-land]'))mapAt=sig(F)
  }else if(t.n==='khoi'&&$1('.kdk',t.e)&&F.e){const I=L.find(f=>f.id==='isl'),D2=L.filter(f=>f.e),in_=(s,f=F)=>f.e.closest(s),side=s=>near(D2.filter(f=>in_(s,f)),{x:s==='.kvt.l'?0:innerWidth,y:innerHeight*.6});
    to=in_('.kshelf')&&dir==='up'?D2.find(f=>f.e.matches('.ktb [aria-pressed=true]')):in_('.ktb')&&dir==='up'||in_('.kvt.l')&&dir==='right'||in_('.kvt.r')&&dir==='left'?I:nextTo(in_('.ktb,.kshelf')&&/left|right/.test(dir)?D2.filter(f=>in_(in_('.ktb')?'.ktb':'.kshelf',f)):L,F.r,dir);
    if(!to&&in_('.ktb,.kshelf')&&(dir==='left'||dir==='right'))to=side(dir==='left'?'.kvt.l':'.kvt.r')}
  else to=nextTo(L,F.r,dir);
  if(to){set(to,{tick:1});return}
  if(dir==='up'||dir==='down'){if(scrollMore(dir==='up'?-1:1,true))return}
  nudge(dir)}
let mapAt='';const inView=f=>{const r=f.r;return r.y>60&&r.y+r.h<innerHeight-10};
const nudge=d=>{ring.style.setProperty('--nx',d==='left'?'-9px':d==='right'?'9px':'0px');ring.style.setProperty('--ny',d==='up'?'-9px':d==='down'?'9px':'0px');ring.classList.remove('nd');void ring.offsetWidth;ring.classList.add('nd')};

/* ---------- scrolling glides ---------- */
const SC=new Map();
const box=e=>{const w=e.ownerDocument.defaultView;let p=e.parentElement;while(p&&p!==e.ownerDocument.body&&p!==e.ownerDocument.documentElement){const c=w.getComputedStyle(p);if(/(auto|scroll)/.test(c.overflowY)&&p.scrollHeight>p.clientHeight+4||/(auto|scroll)/.test(c.overflowX)&&p.scrollWidth>p.clientWidth+4)return p;p=p.parentElement}return e.ownerDocument.scrollingElement};
const jump=(s,x,y)=>s.scrollTo({left:x,top:y,behavior:'instant'});
const glide=(s,x,y,fast)=>{x=CL(x,0,s.scrollWidth-s.clientWidth);y=CL(y,0,s.scrollHeight-s.clientHeight);if(fast){jump(s,x,y);SC.delete(s);return}if(Math.abs(x-s.scrollLeft)<2&&Math.abs(y-s.scrollTop)<2)return;SC.set(s,{x,y,cx:s.scrollLeft,cy:s.scrollTop})};
function reveal(f,fast){if(!f.e)return;let e=f.e;for(let k=0;k<3&&e;k++){const s=box(e);if(!s)break;const pg=s===e.ownerDocument.scrollingElement,b=pg?{left:0,top:0,width:s.clientWidth,height:s.clientHeight}:s.getBoundingClientRect(),gp=f.e.closest('.pcard,.qc,.pl'),r0=f.e.getBoundingClientRect(),g1=gp&&gp.getBoundingClientRect(),r=g1&&g1.height<b.height-(pg&&s===D.scrollingElement?130:20)?{left:r0.left,width:r0.width,top:g1.top,height:g1.height}:r0,g=SC.get(s),dx=g?g.x-s.scrollLeft:0,dy=g?g.y-s.scrollTop:0;if(fixedIn(f.e,s))break;
    const x0=r.left-b.left-dx,y0=r.top-b.top-dy;let nx=s.scrollLeft+dx,ny=s.scrollTop+dy;
    if(f.e.matches('[data-node],[data-land]'))ny+=y0+r.height/2-b.height*.52;else{const in2=s.ownerDocument!==D,pt=pg&&!in2?112:in2?18:26,pb=in2?10:pg?64:30;if(r.height>b.height-pt-pb)ny+=y0-pt;else if(y0<pt)ny+=y0-pt-20;else if(y0+r.height>b.height-pb)ny+=y0+r.height-b.height+pb+20}
    if(x0<40)nx+=x0-60;else if(x0+r.width>b.width-40)nx+=x0+r.width-b.width+60;
    glide(s,nx,ny,fast);if(pg)break;e=s}}
const fixedIn=(e,s)=>{const w=e.ownerDocument.defaultView;while(e&&e!==s&&e!==e.ownerDocument.body){if(w.getComputedStyle(e).position==='fixed')return true;e=e.parentElement}return false};
function scrollMore(s,go){const t=top();let e=t.n==='page'?(V()==='learn'?null:D.scrollingElement):t.e.scrollHeight>t.e.clientHeight+4?t.e:null;if(V()==='learn'&&t.n==='page')try{e=$1('#learn').contentDocument.scrollingElement}catch(x){}
  if(!e)return false;const g=SC.get(e),y=g?g.y:e.scrollTop,m=e.scrollHeight-e.clientHeight,can=s<0?y>4:y<m-4;if(can&&go)glide(e,e.scrollLeft,y+s*e.clientHeight*.55);return can}

/* ---------- OK and Back ---------- */
const ev=(e,type,x,y,o={})=>{const w=e.ownerDocument.defaultView;e.dispatchEvent(new w.PointerEvent(type,{bubbles:true,cancelable:true,composed:true,pointerId:77,isPrimary:true,pointerType:'touch',clientX:x,clientY:y,button:type==='pointermove'?-1:0,buttons:type==='pointerup'?0:1,...o}))};
let hold0=null,okAt=0,okUsed=true;
const HOLD='#pBtn,[data-hold]';
function okDown(rep){
  if(rep){if(F&&F.p&&F.p.rep&&now()-okAt>420){F.p.act();settle(true)}return}
  settle(true);okAt=now();okUsed=true;const t=top();if(t.n==='dance'){back();return}if(!F)return;
  ring.classList.remove('hit');void ring.offsetWidth;ring.classList.add('hit');
  if(F.e){const b=F.e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
    if(F.e.matches(HOLD)){hold0=F.e;ev(F.e,'pointerdown',x,y);return}
    if(F.e.matches('input,textarea,select')){type(F.e);return}}
  /* in a lesson or a game a long OK calls the parents, so a short one acts when the key comes up */
  if((t.n==='play'&&asking()||t.n==='land'&&!t.e.classList.contains('s3')||t.n==='page'&&V()==='learn')&&!(F.p&&F.p.rep)){okUsed=false;holdT=setTimeout(()=>{if(!okUsed){okUsed=true;mom(true)}},700);return}
  press()}
let holdT=0;
function okUp(){clearTimeout(holdT);if(hold0){const e=hold0;hold0=null;if(e.isConnected){const b=e.getBoundingClientRect();ev(e,'pointerup',b.left+b.width/2,b.top+b.height/2)}else ev(D.body,'pointerup',0,0);return}if(over&&over.up)over.up();if(!okUsed){okUsed=true;press()}}
function press(){settle(true);if(!F)return;if(F.p){F.p.act&&F.p.act();settle(true);return}
  const e=F.e,b=e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;ev(e,'pointerdown',x,y);ev(e,'pointerup',x,y);e.classList.add('tva');setTimeout(()=>e.classList.remove('tva'),140);
  const w=e.ownerDocument.defaultView;e.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true,composed:true,clientX:x,clientY:y,detail:1,view:w}));setTimeout(()=>settle(),60)}
const clickIf=e=>{if(!e)return false;e.click();return true};
function back(){
  const t=top();if(!card.hidden){card.hidden=true;return}
  if(over){over.back?over.back():closeOver();return}
  if(F&&F.p&&F.p.back&&F.p.back())return;
  snd('tap');
  if(t.n==='dance'){const e=new KeyboardEvent('keydown',{key:'Escape',bubbles:true});e._tv=1;D.dispatchEvent(e);return}
  if(t.n==='modal'){try{closeModal()}catch(e){}return}
  if(t.n==='pop')return clickIf($1('.x',t.e))||t.e.click();
  if(t.n==='khoi'){if(ddKP._().S.walk||!F||!F.p||F.p.id!=='isl')return clickIf($1('.kx',t.e));/* from the island first down to the shelf */const L=list(t);set(L.find(f=>f.e&&f.e.matches('.kshelf [aria-pressed=true]'))||L.find(f=>f.e),{tick:1});return}
  if(t.n==='land'){if(t.e.classList.contains('gaze'))return clickIf($1('.s3-c button',t.e));return clickIf($1('.ld-x',t.e))}
  if(t.n==='nc')return clickIf($1('.nc-x',t.e));
  if(t.n==='age'){const b=$1('[data-ag=x],.ag-r button:last-child',t.e);return b?clickIf(b):bye()}
  if(t.n==='quit')return clickIf($1('[data-a=quitNo]',t.e));
  if(t.n==='play'||t.n==='parent'){const L=['[data-pg=""]','[data-a=quit]','[data-a=closeParent]','[data-a=toMap]','[data-a=toCol]','.shx','[data-p-back]'];for(const s of L){const e=$1(s,t.e);if(e&&VIS(e))return clickIf(e)}const b=$$('button',t.e).find(e=>/Đóng|Thoát|Quay lại/.test((e.getAttribute('aria-label')||'')+e.textContent));if(b)return clickIf(b);return}
  if(t.n==='page'&&V()==='garden'&&F&&F.p){if(hand&&hand.d){drop();return}set(list(t).find(f=>f.e&&f.e.matches('[data-gd=shop]')),{tick:1});return}if(t.n==='page'){if(V()==='learn'){try{const d=$1('#learn').contentDocument,m=learnTop(d);if(m!==d.body){const b=$$('button',m).find(e=>/Đóng|Thoát|✕|×/.test((e.getAttribute('aria-label')||'')+e.textContent));if(b)return clickIf(b)}}catch(e){}}if(V()!=='map'){clickIf($1('#tabbar [data-view=map]'));return}}
  bye()}

/* ---------- canvas places with no list of their own ---------- */
/* space: the arrows are the stick, OK is the lightning */
let stick=null;
const cvs=()=>$1('#land canvas:not(.sol3)');
function sky(el){const s=el.classList,H=innerHeight,fly=s.contains('fly')||s.contains('gal');return{id:'sky',x:innerWidth/2,y:H*.4,w:innerWidth*.42,h:H*.42,bare:1,act(){clickIf($1('[data-u=go]',el))},off:stickUp,
  key(k,n){if(!fly&&(k==='down'||k==='left'||k==='right')&&!s.contains('sys')&&k==='down')return false;if(k==='down'&&!s.contains('fly')&&!n&&!s.contains('gaze')&&s.contains('gal')&&stick===null)return false;stickOn(k);return true}}}
const DIR={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function stickOn(k){const c=cvs();if(!c)return;if(!stick){stick={c,x:innerWidth/2,y:innerHeight*.45,dx:0,dy:0,k:new Set()};ev(c,'pointerdown',stick.x,stick.y)}stick.k.add(k);stick.at=now()}
function stickUp(){if(!stick)return;const s=stick;stick=null;ev(s.c,'pointerup',s.x+s.dx,s.y+s.dy)}
const stickStep=()=>{const s=stick;if(!s)return;let x=0,y=0;s.k.forEach(k=>{x+=DIR[k][0];y+=DIR[k][1]});const fl=$1('#land.fly'),m=fl?360:150;if(fl&&!s.k.size){stickUp();return}s.dx+=(x*m-s.dx)*.16;s.dy+=(y*m-s.dy)*.16;ev(s.c,'pointermove',s.x+s.dx,s.y+s.dy);if(!s.k.size&&Math.hypot(s.dx,s.dy)<6)stickUp()};
/* garden: the arrows walk the camera, a hand in the middle taps */
let pan=null;const GY=.56;/* where a thing just bought stands */
function isle(){const e=$1('#scene'),b=e.getBoundingClientRect(),x=b.left+b.width/2+(hand?hand.x:0),y=b.top+b.height*GY+(hand?hand.y:0);return{id:'isle',x,y,w:74,h:74,hand:1,off(){if(hand&&hand.d)drop();hand=null;pan=null},
  key(k){pan=pan||{k:new Set(),vx:0,vy:0,tx:0,ty:0};pan.k.add(k);const m=hand&&hand.d?46:120;pan.tx+=DIR[k][0]*m;pan.ty+=DIR[k][1]*m;return true},
  act(){const c=$1('#scene canvas');if(!c)return;if(hand&&hand.d){drop();return}const at=W.__g3&&__g3.at;let q=[0,0],k=null;if(at){for(const o of[[0,0],[0,26],[0,-26],[34,0],[-34,0],[30,30],[-30,30],[30,-30],[-30,-30],[0,56],[60,20],[-60,20]]){k=at(x-b.left+o[0],y-b.top+o[1]);if(k){q=o;break}}}const px=x+q[0],py=y+q[1];ev(c,'pointerdown',px,py);ev(c,'pointerup',px,py);if(at&&(!k||k.i===undefined))return;let n=0;const lift=()=>{const g=$1('#gx');if(g&&!g.hidden){hand={x:q[0],y:q[1],d:1};ev(c,'pointerdown',px,py)}else if(++n<12)setTimeout(lift,50)};setTimeout(lift,50)}}}
let hand=null;
const drop=()=>{const c=$1('#scene canvas'),e=$1('#scene').getBoundingClientRect(),x=e.left+e.width/2+hand.x,y=e.top+e.height*GY+hand.y;hand=null;if(c)ev(c,'pointerup',x,y)};
const panStep=()=>{const p=pan;if(!p)return;const c=$1('#scene canvas');if(!c){pan=null;return}const M=hand&&hand.d?9:15,g=v=>CL(v*.16,-M,M);if(p.k.size&&now()-lastKey>260)p.k.forEach(k=>{const m=hand&&hand.d?70:150;p.tx=DIR[k][0]?DIR[k][0]*m:p.tx;p.ty=DIR[k][1]?DIR[k][1]*m:p.ty});p.vx+=(g(p.tx)-p.vx)*.4;p.vy+=(g(p.ty)-p.vy)*.4;p.tx-=p.vx;p.ty-=p.vy;if(!p.k.size&&Math.hypot(p.vx,p.vy)<.4&&Math.hypot(p.tx,p.ty)<3){if(p.on){ev(p.c,'pointerup',p.x,p.y)}pan=null;return}
  const e=$1('#scene').getBoundingClientRect(),cx=e.left+e.width/2,cy=e.top+e.height*GY;
  if(hand&&hand.d){hand.x=CL(hand.x+p.vx,-e.width*.4,e.width*.4);hand.y=CL(hand.y+p.vy,-e.height*.36,e.height*.36);ev(c,'pointermove',cx+hand.x,cy+hand.y);return}
  if(!p.on){p.on=1;p.c=c;p.x=cx;p.y=e.top+8;ev(c,'pointerdown',p.x,p.y)}p.x-=p.vx;p.y-=p.vy;ev(c,'pointermove',p.x,p.y);if(Math.hypot(p.x-cx,p.y-cy)>e.height*2){ev(c,'pointerup',p.x,p.y);p.on=0}};

/* ---------- the parents' card: how to help without giving the answer ---------- */
const asking=()=>{const P=Pl();return!!(P&&!P.done&&$1('#ov.open #qa:not(.bh-on)'))};
const LANDTIP=[
 ['Mình cần bao nhiêu bông cả thảy? Xe đang có mấy bông rồi?','Tìm bụi lớn trước, rồi tìm bụi nhỏ cho vừa đủ.'],
 ['Suối rộng mấy đốt? Cầu cũ đã che được mấy đốt?','Cho bé đếm từng ô trống trên suối, mỗi ô là một đốt tre.'],
 ['Bên nào đang nặng hơn? Còn thiếu bao nhiêu nữa thì bằng?','Đặt quả cân lớn nhất chưa quá số cần, rồi thêm quả nhỏ dần.'],
 ['Số này nằm giữa hai vạch nào?','Tìm vạch tròn chục ở gần, rồi đếm thêm từng chút.'],
 ['Mỗi hàng có mấy nhánh? Có mấy hàng?','Cho bé đếm một hàng trước, rồi đếm thêm từng hàng.'],
 ['Có mấy bạn? Vậy cần cắt mấy phần?','Cắt đôi trước, rồi cắt mỗi nửa ra cho đều.'],
 ['Cần mấy chục, và lẻ mấy khối?','Lấy cột mười trước. Thiếu khối lẻ thì đập một cột ra.']];
const askTip=q=>{if(!q)return null;const x=(q.expr||'').replace(/\s/g,''),n=(q.expr||'').match(/\d+/g)||[];
  if(q.pic)return q.pic.op==='-'?['Lúc đầu có mấy bạn? Mấy bạn đã đi mất rồi?','Che các bạn bị gạch, rồi cho bé đếm bạn còn lại.']:q.pic.op==='+'?['Nhóm bên này mấy bạn? Nhóm bên kia mấy bạn?','Nhớ số nhóm lớn trong đầu, rồi đếm tiếp nhóm nhỏ.']:['Con chỉ tay vào từng bạn và đếm to lên nhé?','Đếm từng hàng một để khỏi sót.'];
  if(q.choice)return['Con tính thử từng bên xem được bao nhiêu?','So số chục trước. Bằng nhau thì so số lẻ.'];
  if(q.story)return['Bài kể chuyện gì? Mình biết những số nào rồi?','Hỏi bé: lúc sau nhiều lên hay ít đi? Nhiều lên thì cộng hoặc nhân, ít đi thì trừ hoặc chia.'];
  if(q.fig)return['Con nhìn hình thấy gì nào? Kể cho bố mẹ nghe.','Cho bé chỉ vào từng phần của hình rồi đếm.'];
  if(/^\?|[+−×:]\?/.test(x))return['Chỗ trống là phần đã biết hay phần còn thiếu?','Đi ngược lại: cộng thì thử trừ, nhân thì thử chia.'];
  const o=(x.match(/[+−×:]/g)||[]);if(o.length>1)return['Trong bài này mình tính phép nào trước?','Nhân chia trước, cộng trừ sau. Cùng loại thì đi từ trái sang phải.'];
  if(o[0]==='+')return n.some(v=>v>9)?['Hàng đơn vị cộng lại được mấy? Có đủ mười không?','Đủ mười thì ghi số lẻ, nhớ một sang hàng chục.']:['Số nào lớn hơn? Mình giữ số đó trong đầu nhé.','Đếm thêm bằng ngón tay từ số lớn.'];
  if(o[0]==='−')return n.some(v=>v>9)?['Hàng đơn vị có đủ để trừ không?','Không đủ thì mượn một chục, thành mười mấy rồi trừ.']:['Mình có mấy cái? Bớt đi mấy cái?','Xòe đủ ngón tay rồi gập bớt lại.'];
  if(o[0]==='×')return['Mỗi nhóm có mấy? Có mấy nhóm như vậy?','Cho bé đếm thêm từng nhóm, mỗi nhóm giơ một ngón tay.'];
  if(o[0]===':')return['Chia đều cho mấy bạn? Mỗi bạn được mấy?','Nghĩ ngược: số nào nhân với số chia thì ra số này?'];
  return['Con đọc lại đề cho bố mẹ nghe nhé?','Hỏi bé: mình đã biết gì, còn cần tìm gì?']};
let momK='';
function mom(user){let t=null;const l=LA();if(l){const z=ddLand._t&&landZ();t=LANDTIP[z]}else if(V()==='learn'&&!$1('#ov.open'))t=learnTip();else{const P=Pl();t=askTip(P&&P.qs[P.k])}
  if(!t)return;if(user&&!card.hidden){card.hidden=true;return}
  card.innerHTML=`<b>${FAMI}Bố mẹ hỏi bé</b><p>${t[0]}</p><small>${t[1]}</small>`;card.hidden=false;card.classList.remove('in');void card.offsetWidth;card.classList.add('in');if(user)snd('sel')}
const learnTip=()=>{try{const d=$1('#learn').contentDocument,e=$1('.expr,.story,.vcol',d);return askTip({expr:(e&&!e.matches('.vcol')?e.textContent:'10 + 10')})}catch(e){return askTip({expr:''})}};
const landZ=()=>{const n=$1('#land').getAttribute('aria-label');return ddLand.names.indexOf(n)};
const FAMI='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="13" cy="11" r="6" fill="#ffb45c"/><path d="M3 34c0-9 4-15 10-15s10 6 10 15z" fill="#2f8fe0"/><circle cx="28" cy="18" r="5" fill="#ffb45c"/><path d="M20 34c0-7 3-11 8-11s8 4 8 11z" fill="#ff7a1f"/></svg>';
/* a miss shows it without being asked, until the hint opens */
function watchMiss(){let k='',m=0;try{const l=LA();if(l&&!l.classList.contains('s3')){const M=ddLand._t().S._m;m=M.st.miss||0;k='l'+landZ()+M.st.r;if(M.st.ok){card.hidden=true;return}}else if(asking()){const P=Pl();m=P.tries;k='p'+P.k+(P.qs[P.k].expr||P.qs[P.k].story)}else if(!card.hidden&&(momK[0]!=='u'||$1('#ov.open .bh-on'))&&!(V()==='learn'&&!$1('#ov.open')))card.hidden=true}catch(e){return}
  if(k&&momK!==k){if(momK)card.hidden=true;momK=k;missed=0}const need=k[0]==='p'||k[0]==='l'&&landZ()===2?1:2;if(k&&m>=need&&!missed){missed=1;mom()}}
let missed=0;

/* ---------- one line of help at the bottom ---------- */
const KEY={ok:'<i class="ko">OK</i>',ar:'<i class="ka"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l4 5H8zM12 22l4-5H8zM2 12l5-4v8zM22 12l-5-4v8z" fill="currentColor"/></svg></i>',bk:'<i class="kb2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-2" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i>'};
let hT=0,hK='';
function help(t){let h='';const L=LA(),z=L?landZ():-1;
  if(t.n==='land')h=z===7?(L.classList.contains('fly')?`${KEY.ar}Lái tàu${KEY.ok}Tăng tốc`:''):[`${KEY.ar}Chọn bụi lúa${KEY.ok}Gặt`,`${KEY.ar}Dời lưỡi cưa${KEY.ok}Cưa`,`${KEY.ar}Chọn quả cân${KEY.ok}Đặt lên`,`${KEY.ar}Bay lên xuống${KEY.ok}Soi đèn`,`${KEY.ar}Chọn ô${KEY.ok}Bắt đầu, rồi trồng`,`${KEY.ar}Xoay dao${KEY.ok}Cắt`,`${KEY.ar}Chọn khối băng${KEY.ok}Lấy`][z]+`|${KEY.ok}Giữ: bố mẹ giúp`;
  else if(t.n==='play'&&asking())h=`${KEY.ar}Chọn số${KEY.ok}Bấm|${KEY.ok}Giữ: bố mẹ giúp`;
  else if(t.n==='khoi'){root.dataset.tv=$1('.kdk',t.e)?'dao':'khoi';const k=ddKP._(),i=F&&F.p&&F.p.id==='isl';h=k.S&&k.S.walk?`${KEY.ar}Đi${KEY.ok}Nhảy${KEY.bk}Thôi đi dạo`:k.mode==='dao'?(i?`${KEY.ar}Đi chỗ khác${KEY.ok}${k.I.del?'Phá':'Xây'}${KEY.bk}Chọn khối`:`${KEY.ar}Chọn khối, bấm lên để ra đảo`):ptL.length?`${KEY.ar}Chọn chỗ${KEY.ok}${ptL[0].id[0]==='q'?'Đào':'Đặt khối'}`:''}
  else if(t.n==='page'&&V()==='garden')h=F&&F.p?(hand&&hand.d?`${KEY.ar}Dời món đồ${KEY.ok}Đặt xuống`:`${KEY.ar}Đi khắp vườn${KEY.ok}Chạm`):'';
  else if(t.n==='page'&&V()==='map')h=`${KEY.ar}Đi trên bản đồ${KEY.ok}Vào trạm${KEY.bk}Nghỉ chơi`;
  if(h!==hK){hK=h;bar.innerHTML=h?h.split('|').map(q=>`<div>${`<span>${q.replace(/(<i class)/g,'</span><span>$1')}</span>`.replace('<span></span>','')}</div>`).join(''):'';hT=now()}
  bar.hidden=!h;bar.classList.toggle('old',now()-hT>(t.n==='page'?9000:1e9))}
const label=()=>{const f=F;tip.hidden=true;if(!f)return;const e=f.e,s=f.p?f.p.say:e&&!e.textContent.trim()&&!e.matches('input')?e.getAttribute('aria-label')||'':e&&e.matches('.kvt .kro,.hud button')?e.getAttribute('aria-label')||'':'';if(!s||/^(\d+|Trạm)/.test(s)||e&&e.matches('.playbtn,.wm-q,.ld-x,.shx,.px,.pad *,[data-a=quit],.s3-q'))return;tip.textContent=words(s).replace(/: giữ 2 giây.*/,': giữ OK 2 giây');tip.hidden=false};

/* ---------- our own screens: keyboard, rest, goodbye ---------- */
const openOver=(cls,h,o={})=>{closeOver();const e=mk('div','tvo '+cls,h);e.setAttribute('role','dialog');over=Object.assign({e},o);requestAnimationFrame(()=>e.classList.add('on'));settle(true);return e};
const closeOver=()=>{if(!over)return;const o=over;over=null;o.e.classList.remove('on');setTimeout(()=>o.e.remove(),260);o.gone&&o.gone();settle(true)};
/* names need Vietnamese marks, so a mark is a key that changes the letter before it */
const TONE={'´':'\u0301','`':'\u0300','̉':'\u0309','~':'\u0303','.':'\u0323'},TN=['\u0301','\u0300','\u0309','\u0303','\u0323'],VOW=/[aăâeêioôơuưy]/i;
const tone=(s,m)=>{const L=[...s];for(let i=L.length-1;i>=0&&L[i]!==' ';i--){const d=L[i].normalize('NFD'),b=d.replace(/[\u0301\u0300\u0309\u0303\u0323]/g,'').normalize('NFC');if(VOW.test(b)){const had=d.includes(m);L[i]=(had?b:b+m).normalize('NFC');return L.join('')}}return s};
function type(inp){
  if(inp.tagName==='SELECT'){const n=inp.options.length;if(n){inp.selectedIndex=(inp.selectedIndex+1)%n;inp.dispatchEvent(new Event('change',{bubbles:true}))}return}
  const code=/gd|ma|code|fam/i.test(inp.id+inp.name+inp.placeholder)&&!/tên/i.test(inp.placeholder)||/[Mm]ã/.test(inp.placeholder+inp.getAttribute('aria-label')),num=/number|numeric|tel/.test(inp.type+inp.inputMode),max=inp.maxLength>0?inp.maxLength:60;let v=inp.value,up=!v||code;
  const rows=num?['123','456','789','0']:code?['ABCDEFGHJ','KMNPQRSTU','VWXYZ2345','6789-']:['abcdeghikl','mnopqrstuv','xyăâđêôơư'];
  const e=openOver('kbd',`<div class="kbx"><b>${inp.getAttribute('aria-label')||inp.placeholder||''}</b><output></output><div class="kbr">${rows.map(r=>`<div>${[...r].map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`).join('')}${num||code?'':`<div class="tn">${[['á','sắc'],['à','huyền'],['ả','hỏi'],['ã','ngã'],['ạ','nặng']].map((c,i)=>`<button type="button" data-t="${i}">${c[1]}</button>`).join('')}</div>`}<div class="fx"><button type="button" data-f="up">${num||code?'':'Hoa'}</button><button type="button" data-f="sp">Cách</button><button type="button" data-f="del">Xóa</button><button type="button" data-f="ok" class="go">Xong</button></div></div></div>`),out=$1('output',e);
  if(num||code)$$('[data-f=up],[data-f=sp]',e).forEach(b=>b.remove());
  const draw=()=>{out.textContent=v||' ';$$('[data-c]',e).forEach(b=>b.textContent=up?b.dataset.c.toUpperCase():b.dataset.c);const u=$1('[data-f=up]',e);u&&u.classList.toggle('on',up)};draw();
  e.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;x.stopPropagation();const d=b.dataset;snd('tap');if(d.c){if([...v].length<max){v+=up?d.c.toUpperCase():d.c;if(!code)up=false}}else if(d.t)v=tone(v,TN[+d.t]);else if(d.f==='up')up=!up;else if(d.f==='sp'){if(v&&!v.endsWith(' ')){v+=' ';up=true}}else if(d.f==='del'){v=[...v].slice(0,-1).join('');if(!v)up=true}else if(d.f==='ok'){closeOver();const f=Object.getOwnPropertyDescriptor(inp.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value');f.set.call(inp,v.trim());inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));const fm=inp.form;if(fm&&v.trim())fm.requestSubmit?fm.requestSubmit():fm.submit();return}draw()});
  e.dataset.kb=1}
/* rest: after a while of real play the bean gets up and jumps with the child */
const restMin=()=>{const v=mem('dd-tv-rest');return v===null?20:+v};let played=0,lastKey=0;
const face=()=>{const i=$1('.hud img');return i&&i.src?`<img src="${i.src}" alt="">`:''};
function rest(){let n=0;const e=openOver('rst',`<div class="rsb"><span class="bean">${face()}</span></div><h2>Đứng dậy nhảy nào!</h2><p>Mỗi lần nhảy, con bấm OK một cái.</p><button type="button" data-first class="cnt"><b>0</b><i>/10</i></button><small>${FAMI}Bố mẹ giữ OK 3 giây để chơi tiếp</small>`,{back(){},rest:1});speak('Con ngồi lâu rồi. Đứng dậy nhảy mười cái cùng mình nào!');
  const b=$1('.cnt',e);let t0=0;const end=()=>{played=0;closeOver()};over.down=()=>{t0=now();e.classList.add('hd')};over.up=()=>{e.classList.remove('hd');if(now()-t0<900&&n<10){n++;$1('b',b).textContent=n;e.classList.remove('jmp');void e.offsetWidth;e.classList.add('jmp');snd('pop');if(n===10){e.classList.add('ok');$1('h2',e).textContent='Giỏi quá!';$1('p',e).textContent='Con uống nước, nhìn ra xa một chút rồi chơi tiếp nhé.';speak('Giỏi quá! Con uống nước, nhìn ra xa một chút rồi chơi tiếp nhé.');setTimeout(end,9000)}}};over.tick=()=>{if(t0&&e.classList.contains('hd')&&now()-t0>3000)end()}}
/* inside the shell of the television app, which asks the child itself before it closes */
const SHELL=/DauDenTV\//.test(navigator.userAgent);
function bye(){if(SHELL){location.href='dautv://thoat';return}const e=openOver('bye',`<div class="rsb"><span class="bean">${face()}</span></div><h2>Con nghỉ chơi nhé?</h2><div class="byr"><button type="button" data-first class="go">Chơi tiếp</button><button type="button" data-x>Nghỉ thôi</button></div>`);
  e.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;if(b.dataset.x===undefined){closeOver();return}speak('Hẹn gặp lại con nhé!');if(W.DauTV&&DauTV.exit){DauTV.exit();return}e.innerHTML=`<div class="rsb"><span class="bean">${face()}</span></div><h2>Hẹn gặp lại con!</h2><button type="button" data-first class="cnt back">Chơi lại</button>`})}
/* the parents' page gets one more card */
const REST=[[0,'Tắt'],[15,'15 phút'],[20,'20 phút'],[30,'30 phút']];
const restRow=()=>{const o=$1('#ov.parent .pa');if(!o||$1('.tvrw',o))return;if($1('[data-pg=""]',o))return;const L=$$('.card,.pls,.plist',o),h=mk('div','card tvrw',`<b>Nghỉ mắt trên tivi</b><div class="vrate">${REST.map(([m,t])=>`<button type="button" data-rest="${m}" aria-pressed="${restMin()===m}">${t}</button>`).join('')}</div>`,o);h.addEventListener('click',e=>{const b=e.target.closest('[data-rest]');if(!b)return;e.stopPropagation();mem('dd-tv-rest',b.dataset.rest);played=0;snd('sel');$$('[data-rest]',h).forEach(x=>x.setAttribute('aria-pressed',x===b))})};

/* ---------- the loop ---------- */
let last=0,slow=0,rx=0,ry=0,rw=0,rh=0,rv=0;
function loop(t){requestAnimationFrame(loop);const dt=t-last;last=t;pace(dt);
  if(SC.size)for(const[s,g]of SC){g.cx+=(g.x-g.cx)*Math.min(1,dt*.011);g.cy+=(g.y-g.cy)*Math.min(1,dt*.011);const e=Math.abs(g.x-g.cx)<.8&&Math.abs(g.y-g.cy)<.8;jump(s,e?g.x:g.cx,e?g.y:g.cy);if(e)SC.delete(s)}
  stickStep();panStep();over&&over.tick&&over.tick();
  if(t-slow>110){slow=t;settle();const q=top();help(q);watchMiss();restRow();
    const l=LA();if(l&&l.classList.contains('fly')&&(!F||!F.p)&&ptL[0]&&!over){const p=points(q)[0];p&&set(p)}
    if(t-lastKey<60000&&!over&&!D.hidden){played+=110;if(restMin()&&played>restMin()*60000&&(q.n==='page'||q.n==='modal'))rest()}}
  else if(F&&F.p&&ptL.length<15)settle();
  draw(dt)}
function draw(dt){const f=F;if(!f||(f.p&&f.p.bare)||f.e&&!f.e.isConnected){if(rv){rv=0;ring.hidden=true}tip.hidden=tip.hidden||!f||!(f.p&&f.p.say);return}
  const r=f.r,g=f.p&&f.p.tight?2:f.p&&f.p.grid?0:6;let x=r.x-g,y=r.y-g,w=r.w+g*2,h=r.h+g*2;if(w>innerWidth-8){x=4;w=innerWidth-8}
  const k=rv?Math.min(1,dt*.024):1;if(!rv){rv=1;ring.hidden=false}rx+=(x-rx)*k;ry+=(y-ry)*k;rw+=(w-rw)*k;rh+=(h-rh)*k;if(Math.abs(x-rx)+Math.abs(y-ry)<.6){rx=x;ry=y}
  ring.style.transform=`translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;ring.style.width=rw.toFixed(1)+'px';ring.style.height=rh.toFixed(1)+'px';
  if(f!==ringF){ringF=f;let q=18;if(f.e){const c=(f.e.ownerDocument.defaultView||W).getComputedStyle(f.e).borderTopLeftRadius;q=/%/.test(c)?999:(parseFloat(c)||12)+g}else if(f.p.grid)q=8;else if(f.p.hand)q=999;ring.style.borderRadius=Math.min(q,999)+'px';ring.classList.toggle('grid',!!(f.p&&f.p.grid))}
  if(!tip.hidden){const tw=tip.offsetWidth,th=tip.offsetHeight;let tx=rx+rw/2-tw/2,ty=ry+rh+12;if(ty+th>innerHeight-20)ty=ry-th-12;if(f.e&&f.e.closest('#tabbar,.kvt.l')){tx=rx+rw+14;ty=ry+rh/2-th/2}else if(f.e&&f.e.closest('.kvt.r')){tx=rx-tw-14;ty=ry+rh/2-th/2}tip.style.transform=`translate3d(${CL(tx,10,innerWidth-tw-10).toFixed(0)}px,${CL(ty,10,innerHeight-th-10).toFixed(0)}px,0)`}}
let ringF=null;

/* ---------- keys ---------- */
const MAP={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',' ':'ok',NumpadEnter:'ok',Select:'ok',Accept:'ok',Escape:'back',GoBack:'back',BrowserBack:'back',Backspace:'back',XF86Back:'back'};
const heldK=new Map();
const walking=()=>{try{return!!(K()&&ddKP._().S.walk)}catch(e){return false}};
const pass=(k,dn)=>{const key={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',ok:' '}[k];const e=new KeyboardEvent(dn?'keydown':'keyup',{key,bubbles:true,cancelable:true});e._tv=1;D.body.dispatchEvent(e)};
function key(k,down=true,rep=false){
  lastKey=now();
  if(!down){heldK.delete(k);if(stick&&DIR[k]){const q=stick,w=240-(now()-q.at);w>0?setTimeout(()=>q.k.delete(k),w):q.k.delete(k)}if(pan&&DIR[k])pan.k.delete(k);if(walkK.has(k)){walkK.delete(k);pass(k,false);return}if(k==='ok')okUp();return}
  if(!rep)heldK.set(k,{t:now(),n:0});const h=heldK.get(k)||{n:0};
  try{ctx()}catch(e){}
  if(k!=='back'&&walking()&&!over){walkK.add(k);if(!rep)pass(k,true);return}
  if(over&&over.down&&k==='ok'){if(!rep)over.down();return}if(over&&over.rest)return;
  if(DIR[k]){if(rep&&!(F&&F.p&&F.p.key)){if(now()-(h.l||0)<95)return}h.l=now();move(k,rep?++h.n:0);return}
  if(k==='ok')okDown(rep);else if(k==='back'&&!rep)back()}
const walkK=new Set();
const digit=e=>/^[0-9]$/.test(e.key);
const onKey=e=>{if(e._tv)return;const k=MAP[e.key]||(e.keyCode===4||e.keyCode===461||e.keyCode===10009?'back':e.keyCode===23||e.keyCode===66?'ok':null);if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();e.stopImmediatePropagation();key(k,e.type==='keydown',e.repeat)};
const bind=w=>{w.addEventListener('keydown',onKey,true);w.addEventListener('keyup',onKey,true)};bind(W);
const fr=$1('#learn');if(fr)fr.addEventListener('load',()=>{try{bind(fr.contentWindow);const d=fr.contentDocument;d.documentElement.classList.add('tv');const l=d.createElement('link');l.rel='stylesheet';l.href='tv.css';d.head.appendChild(l);reword(d.body)}catch(e){}});
addEventListener('blur',()=>{[...heldK.keys()].forEach(k=>key(k,false))});
/* a mouse or a finger on the same page keeps working; the ring just moves there */
D.addEventListener('pointerdown',e=>{if(!e.isTrusted||e.pointerId===77)return;const b=e.target.closest&&e.target.closest(SEL);if(b&&okEl(b))set(El(b),{show:false})},true);
requestAnimationFrame(loop);
return{key,words,rest,mom,close:closeOver,state:()=>({top:top().n,place:lay,f:F&&(F.p?F.id:sig(F)),r:F&&F.r,pts:ptL.length,q:Q[qi]}),_list:()=>list(top()),_set:set,back}
})();
