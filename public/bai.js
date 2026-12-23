/* Lessons: what each kind of question teaches, how it is taught, hinted and remembered, and which one comes next.
   Loaded by index.html and hoc-toan.html before their own script. New kinds: ddBai.add(key, def), see bai-them.js.
   A hint never holds the answer. The first is a picture to work with, the second the first step, the last the same kind of question with other numbers. */
window.ddBai=(()=>{
const M='−',D={},ON={};let H={};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],range=n=>Array.from({length:Math.max(0,n)},(_,i)=>i);
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ints=s=>(String(s||'').match(/\d+/g)||[]).map(Number);

/* ================= pictures =================
   Every scene is an SVG with a viewBox, or a small HTML block. Orange is what we have, blue what comes, faded what goes. */
const CO='#ff9a4d',CB='#43aaf0',CY='#ffd23f',CL='#5a3a22',CG='#efe3cd';
const svg=(w,h,s,c='')=>`<svg class="bh-v ${c}" viewBox="0 0 ${w} ${h}" style="--w:${w};--h:${h}" aria-hidden="true">${s}</svg>`;
const tx=(x,y,t,s=20,c=CL,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${c}" ${o}>${t}</text>`;
const dot=(x,y,r,c,o={})=>`<g class="${o.moi?'bh-moi':''}" ${o.x?'opacity=".28"':''}><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${CL}" stroke-width="2"/>${o.so!=null?tx(x,y+r*.4,o.so,r*1.15,'#3a2413'):''}</g>${o.x?`<path d="M${x-r} ${y+r}L${x+r} ${y-r}" stroke="#e5383b" stroke-width="4" stroke-linecap="round"/>`:''}`;
const C={
  /* ten frames: a orange, then b blue. o.n: at least so many places, o.x: so many crossed out from the end, o.le: loose ones under the frame, o.moi: the newest pops in,
     o.so: [from, to] numbers written on those places, o.dich: places up to here are outlined (the target) */
  khung(a,b=0,o={}){const T=a+b,F=Math.max(1,Math.ceil(Math.max(T,o.n||0,o.dich||0)/10)),W=188,cell=36,H0=F*82-2;let s='';
    for(let f=0;f<F;f++)s+=`<rect x="2" y="${f*82+2}" width="184" height="76" rx="12" fill="#fffaf0" stroke="${CL}" stroke-width="2.500"/>`;
    for(let i=0;i<F*10;i++){const f=Math.floor(i/10),x=22+(i%5)*cell,y=f*82+22+Math.floor(i%10/5)*cell,sn=o.so&&i+1>=o.so[0]&&i+1<=o.so[1]?i+1:null;
      s+=i<T?dot(x,y,14,i<a?CO:CB,{x:o.x&&i>=T-o.x,so:sn,moi:o.moi&&i===T-1}):`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${o.dich&&i<o.dich?'#e5383b':CG}" stroke-width="${o.dich&&i<o.dich?3:2}" ${o.dich&&i<o.dich?'stroke-dasharray="5 5"':''}/>`}
    /* loose ones stand in fives, like the frame above them */
    const lm=Math.max(1,o.leMax||o.le||1);if(o.le!=null){const c=Math.min(5,lm);s+=range(o.le).map(i=>dot(W/2-(c-1)*16+(i%5)*32,H0+22+Math.floor(i/5)*31,13,CB)).join('')}
    return svg(W,o.le!=null?H0+9+Math.ceil(lm/5)*31:H0,s)},
  /* bundles of ten and loose sticks. o.xB, o.xL: crossed out from the end, o.moi: so many of the last loose ones are new, o.moiB: the last bundle is new */
  bo(t,u,o={}){const bw=32,cols=Math.min(10,Math.max(t,1)),rows=Math.ceil(u/10)||0,W=Math.max(cols*bw,Math.min(u,10)*22,170)+12,hB=t?82:0;let s='';
    const x0=(W-t*bw)/2;for(let i=0;i<t;i++){const x=x0+i*bw+5,cut=o.xB&&i>=t-o.xB;s+=`<g class="${o.moiB&&i===t-1?'bh-moi':''}" ${cut?'opacity=".28"':''}><g fill="#f0b24a" stroke="#b8741f" stroke-width="1">${[0,1,2,3,4].map(j=>`<rect x="${x+j*4.4}" y="${j%2?4:7}" width="4.400" height="66" rx="2"/>`).join('')}</g><rect x="${x-2}" y="32" width="26" height="9" rx="3" fill="#e5484d"/></g>${cut?`<path d="M${x-2} 70L${x+24} 8" stroke="#e5383b" stroke-width="4" stroke-linecap="round"/>`:''}`}
    for(let i=0;i<u;i++){const n=Math.min(10,u-Math.floor(i/10)*10),x=(W-n*22)/2+(i%10)*22+8,y=hB+4+Math.floor(i/10)*50,cut=o.xL&&i>=u-o.xL,nw=o.moi&&i>=u-o.moi;s+=`<g class="${nw?'bh-moi':''}" ${cut?'opacity=".28"':''}><rect x="${x}" y="${y}" width="6" height="42" rx="3" fill="${nw?CY:'#f0b24a'}" stroke="#b8741f" stroke-width="1.200"/></g>${cut?`<path d="M${x-4} ${y+38}L${x+10} ${y+4}" stroke="#e5383b" stroke-width="3.500" stroke-linecap="round"/>`:''}`}
    return svg(W,Math.max(60,hB+(rows*50||0)+4),s)},
  /* two numbers as sticks, one above the other */
  hai:(a,b,op='+')=>`<div class="bh-hai"><b>${a}</b>${C.bo(Math.floor(a/10),a%10)}<b>${op} ${b}</b>${C.bo(Math.floor(b/10),b%10)}</div>`,
  /* hundreds, tens, ones as squares, rods, cubes. o.xT,o.xC,o.xD crossed out */
  tram(t,c,d,o={}){let s='',x=4;const cut=(x,y,w,h)=>`<path d="M${x} ${y+h}L${x+w} ${y}" stroke="#e5383b" stroke-width="3.500" stroke-linecap="round"/>`;
    range(t).forEach(i=>{const X=x+(i%5)*46,Y=4+Math.floor(i/5)*46,k=o.xT&&i>=t-o.xT;s+=`<g ${k?'opacity=".28"':''}><rect x="${X}" y="${Y}" width="42" height="42" rx="3" fill="#9fd8ff" stroke="#256a9c" stroke-width="2"/><path d="${[1,2,3,4].map(j=>`M${X+j*8.4} ${Y}v42M${X} ${Y+j*8.4}h42`).join('')}" stroke="#256a9c" stroke-width=".7" opacity=".55"/></g>${k?cut(X,Y,42,42):''}`});x+=t?Math.min(5,t)*46+8:0;
    range(c).forEach(i=>{const X=x+(i%10)*13,Y=4+Math.floor(i/10)*46,k=o.xC&&i>=c-o.xC;s+=`<g ${k?'opacity=".28"':''}><rect x="${X}" y="${Y}" width="9" height="42" rx="2" fill="#a5e4ad" stroke="#2f7d3b" stroke-width="1.800"/></g>${k?cut(X-1,Y,11,42):''}`});x+=c?Math.min(10,c)*13+8:0;
    range(d).forEach(i=>{const X=x+(i%5)*15,Y=4+Math.floor(i/5)*15,k=o.xD&&i>=d-o.xD;s+=`<g ${k?'opacity=".28"':''}><rect x="${X}" y="${Y}" width="11" height="11" rx="2" fill="#ffd27a" stroke="#a86a12" stroke-width="1.800"/></g>${k?cut(X,Y,11,11):''}`});x+=d?Math.min(5,d)*15:0;
    return svg(Math.max(x,60),Math.max(50,t>5||c>10?96:50,Math.ceil(d/5)*15+6),s)},
  /* number line from a to b. o.b: step of the ticks, o.ghi: numbers written (default all ticks), o.an: numbers shown as ?, o.nhay: [[from,to,text]], o.to: number circled */
  tia(a,b,o={}){const st=o.b||1,n=Math.round((b-a)/st),W=Math.max(220,n*32+44),X=v=>22+(v-a)/(b-a)*(W-44),ghi=o.ghi||range(n+1).map(i=>a+i*st);
    let s=`<path d="M10 58H${W-8}" stroke="${CL}" stroke-width="4" stroke-linecap="round"/><path d="M${W-16} 50l10 8-10 8" fill="none" stroke="${CL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    range(n+1).forEach(i=>{const v=a+i*st;s+=`<path d="M${X(v)} 50v16" stroke="${CL}" stroke-width="3"/>`});
    (o.nhay||[]).forEach(([p,q,t],i)=>{const x=X(p),y=X(q),m=(x+y)/2,h=Math.min(38,14+Math.abs(y-x)*.3);s+=`<path class="${o.moi&&i===o.nhay.length-1?'bh-moi':''}" d="M${x} 46Q${m} ${46-h*1.6} ${y} 46" fill="none" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round"/><path d="M${y-(y>x?8:-8)} 38l${y>x?8:-8} 9" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round" fill="none"/>`;if(t)s+=tx(m,14,t,15,'#c4530a')});
    if(o.to!=null)s+=`<circle cx="${X(o.to)}" cy="81" r="17" fill="${CY}"/>`;
    ghi.forEach(v=>{if((o.an||[]).includes(v))return;s+=tx(X(v),88,v,18)});(o.an||[]).forEach(v=>{s+=tx(X(v),89,'?',22,'#e5383b')});
    return svg(W,100,s)},
  /* q plates with d sweets each; the first `on` are lit. o.pile: sweets still in a heap, o.trong: empty plates, o.so: running totals on the first so many plates */
  nhom(q,d,on=q,o={}){const per=q>6?5:q>4?Math.ceil(q/2):q,R=Math.ceil(q/per),P=64,ph=o.pile!=null?Math.max(1,Math.ceil((o.pileMax||o.pile)/15))*14+8:0,W=Math.max(per*(P+8),o.pile!=null?220:0)+4,g=(n,cx,cy)=>{const c=n<=4?2:n<=9?3:4,r=n<=4?7:n<=9?5.6:4.6,s=r*2+2,rw=Math.ceil(n/c);return range(n).map(i=>{const k=Math.floor(i/c),m=Math.min(c,n-k*c);return`<circle cx="${cx+(i%c-(m-1)/2)*s}" cy="${cy+(k-(rw-1)/2)*s}" r="${r}" fill="#ff5c7a" stroke="#a8213f" stroke-width="1.500"/>`}).join('')};let s='';
    if(o.pile!=null)s+=range(o.pile).map(i=>{const m=Math.min(15,(o.pileMax||o.pile));return`<circle cx="${W/2-(m-1)*7+(i%15)*14}" cy="${9+Math.floor(i/15)*14}" r="5.500" fill="#ff5c7a" stroke="#a8213f" stroke-width="1.500"/>`}).join('');
    range(q).forEach(i=>{const k=Math.floor(i/per),m=Math.min(per,q-k*per),x=(W-m*(P+8))/2+(i%per)*(P+8)+P/2+4,y=ph+k*(P+(o.so?22:6))+P/2+2,l=i<on,sh=o.trong?(o.day||[])[i]||0:d;s+=`<g ${l||o.trong?'':'opacity=".4"'}><circle cx="${x}" cy="${y}" r="${P/2}" fill="${l&&!o.trong?'#fff3c9':'#fff'}" stroke="${l&&!o.trong?'#ff8a1f':'#cdb48f'}" stroke-width="3"/>${g(sh,x,y)}</g>${o.so&&i<o.so?tx(x,y+P/2+18,d*(i+1),17,'#c4530a'):''}`});
    return svg(W,ph+R*(P+(o.so?22:6))+4,s)},
  /* a whole bar over its two parts. o.an: 'a'|'b'|'t' shown as ?, o.t: the whole, o.la, o.lb, o.lt: words */
  thanh(a,b,o={}){const t=o.t!=null?o.t:a+b,W=320,f=o.deu?.5:Math.max(.24,Math.min(.76,a/(a+b||1))),wa=(W-8)*f,q=(k,v)=>(o.an||'').includes(k)?'?':v,cell=(x,y,w,c,v,l)=>`<rect x="${x}" y="${y}" width="${w}" height="40" rx="9" fill="${c}" stroke="${CL}" stroke-width="2.500"/>${tx(x+w/2,y+28,v,v==='?'?28:23,v==='?'?'#e5383b':CL)}${l?tx(x+w/2,y>50?y+58:y-8,l,14,'#8a5326'):''}`;
    const lt=o.lt?18:0,lb=o.la||o.lb?20:0;return svg(W,96+lt+lb,cell(4,3+lt,W-8,'#ffe9b0',q('t',t),o.lt)+cell(4,50+lt,wa-3,'#ffc894',q('a',a),o.la)+cell(4+wa+3,50+lt,W-8-wa-3,'#b9e2ff',q('b',b),o.lb))},
  /* friends in rows of five. o.i: which friend, o.x: so many of the last have left, o.on: the first so many are counted (o.so writes the numbers), o.nhom: [a,b] two groups */
  ban(n,o={}){const f=H.ban?H.ban(o.i):svg(40,40,dot(20,20,16,CO)),one=(j,c='',s='')=>`<i class="bh-b ${c}">${f}${s!==''?`<b>${s}</b>`:''}</i>`,G=(m,off)=>`<span class="bh-g" style="--c:${Math.min(5,Math.max(1,m))}">${range(m).map(j=>{const k=off+j;return one(k,(o.x&&k>=n-o.x?'x ':'')+(o.on&&k<o.on?'on ':'')+(o.moi&&k===o.moi-1?'bh-moi':''),o.so&&k<o.so?k+1:'')}).join('')}</span>`;
    return`<div class="bh-bn">${o.nhom?G(o.nhom[0],0)+'<em></em>'+G(o.nhom[1],o.nhom[0]):G(n,0)}</div>`},
  /* two rows matched one to one */
  cap(a,b,o={}){const n=Math.max(a,b),k=o.noi==null?Math.min(a,b):o.noi;let s='';range(Math.min(k,a,b)).forEach(i=>s+=`<path d="M${22+i*34} 22V70" stroke="#cdb48f" stroke-width="5"/>`);range(a).forEach(i=>s+=dot(22+i*34,20,13,CO));range(b).forEach(i=>s+=dot(22+i*34,72,13,CB));return svg(n*34+10,92,s)},
  /* sums in lines; k are done, the next one is asked, the rest wait */
  dong(L,k,o={}){return`<div class="bh-dg">${L.map((e,i)=>`<p class="${i<k?'ok':i===k?'on':'wait'}">${o.b!==false&&L.length>1?`<em>${i+1}</em>`:''}<span>${i<k?`${e[0]} ${e[1]} ${e[2]} = <b>${e[3]}</b>`:i===k&&!o.kin?`${e[0]} ${e[1]} ${e[2]} = <b class="q">?</b>`:e[4]||'<b class="q">?</b>'}</span></p>`).join('')}</div>`},
  /* a sum written in columns, k places filled from the right; o.muon: small marks over the top number */
  cot(a,op,b,k,o={}){const r=op==='+'?a+b:a-b,w=Math.max(String(a).length,String(b).length,String(r).length),p=v=>[...String(v).padStart(w,' ')],row=(L,c,f)=>L.map((d,i)=>`<b class="${c} ${w-1-i===o.hi?'hi':''}">${f(d,w-1-i)}</b>`).join('');
    return`<div class="bh-ct" style="--n:${w}"><i></i>${row(p(a),'',d=>d)}<i>${op}</i>${row(p(b),'',d=>d)}<u></u><i></i>${row(p(r),'kq',(d,j)=>j<k?d:d===' '?'':'?')}</div>`},
  /* a rectangle cut into ten and the rest */
  o(d,x,y,k=0){const W=300,wa=x>=10?186:150;return svg(W,96,`<rect x="26" y="22" width="${wa}" height="66" rx="8" fill="#ffc894" stroke="${CL}" stroke-width="2.500"/><rect x="${32+wa}" y="22" width="${W-38-wa}" height="66" rx="8" fill="#b9e2ff" stroke="${CL}" stroke-width="2.500"/>${tx(12,62,d,20)}${tx(26+wa/2,15,x,18)}${tx(32+wa+(W-38-wa)/2,15,y,18)}${tx(26+wa/2,63,k>0?d*x:'?',24,k>0?CL:'#e5383b')}${tx(32+wa+(W-38-wa)/2,63,k>1?d*y:'?',24,k>1?CL:'#e5383b')}`)},
  gio:(h,m)=>`<div class="bh-hv">${H.clock?H.clock(h,m):''}</div>`,
  tien:(L,k)=>`<div class="bh-hv">${H.notes?H.notes(k==null?L:L.slice(0,k)):''}</div>`,
  hinh:(L,per)=>`<div class="bh-hv">${H.shapes?H.shapes(L,per||L.length):''}</div>`,
  chu:t=>`<div class="bh-chu">${t}</div>`,
  day:(L,o={})=>`<div class="bh-dy">${L.map((v,i)=>`<span>${v===null?'<b class="q">?</b>':`<b>${v}</b>`}</span>${i<L.length-1?`<em>${o.b?o.b[i]||'':''}</em>`:''}`).join('')}</div>`
};
const st=(h,say)=>({h,say});

/* ================= how each family of question is shown =================
   Each returns xem (look), dau (first step), giai (the whole way, answer only in its last line). */
const eqs=q=>{const L=[];(q.hint||[]).forEach(t=>{if(/Thử lại/.test(t)&&!/^\d/.test(t))return;for(const m of t.matchAll(/(\d+) ([+−×:]) (\d+) = (\d+)/g)){const w=(/^([^:0-9]*)(?=:)/.exec(t)||[])[1]||'';L.push([+m[1],m[2],+m[3],+m[4],w.trim()])}});return L};
const cotSay=q=>(q.hint||[]).filter(t=>/^Hàng (đơn vị|chục|trăm):/.test(t));
const F={
  dem(q){const n=q.pic.a,i=q.pic.i,m=n>6?5:Math.max(0,n-2);return{xem:st(C.ban(n,{i}),'Con chỉ tay vào từng bạn và đếm. Mỗi bạn một số.'),dau:st(C.ban(n,{i,on:m,so:m}),m>1?`Mình đếm được ${m} bạn rồi. Con đếm tiếp nhé!`:'Con chạm tay vào từng bạn, đếm to lên nhé!'),
    giai:[...range(n).map(j=>st(C.ban(n,{i,on:j+1,so:j+1,moi:j+1}),String(j+1))),st(C.ban(n,{i,on:n,so:n}),`Có ${n} bạn.`)]}},
  cong(q){const{a,b,i}=q.pic,n=a+b;return{xem:st(C.ban(n,{i,nhom:[a,b]}),'Con gộp hai nhóm lại, rồi đếm tất cả nhé!'),dau:st(C.ban(n,{i,nhom:[a,b],on:a}),`Nhóm này có ${a} bạn. Con nhớ số ${a}, rồi đếm thêm nhóm kia.`),
    giai:[st(C.ban(n,{i,nhom:[a,b],on:a}),`Nhóm này có ${a} bạn.`),...range(b).map(j=>st(C.ban(n,{i,on:a+j+1,moi:a+j+1}),String(a+j+1))),st(C.ban(n,{i,on:n}),`${a} + ${b} = ${n}.`)]}},
  tru(q){const{a,b,i}=q.pic;return{xem:st(C.ban(a,{i,x:b}),'Các bạn bị gạch đã đi mất rồi. Con đếm các bạn còn lại nhé!'),dau:st(C.ban(a,{i,x:b}),`Lúc đầu có ${a} bạn. Con đếm lùi, mỗi bạn đi mất thì lùi một số.`),
    giai:[st(C.ban(a,{i}),`Lúc đầu có ${a} bạn.`),st(C.ban(a,{i,x:b}),`Đi mất ${b} bạn.`),st(C.ban(a,{i,x:b,on:a-b,so:a-b}),`Còn lại ${a-b} bạn. ${a} ${M} ${b} = ${a-b}.`)]}},
  so(q){const[a,b]=q.choice.map(Number),m=Math.max(a,b),e=a===b?`${a} bằng ${b}.`:`${m} lớn hơn ${Math.min(a,b)}.`;
    if(m<=10)return{xem:st(C.cap(a,b,{noi:0}),'Mỗi hàng là một số. Con nhìn xem hàng nào dài hơn?'),dau:st(C.cap(a,b,{noi:Math.max(1,Math.min(a,b)-1)}),'Mình nối từng cặp. Bên nào còn thừa ra thì lớn hơn.'),giai:[st(C.cap(a,b),'Mình nối từng cặp.'),st(C.cap(a,b),e)]};
    const h=C.hai(a,b,''),ta=Math.floor(a/10),tb=Math.floor(b/10);return{xem:st(h,'Con đếm bó chục của hai số trước nhé!'),dau:st(h,ta===tb?'Hai số có số bó chục bằng nhau. Con so que rời nhé!':`Một bên có ${ta} chục, một bên có ${tb} chục. Con so hai số chục.`),giai:[st(h,ta===tb?'Số chục bằng nhau, mình so que rời.':`${ta} chục và ${tb} chục.`),st(h,e)]}},
  lien(q){const v=ints(q.expr)[0],up=q.ans>v,a=Math.max(0,v-3),b=v+3,ghi=range(b-a+1).map(i=>a+i).filter(x=>x<v-1||x===v||x>v+1);return{xem:st(C.tia(a,b,{ghi:ghi.filter(x=>Math.abs(x-v)<4&&x!==q.ans),to:v}),`Con tìm số ${v} trên tia số. ${up?'Liền sau là bước sang phải một bước.':'Liền trước là lùi sang trái một bước.'}`),dau:st(C.tia(a,b,{ghi:ghi.filter(x=>x!==q.ans),to:v,nhay:[[v,q.ans]],an:[q.ans]}),`Từ số ${v}, con ${up?'đếm thêm':'đếm lùi'} một số nhé!`),
    giai:[st(C.tia(a,b,{ghi:ghi.filter(x=>x!==q.ans),to:v,an:[q.ans]}),`Mình đang ở số ${v}.`),st(C.tia(a,b,{to:q.ans,nhay:[[v,q.ans]]}),`${up?'Bước thêm':'Lùi lại'} một bước là số ${q.ans}.`)]}},
  /* a part, or the whole, is missing */
  thieu(q){const e=q.expr,n=ints(e),pl=e.includes('+'),x=q.ans;let k,t,l;if(pl){k=n.find((v,i)=>i===0);t=n[1];l=[k,x,'b']}else if(/^\?/.test(e)){return F.dau0(q,n)}else{t=n[0];k=n[1];l=[k,x,'b']}
    const B=o=>C.thanh(l[0],l[1],Object.assign({t,deu:1},o));
    if(t<=10&&pl)return{xem:st(C.khung(k,0,{dich:t}),`Đã có ${k}. Phải thêm vào những chỗ trống cho đủ ${t}.`),dau:st(C.khung(k,0,{dich:t}),`Con bắt đầu từ ${k}, đếm thêm cho đến ${t}. Mỗi số giơ một ngón tay.`),giai:[st(C.khung(k,0,{dich:t}),`Đã có ${k}.`),...range(x).map(i=>st(C.khung(k,i+1,{dich:t,moi:1,so:[k+1,k+i+1]}),String(k+i+1))),st(C.khung(k,x),`Đã thêm ${x}. ${k} + ${x} = ${t}.`)]};
    return{xem:st(B({an:'b'}),`Cả thanh dài là ${t}. Một phần là ${k}. Con tìm phần còn lại.`),dau:st(B({an:'b'}),`Muốn tìm phần còn lại, con lấy ${t} trừ ${k}.`),giai:[st(B({an:'b'}),`Cả thanh là ${t}, một phần là ${k}.`),st(B(),`${t} ${M} ${k} = ${x}.`)]}},
  dau0(q,n){const[b,c]=n,B=o=>C.thanh(c,b,Object.assign({deu:1,la:'còn lại',lb:'bớt đi',lt:'lúc đầu'},o));return{xem:st(B({an:'t'}),`Lúc đầu có mấy thì chưa biết. Bớt đi ${b} thì còn ${c}.`),dau:st(B({an:'t'}),`Con gộp phần bớt đi với phần còn lại: ${c} cộng ${b}.`),giai:[st(B({an:'t'}),'Gộp hai phần lại thì ra số lúc đầu.'),st(B(),`${c} + ${b} = ${b+c}.`)]}},
  lop20(q){const[a,b]=ints(q.expr),s=q.ans,u=a-10,pl=q.expr.includes('+');return pl?{xem:st(C.khung(a,b),`${a} là một khung 10 và ${u} chấm nữa. Thêm ${b} chấm xanh.`),dau:st(C.khung(a,b),`Khung đầy con để yên. Chỉ cần tính ${u} cộng ${b}.`),giai:[st(C.khung(a,b),`${u} + ${b} = ${u+b}.`),st(C.khung(a,b),`Thêm 1 chục nữa là ${s}. ${a} + ${b} = ${s}.`)]}
    :{xem:st(C.khung(a,0,{x:b}),`Có ${a} chấm, gạch đi ${b} chấm. Con nhìn xem còn mấy.`),dau:st(C.khung(a,0,{x:b}),`Khung đầy con để yên. Chỉ cần tính ${u} trừ ${b}.`),giai:[st(C.khung(a,0,{x:b}),`${u} ${M} ${b} = ${u-b}.`),st(C.khung(a,0,{x:b}),`Còn 1 chục nữa là ${s}. ${a} ${M} ${b} = ${s}.`)]}},
  qua10c(q){const[a,b]=ints(q.expr),c=10-a,s=a+b;return{xem:st(C.khung(a,0,{le:b}),`Khung có ${a} chấm. Con xem còn mấy chỗ trống thì đủ 10?`),dau:st(C.khung(a,0,{le:b,dich:10}),`Con lấy ${c} chấm xanh cho đủ 10 trước, rồi xem còn mấy chấm xanh.`),giai:[st(C.khung(a,0,{le:b}),`Có ${a}, thêm ${b}.`),st(C.khung(a,c,{le:b-c,leMax:b}),`${a} + ${c} = 10. Còn ${b-c} chấm nữa.`),st(C.khung(a,b),`10 + ${b-c} = ${s}. Vậy ${a} + ${b} = ${s}.`)]}},
  qua10t(q){const[a,b]=ints(q.expr),u=a-10,s=a-b;return{xem:st(C.khung(a,0),`Có ${a} chấm: một khung 10 và ${u} chấm. Con bớt ${u} chấm lẻ trước nhé!`),dau:st(C.khung(a,0,{x:u}),`Bớt ${u} thì còn đúng 10. Phải bớt ${b}, vậy còn bớt mấy nữa?`),giai:[st(C.khung(a,0),`Có ${a}, bớt ${b}.`),st(C.khung(a,0,{x:u}),`${a} ${M} ${u} = 10.`),st(C.khung(a,0,{x:b}),`Bớt ${b-u} nữa: 10 ${M} ${b-u} = ${s}. Vậy ${a} ${M} ${b} = ${s}.`)]}},
  chuc(q){const[a,b]=ints(q.expr),x=a/10,y=b/10,pl=q.expr.includes('+'),h=pl?C.hai(a,b):C.bo(x,0,{xB:y});return{xem:st(h,'Mỗi bó là 1 chục. Con đếm bó, đừng đếm từng que.'),dau:st(h,pl?`${x} bó thêm ${y} bó. Con tính xem có mấy bó.`:`${x} bó bớt ${y} bó. Con tính xem còn mấy bó.`),giai:[st(h,pl?`${x} chục cộng ${y} chục.`:`${x} chục bớt ${y} chục.`),st(C.bo(q.ans/10,0),`${a} ${pl?'+':M} ${b} = ${q.ans}.`)]}},
  dayso(q){const L=ints(q.expr),d=L[1]-L[0],e=L[2]-L[1],l=L[L.length-1],up=d>0,deu=d===e,ab=Math.abs(d),b=L.slice(1).map((v,i)=>(v>L[i]?'+':M)+Math.abs(v-L[i]));
    if(!deu){const g=(q.hint||[])[0]||'';return{xem:st(C.day([...L,null]),'Con xem mỗi lần thêm bao nhiêu. Có giống nhau không?'),dau:st(C.day([...L,null],{b:[...b,'?']}),'Con nhìn các số thêm vào. Lần sau thêm nhiều hơn lần trước. Vậy lần tới thêm mấy?'),giai:[st(C.day([...L,null],{b}),g),st(C.day([...L,q.ans],{b:[...b,'+'+(q.ans-l)]}),`${l} + ${q.ans-l} = ${q.ans}.`)]}}
    return{xem:st(C.day([...L,null],{b:['?','?','?']}),`Từ ${L[0]} đến ${L[1]}, ${up?'thêm':'bớt'} mấy? Con thử xem lần sau có giống vậy không.`),dau:st(C.day([...L,null],{b:[...b,'?']}),`Mỗi lần ${up?'thêm':'bớt'} ${ab}. Từ ${l}, con ${up?'thêm':'bớt'} ${ab} nữa nhé!`),giai:[st(C.day([...L,null],{b}),`Mỗi lần ${up?'thêm':'bớt'} ${ab}.`),st(C.day([...L,q.ans],{b:[...b,b[0]]}),`${l} ${up?'+':M} ${ab} = ${q.ans}.`)]}},
  lap(q){const L=ints(q.t),p=ints((q.hint||[])[0]),n=p.length,h=k=>`<div class="bh-lp">${L.map((v,i)=>`<b class="${Math.floor(i/n)<k?'on'+(Math.floor(i/n)%2):''} ${i%n===0?'dau':''}">${v}</b>`).join('')}<b class="q">?</b></div>`;return{xem:st(h(0),'Con đọc to các số lên. Đoạn nào cứ lặp lại hoài?'),dau:st(h(9),`Cứ ${n} số là một nhóm, rồi lặp lại. Con đọc lại từ đầu nhóm nhé!`),giai:[st(h(9),`Nhóm ${p.join(', ')} lặp đi lặp lại.`),st(h(9).replace('<b class="q">?</b>',`<b class="kq">${q.ans}</b>`),`Tiếp theo là số ${q.ans}.`)]}},
  /* story problems: the sums come from the worked lines of the question itself */
  van(q){const E=eqs(q),e=E[0],s=q.story,one=E.length===1;if(!e)return null;
    const W=E.map(x=>[x[0],x[1],x[2],x[3],x[4]||(x[1]==='+'?'cộng lại':x[1]===M?'bớt đi':'')]),lam={'+':'cộng',[M]:'trừ','×':'nhân',':':'chia'};
    if(one&&e[1]==='×')return{xem:st(C.nhom(e[2],e[0]),'Con vẽ ra trong đầu: có mấy nhóm, mỗi nhóm có mấy?'),dau:st(C.nhom(e[2],e[0]),`Có ${e[2]} nhóm, mỗi nhóm ${e[0]}. Con làm phép nhân nhé!`),giai:[st(C.nhom(e[2],e[0]),`${e[2]} nhóm, mỗi nhóm ${e[0]}.`),st(C.nhom(e[2],e[0]),`${e[0]} × ${e[2]} = ${e[3]}.`)]};
    if(one){const pl=e[1]==='+',B=o=>pl?C.thanh(e[0],e[2],Object.assign({lt:'tất cả'},o)):C.thanh(e[3],e[2],Object.assign({t:e[0],lt:'lúc đầu',lb:'bớt đi',la:'còn lại',deu:1},o)),an=pl?'t':'a';
      return{xem:st(B({an}),'Con kể lại chuyện nhé! Lúc sau nhiều lên, hay ít đi?'),dau:st(B({an}),pl?'Có thêm thì nhiều lên. Con làm phép cộng nhé!':'Bớt đi thì ít hơn. Con làm phép trừ nhé!'),giai:[st(B({an}),pl?'Có thêm thì nhiều lên, mình cộng.':'Bớt đi thì ít hơn, mình trừ.'),st(B(),`${e[0]} ${e[1]} ${e[2]} = ${e[3]}.`)]}}
    return{xem:st(C.dong(W,0,{kin:1}),`Bài này làm ${E.length} bước. Con tìm xem phải biết điều gì trước.`),dau:st(C.dong(W,0),`Bước một: con tính ${e[0]} ${lam[e[1]]} ${e[2]} trước nhé!`),giai:[...W.map((x,i)=>st(C.dong(W,i+1),`${x[0]} ${x[1]} ${x[2]} = ${x[3]}.`)),st(C.dong(W,W.length),`Đáp số là ${q.ans}.`)]}},
  cong2(q){const[a,b]=ints(q.expr),ta=Math.floor(a/10),ua=a%10,tb=Math.floor(b/10),ub=b%10,u=ua+ub,c=u>=10,h=C.hai(a,b);return{xem:st(h,'Bó chục để riêng, que rời để riêng. Con gộp que rời trước nhé!'),dau:st(C.bo(ta+tb,u,{moi:ub}),c?`Có ${ua} que rời, thêm ${ub} que. Đủ 10 que thì buộc thành 1 bó chục.`:`Que rời có ${ua} que và ${ub} que. Tính xong thì con cộng các bó chục.`),
    giai:[st(h,`${ua} + ${ub} = ${u}.`),...(c?[st(C.bo(ta+tb+1,u-10,{moiB:1}),`Đủ 10 que, buộc thành 1 bó. Còn ${u-10} que rời.`)]:[]),st(C.bo(ta+tb+(c?1:0),u%10),`Có ${ta+tb+(c?1:0)} bó chục và ${u%10} que rời.`),st(C.bo(ta+tb+(c?1:0),u%10),`${a} + ${b} = ${a+b}.`)]}},
  tru2(q){const[a,b]=ints(q.expr),t=Math.floor(a/10),u=a%10,bt=Math.floor(b/10),bu=b%10,s=a-b,mo=u<bu,T=mo?t-1:t,U=mo?u+10:u;return{xem:st(C.bo(t,u),`Đây là ${a} que tính. Phải bớt ${b} que. Con nhìn que rời trước, có đủ để bớt ${bu} que không?`),dau:mo?st(C.bo(T,U,{moi:10}),`Không đủ que rời, mình tháo 1 bó ra thành 10 que. Bây giờ con bớt ${bu} que rời nhé!`):st(C.bo(t,u,{xL:bu}),bt?`Mình bớt ${bu} que rời rồi. Con bớt tiếp ${bt} bó chục nhé!`:'Mình bớt que rời rồi. Con đếm xem còn mấy bó và mấy que.'),
    giai:[st(C.bo(t,u),`Có ${a} que tính.`),...(mo?[st(C.bo(T,U,{moi:10}),'Không đủ que rời, tháo 1 bó ra thành 10 que.')]:[]),...(bu?[st(C.bo(T,U,{xL:bu}),`Bớt ${bu} que rời.`)]:[]),...(bt?[st(C.bo(T,U,{xL:bu,xB:bt}),`Bớt ${bt} bó chục.`)]:[]),st(C.bo(T,U,{xL:bu,xB:bt}),`Còn ${T-bt} bó chục và ${U-bu} que rời.`),st(C.bo(T-bt,U-bu),`${a} ${M} ${b} = ${s}.`)]}},
  cot3(q){const[a,b]=ints(q.expr),pl=q.expr.includes('+'),L=cotSay(q),op=pl?'+':M,g=v=>[Math.floor(v/100),Math.floor(v/10)%10,v%10],A=g(a),B=g(b),bl=C.tram(...A),m=!pl&&A[2]<B[2],f=pl?`Hàng đơn vị: ${A[2]} cộng ${B[2]}.${A[2]+B[2]>=10?' Đủ 10 thì nhớ 1 sang hàng chục.':''} Rồi con tính hàng chục, hàng trăm.`:m?(A[1]?'Hàng đơn vị không đủ trừ. Con mượn 1 chục, đổi thành 10 đơn vị.':'Hàng chục là 0, không có gì để mượn. Con đổi 1 trăm thành 10 chục trước nhé!'):`Hàng đơn vị: ${A[2]} trừ ${B[2]}. Rồi con tính hàng chục, hàng trăm.`;
    return{xem:st(pl?`<div class="bh-hai"><b>${a}</b>${bl}<b>+ ${b}</b>${C.tram(...B)}</div>`:`<div class="bh-hai"><b>${a}</b>${bl}</div>`,'Con đặt tính thẳng cột. Tính hàng đơn vị trước, rồi đến hàng chục, hàng trăm.'),dau:st(C.cot(a,op,b,0,{hi:0}),f),giai:[...L.map((t,i)=>st(C.cot(a,op,b,i+1,{hi:i}),t)),st(C.cot(a,op,b,9),`${a} ${op} ${b} = ${q.ans}.`)]}},
  nhan(q){const[d,n]=ints(q.expr),m=Math.min(3,n-2);return{xem:st(C.nhom(n,d),`${d} nhân ${n} là ${n} đĩa, mỗi đĩa ${d} cái. Con nghĩ cách đếm cho nhanh nhé!`),dau:m>0?st(C.nhom(n,d,m,{so:m}),`Con đếm theo từng đĩa: ${range(m).map(i=>d*(i+1)).join(', ')}. Rồi đếm tiếp nhé!`):st(C.nhom(n,d),`Mỗi đĩa có ${d} cái. Con đếm hết các đĩa nhé!`),giai:[...range(n).map(i=>st(C.nhom(n,d,i+1,{so:i+1}),String(d*(i+1)))),st(C.nhom(n,d,n,{so:n}),`${d} × ${n} = ${d*n}.`)]}},
  chia(q){const[n,d]=ints(q.expr),k=n/d,one=C.nhom(d,0,0,{pile:n,pileMax:n,trong:1});return{xem:st(one,`Có ${n} cái kẹo, chia đều cho ${d} bạn. Mỗi lượt, mỗi bạn được 1 cái.`),dau:st(k>1?C.nhom(d,0,0,{pile:n-d,pileMax:n,trong:1,day:range(d).map(()=>1)}):one,`Con nghĩ xem ${d} nhân mấy thì bằng ${n}?`),giai:[st(one,`Có ${n} cái kẹo, ${d} bạn.`),...range(Math.min(k,10)).map(i=>st(C.nhom(d,0,0,{pile:n-d*(i+1),pileMax:n,trong:1,day:range(d).map(()=>i+1)}),`Mỗi bạn ${i+1} cái.`)),st(C.nhom(d,k),`Hết kẹo rồi. ${n} : ${d} = ${k}.`)]}},
  thua(q){const e=q.expr.replace(/\?/,'x'),n=ints(q.expr),x=q.ans;
    if(/^\? :/.test(q.expr)){const[d,k]=n;return{xem:st(C.dong([['?',':',d,k]],1,{b:false}),`Có một số kẹo chia đều cho ${d} bạn, mỗi bạn được ${k} cái.`),dau:st(C.nhom(d,k),`Có ${d} bạn, mỗi bạn ${k} cái. Con gộp hết kẹo lại: ${k} nhân ${d}.`),giai:[st(C.nhom(d,k),'Gộp hết kẹo lại thì ra số lúc đầu.'),st(C.nhom(d,k),`${k} × ${d} = ${x}.`)]}}
    const mul=e.includes('×'),t=mul?n[1]:n[0],d=mul?n[0]:n[1],m=Math.min(3,x-2);
    return{xem:st(C.nhom(1,d,1,{pile:t}),`Có ${t} cái kẹo. Mỗi túi bỏ ${d} cái. Con tìm xem được mấy túi?`),dau:st(m>0?C.nhom(m,d,m,{so:m}):C.nhom(1,d),m>0?`Con đếm thêm ${d}: ${range(m).map(i=>d*(i+1)).join(', ')}. Đếm tiếp đến ${t}, xem được mấy lần.`:`Con đếm thêm ${d}, đến ${t} thì dừng. Đếm được mấy lần?`),giai:[...range(x).map(i=>st(C.nhom(x,d,i+1,{so:i+1}),String(d*(i+1)))),st(C.nhom(x,d,x,{so:x}),`Đếm ${x} lần thì được ${t}. Số cần tìm là ${x}.`)]}},
  tach(q){const E=eqs(q),n=ints(q.expr),dv=q.expr.includes(':'),L=E.map(e=>[e[0],e[1],e[2],e[3]]);if(dv){const[a,d]=n,r=a-d*10;return{xem:st(C.thanh(d*10,r,{t:a}),`Con tách ${a} thành hai phần dễ chia: ${d*10} và ${r}.`),dau:st(C.dong(L.filter(e=>e[1]===':'),0),`Con chia ${d*10} cho ${d} trước, rồi chia ${r} cho ${d}.`),giai:[st(C.thanh(d*10,r,{t:a}),`${a} là ${d*10} và ${r}.`),...L.map((e,i)=>st(C.dong(L,i+1),`${e[0]} ${e[1]} ${e[2]} = ${e[3]}.`))]}}
    const two=n[0]>10,d=two?n[1]:n[0],k=two?n[0]:n[1],u=k-10;return{xem:st(C.o(d,10,u),`Con tách ${k} thành 10 và ${u}, rồi nhân từng phần.`),dau:st(C.o(d,10,u,0),`Con tính ${d} nhân 10 trước, rồi tính ${d} nhân ${u}.`),giai:[st(C.o(d,10,u,1),`${d} × 10 = ${d*10}.`),st(C.o(d,10,u,2),`${d} × ${u} = ${d*u}.`),st(C.o(d,10,u,2),`${d*10} + ${d*u} = ${q.ans}.`)]}},
  thutu(q){const E=eqs(q).map(e=>e.slice(0,4)),e=E[0],x=q.expr.includes('×'),p=`${e[0]} ${e[1]} ${e[2]}`,h=C.chu(q.expr.replace(p,`<mark>${p}</mark>`).replace('?','<b class="q">?</b>'));return{xem:st(C.chu(q.expr.replace('?','<b class="q">?</b>')),x?'Có phép nhân thì con làm phép nhân trước.':'Con tính từ trái sang phải, từng phép một.'),dau:st(h,`Con tính ${p} trước, rồi ghi kết quả ra giấy.`),giai:[...E.map((y,i)=>st(C.dong(E,i+1),`${y[0]} ${y[1]} ${y[2]} = ${y[3]}.`))]}},
  nguoc(q){const n=ints(q.expr),E=eqs(q).map(e=>e.slice(0,4));return{xem:st(C.day([null,'',n[2]],{b:['+'+n[0],M+n[1]]}).replace('<b></b>','<b class="q">?</b>'),`Một số thêm ${n[0]}, rồi bớt ${n[1]}, thì còn ${n[2]}. Con đi ngược lại từ cuối.`),dau:st(C.dong(E,0),`Trước khi bớt ${n[1]} thì có nhiều hơn. Con tính ${n[2]} cộng ${n[1]} trước.`),giai:E.map((y,i)=>st(C.dong(E,i+1),`${y[0]} ${y[1]} ${y[2]} = ${y[3]}.`))}},
  sosanh(q){const c=q.choice,H1=(q.hint||[]),kl=q.ans===1?'Vậy hai bên bằng nhau.':`Vậy ${q.ans===0?c[0]:c[1]} lớn hơn.`,[A,B]=c.map(ints),same=A.filter(v=>B.includes(v)),h=k=>`<div class="bh-ss">${c.map(t=>`<p>${k?String(t).replace(/\d+/g,v=>same.includes(+v)?`<mark>${v}</mark>`:v):t}</p>`).join('')}</div>`;
    return{xem:st(h(1),same.length?'Hai bên có số nào giống nhau? Con chỉ cần nhìn số còn lại.':'Con so từng số của hai bên. Số nào thêm, số nào bớt?'),dau:st(h(1),H1[0]),giai:[...H1.map(t=>st(h(1),t)),st(h(1),kl)]}},
  gio(q){const n=ints(q.expr),k=q.k,h=k==='xc3'?n[0]:q.ans,m=k==='xc1'?0:k==='xc2'?30:q.ans,c=C.gio(h,m);return{xem:st(c,k==='xc3'?'Kim dài màu xanh chỉ phút. Con nhìn xem nó chỉ vào số mấy?':'Kim ngắn màu cam chỉ giờ. Kim dài màu xanh chỉ phút.'),dau:st(c,k==='xc1'?'Kim dài chỉ số 12 là giờ đúng. Con nhìn kim ngắn màu cam, nó chỉ vào số nào?':k==='xc2'?'Kim dài chỉ số 6 là 30 phút. Kim ngắn nằm giữa hai số, con lấy số nó vừa đi qua.':m>10?'Mỗi số là 5 phút. Con bắt đầu từ số 1 và đếm: 5, 10, rồi đếm tiếp.':'Mỗi số là 5 phút. Con đếm từ số 1.'),giai:[st(c,(q.hint||[])[0]),st(c,(q.hint||[])[1])]}},
  hinh(q){const k=Object.keys(H.SHP||{}).find(s=>q.expr.startsWith(H.SHP[s][0]))||'tam',nm=H.SHP?H.SHP[k][0]:'',ta={tron:'không có cạnh nào',vuong:'có 4 cạnh bằng nhau',tam:'có 3 cạnh',chu:'có 2 cạnh dài và 2 cạnh ngắn'}[k];return{xem:st(C.hinh([k],1),`${nm[0].toUpperCase()+nm.slice(1)} ${ta}. Con tìm những hình giống thế này.`),dau:st(`<div class="bh-hv">${q.fig}</div>`,'Con đếm hết hàng trên, nhớ số đó, rồi đếm tiếp hàng dưới.'),giai:[st(`<div class="bh-hv">${q.fig}</div>`,(q.hint||[])[0]),st(`<div class="bh-hv">${q.fig}</div>`,(q.hint||[])[1])]}},
  canh(q){const E=eqs(q).map(e=>e.slice(0,4));return{xem:st(C.hinh(['vuong','tam'],2),'Hình vuông có 4 cạnh. Hình tam giác có 3 cạnh.'),dau:st(C.dong(E,0),'Con đếm cạnh của các hình vuông trước, rồi đến hình tam giác.'),giai:E.map((y,i)=>st(C.dong(E,i+1),`${y[0]} ${y[1]} ${y[2]} = ${y[3]}.`))}},
  tien(q){const m=/([\d +]+)= (\d+)/.exec((q.hint||[]).join(' ')),L=m?ints(m[1]):[],s=q.k==='xm3',tot=L.reduce((a,b)=>a+b,0),p=L.length>2?L[0]+L[1]:0,o=C.tien(L);return{xem:st(o,s?'Con đếm xem có tất cả bao nhiêu tiền trước, rồi mới bớt đi.':'Số ghi trên tờ tiền là giá của tờ đó. Con cộng tờ lớn trước.'),dau:st(p?C.tien(L,2):o,`Con tính ${L[0]} cộng ${L[1]} trước nhé!`),giai:[...range(L.length).map(i=>st(C.tien(L,i+1),i?`${L.slice(0,i).reduce((a,b)=>a+b,0)} + ${L[i]} = ${L.slice(0,i+1).reduce((a,b)=>a+b,0)}.`:String(L[0]))),st(o,s?`${tot} ${M} ${tot-q.ans} = ${q.ans} nghìn.`:`Có tất cả ${tot} nghìn.`)]}}
};

/* ================= teaching: the child does it with the hands, then one small check =================
   Fixed, easy numbers. cham: so many taps, h(i) draws the picture after i taps, dem(i) is spoken after tap i. */
const Q3=(say,chon,ans)=>({say,chon,ans});
const T={
  e1:()=>[{h:i=>C.ban(4,{on:i,so:i,moi:i}),say:'Con chạm vào từng bạn để đếm nhé!',cham:4,dem:i=>String(i)},{h:C.ban(4,{on:4,so:4}),hoi:Q3('Có mấy bạn tất cả?',[3,4,5],4)}],
  e2:()=>[{h:i=>C.ban(7,{on:i,so:i,moi:i}),say:'Mỗi hàng có 5 bạn. Con chạm để đếm nhé!',cham:7,dem:i=>String(i)},{h:C.ban(7),hoi:Q3('Hàng trên có 5 bạn, hàng dưới có 2 bạn. Có mấy bạn tất cả?',[6,7,8],7)}],
  cong:()=>[{h:C.ban(5,{nhom:[3,2]}),say:'Có 3 bạn đang chơi. Có 2 bạn chạy tới.'},{h:i=>C.ban(5,{nhom:[3+i,2-i],moi:i?3+i:0}),say:'Con chạm để gộp từng bạn vào nhóm nhé!',cham:2,dem:i=>String(3+i)},{h:C.ban(5),hoi:Q3('Gộp lại là phép cộng. 3 cộng 2 bằng mấy?',[4,5,6],5)}],
  tru:()=>[{h:C.ban(5),say:'Có 5 bạn đang chơi.'},{h:i=>C.ban(5,{x:i}),say:'2 bạn về nhà. Con chạm để tiễn từng bạn nhé!',cham:2,dem:i=>i<2?'Một bạn về.':'Hai bạn về.'},{h:C.ban(5,{x:2}),hoi:Q3('Bớt đi là phép trừ. 5 trừ 2 còn mấy?',[2,3,4],3)}],
  e7:()=>[{h:i=>C.cap(5,3,{noi:i}),say:'Hàng cam và hàng xanh. Con chạm để nối từng cặp nhé!',cham:3,dem:i=>String(i)},{h:C.cap(5,3),say:'Hàng cam còn thừa ra. Vậy 5 lớn hơn 3.'},{h:C.cap(4,6),hoi:Q3('Còn 4 và 6 thì số nào lớn hơn?',[4,6],6)}],
  v6:()=>[{h:C.hai(42,37,''),say:'42 có 4 bó chục. 37 có 3 bó chục.'},{h:C.hai(42,37,''),say:'Mình so số chục trước. 4 chục nhiều hơn 3 chục, nên 42 lớn hơn 37.'},{h:C.hai(25,52,''),hoi:Q3('Số nào lớn hơn?',[25,52],52)}],
  e8:()=>[{h:C.tia(0,10,{to:6}),say:'Các số xếp hàng trên tia số. Mình đang ở số 6.'},{h:i=>C.tia(0,10,{to:6+i,nhay:i?[[6,7]]:[],moi:1}),say:'Con chạm để bước sang phải một bước.',cham:1,dem:()=>'Đến số 7. Số liền sau của 6 là 7.'},{h:C.tia(0,10,{to:6,ghi:[0,1,2,3,4,6,7,8,9,10],an:[5]}),hoi:Q3('Lùi sang trái một bước thì gặp số mấy?',[5,7,4],5)}],
  e9:()=>[{h:C.khung(4,0,{dich:7}),say:'Mình có 4, cần có 7.'},{h:i=>C.khung(4,i,{dich:7,moi:i}),say:'Con chạm để thêm từng chấm cho đủ 7 nhé!',cham:3,dem:i=>String(4+i)},{h:C.khung(4,3),hoi:Q3('Con đã thêm mấy chấm xanh?',[2,3,4],3)}],
  thieu:()=>[{h:C.thanh(8,12,{an:'b'}),say:'Cả thanh là 20. Một phần là 8. Phần kia chưa biết.'},{h:C.thanh(8,12,{an:'b'}),say:'Lấy cả thanh bớt đi phần đã biết thì ra phần kia.'},{h:C.thanh(8,12,{an:'b'}),hoi:Q3('Con lấy 20 trừ 8. Được bao nhiêu?',[28,12,11],12)}],
  luc0:()=>[{h:C.thanh(8,5,{an:'t',la:'còn lại',lb:'bớt đi',lt:'lúc đầu'}),say:'Lúc đầu có mấy thì chưa biết. Bớt đi 5 thì còn 8.'},{h:C.thanh(8,5,{an:'t',la:'còn lại',lb:'bớt đi',lt:'lúc đầu'}),say:'Gộp phần bớt đi với phần còn lại thì ra lúc đầu.'},{h:C.thanh(8,5,{an:'t',la:'còn lại',lb:'bớt đi',lt:'lúc đầu'}),hoi:Q3('8 cộng 5 bằng mấy?',[3,13,12],13)}],
  e10:()=>[{h:C.khung(12),say:'12 là một khung 10 đầy, và 2 chấm nữa.'},{h:i=>C.khung(12,i,{moi:i}),say:'Con chạm để thêm 5 chấm nhé!',cham:5,dem:i=>String(12+i)},{h:C.khung(12,5),hoi:Q3('Khung 10 để yên, 2 cộng 5 là 7. Vậy 12 cộng 5 bằng mấy?',[17,7,16],17)}],
  e11:()=>[{h:C.khung(16),say:'16 là một khung 10 đầy, và 6 chấm nữa.'},{h:i=>C.khung(16,0,{x:i}),say:'Con chạm để bớt 4 chấm nhé!',cham:4,dem:i=>String(i)},{h:C.khung(16,0,{x:4}),hoi:Q3('Khung 10 còn nguyên, 6 trừ 4 còn 2. Vậy 16 trừ 4 bằng mấy?',[2,12,13],12)}],
  e12:()=>[{h:C.khung(8,0,{le:5}),say:'Có 8 chấm cam, thêm 5 chấm xanh. Khung 10 còn trống 2 chỗ.'},{h:i=>C.khung(8,i,{le:5-i,leMax:5,moi:i}),say:'Con chạm để lấp cho đầy khung 10 nhé!',cham:2,dem:i=>i<2?'9':'10. Đủ 10 rồi!'},{h:C.khung(8,2,{le:3,leMax:5}),hoi:Q3('Đầy khung là 10, còn 3 chấm ở ngoài. 10 và 3 là mấy?',[12,13,15],13)},{h:C.khung(8,5),say:'Vậy 8 cộng 5 bằng 13. Làm cho đủ 10 trước thì dễ hơn nhiều!'}],
  e13:()=>[{h:C.khung(13),say:'Có 13 chấm: khung 10 đầy và 3 chấm lẻ. Mình cần bớt 5.'},{h:i=>C.khung(13,0,{x:i}),say:'Con chạm để bớt 3 chấm lẻ trước nhé!',cham:3,dem:i=>i<3?String(i):'3. Còn đúng 10!'},{h:i=>C.khung(13,0,{x:3+i}),say:'Phải bớt 5, mới bớt 3. Con bớt 2 chấm nữa.',cham:2,dem:i=>String(3+i)},{h:C.khung(13,0,{x:5}),hoi:Q3('10 bớt 2 còn mấy?',[8,7,12],8)}],
  e14:()=>[{h:C.bo(3,0),say:'Mỗi bó là 1 chục que. 3 bó là 30.'},{h:i=>C.bo(3+i,0,{moiB:i}),say:'Con chạm để thêm 2 bó nữa nhé!',cham:2,dem:i=>`${3+i} chục.`},{h:C.bo(5,0),hoi:Q3('3 chục cộng 2 chục là 5 chục. Vậy 30 cộng 20 bằng mấy?',[5,50,32],50)}],
  dayso:()=>[{h:i=>C.tia(0,20,{b:5,ghi:range(i+1).map(j=>j*5),nhay:range(i).map(j=>[j*5,j*5+5,'+5']),moi:1,to:i*5}),say:'Bạn ếch nhảy mỗi lần 5 bước. Con chạm cho ếch nhảy nhé!',cham:3,dem:i=>String(i*5)},{h:C.tia(0,20,{b:5,ghi:[0,5,10,15],nhay:[[0,5,'+5'],[5,10,'+5'],[10,15,'+5'],[15,20,'?']],an:[20]}),hoi:Q3('Nhảy lần nữa thì đến số mấy?',[16,20,25],20)}],
  xp3:()=>[{h:C.day([1,2,4,7,null],{b:['+1','+2','+3','?']}),say:'Mỗi lần lại thêm nhiều hơn một chút: thêm 1, thêm 2, thêm 3.'},{h:C.day([1,2,4,7,null],{b:['+1','+2','+3','+4']}),hoi:Q3('Lần này thêm 4. 7 cộng 4 bằng mấy?',[10,11,14],11)}],
  xp1:()=>[{h:i=>`<div class="bh-lp">${[2,5,2,5,2,5].map((v,j)=>`<b class="${Math.floor(j/2)<i?'on'+(Math.floor(j/2)%2):''} ${j%2?'':'dau'}">${v}</b>`).join('')}<b class="q">?</b></div>`,say:'Con chạm để tìm nhóm số lặp lại nhé!',cham:3,dem:()=>'2, 5.'},{h:'<div class="bh-lp"><b class="on0 dau">2</b><b class="on0">5</b><b class="on1 dau">2</b><b class="on1">5</b><b class="on0 dau">2</b><b class="on0">5</b><b class="q">?</b></div>',hoi:Q3('Hết một nhóm rồi. Số tiếp theo là số mấy?',[2,5,7],2)}],
  van:()=>[{h:i=>C.ban(5,{nhom:[3+i,2-i],moi:i?3+i:0}),say:'Trong vườn có 3 bạn. Thêm 2 bạn nữa vào chơi. Con chạm để đón các bạn.',cham:2,dem:i=>String(3+i)},{h:C.ban(5),hoi:Q3('Có thêm thì nhiều lên. Con chọn phép tính nào?',['3 + 2','3 − 2'],'3 + 2')},{h:C.ban(5,{x:1}),hoi:Q3('Bây giờ 1 bạn về nhà. Con chọn phép tính nào?',['5 + 1','5 − 1'],'5 − 1')}],
  van2:()=>[{h:C.chu('Có 5 viên bi, thêm 3 viên, cho bạn 2 viên'),say:'Bé có 5 viên bi. Anh cho thêm 3 viên. Rồi bé cho bạn 2 viên.'},{h:C.dong([[5,'+',3,8],[8,M,2,6]],0),hoi:Q3('Chuyện xảy ra trước là được cho thêm. 5 cộng 3 bằng mấy?',[7,8,2],8)},{h:C.dong([[5,'+',3,8],[8,M,2,6]],1),hoi:Q3('Rồi cho bạn 2 viên. 8 trừ 2 còn mấy?',[6,10,5],6)}],
  cong2:()=>[{h:C.hai(23,14),say:'23 có 2 bó chục và 3 que. 14 có 1 bó chục và 4 que.'},{h:i=>C.bo(2,3+i,{moi:i?1:0}),say:'Con chạm để gộp 4 que rời trước nhé!',cham:4,dem:i=>String(3+i)},{h:i=>C.bo(2+i,7,{moiB:i}),say:'Giờ con gộp bó chục nhé!',cham:1,dem:()=>'3 bó chục.'},{h:C.bo(3,7),hoi:Q3('3 bó chục và 7 que là bao nhiêu?',[37,73,10],37)}],
  buoc:()=>[{h:C.bo(2,7),say:'Có 27 que: 2 bó chục và 7 que rời. Mình thêm 5 que nữa.'},{h:i=>C.bo(2,7+i,{moi:i?1:0}),say:'Con chạm để thêm từng que nhé!',cham:5,dem:i=>i===3?'10 que rồi!':i<3?String(7+i):`${7+i} que.`},{h:i=>i?C.bo(3,2,{moiB:1}):C.bo(2,12),say:'Đủ 10 que rồi. Con chạm để buộc thành một bó!',cham:1,dem:()=>'Được 3 bó chục và 2 que rời.'},{h:C.bo(3,2),hoi:Q3('27 cộng 5 bằng mấy?',[22,32,212],32)}],
  s2:()=>[{h:C.bo(3,5),say:'Có 35 que. Mình cần bớt 12, là 1 chục và 2 que.'},{h:i=>C.bo(3,5,{xL:i}),say:'Con chạm để bớt 2 que rời trước nhé!',cham:2,dem:i=>String(i)},{h:i=>C.bo(3,5,{xL:2,xB:i}),say:'Giờ con bớt 1 bó chục.',cham:1,dem:()=>'Bớt 1 bó chục.'},{h:C.bo(3,5,{xL:2,xB:1}),hoi:Q3('Còn 2 bó chục và 3 que. Là bao nhiêu?',[23,32,25],23)}],
  thao:()=>[{h:C.bo(3,2),say:'Có 32 que. Cần bớt 5 que, mà chỉ có 2 que rời. Không đủ rồi!'},{h:i=>i?C.bo(2,12,{moi:10}):C.bo(3,2),say:'Con chạm để tháo một bó chục nhé!',cham:1,dem:()=>'Một bó thành 10 que rời. Bây giờ có 12 que rời.'},{h:i=>C.bo(2,12,{xL:i}),say:'Giờ con bớt 5 que nhé!',cham:5,dem:i=>String(i)},{h:C.bo(2,7),hoi:Q3('Còn 2 bó chục và 7 que. 32 trừ 5 bằng mấy?',[27,33,37],27)}],
  tram:()=>[{h:C.tram(2,3,4),say:'234 là 2 trăm, 3 chục và 4 đơn vị.'},{h:C.cot(234,'+',125,1,{hi:0}),say:'Mình đặt tính thẳng cột, tính hàng đơn vị trước. 4 cộng 5 bằng 9.'},{h:C.cot(234,'+',125,1,{hi:1}),hoi:Q3('Đến hàng chục. 3 cộng 2 bằng mấy?',[5,6,1],5)},{h:C.cot(234,'+',125,9,{hi:2}),say:'Hàng trăm: 2 cộng 1 bằng 3. Được 359.'}],
  nho:()=>[{h:C.cot(246,'+',127,0,{hi:0}),hoi:Q3('Hàng đơn vị: 6 cộng 7 bằng mấy?',[12,13,14],13)},{h:C.cot(246,'+',127,1,{hi:0}),say:'13 là 1 chục và 3. Mình viết 3, nhớ 1 chục sang hàng chục.'},{h:C.cot(246,'+',127,1,{hi:1}),hoi:Q3('Hàng chục: 4 cộng 2, thêm 1 nhớ, bằng mấy?',[6,7,8],7)},{h:C.cot(246,'+',127,9),say:'Hàng trăm: 2 cộng 1 bằng 3. Được 373.'}],
  muon:()=>[{h:C.tram(3,0,4),say:'Có 304. Mình cần bớt 8 đơn vị, mà chỉ có 4. Hàng chục lại là 0.'},{h:i=>i<1?C.tram(3,0,4):i<2?C.tram(2,10,4):C.tram(2,9,14),say:'Con chạm để đổi 1 trăm, rồi đổi 1 chục nhé!',cham:2,dem:i=>i<2?'Đổi 1 trăm thành 10 chục.':'Đổi 1 chục thành 10 đơn vị. Có 14 đơn vị rồi!'},{h:C.tram(2,9,14,{xD:8}),hoi:Q3('14 bớt 8 còn mấy đơn vị?',[6,4,8],6)},{h:C.tram(2,9,6),say:'Còn 2 trăm, 9 chục và 6 đơn vị. 304 trừ 8 bằng 296.'}],
  nhan:()=>[{h:C.nhom(4,2),say:'Có 4 đĩa, mỗi đĩa có 2 cái kẹo.'},{h:i=>C.nhom(4,2,i,{so:i||1}).replace(i?'':/<text[^>]*>2<\/text>/,''),say:'Con chạm vào từng đĩa để đếm thêm 2 nhé!',cham:4,dem:i=>String(2*i)},{h:C.nhom(4,2,4),hoi:Q3('2 được lấy 4 lần, viết là 2 nhân 4. Bằng mấy?',[6,8,10],8)}],
  chia:()=>[{h:C.nhom(2,0,0,{pile:6,trong:1}),say:'Có 6 cái kẹo, chia đều cho 2 bạn.'},{h:i=>C.nhom(2,0,0,{pile:6-i,pileMax:6,trong:1,day:[Math.ceil(i/2),Math.floor(i/2)]}),say:'Con chạm để chia lần lượt, mỗi lần một cái nhé!',cham:6,dem:i=>i<6?String(i):'Hết kẹo rồi!'},{h:C.nhom(2,3),hoi:Q3('6 chia 2 là mỗi bạn được mấy cái?',[2,3,4],3)}],
  thua:()=>[{h:C.nhom(1,2,1,{pile:8}),say:'Có 8 cái kẹo. Mỗi túi bỏ 2 cái. Mình tìm xem được mấy túi.'},{h:i=>C.nhom(4,2,i,{so:Math.max(1,i)}).replace(i?'':/<text[^>]*>2<\/text>/,''),say:'Con chạm để bỏ từng túi, đếm thêm 2 cho đến 8.',cham:4,dem:i=>String(2*i)},{h:C.nhom(4,2,4),hoi:Q3('2 nhân mấy thì bằng 8?',[4,6,3],4)}],
  tach:()=>[{h:C.o(4,10,3,0),say:'Muốn tính 4 nhân 13, mình tách 13 thành 10 và 3.'},{h:C.o(4,10,3,0),hoi:Q3('4 nhân 10 bằng mấy?',[14,40,44],40)},{h:C.o(4,10,3,1),hoi:Q3('4 nhân 3 bằng mấy?',[12,7,16],12)},{h:C.o(4,10,3,2),say:'Gộp lại: 40 cộng 12 bằng 52.'}],
  tachc:()=>[{h:C.thanh(30,12,{t:42}),say:'Muốn tính 42 chia 3, mình tách 42 thành 30 và 12.'},{h:C.dong([[30,':',3,10],[12,':',3,4]],0),hoi:Q3('30 chia 3 bằng mấy?',[10,13,3],10)},{h:C.dong([[30,':',3,10],[12,':',3,4]],1),hoi:Q3('12 chia 3 bằng mấy?',[3,4,5],4)},{h:C.dong([[30,':',3,10],[12,':',3,4]],2),say:'Gộp lại: 10 cộng 4 bằng 14.'}],
  thutu:()=>[{h:C.chu('<mark>5 + 3</mark> − 2'),say:'Có hai phép tính. Mình làm từ trái sang phải.'},{h:C.chu('<mark>5 + 3</mark> − 2'),hoi:Q3('5 cộng 3 bằng mấy?',[7,8,6],8)},{h:C.chu('<mark>8</mark> − 2'),hoi:Q3('Rồi 8 trừ 2 bằng mấy?',[6,5,10],6)}],
  ch4:()=>[{h:C.chu('6 + <mark>2 × 3</mark>'),say:'Có phép nhân và phép cộng. Mình làm phép nhân trước, vì 2 nhân 3 là 2 nhóm phải gộp xong.'.replace(', vì 2 nhân 3 là 2 nhóm phải gộp xong','')},{h:C.chu('6 + <mark>2 × 3</mark>'),hoi:Q3('2 nhân 3 bằng mấy?',[5,6,8],6)},{h:C.chu('6 + <mark>6</mark>'),hoi:Q3('Rồi 6 cộng 6 bằng mấy?',[12,24,11],12)}],
  nguoc:()=>[{h:C.day(['?','?',7],{b:['+4',M+'2']}),say:'Một số thêm 4, rồi bớt 2, thì còn 7. Mình đi ngược lại.'},{h:C.day(['?','?',7],{b:['+4',M+'2']}),hoi:Q3('Trước khi bớt 2 thì có mấy?',[5,9,7],9)},{h:C.day(['?',9,7],{b:['+4',M+'2']}),hoi:Q3('Trước khi thêm 4 thì có mấy?',[5,13,4],5)}],
  sosanh:()=>[{h:'<div class="bh-ss"><p><mark>5</mark> + 3</p><p><mark>5</mark> + 4</p></div>',say:'Hai bên cùng bắt đầu từ 5. Không cần tính, chỉ nhìn số thêm vào.'},{h:'<div class="bh-ss"><p><mark>5</mark> + 3</p><p><mark>5</mark> + 4</p></div>',hoi:Q3('Bên nào thêm nhiều hơn?',['5 + 3','5 + 4'],'5 + 4')},{h:'<div class="bh-ss"><p><mark>9</mark> − 2</p><p><mark>9</mark> − 4</p></div>',hoi:Q3('Cùng là 9, bên nào bớt ít hơn thì còn nhiều hơn?',['9 − 2','9 − 4'],'9 − 2')}],
  xc1:()=>[{h:C.gio(12,0),say:'Kim ngắn màu cam chỉ giờ. Kim dài chỉ số 12 là giờ đúng.'},{h:i=>C.gio(i||12,0),say:'Con chạm để quay kim nhé!',cham:3,dem:i=>`${i} giờ.`},{h:C.gio(7,0),hoi:Q3('Đồng hồ này chỉ mấy giờ?',['12 giờ','7 giờ','6 giờ'],'7 giờ')}],
  xc2:()=>[{h:C.gio(3,0),say:'Bây giờ là 3 giờ đúng.'},{h:i=>C.gio(3,i?30:0),say:'Con chạm để kim dài đi nửa vòng nhé!',cham:1,dem:()=>'Kim dài chỉ số 6 là 30 phút. Bây giờ là 3 giờ 30 phút.'},{h:C.gio(8,30),hoi:Q3('Kim ngắn đã đi qua số 8. Đồng hồ chỉ mấy giờ?',['8 giờ 30 phút','9 giờ 30 phút','6 giờ'],'8 giờ 30 phút')}],
  xc3:()=>[{h:i=>C.gio(2,i*5),say:'Kim dài đi qua mỗi số là 5 phút. Con chạm để đếm nhé!',cham:4,dem:i=>`${i*5} phút.`},{h:C.gio(2,25),hoi:Q3('Kim dài chỉ số 5. Là mấy phút?',[5,25,20],25)}],
  hinh:()=>[{h:C.hinh(['tron','vuong','tam'],3),say:'Đây là hình tròn, hình vuông và hình tam giác.'},{h:C.hinh(['tam'],1),say:'Hình tam giác có 3 cạnh. Hình vuông có 4 cạnh bằng nhau.'},{h:'',hoi:{say:'Hình nào là hình vuông?',chon:['tron','vuong','tam'],ans:'vuong',ve:v=>C.hinh([v],1)}}],
  hinh4:()=>[{h:C.hinh(['vuong','chu'],2),say:'Hình vuông có 4 cạnh bằng nhau. Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn.'},{h:'',hoi:{say:'Hình nào là hình chữ nhật?',chon:['chu','vuong','tam'],ans:'chu',ve:v=>C.hinh([v],1)}}],
  canh:()=>[{h:i=>svg(150,120,`<rect x="35" y="20" width="80" height="80" fill="#ffe9b0"/>${[[35,20,115,20],[115,20,115,100],[115,100,35,100],[35,100,35,20]].map((p,j)=>`<path d="M${p[0]} ${p[1]}L${p[2]} ${p[3]}" stroke="${j<i?'#ff7a1a':CL}" stroke-width="${j<i?9:4}" stroke-linecap="round"/>`).join('')}`),say:'Con chạm để đếm cạnh của hình vuông nhé!',cham:4,dem:i=>String(i)},{h:C.hinh(['tam'],1),hoi:Q3('Còn hình tam giác có mấy cạnh?',[3,4,5],3)}],
  tien:()=>[{h:i=>i?C.tien([5,2,1],i):C.chu('Mua bánh'),say:'Con chạm để lấy từng tờ tiền ra đếm nhé!',cham:3,dem:i=>`${[5,7,8][i-1]} nghìn.`},{h:C.tien([5,2,2]),hoi:Q3('Có tất cả bao nhiêu nghìn?',[9,8,10],9)}],
  xm3:()=>[{h:C.tien([10,5]),say:'Có 15 nghìn. Mua bánh hết 6 nghìn.'},{h:C.thanh(9,6,{t:15,an:'a',lt:'có',lb:'đã mua',la:'còn lại'}),hoi:Q3('15 trừ 6 còn mấy nghìn?',[9,21,8],9)}]
};

/* ---------- the kinds the app already had: grade, topic, what comes before, picture family, lesson (kinds that share one lesson teach it once) ---------- */
const OLD=`e1 1 so - dem e1|e2 1 so e1 dem e2|e3 1 cong e1 cong cong|e4 1 cong e3 cong cong|e5 1 tru e3 tru tru|e6 1 tru e5 tru tru|e7 1 so-sanh e2 so e7|e8 1 so e2 lien e8|e9 1 cong e4 thieu e9|e10 1 cong e4 lop20 e10|e11 1 tru e6 lop20 e11|e12 2 cong e10,e9 qua10c e12|e13 2 tru e11,e12 qua10t e13|e14 1 cong e4,e6 chuc e14|e15 1 so e14 dayso dayso|e16 1 loi-van e4,e6 van van
v3 1 cong e10,e14 cong2 cong2|v4 2 cong e12,v3 cong2 buoc|v5 2 cong e9,e11 thieu thieu|v6 1 so-sanh e7,e14 so v6|v7 2 nhan e15 nhan nhan|v8 3 nhan v7 nhan nhan|v9 2 nhan v7 chia chia|v10 2 loi-van e16,v4 van van|v11 2 cong e12,e13 thutu thutu|v12 2 so e15 dayso dayso|v13 2 loi-van v7,e16 van nhan
s1 2 tru e13,s2 tru2 thao|s2 1 tru e11,e14 tru2 s2|s3 2 tru s1 tru2 thao|a1 2 cong v4 cong2 buoc|z1 2 tru e13,e14 tru2 thao|z2 2 tru z1 tru2 thao|h1 3 tru z1 tru2 thao|h2 3 tru z2 tru2 thao|c1 3 tru z2,n4 cot3 muon|c2 3 tru n4 cot3 muon|c3 3 tru c1 cot3 muon
ch1 3 cong a1,s3 thutu thutu|ch2 3 cong ch1 thutu thutu|ch3 3 cong ch2 thutu thutu|ch4 3 nhan m2,ch1 thutu ch4|fa 3 cong v5 thieu thieu|fb 3 cong v5 thieu thieu|fc 3 tru v5 thieu luc0|fd 3 tru v5 thieu thieu|fe 3 cong fb,s3 thieu thieu|fm 3 nhan m2,d2 thua thua|fdv 3 nhan d2 thua thua|fq 3 nhan m2 thua thua|f2 3 cong fa,fc nguoc nguoc
cp1 3 so-sanh v6 sosanh sosanh|cp2 3 so-sanh cp1 sosanh sosanh|cp3 3 so-sanh cp2 sosanh sosanh|cp4 3 so-sanh cp1 sosanh sosanh|cp5 3 so-sanh cp4 sosanh sosanh|cp6 3 so-sanh cp3 sosanh sosanh|cp7 3 so-sanh v7 sosanh sosanh
wb1 2 loi-van v10,a1 van van|wb2 2 loi-van v10,s3 van van|wk1 3 loi-van wb1,wb2 van van2|wk2 3 loi-van wk1 van van2|wk3 3 loi-van wk1 van van2|wr1 3 loi-van v13,wk1 van van2|wr2 3 loi-van v9,wk1 van van2|wr3 3 loi-van v13,wk1 van van2|wr4 3 loi-van wk1 van van2
n1 2 cong a1 cot3 tram|n2 2 tru s3 cot3 tram|n3 2 cong n1 cot3 nho|n4 2 tru n2 cot3 muon|n5 3 tru n4 cot3 muon|n6 3 tru n5 cot3 muon|n7 3 cong n3 cot3 nho
m1 2 nhan v7 nhan nhan|d1 2 nhan v9 chia chia|m2 3 nhan v8 nhan nhan|d2 3 nhan m2,d1 chia chia|m3 3 nhan m2 thua thua|m4 3 nhan m2 tach tach|m5 3 nhan m4 tach tach|d3 3 nhan d2 tach tachc
xc1 1 gio e2 gio xc1|xc2 2 gio xc1 gio xc2|xc3 2 gio xc2,e15 gio xc3|xs1 1 hinh e2 hinh hinh|xs2 2 hinh xs1 hinh hinh4|xs3 3 hinh xs2 canh canh|xm1 1 tien e4 tien tien|xm2 2 tien xm1,e14 tien tien|xm3 3 tien xm2,s3 tien xm3|xp1 1 quy-luat e2 lap xp1|xp2 2 quy-luat e15 dayso dayso|xp3 3 quy-luat v12 dayso xp3`;
OLD.split(/[|\n]/).forEach(l=>{const[k,lop,cd,nen,fam,ho]=l.split(' ');D[k]={cu:1,lop:+lop,cd,nen:nen==='-'?[]:nen.split(','),fam,ho,tao:()=>H.G[k](),day:T[ho],n:k}});
const add=(k,d)=>{D[k]=Object.assign({ho:k,nen:[],lop:1,cd:'so',n:k},d);if(H.G)join(k)};
function join(k){const d=D[k];if(d.cu){if(H.KL&&H.KL[k])d.n=H.KL[k];return}H.G[k]=()=>Object.assign({k},d.tao());if(H.KL)H.KL[k]=d.n}
function init(h){H=Object.assign(H,h);Object.keys(D).forEach(join)}

/* ---------- three steps of help, the solution, the answer in words ---------- */
const safe=(f,q)=>{try{return f(q)}catch(e){return null}};
const parts=q=>{const d=D[q.k]||{};if(d.fam){const r=safe(F[d.fam],q);if(r)return r}
  const w=q.hint||[],g=d.giai?safe(x=>d.giai(x),q):null;return{xem:d.xem&&safe(x=>d.xem(x),q)||st(C.chu(w[0]||''),w[0]||'Con đọc lại đề thật chậm nhé!'),dau:d.dau&&safe(x=>d.dau(x),q)||null,giai:g&&g.length?g:w.map(t=>st(C.chu(t),t))}};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const dung=(q,v)=>{const d=D[q.k];return d&&d.dung?!!d.dung(q,v):same(v,q.ans)};
const txt=o=>o==null?'':typeof o==='object'?o.t||'':String(o);
const dap=q=>{const d=D[q.k];if(d&&d.dap)return d.dap(q);if(q.choice)return q.ans===1?'Bằng nhau':String(q.choice[q.ans?1:0]);if(q.chon)return txt(q.chon[q.ans]);if(q.xep)return q.ans.map(i=>txt(q.xep[i])).join(', ');return q.ans+(q.unit?' '+q.unit:'')};
/* the same kind with another answer: best with other words too, any other answer next, any draw last */
const mau=q=>{const d=D[q.k],a=dap(q),na=ints(a);let m=null,b=null;for(let i=0;i<60;i++){const x=H.G&&H.G[q.k]?H.G[q.k]():Object.assign({k:q.k},d.tao());m=m||x;if(dap(x)===a)continue;b=b||x;if(tit(x)!==tit(q)&&!ints(dap(x)).some(v=>na.includes(v)))return x}return b||m};
const tit=q=>q.story||q.hoi||(q.choice?`${q.choice[0]} hay ${q.choice[1]}?`:q.fig||q.pic&&!q.expr?q.say||q.t||q.expr:q.expr);
/* what a wrong answer says; never the answer itself */
function loi(q,v){const d=D[q.k];if(d&&d.loi){const t=safe(x=>d.loi(x,v),q);if(t)return t}
  if(q.choice||q.chon||q.xep||typeof v!=='number'||typeof q.ans!=='number')return'';const m=/^(\d+) ([+−×:]) (\d+) = \?$/.exec(q.expr||'');
  if(m){const a=+m[1],b=+m[3],o=m[2];if(o===M&&v===a+b)return'Đây là phép trừ. Mình bớt đi nhé!';if(o==='+'&&v===Math.abs(a-b)&&v!==q.ans)return'Đây là phép cộng. Mình gộp lại nhé!';if(o==='×'&&v===a+b)return'Đây là phép nhân. Mình lấy nhiều lần nhé!';
    if(o==='+'&&a%10+b%10>=10&&v===q.ans-10)return'Con nhớ thêm 1 chục vừa gộp nhé!';if(o===M&&a%10<b%10&&v===q.ans+10&&q.ans>1)return'Con đã tháo 1 chục rồi, nhớ bớt 1 bó nhé!';if(o===M&&a%10<b%10&&a>20&&v%10===b%10-a%10)return'Hàng đơn vị không đủ trừ. Con tháo 1 chục nhé!'}
  if(Math.abs(v-q.ans)===1&&q.ans<=100)return'Gần đúng rồi! Con đếm lại thật chậm nhé!';return''}

/* ================= the record of every skill ================= */
let ansAt=0;
function ghi(k,kq,o={}){const t=day(),c=kq===1||kq===true||kq==='1'?'1':kq==='g'?'g':'0',sk=store.get('ddp-sk',{}),s=sk[k]||(sk[k]={b:0});
  if(c==='1'){if(s.l!==t)s.b=Math.min(5,(s.b||0)+1)}else s.b=c==='g'?Math.max(0,(s.b||0)-1):0;
  s.l=t;s.d=day(c==='1'?[0,1,2,4,8,16][s.b]:1);s.h=((s.h||'')+c).slice(-12);if(o.q&&o.v!==undefined){s.e=(s.e||[]).concat([[String(tit(o.q)).slice(0,60),o.v,dap(o.q),t]]).slice(-4)}
  store.set('ddp-sk',sk);const a=store.get('dd2-stats',{}),x=a[k]||(a[k]={t:0,w:0});x.t++;if(c!=='1')x.w++;store.set('dd2-stats',a);
  if(o.log!==0){const L=store.get('ddp-log',{}),d=L[t]||(L[t]={q:0,ok:0,s:0,k:{}}),now=Date.now();d.q++;if(c==='1')d.ok++;d.s+=ansAt&&now-ansAt<9e4?Math.round((now-ansAt)/1000):12;ansAt=now;const e=d.k[k]||(d.k[k]=[0,0]);e[0]++;if(c!=='1')e[1]++;const old=day(-42);Object.keys(L).forEach(x=>{if(x<old)delete L[x]});store.set('ddp-log',L)}
  (ON.ghi||[]).forEach(f=>{try{f(k,kq,o)}catch(e){}})}
let ca=null;const snap=()=>ca||{sk:store.get('ddp-sk',{}),st:store.get('dd2-stats',{})};
/* many questions in a row about the record read storage once */
const nhanh=f=>{ca=ca||{sk:store.get('ddp-sk',{}),st:store.get('dd2-stats',{})};try{return f()}finally{ca=null}};
function muc(k){const{sk,st}=snap(),s=sk[k],a=st[k],h=s&&s.h||'',n=a?a.t:h.length,o={tt:'moi',tile:n?Math.round((a?1-a.w/a.t:0)*100)/100:null,lan:n,b:s&&s.b||0,l:s&&s.l||'',d:s&&s.d||'',day:!!(s&&s.t),p:!!(s&&s.p),loi:s&&s.e||[]};
  if(!n)return o.p&&(o.tt='dang'),o;const L=h.slice(-6),g=[...L].filter(c=>c==='1').length;
  if(h.length>=4){if(/1{8}$/.test(h)||o.b>=2&&[...h.slice(-5)].filter(c=>c==='1').length>=4)o.tt='vung';else if(g<=L.length/2&&!/111$/.test(h))o.tt='yeu';else o.tt='dang'}
  else o.tt=o.b>=2?'vung':a&&a.t>=5&&a.w/a.t>=.3&&o.b<1?'yeu':'dang';return o}
const yeu=n=>nhanh(()=>ds().map(k=>[k,muc(k)]).filter(x=>x[1].tt==='yeu').sort((a,b)=>a[1].tile-b[1].tile).slice(0,n||3).map(x=>x[0]));
const ds=()=>Object.keys(D);
function daDay(k){const sk=store.get('ddp-sk',{}),s=sk[k]||(sk[k]={b:0});s.t=day();store.set('ddp-sk',sk)}
/* does this kind need its lesson first? never met, or in trouble and never taught; kinds with one lesson learn it once */
function canDay(k){const d=D[k];if(!d||typeof d.day!=='function')return false;return nhanh(()=>{const m=muc(k);if(m.day||m.p&&m.tt!=='yeu')return false;if(m.tt==='yeu')return true;if(m.tt!=='moi')return false;return!ds().some(x=>x!==k&&D[x].ho===d.ho&&(m2=>m2.day||m2.tt==='vung')(muc(x)))})}

/* ================= the way: which skill waits at the next station =================
   A station is a place on the map with its stars, egg and gift. What it teaches is chosen when the child gets there:
   the first lesson in the list that is not solid yet, one step back when it is too hard, straight on when it is known. */
let LO=[];
function lo(text){LO=text.trim().split('\n').map(l=>l.split('|').map(s=>s.trim())).filter(a=>a.length===3).map(([l,k,t])=>({lop:+l,k:k.split(/\s+/),t}))}
const sig=k=>[...k].sort().join(' '),LOP={de:1,vua:2,kho:3};
/* o: {lv, nodes:[{z,boss}], stars, cu:[{t,k}] what stations taught before, lt: the saved way of this level, ten: names of the lands} */
function duong(o){return nhanh(()=>{const G=H.G,U=LO.filter(u=>u.k.every(k=>G[k])),lt=o.lt||{},s0=lt.s!=null?lt.s:0,base=U.findIndex(u=>u.lop>=LOP[o.lv]),from=Math.max(base<0?0:base,s0),st=o.stars||{},xg=new Set(),met=new Set(),out=[],dn=i=>st[i]>=1;
  const at=i=>dn(i)?lt[i]&&lt[i].k&&lt[i].k.every(k=>G[k])?lt[i]:o.cu[i]:null;
  o.nodes.forEach((n,i)=>{const a=at(i);if(!a)return;a.k.forEach(k=>met.add(k));if(!n.boss&&a.x!==2&&!a.lui)xg.add(sig(a.k))});
  const M1={};const mc=k=>M1[k]||(M1[k]=muc(k)),biet=k=>{const m=mc(k);return m.tt==='vung'||m.p&&m.tt!=='yeu'},hen=lt.hen||{},ngam=new Set(),xuong=k=>(D[k]?D[k].nen:[]).forEach(p=>{if(!ngam.has(p)){ngam.add(p);xuong(p)}});
  /* what a passed lesson is built on counts as known */
  xg.forEach(s=>s.split(' ').forEach(xuong));
  const qua=k=>biet(k)||ngam.has(k)&&mc(k).tt!=='yeu',xong=u=>xg.has(sig(u.k))||u.k.every(qua),free=(u,i)=>!xong(u)&&!(hen[sig(u.k)]>i);
  const next=i=>{const no=U.slice(base<0?0:base,from).filter(u=>free(u,i));if(no.length&&i%3===2)return no[0];return U.slice(from).find(u=>free(u,i))||no[0]||U.slice(from).find(u=>!xong(u))||null};
  let cur=true,z0=-1,zk=[];
  o.nodes.forEach((n,i)=>{if(n.z!==z0){z0=n.z;zk=[]}let a=at(i);
    if(!a){const sv=cur&&lt[i]&&lt[i].k&&lt[i].k.every(k=>G[k])?lt[i]:null;
      if(n.boss){let k=[...new Set(zk)].sort((x,y)=>(mc(x).tile==null?.5:mc(x).tile)-(mc(y).tile==null?.5:mc(y).tile)).slice(0,sv&&sv.f?2:4);if(k.length<2)k=[...new Set([...k,...[...met].slice(-3)])];if(!k.length)k=['e4'].filter(k=>G[k]);const nc=k.map(x=>x+'_nc').find(x=>G[x]&&mc(x.slice(0,-3)).tt==='vung');if(nc)k.push(nc);a={k,t:'Thử thách '+o.ten[n.z],f:sv&&sv.f||0}}
      else if(sv&&!sv.f)a=sv;
      else if(sv&&sv.f&&!sv.lui){const h=sv.k.filter(k=>mc(k).tt!=='vung'),p=h.flatMap(k=>D[k]?D[k].nen:[]).filter(k=>G[k]&&!h.includes(k)&&mc(k).tt!=='vung')[0];a=p?{k:[p],t:ten(p),lui:1,f:0}:sv}
      else if(sv)a=sv;
      else{const pr=i?lt[i-1]:null,w=cur&&!(pr&&pr.lui)?[...met].filter(k=>mc(k).tt==='yeu')[0]:null,u=next(i);
        a=w&&(!u||!u.k.includes(w))?{k:[w],t:ten(w),lui:1}:u?{k:u.k,t:u.t}:{k:[...met].slice(-6).sort(()=>Math.random()-.5).slice(0,3),t:'Ôn tập'};if(!a.k.length)a={k:o.cu[i].k,t:o.cu[i].t};if(!a.lui)xg.add(sig(a.k))}
      cur=false}
    if(!n.boss){zk.push(...a.k);a.k.forEach(k=>met.add(k))}out.push({k:a.k,t:a.t,lui:a.lui||0,f:a.f||0})});return out})}
const ten=k=>{const u=LO.find(u=>u.k.length===1&&u.k[0]===k);return u?u.t:D[k]?D[k].n.replace(/ \(.*\)$/,''):k};
const CDN={so:'Số đếm',cong:'Phép cộng',tru:'Phép trừ',nhan:'Nhân và chia','so-sanh':'So sánh','loi-van':'Lời văn',hinh:'Hình khối','do':'Đo lường',gio:'Giờ và ngày',tien:'Tiền','du-lieu':'Biểu đồ','quy-luat':'Quy luật'};
const vung=L=>[...new Set(L.flatMap(a=>a.k).map(k=>D[k]?CDN[D[k].cd]:''))].filter(Boolean).slice(0,2).join(' · ');

/* ---------- the first try: up the ladder in bigger steps while it goes well, then halfway back ---------- */
const THANG=['e2','e4','e6','e9','e11','v6','s2','e12','e13','a1','s3','v7','v9','n3','m2'];
const thu={moi:()=>({lo:-1,hi:THANG.length,r:1,b:1,n:0,sai:[],ks:[]}),ma:s=>THANG[s.r],
  ket(s,ok){const g=s.hi-s.lo;s.n++;s.ks.push(THANG[s.r]);if(ok){if(s.r>s.lo)s.lo=s.r}else{s.sai.push(THANG[s.r]);s.hi=Math.min(s.hi,Math.max(0,s.r));if(s.lo>=s.hi)s.lo=s.hi-1}
    if(s.hi<THANG.length||s.sai.length)s.r=Math.floor((s.lo+s.hi)/2);else{s.b*=2;s.r=Math.min(THANG.length-1,s.lo+s.b)}if(s.r<=s.lo)s.r=Math.max(0,s.lo);s.r=Math.min(s.r,THANG.length-1);return s},
  het:s=>s.n>=6||s.hi-s.lo<=1&&s.n>=4,
  /* where to start, and what counts as known until the daily lesson says otherwise */
  xong(s){const U=LO.filter(u=>u.k.every(k=>H.G[k])),i=s.lo<0?0:U.findIndex(u=>u.k.includes(THANG[s.lo]))+1,at=Math.min(Math.max(0,i),U.length-1),sk=store.get('ddp-sk',{}),SO=['so','cong','tru','nhan','so-sanh'];
    U.slice(0,at).forEach(u=>u.k.forEach(k=>{if(D[k]&&SO.includes(D[k].cd)&&!s.sai.includes(k)&&!k.startsWith('l')){const x=sk[k]||(sk[k]={b:0});x.p=1;if(!x.d||x.d>day(3))x.d=day(2+Math.floor(Math.random()*3))}}));store.set('ddp-sk',sk);
    return{lv:['de','vua','kho'][U[at].lop-1],s:at,t:U[at].t}}};

/* ================= on the screen ================= */
const $=s=>document.querySelector(s);let run=0,V=null;
const say=(t,f)=>{H.say?H.say(t,f):f&&f()},stop=()=>{run++;H.stop&&H.stop()};
const LAI=`<button type="button" class="bh-lai" data-bh="lai" aria-label="Xem lại"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.500-5.300M5 4v4h4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
/* plays pictures one after the other, each with its line */
function phat(el,cap,L,cb){stop();const my=run;let i=0;const go=()=>{if(my!==run||!el.isConnected)return;const s=L[i];el.innerHTML=typeof s.h==='function'?s.h(s.cham||0):s.h;cap.textContent=s.say;say(s.say,()=>{if(my!==run)return;if(++i<L.length)setTimeout(go,/^\d+$/.test(s.say)?120:420);else cb&&cb()})};go()}
const nut=(a,t,c='')=>`<button type="button" class="btn ${c}" data-bh="${a}">${t}</button>`;
/* help beside the question: takes the place of the number keys until the child goes on */
function goi(q,P,box){const P3=parts(q),n=Math.min(3,(P.h||0)+1);P.h=n;P.hs=1;box.querySelectorAll('.bh-goi').forEach(e=>e.remove());const two=n===2&&!P3.dau?3:n;P.h=two;
  const e=document.createElement('div');e.className='bh-goi';const m=two===3?mau(q):null;
  e.innerHTML=`<div class="bh-nac" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=two?'on':''}"></i>`).join('')}${m?'<span>Bài mẫu</span>':''}</div>${m?`<p class="bh-de">${m.story||''}${m.story?'':m.fig?`<span class="bh-hv">${m.fig}</span>`:C.chu(String(tit(m)).replace(/\?/g,'<b class="q">?</b>'))}</p>`:''}<div class="bh-st"></div><p class="bh-cap"></p><div class="bh-row">${nut('lam','Con làm nhé')}${two<3?nut('them','Gợi ý thêm','ghost'):''}</div>`+LAI;
  box.appendChild(e);box.classList.add('bh-on');const L=m?parts(m).giai:[two===1?P3.xem:P3.dau];const ch=()=>phat(e.querySelector('.bh-st'),e.querySelector('.bh-cap'),L);V={q,P,box,ch};ch();if(e.getBoundingClientRect().bottom>innerHeight-4)e.scrollIntoView({block:'end',behavior:H.reduce?'auto':'smooth'})}
function dong(){if(V&&V.box){V.box.querySelectorAll('.bh-goi').forEach(e=>e.remove());V.box.classList.remove('bh-on')}stop();V=null}
/* the whole way, after the last try; the same kind comes back later */
function giai(q,box){const L=parts(q).giai,w=q.hint||L.map(s=>s.say);box.innerHTML=`<div class="hint bh-gi"><div class="bh-st"></div><p class="bh-cap"></p><div class="bh-row"><b class="bh-da">${dap(q)}</b>${LAI}</div><details><summary>Cách giải bằng chữ (cho bố mẹ)</summary><ol>${w.map(t=>`<li>${t}</li>`).join('')}</ol></details></div>`;
  const ch=()=>phat(box.querySelector('.bh-st'),box.querySelector('.bh-cap'),L);V={ch};ch()}
/* the lesson before a new kind. o: {x: close button, spk: speaker picture, xong()} */
function bai(k,host,o){const d=D[k],L=d.day(d.vd?d.vd():null);let i=0,n=0;stop();
  host.innerHTML=`<div class="pv"><div class="ptop"><button class="ib" data-a="quit" aria-label="Thoát">${o.x}</button><div class="pdots eggs bh-d">${L.map(()=>'<i></i>').join('')}</div><button class="spk" data-bh="doc" aria-label="Nghe lại">${o.spk}</button></div><div class="pcard qcard bh-bai"><span class="tag">Bài mới</span><h3>${ten(k)}</h3><div class="bh-o"></div><p class="bh-cap"></p><div class="bh-ch"></div><div class="bh-row" id="bhRow"></div></div><div id="quitBox"></div></div>`;
  const O=host.querySelector('.bh-o'),cap=host.querySelector('.bh-cap'),ch=host.querySelector('.bh-ch'),row=host.querySelector('#bhRow'),dots=host.querySelectorAll('.bh-d i'),S=()=>L[i],pic=()=>{const h=S().h;return typeof h==='function'?h(n):h};
  const draw=()=>{const s=S();O.innerHTML=!pic()?'':s.cham&&n<s.cham?`<button type="button" class="bh-st bh-tap" data-bh="cham" aria-label="Làm tiếp">${pic()}<span class="bh-tay" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M14 20V8a3 3 0 0 1 6 0v10l9 2c3 1 4 3 3 6l-2 8c-1 3-3 4-6 4h-5c-3 0-5-1-7-4l-5-8c-1-3 2-5 4-3z" fill="#fff" stroke="#5a3a22" stroke-width="2.500" stroke-linejoin="round"/></svg></span></button>`:`<div class="bh-st">${pic()}</div>`};
  const tiep=()=>{row.innerHTML=nut('tiep',i<L.length-1?'Tiếp ➜':'Con làm nhé')};
  const show=()=>{const s=S();n=0;dots.forEach((e,j)=>e.className=j<i?'ok':j===i?'now':'');draw();ch.innerHTML='';row.innerHTML='';cap.textContent=s.hoi?s.hoi.say:s.say;say(cap.textContent);
    if(s.hoi){ch.innerHTML=s.hoi.chon.map((v,j)=>`<button type="button" data-bhc="${j}">${s.hoi.ve?s.hoi.ve(v):v}</button>`).join('');ch.classList.toggle('chu',s.hoi.chon.some(v=>String(v).length>3)&&!s.hoi.ve)}else if(!s.cham)tiep()};
  V={k,doc:()=>say(cap.textContent),cham(){const s=S();if(!s.cham||n>=s.cham)return;n++;H.sfx&&H.sfx('pop');draw();const t=s.dem?s.dem(n):String(n);say(t);if(!/^\d+$/.test(t))cap.textContent=t;if(n>=s.cham)tiep()},
    chon(j,b){const s=S().hoi;if(!s||ch.dataset.x)return;if(same(s.chon[j],s.ans)){b.classList.add('right');H.sfx&&H.sfx('ok');say('Đúng rồi!');tiep();ch.querySelectorAll('button').forEach(e=>e.disabled=true)}else{b.classList.remove('bh-no');void b.offsetWidth;b.classList.add('bh-no');H.sfx&&H.sfx('no');say('Chưa đúng. Con nhìn hình rồi thử lại nhé!')}},
    tiep(){if(++i<L.length)show();else{daDay(k);V=null;stop();o.xong()}}};show()}
if(typeof document!=='undefined')document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-bh],[data-bhc]');if(!t)return;e.stopPropagation();if(!V)return;if(t.dataset.bhc!=null){V.chon&&V.chon(+t.dataset.bhc,t);return}const a=t.dataset.bh;
  if(a==='cham')return V.cham&&V.cham();H.sfx&&H.sfx('sel');if(a==='tiep')V.tiep&&V.tiep();else if(a==='doc')V.doc&&V.doc();else if(a==='lai')V.ch&&V.ch();else if(a==='them'){const{q,P,box}=V;goi(q,P,box)}else if(a==='lam')dong()},true);

