// Sezan Akademi · Web Push gönderici (Supabase Edge Function)
// Uygulama KAPALIYKEN bildirim gönderir.
//  Zamanlanmış (pg_cron):
//   - {tip:"seri"}      → her akşam 19:00: dün çalışıp bugün çalışmayanlara "serin yanmak üzere"
//   - {tip:"saatlik"}   → her saat başı → kişisel hatırlatma saati, sessiz saatte bekleyenler,
//                         08 günün sorusu, 12 günlük kredi, 17 ödev teslim hatırlatma,
//                         18 sınav hatırlatma, pazar 18 lig haftası bitiyor, pazar 19 veli haftalık rapor
//  Tetikleyiciler (veritabanı):
//   - messages / announcements / friendships / sinif_odevleri INSERT
//   - {tip:"pro", kim}  → Pro onaylandı
//   - {tip:"lig_gecti"} → biri seni ligde geçti
//  Yönetici (uygulamadan, giriş yapmış is_special hesap): {tip:"yonetici", hedef, baslik, govde}
// KURULUM KENDİLİĞİNDEN: VAPID anahtarları ilk çağrıda üretilir (sz_sunucu_ayar), açık anahtar app_settings.vapid_public'e yazılır.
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
      const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
      const yeniPub = b64url(await crypto.subtle.exportKey("raw", k.publicKey));
      const yeniPriv = (await crypto.subtle.exportKey("jwk", k.privateKey)).d!;
      await db.from("sz_sunucu_ayar").upsert([{ anahtar: "vapid_public", deger: yeniPub }, { anahtar: "vapid_private", deger: yeniPriv }], { onConflict: "anahtar", ignoreDuplicates: true });
      pub = (await ayarOku("vapid_public")) ?? yeniPub;
      priv = (await ayarOku("vapid_private")) ?? yeniPriv;
    }
  }
  const { data: m } = await db.from("app_settings").select("value").eq("key", "vapid_public").maybeSingle();
  if (!m || (m.value?.key ?? m.value) !== pub) await db.from("app_settings").upsert({ key: "vapid_public", value: { key: pub } }, { onConflict: "key" });
  webpush.setVapidDetails("mailto:" + (Deno.env.get("VAPID_EPOSTA") ?? "bildirim@sezanakademi.app"), pub, priv);
  return { gizli: Deno.env.get("SZ_GIZLI") ?? (await ayarOku("sz_gizli")) };
}

// ---------- Türkiye saati ----------
const TZ = "Europe/Istanbul";
const trGun = (eksi = 0) => new Date(Date.now() - eksi * 864e5).toLocaleDateString("sv-SE", { timeZone: TZ });
const trSaat = () => Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: TZ }).format(new Date()));
const trHaftaGunu = () => new Date(trGun() + "T12:00:00Z").getUTCDay(); // 0 = pazar
const trPazartesi = () => { const g = new Date(trGun() + "T12:00:00Z"), w = (g.getUTCDay() + 6) % 7; g.setUTCDate(g.getUTCDate() - w); return g.toISOString().slice(0, 10); };
const sessizMi = (bas: number | null, bit: number | null, s = trSaat()) =>
  bas == null || bit == null || bas === bit ? false : bas < bit ? s >= bas && s < bit : s >= bas || s < bit;

// Sessiz saatte gelirse sabaha ertelenen türler (diğerleri o ana özgü olduğundan hiç gönderilmez)
const ERTELENIR = new Set(["mesaj", "dond", "arkadas", "duyuru", "odev", "yonetici"]);

type Mesaj = { baslik: string; govde: string; etiket: string; url?: string };
type Abone = { endpoint: string; abonelik: webpush.PushSubscription; turler: unknown; sessiz_bas: number | null; sessiz_bit: number | null };

async function tekGonder(a: { endpoint: string; abonelik: webpush.PushSubscription }, m: Mesaj, tablo = "push_abonelik") {
  try {
    await webpush.sendNotification(a.abonelik, JSON.stringify(m), { TTL: 60 * 60 * 6 });
    return 1;
  } catch (e) {
    const kod = (e as { statusCode?: number }).statusCode;
    if (kod === 404 || kod === 410) await db.from(tablo).delete().eq("endpoint", a.endpoint); // süresi dolmuş abonelik
    return 0;
  }
}

