const CACHE_NAME = "ceag-cache-v2";
const ASSETS = [
  "/ceag-app/",
  "/ceag-app/index.html",
  "/ceag-app/manifest.json",
  "/ceag-app/icons/icon-72.png",
  "/ceag-app/icons/icon-96.png",
  "/ceag-app/icons/icon-128.png",
  "/ceag-app/icons/icon-144.png",
  "/ceag-app/icons/icon-152.png",
  "/ceag-app/icons/icon-192.png",
  "/ceag-app/icons/icon-384.png",
  "/ceag-app/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request)
          .then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            return response;
          })
          .catch(() => cached)
      );
    })
  );
});
