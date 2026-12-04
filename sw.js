const VERSION='alan-quest-shell-v3';
const BASE=new URL('./',self.location.href);
const INDEX=new URL('index.html',BASE).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll([INDEX,new URL('manifest.webmanifest',BASE).href,new URL('icon.png',BASE).href])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('alan-quest-shell-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname)||e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const backup=r.clone();try{await (await caches.open(VERSION)).put(INDEX,backup)}catch{}}return r}).catch(()=>caches.match(INDEX)));
 }else{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
 }
});
