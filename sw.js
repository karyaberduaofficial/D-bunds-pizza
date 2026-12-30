const CACHE_NAME = 'bunds-pizza-pwa-v4';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/logo-bunds.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/otr-van.svg',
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
  './assets/crust-keju.jpg'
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
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/JS/CSS so updates arrive fresh, falling back to cache offline
  if (request.destination === 'document' || request.destination === 'script' || request.destination === 'style') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          return res;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for food photos & static icons
  event.respondWith(
    caches.match(request).then((hit) =>
      hit || fetch(request).then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        return res;
      })
    )
  );
});
