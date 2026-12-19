/* Sezan Akademi – çevrimdışı çalışma (service worker) */
const SURUM = "sz-v3";
const ANA = ["/", "/index.html", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/apple-touch-icon.png", "/favicon.ico"];
const CDN = [
  "https://esm.sh/react@18.2.0",
  "https://esm.sh/react-dom@18.2.0/client",
  "https://esm.sh/lucide-react@0.292.0",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
  "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"
];
const CDN_HOST = ["esm.sh", "cdn.jsdelivr.net", "www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];
// Canlı veri: asla önbelleğe alınmaz
const CANLI = ["supabase.co", "supabase.in", "api.aladhan.com", "api.alquran.cloud", "api.giphy.com", "youtube.com", "emailjs.com"];

self.addEventListener("install", ev => {
  ev.waitUntil((async () => {
    const c = await caches.open(SURUM);
    await Promise.all(ANA.concat(CDN).map(u => c.add(new Request(u, { cache: "reload" })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", ev => {
  ev.waitUntil((async () => {
    const k = await caches.keys();
    await Promise.all(k.filter(x => x !== SURUM).map(x => caches.delete(x)));
    await self.clients.claim();
  })());
});

const sakla = async (req, res) => {
  if (res && (res.ok || res.type === "opaque")) {
    try { const c = await caches.open(SURUM); await c.put(req, res.clone()); } catch (e) {}
  }
  return res;
};

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (!u.protocol.startsWith("http")) return;
  if (CANLI.some(h => u.hostname.includes(h))) return;

  // Sayfa: önce internet (güncel sürüm), yoksa kayıtlı kopya
  if (req.mode === "navigate") {
    ev.respondWith((async () => {
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 6000);
        const res = await fetch(req, { signal: ctl.signal }); clearTimeout(t);
        if (u.pathname === "/" || u.pathname === "/index.html") { const c = await caches.open(SURUM); c.put("/index.html", res.clone()).catch(() => {}); }
        return res;
      } catch (e) {
        return (await caches.match("/index.html")) || (await caches.match("/")) || new Response("<h1>İnternet yok</h1>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
    })());
    return;
  }

  // Kütüphaneler (sürümlü adresler): önce kayıtlı kopya
  if (CDN_HOST.includes(u.hostname)) {
    ev.respondWith((async () => {
      const k = await caches.match(req);
      if (k) return k;
      try { return await sakla(req, await fetch(req)); } catch (e) { return Response.error(); }
    })());
    return;
  }

  // Sitenin kendi dosyaları (ikonlar vb.): kayıtlı kopya + arka planda güncelle
  if (u.origin === self.location.origin) {
    ev.respondWith((async () => {
      const k = await caches.match(req);
      const ag = fetch(req).then(r => sakla(req, r)).catch(() => null);
      return k || (await ag) || Response.error();
    })());
  }
});

// Web Push: uygulama kapalıyken gelen bildirim
self.addEventListener("push", ev => {
  let d = {};
  try { d = ev.data ? ev.data.json() : {}; } catch (e) { d = { baslik: "Sezan Akademi", govde: ev.data ? ev.data.text() : "" }; }
  ev.waitUntil(self.registration.showNotification(d.baslik || "Sezan Akademi", {
    body: d.govde || "", icon: "/icon-192.png", badge: "/icon-192.png",
    tag: d.etiket || "sezan", renotify: true, data: { url: d.url || "/" }
  }));
});
// Bildirime dokununca uygulamayı aç / öne getir ve doğru sayfaya git (?git=friends gibi)
self.addEventListener("notificationclick", ev => {
  ev.notification.close();
  const hedef = new URL((ev.notification.data && ev.notification.data.url) || "/", self.location.origin);
  const git = hedef.searchParams.get("git");
  ev.waitUntil((async () => {
    const L = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of L) {
      if (!("focus" in c)) continue;
      await c.focus();
      if (git) c.postMessage({ tip: "sz-git", hedef: git });
      else if (hedef.hash && !c.url.endsWith(hedef.hash) && "navigate" in c) await c.navigate(hedef.href).catch(() => {});
      return;
    }
    if (self.clients.openWindow) await self.clients.openWindow(hedef.href);
  })());
});
