const home = new URL('index.html', self.registration.scope).href;
const cacheName = 'malang-shell-' + self.registration.scope + '-9.67.1';
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([home, './manifest.webmanifest', './icon-192.png', './icon-512.png'])));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || event.request.mode !== 'navigate' ||
      ![self.registration.scope, home].includes(url.origin + url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const response = await fetch(event.request);
      if (response.ok) await cache.put(home, response.clone());
      return response;
    } catch (error) {
      const saved = await cache.match(home);
      if (saved) return saved;
      throw error;
    }
  })());
});