async function gonder(kimler: string[] | null, tur: string, m: Mesaj, ek: { endpointler?: string[]; acil?: boolean } = {}) {
  if (kimler && !kimler.length) return 0;
  let n = 0;
  for (let i = 0; i < (kimler ? kimler.length : 1); i += 200) {
    let q = db.from("push_abonelik").select("endpoint,abonelik,turler,sessiz_bas,sessiz_bit");
    if (kimler) q = q.in("user_id", kimler.slice(i, i + 200));
    if (ek.endpointler) q = q.in("endpoint", ek.endpointler);
    const { data, error } = await q.limit(20000);
    if (error) throw error;
    for (const a of (data ?? []) as Abone[]) {
      if (Array.isArray(a.turler) && !a.turler.includes(tur)) continue;
      if (!ek.acil && sessizMi(a.sessiz_bas, a.sessiz_bit)) {
        if (ERTELENIR.has(tur)) await db.from("push_bekleyen").insert({ endpoint: a.endpoint, mesaj: m });
        continue;
      }
      n += await tekGonder(a, m);
    }
  }
  return n;
}

// Sessiz saat bitince bekleyenleri gönder (aynı etiketten sadece en yenisi)
async function bekleyenler() {
  await db.from("push_bekleyen").delete().lt("olusturma", new Date(Date.now() - 2 * 864e5).toISOString());
  const { data } = await db.from("push_bekleyen").select("id,endpoint,mesaj,push_abonelik(abonelik,sessiz_bas,sessiz_bit)").order("id", { ascending: false }).limit(5000);
  let n = 0;
  const gorulen = new Set<string>(), sil: number[] = [];
  for (const r of (data ?? []) as unknown as { id: number; endpoint: string; mesaj: Mesaj; push_abonelik: { abonelik: webpush.PushSubscription; sessiz_bas: number | null; sessiz_bit: number | null } | null }[]) {
    const a = r.push_abonelik;
    if (a && sessizMi(a.sessiz_bas, a.sessiz_bit)) continue;
    sil.push(r.id);
    const k = r.endpoint + "|" + r.mesaj.etiket;
    if (!a || gorulen.has(k)) continue;
    gorulen.add(k);
    n += await tekGonder({ endpoint: r.endpoint, abonelik: a.abonelik }, r.mesaj);
  }
  for (let i = 0; i < sil.length; i += 300) await db.from("push_bekleyen").delete().in("id", sil.slice(i, i + 300));
  return n;
}

// Bugün çalışmamış kullanıcılar
async function bugunCalismayanlar(ids: string[]) {
  const bugun = trGun(), sonuc: string[] = [];
  for (let i = 0; i < ids.length; i += 200) {
    const { data } = await db.from("profiles").select("id,streak_last").in("id", ids.slice(i, i + 200));
    for (const p of data ?? []) if (p.streak_last !== bugun) sonuc.push(p.id);
  }
  return sonuc;
}

async function aboneKullanicilar() {
  const { data } = await db.from("push_abonelik").select("user_id").limit(20000);
  return [...new Set((data ?? []).map((x) => x.user_id as string))];
}

async function sinifUyeleri(sinifId: string) {
  const { data } = await db.from("sinif_uyeleri").select("user_id").eq("sinif_id", sinifId);
  return (data ?? []).map((x) => x.user_id as string);
}

