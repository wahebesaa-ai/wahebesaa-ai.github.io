// Opens the calendar without a connection. The newest page always wins when there is one.
// Caches are shared by the whole site, so this only ever touches its own.
const CACHE = 'calendar-2027';
const SHELL = ['./', 'manifest.json', 'icon-192.png', 'icon-180.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
async function page(req) {
  const c = await caches.open(CACHE);
  try {
    const r = await fetch(new Request(req.url, { cache: 'no-cache', signal: AbortSignal.timeout(6000) }));
    if (!r.ok) throw new Error(r.status);
    await c.put('./', r.clone());
    return r;
  } catch (err) { return (await c.match('./')) || Response.error(); }
}
async function kept(e) {
  const c = await caches.open(CACHE), hit = await c.match(e.request);
  const fresh = fetch(e.request).then((r) => { if (r.ok || r.type === 'opaque') return c.put(e.request, r.clone()).then(() => r); return r; });
  if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
  return fresh;
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), here = new URL('./', self.location).pathname;
  if (e.request.mode === 'navigate') { if (u.pathname === here || u.pathname === here + 'index.html') e.respondWith(page(e.request)); }
  else if ((u.origin === self.location.origin && /\.(png|json)$/.test(u.pathname)) || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(kept(e));
});
