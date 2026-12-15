// CDAA EMS Protocol V6 â€” offline support. Bump CACHE_VERSION on every content release.
const CACHE_VERSION = 'v4';
const CACHE_NAME = `cdaa-ems-${CACHE_VERSION}`;
const CORE = [
  './', './index.html', './manifest.json',
  './data/protocols.json', './data/drugs.json', './data/skills.json',
  './assets/algorithms/appendix-blue.jpg',
  './assets/algorithms/appendix-gray.jpg',
  './assets/algorithms/appendix-green.jpg',
  './assets/algorithms/appendix-orange.jpg',
  './assets/algorithms/appendix-pink.jpg',
  './assets/algorithms/appendix-purple.jpg',
  './assets/algorithms/appendix-red.jpg',
  './assets/algorithms/appendix-white.jpg',
  './assets/algorithms/appendix-yellow.jpg',
  './assets/algorithms/pdf-101.jpg',
  './assets/algorithms/pdf-123.jpg',
  './assets/algorithms/pdf-125.jpg',
  './assets/algorithms/pdf-127.jpg',
  './assets/algorithms/pdf-129.jpg',
  './assets/algorithms/pdf-131.jpg',
  './assets/algorithms/pdf-134.jpg',
  './assets/algorithms/pdf-136.jpg',
  './assets/algorithms/pdf-138.jpg',
  './assets/algorithms/pdf-140.jpg',
  './assets/algorithms/pdf-179.jpg',
  './assets/algorithms/pdf-207.jpg',
  './assets/algorithms/pdf-213.jpg',
  './assets/algorithms/pdf-214.jpg',
  './assets/algorithms/pdf-93.jpg'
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
