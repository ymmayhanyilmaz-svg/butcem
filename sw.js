// Bütçem service worker: uygulamayı internetsiz de açar.
const CACHE = "butcem-v2";
const DATA = "butcem-data"; // hatırlatma listesi ve gösterilenler
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== DATA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Sayfa: önce ağ (güncel sürüm), ağ yoksa önbellek.
// Diğer dosyalar ve yazı tipleri: önbellek, arka planda yenile.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put("./index.html", copy));
      return r;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => {
      if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});

// ---- hatırlatmalar ----
async function readJ(k) { const r = await (await caches.open(DATA)).match(k); return r ? r.json() : null; }
async function writeJ(k, v) { await (await caches.open(DATA)).put(k, new Response(JSON.stringify(v), { headers: { "content-type": "application/json" } })); }

async function check() {
  const list = (await readJ("./_reminders.json")) || [];
  const shown = new Set((await readJ("./_shown.json")) || []);
  const now = Date.now();
  for (const r of list) {
    if (r.at <= now && (r.due || r.at) >= now - 864e5 && !shown.has(r.key)) {
      try {
        await self.registration.showNotification(r.title, { body: r.body, tag: r.key, icon: "icon-192.png", badge: "icon-192.png", data: { url: "./#/ozet" } });
        shown.add(r.key);
      } catch (err) { /* izin yoksa sonra yeniden denenir */ }
    }
  }
  await writeJ("./_shown.json", [...shown].slice(-500));
}

// Android (Chrome): uygulama kapalıyken de ara ara kontrol eder.
self.addEventListener("periodicsync", e => { if (e.tag === "butcem-reminders") e.waitUntil(check()); });
// Uygulama açıkken sayfa her güncellemede kontrol ister.
self.addEventListener("message", e => { if (e.data === "check") e.waitUntil(check()); });

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ("focus" in w) return w.focus();
    return self.clients.openWindow(e.notification.data?.url || "./");
  }));
});
