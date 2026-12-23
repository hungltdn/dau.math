/* One universe for the space land.
   The planets (makeSolar3D in g3d.min.js) and the galaxies drawn here share one space: a solar unit is KS galaxy units and the Sun
   sits at HOME. The planets are drawn over the galaxies from the same eye, so flying out or in is one move with no cut.
   1 galaxy unit is about 1000 light years. Distances in the Milky Way are true, sizes of the nebulae are blown up so a child can see them.
   ctx: {THREE, r: renderer, g: planet scene, x: planet camera (always kept at the pose the planets view would have),
         ship, flames, label(text,colour), glow: soft texture, noise: glsl, probe(i): model of a probe, size(): [w,h,dpr], s: options,
         landed(): back in the planets view, clean(on): hide planet-view extras} */
window.ddVuTru=ctx=>{
const E=ctx.THREE,R=ctx.r,S=ctx.s,lite=S.lite,still=S.still,TAU=Math.PI*2,V=(x,y,z)=>new E.Vector3(x||0,y||0,z||0);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},wrap=a=>{a=(a+Math.PI)%TAU;return(a<0?a+TAU:a)-Math.PI},ez=(r,dt)=>1-Math.exp(-r*dt);
/* the same universe on every visit */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},gs=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
const KS=2e-4,HOME=V(26,.4,9),bin=[],keep=o=>(bin.push(o),o);
const G=new E.Scene,C=new E.PerspectiveCamera(55,1,.003,6e3),SC=new E.PerspectiveCamera(55,1,.05,9e3),OS=new E.Scene,OC=new E.PerspectiveCamera(40,1,.1,200);
let W=1,H=1,D=1,time=0,quality=1;
const U={t:{value:0},px:{value:900},d:{value:1},cam:{value:V()}};
const tex=(n,f)=>{const t=keep(new E.Texture());const i=new Image();i.onload=()=>{t.image=i;t.anisotropy=4;t.needsUpdate=true;f&&f(t);fresh.push(t)};i.src=n+'.webp';return t},fresh=[];
const mat=o=>keep(new E.ShaderMaterial(Object.assign({transparent:true,depthWrite:false,premultipliedAlpha:true,blending:E.NormalBlending},o,{uniforms:Object.assign({t:U.t,px:U.px,d:U.d},o.uniforms)})));
const geo=at=>{const g=keep(new E.BufferGeometry);for(const k in at)g.setAttribute(k,new E.BufferAttribute(at[k][0],at[k][1]));return g};

/* ---------- where things are ---------- */
/* direction from the Sun by galactic longitude: 0 looks at the middle of the Milky Way */
const from=(l,d,y)=>{const a=l*Math.PI/180,c=[-.945,-.327],e=[.327,-.945];return V(HOME.x+d*(c[0]*Math.cos(a)+e[0]*Math.sin(a)),HOME.y+y,HOME.z+d*(c[1]*Math.cos(a)+e[1]*Math.sin(a)))};
const GAL=[
  {n:'mw',R:50,J:4,tw:2.15,tx:'vt-g0',at:V(),rot:[0,0,0],P:[[1,.8,.5],[.45,.64,1],[.78,.55,1],[1,.34,.64]],stars:lite?9e3:17e3,puff:lite?230:400,core:0xffd9a0},
  {n:'and',R:66,J:2,tw:2.6,tx:'vt-g1',at:V(-150,72,-190),rot:[1.05,.3,.5],P:[[1,.86,.6],[.36,.6,1],[.45,.9,1],[1,.42,.78]],stars:lite?5e3:9e3,puff:lite?180:320,core:0xffe2b0},
  {n:'tri',R:24,J:3,tw:1.9,tx:'vt-g2',at:V(-40,10,-262),rot:[.8,0,-.5],P:[[1,.94,.74],[.25,.92,.84],[.42,.72,1],[1,.45,.8]],stars:lite?2200:3800,puff:lite?80:150,core:0xe6fff0},
  {n:'lmc',R:11,blob:1,at:V(38,-34,42),rot:[0,0,0],P:[[1,.84,.92],[1,.5,.74],[.72,.6,1],[1,.4,.7]],stars:lite?900:1600,puff:44},
  {n:'smc',R:7,blob:1,at:V(16,-46,56),rot:[0,0,0],P:[[.9,.95,1],[.5,.84,1],[1,.62,.86],[1,.5,.8]],stars:lite?500:900,puff:24}];
GAL.forEach(g=>{g.o=new E.Group;g.o.position.copy(g.at);g.o.rotation.set(...g.rot);g.o.updateMatrixWorld(true);g.inv=g.o.matrixWorld.clone().invert();G.add(g.o)});
const inG=(k,r,a,y)=>V(Math.cos(a)*r*GAL[k].R,y,Math.sin(a)*r*GAL[k].R).applyMatrix4(GAL[k].o.matrixWorld);
const armA=(g,r,j)=>j/g.J*TAU+Math.log(r*9+1)*g.tw;
/* i: number kept in the child's profile (0 to 7 are old, never renumber). f: the thing itself, s: its size,
   a: [turn, height, distance] where the ship arrives, v: the best spot to stand, u: what to look at from there */
const ST=[
  {n:'voy',f:from(205,.95,.12),s:.09,a:[2.2,.12,.3],v:[2.75,.08,.2],probe:8},
  {n:'web',f:from(60,.8,.1),s:.07,a:[.7,.2,.26],v:[.2,.1,.17],probe:10},
  {n:'mw',f:V(),s:50,g:0,a:[.5,.72,112],v:[.86,.235,58],u:[-4,-3,-6]},
  {n:'bh',f:V(),s:1.7,g:0,a:[.4,.2,6.4],v:[.75,.115,3.5]},
  {n:'and',f:GAL[1].at,s:66,g:1,a:[.9,.5,128],v:[1.5,.62,84]},
  {n:'tri',f:GAL[2].at,s:24,g:2,a:[.3,.55,58],v:[.72,.5,36]},
  {n:'mag',f:GAL[3].at,s:11,g:3,a:[2.6,.1,38],v:[2.2,.2,21]},
  {n:'all',f:V(-55,14,-90),s:200,a:[.62,.42,330],v:[.62,.3,265]},
  {n:'tua',f:from(166,1.9,.5),s:.5,a:[2.4,.1,1.7],v:[2.05,.06,1.2]},
  {n:'ori',f:from(209,5.2,-.4),s:1.4,neb:0,a:[1.2,.12,4.2],v:[.95,.06,2.7]},
  {n:'pil',f:from(17,8.5,.5),s:1.8,neb:1,a:[2.0,.05,5],v:[1.72,-.02,3.3]},
  {n:'cra',f:from(184,7.6,.1),s:1.2,neb:2,a:[-.7,.16,3.5],v:[-.45,.07,2.5]},
  {n:'spi',f:V(41,-32.6,44),s:2.6,g:3,neb:3,a:[2.2,.12,7.8],v:[1.95,.05,5]},
  {n:'ngc',f:inG(2,.5,armA(GAL[2],.5,1),0),s:2.8,g:2,neb:4,a:[.9,.3,8.4],v:[.7,.16,5.4]},
  {n:'ain',f:inG(1,.4,2.2,1),s:9,g:1,a:[0,0,1],v:[0,0,1]}];
/* inside Andromeda: stand just over the bright ring and look across to its heart */
/* Andromeda leans away from us, so rise above its own disc */
ST[4].abs=[inG(1,1.5,1.35,92),GAL[1].at];ST[4].vabs=[inG(1,1.02,1.75,40),inG(1,.06,1.75,0)];
ST[14].abs=[inG(1,.86,2.25,17),inG(1,.12,2.2,2)];ST[14].vabs=[inG(1,.74,2.5,11),inG(1,.1,2.2,0)];ST[14].f=inG(1,.48,2.3,0);

