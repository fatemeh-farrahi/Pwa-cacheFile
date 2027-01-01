const CACHE_NAME = "app-static-v1";

const FILES = [
  "/",
  "/offline.html",
  "/assets/index.js",
  "/assets/index.css",
  "/logo.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES);
    })
  );
});
