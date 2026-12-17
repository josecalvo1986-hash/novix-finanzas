const CACHE='novix-finanzas-pwa-v21';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('novix-finanzas-pwa-')&&key!==CACHE)await caches.delete(key);}await self.clients.claim();})());});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
 if(req.mode==='navigate'){
 event.respondWith((async()=>{try{const res=await fetch(req);if(res.ok)return res;throw Error('navigation');}catch(e){return (await caches.match(new URL('./index.html',ROOT).href))||Response.error();}})());return;
 }
 if(ASSETS.includes(url.href))event.respondWith((async()=>{const cached=await caches.match(req);return cached||fetch(req);})());
});
