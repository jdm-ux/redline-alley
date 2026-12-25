// Keeps the whole game on the phone. A new build is fetched in the background and used the next time the app is opened.
const V='redline-22626e35754a',FILES=["./","index.html","sim.js","dash.js","tofu-art.js","sprites.js","art.js","cars-art.js","track.js","parts-art.js","engine-art.js","garage.js","scene.js","game.js","jersey-20.woff2","manifest.webmanifest","icon-180.png","icon-240.png","icon-540.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('redline-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
