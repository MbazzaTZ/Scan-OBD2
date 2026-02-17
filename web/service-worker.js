// Minimal service worker to cache core assets
const CACHE_NAME = 'obd2app-cache-v1';
const ASSETS = ['/', '/index.html', '/src/main.jsx', '/src/styles.css'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((r) => r || fetch(event.request))
  );
});
