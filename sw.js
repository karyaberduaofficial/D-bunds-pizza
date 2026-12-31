const CACHE_NAME = 'bunds-pizza-pwa-v6';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/logo-bunds.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/hero-v5-trio.jpg',
  './assets/hero-spread.jpg',
  './assets/pizza-meat-lover.jpg',
  './assets/pizza-cheese-pull.jpg',
  './assets/pizza-cheesy-lover.jpg',
  './assets/pizza-ayam-lada.jpg',
  './assets/pizza-smoked-beef.jpg',
  './assets/pizza-sosis-jumbo.jpg',
  './assets/pizza-premium.jpg',
  './assets/pizza-rame-rame.jpg',
  './assets/mam-salad-buah.jpg',
  './assets/minum-sinom.jpg',
  './assets/salad-sinom-pair.jpg',
  './assets/crust-original.jpg',
  './assets/crust-sosis.jpg',
  './assets/crust-nugget.jpg',
  './assets/crust-keju.jpg',
  './assets/otr-van.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isDocOrCode = req.mode === 'navigate' || /\.(html|css|js|webmanifest)$/i.test(url.pathname);
  if (isDocOrCode) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        return res;
      });
    })
  );
});
