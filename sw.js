const CACHE_NAME = 'finance-hub-v2'; // Увеличил версию

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => caches.delete(key)) // Удаляем ВСЕ старые кэши
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Не кэшируем, всегда пробуем сеть
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});