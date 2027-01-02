const CACHE='notatkipro-shell-v6',RUNTIME='notatkipro-runtime-v2';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./advanced.css','./advanced.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('notatkipro-shell-')&&k!==CACHE||k.startsWith('notatkipro-runtime-')&&k!==RUNTIME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
function allowed(u){return u.origin==='https://cdn.jsdelivr.net'&&(/^\/npm\/(pdfjs-dist@4\.10\.38\/|pdf-lib@1\.17\.1\/|tesseract\.js@(?:v)?7\.0\.0\/|tesseract\.js-core@(?:v)?7\.0\.0\/|@tesseract\.js-data\/(pol|eng)\/4\.0\.0(?:_best_int)?\/)/.test(u.pathname))}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||(!allowed(u)&&u.origin!==self.location.origin))return;
 if(u.origin===self.location.origin&&!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 const external=u.origin!==self.location.origin;const cacheName=external?RUNTIME:CACHE;
 e.respondWith((async()=>{const cache=await caches.open(cacheName);if(external){const hit=await cache.match(r);if(hit)return hit;}
  try{const result=await fetch(r);if(result.ok)await cache.put(r,result.clone()).catch(()=>{});return result;}
  catch{return await cache.match(r)||(r.mode==='navigate'&&!external?await cache.match('./index.html'):Response.error())}
 })());
});

