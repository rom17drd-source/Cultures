/* garde tout l'outil sur le téléphone ; une nouvelle version s'installe en arrière-plan et sert aussitôt : la page à jour se recharge à l'accueil, une ancienne page est rechargée d'office */
/* neuf() n'est pas attendu : recharger une page attend elle-même la fin de l'activation */
const V='cr-e3d7234f96',LISTE=['./','index.html','manifest.webmanifest','icone.png','carte.json','fond.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(LISTE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cr-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>{neuf()})));
const neuf=async()=>{const L=await self.clients.matchAll({type:'window'});await Promise.all(L.map(c=>new Promise(ok=>{const m=new MessageChannel,t=setTimeout(()=>ok(c.navigate(c.url).catch(()=>{})),900);m.port1.onmessage=()=>{clearTimeout(t);ok()};c.postMessage('neuf',[m.port2])})))};
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode=='navigate'?caches.match('index.html'):0)||fetch(e.request)))});
