const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(e.request.method=='GET')caches.open('v1').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
