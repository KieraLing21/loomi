// Ưu tiên bản mới trên mạng; mất mạng thì dùng bản đã lưu (kể cả font Be Vietnam Pro).
// Không bao giờ lưu cache cuộc gọi tới Claude (api.anthropic.com).
const CACHE = "loomi-english-v2026122209";
const FILES = ["./", "index.html", "app.css", "app.js", "data.js", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("loomi-english-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const same = url.origin === location.origin, font = FONT_HOSTS.includes(url.hostname);
  if (!same && !font) return;
  e.respondWith(
    // File của app: hỏi lại máy chủ mỗi lần (no-cache), để bản mới về ngay sau khi deploy thay vì chờ ~10 phút
    (same ? fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(e.request)).then((res) => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: same }))
  );
});
