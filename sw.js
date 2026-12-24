const C = 'words-v1', FILES = ['./', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))) });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const own = new URL(e.request.url).origin === location.origin;
  e.respondWith(fetch(e.request, own ? { cache: 'no-cache' } : {}).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))) }
    return r;
  }).catch(async () => await caches.match(e.request) || (e.request.mode === 'navigate' && await caches.match('./')) || Response.error()));
});