async function saatlik() {
  const s = trSaat(), gun = trHaftaGunu();
  let n = await bekleyenler();

  // ⏰ Kişisel hatırlatma saati
  const { data: h } = await db.from("push_abonelik").select("user_id,endpoint").eq("hatirlat_saat", s).limit(20000);
  if (h?.length) {
    const kalan = new Set(await bugunCalismayanlar([...new Set(h.map((x) => x.user_id as string))]));
    const ep = h.filter((x) => kalan.has(x.user_id)).map((x) => x.endpoint as string);
    for (let i = 0; i < ep.length; i += 200)
      n += await gonder(null, "hatirlat", { baslik: "⏰ Çalışma zamanı!", govde: "Kendi seçtiğin saat geldi. 10 soru çöz, serini koru! 💪", etiket: "hatirlat", url: "/?git=dashboard" }, { endpointler: ep.slice(i, i + 200) });
  }

  if (s === 8) n += await gonder(null, "gunun", { baslik: "☀️ Günün sorusu hazır!", govde: "Bugünün sorusunu çöz, ekstra puanı kap. Kelime de seni bekliyor!", etiket: "gunun", url: "/?git=dashboard" });

  if (s === 12) {
    const kimler = await bugunCalismayanlar(await aboneKullanicilar());
    n += await gonder(kimler, "odul", { baslik: "🎁 Günlük Kredin hazır!", govde: "Uygulamayı aç, bugünkü Kredin otomatik hesabına eklensin.", etiket: "odul", url: "/?git=dashboard" });
  }

  if (s === 17) {
    const yarin = new Date(Date.now() + 864e5).toLocaleDateString("sv-SE", { timeZone: TZ });
    const { data: od } = await db.from("sinif_odevleri").select("id,sinif_id,baslik").eq("son_tarih", yarin).limit(500);
    for (const o of od ?? []) {
      const uyeler = await sinifUyeleri(o.sinif_id);
      const { data: t } = await db.from("odev_teslim").select("user_id").eq("odev_id", o.id);
      const yapan = new Set((t ?? []).map((x) => x.user_id));
      n += await gonder(uyeler.filter((u) => !yapan.has(u)), "odev", { baslik: "📝 Ödevin yarın teslim!", govde: `"${o.baslik || "Ödev"}" ödevini henüz yapmadın. Unutma!`, etiket: "odev-" + o.id, url: "/?git=dashboard" });
    }
  }

  if (s === 18) n += await sinavHatirlat();

  if (gun === 0 && s === 18) {
    const { data: L } = await db.from("profiles").select("id").eq("lig_hafta", trPazartesi()).gt("lig_xp", 0).limit(20000);
    n += await gonder((L ?? []).map((x) => x.id as string), "lig", { baslik: "⏳ Lig haftası bu gece bitiyor!", govde: "Son saatler! Birkaç soru çöz, bir üst lige çık.", etiket: "lig-bitis", url: "/?git=leaderboard" });
  }

  if (gun === 0 && s === 19) n += await veliRapor();
  return n;
}

// 🗓️ Öğrencinin eklediği sınavlar (bulut yedeğindeki sz_sinav_<uid>) → bir gün önce akşam
const SNV_TUR: Record<string, string> = { yazili: "yazılısı", deneme: "denemesi", sozlu: "sözlüsü", proje: "proje teslimi", quiz: "kısa sınavı" };
async function sinavHatirlat() {
  const yarin = new Date(Date.now() + 864e5).toLocaleDateString("sv-SE", { timeZone: TZ });
  const { data } = await db.from("kullanici_veri").select("user_id,veri").like("anahtar", "sz_sinav_%").limit(20000);
  let n = 0;
  for (const r of data ?? []) {
    let L: { ders?: string; tarih?: string; tur?: string }[] = [];
    try { L = JSON.parse(String(r.veri ?? "[]")); } catch { continue; }
    const x = Array.isArray(L) ? L.find((k) => k && k.tarih === yarin) : null;
    if (!x) continue;
    n += await gonder([r.user_id], "sinav", { baslik: `🗓️ Yarın ${x.ders ?? ""} ${SNV_TUR[x.tur ?? ""] ?? "sınavın"} var!`, govde: "Kısa bir tekrar testi çöz, sonra erken uyu. Başarılar! 🍀", etiket: "sinav", url: "/?git=dashboard" });
  }
  return n;
}

