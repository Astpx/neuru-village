const C='neuru-49e68fd5e1',F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('neuru-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const saved=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined));
 const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res});
 e.respondWith(new Promise((ok,no)=>{const t=setTimeout(()=>saved().then(m=>m&&ok(m)),4000);net.then(res=>{clearTimeout(t);ok(res)},err=>{clearTimeout(t);saved().then(m=>m?ok(m):no(err))})}))});
