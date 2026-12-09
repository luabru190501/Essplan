/* Macht die App offline nutzbar. Immer zuerst frisch aus dem Internet, sonst aus dem Speicher. */
const CACHE = "essplan-v13";
const FILES = ["./", "index.html", "app.js", "daten.js", "sync-config.js", "haushalt.js", "kalender.js", "start.js", "extras.js", "basis.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== self.location.origin) return; /* Firebase, Schriften usw. nicht anfassen */
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
