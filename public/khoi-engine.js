/* Block world engine: draws an island of toy blocks with the THREE build inside g3d.min.js.
   Everything here (blocks, animals, little cube people) is drawn for this app. No rules of any game live in this file. */
window.ddKE=(()=>{
const TAU=Math.PI*2,CL=(v,a,b)=>Math.max(a,Math.min(b,v)),LP=(a,b,k)=>a+(b-a)*k,R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),PK=a=>a[RI(0,a.length-1)];
const hash=(x,y,z)=>{let h=(x*374761393+y*668265263+z*2147483647)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const rgb=h=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]},mix=(a,b,k)=>{const p=rgb(a),q=rgb(b);return'#'+p.map((v,i)=>Math.round(LP(v,q[i],k)).toString(16).padStart(2,'0')).join('')},lit=(c,k)=>mix(c,'#ffffff',k),drk=(c,k)=>mix(c,'#3a1c2e',k),F3=h=>rgb(h).map(v=>v/255);

/* ---------- pictures on the blocks: smooth and rounded, like painted wooden toys ---------- */
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const dot=(g,x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()},line=(g,p,c,w)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()};
const toy=(c,f,k=1)=>g=>{g.fillStyle=drk(c,.13*k);g.fillRect(0,0,100,100);rr(g,2,2,96,96,15);g.fillStyle=lit(c,.24*k);g.fill();rr(g,5,7,91,89,13);g.fillStyle=c;g.fill();f&&f(g,c)};
const soil=(c,f)=>toy(c,f,.42);
const tufts=(c,L)=>g=>L.forEach(([x,y])=>{line(g,[[x-7,y-6],[x,y+4],[x+7,y-7]],c,4.5)});
const strata=(top,lip)=>g=>{const c=['#d98d4e','#e6a865','#cf7f45'];g.fillStyle=c[0];g.fillRect(0,0,100,100);g.fillStyle=c[1];g.fillRect(0,44,100,26);g.fillStyle=c[2];g.fillRect(0,78,100,22);[[18,56],[64,60],[42,88],[84,90]].forEach(q=>dot(g,q[0],q[1],4.5,'#f3c58a'));if(top){g.fillStyle=lip;g.fillRect(0,0,100,24);for(let i=0;i<4;i++)dot(g,12.5+i*25,23,13.5,lip);g.fillStyle=top;g.fillRect(0,0,100,13);for(let i=0;i<4;i++)dot(g,12.5+i*25,13,11,top)}};
const TP={
  coA:soil('#86d654',tufts('#6cc23f',[[28,34],[70,68]])),coB:soil('#82d250',tufts('#6cc23f',[[62,30]])),coC:soil('#8ad958',g=>{tufts('#6cc23f',[[30,70]])(g);[[66,36]].forEach(([x,y])=>{for(let i=0;i<5;i++)dot(g,x+Math.cos(i*TAU/5)*6,y+Math.sin(i*TAU/5)*6,4.6,'#fff');dot(g,x,y,4.6,'#ffc72e')})}),
  coS:strata('#86d654','#6cc23f'),tuyetS:soil('#eef7fe',g=>{g.fillStyle='#fff';g.fillRect(0,0,100,30);for(let i=0;i<4;i++)dot(g,12.5+i*25,30,12.5,'#fff')}),datT:soil('#d98d4e',g=>[[26,30],[70,24],[50,62],[22,78],[80,74]].forEach(q=>dot(g,q[0],q[1],5,'#f0b878'))),datS:strata(),
  da:toy('#b3b9cf',g=>{line(g,[[22,30],[40,38],[36,54]],'#969db8',5);line(g,[[64,60],[78,68]],'#969db8',5);dot(g,70,28,6,'#cfd4e6');dot(g,30,76,5,'#cfd4e6')},.8),
  daV:toy('#c9a7c4',g=>{line(g,[[20,60],[44,52],[60,64],[82,56]],'#b389ae',5);dot(g,32,28,6,'#dfc5db');dot(g,72,82,5,'#dfc5db')},.8),
  daK:toy('#f0cf9f',g=>{line(g,[[14,40],[40,34],[64,42],[88,36]],'#dcb27a',5);line(g,[[14,70],[44,66],[88,72]],'#dcb27a',5)},.8),
  cat:soil('#ffe0a0',g=>{line(g,[[18,36],[36,30],[54,36],[72,30]],'#f3c97c',4.5);line(g,[[34,70],[52,64],[70,70]],'#f3c97c',4.5)}),
  nuoc:g=>{g.fillStyle='#46bdf2';g.fillRect(0,0,100,100);line(g,[[14,30],[26,24],[38,30],[50,24]],'#9fe2ff',5);line(g,[[52,70],[64,64],[76,70],[88,64]],'#9fe2ff',5)},
  go:toy('#e2a55f',g=>{g.fillStyle='#c98843';g.fillRect(5,34,91,4);g.fillRect(5,66,91,4);line(g,[[20,20],[52,20]],'#d1924d',4);line(g,[[48,52],[82,52]],'#d1924d',4);line(g,[[18,82],[44,82]],'#d1924d',4)}),
  thanT:toy('#e8bd84',g=>{g.strokeStyle='#bd8148';g.lineWidth=5;[14,28].forEach(q=>{g.beginPath();g.arc(50,50,q,0,TAU);g.stroke()});dot(g,50,50,4,'#bd8148')}),thanS:toy('#a8703f',g=>{line(g,[[26,12],[26,52]],'#8a5729',6);line(g,[[52,34],[52,88]],'#8a5729',6);line(g,[[76,14],[76,60]],'#8a5729',6)},.8),
  la:toy('#52c363',g=>[[27,28],[70,36],[40,72],[80,78]].forEach(([x,y],i)=>{g.beginPath();g.ellipse(x,y,12,7.500,i*.9,0,TAU);g.fillStyle=i%2?'#74d877':'#43b355';g.fill()}),.7),
  laH:toy('#ff9fc4',g=>[[30,30],[70,34],[48,66],[78,76],[22,74]].forEach(([x,y],i)=>{for(let k=0;k<5;k++)dot(g,x+Math.cos(k*TAU/5+i)*6,y+Math.sin(k*TAU/5+i)*6,5,i%2?'#fff':'#ffd0e2');dot(g,x,y,3.6,'#ff6fa3')}),.8),
  gach:toy('#e8704c',g=>{g.fillStyle='#ffd9b8';g.fillRect(4,31,92,5);g.fillRect(4,64,92,5);g.fillRect(48,4,5,28);g.fillRect(24,34,5,31);g.fillRect(72,34,5,31);g.fillRect(48,68,5,28)}),
  ngoi:toy('#d9483f',g=>{for(let y=0;y<3;y++)for(let x=-1;x<4;x++){const X=x*33+(y%2?16:0)+16,Y=26+y*31;g.beginPath();g.arc(X,Y-4,15,0,Math.PI);g.strokeStyle='#ad2c2b';g.lineWidth=5;g.stroke()}},.9),
  kinh:g=>{g.fillStyle='rgba(190,236,255,.5)';g.fillRect(0,0,100,100);g.strokeStyle='#ffffff';g.lineWidth=11;g.strokeRect(4,4,92,92);line(g,[[26,46],[46,26]],'#fff',7);line(g,[[30,64],[64,30]],'#fff',5)},
  denT:toy('#ffb02e',g=>{dot(g,50,50,16,'#ffd86b')}),denS:g=>{toy('#ffcf52')(g);g.fillStyle='#ff5b45';g.fillRect(0,0,100,17);g.fillRect(0,83,100,17);line(g,[[34,22],[30,50],[34,78]],'#ffb02e',5);line(g,[[66,22],[70,50],[66,78]],'#ffb02e',5);dot(g,50,50,15,'#fff6c8')},
  tuyet:soil('#f6fbff',g=>{dot(g,30,34,4,'#d9ecfa');dot(g,68,60,5,'#d9ecfa')}),bang:g=>{toy('#a5e2ff')(g);line(g,[[24,60],[54,28]],'#e9faff',7);line(g,[[52,76],[74,52]],'#e9faff',5)},
  ngoc:toy('#5a4bb8',g=>{g.beginPath();[[50,14],[80,42],[50,86],[20,42]].forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle='#4de3d2';g.fill();g.beginPath();[[50,14],[62,42],[50,86],[38,42]].forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle='#b6fff3';g.fill()}),
  vang:toy('#ffc52e',g=>{g.save();g.translate(50,50);g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?13:28;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle='#fff0a8';g.fill();g.restore()}),
  rom:toy('#f2cd5a',g=>{[[14,24,60,18],[30,48,88,42],[12,72,56,66],[52,86,90,80]].forEach(q=>line(g,[[q[0],q[1]],[q[2],q[3]]],'#d6a72f',5))}),
  phaoT:toy('#ff5f8a',g=>{dot(g,50,50,18,'#fff');dot(g,50,50,9,'#ffb02e')}),phaoS:toy('#ff5f8a',g=>{for(let i=-1;i<4;i++)line(g,[[i*34,92],[i*34+34,8]],'#ffd23f',9);g.save();g.translate(50,50);g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?9:20;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle='#fff';g.fill();g.restore()}),
  loT:toy('#37c6b4',g=>{[34,22,10].forEach((q,i)=>dot(g,50,50,q,i%2?'#37c6b4':'#fff'))}),loS:toy('#37c6b4',g=>{line(g,[[18,28],[82,38],[18,52],[82,62],[18,76]],'#fff',8)}),
  tre:toy('#8fce5a',g=>{[22,50,78].forEach(x=>{line(g,[[x,4],[x,96]],'#6fb03d',5)});g.fillStyle='#c4ea96';g.fillRect(4,46,92,7)}),
  ghost:g=>{g.fillStyle='rgba(118,196,255,.62)';g.fillRect(0,0,100,100);g.strokeStyle='#ffffff';g.lineWidth=10;g.strokeRect(3,3,94,94)},
  ho:g=>{g.fillStyle='rgba(255,255,255,.34)';g.fillRect(0,0,100,100);g.strokeStyle='#ffffff';g.lineWidth=9;g.setLineDash([17,13]);g.strokeRect(4,4,92,92)},
  o:soil('#fff4da',g=>{g.strokeStyle='#e9cf9b';g.lineWidth=7;g.strokeRect(3,3,94,94)}),
  matA:toy('#ffb84a',g=>{dot(g,30,46,11,'#2b2030');dot(g,70,46,11,'#2b2030');dot(g,34,42,4,'#fff');dot(g,74,42,4,'#fff');g.beginPath();g.arc(50,58,12,.2,Math.PI-.2);g.strokeStyle='#8a3b1c';g.lineWidth=6;g.lineCap='round';g.stroke()})
};
/* plain colours, one tile each */
const COL={trang:['Trắng','#ffffff'],do:['Đỏ','#ff4f58'],cam:['Cam','#ff8f3a'],vangc:['Vàng','#ffd23f'],xanhla:['Xanh lá','#4fc25a'],xanhbien:['Xanh biển','#3f9bff'],tim:['Tím','#9b6bff'],hong:['Hồng','#ff8fc0'],xam:['Xám','#8d93ab'],denm:['Đen','#474055']};
for(const k in COL)TP['m_'+k]=toy(COL[k][1],g=>{g.globalAlpha=.5;rr(g,15,13,24,9,4.5);g.fillStyle='#fff';g.fill();g.globalAlpha=1});
const TN=Object.keys(TP),TI={};TN.forEach((k,i)=>TI[k]=i);
let atlasC=null;const atlas=()=>{if(atlasC)return atlasC;const c=document.createElement('canvas'),s=128,m=8;c.width=c.height=1024;const g=c.getContext('2d');TN.forEach((k,i)=>{const t=document.createElement('canvas');t.width=t.height=s-2*m;const q=t.getContext('2d');q.scale((s-2*m)/100,(s-2*m)/100);TP[k](q);const x=i%8*s,y=(i>>3)*s;g.save();g.beginPath();g.rect(x,y,s,s);g.clip();for(let a=0;a<4;a++)g.drawImage(t,x+[0,2*m,0,2*m][a],y+[0,0,2*m,2*m][a]);g.clearRect(x+m,y+m,s-2*m,s-2*m);g.drawImage(t,x+m,y+m);g.restore()});return atlasC=c};

