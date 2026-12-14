// Sezan Akademi · Web Push gönderici (Supabase Edge Function)
// Uygulama KAPALIYKEN bildirim gönderir.
//  - {tip:"seri"}                  → her akşam (cron): dün çalışıp bugün çalışmayanlara "serin yanmak üzere"
//  - Database Webhook (messages)   → yeni mesaj / seri dondurma isteği / hediyesi
//  - Database Webhook (announcements) → yeni duyuru herkese
// Gerekli gizli değerler (Supabase → Edge Functions → Secrets): VAPID_PUBLIC, VAPID_PRIVATE, SZ_GIZLI
// (SUPABASE_URL ve SUPABASE_SERVICE_ROLE_KEY Supabase tarafından otomatik verilir.)
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
webpush.setVapidDetails(
  "mailto:" + (Deno.env.get("VAPID_EPOSTA") ?? "bildirim@sezanakademi.app"),
  Deno.env.get("VAPID_PUBLIC")!,
  Deno.env.get("VAPID_PRIVATE")!,
);

type Mesaj = { baslik: string; govde: string; etiket: string; url?: string };

async function gonder(kimler: string[] | null, tur: string, m: Mesaj) {
  let q = db.from("push_abonelik").select("endpoint,abonelik,turler");
  if (kimler) q = q.in("user_id", kimler);
  const { data, error } = await q;
  if (error) throw error;
  let n = 0;
  for (const a of data ?? []) {
    if (Array.isArray(a.turler) && !a.turler.includes(tur)) continue;
    try {
      await webpush.sendNotification(a.abonelik, JSON.stringify(m), { TTL: 60 * 60 * 6 });
      n++;
    } catch (e) {
      const kod = (e as { statusCode?: number }).statusCode;
      if (kod === 404 || kod === 410) await db.from("push_abonelik").delete().eq("endpoint", a.endpoint); // süresi dolmuş abonelik
    }
  }
  return n;
}

const trGun = (eksi = 0) => new Date(Date.now() - eksi * 864e5).toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });

Deno.serve(async (req) => {
  if (req.headers.get("x-sz-gizli") !== Deno.env.get("SZ_GIZLI")) return new Response("yetkisiz", { status: 401 });
  const b = await req.json().catch(() => ({}));
  let sayi = 0;

  if (b.tip === "seri") {
    const { data } = await db.from("profiles").select("id,streak_count").gt("streak_count", 0).eq("streak_last", trGun(1)).limit(5000);
    for (const p of data ?? []) {
      sayi += await gonder([p.id], "seri", { baslik: "🔥 Serin yanmak üzere!", govde: `${p.streak_count} günlük serin bu gece bitecek. Bir test çöz, alev sönmesin!`, etiket: "seri" });
    }
  } else if (b.type === "INSERT" && b.table === "messages" && b.record?.to_id) {
    const r = b.record, govde = String(r.body ?? ""), p = govde.split("|");
    if (govde.startsWith("[sz-dond-istek]")) sayi = await gonder([r.to_id], "dond", { baslik: `🧊 ${p[1] || "Arkadaşın"} yardım istiyor`, govde: "Serisi donmak üzere! Bir seri dondurma hediye ederek kurtarabilirsin.", etiket: "dond" });
    else if (govde.startsWith("[sz-dond-hediye]")) sayi = await gonder([r.to_id], "dond", { baslik: `🎁 ${p[1] || "Arkadaşın"} sana seri dondurma yolladı!`, govde: "Serin güvende 💙", etiket: "dond" });
    else if (govde.startsWith("[sz-duello]|")) sayi = await gonder([r.to_id], "mesaj", { baslik: `⚔️ ${p[3] || "Arkadaşın"} seni düelloya çağırdı!`, govde: "5 soruluk düello seni bekliyor. Mesajlardan oyna!", etiket: "dl-" + r.from_id });
    else if (govde.startsWith("[sz-duello-sonuc]|")) sayi = await gonder([r.to_id], "mesaj", { baslik: `🏁 ${p[2] || "Arkadaşın"} düelloyu oynadı!`, govde: "Kim kazandı? Mesajlarına bak.", etiket: "dls-" + r.from_id });
    else sayi = await gonder([r.to_id], "mesaj", { baslik: "💬 Yeni mesaj", govde: govde.startsWith("[") ? "Bir arkadaşın sana yazdı." : govde.slice(0, 120), etiket: "msg-" + r.from_id });
  } else if (b.type === "INSERT" && b.table === "announcements" && b.record) {
    sayi = await gonder(null, "duyuru", { baslik: "📢 " + (b.record.title || "Yeni duyuru"), govde: String(b.record.message ?? "").slice(0, 140), etiket: "duyuru" });
  }
  return new Response(JSON.stringify({ gonderilen: sayi }), { headers: { "Content-Type": "application/json" } });
});
