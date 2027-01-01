/* MortaLeague offline shell. Authenticated/API data is never cached. */
const CACHE_NAME = "mortaleague-shell-20270101-fc-mobile-hq-v22";
const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/offline.html",
  "/offline.css",
  "/style.css?v=godmode-20270101",
  "/app.js?v=godmode-20270101",
  "/pwa.js?v=godmode-20270101",
  "/enhancements.css?v=godmode-20270101",
  "/enhancements.js?v=godmode-20270101",
  "/godmode.css?v=king-thor-20270101",
  "/godmode.js?v=king-thor-20270101",
  "/privacy-consent.js?v=king-thor-20270101",
  "/academy.js?v=academy-stadium-20270101",
  "/assets/mbappe-guide.webp", "/assets/mbappe-guide-cutout.webp", "/assets/mbappe-guide-hq.webp", "/fc-mobile-guide.css", "/fc-mobile-guide.js",
  "/fc-mobile-guide.css?v=fc-mobile-visual-fix-20270101",
  "/fc-mobile-guide.js?v=fc-mobile-visual-fix-20270101",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/icon-192.png",
  "/icon-512.png"
];
const STATIC_PATHS = new Set([
  "/style.css", "/app.js", "/pwa.js", "/offline.css", "/manifest.webmanifest",
  "/favicon.svg", "/icon-192.png", "/icon-512.png", "/enhancements.css", "/enhancements.js", "/godmode.css", "/godmode.js", "/privacy-consent.js", "/academy.js", "/assets/mbappe-guide.webp"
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

  const cachePromise = caches.open(CACHE_NAME);
  const updatePromise = cachePromise.then(async cache => {
    const response = await fetch(request);
    if (response && response.ok && response.type !== "opaque") {
      await cache.put(request, response.clone());
    }
    return response;
  }).catch(() => null);

  // Extend the event lifetime synchronously; the cached response can render immediately.
  event.waitUntil(updatePromise.then(() => undefined));
  event.respondWith((async () => {
    const cache = await cachePromise;
    const cached = await cache.match(request);
    if (cached) return cached;
    return (await updatePromise) || Response.error();
  })());
});