/* ---------- things to draw, built bit by bit while the child is still among the planets ---------- */
const lump=(g,bar)=>{const R1=g.R;if(bar){const t=gs()*.62;return[t*R1,gs()*.09*R1+t*.16*R1,gs()*.13*R1]}if(!g.lp)g.lp=Array.from({length:9},(_,i)=>{const w=i*2.4,d=.3+.55*rnd();return[Math.cos(w)*d,(rnd()-.5)*.3,Math.sin(w)*d,.12+rnd()*.2]});const q=g.lp[Math.floor(rnd()*9)];return[(q[0]+gs()*q[3]*1.5)*R1,(q[1]+gs()*q[3])*R1,(q[2]+gs()*q[3]*1.5)*R1]};
const star4='float spk(vec2 q,float d){return max(0.,1.-abs(q.x*q.y)*260.)*(1.-smoothstep(.25,1.,d));}';
const galaxyStars=g=>{const n=g.stars,p=new Float32Array(n*3),c=new Float32Array(n*3),z=new Float32Array(n),P=g.P;
  for(let i=0;i<n;i++){let r,a,y,q,s;const u=rnd();
    if(g.blob){const b=lump(g,rnd()<.42);r=Math.hypot(b[0],b[2]);a=Math.atan2(b[2],b[0]);y=b[1];q=u<.25?P[2]:u<.6?P[1]:P[0];s=.5+rnd()*.9}
    else if(u<.24){r=Math.pow(rnd(),1.7)*g.R*.24;a=rnd()*TAU;y=gs()*g.R*.11*(1-r/g.R*3)*Math.min(1,.12+r/g.R*9);q=P[0];s=.5+rnd()*.8}
    else{r=(.08+.92*Math.pow(rnd(),.72))*g.R;const w=(.16+.3*r/g.R)*(rnd()<.24?2.6:1);a=armA(g,r/g.R,Math.floor(rnd()*g.J))+gs()*w;y=gs()*g.R*(.014+.075*rnd()*rnd());const v=rnd();q=v<.07?P[3]:v<.6?P[1]:P[2];s=(v<.07?1.2:.42)+Math.pow(rnd(),3)*1.3}
    p.set([Math.cos(a)*r,y,Math.sin(a)*r],i*3);const b=.45+.6*rnd();c.set([q[0]*b,q[1]*b,q[2]*b],i*3);z[i]=s*(g.R<30?1.25:1)}
  const m=new E.Points(geo({position:[p,3],c:[c,3],z:[z,1]}),mat({blending:E.AdditiveBlending,uniforms:{core:{value:1}},
    vertexShader:'attribute vec3 c;attribute float z;uniform float t,px,d,core;varying vec3 vC;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float q=length(m.xyz);float r=length(position);gl_PointSize=clamp(z*px*.17/q,1.15*d,15.*d);vC=c*smoothstep(.05,1.2,q)*(.8+.2*sin(t*(1.+z)+position.x*9.))*mix(core,1.,smoothstep(2.,14.,r));vC*=mix(.62,.85,smoothstep(8.,60.,q));gl_Position=projectionMatrix*m;}',
    fragmentShader:'precision mediump float;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*4.)*(1.-smoothstep(.8,1.,d));gl_FragColor=vec4(vC*a,1.);}'}));
  m.frustumCulled=false;m.renderOrder=5;g.o.add(m);g.sm=m.material};
const discMesh=g=>{const q=keep(new E.PlaneGeometry(g.R*2.12,g.R*2.12));q.rotateX(-Math.PI/2);
  const m=new E.Mesh(q,mat({side:E.DoubleSide,blending:E.AdditiveBlending,uniforms:{map:{value:tex(g.tx)},core:{value:1}},
    vertexShader:'varying vec2 vU;varying vec3 vV,vN;void main(){vU=uv;vec4 m=modelViewMatrix*vec4(position,1.);vV=m.xyz;vN=normalize(normalMatrix*vec3(0.,1.,0.));gl_Position=projectionMatrix*m;}',
    fragmentShader:`precision highp float;varying vec2 vU;varying vec3 vV,vN;uniform sampler2D map;uniform float core;void main(){float q=length(vV);vec3 c=texture2D(map,vU).rgb;float g=abs(dot(vN,vV))/q;float r=length(vU-.5)*2.;c*=smoothstep(${(g.R*.07).toFixed(2)},${(g.R*.42).toFixed(2)},q)*smoothstep(.0,.2,g)*mix(core,1.,smoothstep(.04,.3,r));gl_FragColor=vec4(c*1.12,1.);}`}));
  m.renderOrder=1;g.o.add(m);g.dm=m.material};
const may=tex('vt-may');
const puffs=g=>{const n=g.puff,P=g.P,cen=new Float32Array(n*12),cor=new Float32Array(n*12),c1=new Float32Array(n*12),c2=new Float32Array(n*12),inf=new Float32Array(n*12),ix=new Uint16Array(n*6),L=[];
  for(let i=0;i<n;i++){let r,a,y,s,dust=!g.blob&&rnd()<.24;
    if(g.blob){const b=lump(g,i%3===0);r=Math.hypot(b[0],b[2]);a=Math.atan2(b[2],b[0]);y=b[1];s=g.R*(.2+rnd()*.3)}
    else{r=.1+.86*Math.pow(rnd(),.8);a=armA(g,r,i%g.J)+(dust?-.3:.04)+gs()*.24;y=gs()*g.R*(dust?.012:.034);s=g.R*(dust?.075+rnd()*.07:.085+rnd()*.13);r*=g.R}
    const p=[Math.cos(a)*r,y,Math.sin(a)*r],k=dust?0:rnd(),q=dust?[.06,.03,.07]:k<.24?P[3]:k<.62?P[1]:P[2],q2=dust?[.2,.09,.08]:k<.24?[1,.72,.85]:k<.62?[.72,.9,1]:P[3],ce=dust?6+Math.floor(rnd()*2):Math.floor(rnd()*6),ro=rnd()*TAU;L.push(p);
    for(let j=0;j<4;j++){const o=(i*4+j)*3;cen.set(p,o);cor.set([j&1?1:-1,j&2?1:-1,ro],o);c1.set(q,o);c2.set(q2,o);inf.set([s,ce,dust?1:0],o)}
    ix.set([0,1,2,2,1,3].map(v=>v+i*4),i*6)}
  const q=geo({position:[cen,3],cor:[cor,3],c1:[c1,3],c2:[c2,3],inf:[inf,3]});q.setIndex(new E.BufferAttribute(ix,1));
  const m=new E.Mesh(q,mat({side:E.DoubleSide,uniforms:{map:{value:may},a:{value:1}},
    vertexShader:'attribute vec3 cor,c1,c2,inf;uniform float t;varying vec2 vU;varying vec3 vA,vB;varying float vF,vD;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float s=inf.x,q=-m.z;float a=cor.z+t*.012*(mod(inf.y,2.)<.5?1.:-1.);vec2 e=mat2(cos(a),sin(a),-sin(a),cos(a))*cor.xy;m.xy+=e*s;vF=smoothstep(s*.3,s*1.25,q)*mix(1.,inf.z>.5?0.:.34,smoothstep(inf.z>.5?12.:28.,inf.z>.5?55.:100.,q));vU=(vec2(mod(inf.y,4.),1.-floor(inf.y/4.))+.5+cor.xy*.488)*vec2(.25,.5);vA=c1;vB=c2;vD=inf.z;gl_Position=vF<.004?vec4(2.,2.,2.,1.):projectionMatrix*m;}',
    fragmentShader:'precision mediump float;varying vec2 vU;varying vec3 vA,vB;varying float vF,vD;uniform sampler2D map;uniform float a;void main(){float g=texture2D(map,vU).r;if(vD>.5){float k=g*vF*.62*a;gl_FragColor=vec4(mix(vA,vB,g)*k,k);}else{float k=g*vF*a;vec3 c=mix(vA,vB,g*g)*(.25+g*1.1);gl_FragColor=vec4(c*k*.5,k*.18);}}'}));
  m.frustumCulled=false;m.renderOrder=3;g.o.add(m);g.pf={m,ix,L,n,ord:L.map((_,i)=>i),dz:new Float32Array(n)};g.pm=m.material};
/* far clouds first, or dust would never hide what is behind it */
const sortPuffs=g=>{const f=g.pf;if(!f)return;const q=C.position.clone().applyMatrix4(g.inv),n=Math.floor(f.n*(quality<1?.6:1));f.L.forEach((p,i)=>f.dz[i]=(p[0]-q.x)**2+(p[1]-q.y)**2+(p[2]-q.z)**2);f.ord.sort((a,b)=>f.dz[b]-f.dz[a]);let o=0;f.ord.forEach(i=>{if(i<n)for(let j=0;j<6;j++)f.ix[o++]=i*4+[0,1,2,2,1,3][j]});f.m.geometry.index.array=f.ix;f.m.geometry.index.needsUpdate=true;f.m.geometry.setDrawRange(0,o)};
const coreGlow=g=>{const m=keep(new E.SpriteMaterial({map:ctx.glow,transparent:true,depthWrite:false,blending:E.AdditiveBlending,opacity:g.blob?.1:g.n==='and'?.28:.42,color:new E.Color(g.core||0xffc8e8)})),s=new E.Sprite(m);s.scale.setScalar(g.R*(g.blob?1.7:.62));s.renderOrder=2;g.o.add(s);g.gl=m;g.go=m.opacity};

