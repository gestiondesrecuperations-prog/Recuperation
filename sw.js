/* GESTION JOURS FÉRIÉS — PWA update-first service worker.
   HTML is deliberately NOT cached: each launch gets the latest GitHub Pages file.
   This avoids reopening an old cached index.html after deployment. */
const SW_VERSION = 'gjf-pwa-update-first-2026-12-08-branding-final-4';

self.addEventListener('install', (event) => {
  // Activate the new worker immediately after a deployment.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Remove caches created by earlier service-worker versions, including old HTML.
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Only handle app-page navigations. Always ask GitHub Pages for a fresh HTML file.
  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(fetch(new Request(request, { cache: 'no-store' })));
  }
});
