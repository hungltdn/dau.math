/* The block world's door: the "Khối vuông" map style, and a loader that fetches the world itself only when a child opens it. */
window.ddKhoi=(()=>{
let on=false,job=null;const js=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=s;e.onload=ok;e.onerror=()=>{e.remove();no(s)};document.head.appendChild(e)});
const load=()=>job||(job=(async()=>{/* the map may already be fetching the same 3D file */for(let i=0;!window.THREE&&window.__m3&&i<80;i++)await new Promise(r=>setTimeout(r,100));if(!window.THREE)await js('g3d.min.js');if(!window.ddKE)await js('khoi-engine.js');if(!window.ddKP)await js('khoi-play.js')})().catch(e=>{job=null;throw e}));
async function open(mode,api){if(on)return;on=true;const c=api.closed;api.closed=()=>{on=false;c&&c()};try{await load();ddKP.open(mode,api)}catch(e){console.warn('khoi',e&&e.stack||e);on=false;api.fail&&api.fail()}}
/* map style: everything on the map becomes chunky blocks. k is the kit that makeMap3D shares */
function theme(k){if(!k||k.TH.khoi)return;const{P:p,TH,HAT,G:g,M:m,add}=k,b=(w,c,x,y,z,a,h,d,o)=>add(w,g.box,m(c,o),x,y,z,a,h===undefined?a:h,d===undefined?a:d);
  const eye=(w,x,y,z,s=2.400)=>[-1,1].forEach(q=>{b(w,'#2b2030',q*x,y,z,s,s*1.300,1.200);b(w,'#ffffff',q*x+.7,y+s*.7,z+.6,s*.42,s*.42,1)});
  Object.assign(p,{
    kcay(w){b(w,'#a8703f',0,0,0,9,20,9);b(w,'#4fbf5f',0,17,0,34,16,34);b(w,'#5fd06c',0,32,0,24,11,24);b(w,'#7fe07c',0,42,0,13,8,13);b(w,'#ff5f58',-10,21,16.500,5);b(w,'#ff5f58',9,27,16.500,5);b(w,'#ffd23f',2,37,11.500,4);w.userData.sway=.02},
    kdao(w){b(w,'#8a5729',0,0,0,8,18,8);b(w,'#ff9fc4',0,15,0,32,14,32);b(w,'#ffb6d2',3,28,-1,24,11,24);b(w,'#ffd6e6',-2,38,1,13,8,13);w.userData.sway=.02},
    kthong(w){b(w,'#8a5729',0,0,0,7,10,7);[[32,8,'#2fa562'],[24,18,'#38b56d'],[16,28,'#46c57a'],[8,38,'#5fd68c']].forEach(q=>b(w,q[2],0,q[1],0,q[0],10,q[0]));w.userData.sway=.02},
    knha(w){b(w,'#e8704c',0,0,0,40,24,30);b(w,'#fff0cf',0,8,.4,40.600,5,30.600);[[48,38],[38,29],[27,20],[15,11]].forEach((q,i)=>b(w,i%2?'#e85a50':'#d9483f',0,23+i*7,0,q[0],7.500,q[1]));b(w,'#8a5729',0,0,15,10,15,2);[-13,13].forEach(x=>b(w,'#9fe2ff',x,9,15,8,8,2));b(w,'#8d93ab',13,34,-4,7,16,7)},
    knui(w){[[62,12,'#c9a7c4'],[48,13,'#b3b9cf'],[34,13,'#c9a7c4'],[21,12,'#dfe4f2'],[10,9,'#ffffff']].reduce((y,q,i)=>{b(w,q[2],(i%2?1:-1)*2,y,(i%2?-1:1)*1.500,q[0],q[1],q[0]*.82);return y+q[1]-.6},0);b(w,'#4de3d2',20,14,17,6);b(w,'#ffc52e',-17,4,24,6)},
    ktrau(w){[[-10,7],[10,7],[-10,-7],[10,-7]].forEach(q=>b(w,'#59607f',q[0],0,q[1],6,10,6));b(w,'#6f7899',0,8,0,34,18,20);const h=new k.T.Group();h.position.set(18,17,0);h.rotation.y=Math.PI/2;b(h,'#6f7899',0,0,3,17,15,13);b(h,'#c7a8b8',0,0,10,13,7,4);[-1,1].forEach(q=>{b(h,'#f5e6c4',q*12,11,1,9,4,5);b(h,'#fff6de',q*16,13,1,4,9,5)});eye(h,5,8,9.200,3);w.add(h);w.userData.nod=h},
    kvit(v){const w=new k.T.Group();w.rotation.x=-0.35;w.position.y=4;v.add(w);[-4,4].forEach(x=>b(w,'#ff8f3a',x,0,2,5,3,8));b(w,'#ffffff',0,3,0,18,14,24);b(w,'#d9f0ff',-9.500,6,-1,2.500,8,14);b(w,'#d9f0ff',9.500,6,-1,2.500,8,14);b(w,'#ffffff',0,15,8,13,14,12);b(w,'#ff8f3a',0,17,16,10,4,8);eye(w,4,22,13.600,2.600);v.userData.bob=1},
    kcuc(v){const w=new k.T.Group();w.rotation.x=-0.62;w.position.y=4;v.add(w);[-6,6].forEach(x=>b(w,'#7a4a2a',x,0,1,7,4,9));b(w,'#ff8f3a',0,3,0,26,25,23);eye(w,6,16,11.400,4.400);b(w,'#8a2f2f',0,10,11.600,6,2,1);[-1,1].forEach(q=>b(w,'#ffb0a0',q*10,11,11.500,4,2.600,1));b(w,'#4a9a3f',0,27,0,2.500,7,2.500);b(w,'#6fd35f',-5,33,0,9,3,6);b(w,'#8be36b',5,35,0,9,3,6);v.userData.bob=1},
    kxep(w){b(w,'#3f9bff',-9,0,0,17);b(w,'#ffd23f',9,0,2,17);b(w,'#ff5f58',0,17,1,17);b(w,'#4fc25a',9,0,-16,15);w.userData.bob=1},
    khoa(w){[['#ff5f8a',-9,14,4],['#ffb02e',8,18,-2],['#9b6bff',0,11,11]].forEach(([c,x,h,z])=>{b(w,'#3fa64c',x,0,z,2.600,h,2.600);b(w,c,x,h,z,11,4,4);b(w,c,x,h,z,4,4,11);b(w,'#ffe27a',x,h+1,z,5)});w.userData.sway=.05},
    kden(w){b(w,'#a8703f',0,0,0,5,34,5);b(w,'#a8703f',7,31,0,18,4,4);b(w,'#ff5b45',13,27,0,12,3,12);b(w,'#ffd86b',13,15,0,11,13,11,{emissive:'#ffb02e',emissiveIntensity:.5});b(w,'#ff5b45',13,13,0,12,3,12)},
    kthuyen(w){b(w,'#d9483f',0,0,0,44,8,20);b(w,'#fff0cf',0,8,0,48,3,24);b(w,'#a8703f',-2,10,0,3,36,3);b(w,'#ffffff',9,16,0,18,8,2);b(w,'#ffffff',7,24,0,14,8,2);b(w,'#ffffff',5,32,0,10,8,2);b(w,'#ffd23f',-10,18,0,12,12,2);w.userData.float=1},
    kngoc(w){b(w,'#5a4bb8',0,0,0,22,8,20);[[0,22,'#4de3d2',9],[-8,13,'#8af3e6',7],[8,15,'#2fc7ba',7]].forEach(q=>b(w,q[2],q[0],6,q[0]?3:-2,q[3],q[1],q[3],{emissive:'#2fc7ba',emissiveIntensity:.25,roughness:.2}));w.userData.bob=1},
    kthap(w){for(let i=0;i<6;i++)b(w,i%2?'#ff4f58':'#ffffff',0,i*9,0,20-i*.8,9.500,20-i*.8);b(w,'#ffd86b',0,54,0,13,9,13,{emissive:'#ffb02e',emissiveIntensity:.6});b(w,'#d9483f',0,63,0,22,5,22);b(w,'#e85a50',0,68,0,12,5,12)},
    kten(w){[[-1,0],[1,0],[0,-1],[0,1]].forEach(q=>b(w,'#ff4f58',q[0]*11,2,q[1]*11,8,16,8));b(w,'#ffffff',0,6,0,16,34,16);b(w,'#ff4f58',0,40,0,12,8,12);b(w,'#ff4f58',0,48,0,6,7,6);b(w,'#3f9bff',0,24,8,8,8,2);b(w,'#ffb02e',0,0,0,9,7,9,{emissive:'#ff8a1f',emissiveIntensity:.5});w.userData.bob=1},
    kmay(w){b(w,'#ffffff',0,32,0,38,12,20);b(w,'#ffffff',-4,42,0,20,10,15);b(w,'#eaf6ff',14,38,2,16,9,13);w.userData.drift=1}
  });
  TH.khoi={kind:(t,h)=>({xtree:['kcay','kdao','kthong'][h%3],tree:'kcay',snowman:['kcuc','ktrau','kxep'][h%3],gift:'kxep',rice:'khoa',hay:'ktrau',bamboo:h%2?'kthong':'khoa',bush:h%2?'khoa':'kcay',lantern:'kden',stall:'knha',basket:'kxep',mount:'knui',cloud:'kmay',palm:h%2?'kcay':'kdao',boat:'kthuyen',shell:'kvit',fruit:'kdao',ice:'kngoc',planet:'kngoc',star:'kcuc',rocketd:'kten'})[t]||t,
    patch:['#a5e66e','#79c94a'],fall:[2,.35,'#ffd23f','#8be36b','#7cc4ff'],trees:['kcay','kdao','kthong'],lm:{0:'knha',1:'knui',2:'knha',3:'knui',4:'kthap',5:'kcay',6:'kngoc',7:'kten'},
    z:[['#a8e070','#57ad3f'],['#7fd9a4','#2c8a63'],['#ffd08a','#e07a3c'],['#c6ccff','#6f78dc'],['#97e4f7','#1f93c4'],['#ffc9dd','#dd5a8c'],['#cdeeff','#4b97d6'],['#c9bcff','#5545b4']]};
  HAT.khoi=w=>{[['#4fc25a',0,17,6],['#ffd23f',5,11,6],['#ff5f58',10,6,6]].forEach(q=>b(w,q[0],0,q[1],0,q[2],q[3],q[2]))}}
return{open,load,theme,get isOpen(){return on}}})();
