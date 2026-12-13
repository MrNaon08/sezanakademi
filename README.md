# Sezan Akademi

1-8. sınıf online eğitim platformu: testler, animasyonlu konu anlatımı, oyunlar, kitaplık, Canlı Sınıf Oyunu, haftalık lig, bildirimler, Keşfet (harita oyunu, atasözleri, evde deneyler).
Canlı adres: https://sezanakademi.onrender.com

## Klasör yapısı
```
index.html              Giriş sayfası (sadece iskelet: meta etiketleri, CSS bağlantıları, başlatıcı)
sw.js, manifest.webmanifest, ikonlar   Uygulama olarak kurulum ve çevrimdışı çalışma
frontend/
  css/                  Stiller (1-genel … 6-tailwind, 7-ek-siniflar)
  js/
    boot.js             Başlatıcı: React'i yükler, diğer dosyaları SIRAYLA çalıştırır
    api/supabase.js     Backend (Supabase) bağlantısı
    cekirdek/           Ortak çekirdek (bakım sayfası şablonu, sabitler)
    mufredat/           Soru üreticileri, müfredat, ek sorular, eksik konular
    anlatim/            Animasyonlu konu anlatımı + 1-8. sınıf anlatım içerikleri
    oyunlar/            Araba yarışı, labirent, oyun salonu, online/ikili oyunlar
    canli/              Canlı Sınıf Oyunu (8 oyun modu)
    lig/                Haftalık lig
    kitaplik/           Kitaplar ve okuyucu
    kesfet/             Keşfet: Türkiye harita oyunu, atasözü-deyim köşesi, evde deney rehberi
    magaza/             Kıyafetler, seri dondurma, hediye kutusu
    profil/             Dolap, Altın Yol
    sosyal/             Duyurular, seriler, gruplar, ortak hedef, meydan okuma
    gelisim/            İstatistik, günlük hedef, radar, yanlış defteri, karne
    veli/ yonetim/ destek/ pro/ tasarim/ ingilizce/ lgs/ bilim/ yeninesil/ gunluk/ giris/ araclar/ cevrimdisi/ ortak/
    uygulama/           Ana uygulama bileşeni ve başlatma (render)
backend/                Supabase: tablolar, RPC'ler, kanallar (bkz. backend/README.md)
araclar/surum.js        Dosya sürümlerini günceller
www/, capacitor.config.json, .github/   iOS uygulaması (Capacitor) derlemesi
```

## Nasıl çalışır
`frontend/js` altındaki dosyalar ayrı dosyalardır ama **ortak bir alanı paylaşırlar**:
bir dosya, kendisinden önce yüklenen dosyalardaki fonksiyon ve değişkenleri kullanabilir.
Yükleme sırası `frontend/js/boot.js` içindeki listededir.

## Değişiklik yaptıktan sonra
1. `node araclar/surum.js` çalıştır (tarayıcılar ve telefondaki kayıtlı kopya yeni dosyayı alsın diye).
2. Commit + push → Render siteyi otomatik yayınlar.

Yeni dosya eklerken: dosyayı uygun klasöre koy, `boot.js` listesinde doğru sıraya ekle, sonra `node araclar/surum.js`.
