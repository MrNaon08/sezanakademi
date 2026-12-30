/* Sezan Akademi · başlatıcı
   React, ReactDOM ve ikonları yükler, sonra frontend/js altındaki dosyaları
   aşağıdaki sırayla çalıştırır. Dosyalar aynı ortak alanı paylaşır, bu yüzden
   SIRA ÖNEMLİDİR: bir dosya, kendisinden önce yüklenen dosyalardaki her şeyi kullanabilir.
   Yeni dosya eklersen buraya ekle ve "node araclar/surum.js" çalıştır. */
import React from "react";
import * as ReactDOMClient from "react-dom/client";
import * as Lucide from "lucide-react";
window.__SZ = { React, ReactDOMClient, Lucide };

const DOSYALAR = [
//DOSYALAR:BASLA
  ["cekirdek/temel.js", "1700c4915f"],
  ["api/supabase.js", "aae2b95fbd"],
  ["mufredat/soru-uretici.js", "b68981a179"],
  ["oyunlar/araba-yarisi.js", "e9d414ff1b"],
  ["oyunlar/klasik-oyunlar.js", "bba6cdcf57"],
  ["bilim/bilim-merkezi.js", "003234040e"],
  ["oyunlar/soru-labirenti.js", "fabb5f2035"],
  ["lgs/lgs-kampi.js", "7bdc05bee8"],
  ["gunluk/gunun-sorusu.js", "02aefd6ae7"],
  ["yeninesil/yeni-nesil.js", "3faa6a5bd8"],
  ["araclar/hesap-makinesi.js", "3763fab020"],
  ["magaza/kiyafetler.js", "6d6ca46f76"],
  ["magaza/seri-dondurma-hediye.js", "3dc71c318e"],
  ["magaza/redeem-kod.js", "0cf63918ce"],
  ["ortak/yardimcilar.js", "43830a5ca5"],
  ["pro/pro-satis-onay.js", "d6eeafd909"],
  ["tasarim/oyun-tasarimcisi.js", "210f718e4b"],
  ["sosyal/duyuru-seri-grup.js", "87a1682661"],
  ["oyunlar/kodlama.js", "0ed0adddd3"],
  ["oyunlar/sudoku.js", "3195c98f31"],
  ["oyunlar/blok-ustasi.js", "09cb868b66"],
  ["oyunlar/yazim-oyunu.js", "4efa8ca47c"],
  ["oyunlar/oyun-salonu.js", "545c52b721"],
  ["pro/odev-plani.js", "796a98a72f"],
  ["destek/talep.js", "167c78913d"],
  ["yonetim/guvenlik-paneli.js", "8abc7fdd77"],
  ["gelisim/istatistik-hedef.js", "088b6234dc"],
  ["veli/veli-baglantisi.js", "bd7c8d937c"],
  ["sosyal/ortak-hedef-meydan.js", "6c039ccdb3"],
  ["ingilizce/konusarak-ingilizce.js", "d744fb1f56"],
  ["kitaplik/kitaplar.js", "71b730ad51"],
  ["kitaplik/okuyucu.js", "36079a16ab"],
  ["canli/canli-sinif-oyunu.js", "37f5a2d0f1"],
  ["lig/haftalik-lig.js", "57debfc453"],
  ["bildirim/bildirimler.js", "227bf56af5"],
  ["kesfet/harita-veri.js", "e7c19e4d3a"],
  ["kesfet/harita-oyunu.js", "3d4c807cf8"],
  ["kesfet/atasozleri.js", "2e7d02cc15"],
  ["kesfet/deneyler.js", "8899a65aea"],
  ["kesfet/kesfet.js", "123c761d68"],
  ["oyunlastirma/olaylar.js", "adc9f4efea"],
  ["oyunlastirma/paneller.js", "00348ebd7d"],
  ["ogrenme/deneme-sinavi.js", "1daebcff7f"],
  ["ogrenme/konu-haritasi.js", "a53d704307"],
  ["ogrenme/zayif-uyari.js", "e5bcec4eec"],
  ["ogrenme/gorunum.js", "6fb4c599c4"],
  ["oyunlar/bilgi-yarismasi.js", "d0372cf189"],
  ["oyunlar/kelime-oyunlari.js", "e52d1da43f"],
  ["oyunlar/hikaye-modu.js", "db951ababd"],
  ["ogrenme/foto-cozum.js", "2cc51ef179"],
  ["sosyal/async-duello.js", "37dafdc698"],
  ["sosyal/calisma-arkadasi.js", "9a22b6647d"],
  ["ogretmen/soru-bankasi.js", "289a0670d3"],
  ["ogretmen/ogretmen-paneli.js", "786b74ff88"],
  ["veli/haftalik-rapor.js", "5e2b30eca1"],
  ["senkron/bulut.js", "440fc17eed"],
  ["sosyal/hakkinda.js", "9e8e06e9aa"],
  ["cevrimdisi/cevrimdisi.js", "7c0376e4a6"],
  ["anlatim/konu-anlatimi.js", "b940869ddc"],
  ["anlatim/icerik-1-4.js", "a7690fd89b"],
  ["anlatim/dinle.js", "778fa2d9be"],
  ["anlatim/icerik-5-8.js", "9871681d55"],
  ["planlama/sinav-sayac.js", "aaae56e760"],
  ["basari/basari-belgesi.js", "8b89230224"],
  ["basari/yil-ozeti.js", "edf8fa5986"],
  ["giris/giris-ekrani.js", "b45e092545"],
  ["profil/dolap-altin-yol.js", "29ebdedfa3"],
  ["mufredat/ingilizce-zor-sorular.js", "8f846bbf00"],
  ["uygulama/geri-tusu.js", "95c06d1b37"],
  ["uygulama/sekmeler.js", "39ef4a0503"],
  ["uygulama/ana-uygulama.js", "1465e503ff"],
  ["mufredat/mufredat-duzeltme.js", "5527286e04"],
  ["mufredat/ek-sorular.js", "747fc38c9e"],
  ["mufredat/eksik-konular.js", "b2b919ee13"],
  ["uygulama/baslat.js", "7def9a878e"],
//DOSYALAR:BIT
];

const kok = new URL(".", import.meta.url);
for (const [yol, surum] of DOSYALAR) {
  const s = document.createElement("script");
  s.src = new URL(yol, kok).href + "?v=" + surum;
  s.async = false; // indirme paralel, çalıştırma sıralı
  s.onerror = () => {
    console.error("Yüklenemedi:", yol);
    const r = document.getElementById("root");
    if (r && !r.dataset.hata) { r.dataset.hata = 1; r.insertAdjacentHTML("beforeend", '<p style="padding:24px;text-align:center;color:#fca5a5;font-family:sans-serif">Uygulama yüklenemedi. İnternetini kontrol edip sayfayı yenile.</p>'); }
  };
  document.head.appendChild(s);
}