/* ---------- ways to answer besides the number keys and the two sides: pick one, put in order, a kind's own ---------- */
const cach=q=>q.chon?'chon':q.xep?'xep':q.rieng?'rieng':'';
function than(q){const f=q.fig?`<div class="fig">${q.fig}</div>`:q.pic&&H.picHTML?H.picHTML(q.pic):'',t=q.hoi||q.expr||'',d=f+(q.story?`<p class="story">${q.story}</p>`:'')+(t?`<div class="expr small bh-hoi">${t}</div>`:'');
  if(q.chon)return d+`<div class="choices bh-c${q.chon.length}">${q.chon.map((o,i)=>`<button data-c="${i}" ${typeof o==='object'&&o.t?`aria-label="${o.t}"`:''}>${typeof o==='object'?o.h:o}</button>`).join('')}</div>`;
  if(q.xep)return d+`<div class="choices bh-c${q.xep.length} bh-xep">${q.xep.map((o,i)=>`<button data-bx="${i}">${typeof o==='object'?o.h:o}<em></em></button>`).join('')}</div>`;
  return d+'<div class="bh-rg" id="bhRg"></div>'}
/* after the question is on the screen; tra(v) answers it */
function gan(q,el,tra,xong){if(q.xep){const L=[],B=[...el.querySelectorAll('[data-bx]')];B.forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.bx,at=L.indexOf(i);H.sfx&&H.sfx('tap');if(at>=0)L.splice(at);else L.push(i);B.forEach(x=>{const p=L.indexOf(+x.dataset.bx);x.classList.toggle('on',p>=0);x.querySelector('em').textContent=p<0?'':p+1});if(L.length===B.length){const v=L.slice();setTimeout(()=>{tra(v);if(!xong()){L.length=0;B.forEach(x=>{x.classList.remove('on');x.querySelector('em').textContent=''})}},260)}}))}
  else if(q.rieng){const d=D[q.k],b=el.querySelector('#bhRg');if(d&&d.ve&&b)d.ve(b,q,{tra,bao:t=>say(t),sfx:n=>H.sfx&&H.sfx(n),xong})}}

