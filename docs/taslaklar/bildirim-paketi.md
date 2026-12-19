# Bildirim Paketi (UYGULANDI · 19 Aralık 2026)

Durum: **uygulandı**. Kod: frontend/js/bildirim/bildirimler.js, backend/supabase/functions/bildirim-gonder. Veritabanı kurulumu (SQL) sohbette verildi, depoda tutulmaz.
Not: "Günlük ödül" bildirimi mevcut Günlük Kredi ödülüne bağlandı.
Altyapı hazır: `push_abonelik`, `sz_sunucu_ayar`, `bildirim-gonder` (VAPID kendiliğinden), messages/announcements tetikleyicileri, 19:00 seri cron.

## 0. Ayarlar → Bildirimler: şalterler (önce bu)
- Ana "Aç/Kapat" düğmesi ve tür onay kutuları yerine **şalter (toggle switch)**: yazı yok, sadece kayan anahtar.
- Her bildirim türünün yanında kendi şalteri (mevcut 5 tür + aşağıdaki yeni türler).
- Kapalı tür sunucuda da gönderilmez (`push_abonelik.turler`).

## Yönetici
1. **Panelden bildirim gönder** — herkese / sınıfa (1-8) / tek kişiye, başlık + metin; "Test bildirimi" düğmesi.
   - Güvenlik: yalnız isSpecial; edge function kullanıcı JWT'sinden yetkiyi kontrol eder.
2. **Pro onaylandı** — Pro onay sekmesinde onaylanınca öğrenciye bildirim.

## Öğrenci
3. **Arkadaşlık isteği** — friendships INSERT tetikleyicisi.
4. **Kendi hatırlatma saati** — öğrenci saat seçer (profiles.hatirlat_saat), saatlik cron eşleşenlere gönderir.
5. **Günün sorusu / kelimesi** — her sabah 08:30 cron, sınıfa göre tek soru.
6. **Lig** — "biri seni geçti" (sunucu tarafı), pazar 18:00 "hafta bitiyor, yükselmene X puan".
7. **Günlük ödül hazır** — hediye kutusu açılabilir olunca.
8. **Sessiz saatler** — 22:00-08:00 arası gönderme (kişi ayarlayabilir); acil olmayanlar sabaha ertelenir.
9. **Bildirime basınca doğru sayfa** — url alanı: mesaj→sohbet, düello→düello, duyuru→duyurular (sw.js notificationclick + uygulamada ?git= yönlendirmesi).

## Öğretmen / Veli
10. **Yeni ödev** — sınıfa bildirim; teslimden 1 gün önce hatırlatma (cron).
11. **Veli haftalık rapor** — pazar 19:00 veliye özet bildirimi.

## Notlar
- SQL değişiklikleri sohbette verilir, depoya eklenmez.
- Yeni türler SZ_BLD_TUR listesine eklenir: arkadas, hatirlat, gunun, lig, odul, odev, rapor, yonetici.
