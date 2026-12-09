const V = 'sodo-myway-app-v1';
const FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "fonts/be-vietnam-pro-latin-400-normal.woff2",
 "fonts/be-vietnam-pro-latin-600-normal.woff2",
 "fonts/be-vietnam-pro-latin-700-normal.woff2",
 "fonts/be-vietnam-pro-vietnamese-400-normal.woff2",
 "fonts/be-vietnam-pro-vietnamese-600-normal.woff2",
 "fonts/be-vietnam-pro-vietnamese-700-normal.woff2",
 "fonts/space-grotesk-latin-600-normal.woff2",
 "fonts/space-grotesk-latin-700-normal.woff2"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Mở ngay từ bản đã lưu, đồng thời tải bản mới ngầm cho lần mở sau */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, {ignoreSearch: true});
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || (r.mode === 'navigate' ? c.match('index.html') : Response.error());
  }));
});
