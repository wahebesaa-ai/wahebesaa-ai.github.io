// الملفات بتنفتح من التلفون على طول، بدون ما نستنى الشبكة. كل نسخة بتنزل كاملة بالخلفية وبتحل محل اللي قبلها.
// مع كل تحديث: نفس الرقم هون وبـindex.html وadmin/index.html وversions.js.
const V=19,C='kq-'+V,IMG='kq-img-1';
const CODE=['style.css','data.js','prayer-table.js','prayer.js','lines.js','lib.js','versions.js','scene.js','samples.js','pros.js','app.js'].map(f=>f+'?v='+V);
const HOME=['news','plumbers','directory','mosque','kaaba','report','siren','history'].map(k=>'icons/s/'+k+'.webp');
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.all([caches.open(C).then(c=>c.addAll(['./?v='+V,...CODE,'fonts/rubik-arabic.woff2','fonts/rubik-hebrew.woff2','fonts/rubik-latin.woff2','manifest.webmanifest'].map(u=>new Request(u,{cache:'reload'})))),caches.open(IMG).then(c=>c.addAll(HOME)).catch(()=>{})]))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kq-')&&x!==C&&x!==IMG).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const ROOT=new URL('./',location).pathname;
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith(ROOT+'admin/')||u.pathname.endsWith('content.json'))return;
 if(q.mode==='navigate'){if(u.pathname===ROOT||u.pathname===ROOT+'index.html')e.respondWith(caches.match(ROOT+'?v='+V).then(r=>r||fetch(q)));return}
 const pic=/^(icons\/[sikp]|data\/img)\//.test(u.pathname.slice(ROOT.length));
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>{if(pic&&x.ok){const y=x.clone();e.waitUntil(caches.open(IMG).then(c=>c.put(q,y)))}return x})))});