/* ---------- the blocks ---------- */
const one=t=>[t,t,t],B=[null],BI={};
const def=(k,n,t,c,o={})=>{BI[k]=B.length;B.push(Object.assign({k,n,t:t.map(q=>Array.isArray(q)?q.map(z=>TI[z]):TI[q]),c,op:1,so:1},o))};
def('co','Cỏ',[['coA','coB','coB','coA','coC'],'coS','datT'],'#7ccf4c');def('dat','Đất',['datT','datS','datT'],'#d98d4e');def('da','Đá',one('da'),'#b3b9cf');def('cat','Cát',one('cat'),'#ffe0a0');
def('nuoc','Nước',one('nuoc'),'#6fd0f7',{op:0,so:0,tr:.8,wa:1});def('go','Gỗ',one('go'),'#e2a55f');def('than','Thân cây',['thanT','thanS','thanT'],'#a8703f');def('la','Lá cây',one('la'),'#4fbf5f');
def('laH','Hoa đào',one('laH'),'#ff9fc4');def('gach','Gạch',one('gach'),'#e8704c');def('ngoi','Mái ngói',one('ngoi'),'#d9483f');def('kinh','Kính',one('kinh'),'#c9efff',{op:0,tr:1});
def('den','Đèn lồng',['denT','denS','denT'],'#ffcf52',{g:1});def('tuyet','Tuyết',['tuyet','tuyetS','datT'],'#f6fbff');def('bang','Băng',one('bang'),'#a5e2ff');def('ngoc','Ngọc',one('ngoc'),'#4de3d2',{g:.6});
def('vang','Sao vàng',one('vang'),'#ffc52e');def('rom','Rơm',one('rom'),'#f2cd5a');def('tre','Tre',one('tre'),'#8fce5a');def('phao','Pháo hoa',['phaoT','phaoS','phaoT'],'#ff5f8a');def('lo','Lò xo',['loT','loS','loT'],'#37c6b4');
for(const k in COL)def(k,COL[k][0],one('m_'+k),COL[k][1]);
def('daV','Đá tím',one('daV'),'#c9a7c4');def('daK','Đá vàng',one('daK'),'#f0cf9f');
def('hoa','Hoa',one('m_hong'),'#ff8fc0',{op:0,so:0,mo:1});def('lua','Lúa',one('m_vangc'),'#ffd23f',{op:0,so:0,mo:1});def('mam','Cây con',one('m_xanhla'),'#4fc25a',{op:0,so:0,mo:1});def('senn','Lá sen',one('m_xanhla'),'#4fc25a',{op:0,so:0,mo:1});
def('coc','Cọc',one('m_cam'),'#ff8f3a',{op:0,so:0,mo:1});def('o','Ô vẽ',one('o'),'#fff4da');def('mat','Mặt cười',one('matA'),'#ffb84a');
/* small things that are not a full cube: [x0,y0,z0,x1,y1,z1,colour] in sixteenths */
const FLO=['#ff5f8a','#ffb02e','#ffffff','#9b6bff','#ff8f3a'];
const model=(b,x,y,z)=>{const h=hash(x,y,z),k=B[b].k;if(k==='hoa'){const c=FLO[h*5|0],a=h*4-2;return[[7,0,7,9,8,9,'#3fa64c'],[4+a,2,7,7,4,9,'#5cc862'],[5,8,5,11,13,11,c],[3,9,6,13,12,10,c],[6,9,3,10,12,13,c],[6.500,12,6.500,9.500,14,9.500,'#ffe27a']]}
  if(k==='lua')return[[2,3],[9,2],[5,9],[12,10],[1,12],[8,13]].flatMap(([a,c],i)=>{const t=9+((h*97+i*31)%5);return[[a,0,c,a+1.600,t,c+1.600,i%2?'#8fca4a':'#74b83a'],[a-.7,t-1,c-.7,a+2.300,t+4,c+2.300,'#ffcf45']]});
  if(k==='coc')return[[7,0,7,9,15,9,'#a8703f'],[9,9,7.500,15,14,8.500,'#ff8f3a'],[6,0,6,10,2,10,'#8a5729']];
  if(k==='mam')return[[7,0,7,9,7,9,'#8a5a33'],[3,6,6,8,8,10,'#5cc862'],[8,8,6,13,10,10,'#7fdb7a']];return[[2,0,2,14,1.500,14,'#4fbf5f'],[6,1.500,6,10,4,10,'#ff9fc4'],[7,4,7,9,5.500,9,'#fff']]};

