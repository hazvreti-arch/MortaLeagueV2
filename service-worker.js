/* MortaLeague offline shell. Authenticated/API data is never cached. */
const CACHE_NAME = "mortaleague-shell-20261221-v1";
const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/offline.html",
  "/style.css?v=rulebook-quality-20261221",
  "/app.js?v=rulebook-quality-20261221",
  "/pwa.js?v=rulebook-quality-20261221",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/icon-192.png",
  "/icon-512.png"
];
const STATIC_PATHS = new Set([
  "/style.css", "/app.js", "/pwa.js", "/manifest.webmanifest",
  "/favicon.svg", "/icon-192.png", "/icon-512.png"
]);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(SHELL_ASSETS.map(async asset => {
      const response = await fetch(asset, { cache: "reload" });
      if (response.ok && response.type !== "opaque") await cache.put(asset, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("mortaleague-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("authorization")) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" || request.destination === "document") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put("/index.html", response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match("/offline.html")) ||
          (await caches.match("/index.html")) ||
          (await caches.match("/")) || Response.error();
      }
    })());
    return;
  }

  if (!STATIC_PATHS.has(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const update = fetch(request).then(response => {
      if (response && response.ok && response.type !== "opaque") {
        cache.put(request, response.clone());
      }
      return response;
    }).catch(() => null);

    if (cached) {
      event.waitUntil(update);
      return cached;
    }
    return (await update) || Response.error();
  })());
});
