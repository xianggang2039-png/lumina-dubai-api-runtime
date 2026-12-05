const CACHE_NAME = 'lumina-dubai-v39';
const OFFLINE_URL = './offline.html';

const PRECACHE_URLS = [
  './',
  OFFLINE_URL,
  './manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  // 图片不参与缓存：避免缓存到半截/空响应导致白框，也避免占满配额
  if (request.destination === 'image') return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, copy);
          });
          return response;
        })
        .catch(() =>
          caches.match(request).then(
            (cached) =>
              cached ||
              caches.match(OFFLINE_URL).then(
                (offline) =>
                  offline ||
                  new Response('Offline', { status: 503, statusText: 'Offline' }),
              ),
          ),
        ),
    );
    return;
  }

  // Stale-while-revalidate: serve cached instantly, then refresh in background
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (
            response.status === 200 &&
            (response.type === 'basic' || response.type === 'cors')
          ) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, copy);
            });
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    }),
  );
});

// ── Web Push notifications ────────────────────────────────────
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    // ignore parse errors
  }
  const title = data.title || 'Lumina Dubai';
  const body = data.body || '';
  const link = data.link || '/';

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: './pwa-icon-192.png',
      badge: './pwa-icon-192.png',
      data: { link },
      tag: 'lumina-notification',
      renotify: true,
      vibrate: [200, 100, 200],
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const link = event.notification.data && event.notification.data.link
    ? event.notification.data.link
    : '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.postMessage({ type: 'NAVIGATE_TO', link });
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(link);
      }
    }),
  );
});