/* ---------- the world ---------- */
const CH=16,FC=[[[1,0,0],[0,0,-1],[0,1,0],[1,0,1],.93],[[-1,0,0],[0,0,1],[0,1,0],[0,0,0],.87],[[0,1,0],[1,0,0],[0,0,-1],[0,1,1],1],[[0,-1,0],[1,0,0],[0,0,1],[0,0,0],.72],[[0,0,1],[1,0,0],[0,1,0],[0,0,1],.9],[[0,0,-1],[-1,0,0],[0,1,0],[1,0,0],.82]],AO=[.74,.85,.94,1],CU=[0,1,1,0],CV=[0,0,1,1];
function World(nx,ny,nz){
  const d=new Uint8Array(nx*ny*nz),W={nx,ny,nz,d,dirty:new Set(),lamps:new Map(),edit:null};
  const ix=(x,y,z)=>x+nx*(z+nz*y),inn=(x,y,z)=>x>=0&&y>=0&&z>=0&&x<nx&&y<ny&&z<nz;
  const at=W.at=(x,y,z)=>inn(x,y,z)?d[ix(x,y,z)]:0;W.ix=ix;W.inn=inn;
  const op=(x,y,z)=>{const b=at(x,y,z);return b&&B[b].op?1:0};
  W.solid=(x,y,z)=>{const b=at(x,y,z);return!!b&&!!B[b].so};
  const mark=(x,z)=>{for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const X=x+a,Z=z+c;if(X>=0&&Z>=0&&X<nx&&Z<nz)W.dirty.add((X/CH|0)+(Z/CH|0)*64)}};
  W.set=(x,y,z,b)=>{if(!inn(x,y,z))return false;const i=ix(x,y,z),o=d[i];if(o===b)return false;d[i]=b;mark(x,z);
    const g0=o&&B[o].g,g1=b&&B[b].g;if(g0||g1){if(g1)W.lamps.set(i,[x,y,z,B[b].g]);else W.lamps.delete(i);for(let a=-7;a<8;a+=7)for(let c=-7;c<8;c+=7){const X=CL(x+a,0,nx-1),Z=CL(z+c,0,nz-1);W.dirty.add((X/CH|0)+(Z/CH|0)*64)}}
    W.edit&&W.edit(x,y,z,o,b);return true};
  W.all=()=>{W.lamps.clear();for(let y=0;y<ny;y++)for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){const b=d[ix(x,y,z)];if(b&&B[b].g)W.lamps.set(ix(x,y,z),[x,y,z,B[b].g])}for(let z=0;z<nz;z+=CH)for(let x=0;x<nx;x+=CH)W.dirty.add(x/CH+z/CH*64)};
  W.top=(x,z,from=ny-1)=>{x|=0;z|=0;if(x<0||z<0||x>=nx||z>=nz)return-1;for(let y=Math.min(from,ny-1);y>=0;y--)if(W.solid(x,y,z))return y;return-1};
  /* one chunk -> two sets of numbers: solid faces and see-through faces */
  W.mesh=key=>{const cx=key%64*CH,cz=(key/64|0)*CH,O={p:[],u:[],c:[],i:[]},Q={p:[],u:[],c:[],i:[]},L=[...W.lamps.values()].filter(l=>l[0]>cx-8&&l[0]<cx+CH+8&&l[2]>cz-8&&l[2]<cz+CH+8);
    const glow=(x,y,z)=>{let m=0;for(const l of L){const e=Math.hypot(l[0]+.5-x,l[1]+.5-y,l[2]+.5-z);if(e<7)m=Math.max(m,(1-e/7)*l[3])}return m};
    const uv=(T,t,a,c)=>{T.u.push((t%8+.0635+a*.873)/8,1-((t>>3)+.0635+(1-c)*.873)/8)};
    for(let y=0;y<ny;y++)for(let z=cz;z<Math.min(nz,cz+CH);z++)for(let x=cx;x<Math.min(nx,cx+CH);x++){const b=d[ix(x,y,z)];if(!b)continue;const D=B[b];
      if(D.mo){const w=TI.m_trang;for(const m of model(b,x,y,z)){const c=F3(m[6]),lo=[m[0]/16,m[1]/16,m[2]/16],s=[(m[3]-m[0])/16,(m[4]-m[1])/16,(m[5]-m[2])/16],gl=L.length?glow(x+.5,y+.5,z+.5):0;for(const f of FC){if(f[0][1]<0)continue;const n=O.p.length/3;for(let k=0;k<4;k++){O.p.push(x+lo[0]+s[0]*(f[3][0]+f[1][0]*CU[k]+f[2][0]*CV[k]),y+lo[1]+s[1]*(f[3][1]+f[1][1]*CU[k]+f[2][1]*CV[k]),z+lo[2]+s[2]*(f[3][2]+f[1][2]*CU[k]+f[2][2]*CV[k]));uv(O,w,.5,.4);O.c.push(c[0]*f[4],c[1]*f[4],c[2]*f[4],gl)}O.i.push(n,n+1,n+2,n,n+2,n+3)}}continue}
      const T=D.op?O:Q,h=1-hash(x,y,z)*.045,low=D.wa&&at(x,y+1,z)!==b?.14:0;
      for(let fi=0;fi<6;fi++){const f=FC[fi],[a,e,c]=f[0],nb=at(x+a,y+e,z+c);if(nb&&(B[nb].op||nb===b))continue;if(y+e<0)continue;
        let t=D.t[fi===2?0:fi===3?2:1];if(Array.isArray(t))t=t[hash(x,7,z)*t.length|0];const n=T.p.length/3,ao=[0,0,0,0],U=f[1],V=f[2];
        for(let k=0;k<4;k++){const su=CU[k]?1:-1,sv=CV[k]?1:-1;let q=3;if(D.op){const s1=op(x+a+U[0]*su,y+e+U[1]*su,z+c+U[2]*su),s2=op(x+a+V[0]*sv,y+e+V[1]*sv,z+c+V[2]*sv);q=s1&&s2?0:3-s1-s2-op(x+a+U[0]*su+V[0]*sv,y+e+U[1]*su+V[1]*sv,z+c+U[2]*su+V[2]*sv)}ao[k]=q;
          const X=x+f[3][0]+U[0]*CU[k]+V[0]*CV[k],Y=y+f[3][1]+U[1]*CU[k]+V[1]*CV[k],Z=z+f[3][2]+U[2]*CU[k]+V[2]*CV[k],s=f[4]*AO[q]*h;
          T.p.push(X,Y-(low&&Y>y?low:0),Z);uv(T,t,CU[k],CV[k]);T.c.push(s,s,s,D.wa?(Y>y&&low?-1:0):D.g?1:L.length?glow(X,Y,Z):0)}
        if(ao[0]+ao[2]<ao[1]+ao[3])T.i.push(n+1,n+2,n+3,n+1,n+3,n);else T.i.push(n,n+1,n+2,n,n+2,n+3)}}
    return[O,Q]};
  /* walk along a ray block by block */
  W.ray=(o,v,max=160,wat)=>{let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z);const s=[Math.sign(v.x),Math.sign(v.y),Math.sign(v.z)],D=[Math.abs(1/v.x),Math.abs(1/v.y),Math.abs(1/v.z)],t=[s[0]>0?(x+1-o.x)*D[0]:(o.x-x)*D[0],s[1]>0?(y+1-o.y)*D[1]:(o.y-y)*D[1],s[2]>0?(z+1-o.z)*D[2]:(o.z-z)*D[2]].map(q=>isNaN(q)?1e9:q);let n=[0,0,0],k=0;
    for(let i=0;i<420&&k<max;i++){const b=at(x,y,z);if(b&&(wat||!B[b].wa))return{x,y,z,n,b,t:k};const a=t[0]<t[1]?t[0]<t[2]?0:2:t[1]<t[2]?1:2;k=t[a];t[a]+=D[a];n=[0,0,0];n[a]=-s[a];if(a===0)x+=s[0];else if(a===1)y+=s[1];else z+=s[2]}return null};
  return W}

