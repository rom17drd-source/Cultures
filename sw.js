/* garde tout l'outil sur le téléphone ; une nouvelle version s'installe en arrière-plan et sert à l'ouverture suivante */
const V='cr-9b238e3e51',LISTE=['./','index.html','manifest.webmanifest','icone.png','carte.json','fond.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(LISTE.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cr-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode=='navigate'?caches.match('index.html'):0)||fetch(e.request)))});
