// Al cambiar cualquier archivo, sube este número para que los móviles se actualicen
const V = "calorias-1";
const F = ["./", "index.html", "app.css", "movil.css", "alimentos.js", "app.js", "movil.js", "manifest.webmanifest", "figtree.woff2", "gabarito.woff2", "icono-180.png", "icono-192.png", "icono-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("calorias-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method === "GET") e.respondWith(caches.open(V).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request))); });
