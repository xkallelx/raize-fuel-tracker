const CACHE='vehicle-fuel-tracker-beta-r4';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192-v160.png','./icon-512-v160.png','./main-background.webp','./fuel-economy-gauge-background.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>(key.startsWith('raize-fuel-')||key.startsWith('vehicle-fuel-tracker-'))&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith((async()=>{const url=new URL(event.request.url);if(url.origin===location.origin&&(url.pathname==='/'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/sw.js'))){try{const fresh=await fetch(event.request,{cache:'no-store'});if(fresh&&fresh.ok)return fresh}catch(e){}}
const cached=await caches.match(event.request);if(cached)return cached;try{const response=await fetch(event.request);if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}return response}catch(error){return caches.match('./index.html')}})())});
