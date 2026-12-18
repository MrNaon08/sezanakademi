// Sezan Akademi · Fotoğrafla soru çözümü (Supabase Edge Function)
// Öğrencinin çektiği soru fotoğrafını Claude'a gönderir, adım adım Türkçe çözüm döner.
//  - Sadece giriş yapmış Pro / özel hesaplar kullanabilir.
//  - Kişi başı günlük sınır: GUNLUK_SINIR (foto_cozum tablosunda sayılır).
//  - Fotoğraf hiçbir yere kaydedilmez.
// Gerekli gizli değer (Supabase → Edge Functions → Secrets), biri yeterli:
//   GEMINI_API_KEY    → Google Gemini (ÜCRETSİZ anahtar: aistudio.google.com) — varsa önce bu kullanılır
//   ANTHROPIC_API_KEY → Claude (ücretli)
//   (isteğe bağlı) GEMINI_MODEL → önce denenecek model. Bir modelin ücretsiz günlük kotası
//   dolunca (429) sıradaki ücretsiz modele geçilir: GEMINI_MODELLER listesine bak.
// (SUPABASE_URL ve SUPABASE_SERVICE_ROLE_KEY Supabase tarafından otomatik verilir.)
import { createClient } from "npm:@supabase/supabase-js@2";
import Anthropic from "npm:@anthropic-ai/sdk@1.20.0";

const GUNLUK_SINIR = 15;
const MAKS_BOYUT = 5 * 1024 * 1024; // base64 metni için üst sınır

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const GEMINI_KEY = Deno.env.get("GEMINI_API_KEY") ?? "";
// Ücretsiz kotalar model başına ayrıdır; biri dolunca sıradakine geçilir.
const GEMINI_MODELLER = [...new Set([
  Deno.env.get("GEMINI_MODEL") ?? "",
  "gemini-flash-latest",
  "gemini-2.5-flash",
  "gemini-flash-lite-latest",
  "gemini-2.5-flash-lite",
  "gemma-3-27b-it",
  "gemma-3-12b-it",
].filter(Boolean))];
const ANTHROPIC_KEY = Deno.env.get("ANTHROPIC_API_KEY") ?? "";
const claude = ANTHROPIC_KEY ? new Anthropic({ apiKey: ANTHROPIC_KEY }) : null;

class ServisHatasi extends Error {
  constructor(public durum: number, mesaj: string) { super(mesaj); }
}

// Google Gemini (ücretsiz katman) ile çözüm: modelleri sırayla dener
async function geminiTekModel(model: string, sistemMetni: string, resim: string, tur: string, istek: string) {
  const gemma = model.startsWith("gemma");
  // Gemma modelleri ayrı "sistem talimatı" kabul etmez: talimatı mesajın başına ekle
  const metinParca = gemma ? sistemMetni + "\n\n" + istek : istek;
  const govde: Record<string, unknown> = {
    contents: [{ role: "user", parts: [{ inline_data: { mime_type: tur, data: resim } }, { text: metinParca }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 8192 },
  };
  if (!gemma) govde.system_instruction = { parts: [{ text: sistemMetni }] };
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY }, body: JSON.stringify(govde) },
  );
  const j = await r.json().catch(() => ({}));
  return { durum: r.status, ok: r.ok, j };
}

async function geminiCoz(sistemMetni: string, resim: string, tur: string, istek: string): Promise<string> {
  let kotaDoldu = false;
  for (const model of GEMINI_MODELLER) {
    const { durum, ok, j } = await geminiTekModel(model, sistemMetni, resim, tur, istek);
    if (!ok) {
      console.error("Gemini hatası", model, durum, JSON.stringify(j).slice(0, 300));
      if (durum === 429) { kotaDoldu = true; continue; }       // bu modelin kotası doldu → sıradaki
      if (durum === 404 || durum === 400 || durum >= 500) continue; // model yok / desteklemiyor / geçici
      if (durum === 401 || durum === 403) throw new ServisHatasi(502, "Yapay zekâ anahtarı geçersiz (yöneticine söyle).");
      continue;
    }
    if (j?.promptFeedback?.blockReason) throw new ServisHatasi(422, "Bu fotoğraf için çözüm üretemedim. Sadece ders sorusu gönderdiğinden emin ol.");
    const parcalar = j?.candidates?.[0]?.content?.parts ?? [];
    const metin = parcalar.filter((p: { text?: string; thought?: boolean }) => p.text && !p.thought)
      .map((p: { text: string }) => p.text).join("\n").trim();
    if (metin) return metin;
  }
  if (kotaDoldu) throw new ServisHatasi(429, "Bugünlük ücretsiz yapay zekâ kotası doldu. Yarın tekrar dene.");
  throw new ServisHatasi(502, "Çözüm servisine ulaşılamadı.");
}

// Claude (ücretli) ile çözüm
async function claudeCoz(sistemMetni: string, resim: string, tur: string, istek: string): Promise<string> {
  try {
    const yanit = await claude!.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "medium" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: sistemMetni,
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: tur as "image/jpeg", data: resim } },
          { type: "text", text: istek },
        ],
      }],
    });
    if (yanit.stop_reason === "refusal") {
      throw new ServisHatasi(422, "Bu fotoğraf için çözüm üretemedim. Sadece ders sorusu gönderdiğinden emin ol.");
    }
    return yanit.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("\n").trim();
  } catch (e) {
    if (e instanceof ServisHatasi) throw e;
    if (e instanceof Anthropic.RateLimitError) throw new ServisHatasi(429, "Şu an çok yoğunuz, biraz sonra tekrar dene.");
    if (e instanceof Anthropic.APIError) {
      console.error("Claude hatası", e.status, e.message);
      throw new ServisHatasi(502, "Çözüm servisine ulaşılamadı.");
    }
    throw e;
  }
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const cevap = (govde: unknown, durum = 200) =>
  new Response(JSON.stringify(govde), { status: durum, headers: { ...CORS, "Content-Type": "application/json" } });

