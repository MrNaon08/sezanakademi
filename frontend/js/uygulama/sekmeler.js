"use strict";
/* Sezan Akademi · uygulama/sekmeler.js
   Ana ekrandan ayrılan bölümlerin kendi sekmeleri: 🏫 Sınıfım, 📅 Sınavlar, 🐾 Petler.
   Eski "duyurular" sekmesine gelen bağlantılar ana sayfaya yönlenir (duyurular artık ana sayfada). */
const szSekBaslik=(em,t,alt)=>e.createElement("div",{className:"mb-4 px-1"},e.createElement("h2",{className:"text-2xl font-black italic uppercase tracking-tight"},em+" "+t),alt?e.createElement("p",{className:"text-xs text-white/50 font-bold"},alt):null);
function SzYonlen({git}){te(()=>{git&&git()},[]);return null}
function SzSinifSekme({u,onPuan}){const h=e.createElement;return h("div",{className:"max-w-3xl mx-auto py-4 animate-in fade-in","data-sekme":"sinif"},
 szSekBaslik("🏫","Sınıfım","Öğretmeninin sınıfına katıl, ödevlerini buradan yap."),h(SzSinifOdev,{u,onPuan}))}
function SzSinavSekme({u,onPuan,onBasla}){const h=e.createElement,[dnm,setDnm]=z(!1),son=(()=>{try{return u&&szDnmOku(u.id)[0]}catch{return null}})();
 return h("div",{className:"max-w-3xl mx-auto py-4 animate-in fade-in","data-sekme":"sinavlar"},
  szSekBaslik("📅","Sınavlar","Yaklaşan sınavlarını ekle, geri sayımı ve tekrar testlerini buradan takip et."),
  h(SzSinavSayac,{u,onBasla}),
  u&&!u.isSpecial?h("button",{"data-sekme-deneme":"1",onClick:()=>setDnm(!0),className:"w-full mb-6 p-4 rounded-3xl border border-blue-400/40 bg-gradient-to-br from-blue-600/30 to-slate-900 text-left flex items-center gap-3"},
   h("div",{className:"text-3xl"},"📝"),h("div",{className:"flex-1"},h("p",{className:"font-black"},"Deneme Sınavı"),h("p",{className:"text-[11px] text-white/60"},son?"Son denemen: "+son.net+" net":"Süreli sınav, net ve puan hesabı"))):null,
  dnm?h(SzDenemeSinavi,{u,onPuan,onKapat:()=>setDnm(!1)}):null)}
function SzPetSekme({u}){const h=e.createElement;
 if(!u||u.isSpecial)return h("div",{className:"max-w-xl mx-auto py-10 text-center text-white/60","data-sekme":"petler"},h("p",{className:"text-5xl mb-2"},"🐾"),h("p",{className:"font-bold"},"Petler öğrenci hesaplarında görünür."));
 return h("div",{className:"max-w-xl mx-auto py-2 animate-in fade-in","data-sekme":"petler"},h(SzEvcilSayfa,{u,onKapat:null}))}
