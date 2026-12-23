/* Plays offline after the first visit. Change VERSION whenever you deploy new files. */
const VERSION = 'v2';
const FILES = ['./', 'index.html', 'half-asleep.html', 'thirsty.html', 'last-match.html', 'engine.js', 'eye.js', 'plant.js', 'candle.js', 'hints.js', 'ads.js', 'ads-config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
/* network first, so a new deploy shows at once; the cache is the fallback */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