/* ---------- animals and little cube people: [x,y,z,w,h,d,colour,joint] ---------- */
const eyes=(x,y,z,s=1)=>[[-x,y,z,.13*s,.17*s,.05,'#2b2030','hd'],[x,y,z,.13*s,.17*s,.05,'#2b2030','hd'],[-x+.03*s,y+.04*s,z+.02,.05*s,.06*s,.04,'#ffffff','hd'],[x+.03*s,y+.04*s,z+.02,.05*s,.06*s,.04,'#ffffff','hd']];
const legs=(x,z,h,w,c)=>[[-x,h/2,z,w,h,w,c,'l1'],[x,h/2,z,w,h,w,c,'l2'],[-x,h/2,-z,w,h,w,c,'l2'],[x,h/2,-z,w,h,w,c,'l1']];
const CR={
  trau:{n:'Bạn trâu',s:1,f:[110,85],j:{hd:[0,.95,.62],tl:[0,.95,-.68]},p:[...legs(.3,.42,.42,.24,'#59607f'),[0,.78,0,.94,.72,1.3,'#6f7899'],[0,.6,0,.98,.2,1.1,'#8a93b5'],[0,1.05,.86,.62,.56,.5,'#6f7899','hd'],[0,.92,1.14,.5,.28,.14,'#c7a8b8','hd'],[-.46,1.3,.8,.36,.12,.16,'#f5e6c4','hd'],[.46,1.3,.8,.36,.12,.16,'#f5e6c4','hd'],[-.62,1.42,.72,.12,.26,.14,'#fff6de','hd'],[.62,1.42,.72,.12,.26,.14,'#fff6de','hd'],...eyes(.2,1.16,1.12),[0,.8,-.72,.1,.5,.1,'#59607f','tl']]},
  vit:{n:'Bạn vịt',s:.72,f:[620,480],wt:1,j:{hd:[0,.8,.3],w1:[-.36,.62,0],w2:[.36,.62,0]},p:[[-.17,.12,.05,.14,.24,.22,'#ff8f3a','l1'],[.17,.12,.05,.14,.24,.22,'#ff8f3a','l2'],[0,.5,-.02,.66,.5,.9,'#ffffff'],[0,.66,-.52,.36,.26,.24,'#ffffff'],[0,.98,.36,.44,.5,.44,'#ffffff','hd'],[0,.9,.68,.34,.12,.3,'#ff8f3a','hd'],...eyes(.14,1.08,.6,.85),[-.38,.54,-.04,.1,.32,.56,'#d9f0ff','w1'],[.38,.54,-.04,.1,.32,.56,'#d9f0ff','w2'],[0,1.26,.3,.14,.1,.2,'#ffd23f','hd']]},
  cun:{n:'Bạn cún',s:.78,f:[520,360],j:{hd:[0,.75,.45],tl:[0,.72,-.5]},p:[...legs(.22,.32,.32,.18,'#ffe9c9'),[0,.56,0,.62,.5,.98,'#f0a653'],[0,.9,.56,.62,.56,.46,'#f0a653','hd'],[0,.78,.86,.34,.24,.2,'#ffe9c9','hd'],[0,.86,.97,.14,.1,.06,'#2b2030','hd'],[-.38,.9,.54,.16,.42,.26,'#b86f2b','hd'],[.38,.9,.54,.16,.42,.26,'#b86f2b','hd'],...eyes(.17,1,.8),[0,.9,-.56,.14,.4,.14,'#b86f2b','tl'],[0,.6,.4,.66,.12,.2,'#ff4f58']]},
  meo:{n:'Bạn mèo',s:.72,f:[780,620],j:{hd:[0,.72,.42],tl:[0,.66,-.46]},p:[...legs(.18,.3,.3,.16,'#fff'),[0,.52,0,.52,.44,.9,'#ffb765'],[0,.52,-.12,.54,.46,.14,'#e88a34'],[0,.52,.16,.54,.46,.14,'#e88a34'],[0,.86,.52,.6,.5,.44,'#ffb765','hd'],[0,.74,.76,.26,.18,.08,'#fff','hd'],[-.2,1.16,.52,.18,.2,.12,'#e88a34','hd'],[.2,1.16,.52,.18,.2,.12,'#e88a34','hd'],...eyes(.16,.92,.75),[0,.92,-.5,.13,.62,.13,'#e88a34','tl']]},
  rua:{n:'Bạn rùa',s:.8,f:[240,200],sl:.45,j:{hd:[0,.42,.6]},p:[...legs(.36,.32,.2,.24,'#8fd66a'),[0,.34,0,.98,.28,1.1,'#5bb872'],[0,.56,0,.78,.24,.86,'#3f9a68'],[0,.72,0,.46,.14,.5,'#7fd49a'],[0,.46,.76,.4,.38,.36,'#a6e57f','hd'],...eyes(.12,.54,.94,.85)]},
  voi:{n:'Bạn voi',s:1.25,f:[180,130],j:{hd:[0,1.1,.6],tk:[0,.95,1.05]},p:[...legs(.3,.38,.46,.3,'#7aa7e0'),[0,.9,0,.98,.86,1.24,'#8fb9ee'],[0,1.16,.82,.78,.74,.56,'#8fb9ee','hd'],[-.6,1.16,.72,.46,.66,.12,'#b9d5fa','hd'],[.6,1.16,.72,.46,.66,.12,'#b9d5fa','hd'],[0,.78,1.18,.22,.62,.22,'#7aa7e0','tk'],[-.24,.88,1.14,.1,.12,.26,'#fff','hd'],[.24,.88,1.14,.1,.12,.26,'#fff','hd'],...eyes(.22,1.24,1.12,1.1)]},
  tho:{n:'Bạn thỏ',s:.66,f:[900,700],hop:1,j:{hd:[0,.7,.35]},p:[[-.2,.12,.22,.18,.24,.3,'#fff','l1'],[.2,.12,.22,.18,.24,.3,'#fff','l2'],[-.24,.16,-.24,.2,.32,.4,'#ffe3ee','l2'],[.24,.16,-.24,.2,.32,.4,'#ffe3ee','l1'],[0,.48,-.06,.6,.52,.78,'#ffffff'],[0,.9,.36,.58,.52,.46,'#ffffff','hd'],[-.15,1.4,.32,.17,.56,.12,'#ffffff','hd'],[.15,1.4,.32,.17,.56,.12,'#ffffff','hd'],[-.15,1.4,.39,.08,.4,.02,'#ff9fc4','hd'],[.15,1.4,.39,.08,.4,.02,'#ff9fc4','hd'],[0,.82,.61,.1,.08,.04,'#ff7aa8','hd'],...eyes(.16,.94,.6),[0,.52,-.5,.22,.22,.18,'#ffffff']]},
  long:{n:'Khủng long khối',s:1.7,f:[130,60],j:{hd:[0,1.35,.35],tl:[0,.8,-.5]},p:[[-.26,.3,0,.28,.6,.42,'#3faa55','l1'],[.26,.3,0,.28,.6,.42,'#3faa55','l2'],[0,.92,-.04,.78,.86,.86,'#57c46a'],[0,.86,.36,.54,.64,.14,'#ffe9a8'],[0,1.62,.44,.74,.62,.86,'#57c46a','hd'],[0,1.4,.66,.62,.16,.56,'#ffe9a8','hd'],[-.2,1.51,.9,.1,.1,.06,'#fff','hd'],[0,1.51,.9,.1,.1,.06,'#fff','hd'],[.2,1.51,.9,.1,.1,.06,'#fff','hd'],...eyes(.24,1.74,.89,1.25),[-.36,1,.44,.14,.14,.3,'#3faa55'],[.36,1,.44,.14,.14,.3,'#3faa55'],[0,.7,-.72,.5,.46,.6,'#57c46a','tl'],[0,.6,-1.18,.32,.3,.5,'#57c46a','tl'],[0,2,.24,.14,.24,.26,'#ff8f3a','hd'],[0,1.98,-.02,.14,.22,.2,'#ff8f3a','hd'],[0,1.44,-.5,.14,.26,.24,'#ff8f3a'],[0,1.04,-.78,.14,.22,.22,'#ff8f3a','tl']]},
  buom:{n:'Bướm',s:.55,fly:1,f:[1200,1500],j:{w1:[-.05,0,0],w2:[.05,0,0]},p:[[0,0,0,.12,.14,.7,'#5a3a6b'],[-.36,0,.14,.6,.05,.5,'$','w1'],[.36,0,.14,.6,.05,.5,'$','w2'],[-.28,0,-.26,.42,.05,.36,'#ffe27a','w1'],[.28,0,-.26,.42,.05,.36,'#ffe27a','w2']]},
  ca:{n:'Bạn cá',s:.6,swim:1,f:[300,520],j:{tl:[0,0,-.4]},p:[[0,0,0,.34,.5,.86,'$'],[0,0,.1,.36,.52,.18,'#fff'],[0,0,-.58,.08,.5,.32,'$','tl'],[0,.32,0,.08,.2,.4,'#ffd23f'],[-.18,.08,.3,.03,.12,.12,'#2b2030'],[.18,.08,.3,.03,.12,.12,'#2b2030']]},
  cuc:{n:'Bạn Cục',s:.92,f:[480,720],hop:1,j:{hd:[0,.2,0],w1:[-.42,.62,0],w2:[.42,.62,0]},p:[[-.2,.09,.04,.24,.18,.34,'#7a4a2a','l1'],[.2,.09,.04,.24,.18,.34,'#7a4a2a','l2'],[0,.6,0,.84,.84,.78,'$'],[-.21,.68,.4,.17,.22,.04,'#2b2030'],[.21,.68,.4,.17,.22,.04,'#2b2030'],[-.17,.74,.42,.06,.08,.03,'#fff'],[.25,.74,.42,.06,.08,.03,'#fff'],[0,.42,.4,.16,.055,.03,'#8a2f2f'],[-.1,.455,.4,.06,.055,.03,'#8a2f2f'],[.1,.455,.4,.06,.055,.03,'#8a2f2f'],[-.32,.5,.4,.12,.08,.03,'#ff9fb0'],[.32,.5,.4,.12,.08,.03,'#ff9fb0'],[-.48,.5,.04,.12,.3,.2,'$','w1'],[.48,.5,.04,.12,.3,.2,'$','w2'],[0,1.12,0,.07,.22,.07,'#4a9a3f'],[-.13,1.24,0,.26,.08,.16,'#6fd35f'],[.13,1.28,0,.26,.08,.16,'#8be36b']]},
  be:{n:'',s:1,f:[523,784],j:{l1:[-.17,.5,0],l2:[.17,.5,0],w1:[-.42,1.02,0],w2:[.42,1.02,0]},p:[[-.17,.26,0,.28,.52,.3,'#2f6bd0','l1'],[.17,.26,0,.28,.52,.3,'#2f6bd0','l2'],[0,.8,0,.7,.6,.42,'#ff8f3a'],[0,.8,0,.72,.14,.44,'#ffd23f'],[-.44,.8,0,.2,.52,.24,'#ffd9b8','w1'],[.44,.8,0,.2,.52,.24,'#ffd9b8','w2'],[0,1.5,0,.84,.84,.74,'#fff3da','hd'],[0,1.96,-.02,.9,.14,.8,'#6cc04a'],[0,2.12,0,.08,.24,.08,'#4a9a3f'],[-.14,2.26,0,.28,.09,.18,'#6fd35f'],[.14,2.3,0,.28,.09,.18,'#8be36b']]}
};
const PROP={ /* bigger moving parts */
  canh:(o,add)=>{for(let i=0;i<4;i++){const a=o.a+i*TAU/4;for(let k=1;k<4;k++)add(o.x+Math.cos(a)*k*.95,o.y+Math.sin(a)*k*.95,o.z,.95,.34,.12,k%2?'#ff5f58':'#ffffff',0,0,a);}add(o.x,o.y,o.z+.06,.6,.6,.34,'#ffd23f')},
  tau:(o,add)=>{const n=o.n||3;for(let i=0;i<=n;i++){const x=o.x-i*2.1*(o.dir||1),c=i?['#3f9bff','#4fc25a','#9b6bff','#ff8fc0','#ffb02e'][(i-1)%5]:'#ff4f58';add(x,o.y+.62,o.z,1.7,.7,1.1,c);[-.5,.5].forEach(q=>[-.5,.5].forEach(e=>add(x+q,o.y+.22,o.z+e,.42,.42,.16,'#474055')));if(!i){const d=o.dir||1;add(x-.45*d,o.y+1.3,o.z,.76,.76,1.02,'#ff4f58');add(x-.45*d,o.y+1.74,o.z,.96,.16,1.2,'#ffd23f');add(x+.5*d,o.y+1.16,o.z,.3,.5,.3,'#474055');add(x+.88*d,o.y+.7,o.z,.1,.3,.5,'#ffe27a')}else for(let k=0;k<(o.h?o.h[i-1]||1:1);k++)add(x,o.y+1.3+k*.72,o.z,.72,.7,.72,['#e2a55f','#f2cd5a','#ffc52e','#37c6b4','#ff8f3a'][(i-1)%5])}},
};

