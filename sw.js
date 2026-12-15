const CACHE = "tkl-v1";
const FILES = [
  "/touba-kheweul-lumiere/",
  "/touba-kheweul-lumiere/index.html",
  "/touba-kheweul-lumiere/manifest.json",
  "/touba-kheweul-lumiere/icon-192.png",
  "/touba-kheweul-lumiere/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
