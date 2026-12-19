const CACHE_NAME = 'astra-rxlab-v7';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

const RANK_ASSETS = [
  './assets/ranks/iron_1.png', './assets/ranks/iron_2.png', './assets/ranks/iron_3.png',
  './assets/ranks/bronze_1.png', './assets/ranks/bronze_2.png', './assets/ranks/bronze_3.png',
  './assets/ranks/silver_1.png', './assets/ranks/silver_2.png', './assets/ranks/silver_3.png',
  './assets/ranks/gold_1.png', './assets/ranks/gold_2.png', './assets/ranks/gold_3.png',
  './assets/ranks/platinum_1.png', './assets/ranks/platinum_2.png', './assets/ranks/platinum_3.png',
  './assets/ranks/ascendant_1.png', './assets/ranks/ascendant_2.png', './assets/ranks/ascendant_3.png',
  './assets/ranks/immortal_1.png', './assets/ranks/immortal_2.png', './assets/ranks/immortal_3.png',
  './assets/ranks/radiant.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      // Best-effort precache of 22 rank emblems so full Rank Ladder works 100% offline
      await Promise.allSettled(RANK_ASSETS.map((u) => cache.add(u)));
    }).then(() => self.skipWaiting())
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

  // Offline cache-first for Google Fonts stylesheets & font binaries
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;
  // Strip query parameters on same-origin assets to prevent cache bloat
  const cacheKey = url.origin + url.pathname;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(cacheKey))
  );
});
