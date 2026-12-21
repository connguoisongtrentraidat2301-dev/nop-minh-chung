const CACHE_NAME = 'troly-11a1-v2';
self.addEventListener('install', (event) => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (event) => {
  // Network-first passthrough so GitHub Pages updates appear immediately
  event.respondWith(fetch(event.request));
});
