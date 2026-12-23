/* Nature kit for the 3D worlds (garden now, map later): one sun, painted leaves, ground, water, sky, trees and things made of real materials.
   Pictures: tn-la.webp (leaf sheet, 4 x 4 cells) and tn-dat.webp (grey ground sheet, 4 x 2 seamless cells), painted by tools/thien-nhien;
   tn-co.webp is the meadow tile of the journey map (cap 1 map and garden share one lawn).
   Works with the three.js r128 inside g3d.min.js (window.THREE, only some classes are there). Everything here is our own drawing and code. */
(()=>{'use strict';
const TN=window.TN={},base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
const pic=n=>fetch(base+n).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>new Promise((ok,no)=>{const i=new Image(),u=URL.createObjectURL(b);i.onload=()=>{ok(i);URL.revokeObjectURL(u)};i.onerror=no;i.src=u}));
let imgs=null;TN.ready=Promise.all([pic('tn-la.webp'),pic('tn-dat.webp'),pic('tn-co.webp')]).then(a=>{imgs=a;TN.ok=1});
/* 'nhe' = lighter drawing for weak devices and the television */
TN.level=()=>{if(window.TN_LEVEL)return window.TN_LEVEL;let k=0;try{k=+localStorage.getItem('tn-nhe')||0}catch(e){}
  return Date.now()-k<12096e5||/[?&]tv\b/.test(location.search)||/DauDenTV|Android TV|BRAVIA|MiTV|AFT/i.test(navigator.userAgent)||(navigator.deviceMemory&&navigator.deviceMemory<3)||(navigator.hardwareConcurrency||4)<4?'nhe':'cao'};
/* this device was slow even with fewer pixels and little grass: open light for the next two weeks */
TN.slow=()=>{try{localStorage.setItem('tn-nhe',Date.now())}catch(e){}};

let T,U,M={},made=false;
const lin=h=>new T.Color(h).convertSRGBToLinear(),V=(x,y,z)=>new T.Vector3(x,y,z),hx=h=>{const c=lin(h);return`vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`};
function dataTex(data,w,h,type,mip){const t=new T.Texture();t.isDataTexture=true;t.image={data,width:w,height:h};t.format=1023;t.type=type;t.flipY=false;t.unpackAlignment=1;t.wrapS=t.wrapT=mip?1000:1001;t.magFilter=1006;t.minFilter=mip?1008:1006;t.generateMipmaps=!!mip;t.needsUpdate=true;return t}
const half=(()=>{const f=new Float32Array(1),i=new Int32Array(f.buffer);return v=>{f[0]=v;const x=i[0],s=x>>16&0x8000,e=(x>>23&255)-112,m=x&0x7fffff;return e<=0?s:e>30?s|0x7bff:s|e<<10|m>>13}})();
TN.map=(n,fn)=>{const d=new Uint16Array(n*n*4);for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++)for(const v of fn(i,j))d[k++]=half(v);return dataTex(d,n,n,1016,false)};

/* ---------- light and shared shader text ---------- */
const DAY={sun:[-.68,.66,.14],sunC:['#ffe3bb',2.55],sky:['#b9cfe6',1.25],gnd:['#a3a878',.72],top:'#3f8cd4',mid:'#9accf0',haze:'#c9dfee',night:0},
 NIGHT={sun:[-.5,.75,-.42],sunC:['#a9c0ff',.95],sky:['#7c90d8',.62],gnd:['#4a5a78',.3],top:'#141c4e',mid:'#3a4c96',haze:'#6d80bd',night:1};
const COMMON=`
#define FOOT(u) (1.-smoothstep(.5,2.2,max(length(dFdx(u)),length(dFdy(u)))*512.))
#define TNSAT(c) (max(mix(vec3(dot(c,vec3(.25,.65,.10))),c,1.02),0.))
#include <packing>
uniform vec3 uSun,uSunC,uSky,uGnd,uTop,uMid,uHaze;uniform sampler2D uSh,uG1,uG2;uniform mat4 uShM;uniform float uT,uNight,uFog,uShN,uSnow;uniform vec3 uPetal;uniform vec4 uBal[3];
float shTap(vec2 u,float z){return step(z,unpackRGBAToDepth(texture2D(uSh,u)))+0.;}
float shade(vec3 w){vec4 c=uShM*vec4(w,1.);vec2 u=c.xy;if(c.z>=1.||u.x<.002||u.y<.002||u.x>.998||u.y>.998)return 1.;
 vec2 q=u*uShN-.5,f=fract(q),b=(floor(q)+.5)/uShN;float s=1./uShN;
 #ifdef SOFT
 float r=0.;for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){vec2 o=vec2(float(i),float(j));vec2 k=clamp(2.-abs(o-f)-.0,0.,1.);k=mix(k,vec2(1.),step(abs(o-f),vec2(1.)));r+=shTap(b+o*s*1.9,c.z)*k.x*k.y;}
 return r/9.;
 #else
 return mix(mix(shTap(b,c.z),shTap(b+vec2(s,0.),c.z),f.x),mix(shTap(b+vec2(0.,s),c.z),shTap(b+vec2(s),c.z),f.x),f.y);
 #endif
}
float cloudSh(vec2 p){return mix(1.,.72,smoothstep(.52,.75,texture2D(uG2,p/2300.+uT*vec2(.0016,.0007)).r))*(1.-uBal[0].w*smoothstep(uBal[0].z,uBal[0].z*.55,distance(p,uBal[0].xy)))*(1.-uBal[1].w*smoothstep(uBal[1].z,uBal[1].z*.55,distance(p,uBal[1].xy)))*(1.-uBal[2].w*smoothstep(uBal[2].z,uBal[2].z*.55,distance(p,uBal[2].xy)));}
vec3 skyCol(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHaze,uMid,smoothstep(0.,.2,h));c=mix(c,uTop,smoothstep(.1,.75,h));float s=max(dot(d,uSun),0.);return c+uSunC*(.05*pow(s,8.)+.10*pow(s,64.));}
vec3 airy(vec3 c,vec3 w){vec3 e=w-cameraPosition;float l=length(e);float f=1.-exp(-pow(max(l-1000.-max(cameraPosition.y-500.,0.)*1.15,0.)*uFog,1.25));f*=mix(1.,.55,smoothstep(0.,300.,w.y));return mix(c,skyCol(normalize(vec3(e.x,abs(e.y)*.15,e.z))),f);}
vec3 amb(vec3 n){return mix(uGnd,uSky,n.y*.5+.5);}
vec3 bump(vec3 n,vec3 p,float h){vec3 dx=dFdx(p),dy=dFdy(p);vec3 r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
`,END=`
gl_FragColor.rgb=TNSAT(gl_FragColor.rgb);
#include <tonemapping_fragment>
#include <encodings_fragment>
`;
const WIND=`vec3 wind(vec3 w,float k){float g=sin(w.x*.012+w.z*.009+uT*.9)*.5+.5;float a=sin(uT*1.7+w.x*.05+w.z*.04)*.6+sin(uT*3.1+w.x*.13-w.z*.09+w.y*.1)*.4;return vec3(.9,-.12,.42)*k*(a*(.35+.9*g)+g*.6);}
`;
function mat(o){const m=new T.ShaderMaterial(Object.assign({uniforms:Object.assign({},U,o.u||{})},o.p||{}));m.vertexShader=o.v;m.fragmentShader=o.f;m.defines=o.d||{};m.extensions={derivatives:true};m.side=o.side===undefined?0:o.side;if(o.a2c)m.alphaToCoverage=true;return m}

