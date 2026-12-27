const CAJA = 'biblioteca-62ac502a59'; const LISTA = ["./","AppEntry-48f714e4418c0aa30c30ea469acf86f4.js","app.webmanifest","favicon.ico","fondo-claro.d3933a0d38a2b3bc064444417ed9b450.jpg","fondo-oscuro.99dc5477f993473c87dffd953975a28c.jpg","icono-180.c6a6ef8df8ad67a962799ad7dd044410.png","icono-180.png","icono-192.png","icono-512.png","index-a05bf8e672c61c44b5303a870a47522e.js","logo-animado.svg","logo-uai.31fe74935af186afdcc4948eeffdbc8e.png","registro.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(LISTA)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('biblioteca-') && x !== CAJA).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return;
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
