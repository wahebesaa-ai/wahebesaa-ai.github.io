// دايمًا منجرّب الإنترنت أول، وإذا مقطوع منفتح آخر نسخة محفوظة.
const C='kq-15';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','style.css','data.js','prayer-table.js','prayer.js','lines.js','lib.js','versions.js','scene.js','samples.js','pros.js','app.js','data/content.json','manifest.webmanifest','icons/icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kq-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/admin/'))return;
 const k=u.origin+u.pathname;e.respondWith(fetch(e.request.mode==='navigate'?e.request:new Request(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,x)))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
