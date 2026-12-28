const CACHE = 'pb-shell-v6';
const PRECACHE = ['/', '/manifest.json', '/icon.svg', '/icon-light.svg'];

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
    (async () => {
      const cache = await caches.open(CACHE);
      if (!(await cache.match('/'))) {
        const keys = await caches.keys();
        for (const k of keys.filter((k) => k.startsWith('pb-shell-') && k !== CACHE)) {
          const old = await caches.open(k);
          const hit = (await old.match('/', { ignoreSearch: true })) || (await old.match('/index.html'));
          if (hit) await cache.put('/', hit);
        }
      }
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k.startsWith('pb-shell-') && k !== CACHE).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.pathname.includes('/api/') || url.pathname.includes('/__pb_') || url.pathname === '/sw.js') return;

  const fetchAndCache = async () => {
    const res = await fetch(request);
    if (res.ok) {
      const cache = await caches.open(CACHE);
      await cache.put(request, res.clone());
      await cache.put('/', res.clone());
    }
    return res;
  };

  e.respondWith(
    (async () => {
      if (request.mode === 'navigate') {
        const cached = (await caches.match(request)) || (await caches.match('/'));
        if (url.searchParams.get('capture') === '1' && cached) {
          e.waitUntil(fetchAndCache().catch(() => {}));
          return cached;
        }
        if (cached) {
          const update = fetchAndCache();
          e.waitUntil(update.catch(() => {}));
          return await Promise.race([
            update.catch(() => cached),
            new Promise((r) => setTimeout(() => r(cached), 3500)),
          ]);
        }
        return await fetchAndCache();
      }
      return fetch(request).catch(() => caches.match(request)).then((r) => r || Response.error());
    })()
  );
});
