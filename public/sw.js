/* works offline; a new version is picked up the next time the app opens with a network */
const V='hatdau-84ad428916',CORE=["in-dino1.webp", "in-dino2.webp", "in-green.webp", "in-lv1.webp", "in-lv2.webp", "in-lv3.webp", "in-noel1.webp", "in-noel2.webp", "in-purple.webp", "in-que1.webp", "in-que2.webp", "in-rex.webp", "in-sinhnhat1.webp", "in-sinhnhat2.webp", "in-tet1.webp", "in-tet2.webp", "in-yellow.webp", "sol-clouds.webp", "sol-earth.webp", "sol-jupiter.webp", "sol-mars.webp", "sol-mercury.webp", "sol-moon.webp", "sol-neptune.webp", "sol-night.webp", "sol-ring.webp", "sol-saturn.webp", "sol-sky.webp", "sol-sun.webp", "sol-uranus.webp", "sol-venus.webp", "vo.js", "bai.js", "bai.css", "bai-them.js", "bai-them.css", "gifts.js", "friends.js", "world.js", "vu-tru.js", "vu-tru-am.js", "vt-g0.webp", "vt-g1.webp", "vt-g2.webp", "vt-loi-6aac50.mp3", "vt-may.webp", "vt-n0.webp", "vt-n1.webp", "vt-n2.webp", "vt-n3.webp", "vt-n4.webp", "vt-nut.webp", "vt-xa.webp", "lands.js", "age.js", "travel.js", "age-vu-tru.webp", "age-da-nang.webp", "khoi.js", "khoi-engine.js", "khoi-play.js", "./", "tv/", "tv.js", "tv.css", "g3d.min.js", "fonts.css", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png", "favicon.png", "fonts/grandstander-800.woff2", "fonts/nunito-400-800.woff2", "hoc-toan.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(async u=>{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw 0;await c.put(key(new URL(u,location.href)),new Response(await r.blob(),{headers:r.headers}))}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hatdau-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const TRIP=new URL('du-lich/',location.href).pathname;
const key=u=>{let p=u.pathname.replace(/index\.html$/,'');if(/\/hoc-toan$/.test(p))p+='.html';return u.origin+p};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  /* the recorded voice never changes under one name: fetched once, kept across updates */
  if(/\/v[ob]-\w+\.mp3$/.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open('hdvo'),hit=await c.match(u.pathname);if(hit)return hit;const r=await fetch(e.request);if(r.status===200){for(const k of await c.keys())if(new URL(k.url).pathname.slice(0,4)===u.pathname.slice(0,4))await c.delete(k);await c.put(u.pathname,r.clone())}return r})());return}
  /* the travel world for 11 to 14 is never part of the install: a file is kept when it is first opened, and stays through updates of the app.
     A file asked for by version (?v=) never changes; its older versions go when the new one is in. The page itself is asked for fresh. */
  if(u.pathname.startsWith(TRIP)){e.respondWith((async()=>{const c=await caches.open('hdtravel'),fix=/^\?v=\w+$/.test(u.search)||/\.woff2$/.test(u.pathname),k=u.origin+u.pathname+(fix?u.search:''),hit=await c.match(k);if(hit&&fix)return hit;
    const net=fetch(e.request).then(async r=>{if(r.status===200&&!r.redirected){const b=r.clone();if(fix)await c.delete(k,{ignoreSearch:true});await c.put(k,b)}return r});
    if(fix)return net.catch(async x=>{const old=await c.match(k,{ignoreSearch:true});if(old)return old;throw x});
    return hit?Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))]):net})());return}
  e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match(key(u));
    /* the space lines have their own name for every recording */
    if(hit&&/\/vt-loi-\w+\.mp3$/.test(u.pathname))return hit;
    const net=fetch(e.request).then(async r=>{if(r.ok&&!r.redirected&&r.status===200)await c.put(key(u),r.clone());return r});
    if(!hit)return net;
    if(/\.(woff2|png|webp)$/.test(u.pathname)){net.catch(()=>{});return hit}
    return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))])})())});