// 👨‍👩‍👧 Veli haftalık rapor (veli sayfasından abone olan veliler)
async function veliRapor() {
  const { data: V } = await db.from("veli_push").select("endpoint,abonelik,token").limit(5000);
  let n = 0;
  const gunler = [...Array(7)].map((_, i) => trGun(i));
  for (const v of V ?? []) {
    const { data: b } = await db.from("veli_baglanti").select("user_id").eq("token", v.token).maybeSingle();
    if (!b) { await db.from("veli_push").delete().eq("endpoint", v.endpoint); continue; }
    const [{ data: p }, { data: ist }] = await Promise.all([
      db.from("profiles").select("name,streak_count").eq("id", b.user_id).maybeSingle(),
      db.from("ogrenci_istat").select("veri").eq("user_id", b.user_id).maybeSingle(),
    ]);
    const g = (ist?.veri?.g ?? {}) as Record<string, { d: number; y: number }>;
    let d = 0, y = 0, akt = 0;
    for (const k of gunler) { const x = g[k]; if (x && x.d + x.y) { akt++; d += x.d; y += x.y; } }
    const ad = p?.name || "Öğrenciniz";
    const govde = d + y
      ? `Bu hafta ${d + y} soru çözdü, başarı %${Math.round((d * 100) / (d + y))}, ${akt}/7 gün çalıştı. Seri: ${p?.streak_count ?? 0} gün 🔥`
      : "Bu hafta hiç soru çözmedi. Birlikte kısa bir hedef koymaya ne dersiniz?";
    n += await tekGonder(v, { baslik: `📊 ${ad} · haftalık rapor`, govde, etiket: "veli-rapor", url: "/#veli=" + v.token }, "veli_push");
  }
  return n;
}

// Uygulamadan gelen istek: giriş yapmış yönetici mi?
async function yoneticiMi(req: Request) {
  const t = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!t) return null;
  const { data } = await db.auth.getUser(t);
  if (!data?.user) return null;
  const { data: p } = await db.from("profiles").select("id,is_special").eq("id", data.user.id).maybeSingle();
  return p?.is_special ? data.user.id : null;
}