/* ---------- shaders ---------- */
const COMMON='uniform float uDay;uniform vec3 uFogC;varying float vF;varying float vG;vec3 lightUp(vec3 c){vec3 n=c*vec3(.42,.47,.86);vec3 w=c*vec3(1.12,.94,.62)+vec3(.1,.055,0.);vec3 k=mix(mix(n,w,clamp(vG*1.25,0.,1.)),c,uDay);return mix(k,uFogC,vF);}';
const FOG='uniform vec2 uFog;varying float vF;varying float vG;';
const SH={
  chunkV:'attribute vec4 col;uniform float uT;varying vec2 vU;varying vec3 vC;'+FOG+'void main(){vec3 p=position;float g=col.a;if(g<-.5){p.y+=sin(uT*1.7+p.x*.9+p.z*.7)*.045;g=0.;}vU=uv;vC=col.rgb;vG=g;vec4 m=modelViewMatrix*vec4(p,1.);vF=smoothstep(uFog.x,uFog.y,-m.z);gl_Position=projectionMatrix*m;}',
  chunkF:'uniform sampler2D map;uniform float uA;varying vec2 vU;varying vec3 vC;'+COMMON+'void main(){vec4 t=texture2D(map,vU);gl_FragColor=vec4(lightUp(t.rgb*vC),t.a*uA);}',
  boxV:'varying vec3 vC;'+FOG+'void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);float s=.86+.14*n.y+.05*n.x+.04*n.z;vC=instanceColor*s;vG=0.;if(instanceColor.r>1.01){vC=(instanceColor-1.)*s;vG=1.;}vec4 m=viewMatrix*w;vF=smoothstep(uFog.x,uFog.y,-m.z);gl_Position=projectionMatrix*m;}',
  boxF:'varying vec3 vC;'+COMMON+'void main(){gl_FragColor=vec4(lightUp(vC),1.);}',
  /* whole blocks that move: instanceColor = top picture, side picture, state (1 = marked, 2 = wrong) */
  blkV:'varying vec2 vU;varying float vS;varying float vL;'+FOG+'void main(){float t=normal.y>.5?instanceColor.r:instanceColor.g;vec2 c=vec2(mod(t,8.),floor(t/8.));vU=vec2((c.x+.0635+uv.x*.873)/8.,1.-(c.y+.0635+(1.-uv.y)*.873)/8.);vS=instanceColor.b;vec3 n=normalize(mat3(instanceMatrix)*normal);vL=.88+.12*n.y+.04*n.x;vG=0.;vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vF=smoothstep(uFog.x,uFog.y,-m.z);gl_Position=projectionMatrix*m;}',
  blkF:'uniform sampler2D map;uniform float uA,uT;varying vec2 vU;varying float vS;varying float vL;'+COMMON+'void main(){vec4 t=texture2D(map,vU);vec3 c=t.rgb*vL;float a=t.a*uA;if(vS>1.5){c=mix(c,vec3(1.,.36,.32),.55+.25*sin(uT*9.));a=max(a,.85);}else if(vS>.5){c=mix(c,vec3(1.,.83,.25),.72);a=max(a,.9);}gl_FragColor=vec4(lightUp(c),a);}',
  seaV:'varying vec3 vP;varying float vF;varying float vG;uniform vec2 uFog;void main(){vP=position;vG=0.;vec4 m=modelViewMatrix*vec4(position,1.);vF=smoothstep(uFog.x*1.1,uFog.y*1.25,-m.z);gl_Position=projectionMatrix*m;}',
  seaF:'uniform float uT;uniform vec4 uI;varying vec3 vP;'+COMMON+'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 q=floor(vP.xz/1.5),f=fract(vP.xz/1.5);float r=h(q),s=.5+.5*sin(uT*(.6+r)+r*40.);float d=length((vP.xz-uI.xy)/uI.zw);vec3 c=mix(vec3(.36,.85,.93),vec3(.16,.62,.9),smoothstep(.95,1.9,d));c+=s*s*s*.09;float e=max(abs(f.x-.5),abs(f.y-.5));c*=1.-.035*smoothstep(.42,.5,e);gl_FragColor=vec4(lightUp(c),1.);}',
  skyV:'varying vec3 vP;void main(){vP=normalize(position);vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',
  skyF:'uniform float uDay,uT;uniform vec3 uFogC;varying vec3 vP;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 p=normalize(vP);float y=max(p.y,0.);vec3 dT=vec3(.2,.6,.98),nT=vec3(.1,.11,.36);vec3 c=mix(uFogC,mix(nT,dT,uDay),smoothstep(0.,.55,y));vec3 s=normalize(vec3(-.45,.42,-.7));float a=dot(p,s);vec3 sun=mix(vec3(.93,.95,1.),vec3(1.,.9,.45),uDay);c=mix(c,sun,smoothstep(.9962,.9968,a));c+=sun*.22*smoothstep(.965,.997,a);vec3 g=floor(p*70.);float st=step(.9965,h(g))*(1.-uDay)*smoothstep(.05,.2,y);c+=st*(.6+.4*sin(uT*2.+h(g+3.)*30.));gl_FragColor=vec4(c,1.);}'
};
const chamfer=(T,c=.1)=>{const P=[],N=[],h=.5,i=.5-c,push=L=>{const a=L[0],b=L[1],d=L[2],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n);n=n.map(q=>q/l);if(n[0]*a[0]+n[1]*a[1]+n[2]*a[2]<0){L=L.slice().reverse();n=n.map(q=>-q)}for(let k=1;k<L.length-1;k++)[L[0],L[k],L[k+1]].forEach(q=>{P.push(...q);N.push(...n)})};
  const pt=(ax,s)=>[0,1,2].map(q=>s[q]*(q===ax?h:i)),S=[-1,1];
  for(let ax=0;ax<3;ax++){const u=(ax+1)%3,v=(ax+2)%3;for(const s of S){const m=(p,q)=>{const e=[0,0,0];e[ax]=s;e[u]=p;e[v]=q;return pt(ax,e)};push([m(-1,-1),m(1,-1),m(1,1),m(-1,1)])}for(const p of S)for(const q of S){const e=k=>{const z=[0,0,0];z[ax]=k;z[u]=p;z[v]=q;return z};push([pt(u,e(-1)),pt(u,e(1)),pt(v,e(1)),pt(v,e(-1))])}}
  for(const x of S)for(const y of S)for(const z of S)push([pt(0,[x,y,z]),pt(1,[x,y,z]),pt(2,[x,y,z])]);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g};

