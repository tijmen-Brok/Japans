// Offline support: keeps a copy of the app on the device. Version c5f001926c
const CACHE = "jp-trip-c5f001926c";
const FILES = ["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","app.js","app.css","core.js","modules/advanced-1.js","modules/advanced-2.js","modules/advanced-3.js","modules/advanced-4.js","modules/advanced-5.js","modules/basics-1.js","modules/basics-2.js","modules/basics-3.js","modules/basics-4.js","modules/basics-5.js","modules/daily-sentences.js","modules/daily-words.js","modules/loanwords.js","modules/my-modules.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) { // fonts: use the network, fall back to the cache
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  // the app: network first so updates show up straight away, the saved copy when offline
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
