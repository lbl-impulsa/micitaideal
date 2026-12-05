// Modo sin conexión: primero la red (así siempre ve la última versión), si no hay señal usa la copia guardada.
const CACHE = 'mci-v1';
const BASE = ['/', '/motor.js', '/app.js', '/carta.js', '/favicon.svg', '/icon-192.png',
  '/marca/mci-marca-negativo.svg', '/marca/cartas-con-sello.svg', '/marca/sello-firma.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok || r.type === 'opaque') {
          const copia = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copia));
        }
        return r;
      })
      .catch(() =>
        caches.match(e.request).then((r) => r || (e.request.mode === 'navigate' ? caches.match('/') : Response.error()))
      )
  );
});
