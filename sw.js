/* TF Tournaments service worker. Network-first for app files so deployments update. */
const CACHE_NAME = "tf-v5";
const APP_SHELL = [
  "./",
  "./index.html",
  "./firebase-config.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function cacheResponse(request, response) {
  if (response && (response.ok || response.type === "opaque")) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone()).catch(() => undefined);
  }
  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const isFirebaseLibrary = url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/");
  const isGoogleFont = url.hostname === "fonts.gstatic.com" || url.hostname === "fonts.googleapis.com";

  // Stable versioned Firebase libraries and font assets: cache-first, then network.
  if (isFirebaseLibrary || isGoogleFont) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      return cacheResponse(request, response);
    })());
    return;
  }

  // App-origin files: network-first so new HTML/config/scripts are not stuck behind an old cache.
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        return await cacheResponse(request, response);
      } catch (error) {
        const cached = await caches.match(request);
        return cached || Response.error();
      }
    })());
  }
});

self.addEventListener("push", event => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (error) {
    payload = { notification: { body: event.data ? event.data.text() : "" } };
  }

  const notification = payload.notification || {};
  const data = payload.data || {};
  const title = notification.title || data.title || payload.title || "TF Tournaments";
  const options = {
    body: notification.body || data.body || payload.body || "You have a new tournament update.",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: data.tag || "tf-push",
    vibrate: [200, 100, 200],
    data: { url: data.url || "./" }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = new URL((event.notification.data && event.notification.data.url) || "./", self.location.origin).href;

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) {
        if ("navigate" in client) await client.navigate(targetUrl).catch(() => undefined);
        return client.focus();
      }
    }
    if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    return undefined;
  })());
});