/* the lessons in learning order: grade | skills | name of the station. Grade 3 is the advanced road (Cổ Thụ). */
lo(`1 | e1 | Đếm đến 5
1 | e2 | Đếm đến 10
1 | e7 | Số nào lớn hơn
1 | e8 | Liền trước, liền sau
1 | l1_vitri | Trên dưới, phải trái
1 | xs1 | Nhận biết hình
1 | e3 | Cộng trong 5
1 | e4 | Cộng trong 10
1 | l1_ghep | Ghép hình
1 | e5 | Trừ trong 5
1 | e6 | Trừ trong 10
1 | e4 e6 | Cộng trừ trong 10
1 | l1_khoi | Khối quanh em
1 | e9 | Cộng mấy cho đủ
1 | e16 | Chuyện thêm, chuyện bớt
1 | l1_pheptinh | Tự viết phép tính
1 | xp1 | Quy luật lặp lại
1 | l1_pheptinh e9 | Phép tính và số thiếu
1 | e10 | Cộng trong 20
1 | e11 | Trừ trong 20
1 | l1_chuc | Bó chục và que rời
1 | l1_viet | Nghe và viết số
1 | l1_chuc l1_viet | Số đến 100
1 | e15 | Đếm cách 2, 5, 10
1 | v6 | So sánh số đến 100
1 | l1_xep | Xếp thứ tự bốn số
1 | l1_daingan | Dài hơn, ngắn hơn
1 | l1_cm | Đo bằng xăng-ti-mét
1 | l1_cm l1_daingan | Đo và so độ dài
1 | e14 | Cộng trừ số tròn chục
1 | v3 | Cộng số có hai chữ số
1 | s2 | Trừ số có hai chữ số
1 | v3 s2 | Cộng trừ không nhớ
1 | xc1 | Xem giờ đúng
1 | l1_tuan | Các ngày trong tuần
1 | xc1 l1_tuan | Giờ và ngày
1 | xm1 | Cộng tiền
1 | l1_xep l1_viet v6 | Ôn số đến 100
1 | e4 e6 e10 e11 | Ôn cộng trừ đến 20
1 | l1_pheptinh e16 | Ôn toán có lời văn
1 | l1_khoi l1_ghep l1_vitri | Ôn hình và khối
1 | l1_cm l1_tuan xc1 | Ôn đo và thời gian
2 | l2_tia | Tia số
2 | l2_ten | Tên trong phép cộng, trừ
2 | l2_uoc | Có khoảng mấy chục
2 | e12 | Cộng qua 10
2 | e13 | Trừ qua 10
2 | e12 e13 | Cộng và trừ qua 10
2 | l2_honkem | Nhiều hơn, ít hơn
2 | v5 | Tìm số trong 20
2 | v11 | Cộng rồi trừ
2 | l2_kg | Cân ki-lô-gam
2 | l2_lit | Đong từng lít
2 | v4 | Cộng có nhớ
2 | s1 | Trừ có nhớ
2 | v4 s1 l2_kg | Cộng trừ có nhớ và cân
2 | a1 | Cộng hai chữ số có nhớ
2 | z1 z2 | Số tròn chục trừ đi
2 | s3 | Trừ hai chữ số có nhớ
2 | a1 s3 | Cộng trừ trong 100
2 | l2_hinh | Đường và hình tứ giác
2 | l2_thang | Ba điểm thẳng hàng
2 | l2_ve | Vẽ đoạn thẳng
2 | l2_gapkhuc | Đường gấp khúc
2 | xc2 | Giờ rưỡi
2 | l2_gio | Giờ 15 phút, 30 phút
2 | l2_lich | Xem lịch tháng
2 | v10 l2_honkem | Lời văn trong 50
2 | v12 e15 | Dãy số cách đều
2 | v7 | Bảng nhân 2 và 5
2 | v13 | Lời văn phép nhân
2 | v9 | Chia cho 2 và 5
2 | l2_ten_nhan | Tên trong phép nhân, chia
2 | v7 v9 | Nhân và chia
2 | l2_khoi | Khối trụ, khối cầu
2 | l2_tram | Trăm, chục, đơn vị
2 | l2_viet | Viết số đến 1000
2 | l2_xep | Xếp số đến 1000
2 | l2_dm | Đề-xi-mét, mét, ki-lô-mét
2 | n1 n2 | Cộng trừ trong 1000
2 | n3 n4 | Cộng trừ có nhớ đến 1000
2 | xm2 | Cộng tiền trong 100 nghìn
2 | l2_bieudo | Kiểm đếm, biểu đồ tranh
2 | l2_cothe | Có thể, chắc chắn
2 | l2_tram l2_viet l2_xep | Ôn số đến 1000
2 | l2_kg l2_lit l2_dm | Ôn đo lường
2 | v7 v9 v13 l2_ten_nhan | Ôn nhân chia
2 | l2_hinh l2_gapkhuc l2_khoi | Ôn hình
2 | l2_bieudo l2_cothe l2_gio | Ôn số liệu và giờ
3 | v8 | Bảng nhân 3 và 4
3 | z1 | Tròn chục trừ số 1 chữ số
3 | z2 | Tròn chục trừ số 2 chữ số
3 | h1 h2 | 100 trừ một số
3 | ch1 | Cộng rồi trừ
3 | ch2 | Tính liên tiếp có nhớ
3 | fa fb | Tìm số hạng
3 | cp1 cp2 | So sánh tổng và hiệu
3 | fc fd | Tìm số bị trừ, số trừ
3 | cp3 cp4 | So sánh thông minh
3 | fe f2 | Tìm số khó
3 | wb1 wb2 | Lời văn 1 bước
3 | m1 | Nhân bảng 2, 5, 10
3 | d1 | Chia bảng 2, 5, 10
3 | wk1 wk2 wk3 | Lời văn 2 bước
3 | m2 d2 m3 | Nhân chia bảng 3 đến 9
3 | m4 d3 | Nhân chia bằng cách tách số
3 | n5 n6 n7 | Trừ ba chữ số khó
3 | wr3 wr4 ch4 | Lời văn khó
3 | s1 s3 a1 | Trộn cộng trừ có nhớ
3 | z2 h2 | Tròn chục và 100 trừ
3 | fe fa fb | Tìm số hạng có nhớ
3 | fm | Tìm thừa số
3 | fdv fq | Tìm số chia, số bị chia
3 | cp7 cp2 cp6 | So sánh tích và hiệu
3 | f2 | Tìm số qua 2 bước
3 | m1 m2 | Ôn bảng nhân
3 | d1 d2 | Ôn bảng chia
3 | m4 | Nhân tách số
3 | d3 | Chia vượt bảng
3 | m5 | Nhân 2 số có 2 chữ số
3 | n1 n3 n7 | Cộng 3 chữ số
3 | n2 n4 n5 | Trừ 3 chữ số
3 | c1 c3 | Tròn trăm trừ
3 | c2 n6 | Mượn qua số 0
3 | wk1 wk2 wk3 wr3 wr4 | Lời văn tổng hợp`);
const thieu=t=>{const v=window.__ddVO;return v&&v.plan?v.plan(t).miss:[]};
return{add,init,get:k=>D[k],ds,C,parts,mau,dung,dap,loi,tit,ghi,muc,yeu,nhanh,on(e,f){(ON[e]=ON[e]||[]).push(f)},thieu,lo,duong,vungTen:vung,ten,thu,canDay,bai,goi,giai,dong,cach,than,gan,sig,day,
  get cu(){return D},get LO(){return LO},T,luyen:k=>H.luyen&&H.luyen(k)}})();
