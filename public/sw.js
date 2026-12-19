const CACHE_NAME = 'bussid-mods-app-v4';
const PRECACHE_URLS = [
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/images/channel-avatar.jpg',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/downloads/') ||
    url.pathname.startsWith('/.well-known/')
  ) {
    return;
  }

  // Always fetch fresh HTML pages & assets from network first so app updates appear immediately
  const fetchPromise =
    request.mode === 'navigate'
      ? fetch(request.url, { cache: 'no-store', credentials: 'same-origin' })
      : fetch(request);

  event.respondWith(
    fetchPromise
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const cloned = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, cloned)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