TN.init=function(three){if(made)return TN;made=true;T=TN.T=three;const lv=TN.level();TN.light=lv==='nhe';
  const la=new T.Texture(imgs[0]);la.magFilter=1006;la.minFilter=1008;la.generateMipmaps=true;la.anisotropy=TN.light?1:4;la.flipY=false;la.needsUpdate=true;
  const c=document.createElement('canvas');c.width=2048;c.height=1024;const x=c.getContext('2d');x.drawImage(imgs[1],0,0);const g=[0,1].map(r=>{const cs=[0,1,2,3].map(i=>x.getImageData(i*512,r*512,512,512).data),d=new Uint8Array(512*512*4);for(let k=0;k<512*512*4;k++)d[k]=cs[k&3][k&~3];const t=dataTex(d,512,512,1009,true);t.anisotropy=TN.light?1:4;return t});
  const co=new T.Texture(imgs[2]);co.wrapS=co.wrapT=1000;co.magFilter=1006;co.minFilter=1008;co.anisotropy=TN.light?2:8;co.flipY=false;co.needsUpdate=true;const wv=x.getImageData(0,512,512,512).data,wd=new Uint8Array(512*512*4),wh=(i,j)=>wv[((j&511)*512+(i&511))*4];for(let j=0,k=0;j<512;j++)for(let i=0;i<512;i++,k+=4){const s=q=>Math.max(0,Math.min(255,128+q*6));wd[k]=wh(i,j);wd[k+1]=s(wh(i+1,j)-wh(i-1,j));wd[k+2]=s(wh(i,j+1)-wh(i,j-1));wd[k+3]=255}const wt=dataTex(wd,512,512,1009,true);wt.anisotropy=TN.light?1:4;
  U=TN.U={uCo:{value:co},uWv:{value:wt},uSun:{value:V(0,1,0)},uSunC:{value:lin('#fff')},uSky:{value:lin('#fff')},uGnd:{value:lin('#fff')},uTop:{value:lin('#fff')},uMid:{value:lin('#fff')},uHaze:{value:lin('#fff')},uPetal:{value:lin('#fff')},uSh:{value:null},uShM:{value:new T.Matrix4()},uShN:{value:2048},uT:{value:0},uBal:{value:[0,1,2].map(()=>new T.Vector4(0,0,1,0))},uNight:{value:0},uFog:{value:1/3400},uSnow:{value:0},uLa:{value:la},uG1:{value:g[0]},uG2:{value:g[1]}};
  const soft=TN.light?{}:{SOFT:1};
  /* leaves: cards from the leaf sheet, lit as one round crown */
  const leafV=(depth)=>`attribute vec3 aux;varying vec2 vU;varying vec3 vN,vW,vX,vC;uniform float uT;${WIND}
  void main(){vU=uv;vX=aux;vec4 p=vec4(position,1.);vec3 n=normal;vC=vec3(1.);
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
  #endif
  #ifdef USE_INSTANCING_COLOR
  vC=instanceColor;
  #endif
  vec4 w=modelMatrix*p;vN=normalize(mat3(modelMatrix)*n);${depth?'':'w.xyz+=wind(w.xyz,aux.y);'}vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  M.leaf=mat({side:2,a2c:1,d:{},v:leafV(0),f:`varying vec2 vU;varying vec3 vN,vW,vX,vC;uniform sampler2D uLa;${COMMON}
  void main(){vec4 t=texture2D(uLa,vU);vec2 s=vU*2048.;float l=max(0.,.5*log2(max(dot(dFdx(s),dFdx(s)),dot(dFdy(s),dFdy(s)))));float a=t.a*(1.+l*.22);a=(a-.5)/max(fwidth(a),.0001)+.5;if(a<.25)discard;
  vec3 so=texture2D(uLa,vU,4.).rgb;t.rgb=mix(so,t.rgb,mix(.62,.30,smoothstep(250.,900.,length(cameraPosition-vW))));vec3 c=pow(t.rgb,vec3(2.2));float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float white=1.-smoothstep(.12,.3,(mx-mn)/max(mx,.001));
  c=mix(c*mix(vec3(1.),vC,step(vX.z,1.5)),c*vC*1.15,white);c=mix(c,c*vec3(1.16,1.04,.72),clamp(vX.z,0.,1.)*(1.-white));c*=mix(vec3(.78,.84,.74),vec3(1.),white);
  vec3 n=normalize(vN),v=normalize(cameraPosition-vW);
  #ifdef SNOW
  if(uSnow>0.){float k=texture2D(uG2,vW.xz/40.+vW.y/31.).r;float q=smoothstep(.62,.80,k*.55+t.g*.5+vX.x*.14)*smoothstep(.3,.8,vX.x);c=mix(c,vec3(.80,.86,.95),q*.9*uSnow);}
  #endif
  float nl=dot(n,uSun),sh=mix(.52,1.,shade(vW+uSun*9.+n*6.))*cloudSh(vW.xz);float d=clamp((nl+.3)/1.3,0.,1.);
  float back=pow(clamp(dot(-v,uSun)*.5+.5,0.,1.),3.)*clamp(.6-nl*.6,0.,1.);
  vec3 o=c*(uSunC*sh*(d*mix(.62,1.,vX.x))+amb(n)*mix(.55,1.,vX.x));o+=c*vec3(1.15,1.25,.4)*uSunC*sh*(.06+.42*back)*vX.x*(1.-white*.5);
  gl_FragColor=vec4(airy(o,vW),clamp(a,0.,1.));${END}}`});
  M.leafS=mat({side:2,a2c:1,d:{SNOW:1},v:M.leaf.vertexShader,f:M.leaf.fragmentShader});
  M.leafD=mat({side:2,v:leafV(1),f:`varying vec2 vU;varying vec3 vN,vW,vX,vC;uniform sampler2D uLa;\n#include <packing>\nvoid main(){if(texture2D(uLa,vU).a<.45)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});
  /* things made of wood, straw, stone, lime wall, cloth: colour per corner, grain from the ground sheet. aT = [material, light of its own] */
  const propV=`attribute vec3 color;attribute vec2 aT;varying vec2 vU,vT;varying vec3 vN,vW,vC;
  void main(){vU=uv;vT=aT;vC=color;vec4 p=vec4(position,1.);vec3 n=normal;
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
  #endif
  #ifdef USE_INSTANCING_COLOR
  vC*=instanceColor;
  #endif
  vec4 w=modelMatrix*p;vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`;
  M.prop=mat({d:soft,v:propV,f:`varying vec2 vU,vT;varying vec3 vN,vW,vC;${COMMON}
  void main(){vec4 a=texture2D(uG1,vU),b=texture2D(uG2,vU);float m=floor(vT.x+.5),h=.5,k=0.,lo=.8,hi=1.2;
  if(m<.5){h=b.r*.45+a.b*.55;k=.35;lo=.82;hi=1.14;}else if(m<1.5){h=b.g;k=.6;lo=.72;hi=1.18;}else if(m<2.5){h=b.b;k=.8;lo=.68;hi=1.24;}else if(m<3.5){h=a.a*.45+b.r*.55;k=1.6;lo=.62;hi=1.28;}else if(m<4.5){h=b.a;k=1.1;lo=.66;hi=1.22;}else if(m<5.5){h=a.b;k=.12;lo=.95;hi=1.05;}else if(m<6.5){h=b.r*.6+a.b*.4;k=.22;lo=.86;hi=1.12;}else{h=a.r;k=.7;lo=.72;hi=1.2;}
  vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float pale=smoothstep(.25,.8,dot(vC,vec3(.33)));vec3 c=vC*mix(1.,mix(lo,hi,h),1.-pale*.55);
  float moss=step(2.5,m)*step(m,4.5)*smoothstep(.42,.75,b.r+n.y*.22-.08)*.7;c=mix(c,${hx('#66783a')}*(.6+.8*a.r),moss);
  if(uSnow>0.&&vT.y<.05&&(m==2.||m==3.)&&vW.y<170.){float q=smoothstep(.60,.70,n.y*.42+texture2D(uG2,vW.xz/120.).r*.5+(b.r-.5)*.1)*uSnow;c=mix(c,vec3(.8,.86,.95),q);}
  n=bump(n,vW,h*k*.75*FOOT(vU));vec3 v=normalize(cameraPosition-vW);float nl=max(dot(n,uSun),0.),sh=shade(vW+normalize(vN)*1.4+uSun*1.2)*cloudSh(vW.xz);
  vec3 o=c*(uSunC*nl*sh+amb(n));float f=pow(1.-max(dot(n,v),0.),4.);float gl=m>4.5&&m<5.5?1.:.25;vec3 hh=normalize(v+uSun);o+=gl*(uSunC*sh*nl*pow(max(dot(n,hh),0.),48.)*.35+uSky*f*.12);
  o+=vC*vT.y*(1.+uNight*1.6);gl_FragColor=vec4(airy(o,vW),1.);${END}}`});
  M.prop2=mat({side:2,d:soft,v:propV,f:M.prop.fragmentShader});
  M.propD=mat({side:2,v:`void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*p;}`,f:`#include <packing>\nvoid main(){gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});
  /* sky with thin drifting cloud */
  M.sky=mat({side:1,p:{depthWrite:false},v:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,f:`varying vec3 vD;${COMMON}
  void main(){vec3 d=normalize(vD);vec3 c=skyCol(d);if(d.y>.004){vec2 p=d.xz/(d.y+.22);float k=texture2D(uG2,p*.21+uT*.0007).r*.6+texture2D(uG2,p*.57+uT*.0012+.4).r*.27+texture2D(uG2,p*1.7+uT*.002).r*.13;float e=texture2D(uG2,(p-uSun.xz*.05)*.21+uT*.0007).r*.6+.2;float m=smoothstep(.5,.74,k)*smoothstep(.0,.16,d.y);
  vec3 w=mix(vec3(.72,.79,.9),vec3(1.5,1.45,1.36),smoothstep(-.12,.14,k-e+.02));c=mix(c,mix(w,uMid*1.6,uNight),m*mix(.9,.45,uNight));}
  c+=(1.-uNight)*uSunC*1.6*smoothstep(.9992,.9997,dot(d,uSun))+uNight*vec3(1.5,1.4,1.1)*smoothstep(.9988,.9991,dot(d,normalize(vec3(.32,.42,-.85))));
  gl_FragColor=vec4(c,1.);${END}}`});
  return TN};
TN.M=M;
/* sun, sky and colours of the hour; returns the lights that the app's own figures need */
TN.sunlight=function(scene,night,radius){const L=night?NIGHT:DAY,s=(u,h,k)=>u.value.copy(lin(h)).multiplyScalar(k||1);U.uSun.value.set(...L.sun).normalize();s(U.uSunC,...L.sunC);s(U.uSky,...L.sky);s(U.uGnd,...L.gnd);s(U.uTop,L.top);s(U.uMid,L.mid);s(U.uHaze,L.haze);U.uNight.value=L.night;
  const d=new T.DirectionalLight(0xffffff,1);d.color.copy(U.uSunC.value);d.position.copy(U.uSun.value).multiplyScalar(1500);d.castShadow=true;const N=TN.light?1024:2048;d.shadow.mapSize.set(N,N);U.uShN.value=N;const c=d.shadow.camera;c.left=c.bottom=-radius;c.right=c.top=radius;c.near=300;c.far=2700;c.updateProjectionMatrix();d.shadow.bias=-.0012;d.shadow.normalBias=1.2;scene.add(d);
  const h=new T.HemisphereLight(0xffffff,0xffffff,1);h.color.copy(U.uSky.value);h.groundColor.copy(U.uGnd.value);scene.add(h);TN.sun=d;return d};
TN.syncShadow=()=>{const s=TN.sun&&TN.sun.shadow;if(s&&s.map){U.uSh.value=s.map.texture;U.uShM.value.copy(s.matrix)}};
TN.sky=()=>{const m=new T.Mesh(new T.SphereGeometry(5200,32,20),M.sky);m.renderOrder=-5;m.frustumCulled=false;return m};
TN.mat=mat;TN.glsl={COMMON,END,WIND};TN.hx=hx;TN.lin=lin;

/* ---------- builders ---------- */
const rnd=s=>()=>(s=(s*16807+11)%2147483647)/2147483647;TN.rnd=rnd;
const geo=(o)=>{const g=new T.BufferGeometry();for(const k in o)if(k!=='i')g.setAttribute(k,new T.Float32BufferAttribute(o[k][0],o[k][1]));if(o.i)g.setIndex(o.i);g.computeBoundingSphere();return g};
/* leaf cards */
class Leaves{constructor(){this.p=[];this.n=[];this.u=[];this.x=[];this.i=[]}
  quad(P,N,uv,aux){const b=this.p.length/3;for(let k=0;k<4;k++){this.p.push(...P[k]);const n=N[k]||N;this.n.push(...(Array.isArray(N[0])?N[k]:N));this.u.push(...uv[k]);this.x.push(...(Array.isArray(aux[0])?aux[k]:aux))}this.i.push(b,b+1,b+2,b,b+2,b+3)}
  /* one spray: middle c, facing f, turned r about f; light direction n */
  card(c,f,r,w,h,cell,n,aux,flip){const F=V(...f).normalize(),t=Math.abs(F.y)>.9?V(1,0,0):V(0,1,0);let X=t.clone().cross(F).normalize(),Y=F.clone().cross(X);const cs=Math.cos(r),sn=Math.sin(r),A=X.clone().multiplyScalar(cs).addScaledVector(Y,sn),B=Y.clone().multiplyScalar(cs).addScaledVector(X,-sn);
    const q=(a,b)=>[c[0]+A.x*a*w/2+B.x*b*h/2,c[1]+A.y*a*w/2+B.y*b*h/2,c[2]+A.z*a*w/2+B.z*b*h/2];this.quad([q(-1,-1),q(1,-1),q(1,1),q(-1,1)],n,cellUV(cell,flip),aux)}
  /* a standing card on its foot (grass, flowers, fern): direction a, lean out */
  stand(x,y,z,a,w,h,lean,cell,aux,ny=.75){const c=Math.cos(a),s=Math.sin(a),ox=-s*lean*h,oz=c*lean*h,H=h*Math.sqrt(Math.max(.05,1-lean*lean));const n=V(-s*lean*.9,ny,c*lean*.9).normalize().toArray(),lo=[aux[0]*.55,0,aux[2]];this.quad([[x-c*w/2,y,z-s*w/2],[x+c*w/2,y,z+s*w/2],[x+c*w/2+ox,y+H,z+s*w/2+oz],[x-c*w/2+ox,y+H,z-s*w/2+oz]],n,cellUV(cell),[lo,lo,aux,aux])}
  /* a long leaf (palm frond, banana leaf): foot o, heading a, rises then hangs */
  frond(o,a,L,W,rise,drop,row,aux,seg=5,fold=.28){const c=Math.cos(a),s=Math.sin(a),v0=row?.625:.5,vm=v0+.0625,v1=v0+.125,P=t=>{const r=L*(t-.14*t*t*drop),y=L*(rise*t-drop*t*t);return[o[0]+c*r,o[1]+y,o[2]+s*r]};let pr=null;
    for(let i=0;i<=seg;i++){const t=i/seg,p=P(t),w=W/2,f=fold*w*(1-.4*t),e=[[p[0]-s*w,p[1]-f,p[2]+c*w],p,[p[0]+s*w,p[1]-f,p[2]-c*w]],k=[.5+t*.498,t],nn=q=>V(c*drop*t*.7-s*q*.45,.9,s*drop*t*.7+c*q*.45).normalize().toArray(),ax=[aux[0]*(.62+.38*t),aux[1]*t*t,aux[2]];
      const cur={e,k,n:[nn(1),nn(0),nn(-1)],ax};if(pr){this.quad([pr.e[0],cur.e[0],cur.e[1],pr.e[1]],[pr.n[0],cur.n[0],cur.n[1],pr.n[1]],[[pr.k[0],v0],[k[0],v0],[k[0],vm],[pr.k[0],vm]],[pr.ax,ax,ax,pr.ax]);this.quad([pr.e[1],cur.e[1],cur.e[2],pr.e[2]],[pr.n[1],cur.n[1],cur.n[2],pr.n[2]],[[pr.k[0],vm],[k[0],vm],[k[0],v1],[pr.k[0],v1]],[pr.ax,ax,ax,pr.ax])}pr=cur}}
  geo(){return geo({position:[this.p,3],normal:[this.n,3],uv:[this.u,2],aux:[this.x,3],i:this.i})}
  get empty(){return!this.p.length}}
const cellUV=(c,flip)=>{const x=(c%4)/4,y=(c>>2)/4,e=.0015,a=x+e,b=x+.25-e,t=y+e,d=y+.25-e;return flip?[[b,d],[a,d],[a,t],[b,t]]:[[a,d],[b,d],[b,t],[a,t]]};
/* solid parts; tex: 0 lime wall, 1 wood, 2 straw, 3 stone, 4 bark, 5 smooth, 6 cloth or turf */
class Parts{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.t=[];this.i=[]}
  add(g,col,tex=0,m,o={}){const P=g.attributes.position,N=g.attributes.normal,b=this.p.length/3,c=lin(col),k=1/(o.tile||60),nm=m&&new T.Matrix3().getNormalMatrix(m),a=V(0,0,0),n=V(0,0,0),su=(this.p.length*.137)%1;
    for(let i=0;i<P.count;i++){a.fromBufferAttribute(P,i);n.fromBufferAttribute(N,i);const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);let u,v;if(o.uv&&g.attributes.uv){u=g.attributes.uv.getX(i)*o.uv[0];v=g.attributes.uv.getY(i)*o.uv[1]}else{const S=o.s||[1,1,1],x=a.x*S[0],y=a.y*S[1],z=a.z*S[2];if(o.g==='x'){v=x*k;u=(ay>az?z:y)*k}else if(o.g==='z'){v=z*k;u=(ay>ax?x:y)*k}else if(ay>ax&&ay>az){u=x*k;v=z*k}else{v=y*k;u=(ax>az?z:x)*k}}
      this.u.push(u+su,v+su*.7);const ao=o.ao?Math.min(1,.55+Math.max(0,a.y*(o.s?o.s[1]:1))/o.ao*.45):1;if(m){a.applyMatrix4(m);n.applyMatrix3(nm).normalize()}this.p.push(a.x,a.y,a.z);this.n.push(n.x,n.y,n.z);this.c.push(c.r*ao,c.g*ao,c.b*ao);this.t.push(tex,o.glow||0)}
    const I=g.index,cnt=I?I.count:P.count,flip=m&&m.determinant()<0;for(let i=0;i<cnt;i+=3){const q=j=>b+(I?I.getX(j):j);flip?this.i.push(q(i),q(i+2),q(i+1)):this.i.push(q(i),q(i+1),q(i+2))}return this}
  at(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){return new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz))}
  /* box standing on y; r = [rx, ry, rz] about its foot */
  box(x,y,z,w,h,d,col,tex=1,r=[0,0,0],o={}){const g=new T.BoxGeometry(w,h,d);g.translate(0,h/2,0);const long=o.g||(w>h&&w>=d?'x':d>h&&d>w?'z':'y');return this.add(g,col,tex,this.at(x,y,z,...r),Object.assign({},o,{g:long==='y'?undefined:long}))}
  cyl(x,y,z,r0,r1,h,col,tex=1,r=[0,0,0],n=10,o={}){const g=new T.CylinderGeometry(r1,r0,h,n,o.seg||1,!!o.open);g.translate(0,h/2,0);return this.add(g,col,tex,this.at(x,y,z,...r),o)}
  ball(x,y,z,sx,sy,sz,col,tex=5,r=[0,0,0],o={}){const g=new T.SphereGeometry(1,o.w||14,o.h||10);return this.add(g,col,tex,this.at(x,y,z,r[0],r[1],r[2],sx,sy,sz),Object.assign({s:[sx,sy,sz]},o))}
  /* a stone: a lumpy ball, flat below */
  stone(x,y,z,s,sy,seed,col='#a39d90',tex=3,det=2){const g=new T.IcosahedronGeometry(1,det),P=g.attributes.position,q=seed*1.7;for(let i=0;i<P.count;i++){const a=V(0,0,0).fromBufferAttribute(P,i),k=1+.16*Math.sin(a.x*2.3+q)*Math.sin(a.y*2.9+q*2)+.12*Math.sin(a.z*3.7+q*3+a.x)+.05*Math.sin(a.x*9+a.y*7+q);a.multiplyScalar(k);if(a.y<-.45)a.y=-.45;P.setXYZ(i,a.x,a.y,a.z)}smooth(g);return this.add(g,col,tex,this.at(x,y,z,0,seed*2.4,0,s,sy,s*(.8+.2*Math.sin(q))),{s:[s,sy,s],tile:38})}
  tube(pts,rad,col,tex=4,n=8,o={}){const m=pts.length,v=pts.map(p=>V(...p)),P=[],N=[],Q=[],I=[];let up=V(.3,.1,1).normalize();for(let i=0;i<m;i++){const d=v[Math.min(m-1,i+1)].clone().sub(v[Math.max(0,i-1)]).normalize(),x=up.clone().cross(d).normalize(),y=d.clone().cross(x);up=y.clone();const r=typeof rad==='function'?rad(i/(m-1)):rad[0]+(rad[1]-rad[0])*i/(m-1);for(let k=0;k<=n;k++){const a=k/n*6.2832,e=o.lump?1+o.lump*Math.sin(a*3+i*.9)*(1-i/m):1,X=x.x*Math.cos(a)+y.x*Math.sin(a),Y=x.y*Math.cos(a)+y.y*Math.sin(a),Z=x.z*Math.cos(a)+y.z*Math.sin(a);P.push(v[i].x+X*r*e,v[i].y+Y*r*e,v[i].z+Z*r*e);N.push(X,Y,Z);Q.push(k/n*Math.max(1,Math.round(r*6/40)),(o.len||0)+i/(m-1)*(o.v||2))}if(i)for(let k=0;k<n;k++){const a=(i-1)*(n+1)+k,b=a+n+1;I.push(a,a+1,b,a+1,b+1,b)}}
    return this.add(geo({position:[P,3],normal:[N,3],uv:[Q,2],i:I}),col,tex,null,{uv:[1,1],glow:o.glow})}
  lathe(pts,col,tex=0,n=24,m,o={}){if(pts[0][1]>pts[pts.length-1][1])pts=pts.slice().reverse();return this.add(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n,o.a0||0,o.a1||6.28319),col,tex,m,o)}
  geo(){return geo({position:[this.p,3],normal:[this.n,3],uv:[this.u,2],color:[this.c,3],aT:[this.t,2],i:this.i})}
  get empty(){return!this.p.length}}
/* shared normals on an unindexed ball */
function smooth(g){const P=g.attributes.position,k={},N=[];g.computeVertexNormals();const n=g.attributes.normal,key=i=>P.getX(i).toFixed(3)+','+P.getY(i).toFixed(3)+','+P.getZ(i).toFixed(3);for(let i=0;i<P.count;i++){const q=k[key(i)]||(k[key(i)]=V(0,0,0));q.x+=n.getX(i);q.y+=n.getY(i);q.z+=n.getZ(i)}for(let i=0;i<P.count;i++){const q=k[key(i)].clone().normalize();n.setXYZ(i,q.x,q.y,q.z)}}
TN.Leaves=Leaves;TN.Parts=Parts;TN.V=V;
const wrap=(leaf,part)=>({leaf:leaf&&!leaf.empty?leaf.geo():null,part:part&&!part.empty?part.geo():null});
/* a mesh group out of leaf + part shapes */
TN.group=(s,two)=>{const g=new T.Group();if(s.part){const m=new T.Mesh(s.part,two?M.prop2:M.prop);m.castShadow=true;m.customDepthMaterial=M.propD;g.add(m)}if(s.leaf){const m=new T.Mesh(s.leaf,M.leaf);m.castShadow=true;m.customDepthMaterial=M.leafD;g.add(m)}return g};
TN.mesh=(b,two,cast=true)=>{const m=new T.Mesh(b.geo(),b instanceof Leaves?M.leaf:two?M.prop2:M.prop);m.castShadow=cast;m.customDepthMaterial=b instanceof Leaves?M.leafD:M.propD;return m};
/* many copies: list of [x, z, size, turn, y]; tint(i) gives a colour for the leaves */
TN.many=(parent,s,list,y,tint,cast=true)=>{if(!list.length)return;const m4=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0),out=[];for(const k of['part','leaf']){if(!s[k])continue;const im=new T.InstancedMesh(s[k],M[k==='part'?'prop':s.snow?'leafS':'leaf'],list.length);list.forEach((e,i)=>{const z=e[2]||1;m4.compose(V(e[0],(e[4]===undefined?y(e[0],e[1])-.6:e[4]),e[1]),q.setFromAxisAngle(up,e[3]||0),V(z,z*(e[5]||1),z));im.setMatrixAt(i,m4);if(k==='leaf')im.setColorAt(i,tint?tint(i):TN.vary(i))});im.frustumCulled=false;im.castShadow=cast;im.customDepthMaterial=M[k==='part'?'propD':'leafD'];parent.add(im);out.push(im)}return out};
TN.vary=i=>{const a=Math.sin(i*12.9898)*43758.5453%1,b=Math.sin(i*78.233)*12543.123%1;return new T.Color(1+a*.16+b*.05,1+a*.1,1-a*.12+b*.06)};

/* ---------- plants ---------- */
const memo={},once=(k,f)=>memo[k]||(memo[k]=f());
/* crown: leaf cards on lumps [x,y,z,r]; lit from the middle of the whole crown */
function crown(L,B,r,o){let cx=0,cy=0,cz=0,w=0;B.forEach(b=>{cx+=b[0]*b[3];cy+=b[1]*b[3];cz+=b[2]*b[3];w+=b[3]});cx/=w;cy/=w;cz/=w;let R=0;B.forEach(b=>R=Math.max(R,Math.hypot(b[0]-cx,b[1]-cy,b[2]-cz)+b[3]));cy-=R*.18;
  B.forEach((b,bi)=>{const n=Math.round((o.n||26)*Math.pow(b[3]/(o.r||16),1.5));for(let i=0;i<n;i++){const y=1-(i+.5)/n*1.9,q=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996+bi+r()*.5,d=[Math.cos(a)*q,y,Math.sin(a)*q],k=b[3]*(.6+r()*.42),p=[b[0]+d[0]*k,b[1]+d[1]*k*(o.sq||.86),b[2]+d[2]*k];
      const N=V(p[0]-cx,(p[1]-cy)*1.05,p[2]-cz),dist=N.length()/R;N.normalize().multiplyScalar(.8).add(V(...d).multiplyScalar(.55)).normalize();const f=[d[0]+(r()-.5)*.9,d[1]*.8+(r()-.5)*.7+.15,d[2]+(r()-.5)*.9],s=(o.size||16)*(.82+r()*.42),ao=Math.min(1,.22+Math.pow(Math.max(0,Math.min(1.1,dist)),1.7)*.86+Math.max(0,d[1])*.12);
      L.card(p,f,o.up?(r()-.5)*.7:r()*6.28,s,s,o.cells[(i+bi)%o.cells.length],N.toArray(),[ao,(o.sway||.55)*(.5+dist*.6),(o.warm||0)+Math.max(0,d[1])*.35*r()+r()*.12],r()<.5)}})}
const limb=(P,a,b,r0,r1,r,bend=.12,n=6,col='#8a7355')=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),k=[(r()-.5)*l*bend*2,l*bend*.3,(r()-.5)*l*bend*2],pt=[];for(let i=0;i<=5;i++){const t=i/5,e=Math.sin(t*Math.PI);pt.push([a[0]+(b[0]-a[0])*t+k[0]*e,a[1]+(b[1]-a[1])*t+k[1]*e,a[2]+(b[2]-a[2])*t+k[2]*e])}P.tube(pt,[r0,r1],col,4,n,{v:Math.max(.5,l/42)})};
function trunk(P,h,r0,r1,r,lean=0,col='#85705a',roots=5){const pt=[];for(let i=0;i<=8;i++){const t=i/8;pt.push([lean*h*t*t+Math.sin(t*4+r())*r0*.2,h*t-1.5,Math.cos(t*3.3)*r0*.25*t])}P.tube(pt,t=>r1+(r0-r1)*Math.pow(1-t,1.2)+r0*.75*Math.pow(1-t,9),col,4,10,{v:h/38,lump:.1});for(let i=0;i<roots;i++){const a=i/roots*6.283+r();limb(P,[Math.cos(a)*r0*.7,r0*1.1,Math.sin(a)*r0*.7],[Math.cos(a)*r0*2.4,-1.4,Math.sin(a)*r0*2.4],r0*.42,r0*.12,r,.08,5,col)}return pt[8]}
const K=TN.kinds={
  tree:(v=0)=>once('tree'+v,()=>{const r=rnd(31+v*17),L=new Leaves(),P=new Parts(),h=25+v*3,top=trunk(P,h,4.2,2.6,r,.08*(v-1)),B=[[top[0]+2,h+27+v*2,1,13]];const n=7+v%2;for(let i=0;i<n;i++){const a=i*2.39996+r()*.6,d=9+r()*9+(i%3===0?3:0);B.push([top[0]+Math.cos(a)*d,h+1+(i%4)*6.5+r()*4,Math.sin(a)*d,7.5+r()*4.5])}B.forEach(b=>limb(P,[top[0]*.9,h*.86,0],[b[0]*.92,b[1]-2,b[2]*.92],2.1,.7,r));crown(L,B,r,{cells:v%2?[1,1,0]:[0,0,1],size:14.5,n:27,r:11.5,warm:v===1?.4:.05});return wrap(L,P)}),
  fruit:(o='#d5362f')=>once('fruit'+o,()=>{const r=rnd(77),L=new Leaves(),P=new Parts(),top=trunk(P,20,3.6,2.3,r),B=[[0,40,0,14],[-11,31,4,11],[12,32,2,11.5],[1,30,-11,11],[3,31,11,11]];B.forEach(b=>limb(P,[top[0],17,0],[b[0]*.8,b[1]-3,b[2]*.8],1.9,.6,r));crown(L,B,r,{cells:[1,0],size:14.5,n:27,r:11.5});for(let i=0;i<22;i++){const a=i*2.4,y=24+(i*7%22),q=Math.sqrt(Math.max(.1,1-Math.pow((y-34)/19,2)))*20.5;P.ball(Math.cos(a)*q,y,Math.sin(a)*q,2.5,2.4,2.5,i%4?o:'#f0a324',5)}return wrap(L,P)}),
  bush:()=>once('bush',()=>{const r=rnd(5),L=new Leaves(),P=new Parts(),B=[[0,10,0,11],[-10,7,3,8.5],[10,7.5,2,9],[2,8,-9,9],[-3,7,10,8]];B.forEach(b=>limb(P,[0,0,0],[b[0]*.8,b[1],b[2]*.8],1.4,.5,r));crown(L,B,r,{cells:[1,0,1],size:12.5,n:24,r:10,sway:.35});return wrap(L,P)}),
  mango:()=>once('mango',()=>{const r=rnd(12),L=new Leaves(),P=new Parts(),top=trunk(P,26,5,3.3,r,.05),B=[[0,52,-1,16],[-14,40,5,13.5],[15,41,3,14],[1,39,-14,13.5],[3,38,14,13.5]];B.forEach(b=>limb(P,[top[0],22,0],[b[0]*.85,b[1]-4,b[2]*.85],2.7,.8,r));crown(L,B,r,{cells:[2,2,0],size:20,n:25,r:14,up:1});for(let i=0;i<13;i++){const a=i*2.4+.4,y=25+(i*5%17),q=19+(i%3)*2.4;P.tube([[Math.cos(a)*q*.94,y+13,Math.sin(a)*q*.94],[Math.cos(a)*q,y+4,Math.sin(a)*q]],[.35,.35],'#7a8a3c',5,4);P.ball(Math.cos(a)*q,y,Math.sin(a)*q,2.9,4.3,2.7,i%3?'#f2a71e':'#e8c033',5,[0,a,.25])}return wrap(L,P)}),
  blossom:(col,leafy)=>once('bl'+col,()=>{const r=rnd(col.length*9+col.charCodeAt(2)),L=new Leaves(),P=new Parts(),top=trunk(P,17,3.6,2.2,r,.2,'#5d463a'),B=[];for(let i=0;i<8;i++){const a=i*2.4,d=i?9+r()*10:0,b=[Math.cos(a)*d+3,30+r()*22+(i?0:14),Math.sin(a)*d,8.5+r()*2.5];B.push(b);limb(P,[top[0],15,0],[b[0],b[1]+4,b[2]],1.9,.4,r,.2,5,'#5d463a')}crown(L,B,r,{cells:[6],size:15,n:15,r:10});L.x.forEach((q,i)=>{if(i%3===2)L.x[i]=2});return Object.assign(wrap(L,P),{tint:lin(col)})}),
  fir:()=>once('fir',()=>{const r=rnd(8),L=new Leaves(),P=new Parts();P.tube([[0,-1.5,0],[0,20,0],[.4,40,0],[0,63,0]],t=>3.6*(1-t)+.3+2*Math.pow(1-t,10),'#6d5440',4,8,{v:1.6});const lv=15;for(let i=0;i<lv;i++){const t=i/(lv-1),y=8+t*51,R=23*Math.pow(1-t,.86)+2.4,n=Math.round(9-t*4.5);for(let k=0;k<n;k++){const a=k/n*6.283+i*1.1+r()*.3,Rr=R*(.88+r()*.2),c=Math.cos(a),s=Math.sin(a),dr=.34-t*.75+r()*.08,W=Rr*.86,ao=.42+t*.3,warm=.05+r()*.12,tip=[c*Rr,y-dr*Rr,s*Rr],mid=[c*Rr*.5,y-dr*Rr*.2,s*Rr*.5],N=(o)=>V(c*.75-s*o,.75,s*.75+c*o).normalize().toArray(),uv=cellUV(4),mu=(uv[0][0]+uv[1][0])/2,sw=.4+t*.4;
      const e=(p,o,d)=>[p[0]-s*W*.5*o,p[1]-d,p[2]+c*W*.5*o];/* bough: two bent halves with drooping sides */
      const A=[0,y+.6,0],cv=(uv[0][1]+uv[2][1])/2;for(const o of[-1,1]){const v=o>0?uv[0][1]:uv[2][1];L.quad([A,mid,e(mid,o,W*.1),e(A,o,W*.1)],[N(0),N(0),N(o*.6),N(o*.6)],[[uv[0][0],cv],[mu,cv],[mu,v],[uv[0][0],v]],[[ao*.35,0,warm],[ao+.2,sw*.4,warm],[ao+.15,sw*.4,warm],[ao*.35,0,warm]]);L.quad([mid,tip,e(tip,o,W*.14),e(mid,o,W*.1)],[N(0),N(0),N(o*.6),N(o*.6)],[[mu,cv],[uv[1][0],cv],[uv[1][0],v],[mu,v]],[[ao+.2,sw*.4,warm],[Math.min(1,ao+.5),sw,warm+.15],[Math.min(1,ao+.42),sw,warm+.1],[ao+.15,sw*.4,warm]])}}}
    for(let k=0;k<3;k++)L.card([0,60,0],[Math.cos(k*1.05),0,Math.sin(k*1.05)],1.5708,17,9,4,[Math.cos(k),.7,Math.sin(k)],[1,.6,.2]);return Object.assign(wrap(L,P),{snow:1})}),
  /* Christmas dress for a fir: small lights, balls, star */
  dress:()=>once('dress',()=>{const P=new Parts(),C=['#e0333a','#f4c33a','#3a8fe0','#e96fa6','#f3f0e6'];for(let i=0;i<34;i++){const t=(i+.5)/34,y=13+t*45,R=23*Math.pow(1-(y-8)/51,.86)+1.6,a=i*2.4;i%2?P.ball(Math.cos(a)*R,y-R*(.3-.7*(y-8)/51),Math.sin(a)*R,1.7,1.7,1.7,C[i%5],5,[0,0,0],{w:10,h:7}):P.ball(Math.cos(a)*R,y-R*(.28-.7*(y-8)/51),Math.sin(a)*R,.95,.95,.95,'#ffd98a',5,[0,0,0],{glow:2.2,w:6,h:5})}
    const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,q=i%2?2.5:5.6;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}const g=new T.ExtrudeGeometry(s,{depth:.8,bevelEnabled:true,bevelSize:.7,bevelThickness:.9,bevelSegments:2});g.translate(0,0,-.4);P.add(g,'#f6c445',5,P.at(0,67.5,0),{glow:.55});return wrap(null,P)}),
  palm:(v=0)=>once('palm'+v,()=>{const r=rnd(3+v*7),L=new Leaves(),P=new Parts(),H=50+v*8,lean=15+v*5,pt=[];for(let i=0;i<=11;i++){const t=i/11;pt.push([lean*t*t,H*t-1.5,Math.sin(t*2.4+v)*3])}P.tube(pt,t=>3.1-1.3*t+2.1*Math.pow(1-t,8)+.18*Math.sin(t*150),'#a08e74',4,9,{v:H/22});const o=pt[11];o[1]+=1;for(let i=0;i<22;i++){const q=i/22,a=i*2.39996,up=1.15-q*1.45;L.frond(o,a,37+r()*7-q*5,14.5,up,.78+r()*.2+q*.05,0,[.6+.4*(1-q),1.5,.02+r()*.2],7,.5)}for(let i=0;i<5;i++){const a=i*1.3;P.ball(o[0]+Math.cos(a)*3.4,o[1]-3.2,o[2]+Math.sin(a)*3.4,2.7,3.1,2.7,i%2?'#7d8a3a':'#8c6a3e',5)}return wrap(L,P)}),
  banana:()=>once('banana',()=>{const r=rnd(21),L=new Leaves(),P=new Parts();P.tube([[0,-1.5,0],[.5,12,0],[0,31,0]],[5,2.6],'#a9b46a',4,10,{v:.7});P.tube([[10,-1,7],[10.5,14,8]],[2.6,1.2],'#a9b46a',4,8,{v:.4});for(let i=0;i<9;i++){const q=i/9;L.frond([0,29,0],i*2.39996,33+r()*6-q*4,15.5,1.25-q*.95,.75+r()*.15,1,[.78+.22*(1-q),1.4,.12+r()*.25],6,.35)}for(let i=0;i<4;i++)L.frond([10.5,13,8],i*1.7+.4,17,9,1.1,.8,1,[.8,.8,.2],4,.35);
    P.tube([[0,31,0],[7,30,5],[9,22,7]],[1.2,.9],'#7f8f42',5,6);for(let j=0;j<4;j++)for(let i=0;i<7;i++){const a=i/7*6.283+j*.4;P.ball(9+Math.cos(a)*3.1,24-j*3.6,7+Math.sin(a)*3.1,1.05,2.9,1.05,j>2?'#c9cf45':'#f0c62f',5,[Math.sin(a)*.5,0,-Math.cos(a)*.5],{w:7,h:6})}P.ball(9,8.5,7,1.7,3,1.7,'#7b2f45',5);return wrap(L,P)}),
  bamboo:()=>once('bamboo',()=>{const r=rnd(9),L=new Leaves(),P=new Parts();for(let i=0;i<9;i++){const a=i*2.4,d=2+i*1.15,x=Math.cos(a)*d,z=Math.sin(a)*d,H=48+r()*24,lx=Math.cos(a)*(6+r()*10),lz=Math.sin(a)*(6+r()*10),at=t=>[x+lx*t*t,H*t-1,z+lz*t*t];const pt=[];for(let k=0;k<=9;k++)pt.push(at(k/9));P.tube(pt,t=>1.45*(1-t*.62),i%3?'#8fae4c':'#a7b85a',5,7);for(let k=1;k<9;k++){const p=at(k/9);P.cyl(p[0],p[1],p[2],1.62*(1-k*.069),1.62*(1-k*.069),.7,'#d3d9a0',5,[0,0,0],7)}
      for(let k=0;k<8;k++){const t=.38+k*.085,p=at(Math.min(1,t)),b=r()*6.28,s=17+r()*6,q=[p[0]+Math.cos(b)*6,p[1]+2,p[2]+Math.sin(b)*6];L.card(q,[Math.cos(b),.35,Math.sin(b)],(r()-.5)*.4,s,s,3,V(q[0]*.05+Math.cos(b)*.4,.62,q[2]*.05+Math.sin(b)*.4).normalize().toArray(),[.45+t*.55,1.3*t,.1+r()*.3],r()<.5)}}return wrap(L,P)}),
  fern:()=>once('fern',()=>{const L=new Leaves();for(let i=0;i<4;i++)L.stand(0,-.5,0,i*.785,20,15,(i%2?.16:-.16),5,[1,.25,.12]);return wrap(L)}),
  fernTree:()=>once('fernTree',()=>{const r=rnd(6),L=new Leaves(),P=new Parts();P.tube([[0,-1,0],[1,10,0],[0,22,0]],[4,2.8],'#6d523c',4,9,{v:.8});for(let i=0;i<15;i++){const q=i/15;L.frond([0,22,0],i*2.4,25,12,.95-q*.8,.75,0,[.75+.25*(1-q),1,0],5,.2)}return wrap(L,P)}),
  meadow:()=>once('meadow',()=>{const L=new Leaves();for(let i=0;i<2;i++)L.stand(0,-.4,0,i*1.57+.3,13,13,i?.1:-.1,9,[1,.6,2]);return wrap(L)}),
  tulip:()=>once('tulip',()=>{const L=new Leaves();for(let i=0;i<2;i++)L.stand(0,-.3,0,i*1.57+.4,13,14.5,.06,13,[1,.5,2]);return wrap(L)}),
  rice:()=>once('rice',()=>{const L=new Leaves();for(let i=0;i<2;i++)L.stand(0,-.5,0,i*1.57+.2,16,12.5,i?.12:-.12,8,[1,.8,2]);return wrap(L)}),
  reed:()=>once('reed',()=>{const L=new Leaves();for(let i=0;i<3;i++)L.stand(0,-2.5,0,i*1.05,15,24,.08,12,[1,1,.12]);return wrap(L)}),
  lily:()=>once('lily',()=>{const L=new Leaves(),e=cellUV(14);for(let i=0;i<4;i++){const a=i*1.9,d=i?9+i*2:0,s=i?6.4-i*.8:8,x=Math.cos(a)*d,z=Math.sin(a)*d,c=Math.cos(a*2)*s,q=Math.sin(a*2)*s;L.quad([[x-c+q,.25+i*.12,z-q-c],[x+c+q,.25+i*.12,z+q-c],[x+c-q,.25+i*.12,z+q+c],[x-c-q,.25+i*.12,z-q+c]],[0,1,0],e,[1,0,.1])}return wrap(L)}),
  lotus:()=>once('lotus',()=>{const P=new Parts();for(let k=0;k<3;k++)for(let i=0;i<9-k*2;i++){const a=i/(9-k*2)*6.283+k*.4,t=[1.12,.72,.3][k],m=new T.Matrix4().makeRotationY(-a).multiply(P.at(.9,1.4,0,0,0,-t)),g=new T.SphereGeometry(1,8,8);g.scale(.55,3.4-k*.3,1.55);g.translate(0,3,0);P.add(g,['#f2a3c0','#f8c3d6','#fde6ec'][k],5,m)}P.ball(0,3,0,1.5,1.3,1.5,'#e9b930',5);return wrap(null,P)}),
  stones:(v=0)=>once('stones'+v,()=>{const P=new Parts();P.stone(0,1.6,0,9,6.5,v+1,'#9f998c');P.stone(9,.8,4,5.4,4,v+3,'#b0a999');P.stone(-7,.4,6,3.8,2.7,v+5,'#8d887c',3,1);return wrap(null,P)}),
  big:()=>once('big',()=>{const r=rnd(55),L=new Leaves(),P=new Parts(),top=trunk(P,44,11,7,r,.06,'#8b7862',9),B=[[2,106,0,25],[-30,84,8,23],[32,86,4,24],[4,82,31,23],[-6,86,-31,23],[-24,98,-14,19],[24,99,18,19],[-16,96,24,18],[22,95,-22,19],[46,72,-4,15],[-44,70,-2,15]];B.forEach((b,i)=>limb(P,[top[0],i<5?40:44,0],[b[0]*.85,b[1]-7,b[2]*.85],i<5?5.5:3.4,1.2,r,.14,7,'#8b7862'));for(let i=0;i<14;i++){const a=i*2.4,q=17+i%4*6,x=Math.cos(a)*q,z=Math.sin(a)*q;P.tube([[x,66,z],[x*1.02+1,34,z],[x*.98,i%3?18:0,z+1]],[.55,i%3?.2:.7],'#94806a',4,5,{v:1.4})}
    crown(L,B,r,{cells:[0,1,0],size:22,n:40,r:21,warm:.12,sway:.8});for(let i=0;i<34;i++){const b=B[i%B.length],a=r()*6.283,y=r()*1.2-.2,q=Math.sqrt(Math.max(.05,1-y*y*.7)),k=b[3]*1.0;L.card([b[0]+Math.cos(a)*q*k,b[1]+y*k*.86,b[2]+Math.sin(a)*q*k],[Math.cos(a),y+.2,Math.sin(a)],r()*6,10,10,6,[Math.cos(a)*.7,.6,Math.sin(a)*.7],[1,.8,2])}return wrap(L,P)})};
/* thatched roof: thick hip roof with hanging straw in rows */
TN.thatch=(L,P,x,y,z,w,d,h,o={})=>{const rows=o.rows||4,rid=o.ridge===undefined?.42:o.ridge,at=t=>{const e=1-t,c=.86+.14*e;return[(w/2)*(rid+(1-rid)*e)*c,h*(1-Math.pow(e,1.18)),(d/2)*(.03+.97*e)*c]};const pos=[],nor=[],uv=[],I=[];const n=8;for(let s=0;s<4;s++)for(let i=0;i<=n;i++){const q=at(i/n),C=[[-1,1],[1,1],[1,-1],[-1,-1]],a=C[s],b=C[(s+1)%4],nn=[[0,.7,.7],[.7,.7,0],[0,.7,-.7],[-.7,.7,0]][s];for(const k of[a,b]){pos.push(x+k[0]*q[0],y+q[1],z+k[1]*q[2]);nor.push(...nn);uv.push((s%2?k[1]*q[2]:k[0]*q[0])/46,i/n*h/34)}if(i){const m=pos.length/3;I.push(m-4,m-3,m-2,m-3,m-1,m-2)}}P.add(geo({position:[pos,3],normal:[nor,3],uv:[uv,2],i:I}),o.col||'#c9a25a',2,null,{uv:[1,1]});
  P.tube([[x-w*rid/2-4,y+h-.6,z],[x,y+h+.4,z],[x+w*rid/2+4,y+h-.6,z]],[2.9,2.9],'#b48d48',2,9,{v:.35});for(const k of[-.34,0,.34])P.add(new T.TorusGeometry(3.1,.35,5,14),'#6b5230',5,P.at(x+k*w*rid,y+h,z,0,Math.PI/2,0));P.box(x,y-1.6,z,w*.94,1.8,d*.94,'#6b5230',1);
  for(let j=0;j<rows;j++){const t=j/rows*.9,q=at(t),q2=at(Math.min(1,t+.3)),len=(h/rows)*1.05+4;for(let s=0;s<4;s++){const sx=s%2?0:1,W=(sx?q[0]:q[2])*2+2,m=Math.max(1,Math.round(W/22));for(let k=0;k<m;k++){const c=-W/2+(k+.5)*W/m,sg=s===0||s===1?1:-1,wd=W/m*1.16,top=q[1]+len*.62,out=1.6,uvs=cellUV(15),a=len*.55;const rt=Math.max(.2,(sx?at(Math.min(1,t+len/h*.62))[0]:at(Math.min(1,t+len/h*.62))[2])*2/W),mk=(u,v)=>{const hh=v?top:q[1]-len*.38,oo=v?-(len*.62)*((sx?q[2]-q2[2]:q[0]-q2[0])/Math.max(1,q2[1]-q[1])):out;const X=(c+u*wd/2)*(v?rt:1);return sx?[x+X,y+hh,z+sg*(q[2]+oo+.6)]:[x+sg*(q[0]+oo+.6),y+hh,z+X]};const n0=sx?[0,.62,sg*.78]:[sg*.78,.62,0];L.quad([mk(-1,0),mk(1,0),mk(1,1),mk(-1,1)],n0,[uvs[0],uvs[1],uvs[2],uvs[3]],[[.92,0,0],[.92,0,0],[.75,0,0],[.75,0,0]])}}}};
})();
