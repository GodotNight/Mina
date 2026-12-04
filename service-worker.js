const C='mina-psalms-v3';const F=['./','index.html','manifest.json','css/style.css','js/storage.js','js/favorites.js','js/search.js','js/reader.js','js/loader.js','js/app.js','data/psalms.json','assets/logo.png','assets/icons/icon-192.png','assets/icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
