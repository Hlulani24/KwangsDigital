/* Kwangs Digital service worker: makes the site installable, caches the app shell, and shows push notifications. */
const CACHE = "kd-shell-v1";

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/", "/images/icon-192.png"])).catch(() => {}));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return; // never touch Supabase / Cloudinary calls

  if (req.mode === "navigate") {
    // Network first so updates show immediately; fall back to the saved shell when offline.
    e.respondWith(fetch(req).catch(() => caches.match("/")));
    return;
  }
  if (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/images/")) {
    e.respondWith(
      caches.open(CACHE).then(async (c) => {
        const hit = await c.match(req);
        const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
        return hit || net;
      })
    );
  }
});

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  const title = d.title || "Kwangs Digital";
  e.waitUntil(
    Promise.all([
      self.registration.showNotification(title, {
        body: d.body || "You have a new update.",
        icon: "/images/icon-192.png",
        badge: "/images/icon-192.png",
        tag: d.tag || "kd-update",
        renotify: true,
        data: { url: d.url || "/#/admin" },
      }),
      "setAppBadge" in self.navigator && typeof d.count === "number"
        ? (d.count > 0 ? self.navigator.setAppBadge(d.count) : self.navigator.clearAppBadge()).catch(() => {})
        : Promise.resolve(),
    ])
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || "/#/admin";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if ("focus" in w) { w.navigate && w.navigate(target).catch(() => {}); return w.focus(); }
      }
      return self.clients.openWindow(target);
    })
  );
});
