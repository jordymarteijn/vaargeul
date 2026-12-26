// Verhoog dit nummer bij elke wijziging aan het spel, dan halen apparaten de nieuwe versie op.
const VERSIE = 'vaargeul-1';
const BESTANDEN = ['./', 'index.html', 'manifest.webmanifest', 'lib/three.min.js',
  'fonts/lilita-one-latin-400-normal.woff2', 'fonts/figtree-latin-500-normal.woff2', 'fonts/figtree-latin-700-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSIE).then(c => c.addAll(BESTANDEN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vaargeul-') && k !== VERSIE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSIE).then(async c =>
    await c.match(e.request, { ignoreSearch: true }) || fetch(e.request).catch(async err => {
      if (e.request.mode === 'navigate') return c.match('index.html');
      throw err;
    })));
});
