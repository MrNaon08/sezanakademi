"use strict";
/* Sezan Akademi · kesfet/kesfet.js
   Keşfet kartı: Türkiye Harita Oyunu, Atasözü ve Deyim Köşesi, Evde Deney Rehberi */
function SzKesfet({u,onPuan}){
 const h=e.createElement,[ac,setAc]=z(null),bug=szAtBugun(),dn=szDnOku(u&&u.id),dnSay=Object.keys(dn).filter(k=>dn[k]).length;
 let rek={};try{rek=JSON.parse(localStorage.getItem("sz_harita_"+(u&&u.id||"misafir")))||{}}catch{}
 const rekTop=Object.values(rek).reduce((a,b)=>a+b,0);
 const kapat=()=>setAc(null);
 const kart=(k,emoji,baslik,alt,renk,ek)=>h("button",{key:k,"data-kesfet":k,onClick:()=>{setAc(k);try{He.click()}catch{}},
  className:`p-4 rounded-3xl border text-left hover:scale-[1.02] transition-all ${renk}`},
  h("div",{className:"text-3xl"},emoji),h("p",{className:"font-black text-sm mt-1 leading-tight"},baslik),h("p",{className:"text-[10px] text-white/60 mt-1"},alt),
  ek&&h("p",{className:"text-[10px] font-black text-amber-300 mt-1.5"},ek));
 return h("div",{className:"sz-kesfet mb-6 p-5 rounded-[2rem] border border-emerald-400/40 bg-gradient-to-br from-emerald-700/20 via-slate-900 to-cyan-800/20"},
  ac==="harita"&&h(SzHaritaOyunu,{u,onPuan,onKapat:kapat}),
  ac==="atasoz"&&h(SzAtasozuKosesi,{u,onPuan,onKapat:kapat}),
  ac==="deney"&&h(SzDeneyRehberi,{u,onPuan,onKapat:kapat}),
  h("div",{className:"flex items-center gap-3 mb-3"},h("span",{className:"text-4xl"},"🧭"),h("div",{className:"flex-1"},
   h("p",{className:"font-black text-lg leading-tight"},"Keşfet"),h("p",{className:"text-[10px] font-black uppercase text-emerald-300"},"Harita • Atasözleri • Deneyler"))),
  h("button",{onClick:()=>setAc("atasoz"),className:"w-full mb-3 p-3 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-left"},
   h("p",{className:"text-[10px] font-black uppercase text-amber-300"},"📜 Günün atasözü"),h("p",{className:"text-sm font-black mt-0.5"},szAtTemiz(bug.a[0])),
   h("p",{className:"text-[11px] text-white/60 mt-0.5"},bug.a[1])),
  h("div",{className:"grid grid-cols-3 gap-2"},
   kart("harita","🗺️","Harita Oyunu","81 il, bölgeler, dağlar, göller","bg-gradient-to-br from-sky-600/30 to-slate-900 border-sky-400/30",rekTop?"🏆 "+rekTop+" doğru":null),
   kart("atasoz","📜","Atasözü ve Deyim",SZ_ATASOZ.length+SZ_DEYIM.length+" madde + mini test","bg-gradient-to-br from-amber-600/30 to-slate-900 border-amber-400/30"),
   kart("deney","🧪","Evde Deney",SZ_DENEY.length+" güvenli deney","bg-gradient-to-br from-cyan-600/30 to-slate-900 border-cyan-400/30",dnSay?"✅ "+dnSay+" yapıldı":null)))}