/* a nebula is 8 slices, front to back: from any distance it has depth, and the ship can fly through it */
const NEB=[];const nebula=(st,k)=>{const n=8,p=new Float32Array(n*12),u=new Float32Array(n*8),w=new Float32Array(n*4),ix=[],s=st.s*1.18;
  for(let i=0;i<n;i++)for(let j=0;j<4;j++){const o=i*4+j,x=j&1,y=j>>1;p.set([(x*2-1)*s,(y*2-1)*s,(3.5-i)/7*s*1.05],o*3);u.set([(i%4+x*.996+.002)/4,(1-(i>>2)+y*.992+.004)/2],o*2);w[o]=i}
  for(let i=n-1;i>=0;i--)ix.push(...[0,1,2,2,1,3].map(v=>v+i*4));for(let i=0;i<n;i++)ix.push(...[0,1,2,2,1,3].map(v=>v+i*4));
  const q=geo({position:[p,3],uv:[u,2],w:[w,1]});q.setIndex(ix);
  const m=new E.Mesh(q,mat({side:E.DoubleSide,uniforms:{map:{value:tex('vt-n'+st.neb)},a:{value:0},s:{value:st.s}},
    vertexShader:'attribute float w;uniform float t,s;varying vec2 vU;varying float vF;void main(){vU=uv;vec3 q=position;q.x+=sin(t*.13+w*1.7)*s*.018;q.y+=cos(t*.11+w*2.3)*s*.018;vec4 m=modelViewMatrix*vec4(q,1.);vF=smoothstep(s*.05,s*.5,-m.z);gl_Position=projectionMatrix*m;}',
    fragmentShader:'precision mediump float;varying vec2 vU;varying float vF;uniform sampler2D map;uniform float a;void main(){vec4 c=texture2D(map,vU);float k=c.a*vF*a;gl_FragColor=vec4(c.rgb*k,k*.9);}'}));
  m.position.copy(st.f);m.frustumCulled=false;m.renderOrder=6;G.add(m);NEB.push({m,st,dir:0,q:new E.Quaternion,ready:0})};
const mq=new E.Matrix4,qa=new E.Quaternion,Y=V(0,1,0),v1=V(),v2=V(),v3=V();
const faceNeb=(o,dt)=>{const d=C.position.distanceTo(o.st.f),s=o.st.s;o.m.visible=d<s*6.4;if(!o.m.visible)return;v1.copy(C.position).sub(o.st.f).normalize();v2.set(0,0,1).applyQuaternion(o.m.quaternion);const sg=o.ready&&d<s*2.4&&v1.dot(v2)<0?-1:1;
  if(!o.ready||d>s*1.35){mq.lookAt(v3.copy(v1).multiplyScalar(sg),V(),Y);qa.setFromRotationMatrix(mq);o.ready&&d<s*5?o.m.quaternion.slerp(qa,ez(1.6,dt)):o.m.quaternion.copy(qa);o.ready=1}
  o.m.geometry.setDrawRange(v1.dot(v2)<0?48:0,48);o.m.material.uniforms.a.value=1-ss(s*3.7,s*6.3,d)};

/* bright stars with rays */
const BR=[];const bright=(p,s,c,f)=>BR.push([p,s,c,f||0]);
const brightStars=()=>{const sky=[[.6,.76,1],[1,.86,.62],[1,1,1],[1,.62,.42],[.7,.9,1]];
  /* the seven brightest of Tua Rua and their smaller sisters */
  const T=ST[8];[[0,0,1.25],[.16,.07,.95],[-.15,-.05,1],[-.24,.1,.85],[.02,.2,.85],[.13,-.15,.85],[.3,.0,.8],[-.1,.24,.6],[.27,.15,.6]].forEach(q=>bright([T.f.x+q[0]*.9,T.f.y+q[1]*.9,T.f.z+(rnd()-.5)*.22],q[2]*.056,[.42,.64,1]));for(let i=0;i<70;i++)bright([T.f.x+gs()*.5,T.f.y+gs()*.4,T.f.z+gs()*.5],.008+rnd()*.012,[.6,.78,1]);
  const O=ST[9].f;[[0,0],[.09,.05],[.05,-.08],[-.07,.04]].forEach(q=>bright([O.x+q[0],O.y+.12+q[1],O.z+q[0]*.4],.055,[.7,.85,1]));for(let i=0;i<60;i++)bright([O.x+gs()*1.1,O.y+gs()*.9,O.z+gs()*1.1],.02+rnd()*.03,PKC(sky));
  const L=ST[10].f;for(let i=0;i<60;i++)bright([L.x+gs()*1.9,L.y+gs()*1.5,L.z+gs()*1.9],.022+rnd()*rnd()*.07,PKC(sky));
  bright(ST[11].f.toArray(),.12,[.8,.92,1],7);for(let i=0;i<26;i++)bright([ST[11].f.x+gs()*1.4,ST[11].f.y+gs()*1.2,ST[11].f.z+gs()*1.4],.016+rnd()*.022,PKC(sky));
  const N=ST[12].f;for(let i=0;i<90;i++){const k=i<46?.32:1.9;bright([N.x+.1+gs()*k,N.y+.1+gs()*k,N.z+gs()*k],i<46?.03+rnd()*.05:.03+rnd()*.05,i<46?[.5,.78,1]:PKC(sky))}
  const Q=ST[13].f;for(let i=0;i<210;i++){const k=i<130?1.1:2.4;bright([Q.x+gs()*k,Q.y+gs()*k,Q.z+gs()*k],.03+rnd()*rnd()*.1,[.46,.68,1])}
  /* scattered along the arms, so there is always one to fly past */
  [[0,lite?160:300],[1,lite?120:220],[2,60]].forEach(([k,n])=>{const g=GAL[k];for(let i=0;i<n;i++){const r=.12+.84*rnd(),a=armA(g,r,i%g.J)+gs()*.4,p=V(Math.cos(a)*r*g.R,gs()*g.R*.03,Math.sin(a)*r*g.R).applyMatrix4(g.o.matrixWorld);if(p.distanceTo(HOME)<1.2)continue;bright(p.toArray(),.05+rnd()*rnd()*.2,PKC(sky))}});
  const n=BR.length,p=new Float32Array(n*3),c=new Float32Array(n*3),z=new Float32Array(n*2);BR.forEach((b,i)=>{p.set(b[0],i*3);c.set(b[2],i*3);z.set([b[1],b[3]],i*2)});
  const m=new E.Points(geo({position:[p,3],c:[c,3],z:[z,2]}),mat({blending:E.AdditiveBlending,
    vertexShader:'attribute vec3 c;attribute vec2 z;uniform float t,px,d;varying vec3 vC;varying float vS;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float q=length(m.xyz);float w=z.x*px*2.6/q;float k=clamp(w,2.2*d,150.*d);gl_PointSize=k;float tw=.86+.14*sin(t*(1.4+fract(position.x*7.)*2.)+position.z*13.);if(z.y>0.)tw=.35+1.2*pow(.5+.5*sin(t*z.y),6.);vC=c*tw*smoothstep(z.x*.3,z.x*2.,q)*mix(1.,.0,smoothstep(z.x*70.,z.x*260.+3.,q));vS=smoothstep(9.*d,34.*d,k);gl_Position=projectionMatrix*m;}',
    fragmentShader:'precision highp float;varying vec3 vC;varying float vS;'+star4+'void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float a=exp(-d*d*mix(6.,60.,vS))*mix(.95,1.5,vS)+exp(-d*5.)*.42*vS;a+=spk(q,d)*.55*vS;a*=1.-smoothstep(.75,1.,d);gl_FragColor=vec4(mix(vC,vec3(1.),clamp(exp(-d*d*90.)*vS+.25*exp(-d*d*20.),0.,1.))*a,1.);}'}));
  m.frustumCulled=false;m.renderOrder=7;G.add(m)};
const PKC=a=>a[Math.floor(rnd()*a.length)];

/* small stars all round the ship. Each layer is a box of a fixed size that repeats; the box that fits the present scale shows,
   so something always streams past, from the edge of the planets out to the space between galaxies */
const LAY=[];const layers=()=>{const n=lite?360:620,p=new Float32Array(n*3),z=new Float32Array(n);for(let i=0;i<n*3;i++)p[i]=Math.random();for(let i=0;i<n;i++)z[i]=Math.random();const q=geo({position:[p,3],z:[z,1]});
  for(let i=0;i<7;i++){const b=.09*Math.pow(3.6,i),m=new E.Points(q,mat({blending:E.AdditiveBlending,uniforms:{b:{value:b},o:{value:V()},a:{value:0},c1:{value:V(.7,.84,1)},c2:{value:V(1,.88,.7)}},
    vertexShader:'attribute float z;uniform float b,a,px,d;uniform vec3 o,c1,c2;varying vec3 vC;void main(){vec3 p=(fract(position-o)-.5)*b;vec4 m=viewMatrix*vec4(p,0.);m.w=1.;float q=length(p);float f=(1.-smoothstep(.3*b,.5*b,q))*smoothstep(.012*b,.06*b,q);gl_PointSize=clamp((.35+z*z*1.5)*b*.0052*px/q,1.1*d,8.*d);vC=mix(c1,c2,fract(z*7.))*(a*f*(.3+.7*z));gl_Position=projectionMatrix*m;}',
    fragmentShader:'precision mediump float;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*exp(-d*d*4.),1.);}'}));m.frustumCulled=false;m.renderOrder=4;m.visible=false;G.add(m);LAY.push({m,b})}};
