/* İnternet yokken de açılsın diye uygulama dosyalarını cihazda saklar. Dosya değişince SURUM artırılır. */
const SURUM='ff-4',DOSYA=['./','index.html','firebase.js','bulut.js','ayar.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYA.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==SURUM&&x!=='yazi').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open('yazi').then(async c=>await c.match(r)||fetch(r).then(y=>{c.put(r,y.clone());return y})));
 if(u.origin!==location.origin)return;
 e.respondWith(caches.open(SURUM).then(async c=>{const eski=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
  const yeni=fetch(r.url,{cache:'no-cache'}).then(y=>{if(y.ok)c.put(r,y.clone());return y});if(!eski)return yeni;
  return Promise.race([yeni.catch(()=>eski),new Promise(t=>setTimeout(()=>t(eski),2500))])}))});
