// sw.js
self.addEventListener('install', (e) => {
  console.log('[Service Worker] Install');
});

self.addEventListener('fetch', (e) => {
  // We don't need offline caching for this controller, 
  // but this empty listener is required to trigger the "Install App" banner.
});