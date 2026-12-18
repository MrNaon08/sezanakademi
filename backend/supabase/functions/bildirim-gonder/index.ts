// Sezan Akademi · Web Push gönderici (Supabase Edge Function)
// Uygulama KAPALIYKEN bildirim gönderir.
//  - {tip:"seri"}            → her akşam (pg_cron): dün çalışıp bugün çalışmayanlara "serin yanmak üzere"
//  - messages INSERT         → yeni mesaj / seri dondurma isteği / hediyesi / düello
//  - announcements INSERT    → yeni duyuru herkese
// KURULUM KENDİLİĞİNDEN: Gizli değer eklemeye gerek yok.
//  - VAPID anahtarları ilk çağrıda üretilir, sz_sunucu_ayar tablosunda saklanır (sadece sunucu okuyabilir),
//    açık anahtar app_settings.vapid_public'e yazılır (uygulama buradan okur).
//  - Tetikleyici şifresi (sz_gizli) SQL kurulumunda üretilir, aynı tablodadır.
//  (İstenirse Secrets ile ezilebilir: VAPID_PUBLIC, VAPID_PRIVATE, SZ_GIZLI)
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

const b64url = (b: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function ayarOku(anahtar: string): Promise<string | null> {
  const { data } = await db.from("sz_sunucu_ayar").select("deger").eq("anahtar", anahtar).maybeSingle();
  return data?.deger ?? null;
}

let hazir: Promise<{ gizli: string | null }> | null = null;
async function hazirla() {
  let pub = Deno.env.get("VAPID_PUBLIC") ?? "", priv = Deno.env.get("VAPID_PRIVATE") ?? "";
  if (!pub || !priv) {
    pub = (await ayarOku("vapid_public")) ?? "";
    priv = (await ayarOku("vapid_private")) ?? "";
    if (!pub || !priv) {
      // P-256 anahtar çifti üret (Web Push / VAPID)
      const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
      const yeniPub = b64url(await crypto.subtle.exportKey("raw", k.publicKey));
      const yeniPriv = (await crypto.subtle.exportKey("jwk", k.privateKey)).d!;
      // Aynı anda iki çağrı gelirse ilki kazanır
      await db.from("sz_sunucu_ayar").upsert([{ anahtar: "vapid_public", deger: yeniPub }, { anahtar: "vapid_private", deger: yeniPriv }], { onConflict: "anahtar", ignoreDuplicates: true });
      pub = (await ayarOku("vapid_public")) ?? yeniPub;
      priv = (await ayarOku("vapid_private")) ?? yeniPriv;
    }
  }
  // Uygulamanın okuduğu açık anahtar
  const { data: m } = await db.from("app_settings").select("value").eq("key", "vapid_public").maybeSingle();
  if (!m || (m.value?.key ?? m.value) !== pub) await db.from("app_settings").upsert({ key: "vapid_public", value: { key: pub } }, { onConflict: "key" });
  webpush.setVapidDetails("mailto:" + (Deno.env.get("VAPID_EPOSTA") ?? "bildirim@sezanakademi.app"), pub, priv);
  return { gizli: Deno.env.get("SZ_GIZLI") ?? (await ayarOku("sz_gizli")) };
}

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
  let ayar;
  try {
    ayar = await (hazir ??= hazirla());
  } catch (e) {
    hazir = null;
    console.error("kurulum", e);
    return new Response("kurulum hatası: SQL kurulumunu çalıştır", { status: 503 });
  }
  if (!ayar.gizli || req.headers.get("x-sz-gizli") !== ayar.gizli) return new Response("yetkisiz", { status: 401 });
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
