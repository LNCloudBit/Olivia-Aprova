const CACHE_NAME = 'olivia-aprova-v7';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './logo-olivia.jpg'
];

// 1. Instala rápido: só o essencial (sem o vídeo)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// 2. Limpa caches antigos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// 3. Intercepta requisições
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Vídeo: busca no cache se já existir; se não, baixa e salva em segundo plano
  if (url.pathname.endsWith('/intro.mp4')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((networkResponse) => {
          // Só salva se a resposta for completa (status 200)
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // Demais arquivos: Cache first
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});