/* ---------- the stage: one canvas, one camera, everything that moves ---------- */
function Stage(o){
  const T=window.THREE,ren=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'}),cv=ren.domElement;ren.autoClear=false;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.3,420),tex=new T.CanvasTexture(atlas());tex.anisotropy=4;tex.generateMipmaps=true;
  const U={map:{value:tex},uT:{value:0},uDay:{value:1},uFog:{value:new T.Vector2(70,150)},uFogC:{value:new T.Color(.74,.92,1)},uA:{value:1},uI:{value:new T.Vector4(32,32,30,30)}},uni=(x={})=>Object.assign({},U,x);
  const M=(v,f,x={},u={})=>new T.ShaderMaterial(Object.assign({vertexShader:v,fragmentShader:f,uniforms:uni(u)},x));
  const mO=M(SH.chunkV,SH.chunkF),mT=M(SH.chunkV,SH.chunkF,{transparent:true},{uA:{value:.86}}),mB=M(SH.boxV,SH.boxF),mK=M(SH.blkV,SH.blkF),mG=M(SH.blkV,SH.blkF,{transparent:true});
  const cube=new T.BoxGeometry(1,1,1),cham=chamfer(T);
  const inst=(g,m,n)=>{const q=new T.InstancedMesh(g,m,n);q.frustumCulled=false;q.setColorAt(0,new T.Color(1,1,1));q.instanceMatrix.usage=q.instanceColor.usage=35048;q.count=0;sc.add(q);return q};
  const NB=1500,boxes=inst(cham,mB,NB),flyM=inst(cube,mK,260),ghost=inst(cube,mG,420),clouds=inst(cham,mB,60);ghost.renderOrder=3;
  const sky=new T.Mesh(new T.SphereGeometry(200,24,16),M(SH.skyV,SH.skyF,{side:T.BackSide,depthWrite:false}));sky.frustumCulled=false;sky.renderOrder=-2;sc.add(sky);
  const seaG=new T.PlaneGeometry(520,520,1,1);seaG.rotateX(-Math.PI/2);const sea=new T.Mesh(seaG,M(SH.seaV,SH.seaF));sea.renderOrder=-1;sc.add(sea);
  const mt=new T.Matrix4(),mb=new T.Matrix4(),ma=new T.Matrix4(),eu=new T.Euler(),v3=new T.Vector3(),q4=new T.Quaternion(),qi=new T.Quaternion(),c3=new T.Color();
  const S={T,cv,ren,sc,cam,U,CRE:[],props:[],fly:[],bits:[],W:null,w:1,h:1,t:0,day:1,dayT:1,pad:{t:0,b:0},view:{x:32,y:7,z:34,yaw:0,pitch:.6,dist:50},to:null,lock:0,walk:null,lim:{d0:5,d1:78}};
  /* clouds */
  {let k=0;const put=(x,y,z,a,b,c)=>{mt.makeScale(a,b,c);mt.setPosition(x,y,z);clouds.setMatrixAt(k,mt);clouds.setColorAt(k++,c3.setRGB(1,1,1))};for(let i=0;i<11;i++){const a=i*2.399,r=54+hash(i,1,2)*52,x=Math.cos(a)*r,z=Math.sin(a)*r,y=27+hash(i,3,1)*13,s=2.600+hash(i,5,5)*2.400;put(x,y,z,s*3.200,s*1.100,s*1.700);put(x+s*.3,y+s*.75,z,s*1.700,s*1,s*1.200);put(x-s*1.300,y+s*.4,z+s*.2,s*1.100,s*.8,s*1);put(x+s*1.500,y+s*.2,z-s*.3,s*1.300,s*.8,s*1.300)}clouds.count=k;clouds.instanceMatrix.needsUpdate=clouds.instanceColor.needsUpdate=true}
  /* chunks */
  const chunks=new Map();const geo=q=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));g.setAttribute('col',new T.Float32BufferAttribute(q.c,4));g.setIndex(q.i);return g};
  const build=k=>{const old=chunks.get(k);if(old)old.forEach(m=>{sc.remove(m);m.geometry.dispose()});const L=S.W.mesh(k),r=[];L.forEach((q,i)=>{if(!q.i.length)return;const m=new T.Mesh(geo(q),i?mT:mO);m.matrixAutoUpdate=false;if(i)m.renderOrder=2;sc.add(m);r.push(m)});chunks.set(k,r)};
  S.setWorld=(W,seaY,isl)=>{chunks.forEach(r=>r.forEach(m=>{sc.remove(m);m.geometry.dispose()}));chunks.clear();S.W=W;W.all();sea.position.y=seaY;clouds.position.set(W.nx/2,0,W.nz/2);if(isl)U.uI.value.set(...isl);S.flush()};
  S.flush=()=>{if(!S.W)return;for(const k of S.W.dirty)build(k);S.W.dirty.clear()};
  /* instanced helpers */
  let nb=0;const box=(x,y,z,a,b,c,col,rx=0,ry=0,rz=0,gl=0)=>{if(nb>=NB)return;if(rx||ry||rz){eu.set(rx,ry,rz);q4.setFromEuler(eu);mt.compose(v3.set(x,y,z),q4,sv.set(a,b,c))}else{mt.makeScale(a,b,c);mt.setPosition(x,y,z)}setB(col,gl)};
  const sv=new T.Vector3(),cc={},colr=h=>cc[h]||(cc[h]=F3(h)),setB=(col,gl)=>{mt.toArray(boxes.instanceMatrix.array,nb*16);const c=colr(col),a=boxes.instanceColor.array,k=gl?1.02:0;a[nb*3]=c[0]+k;a[nb*3+1]=c[1]+(gl?1:0);a[nb*3+2]=c[2]+(gl?1:0);nb++};S.box=box;
  const pv=new T.Matrix4();
  const drawC=c=>{const D=CR[c.k],s=D.s*(c.sc||1)*(c.k==='be'?1:1.300),sq=c.sq||0;eu.set(c.rx||0,c.yaw,0);q4.setFromEuler(eu);mb.compose(v3.set(c.x,c.y+(c.up||0),c.z),q4,sv.set(s*(1+sq*.22),s*(1-sq*.26),s*(1+sq*.22)));const w=Math.sin(c.ph)*(c.mv||0);
    for(const p of D.p){const j=p[7];let J=j&&D.j&&D.j[j],ang=0,ax=0;if(j){if(j==='l1'||j==='l2'){J=J||[p[0],p[1]*2,p[2]];ang=w*.75*(j==='l1'?1:-1)}else if(j==='hd')ang=Math.sin(S.t*1.6+c.id)*.05+(c.nod||0);else if(j==='tl'){ax=1;ang=Math.sin(S.t*(c.k==='ca'?9:4)+c.id)*.35}else if(j==='tk')ang=Math.sin(S.t*1.3+c.id)*.3;else if(j==='w1'||j==='w2'){ax=D.fly||c.k==='vit'?2:0;ang=D.fly?Math.sin(S.t*13+c.id)*.95*(j==='w1'?-1:1):c.k==='vit'?(c.flap||0)*Math.sin(S.t*26)*(j==='w1'?-1:1):(c.wave?-2.500+Math.sin(S.t*11)*.4*(j==='w1'?1:-1):w*.8*(j==='w1'?-1:1))}}
      const col=p[6]==='$'?c.c||'#ff8f3a':p[6];if(J&&ang){eu.set(ax===0?ang:0,ax===1?ang:0,ax===2?ang:0);q4.setFromEuler(eu);pv.compose(v3.set(J[0],J[1],J[2]),q4,sv.set(1,1,1));ma.makeTranslation(p[0]-J[0],p[1]-J[1],p[2]-J[2]);pv.multiply(ma)}else pv.makeTranslation(p[0],p[1],p[2]);ma.makeScale(p[3],p[4],p[5]);mt.multiplyMatrices(mb,pv).multiply(ma);if(nb<NB)setB(col,0)}};
  const setK=(m,i,x,y,z,s,ry,t,st)=>{eu.set(ry*.7,ry,0);q4.setFromEuler(eu);mt.compose(v3.set(x,y,z),q4,sv.set(s,s,s));mt.toArray(m.instanceMatrix.array,i*16);const a=m.instanceColor.array;a[i*3]=t[0];a[i*3+1]=t[1];a[i*3+2]=st||0};
  const tiles=b=>{const t=B[b].t;return[Array.isArray(t[0])?t[0][0]:t[0],Array.isArray(t[1])?t[1][0]:t[1]]};S.tiles=tiles;
  /* a set of see-through blocks: L = [{x,y,z,t:[top,side],st,off}] */
  S.setGhost=(L,spread=0)=>{S.gL=L;const n=Math.min(420,L.length);for(let i=0;i<n;i++){const q=L[i];setK(ghost,i,q.x+.5+(q.dx||0)*spread,q.y+.5+(q.dy||0)*spread,q.z+.5+(q.dz||0)*spread,(q.s||.985),0,q.t||[TI.ghost,TI.ghost],q.st)}ghost.count=n;ghost.instanceMatrix.needsUpdate=ghost.instanceColor.needsUpdate=true};S.setGhost([]);
  /* small picture in a corner: the plan turns slowly while the child digs */
  const sc2=new T.Scene(),cam2=new T.PerspectiveCamera(34,1,.3,100);S.pip=null;
  S.spray=(x,y,z,c,n=10,v=3.200)=>{for(let i=0;i<n;i++)if(S.bits.length<420)S.bits.push({x:x+R(-.35,.35),y:y+R(-.35,.35),z:z+R(-.35,.35),vx:R(-1,1)*v,vy:R(.4,1.5)*v,vz:R(-1,1)*v,s:R(.1,.24),c:Array.isArray(c)?PK(c):c,l:0,t:R(.5,1),g:14,a:R(0,6),gl:0})};
  S.fire=(x,y,z)=>{const c=[['#ff4f58','#ffd23f'],['#4de3d2','#fff'],['#ff8fc0','#9b6bff'],['#ffb02e','#fff6c8'],['#3f9bff','#8be36b']][RI(0,4)];for(let i=0;i<54;i++){const a=Math.acos(R(-1,1)),b=R(0,TAU),v=R(6,8.500);if(S.bits.length<420)S.bits.push({x,y,z,vx:Math.sin(a)*Math.cos(b)*v,vy:Math.cos(a)*v,vz:Math.sin(a)*Math.sin(b)*v,s:R(.22,.36),c:PK(c),l:0,t:R(.9,1.5),g:4,a:R(0,6),gl:1,dr:1.600})}};
  /* send a block through the air */
  S.toss=(b,from,to,dur,wait,cb)=>{if(S.fly.length>=258){cb&&setTimeout(cb,wait*1000);return}S.fly.push({t:tiles(b),f:from,g:to,d:dur,w:wait||0,l:0,cb,h:2+Math.hypot(to[0]-from[0],to[2]-from[2])*.16,r:R(3,7)})};
  /* creatures */
  let ids=0;S.add=(k,x,z,x2={})=>{const c=Object.assign({k,x,z,y:0,yaw:R(0,6),ph:0,mv:0,tm:R(0,2),id:++ids,vy:0,hx:x,hz:z,rad:7},x2);const g=S.W.top(x,z);c.y=g+1;S.CRE.push(c);return c};
  const wetAt=(x,y,z)=>{const b=S.W.at(x|0,y|0,z|0);return!!b&&!!B[b].wa};
  const live=(c,dt)=>{const D=CR[c.k];c.sq=Math.max(0,(c.sq||0)-dt*3);c.flap=Math.max(0,(c.flap||0)-dt);c.wave=Math.max(0,(c.wave||0)-dt);if(c.hold)return;
    if(D.fly){c.tm-=dt;if(c.tm<0){c.tm=R(1.5,4);c.gx=c.hx+R(-1,1)*c.rad;c.gz=c.hz+R(-1,1)*c.rad;c.gy=Math.max(6,S.W.top(c.gx,c.gz))+R(1.500,4)}c.y+=((c.gy||c.y)-c.y)*dt*.7+Math.sin(S.t*6+c.id)*dt*.5;const dx=(c.gx||c.x)-c.x,dz=(c.gz||c.z)-c.z;c.x+=dx*dt*.55;c.z+=dz*dt*.55;c.yaw+=ang(Math.atan2(dx,dz)-c.yaw)*dt*3;return}
    if(D.swim){c.tm-=dt;if(c.tm<0){c.tm=R(2,5);c.go=R(0,TAU)}c.yaw+=ang((c.go||0)-c.yaw)*dt*2;const nx=c.x+Math.sin(c.yaw)*dt*1.2,nz=c.z+Math.cos(c.yaw)*dt*1.2;if(wetAt(nx,c.y,nz)){c.x=nx;c.z=nz}else{c.go=c.yaw+Math.PI*.8;c.yaw+=dt*4}return}
    c.tm-=dt;if(c.tm<0){if(c.st){c.st=0;c.tm=R(1,3.500)}else{c.st=1;c.tm=R(1.200,3.500);const far=Math.hypot(c.x-c.hx,c.z-c.hz)>c.rad;c.go=far?Math.atan2(c.hx-c.x,c.hz-c.z)+R(-.4,.4):R(0,TAU);
      if(D.wt&&!far)for(let i=0;i<10;i++){const a=R(0,TAU),e=R(1,6),y=S.W.top(c.x+Math.sin(a)*e,c.z+Math.cos(a)*e);if(wetAt(c.x+Math.sin(a)*e,y+1,c.z+Math.cos(a)*e)){c.go=a;break}}}}
    let sp=c.st&&!c.stop?(D.sl||1)*1.150:0;c.mv+=((sp?1:0)-c.mv)*Math.min(1,dt*8);if(sp){c.yaw+=ang(c.go-c.yaw)*Math.min(1,dt*5);const nx=c.x+Math.sin(c.yaw)*sp*dt,nz=c.z+Math.cos(c.yaw)*sp*dt,lx=c.x+Math.sin(c.yaw)*.6,lz=c.z+Math.cos(c.yaw)*.6,g=S.W.top(lx,lz,(c.y|0)+3),wt=wetAt(lx,g+1,lz);
      if(g<0||g+1>c.y+1.300||g+1<c.y-1.600||(wt&&!D.wt)||lx<1||lz<1||lx>S.W.nx-1||lz>S.W.nz-1||c.area&&(lx<c.area[0]||lz<c.area[1]||lx>c.area[2]||lz>c.area[3])){c.go=c.yaw+R(1.500,4);c.tm=Math.min(c.tm,.5)}else{c.x=nx;c.z=nz}c.ph+=dt*9*(D.sl||1)}
    let g=S.W.top(c.x,c.z,(c.y|0)+3)+1;if(D.wt&&wetAt(c.x,g,c.z)){let y=g;while(wetAt(c.x,y,c.z))y++;g=y-.32;c.float=1}else c.float=0;
    c.vy-=22*dt;c.y+=c.vy*dt;if(c.y<=g){if(c.vy<-9)c.sq=1;const lo=S.W.at(c.x|0,g-1,c.z|0);if(lo===BI.lo){c.vy=12;c.sq=1;S.onSpring&&S.onSpring(c)}else{c.vy=0;c.y+=(g-c.y)*Math.min(1,dt*14);if(c.y<g-.02&&D.hop===undefined){}else if(D.hop&&sp&&Math.random()<dt*3)c.vy=4.200}if(g-c.y>.6)c.y=g-.6}};
  const ang=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a};S.ang=ang;
  S.hop=c=>{c.vy=8;c.y+=.05;c.sq=.6;c.flap=1.200;c.wave=1.400};
  S.pickC=(x,y)=>{let b=null,bd=44;for(const c of S.CRE){if(c.k==='be')continue;const p=S.xy(c.x,c.y+.5*CR[c.k].s*(c.sc||1),c.z);if(p[2]>1)continue;const e=Math.hypot(p[0]-x,p[1]-y),r=CL(S.h*.9*CR[c.k].s*(c.sc||1)/Math.max(4,p[3])*.8,20,90);if(e<r&&p[3]<(bd===44?1e9:b.z0)){b={c,z0:p[3]};bd=e}}return b&&b.c};
  /* ---------- the child walks around ---------- */
  let face=null;S.setFace=url=>{if(!url)return;const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');rr(g,0,0,128,128,20);g.clip();g.fillStyle='#fff3da';g.fillRect(0,0,128,128);const k=Math.max(128/i.naturalWidth,128/i.naturalHeight);g.drawImage(i,64-i.naturalWidth*k/2,64-i.naturalHeight*k/2,i.naturalWidth*k,i.naturalHeight*k);const t=new T.CanvasTexture(c);face=new T.Mesh(new T.PlaneGeometry(.76,.76),new T.MeshBasicMaterial({map:t}));face.visible=false;sc.add(face)};i.src=url};
  S.walkOn=(x,z)=>{const g=S.W.top(x,z);S.walk={x:x+.5,y:g+1.500,z:z+.5,vy:0,yaw:Math.PI,jx:0,jy:0,jump:0,on:0};S.me=S.add('be',x+.5,z+.5,{hold:1});S.lock=0;S.to=null;S.view.dist=8.500;S.view.pitch=.42;return S.walk};
  S.walkOff=()=>{if(!S.walk)return;S.CRE.splice(S.CRE.indexOf(S.me),1);S.walk=null;if(face)face.visible=false};
  const hitB=(x,y,z)=>{const r=.29,h=1.700;for(let Y=Math.floor(y+.001);Y<=Math.floor(y+h);Y++)for(let X=Math.floor(x-r);X<=Math.floor(x+r);X++)for(let Z=Math.floor(z-r);Z<=Math.floor(z+r);Z++)if(S.W.solid(X,Y,Z))return true;return false};
  const walk=dt=>{const w=S.walk,m=S.me,l=Math.min(1,Math.hypot(w.jx,w.jy)),wet=wetAt(w.x,w.y+.5,w.z)||w.y<sea.position.y-.4;if(l>.08){const a=Math.atan2(w.jx,w.jy)+S.view.yaw,v=4.800*l*(wet?.6:1),dx=Math.sin(a)*v*dt,dz=Math.cos(a)*v*dt;m.yaw+=ang(a-m.yaw)*Math.min(1,dt*12);let blk=0;if(!hitB(w.x+dx,w.y,w.z))w.x+=dx;else blk=1;if(!hitB(w.x,w.y,w.z+dz))w.z+=dz;else blk=1;if(blk&&w.on&&!hitB(w.x+dx*3,w.y+1.050,w.z+dz*3)){w.vy=7.600;w.on=0}m.ph+=dt*11*l}m.mv+=((l>.08?1:0)-m.mv)*Math.min(1,dt*10);
    if(wet){w.vy+=(((w.jump||w.y<sea.position.y-1)?3:-.6)-w.vy)*Math.min(1,dt*5)}else w.vy-=24*dt;if(w.jump&&w.on){w.vy=9;w.on=0;S.onJump&&S.onJump()}w.vy=Math.max(-22,w.vy);let ny=w.y+w.vy*dt;if(hitB(w.x,ny,w.z)){if(w.vy<0){ny=Math.floor(ny+.001)+1;for(let i=0;i<3&&hitB(w.x,ny,w.z);i++)ny+=1;if(!w.on&&w.vy<-6)m.sq=.7;w.on=1;w.vy=0;if(S.W.at(w.x|0,Math.round(ny)-1,w.z|0)===BI.lo){w.vy=15;w.on=0;m.sq=1;S.onSpring&&S.onSpring(m)}}else{ny=w.y;w.vy=0}}else w.on=0;w.y=ny;
    w.x=CL(w.x,-3,S.W.nx+3);w.z=CL(w.z,-3,S.W.nz+3);if(w.y<sea.position.y-6)w.y=sea.position.y;m.x=w.x;m.y=w.y;m.z=w.z;m.sq=Math.max(0,(m.sq||0)-dt*4);const V=S.view;V.x+=(w.x-V.x)*Math.min(1,dt*12);V.y+=(w.y+1.500-V.y)*Math.min(1,dt*8);V.z+=(w.z-V.z)*Math.min(1,dt*12);
    if(l>.3&&!S.touchT)V.yaw+=ang(m.yaw+Math.PI-V.yaw)*Math.min(1,dt*.7)*(Math.cos(ang(m.yaw+Math.PI-V.yaw))>-.6?1:0)};
  /* ---------- camera ---------- */
  /* f: centre x,y,z and the width and height that must fit */
  S.fit=f=>{const th=Math.tan(cam.fov*Math.PI/360),use=Math.max(.35,(S.h-S.pad.t-S.pad.b)/S.h),d=Math.max((f.h||6)/2/(th*use),(f.w||6)/2/(th*S.w/S.h))*1.120+(f.d||0);return{x:f.x,y:f.y,z:f.z,yaw:f.yaw||0,pitch:f.pitch===undefined?.5:f.pitch,dist:CL(d,S.lim.d0,S.lim.d1)}};
  S.go=(f,dur=1.300,cb)=>{const a=Object.assign({},S.view),b=S.fit(f);b.yaw=a.yaw+ang(b.yaw-a.yaw);S.to={a,b,l:0,d:o.still?.01:dur,cb,f}};
  S.jumpTo=f=>{S.view=S.fit(f);S.to=null};
  const place=()=>{const V=S.view,cp=Math.cos(V.pitch);cam.position.set(V.x+Math.sin(V.yaw)*cp*V.dist,V.y+Math.sin(V.pitch)*V.dist,V.z+Math.cos(V.yaw)*cp*V.dist);if(S.W){let k=V.dist;if(S.walk){v3.set(cam.position.x-V.x,cam.position.y-V.y,cam.position.z-V.z).normalize();const h=S.W.ray({x:V.x,y:V.y,z:V.z},v3,V.dist);if(h&&h.t<V.dist)k=Math.max(1.600,h.t-.35);cam.position.set(V.x+v3.x*k,V.y+v3.y*k,V.z+v3.z*k)}else{const g=S.W.top(cam.position.x,cam.position.z)+1.500;if(cam.position.y<g)cam.position.y=g}if(cam.position.y<sea.position.y+1)cam.position.y=sea.position.y+1}cam.lookAt(V.x,V.y,V.z);cam.updateMatrixWorld()};
  S.xy=(x,y,z)=>{v3.set(x,y,z);const d=cam.position.distanceTo(v3);v3.project(cam);return[(v3.x*.5+.5)*S.w,(-v3.y*.5+.5)*S.h,v3.z,d]};
  S.ray=(px,py)=>{v3.set(px/S.w*2-1,-(py/S.h)*2+1,.5).unproject(cam).sub(cam.position).normalize();return{o:cam.position.clone(),v:v3.clone()}};
  S.hit=(px,py,wat)=>{const r=S.ray(px,py);return S.W.ray(r.o,r.v,170,wat)};
  /* ---------- size, step, draw ---------- */
  let pr=Math.min(2,window.devicePixelRatio||1),slow=0,cnt=0;S.perf={ms:0,n:0,max:0};
  S.size=(w,h)=>{S.w=w;S.h=h;ren.setPixelRatio(pr);ren.setSize(w,h,false);S.lens()};
  S.lens=()=>{cam.aspect=S.w/S.h;cam.fov=S.w<S.h?50:42;const y=(S.pad.b-S.pad.t)/2;cam.setViewOffset(S.w,S.h,0,y,S.w,S.h);cam.updateProjectionMatrix()};
  S.setPad=(t,b)=>{S.pad={t,b};S.lens()};
  S.step=(dt,raw)=>{const t0=performance.now();S.t+=dt;U.uT.value=S.t;S.day+=(S.dayT-S.day)*Math.min(1,dt*1.600);U.uDay.value=S.day;U.uFogC.value.setRGB(LP(.2,.74,S.day),LP(.22,.92,S.day),LP(.5,1,S.day));
    if(S.to){const q=S.to;q.l=Math.min(1,q.l+dt/q.d);const k=q.l*q.l*(3-2*q.l),V=S.view;for(const n of['x','y','z','yaw','pitch','dist'])V[n]=LP(q.a[n],q.b[n],k);V.dist+=Math.sin(Math.PI*k)*Math.hypot(q.a.x-q.b.x,q.a.z-q.b.z)*.16;if(q.l>=1){const cb=q.cb;S.to=null;cb&&cb()}}
    if(S.spin&&!S.to)S.view.yaw+=dt*S.spin;
    if(S.walk)walk(dt);clouds.rotation.y+=dt*.006;nb=0;for(const c of S.CRE){live(c,dt);drawC(c)}for(const p of S.props)(PROP[p.k]||p.draw)(p,box,S.t,dt);
    S.bits=S.bits.filter(b=>{b.l+=dt;if(b.l>b.t)return false;const f=b.dr?Math.exp(-b.dr*dt):1;b.vx*=f;b.vy=b.vy*f-b.g*dt;b.vz*=f;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;const s=b.s*(1-Math.pow(b.l/b.t,3));box(b.x,b.y,b.z,s,s,s,b.c,b.a+b.l*5,b.a,0,b.gl);return true});
    if(S.extra)S.extra(box,dt);
    if(face){const m=S.me;if(S.walk&&m){face.visible=true;const s=Math.sin(m.yaw),c=Math.cos(m.yaw),q=m.sq||0;face.position.set(m.x+s*.385*(1+q*.22),m.y+1.500*(1-q*.26),m.z+c*.385*(1+q*.22));face.rotation.set(0,m.yaw,0);const l=LP(.55,1,S.day);face.material.color.setRGB(l,l,LP(.85,1,S.day))}else face.visible=false}
    boxes.count=nb;boxes.instanceMatrix.needsUpdate=boxes.instanceColor.needsUpdate=true;
    let nf=0;const F=S.fly;S.fly=[];const keep=[];for(const f of F){if(f.w>0){f.w-=dt;if(f.w>0){keep.push(f);continue}}f.l+=dt/f.d;if(f.l>=1){f.cb&&f.cb();continue}const k=f.l,e=k*k*(3-2*k);setK(flyM,nf++,LP(f.f[0],f.g[0],e),LP(f.f[1],f.g[1],e)+Math.sin(Math.PI*k)*f.h,LP(f.f[2],f.g[2],e),.96,(1-k)*f.r*.6,f.t,0);keep.push(f)}S.fly=keep.concat(S.fly);flyM.count=nf;flyM.instanceMatrix.needsUpdate=flyM.instanceColor.needsUpdate=true;
    let n=0;for(const k of S.W.dirty){S.W.dirty.delete(k);build(k);if(++n>=3)break}
    place();ghost.visible=!S.pip;ren.setViewport(0,0,S.w,S.h);ren.setScissorTest(false);ren.clear();ren.render(sc,cam);
    if(S.pip&&ghost.count){const q=S.pip,h=S.h;ren.setScissorTest(true);ren.setScissor(q.x,h-q.y-q.h,q.w,q.h);ren.setViewport(q.x,h-q.y-q.h,q.w,q.h);ren.setClearColor(0xe9f6ff,1);ren.clear();const f0=U.uFog.value.x,f1=U.uFog.value.y;U.uFog.value.set(900,1000);ghost.visible=true;sc.remove(ghost);sc2.add(ghost);const a=q.yaw+Math.sin(S.t*.7)*.5,r=q.r;cam2.position.set(q.cx+Math.sin(a)*r*.9,q.cy+r*q.el,q.cz+Math.cos(a)*r*.9);cam2.aspect=q.w/q.h;cam2.updateProjectionMatrix();cam2.lookAt(q.cx,q.cy,q.cz);ren.render(sc2,cam2);sc2.remove(ghost);sc.add(ghost);U.uFog.value.set(f0,f1);ren.setScissorTest(false)}
    /* a slow device gets fewer pixels, never fewer blocks */
    const ms=performance.now()-t0;S.perf.n++;S.perf.ms+=ms;S.perf.max=Math.max(S.perf.max,ms);if(raw<.2){slow+=raw;if(++cnt===45){if(slow/45>.0215&&pr>1){pr=Math.max(1,pr-.35);ren.setPixelRatio(pr);ren.setSize(S.w,S.h,false)}cnt=slow=0}}};
  S.pr=()=>pr;
  /* a still picture of one thing, for the shelves */
  S.thumb=(fn,size=132,yaw=.6)=>{const W0=S.W,c=document.createElement('canvas');c.width=c.height=size;const s2=new T.Scene(),cm=new T.PerspectiveCamera(30,1,.1,200),d0=U.uDay.value,f0=[U.uFog.value.x,U.uFog.value.y];U.uDay.value=1;U.uFog.value.set(900,1000);const r=fn(s2);cm.position.set(r[0]+Math.sin(yaw)*r[3]*2.700,r[1]+r[3]*1.500,r[2]+Math.cos(yaw)*r[3]*2.700);cm.lookAt(r[0],r[1],r[2]);
    const p0=ren.getPixelRatio();ren.setPixelRatio(1);ren.setSize(Math.max(size,S.w),Math.max(size,S.h),false);ren.setScissorTest(true);ren.setScissor(0,0,size,size);ren.setViewport(0,0,size,size);ren.setClearColor(0xeaf5ff,1);ren.clear();ren.render(s2,cm);c.getContext('2d').drawImage(cv,0,cv.height-size,size,size,0,0,size,size);ren.setScissorTest(false);ren.setPixelRatio(p0);ren.setSize(S.w,S.h,false);U.uDay.value=d0;U.uFog.value.set(...f0);r[4]&&r[4]();S.W=W0;return c};
  S.thumbC=(k,col)=>S.thumb(s2=>{const m=new T.InstancedMesh(cham,mB,40);m.frustumCulled=false;const D=CR[k];D.p.forEach((p,i)=>{mt.makeScale(p[3],p[4],p[5]);mt.setPosition(p[0],p[1],p[2]);m.setMatrixAt(i,mt);const c=F3(p[6]==='$'?col||'#ff8f3a':p[6]);m.setColorAt(i,c3.setRGB(...c))});m.count=D.p.length;s2.add(m);let lo=9,hi=-9;D.p.forEach(p=>{lo=Math.min(lo,p[1]-p[4]/2);hi=Math.max(hi,p[1]+p[4]/2)});return[0,(lo+hi)/2,.1,Math.max(.95,(hi-lo)*.86)]});
  S.thumbW=W2=>S.thumb(s2=>{W2.all();const ms=[];for(const k of W2.dirty)W2.mesh(k).forEach((q,i)=>{if(q.i.length){const m=new T.Mesh(geo(q),i?mT:mO);if(i)m.renderOrder=2;s2.add(m);ms.push(m)}});let a=[99,99,99],b=[0,0,0];for(let y=0;y<W2.ny;y++)for(let z=0;z<W2.nz;z++)for(let x=0;x<W2.nx;x++)if(W2.at(x,y,z)){[x,y,z].forEach((v,i)=>{a[i]=Math.min(a[i],v);b[i]=Math.max(b[i],v+1)})}return[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,Math.max(1.050,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*.62),()=>ms.forEach(m=>m.geometry.dispose())]});
  S.dispose=()=>{chunks.forEach(r=>r.forEach(m=>m.geometry.dispose()));[cube,cham,seaG].forEach(g=>g.dispose());[mO,mT,mB,mK,mG,sky.material,sea.material].forEach(m=>m.dispose());tex.dispose();ren.dispose();try{ren.forceContextLoss()}catch(e){}cv.remove()};
  return S}
return{B,BI,TI,CR,World,Stage,atlas,CL,LP,R,RI,PK,TAU,hash,F3,COL}})();
