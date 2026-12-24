// Sayfayı telefonda saklar, internet yokken de açılır. Yalnız kendi önbelleğine dokunur.
const V="daga-soyle-34e9392e8c",FILES=["./", "manifest.webmanifest", "art/kufam-latin-ext.woff2", "art/kufam-latin.woff2", "art/simge-180.png", "art/simge-192.png", "art/simge-512-dolu.png", "art/simge-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("daga-soyle-")&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(e.request.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
  const saved=()=>caches.open(V).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true}));
  // Sayfanın kendisi önce internetten gelir ki güncelleme görünsün; gelmezse saklanan açılır.
  if(e.request.mode==="navigate")e.respondWith(Promise.race([fetch(e.request).then(r=>r.ok?r:Promise.reject()),new Promise((_,no)=>setTimeout(no,3000))]).catch(async()=>await saved()||fetch(e.request)));
  else e.respondWith(saved().then(r=>r||fetch(e.request)))});
