// Service Worker Network-First para evitar que el navegador retenga index.html en caché
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const isDocument = request.mode === 'navigate' || request.destination === 'document';
  const isVersionManifest = request.url.includes('version.json');

  if (isDocument || isVersionManifest) {
    event.respondWith(
      fetch(request.url, { cache: 'no-store' }).catch(() => fetch(request))
    );
  }
});
