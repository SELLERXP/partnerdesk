const prefix = "pd:" + self.registration.scope;
const cacheName = prefix + "bdc5303d4430fa43";
const root = self.registration.scope;
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll([root, "./manifest.webmanifest", "./icon.svg"])),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith(prefix) && k !== cacheName) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !url.href.startsWith(root)) return;
  if (
    e.request.mode === "navigate" &&
    [root, root + "index.html"].includes(url.origin + url.pathname)
  ) {
    e.respondWith(
      fetch(e.request).catch(() =>
        caches.open(cacheName).then((c) => c.match(root)),
      ),
    );
  } else if (
    [root + "icon.svg", root + "manifest.webmanifest"].includes(url.href)
  )
    e.respondWith(caches.match(e.request).then((v) => v || fetch(e.request)));
});
