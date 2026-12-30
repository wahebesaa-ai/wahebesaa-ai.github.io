// Opens the app without a connection. The newest page always wins when there is one.
const CACHE = 'dev-v12';
const SHELL = ['./', './manifest.webmanifest', './icon-192.png', './icon-180.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('dev-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
async function page(req) {
  const c = await caches.open(CACHE);
  try {
    const r = await fetch(new Request(req.url, { cache: 'no-cache', signal: AbortSignal.timeout(6000) }));
    if (!r.ok) throw new Error(r.status);
    await c.put('/', r.clone());
    return r;
  } catch (err) { return (await c.match('/')) || Response.error(); }
}
async function kept(e) {
  const c = await caches.open(CACHE), hit = await c.match(e.request);
  const fresh = fetch(e.request).then((r) => { if (r.ok || r.type === 'opaque') return c.put(e.request, r.clone()).then(() => r); return r; });
  if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
  return fresh;
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate' && u.origin === location.origin && (u.pathname === '/' || u.pathname === '/index.html')) e.respondWith(page(e.request));
  else if ((u.origin === location.origin && SHELL.includes(u.pathname)) || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(kept(e));
});

self.addEventListener('push', (e) => {
  let n = {};
  try { n = e.data.json(); } catch (err) {}
  e.waitUntil(self.registration.showNotification(n.title || 'نمط حياة', { body: n.body || 'افتح التطبيق وشوف خطوتك الجاي.', tag: String(n.tag || 'app').replace(/-\d$/, ''), renotify: true, // a follow-up replaces the first one
    icon: '/icon-192.png', badge: '/badge.png', lang: 'ar', dir: 'rtl' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    const w = ws.find((x) => new URL(x.url).origin === location.origin);
    return w ? w.focus() : self.clients.openWindow('/#now');
  }));
});