const trGun = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });

const sistem = (sinif: number) =>
  `Sen Sezan Akademi'de ${sinif}. sınıf öğrencilerine yardım eden sabırlı ve sevecen bir öğretmensin.
Öğrenci sana bir ödev/test sorusunun fotoğrafını gönderiyor. Görevin:
1. Fotoğraftaki soruyu oku ve "Soru:" başlığıyla kısaca yaz.
2. Çözümü "1.", "2.", "3." diye numaralanmış, kısa ve anlaşılır adımlarla anlat. ${sinif}. sınıf seviyesine uygun kelimeler kullan; gerekirse küçük bir örnek ver.
3. En sonda "Cevap:" satırında sonucu yaz (çoktan seçmeliyse şıkkıyla birlikte).
4. Ardından "İpucu:" satırında benzer sorularda işe yarayacak tek cümlelik bir taktik ver.
Kurallar: Türkçe yaz. Markdown tablo, LaTeX ya da kod bloğu kullanma; düz metin ve basit semboller (×, ÷, ², √) kullan.
Fotoğraf okunamıyorsa ya da bir ders sorusu değilse, bunu nazikçe söyle ve daha net bir fotoğraf iste; tahmin yürütme.
Sorunun çözümünden emin değilsen bunu açıkça belirt.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return cevap({ hata: "Sadece POST" }, 405);
  if (!GEMINI_KEY && !claude) return cevap({ hata: "Bu özellik henüz kurulmadı: yapay zekâ anahtarı eklenmemiş (yöneticine söyle)." }, 503);

  // 1) Kim gönderiyor?
  const jeton = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: kul, error: kErr } = await db.auth.getUser(jeton);
  if (kErr || !kul?.user) return cevap({ hata: "Giriş yapmalısın." }, 401);
  const uid = kul.user.id;

  const { data: profil } = await db.from("profiles").select("grade,is_pro,is_special").eq("id", uid).maybeSingle();
  if (!profil || !(profil.is_pro || profil.is_special)) return cevap({ hata: "Fotoğrafla çözüm Pro üyelere özel." }, 403);
  const sinif = Math.min(8, Math.max(1, parseInt(String(profil.grade)) || 5));

  // 2) Gövde
  let govde: { resim?: string; tur?: string; not?: string };
  try {
    govde = await req.json();
  } catch {
    return cevap({ hata: "Geçersiz istek." }, 400);
  }
  const resim = String(govde.resim ?? "").replace(/^data:image\/\w+;base64,/, "");
  const tur = govde.tur === "image/png" ? "image/png" : govde.tur === "image/webp" ? "image/webp" : "image/jpeg";
  if (resim.length < 1000 || resim.length > MAKS_BOYUT || !/^[A-Za-z0-9+/=]+$/.test(resim)) {
    return cevap({ hata: "Fotoğraf okunamadı ya da çok büyük." }, 400);
  }
  const not = String(govde.not ?? "").slice(0, 300);

  // 3) Günlük sınır (tablo yoksa güvenli tarafta kal: çalıştırma)
  const gun = trGun();
  const { data: kayit, error: sErr } = await db.from("foto_cozum").select("sayi").eq("user_id", uid).eq("gun", gun).maybeSingle();
  if (sErr) return cevap({ hata: "Bu özellik henüz kurulmadı (yöneticine söyle)." }, 503);
  const sayi = kayit?.sayi ?? 0;
  // Yönetici / özel hesaplar sınırsız (deneme yapabilsinler)
  if (!profil.is_special && sayi >= GUNLUK_SINIR) return cevap({ hata: `Bugünlük ${GUNLUK_SINIR} soru hakkını kullandın. Yarın yine gel!`, kalan: 0 }, 429);
  await db.from("foto_cozum").upsert({ user_id: uid, gun, sayi: sayi + 1 });

  // 4) Yapay zekâ (önce ücretsiz Gemini, yoksa Claude)
  const istek = "Bu soruyu adım adım çözer misin?" + (not ? "\nÖğrencinin notu: " + not : "");
  try {
    const metin = GEMINI_KEY
      ? await geminiCoz(sistem(sinif), resim, tur, istek)
      : await claudeCoz(sistem(sinif), resim, tur, istek);
    if (!metin) {
      await db.from("foto_cozum").upsert({ user_id: uid, gun, sayi });
      return cevap({ hata: "Çözüm oluşturulamadı, tekrar dene." }, 502);
    }
    return cevap({ cozum: metin, kalan: profil.is_special ? null : GUNLUK_SINIR - sayi - 1 });
  } catch (e) {
    // Hak yanmasın
    await db.from("foto_cozum").upsert({ user_id: uid, gun, sayi });
    if (e instanceof ServisHatasi) return cevap({ hata: e.message }, e.durum);
    console.error(e);
    return cevap({ hata: "Beklenmeyen bir hata oldu." }, 500);
  }
});
