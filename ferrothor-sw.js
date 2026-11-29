const V="ferrothor-v4",LOCAL=["./","index.html","ferrothor.webmanifest","ferrothor-favicon-32.png","ferrothor-apple-touch-icon.png","ferrothor-icon-192.png","ferrothor-icon-512.png","ferrothor-icon-maskable-512.png"];
const CDN=["cdnjs.cloudflare.com","cdn.jsdelivr.net","fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(LOCAL.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){ /* archivos del juego: red primero, caché sin conexión */
  e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(ch=>ch.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));return}
 if(!CDN.includes(u.hostname))return; /* librerías externas: caché primero */
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const c=res.clone();caches.open(V).then(ch=>ch.put(r,c))}return res})))});
