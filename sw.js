const V='vg-1';
const CORE=['./','index.html','manifest.webmanifest','vendor/d3.min.js','vendor/topojson-client.min.js','data/countries.json','data/flags.json','data/world-50m.json','data/world-110m.json','data/audio.json','data/credits.json','data/landmarks.json','data/people.json','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);const core=u.origin===location.origin&&(u.pathname.endsWith('/')||/index\.html$|\.json$|\.js$|\.webmanifest$/.test(u.pathname));
 if(core){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r)));return;}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})));});
