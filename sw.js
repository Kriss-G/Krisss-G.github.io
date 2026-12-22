const V='pfandkoenig-2',F=['./','index.html','manifest.json','datenschutz.html','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pfandkoenig-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* erst das Netz (fuer Updates), ohne Internet aus dem Speicher */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r).then(a=>{if(a.ok){const k=a.clone();caches.open(V).then(c=>c.put(r,k))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||caches.match('index.html'))))});
