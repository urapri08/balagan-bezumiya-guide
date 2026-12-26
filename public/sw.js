// Safe Offline PWA Service Worker for GitHub Pages:
// - Network-First for navigations, HTML, JS, CSS, and manifest so patch deploys are never stale.
// - Cache-First for static media/fonts (.webp, .png, .jpg, .svg, .woff2) for instant mobile loads.
const SHELL_CACHE = 'bb-shell-v2';
const ASSETS_CACHE = 'bb-assets-v1';
const VALID_CACHES = new Set([SHELL_CACHE, ASSETS_CACHE]);

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(Promise.all([caches.open(SHELL_CACHE), caches.open(ASSETS_CACHE)]));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => !VALID_CACHES.has(key)).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = request.mode === 'navigate';
  const isShellOrCode =
    isNavigation || /\.(html|js|mjs|css|webmanifest)$/i.test(url.pathname);

  if (isShellOrCode) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          if (isNavigation) {
            return (
              (await caches.match('./')) ||
              (await caches.match('./index.html')) ||
              Response.error()
            );
          }
          return Response.error();
        })
    );
    return;
  }

  const isStaticMedia = /\.(webp|png|jpg|jpeg|svg|woff2)$/i.test(url.pathname);
  if (!isStaticMedia) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(ASSETS_CACHE).then((cache) => cache.put(request, clone));
        }
        return response;
      });
    })
  );
});
