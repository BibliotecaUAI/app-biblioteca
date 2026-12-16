const CAJA = 'biblioteca-6c54a9ddf0'; const LISTA = ["./","AppEntry-a90ddab92d012a45d762d23870b5bb17.js","app.webmanifest","favicon.ico","icono-180.png","icono-192.png","icono-512.png","index-2f53ee5d89280546779a612154621cb3.js","logo-uai.31fe74935af186afdcc4948eeffdbc8e.png","textura-clara.3e3b923f0e1059bb00dbd8ccc50640af.png","textura-oscura.0d6477198c7df0364a91fa3cb8c787ad.png","registro.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(LISTA)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('biblioteca-') && x !== CAJA).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return;
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
