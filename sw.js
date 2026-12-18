// Offline működés: első megnyitáskor minden fájlt eltárol, utána net nélkül is megy.
// Frissítéskor a VERSION-t növeld, és a FILES listába vedd fel az új képeket.
const VERSION = "anat-v3";
const FILES = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "data/I.js",
  "data/II.js",
  "data/III.js",
  "data/IV.js",
  "data/core.js",
  "img/a-carotis-externa.jpg",
  "img/a-carotis-interna.jpg",
  "img/a-subclavia.jpg",
  "img/agykamrak.jpg",
  "img/branchialis-apparatus.jpg",
  "img/fej-venai.jpg",
  "img/gerinccsatorna.jpg",
  "img/gerincveloi-szelveny.jpg",
  "img/hallopalya.jpg",
  "img/hid-colliculus-facialis.jpg",
  "img/hid-trigeminus.jpg",
  "img/hypothalamus-magjai.jpg",
  "img/iv-441-0-felirattal.jpg",
  "img/iv-441-0.jpg",
  "img/iv-442-0-felirattal.jpg",
  "img/iv-442-0.jpg",
  "img/iv-443-0-felirattal.jpg",
  "img/iv-443-0.jpg",
  "img/iv-444-0-felirattal.jpg",
  "img/iv-444-0.jpg",
  "img/iv-445-0-felirattal.jpg",
  "img/iv-445-0.jpg",
  "img/iv-446-0-felirattal.jpg",
  "img/iv-446-0.jpg",
  "img/iv-447-0-felirattal.jpg",
  "img/iv-447-0.jpg",
  "img/iv-448-0-felirattal.jpg",
  "img/iv-448-0.jpg",
  "img/iv-449-0-felirattal.jpg",
  "img/iv-449-0.jpg",
  "img/iv-450-0-felirattal.jpg",
  "img/iv-450-0.jpg",
  "img/iv-451-0-felirattal.jpg",
  "img/iv-451-0.jpg",
  "img/iv-452-0-felirattal.jpg",
  "img/iv-452-0.jpg",
  "img/iv-453-0-felirattal.jpg",
  "img/iv-453-0.jpg",
  "img/iv-453-1-felirattal.jpg",
  "img/iv-453-1.jpg",
  "img/iv-454-0-felirattal.jpg",
  "img/iv-454-0.jpg",
  "img/iv-455-0-felirattal.jpg",
  "img/iv-455-0.jpg",
  "img/iv-455-1-felirattal.jpg",
  "img/iv-455-1.jpg",
  "img/iv-456-0-felirattal.jpg",
  "img/iv-456-0.jpg",
  "img/iv-456-1-felirattal.jpg",
  "img/iv-456-1.jpg",
  "img/iv-457-0-felirattal.jpg",
  "img/iv-457-0.jpg",
  "img/iv-457-1-felirattal.jpg",
  "img/iv-457-1.jpg",
  "img/iv-458-0-felirattal.jpg",
  "img/iv-458-0.jpg",
  "img/iv-458-1-felirattal.jpg",
  "img/iv-458-1.jpg",
  "img/kozepagy-colliculus-inferior.jpg",
  "img/kozepagy-colliculus-superior.jpg",
  "img/kozepagy-praetectalis.jpg",
  "img/median-metszet.jpg",
  "img/nyultvelo-decussatio-lemniscorum.jpg",
  "img/nyultvelo-decussatio-pyramidum.jpg",
  "img/nyultvelo-oliva.jpg",
  "img/rtg-lateralis.jpg",
  "img/rtg-pa.jpg",
  "img/tekinteskozpontok.jpg",
  "img/vestibularis-rendszer.jpg",
  "img/willis.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Előbb a tárolt változat (gyors, offline), közben a háttérben frissít, ha van net.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(res => {
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached);
    return cached || fresh;
  }));
});