const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  let ayar;
  try {
    ayar = await (hazir ??= hazirla());
  } catch (e) {
    hazir = null;
    console.error("kurulum", e);
    return new Response("kurulum hatası: SQL kurulumunu çalıştır", { status: 503 });
  }
  const b = await req.json().catch(() => ({}));

  // ---- Yönetici paneli ----
  if (b.tip === "yonetici") {
    const ben = await yoneticiMi(req);
    if (!ben) return json({ hata: "Sadece yönetici gönderebilir." }, 403);
    const baslik = String(b.baslik ?? "").trim().slice(0, 80), govde = String(b.govde ?? "").trim().slice(0, 240);
    if (!baslik) return json({ hata: "Başlık boş olamaz." }, 400);
    const m: Mesaj = { baslik, govde, etiket: "yonetici-" + Date.now(), url: "/?git=duyurular" };
    let kimler: string[] | null = null;
    if (b.hedef === "test") kimler = [ben];
    else if (b.hedef === "kisi") kimler = b.kim ? [String(b.kim)] : [];
    else if (b.hedef === "sinif") {
      const sv = String(b.sinif ?? "");
      const { data } = await db.from("profiles").select("id").in("grade", [sv, sv + ". Sınıf"]).limit(20000);
      kimler = (data ?? []).map((x) => x.id as string);
    }
    const sayi = await gonder(kimler, "yonetici", m, { acil: b.hedef === "test" });
    return json({ gonderilen: sayi });
  }

  if (!ayar.gizli || req.headers.get("x-sz-gizli") !== ayar.gizli) return new Response("yetkisiz", { status: 401 });
  let sayi = 0;
  const r = b.record ?? {};

  if (b.tip === "seri") {
    const { data } = await db.from("profiles").select("id,streak_count").gt("streak_count", 0).eq("streak_last", trGun(1)).limit(5000);
    for (const p of data ?? []) {
      sayi += await gonder([p.id], "seri", { baslik: "🔥 Serin yanmak üzere!", govde: `${p.streak_count} günlük serin bu gece bitecek. Bir test çöz, alev sönmesin!`, etiket: "seri", url: "/?git=dashboard" });
    }
  } else if (b.tip === "saatlik") {
    sayi = await saatlik();
  } else if (b.tip === "pro" && b.kim) {
    sayi = await gonder([String(b.kim)], "yonetici", { baslik: "👑 Pro üyeliğin onaylandı!", govde: "Pro Özel sekmesi artık açık. Fotoğrafla soru çözme dahil her şey senin!", etiket: "pro", url: "/?git=pro" });
  } else if (b.tip === "lig_gecti" && b.kim) {
    const { data } = await db.from("profiles").select("id").eq("lig_hafta", b.hafta).eq("lig_seviye", b.seviye ?? 0).gt("lig_xp", b.eski ?? 0).lte("lig_xp", b.yeni ?? 0).neq("id", b.kim).limit(50);
    sayi = await gonder((data ?? []).map((x) => x.id as string), "lig", { baslik: `🏅 ${b.ad || "Biri"} seni geçti!`, govde: "Ligde bir sıra düştün. Birkaç soru çöz, yerini geri al!", etiket: "lig", url: "/?git=leaderboard" });
  } else if (b.type === "INSERT" && b.table === "messages" && r.to_id) {
    const govde = String(r.body ?? ""), p = govde.split("|"), url = "/?git=friends";
    if (govde.startsWith("[sz-dond-istek]")) sayi = await gonder([r.to_id], "dond", { baslik: `🧊 ${p[1] || "Arkadaşın"} yardım istiyor`, govde: "Serisi donmak üzere! Bir seri dondurma hediye ederek kurtarabilirsin.", etiket: "dond", url });
    else if (govde.startsWith("[sz-dond-hediye]")) sayi = await gonder([r.to_id], "dond", { baslik: `🎁 ${p[1] || "Arkadaşın"} sana seri dondurma yolladı!`, govde: "Serin güvende 💙", etiket: "dond", url });
    else if (govde.startsWith("[sz-duello]|")) sayi = await gonder([r.to_id], "mesaj", { baslik: `⚔️ ${p[3] || "Arkadaşın"} seni düelloya çağırdı!`, govde: "5 soruluk düello seni bekliyor. Mesajlardan oyna!", etiket: "dl-" + r.from_id, url });
    else if (govde.startsWith("[sz-duello-sonuc]|")) sayi = await gonder([r.to_id], "mesaj", { baslik: `🏁 ${p[2] || "Arkadaşın"} düelloyu oynadı!`, govde: "Kim kazandı? Mesajlarına bak.", etiket: "dls-" + r.from_id, url });
    else sayi = await gonder([r.to_id], "mesaj", { baslik: "💬 Yeni mesaj", govde: govde.startsWith("[") ? "Bir arkadaşın sana yazdı." : govde.slice(0, 120), etiket: "msg-" + r.from_id, url });
  } else if (b.type === "INSERT" && b.table === "announcements") {
    sayi = await gonder(null, "duyuru", { baslik: "📢 " + (r.title || "Yeni duyuru"), govde: String(r.message ?? "").slice(0, 140), etiket: "duyuru", url: "/?git=duyurular" });
  } else if (b.type === "INSERT" && b.table === "friendships" && r.b && r.status === "pending") {
    const { data: p } = await db.from("profiles").select("name").eq("id", r.a).maybeSingle();
    sayi = await gonder([r.b], "arkadas", { baslik: `🤝 ${p?.name || "Biri"} seni arkadaş olarak eklemek istiyor`, govde: "Kabul etmek için Arkadaşlar sekmesine bak.", etiket: "arkadas-" + r.a, url: "/?git=friends" });
  } else if (b.type === "INSERT" && b.table === "sinif_odevleri" && r.sinif_id) {
    const son = r.son_tarih ? ` · Son gün: ${new Date(String(r.son_tarih).slice(0, 10) + "T12:00:00Z").toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}` : "";
    sayi = await gonder(await sinifUyeleri(r.sinif_id), "odev", { baslik: "📝 Yeni ödev: " + (r.baslik || r.konu || "Ödev"), govde: `${r.soru_sayisi || 10} soru${son}`, etiket: "odev-" + r.id, url: "/?git=dashboard" });
  }
  return json({ gonderilen: sayi });
});
