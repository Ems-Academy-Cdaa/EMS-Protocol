const CACHE_NAME = 'cdaa-ems-v1';
const ASSETS = [
  './',
  './index.html',
  './protocol.html',
  './algorithm.html',
  './drugs.html',
  './calculator.html',
  './pediatric.html',
  './css/styles.css',
  './js/app.js',
  './js/search.js',
  './js/protocol-renderer.js',
  './js/algorithm-renderer.js',
  './js/drugs-renderer.js',
  './js/calculator.js',
  './data/index.json',
  './data/drugs.json',
  './data/protocols/cardiac-arrest-adult.json',
  './data/protocols/asthma-copd-adult.json',
  './data/protocols/hypoglycemia-adult.json',
  './data/algorithms/algo-cardiac-arrest.json',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
});
