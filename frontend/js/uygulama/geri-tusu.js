/* Sezan Akademi – Telefonun geri tuşu (Android uygulaması ve tarayıcı)
   Site sayfa geçmişi tutmadığı için geri tuşu uygulamayı kapatıyordu.
   Şimdi geri tuşu sırayla şunları yapar:
   1) açık menüyü kapatır  2) açık pencereyi (✕) kapatır  3) ekrandaki "Geri" düğmesine basar
   4) oyundan oyun menüsüne döner  5) sekmeden ana sayfaya döner
   6) ana sayfada "Çıkmak için tekrar bas" der, ikinci basışta çıkar. */
(() => {
  if (window.__szGeriKurulu) return;
  window.__szGeriKurulu = true;

  const KAPAT_IKON = ["lucide-x", "lucide-x-circle", "lucide-circle-x"];
  const GERI_IKON = ["lucide-arrow-left", "lucide-chevron-left", "lucide-move-left", "lucide-undo-2"];
  const GERI_YAZI = /^\s*(←|‹|⬅|◀|⟵)?\s*(geri|geri dön|menüye dön|oyunlara dön)\s*$/i;
  const KAPAT_YAZI = /^\s*(✕|×)?\s*(kapat|vazgeç|iptal)\s*$/i;
  const SADECE_OK = /^\s*(←|‹|⬅|◀|⟵|✕|✖|×|x|X)\s*$/;

  const gorunur = el => {
    if (!el || !el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    const st = getComputedStyle(el);
    if (st.visibility === "hidden" || st.display === "none" || +st.opacity === 0) return false;
    return r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  };
  const ikonVar = (b, liste) => liste.some(k => b.querySelector("svg." + k));
  const yazi = b => (b.innerText || b.textContent || "").trim();
  const kapatmaMi = b => ikonVar(b, KAPAT_IKON) || SADECE_OK.test(yazi(b)) || KAPAT_YAZI.test(yazi(b)) || /kapat|close/i.test(b.getAttribute("aria-label") || b.title || "");
  const geriMi = b => ikonVar(b, GERI_IKON) || GERI_YAZI.test(yazi(b)) || /geri|back/i.test(b.getAttribute("aria-label") || b.title || "");
  const dugmeler = kok => [...kok.querySelectorAll("button,[role=button]")].filter(b => !b.disabled && gorunur(b) && !b.closest("nav"));

  // En üstteki açık pencere (sabit, tüm ekranı kaplayan katman)
  const ustKatman = () => {
    const adaylar = [...document.querySelectorAll("#root .fixed, body > .fixed")].filter(el => {
      if (!gorunur(el) || el.closest("nav")) return false;
      const st = getComputedStyle(el);
      if (st.pointerEvents === "none") return false;
      const r = el.getBoundingClientRect();
      return r.width >= innerWidth * 0.6 && r.height >= innerHeight * 0.5 && dugmeler(el).length > 0;
    });
    if (!adaylar.length) return null;
    const z = el => parseInt(getComputedStyle(el).zIndex) || 0;
    adaylar.sort((a, b) => z(a) - z(b) || (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    return adaylar[adaylar.length - 1];
  };

  const tikla = b => { try { b.click(); return true; } catch (e) { return false; } };

  let sonCikisDenemesi = 0;
  const bildir = msj => {
    let t = document.getElementById("sz-geri-bildirim");
    if (!t) {
      t = document.createElement("div");
      t.id = "sz-geri-bildirim";
      t.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(15,23,42,.95);color:#fff;padding:10px 18px;border-radius:999px;font:600 14px system-ui,sans-serif;z-index:99999;border:1px solid rgba(255,255,255,.15);transition:opacity .3s;pointer-events:none";
      document.body.appendChild(t);
    }
    t.textContent = msj;
    t.style.opacity = "1";
    clearTimeout(t._z);
    t._z = setTimeout(() => (t.style.opacity = "0"), 1800);
  };

  const geriYap = () => {
    const n = window.__szNav || {};
    // Giriş ekranında geri = çıkış
    if (!n.c || n.c === "login") return false;
    // 1) Mobil menü açıksa kapat
    if (n.ra && typeof n.pe === "function") { n.pe(false); return true; }
    // 2) Açık pencere varsa kapat
    const k = ustKatman();
    if (k) {
      const d = dugmeler(k);
      const b = d.find(kapatmaMi) || d.find(geriMi);
      if (b && tikla(b)) return true;
    }
    // 3) Sayfadaki "Geri" düğmesi (en üstteki)
    const ana = document.getElementById("root");
    if (ana && !k) {
      const g = dugmeler(ana).filter(geriMi).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
      if (g && tikla(g)) return true;
    }
    // 4) Oyun içindeyse oyun menüsüne
    if (n.c === "games" && n.Be && n.Be !== "menu" && typeof n.Se === "function") { n.Se("menu"); return true; }
    // 5) Başka sekmedeyse ana sayfaya
    if (n.c !== "dashboard" && typeof n.d === "function") { n.d("dashboard"); try { scrollTo(0, 0); } catch (e) {} return true; }
    // 6) Ana sayfa: iki kere basınca çık
    const simdi = Date.now();
    if (simdi - sonCikisDenemesi < 2000) return false;
    sonCikisDenemesi = simdi;
    bildir("Çıkmak için tekrar geri bas");
    return true;
  };

  const koru = () => { try { history.pushState({ szGeri: 1 }, ""); } catch (e) {} };
  const baslat = () => {
    if (!(history.state && history.state.szGeri)) {
      try { history.replaceState({ szKok: 1 }, ""); } catch (e) {}
      koru();
    }
  };
  addEventListener("popstate", () => {
    let tuttu = false;
    try { tuttu = geriYap(); } catch (e) { tuttu = false; }
    if (tuttu) koru();
    else history.back(); // kök kayda geç: uygulama kapanır / önceki siteye döner
  });
  if (document.readyState === "complete") baslat(); else addEventListener("load", baslat);
  window.szGeriTusu = geriYap;
})();
