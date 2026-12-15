// CDAA EMS Protocol V6 â€” offline support. Bump CACHE_VERSION on every content release.
const CACHE_VERSION = 'v2';
const CACHE_NAME = `cdaa-ems-${CACHE_VERSION}`;
const CORE = [
  './', './index.html', './manifest.json',
  './data/protocols.json', './data/drugs.json', './data/skills.json',
  './assets/algorithms/page-117.jpg', './assets/algorithms/page-119.jpg',
  './assets/algorithms/page-123.jpg', './assets/algorithms/page-134.jpg',
  './assets/algorithms/page-170.jpg', './assets/algorithms/page-198.jpg',
  './icons/icon-192x192.png', './icons/icon-512x512.png', './icons/icon-maskable-512x512.png'
];

self.addEventListener('install', (event) => {
  // allSettled: one missing file must not break the whole install
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('cdaa-ems-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stale-while-revalidate: instant offline answer, silent refresh when online.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !isFont) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      if (cached) { event.waitUntil(network); return cached; }
      const res = await network;
      if (res) return res;
      if (req.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
      return Response.error();
    })
  );
});