const setLayers=sc=>{const l=Math.log(sc*2.2/.09)/Math.log(3.6);const dens=.4+.6*inside;LAY.forEach((o,i)=>{const a=Math.max(0,1-Math.abs(i-l)/1.5)*dens;o.m.visible=a>.02;if(!o.m.visible)return;const u=o.m.material.uniforms;u.a.value=a;const f=v=>{v=v/o.b;return v-Math.floor(v)};u.o.value.set(f(C.position.x),f(C.position.y),f(C.position.z))})};

/* the deep: soft colour, far stars, far galaxies */
const deep=[];const backdrop=()=>{const s=new E.Mesh(keep(new E.SphereGeometry(4e3,40,26)),mat({transparent:false,side:E.BackSide,vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'precision highp float;varying vec3 vD;'+ctx.noise+'void main(){vec3 d=normalize(vD);float f=ns(d*2.3+vec3(3.1,1.7,.4))*.6+ns(d*5.1-vec3(1.3,.2,2.7))*.3+ns(d*11.+vec3(.5,4.,1.))*.1;float g=ns(d*2.9+vec3(7.,2.,5.))*.65+ns(d*6.3+vec3(2.,9.,1.))*.35;vec3 c=mix(vec3(.025,.04,.12),vec3(.05,.035,.125),d.y*.5+.5);c+=vec3(.4,.15,.62)*smoothstep(.45,.85,f)*.34;c+=vec3(.05,.34,.56)*smoothstep(.46,.86,g)*.34;c+=vec3(.7,.22,.42)*smoothstep(.6,.92,f)*smoothstep(.4,.72,g)*.45;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/220.;gl_FragColor=vec4(c,1.);}'}));
  s.renderOrder=-10;s.frustumCulled=false;G.add(s);deep.push(s);
  const n=lite?800:1500,p=new Float32Array(n*3),c=new Float32Array(n*3),z=new Float32Array(n);for(let i=0;i<n;i++){const v=V(gs2(),gs2(),gs2()).normalize().multiplyScalar(3500);p.set([v.x,v.y,v.z],i*3);const u=rnd(),q=.3+.7*rnd();c.set(u<.35?[q,q*.82,q*.62]:u<.7?[q*.7,q*.84,q]:[q,q,q],i*3);z[i]=1.1+Math.pow(rnd(),6)*4.6}
  const m=new E.Points(geo({position:[p,3],c:[c,3],z:[z,1]}),mat({blending:E.AdditiveBlending,vertexShader:'attribute vec3 c;attribute float z;uniform float t,d;varying vec3 vC;void main(){vC=c*(z>2.4?.7+.3*sin(t*(1.3+z*.4)+position.x):1.);gl_PointSize=z*d;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*exp(-d*d*4.5),1.);}'}));m.renderOrder=-9;m.frustumCulled=false;G.add(m);deep.push(m);
  const k=lite?60:120,p2=new Float32Array(k*3),z2=new Float32Array(k*3);for(let i=0;i<k;i++){const v=V(gs2(),gs2(),gs2()).normalize().multiplyScalar(3400);p2.set([v.x,v.y,v.z],i*3);z2.set([9+Math.pow(rnd(),4)*46,Math.floor(rnd()*8),.35+rnd()*.5],i*3)}
  const m2=new E.Points(geo({position:[p2,3],z:[z2,3]}),mat({blending:E.AdditiveBlending,uniforms:{map:{value:tex('vt-xa')}},vertexShader:'attribute vec3 z;uniform float d;varying vec3 vZ;void main(){vZ=z;gl_PointSize=z.x*d;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec3 vZ;uniform sampler2D map;void main(){vec2 q=gl_PointCoord*.98+.01;vec3 c=texture2D(map,vec2((mod(vZ.y,4.)+q.x)/4.,1.-(floor(vZ.y/4.+.01)+q.y)/2.)).rgb;gl_FragColor=vec4(c*vZ.z,1.);}'}));m2.renderOrder=-8;m2.frustumCulled=false;G.add(m2);deep.push(m2)};
const gs2=()=>{let a=0;for(let i=0;i<4;i++)a+=rnd();return a-2};

