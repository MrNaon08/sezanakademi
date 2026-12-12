# Backend — Supabase

Sezan Akademi'nin sunucu tarafı **Supabase** üzerinde çalışır: veritabanı (PostgreSQL),
giriş/kayıt (Auth), dosya deposu (Storage), anlık bağlantı (Realtime) ve sunucu fonksiyonları (RPC).
Ayrı bir Node sunucusu yoktur; site (frontend) Supabase'e doğrudan, güvenli satır kurallarıyla (RLS) bağlanır.

Bağlantı: istemci `frontend/js/api/supabase.js` içinde oluşturulur; proje adresi ve herkese açık
"anon" anahtar `frontend/js/cekirdek/temel.js` içindedir (`eo`, `ao`). Bu anahtarın sitede görünmesi
normaldir, yetkiler RLS ile korunur. Gizli anahtarlar (service_role, şifreler)
**asla** repoya yazılmaz.

## Tablolar
| Tablo | Ne için |
|---|---|
| `profiles` | Öğrenci/öğretmen profili: ad, sınıf, puan, Pro, rol, seri, lig (`lig_hafta`, `lig_xp`, `lig_seviye`) |
| `app_settings` | Site ayarları (bakım modu, duyuru bantları, sezon vb.) |
| `roles` | Personel rolleri |
| `friendships` | Arkadaşlıklar |
| `messages` | Özel mesajlar, seri dondurma istek/hediyeleri |
| `arkadas_serileri` | Arkadaş serileri |
| `sohbet_gruplari`, `sohbet_uyeleri`, `sohbet_mesajlari` | Grup sohbetleri |
| `announcements` | Duyurular |
| `tickets`, `ticket_mesajlari` | Talep (destek) sistemi |
| `pro_requests`, `donations` | Pro başvuruları ve bağışlar |
| `tasarim_gorevleri` | Oyun tasarımcısı görevleri |
| `ortak_hedefler` | Çalışma arkadaşı haftalık hedefleri |
| `meydan_okuma` | Haftanın meydan okuması |
| `ogrenci_istat`, `veli_baglanti` | İstatistik senkronu ve veli bağlantısı |
| `okuma_kitaplar` | Okuma kayıtları |
| `push_abonelik` | Bildirim abonelikleri (cihaz başına) |
| `videos`, `dua_requests` | Videolar ve dua istekleri |

## Sunucu fonksiyonları (RPC)
`admin_add_points`, `admin_reset_points`, `admin_set_pro`, `admin_set_role`, `admin_update_profile`,
`admin_create_staff`, `admin_delete_user`, `admin_give_item`, `approve_pro`, `claim_gifts`,
`complete_profile_setup`, `mark_read`, `save_look`, `set_status`, `veli_rapor`

## Bildirimler (Web Push)
- Uygulama açıkken / arka plandayken bildirimler sunucusuz çalışır (`frontend/js/bildirim/bildirimler.js`).
- Uygulama **kapalıyken** bildirim için: `push_abonelik` tablosu, `app_settings` içinde `vapid_public`
  anahtarı ve `supabase/functions/bildirim-gonder` fonksiyonu gerekir.
  - Fonksiyonu yayınlama: `supabase functions deploy bildirim-gonder --no-verify-jwt`
  - Gizli değerler: `VAPID_PUBLIC`, `VAPID_PRIVATE`, `SZ_GIZLI` (Edge Functions → Secrets). Asla repoya yazılmaz.
  - Tetikleyiciler: her akşam 19:00 cron (`{"tip":"seri"}`), `messages` ve `announcements` için Database Webhook
    (başlık: `x-sz-gizli`).

## Depolama
`videos` kovası.

## Anlık kanallar (Realtime)
`cy-*` (Canlı Sınıf Oyunu), `gm-lobby-*`, `gx-*`, `fb-*`, `fbm-*` (online oyunlar),
`sezan-live`, `sezan-social-*`, `sezan-maint` (canlı durum, sosyal, bakım).

## Veritabanı değişiklikleri
Şema değişikliği gerektiğinde SQL, Supabase panelindeki **SQL Editor**'de çalıştırılır.
SQL dosyaları bu klasöre (ör. `backend/sql/`) yalnızca proje sahibi onay verdiğinde eklenir.
