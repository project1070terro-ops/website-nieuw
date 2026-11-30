/*
 * Minimal service worker for Project 15/70 PWA installability.
 * This worker does not aggressively cache; it lets the network handle requests.
 */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