/* the black hole: light really bends here, traced step by step */
let BH=null;const hole=()=>{const q=keep(new E.PlaneGeometry(2,2));BH=new E.Mesh(q,mat({uniforms:{map:{value:may},ro:{value:V()},rs:{value:.2},a:{value:1}},vertexShader:'uniform float rs;varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz/rs;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`precision highp float;varying vec3 vP;uniform vec3 ro;uniform sampler2D map;uniform float t,a;
  void main(){vec3 rd=normalize(vP-ro);float b=dot(ro,rd),c2=dot(ro,ro)-110.,h=b*b-c2;if(h<0.)discard;float s=max(0.,-b-sqrt(h));vec3 p=ro+rd*s,v=rd;vec3 cr=cross(p,v);float h2=dot(cr,cr);vec3 col=vec3(0.);float al=0.,mn=99.;vec3 N=normalize(vec3(.06,1.,.1));p+=v*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*.35;float o=dot(p,N),cap=0.;
  for(int i=0;i<${lite?36:54};i++){float r2=dot(p,p),r=sqrt(r2);if(r<1.02){al=1.;cap=1.;break;}if(r>10.6&&dot(p,v)>0.)break;mn=min(mn,r);float dt=clamp(r*.14,.06,1.2);v+=-1.5*h2*p/(r2*r2*r)*dt;vec3 q=p+v*dt;float n=dot(q,N);
    if(n*o<0.){vec3 e=mix(p,q,o/(o-n));float d=length(e);if(d>2.5&&d<9.){float an=atan(e.z,e.x);float w=t*3.2/pow(d,1.5)*2.;float f=texture2D(map,vec2(fract((an+w)*.159*2.)*.2+.025,.55+d*.035)).r*.6+texture2D(map,vec2(fract((an+w*1.3)*.159*5.)*.2+.275,.06+d*.036)).r*.7;float g=smoothstep(2.5,3.1,d)*(1.-smoothstep(4.5,9.,d));float be=1.+.62*dot(normalize(vec3(-e.z,0.,e.x)),-normalize(v));vec3 k=mix(vec3(1.,.34,.07),vec3(1.,.93,.78),clamp(1.75-d*.24+f*.35,0.,1.));float m=clamp(g*(.28+f*1.5),0.,1.);col+=(1.-al)*k*m*(.45+.75*be)*.98;al+=(1.-al)*m*.8;}}
    o=n;p=q;}
  col+=vec3(1.,.8,.5)*(1.-smoothstep(1.5,1.9,mn))*(1.-cap)*.45*(1.-al*.6);col*=a;gl_FragColor=vec4(col,al*a);}`}));BH.renderOrder=8;BH.frustumCulled=false;G.add(BH)};

/* pulsar beams in the Crab, our Sun as a point of light, rush lines, a shooting star */
let BEAM=null,SUN=null,RUSH=null,SHOOT=null;const extras=()=>{
  BEAM=new E.Mesh(keep(new E.PlaneGeometry(2,.2)),mat({blending:E.AdditiveBlending,side:E.DoubleSide,vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec2 vU;void main(){float x=abs(vU.x),w=.06+x*.75;float a=exp(-pow(vU.y/w,2.)*3.)*pow(1.-x,1.6);gl_FragColor=vec4(vec3(.55,.8,1.)*a*.75,1.);}'}));BEAM.position.copy(ST[11].f);BEAM.renderOrder=9;G.add(BEAM);
  const m=keep(new E.SpriteMaterial({map:ctx.glow,color:new E.Color(0xffe59a),transparent:true,depthWrite:false,blending:E.AdditiveBlending}));SUN=new E.Sprite(m);SUN.position.copy(HOME);SUN.renderOrder=10;G.add(SUN);
  const n=130,p=new Float32Array(n*6),e=new Float32Array(n*2);for(let i=0;i<n;i++){const a=Math.random()*TAU,r=2.2+Math.random()*7,z=Math.random();p.set([Math.cos(a)*r,Math.sin(a)*r,z,Math.cos(a)*r,Math.sin(a)*r,z],i*6);e[i*2+1]=1}
  RUSH=new E.LineSegments(geo({position:[p,3],e:[e,1]}),mat({blending:E.AdditiveBlending,uniforms:{o:{value:0},l:{value:1},a:{value:0}},vertexShader:'attribute float e;uniform float o,l;varying float vA;void main(){float z=mod(position.z*60.+o,60.)-58.;vA=smoothstep(-58.,-36.,z)*(1.-smoothstep(-12.,-3.,z))*(1.-e);gl_Position=projectionMatrix*vec4(position.xy,z-e*l,1.);}',fragmentShader:'precision mediump float;varying float vA;uniform float a;void main(){gl_FragColor=vec4(vec3(.72,.86,1.)*vA*a,1.);}'}));RUSH.frustumCulled=false;RUSH.renderOrder=11;G.add(RUSH);
  SHOOT=new E.Mesh(keep(new E.PlaneGeometry(1,1)),mat({blending:E.AdditiveBlending,side:E.DoubleSide,uniforms:{k:{value:0},s:{value:new E.Vector4}},vertexShader:'uniform vec4 s;uniform float k;varying vec2 vU;void main(){vU=uv;vec2 dir=normalize(s.zw),n=vec2(-dir.y,dir.x);vec2 p=s.xy+dir*(k*46.+(uv.x-1.)*15.)+n*(uv.y-.5)*.5;gl_Position=projectionMatrix*vec4(p,-60.,1.);}',fragmentShader:'precision highp float;varying vec2 vU;uniform float k;void main(){float w=1.-abs(vU.y-.5)*2.;float a=pow(vU.x,3.)*w*w*sin(k*3.1416);gl_FragColor=vec4(vec3(.85,.93,1.)*a,1.);}'}));SHOOT.frustumCulled=false;SHOOT.visible=false;SHOOT.renderOrder=-7;G.add(SHOOT)};
let shootT=4,shootK=2;const shoot=dt=>{shootK+=dt/.85;if(shootK<1){SHOOT.visible=true;SHOOT.material.uniforms.k.value=shootK;return}SHOOT.visible=false;if((shootT-=dt)<0&&!still){shootT=5+Math.random()*9;shootK=0;const a=Math.random()<.5?-1:1;SHOOT.material.uniforms.s.value.set(-a*(8+Math.random()*16),8+Math.random()*16,a*(1+Math.random()),-.35-Math.random()*.6)}};
const probes=()=>{const L=new E.DirectionalLight(0xffeed8,1.5);L.position.set(1,1.2,.6);G.add(L,new E.HemisphereLight(0xdfe9ff,0x4a4f7a,.85));ST.forEach(s=>{if(!s.probe)return;const o=new E.Group,m=ctx.probe(s.probe);o.add(m);o.position.copy(s.f);o.scale.setScalar(s.probe===8?.016:.017);G.add(o);s.o=o})};

/* names you can press */
const PIN=[];const pins=()=>{(S.places||[]).forEach((n,i)=>{const s=i===S.places.length-1?{n:'sun',f:HOME,s:.5}:ST[i];if(!s||s.n==='all'||s.n==='ain')return;if(s.n==='sun')i=99;const c=document.createElement('canvas');c.width=560;c.height=176;const k=c.getContext('2d');k.font='400 50px '+S.font;k.textAlign='center';k.textBaseline='middle';k.lineJoin='round';k.lineWidth=11;k.strokeStyle='rgba(6,9,34,.78)';k.strokeText(n,280,46);k.fillStyle='#fff';k.fillText(n,280,46);const wd=k.measureText(n).width;
    k.lineWidth=7;k.strokeStyle='#ffe07a';k.beginPath();k.arc(280,124,26,0,TAU);k.stroke();k.fillStyle='#ffe07a';k.beginPath();k.arc(280,124,10,0,TAU);k.fill();
    const t=keep(new E.CanvasTexture(c)),m=keep(new E.SpriteMaterial({map:t,transparent:true,depthWrite:false,depthTest:false,opacity:0})),q=new E.Sprite(m);q.renderOrder=20;q.center.set(.5,.295);G.add(q);PIN.push({i,q,s,w:wd/560,o:0})})};
/* pin 99 is the way home */const JOBS=[backdrop,layers,extras,hole,probes,pins,()=>galaxyStars(GAL[0]),()=>galaxyStars(GAL[1]),()=>{galaxyStars(GAL[2]);galaxyStars(GAL[3]);galaxyStars(GAL[4])},()=>[0,1,2].forEach(i=>discMesh(GAL[i])),()=>puffs(GAL[0]),()=>puffs(GAL[1]),()=>[2,3,4].forEach(i=>puffs(GAL[i])),()=>GAL.forEach(coreGlow),brightStars,()=>ST.forEach(s=>s.neb!==undefined&&nebula(s)),
  ()=>{OS.add(new E.HemisphereLight(0xdfe9ff,0x4a4f7a,.8));const l=new E.DirectionalLight(0xfff0d8,1.3);l.position.set(-1,1.6,1.4);OS.add(l);G.updateMatrixWorld(true)},()=>R.compile(G,C)];
let job=0,rest=0;
/* one small job at a time, and pictures go to the graphics chip before they are needed */
const warm=dt=>{if((rest-=dt)>0)return;rest=.12;if(job<JOBS.length)JOBS[job++]();else if(fresh.length)R.initTexture(fresh.shift())};
const ready=()=>{while(job<JOBS.length)JOBS[job++]()};

/* ---------- flying ---------- */
/* P: where the eye is. yaw, pit: where it looks. lean: how far the ship is banked */
const P=V();let yaw=0,pit=0,lean=0,roll=0,mode='off',at=2,PA=null,speed=0,fast=0,boostT=0,flip=0,shipIn=0,park=0,inside=0,near=-1,gal=-1,idle=0,fov=55,off=.03;
let rate=0,prate=0,stick=null,sway=V(),swv=V(),gz={y:0,p:0,vy:0,vp:0,by:0,bp:0,bpz:V()},hov=null,done=null,last=0,scale=1;
const dirOf=(y,p,o)=>{const c=Math.cos(p);return(o||V()).set(-Math.sin(y)*c,Math.sin(p),-Math.cos(y)*c)},yawOf=d=>Math.atan2(-d.x,-d.z),pitOf=d=>Math.asin(cl(d.y/(d.length()||1),-1,1));
/* how big the world is around a point: this sets the pace, so the ship slows among small things and races through empty space */
const size=p=>{const h=p.distanceTo(HOME);let e=.012+h*(.3+.32*ss(.6,7,h));for(const g of GAL){const d=p.distanceTo(g.at);e=Math.min(e,g.R*.125+Math.max(0,d-g.R*.95)*.62)}for(const s of ST){if(s.s>8)continue;const d=p.distanceTo(s.f);e=Math.min(e,s.s*.62+Math.max(0,d-s.s*1.5)*.7)}return e};
const wide=()=>W<H?1.34:1;
const spot=(s,best)=>{const q=best?s.vabs:s.abs;if(q)return{p:q[1].clone().addScaledVector(v1.copy(q[0]).sub(q[1]),s.n==='and'?wide():1),k:q[1].clone()};let a=best?s.v:s.a;const k=s.f.clone();/* small places: come to rest on the side we come from */if(!best&&s.s<30){v1.copy(P).sub(s.f);a=[Math.atan2(v1.x,v1.z)+.55,a[1],a[2]]}const d=a[2]*wide(),c=Math.cos(a[1]);if(best&&s.u)k.add(V(...s.u));return{p:k.clone().add(V(Math.sin(a[0])*c,Math.sin(a[1]),Math.cos(a[0])*c).multiplyScalar(d)),k}};
const bez=(q,u,o)=>{const m=1-u;return o.set(0,0,0).addScaledVector(q.a,m*m*m).addScaledVector(q.b,3*m*m*u).addScaledVector(q.c,3*m*u*u).addScaledVector(q.e,u*u*u)},bezD=(q,u,o)=>{const m=1-u;return o.set(0,0,0).addScaledVector(q.a,-3*m*m).addScaledVector(q.b,3*m*m-6*m*u).addScaledVector(q.c,6*m*u-3*u*u).addScaledVector(q.e,3*u*u)};
/* lay out a curve, then work out how long each bit of it takes */
const plan=(e,k,o)=>{const a=P.clone(),L=Math.max(a.distanceTo(e),1e-3),f=dirOf(yaw,pit),d=k.clone().sub(e).normalize(),q={a,e:e.clone(),k:k.clone(),t:0,o,ang:[yaw,pit]};
  const back=o.back;if(back){/* leaving the planets: up and away, looking back at them */const up=e.clone().sub(a).normalize();q.b=a.clone().addScaledVector(up,L*.1).add(V(0,L*.06,0));q.c=o.turn?e.clone().addScaledVector(d,-L*.34):e.clone().addScaledVector(V(-d.z,.1,d.x),L*.3).addScaledVector(d,L*.02)}
  else{q.b=a.clone().addScaledVector(f,L*.34);q.c=e.clone().addScaledVector(d,-L*(o.home?.3:.36));if(!o.home&&!o.view)q.c.y+=L*.07}
  const n=150,T=[0],p=a.clone(),r=V();let S1=0;const seg=[];for(let i=1;i<=n;i++){bez(q,Math.pow(i/n,1),r);const l=r.distanceTo(p);seg.push([l,size(r)]);S1+=l;p.copy(r)}
  const e0=o.e0||S1*.03,e1=o.e1||S1*.02;let s=0,t=0;
  /* near either end the steps are tiny, so split those pieces by hand */
  for(let i=0;i<n;i++){const[l,z]=seg[i],m=i<4||i>n-5?24:1;let w=0;for(let j=0;j<m;j++){const x=s+l*(j+.5)/m;w+=l/m/Math.min(z,(x+e0)*1.3,(S1-x)*1.05+e1)}t+=w;s+=l;T.push(t)}
  if(o.home||o.back){/* the last stretch to the planets shrinks by the same share every moment */}
  q.T=T;q.n=n;q.S=S1;q.e0=e0;q.e1=e1;q.seg=seg;q.dur=o.dur||cl(t*.78,4.4,11.5);q.z=t/q.dur;q.v0=speed;return q};
/* time to place on the curve; inside the first and last pieces the pace grows or shrinks smoothly */
const where=q=>{const x=Math.min(q.t*q.z,q.T[q.n]);let a=0,b=q.n;while(b-a>1){const m=(a+b)>>1;q.T[m]<=x?a=m:b=m}let f=(x-q.T[a])/Math.max(1e-9,q.T[b]-q.T[a]);const[l]=q.seg[a];if(a<4&&a===0){const A=q.e0,r=(l+A)/A;f=(A*Math.pow(r,f)-A)/l}else if(b===q.n){const A=q.e1,r=(l+A)/A;f=(l+A-A*Math.pow(r,1-f))/l}return(a+f)/q.n};
const round=(s,q)=>{const pol=p=>{v1.copy(p).sub(s.f);const d=v1.length();return[Math.atan2(v1.x,v1.z),Math.asin(cl(v1.y/d,-1,1)),d]},A=pol(P),B=pol(q.p),t=wrap(B[0]-A[0]);return{A,B:[A[0]+t,B[1],B[2]],f:s.f,k:q.k.clone(),t:0,dur:cl(2.8+Math.abs(t)*1.5+Math.abs(Math.log(B[2]/A[2]))*.9,3.2,8),o:{view:1,best:1},ang:[yaw,pit],round:1}};
const fly=(i,best)=>{const s=ST[i],q=spot(s,best);at=i;if(best&&P.distanceTo(s.f)<s.a[2]*2.2){stick=null;PA=round(s,q);mode='path';hov=null;near=-1;return}const d=P.distanceTo(HOME),sol=d<.32;stick=null;PA=plan(q.p,q.k,{back:sol,turn:sol&&i!==2,view:best,e0:sol?Math.max(.0016,d*.12):0,e1:s.s*.03,best});if(sol){PA.dur=i===2?11:Math.max(9.5,PA.dur);PA.z=PA.T[PA.n]/PA.dur}mode='path';hov=null;near=-1};
const goHome=()=>{stick=null;const e=ctx.x.position.clone().multiplyScalar(KS).add(HOME),k=HOME.clone();PA=plan(e,k,{home:1,e1:.012});PA.dur=cl(PA.dur*1.05,6,12);PA.z=PA.T[PA.n]/PA.dur;mode='home';hov=null;near=-1};
const free=()=>{if(mode==='free')return;speed=Math.max(speed,size(P)*.12);mode='free';PA=null;hov=null;rate=prate=0};
const roundTick=(q,w,dt)=>{const k=ss(0,1,w),A=q.A,B=q.B,a=mix(A[0],B[0],k),h=mix(A[1],B[1],k),d=Math.exp(mix(Math.log(A[2]),Math.log(B[2]),k)),c=Math.cos(h),old=v3.copy(P).clone(),oy=yaw;P.set(Math.sin(a)*c,Math.sin(h),Math.cos(a)*c).multiplyScalar(d).add(q.f);speed=P.distanceTo(old)/Math.max(dt,1e-3);
  v1.copy(q.f).lerp(q.k,k).sub(P);const y=yawOf(v1),p=pitOf(v1),e=ss(0,.35,w);yaw+=wrap(q.ang[0]+wrap(y-q.ang[0])*e-yaw)*ez(9,dt);pit+=(mix(q.ang[1],p,e)-pit)*ez(9,dt);rate=mix(rate,wrap(yaw-oy)/Math.max(dt,1e-3),ez(5,dt));sway.multiplyScalar(Math.exp(-dt*3));flip+=(0-flip)*ez(3,dt);if(w>=1)rested(q)};
const rested=q=>{const b=q.o.best;mode=b?'gaze':'hover';flip=0;PA=null;hov={k:q.k.clone(),t:0};if(b)gz={y:0,p:0,vy:0,vp:0,by:yaw,bp:pit,t:0};speed=0;done&&done(b?'gaze':'arrive',at)};
const flyTick=dt=>{const q=PA;fast+=((boostT>0?1:0)-fast)*ez(2.4,dt);q.t=Math.min(q.dur,q.t+dt*(1+fast*1.25));const w=q.t/q.dur,o=q.o;
  if(q.round){roundTick(q,w,dt);return}
  if(o.home){/* the planets keep turning, so aim at where the view is now */const x=ctx.x;x.updateMatrixWorld();v1.copy(x.position).multiplyScalar(KS).add(HOME);const L=q.a.distanceTo(v1);v2.set(0,0,-1).applyQuaternion(x.quaternion);q.c.copy(v1).addScaledVector(v2,-L*.3);q.e.copy(v1)}
  const u=where(q),prev=v3.copy(P).clone();bez(q,u,P);bezD(q,u,v2).normalize();
  /* where to look: along the way, then at the place itself. Leaving the planets we look back at them first */
  let y1=yawOf(v2),p1=pitOf(v2);const see=(t)=>{v1.copy(t).sub(P);return[yawOf(v1),pitOf(v1)]};const to=(k,a)=>{y1+=wrap(a[0]-y1)*k;p1+=(a[1]-p1)*k};
  if(o.back){const b=o.turn?1-ss(.36,.6,w):1;if(b>0){const A=see(HOME);if(!o.turn){const B=see(q.k),k=ss(.45,.85,w);A[0]+=wrap(B[0]-A[0])*k;A[1]+=(B[1]-A[1])*k}to(b,A)}}
  if(!(o.back&&!o.turn))to(ss(o.home?.12:.55,o.home?.4:.9,w),see(q.k));
  to(1-ss(0,o.back?.16:.12,w),q.ang);
  const oy=yaw;yaw+=wrap(y1-yaw)*ez(7,dt);pit+=(p1-pit)*ez(7,dt);rate=mix(rate,wrap(yaw-oy)/Math.max(dt,1e-3),ez(5,dt));
  flip+=(((o.back&&w<(o.turn?.4:.7))?1:0)-flip)*ez(2.1,dt);
  /* the child's hand still moves the ship from side to side while it follows the way */
  const am=Math.sin(Math.PI*cl(w,0,1))*(o.back||o.home?.5:1),sx=stick?stick.x:0,sy=stick?stick.y:0;swv.x+=((sx-sway.x)*9-swv.x*4.6)*dt;swv.y+=((sy-sway.y)*9-swv.y*4.6)*dt;sway.x+=swv.x*dt;sway.y+=swv.y*dt;
  const z=scale*.2*am;v1.set(Math.cos(yaw),0,-Math.sin(yaw));P.addScaledVector(v1,sway.x*z);P.y+=sway.y*z*.8;
  speed=P.distanceTo(prev)/Math.max(dt,1e-3);
  if(w>=1){if(o.home){mode='off';flip=0;PA=null;done&&done('home');return}rested(q)}};
const hoverTick=dt=>{hov.t+=dt;speed*=Math.exp(-dt*3);fast*=Math.exp(-dt*3);rate*=Math.exp(-dt*3);flip+=(0-flip)*ez(3,dt);sway.multiplyScalar(Math.exp(-dt*3));const k=still?0:ss(0,3,hov.t)*.024*dt;v1.copy(P).sub(hov.k).applyAxisAngle(Y,k);P.copy(hov.k).add(v1);const d=v1.multiplyScalar(-1),a=ez(3,dt);yaw+=wrap(yawOf(d)-yaw)*a;pit+=(pitOf(d)-pit)*a};
const gazeTick=dt=>{gz.t+=dt;fast*=Math.exp(-dt*3);rate*=Math.exp(-dt*4);if(!stick){gz.y+=gz.vy*dt;gz.p+=gz.vp*dt;gz.vy*=Math.exp(-dt*2.2);gz.vp*=Math.exp(-dt*2.2)}gz.p=cl(gz.p,-1.25-gz.bp,1.25-gz.bp);const w=still?0:ss(0,4,gz.t);yaw=gz.by+gz.y+Math.sin(time*.16)*.07*w;pit=gz.bp+gz.p+Math.sin(time*.13+1)*.025*w;
  /* a slow breath to and fro keeps near things sliding past far things */
  if(!gz.o)gz.o=P.clone();const s=(ST[at].s>30?ST[at].s*.03:ST[at].s*.09)*w;P.copy(gz.o).add(v1.set(Math.sin(time*.21)*s,Math.sin(time*.17)*s*.4,Math.cos(time*.19)*s-s*Math.cos(0)*0))};
let hands=0,aim=-1,been=[];const drift=dt=>{hands=stick?0:hands+dt;if(hands<2.2)return null;const s=ST[aim];if(!s||P.distanceTo(s.f)<s.s*.5||hands-dt<2.2){if(s)been.push(aim);if(been.length>5)been.shift();let b=1e9;aim=-1;ST.forEach((q,i)=>{if(q.s>30||q.s<.2||q.n==='ain'||q.n==='bh'||been.includes(i))return;const d=v2.copy(q.f).sub(P),l=d.length(),c=l*(1.7-d.divideScalar(l||1).dot(dirOf(yaw,pit,v3)));if(c<b){b=c;aim=i}})}return ST[aim]||null};
const freeTick=dt=>{fast+=((boostT>0?1:0)-fast)*ez(1.8,dt);flip+=(0-flip)*ez(3,dt);const sx=stick?stick.x:0,sy=stick?stick.y:0;
  let tr=-sx*1.15,tp=sy*.8;const ctr=v1.set(-55,14,-90),d=P.distanceTo(ctr);if(d>400){/* turn gently for home at the rim of the map */v2.copy(ctr).sub(P);const k=ss(400,560,d);tr=mix(tr,cl(wrap(yawOf(v2)-yaw),-1,1)*.9,k);tp=mix(tp,cl(pitOf(v2)-pit,-1,1)*.7,k)}
  const g=d<400&&drift(dt);if(g){v2.copy(g.f).sub(P);const k=ss(2.2,5,hands);tr=cl(wrap(yawOf(v2)-yaw)*.8,-.42,.42)*k;tp=cl((pitOf(v2)-pit)*.8,-.3,.3)*k}
  rate+=(tr-rate)*ez(3.4,dt);prate+=(tp-prate)*ez(3.4,dt);yaw+=rate*dt;pit+=prate*dt;if(Math.abs(pit)>1.15){pit=cl(pit,-1.15,1.15);prate*=.5}if(!stick&&!g)pit*=1-ez(.12,dt);
  sway.x+=(sx*.7-sway.x)*ez(3,dt);sway.y+=(sy*.7-sway.y)*ez(3,dt);
  const want=scale*mix(.42,1.55,fast);speed=Math.exp(mix(Math.log(Math.max(speed,1e-6)),Math.log(want),ez(speed<want?1.7:2.6,dt)));P.addScaledVector(dirOf(yaw,pit,v1),speed*dt);
  const b=P.length();if(b<1&&b>0)P.multiplyScalar(mix(b,1,ez(4,dt))/b);
  if(P.distanceTo(HOME)<.3){done&&done('sun')}};
const look=()=>{/* what is close enough to stop at, and which galaxy we are in */let n=-1,b=1;ST.forEach((s,i)=>{if(s.s>60||s.n==='all'||s.n==='ain')return;const r=s.g!==undefined&&s.neb===undefined&&s.n!=='bh'?s.s*1.05:s.s*2.5+(s.s<.2?.35:0),d=P.distanceTo(s.f)/r;if(d<1&&d<b&&!(s.n==='mw'||s.n==='and')){b=d;n=i}});if(n!==near){near=n;done&&done(n>=0?'near':'far',n)}
  let g=-1;GAL.forEach((q,i)=>{v1.copy(P).applyMatrix4(q.inv);if(Math.hypot(v1.x,v1.z)<q.R*.95&&Math.abs(v1.y)<q.R*(q.blob?.8:.16))g=i});if(g!==gal){gal=g;g>=0&&done&&done('inside',g)}};

/* ---------- one frame ---------- */
const rel={p:V(),q:new E.Quaternion,s:1},eu=new E.Euler,q2=new E.Quaternion,pose=V();let sortN=0,FL=0;
/* the ship as the planets view shows it, moved to the layer the ship is drawn on here */
const shipRel=()=>{const x=ctx.x,w=ctx.ship;pose.copy(w.position).applyMatrix4(x.matrixWorldInverse);const z=-pose.z;v1.copy(pose).applyMatrix4(x.projectionMatrix);const h=Math.tan(OC.fov*Math.PI/360)*9;rel.p.set(v1.x*h*W/H,v1.y*h,-9);rel.s=w.scale.x/z*9*Math.tan(OC.fov*Math.PI/360)/Math.tan(x.fov*Math.PI/360);rel.q.copy(x.quaternion).invert().multiply(w.quaternion)};
const frame=dt=>{dt=Math.min(dt,.05);time+=dt;U.t.value=time;boostT=Math.max(0,boostT-dt);const pt=W<H,x=ctx.x;x.updateMatrixWorld();OC.fov=pt?52:40;OC.aspect=W/H;OC.updateProjectionMatrix();shipRel();
  scale=size(P);if(mode==='path'||mode==='home')flyTick(dt);else if(mode==='hover')hoverTick(dt);else if(mode==='gaze')gazeTick(dt);else if(mode==='free')freeTick(dt);
  if(mode==='off'){ctx.landed();return}
  const home=mode==='home'&&PA?ss(.72,.985,PA.t/PA.dur):0;
  /* eye */
  const bank=cl(-rate*.85,-1,1);lean+=(cl(bank-sway.x*.35-swv.x*.3,-1.15,1.15)-lean)*ez(4.2,dt);roll+=((mode==='free'?lean*.34:mode==='path'?lean*.26:0)-roll)*ez(3.4,dt);
  const go=mode==='gaze'||mode==='hover'?0:cl(speed/Math.max(scale,1e-6)/1.5,0,1);const tf=(pt?64:52)*(1+.09*go+.16*fast);fov+=(tf-fov)*ez(3,dt);off+=(.03-off)*ez(2,dt);
  const f=mix(fov,x.fov,home),of=mix(off,pt?.065:.05,home);
  C.position.copy(P);eu.set(pit,yaw,-roll,'YXZ');C.quaternion.setFromEuler(eu);if(home>0)C.quaternion.slerp(x.quaternion,home);
  C.fov=f;C.aspect=W/H;C.setViewOffset(W,H,0,H*of,W,H);C.updateProjectionMatrix();C.updateMatrixWorld();U.px.value=H*D/(2*Math.tan(f*Math.PI/360));U.d.value=D;
  FL=speed;const ds=P.distanceTo(HOME),sd=ds/KS,skyA=1-ss(1500,3600,sd);
  /* how much of a galaxy is around us */
  let ins=0;GAL.forEach(g=>{const d=P.distanceTo(g.at);ins=Math.max(ins,1-ss(g.R*.8,g.R*1.3,d));const core=ss(3,16,d);if(g.sm)g.sm.uniforms.core.value=g.blob?1:mix(.12,1,core);if(g.dm)g.dm.uniforms.core.value=mix(.1,1,core);if(g.gl)g.gl.opacity=g.go*(g.blob?1:mix(.05,1,core));if(g.pm){g.pm.uniforms.a.value=1-ss(g.R*3.4,g.R*6,d)*.7;g.pf.m.visible=d<g.R*7}});inside+=(ins-inside)*ez(2,dt);
  look();
  R.autoClear=false;R.clear();
  if(skyA<.999){deep.forEach(o=>o.position.copy(P));setLayers(scale);NEB.forEach(o=>faceNeb(o,dt));if(++sortN%8===0||sortN<3){let b=GAL[0],bd=1e9;GAL.forEach(g=>{const d=P.distanceTo(g.at)/g.R;if(d<bd){bd=d;b=g}});sortPuffs(b)}
    const db=P.length();BH.visible=db<16;if(BH.visible){const u=BH.material.uniforms;u.ro.value.copy(P).divideScalar(u.rs.value);u.a.value=1-ss(9,15.5,db);BH.quaternion.copy(C.quaternion);BH.scale.setScalar(u.rs.value*10.6*Math.min(2.2,db/Math.sqrt(Math.max(.05,db*db-(u.rs.value*10.6)**2))));BH.position.set(0,0,0)}
    BEAM.visible=P.distanceTo(ST[11].f)<20;BEAM.quaternion.copy(C.quaternion);BEAM.rotateZ(time*1.7);BEAM.scale.setScalar(ST[11].s*.8);
    const sp=2*Math.tan(f*Math.PI/360)/H*ds;SUN.visible=sd>2200;SUN.scale.setScalar(sp*(20+4*Math.sin(time*3))*(1+ss(4e4,3e5,sd)));SUN.material.opacity=ss(2200,9e3,sd);
    ST.forEach(s=>{if(s.o){s.o.visible=P.distanceTo(s.f)<3;s.o.rotation.set(s.probe===10?.1:.5,s.probe===10?2.2+Math.sin(time*.2)*.2:1.2+time*.12,s.probe===10?.12:.25)}});
    const u=RUSH.material.uniforms;last+=dt*(10+go*30+fast*90);u.o.value=last;u.l.value=.5+go*2+fast*13;u.a.value=still?0:(go*.12+fast*.5)*(1-flip)*(1-home);RUSH.visible=u.a.value>.02;shoot(dt);drawPins(f,dt);R.render(G,C);R.clearDepth()}
  if(sd<4e4){SC.position.copy(P).sub(HOME).divideScalar(KS);SC.quaternion.copy(C.quaternion);SC.fov=f;SC.aspect=C.aspect;SC.near=cl(sd*4e-4,.04,20);SC.far=Math.max(9e3,sd*1.4+6e3);SC.setViewOffset(W,H,0,H*of,W,H);SC.updateProjectionMatrix();SC.updateMatrixWorld();ctx.planets(SC,skyA,1-ss(7e3,2.4e4,sd),home);R.render(ctx.g,SC)}
  R.clearDepth();drawShip(dt,go,home);R.autoClear=true};
const drawShip=(dt,go,home)=>{const pt=W<H,w=ctx.ship,bb=still?0:1;shipIn=Math.min(1,shipIn+dt/1.5);park+=((mode==='gaze'||mode==='path'&&PA&&PA.o.view&&PA.t/PA.dur>.45?1:0)-park)*ez(2.2,dt);const b=ss(0,1,shipIn)*(1-home);
  if(w.parent!==OS)OS.add(w);v1.set(sway.x*1.15-lean*.28+Math.sin(time*.9)*.05*bb,(pt?-1.5:-1.12)+sway.y*.55+Math.sin(time*1.5)*.06*bb-go*.1-park*7,-9+fast*.9-go*.3+Math.sin(flip*Math.PI)*-1.5);
  eu.set(.2+prate*.35+swv.y*.1-park*.8,.1-lean*.36+flip*Math.PI,-lean*.95+Math.sin(time*1.1)*.03*bb,'YXZ');q2.setFromEuler(eu);const s=FSC*(pt?.9:1);
  w.visible=park<.97;w.position.lerpVectors(rel.p,v1,b);w.quaternion.copy(rel.q).slerp(q2,b);w.scale.setScalar(mix(rel.s,s,b));
  const u=w.userData.pm.uniforms,e=mix(.55,.62+go*1.1+fast*2,b);u.t.value=time;u.p.value=Math.min(1.4,e*.5);ctx.flames.forEach((q,i)=>{q.g.scale.set(1,1,q.q*9*e*(1+.05*Math.sin(time*37+i*2)));q.h.scale.set(q.q*(4.6+e*1.5),q.q*(4.6+e*1.5),1)});R.render(OS,OC)};
let FSC=.3;
const drawPins=(f,dt)=>{const k=2*Math.tan(f*Math.PI/360)/H,w=W<700?190:230;PIN.forEach(o=>{const s=o.s,d=P.distanceTo(s.f);let a=mode==='gaze'||mode==='home'||(mode==='path'&&PA&&PA.o.view)?0:1;
    /* near things show when we are near, galaxies when we are far */
    if(s.n==='sun')a*=ss(1.2,3,d)*(1-ss(150,260,d));else if(s.neb!==undefined||s.s<4)a*=(1-ss(s.s>2.5?26:s.s>1?15:s.s>.3?8:2.6,s.s>2.5?34:s.s>1?22:s.s>.3?11:3.4,d))*ss(s.s*1.3,s.s*2.2,d);else a*=ss(s.s*1.15,s.s*1.7,d);if(o.i===at&&mode==='hover')a=0;
    if(a>0){v1.copy(s.f).project(C);if(v1.z>1||v1.z<-1)a=0;else{const x=(v1.x+1)/2*W,y=(1-v1.y)/2*H,h=w*o.w/2+8;o.x=x;o.y=y;/* keep names clear of the buttons */const wide=x+h>W-88&&y>H-420;if(x<h||x>W-h||y<118||y>H-150||wide)a=0;for(const z of PIN){if(z===o)break;if(z.o>.3&&Math.abs(z.x-x)<(z.w+o.w)*w/2&&Math.abs(z.y-y)<44){a=0;break}}}}
    o.o+=(a-o.o)*ez(a>o.o?4:7,dt);o.q.visible=o.o>.02;if(!o.q.visible)return;o.q.position.copy(s.f);const z=v2.copy(s.f).applyMatrix4(C.matrixWorldInverse).z*-k;o.q.scale.set(z*w,z*w*176/560,1);o.q.material.opacity=o.o*(.82+.18*Math.sin(time*3+o.i))})};

/* ---------- hand and buttons ---------- */
const api={
  warm,ready,frame,get mode(){return mode},get at(){return at},get near(){return near},get gal(){return gal},get arrived(){return mode==='hover'||mode==='gaze'},
  on(f){done=f},
  resize(w,h,d){W=w;H=h;D=d;if(d<=1&&quality===1){quality=.6;sortN=0}},
  /* start from the eye of the planets view */
  enter(){ready();const x=ctx.x;x.updateMatrixWorld();P.copy(x.position).multiplyScalar(KS).add(HOME);v1.set(0,0,-1).applyQuaternion(x.quaternion);yaw=yawOf(v1);pit=pitOf(v1);fov=x.fov;off=W<H?.065:.05;lean=roll=rate=prate=speed=fast=flip=boostT=park=0;shipIn=0;sway.set(0,0,0);swv.set(0,0,0);gal=near=-1;const w=ctx.ship;if(!api.sized){api.sized=1;const p=w.position.clone(),q=w.quaternion.clone(),s=w.scale.clone();const par=w.parent;par&&par.remove(w);w.position.set(0,0,0);w.quaternion.identity();w.scale.setScalar(1);w.updateMatrixWorld(true);const b=new E.Box3().setFromObject(w).getSize(V());FSC=2.5/Math.max(b.x,b.y,b.z,.01);w.position.copy(p);w.quaternion.copy(q);w.scale.copy(s);par&&par.add(w)}},
  go(i,best){fly(i,best)},home:goHome,free,
  /* done looking: the ship comes back up beside the child */
  rest(){if(mode!=='gaze')return;mode='hover';stick=null;hov={k:spot(ST[at],1).k,t:0}},
  boost(){if(mode==='hover'||mode==='gaze')free();boostT=Math.min(7,boostT+3.4)},
  get speed(){return mode==='hover'||mode==='gaze'?0:cl(.25+.35*cl(speed/Math.max(scale,1e-6),0,1.2)+fast*.5,0,1)},get fast(){return fast},get inside(){return inside},get left(){return PA?1-PA.t/PA.dur:0},
  down(x,y){stick={x0:x,y0:y,x:0,y:0,px:x,py:y,m:0,T:performance.now()}},
  move(x,y){const s=stick;if(!s)return;const dx=x-s.px,dy=y-s.py;s.px=x;s.py=y;s.m+=Math.hypot(dx,dy);const r=Math.min(130,W*.26);
    if(mode==='gaze'){const k=C.fov*Math.PI/180/H*1.15,n=performance.now(),e=Math.max(8,n-s.T)/1e3;s.T=n;gz.y+=dx*k;gz.p+=dy*k;gz.vy=gz.vy*.5+dx*k/e*.5;gz.vp=gz.vp*.5+dy*k/e*.5;return}
    s.x=cl((x-s.x0)/r,-1,1);s.y=cl((s.y0-y)/r,-1,1);/* the stick follows a finger that runs past its rim */if(Math.abs(x-s.x0)>r)s.x0=x-Math.sign(x-s.x0)*r;if(Math.abs(y-s.y0)>r)s.y0=y-Math.sign(y-s.y0)*r;if(mode==='hover'&&s.m>12)free(),done&&done('free')},
  up(){const m=stick?stick.m:0;if(stick&&performance.now()-stick.T>90)gz.vy=gz.vp=0;stick=null;return m},
  /* a tap on a name */
  pick(x,y){let b=-1,d=1e9;PIN.forEach(o=>{if(o.o<.4)return;const e=Math.hypot((o.x-x)/1.4,o.y-14-y);if(e<46&&e<d){d=e;b=o.i}});return b},
  pinch(k){if(mode==='hover'&&hov){const s=ST[at].s;v1.copy(P).sub(hov.k);const d=cl(v1.length()*k,s*.5,s*8);P.copy(hov.k).add(v1.setLength(d))}},
  shot(){const d=dt0;frame(d)},info:()=>({mode,at,near,gal,p:P.toArray(),yaw,pit,speed,scale,fast,lean,calls:R.info.render.calls,sd:P.distanceTo(HOME)/KS,w:PA?PA.t/PA.dur:0,dur:PA&&PA.dur,job,fresh:fresh.length}),
  /* only for trying views out */_:{R,ST,GAL,P,C,G,HOME,set(p,y,e){P.set(...p);yaw=y;pit=e;mode='free';speed=1e-6}},
  dispose(){bin.forEach(o=>o.dispose&&o.dispose())}};
const dt0=0;
return api};
