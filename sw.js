const CACHE_NAME = 'pendekarlab-ipsi-v17';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './assets.js',
  './data.js',
  './ai-coach.js',
  './app.js',
  './manifest.json',
  './assets/pwa-icon-192.png',
  './assets/pwa-icon-512.png',
  './assets/logo-ipsi-256.png',
  './assets/hanifan.jpg',
  './assets/iqbal.jpg',
  './assets/denny.jpg',
  './assets/pipiet.jpg',
  './assets/wewey.jpg',
  './assets/puspa.gif',
  './assets/sarah.jpg',
  './assets/yola-hendy.jpg',
  './assets/mustakim.jpg',
  './assets/jeni.jpg',
  './assets/atifa.jpg',
  './assets/logo-tapak-suci.jpg',
  './assets/logo-psht.png',
  './assets/logo-merpati-putih.png',
  './assets/logo-perisai-diri.jpg',
  './assets/logo-pagar-nusa.png',
  './assets/logo-perisai-putih.png',
  './assets/logo-persinas-asad.jpg',
  './assets/logo-bakti-negara.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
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
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});
