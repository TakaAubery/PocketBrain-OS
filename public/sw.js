const CACHE = 'pb-shell-v2';
const PRECACHE = ['/', '/index.html', '/manifest.json', '/icon.svg', '/icon-light.svg'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      Promise.all(PRECACHE.map((u) => c.add(u).catch(() => {})))
    )
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k.startsWith('pb-shell-') && k !== CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.pathname.includes('/api/') || url.pathname.includes('/__pb_')) return;

  const fallback = () =>
    caches.match(request).then((r) => r || caches.match('/'));
  const timed = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4500));

  e.respondWith(
    (request.mode === 'navigate'
      ? Promise.race([fetch(request), timed])
      : fetch(request)
    )
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(request, copy));
        }
        return res;
      })
      .catch(() => fallback())
      .then((r) => r || Response.error())
  );
});
