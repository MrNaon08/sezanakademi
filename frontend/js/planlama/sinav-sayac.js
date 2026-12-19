"use strict";
/* Sezan Akademi · planlama/sinav-sayac.js
   🗓️ Sınav geri sayımı: öğrenci yazılı/deneme tarihini girer, ana sayfada "Matematik yazılısına 3 gün" kartı çıkar,
   o sınavın konularından (en zayıf olanından) tekrar testi önerilir. Bir gün önce akşam bildirim gelir.
   Veri: localStorage sz_sinav_<uid> (bulut yedeğine dahil; sunucu da bildirim için okur). */
const SZ_SNV_TUR={yazili:"yazılısı",deneme:"denemesi",sozlu:"sözlüsü",proje:"proje teslimi",quiz:"kısa sınavı"};
const SZ_SNV_TUR_AD={yazili:"📝 Yazılı",deneme:"📘 Deneme",sozlu:"🗣️ Sözlü",proje:"🧪 Proje",quiz:"⚡ Kısa sınav"};
const szSnvK=uid=>"sz_sinav_"+uid;
const szSnvOku=uid=>{try{const L=JSON.parse(localStorage.getItem(szSnvK(uid))||"[]");return Array.isArray(L)?L:[]}catch{return[]}};
const szSnvYaz=(uid,L)=>{try{localStorage.setItem(szSnvK(uid),JSON.stringify(L))}catch{}window.dispatchEvent(new Event("sz-sinav"))};
const szSnvGun=t=>{const a=new Date(szG()+"T12:00:00"),b=new Date(t+"T12:00:00");return Math.round((b-a)/864e5)};
const szSnvYakin=uid=>szSnvOku(uid).filter(x=>szSnvGun(x.tarih)>=0).sort((a,b)=>a.tarih<b.tarih?-1:1);
const szSnvMetin=g=>g===0?"Bugün! Başarılar 🍀":g===1?"Yarın!":g+" gün kaldı";
// Tekrar testi için konu: seçilen konulardan en zayıf / en az çalışılanı
function szSnvKonu(uid,g,x){const tum=Object.keys(((typeof ce!="undefined"&&ce[g])||{})[x.ders]||{}),L=(x.konular&&x.konular.length?x.konular:tum).filter(k=>tum.includes(k));if(!L.length)return null;
 const o=typeof szIstOku=="function"?szIstOku(uid):{k:{}},puan=k=>{const s=o.k[x.ders+"|"+k];if(!s||s.d+s.y<3)return-1+Math.random()*.1;return s.d/(s.d+s.y)};
 return L.slice().sort((a,b)=>puan(a)-puan(b))[0]}
function SzSinavSayac({u,onBasla}){const h=e.createElement,uid=u&&u.id,g=Math.min(8,Math.max(1,parseInt(u&&u.grade)||5)),[,yen]=z(0),[form,setForm]=z(null),[acik,setAcik]=z(!1);
 te(()=>{const f=()=>yen(x=>x+1);window.addEventListener("sz-sinav",f);window.addEventListener("storage",f);return()=>{window.removeEventListener("sz-sinav",f);window.removeEventListener("storage",f)}},[]);
 te(()=>{if(!uid)return;const L=szSnvOku(uid),K=L.filter(x=>szSnvGun(x.tarih)>=-1);K.length!==L.length&&szSnvYaz(uid,K)},[uid]);// geçmiş sınavları temizle
 if(!uid||u.isSpecial)return null;
 const dersler=Object.keys((typeof ce!="undefined"&&ce[g])||{}),L=szSnvYakin(uid),ilk=L[0];
 const kaydet=()=>{if(!form.ders)return alert("Ders seç.");if(!form.tarih)return alert("Sınav tarihini seç.");if(szSnvGun(form.tarih)<0)return alert("Geçmiş bir tarih seçtin.");
  const y={id:form.id||Date.now().toString(36),ders:form.ders,konular:form.konular||[],tarih:form.tarih,tur:form.tur||"yazili",test:form.test||0};szSnvYaz(uid,[...szSnvOku(uid).filter(x=>x.id!==y.id),y]);setForm(null);setAcik(!0)};
 const sil=x=>{confirm(x.ders+" "+(SZ_SNV_TUR[x.tur]||"sınavı")+" silinsin mi?")&&szSnvYaz(uid,szSnvOku(uid).filter(y=>y.id!==x.id))};
 const calis=x=>{const k=szSnvKonu(uid,g,x);if(!k)return alert("Bu ders için soru bulunamadı.");szSnvYaz(uid,szSnvOku(uid).map(y=>y.id===x.id?{...y,test:(y.test||0)+1}:y));onBasla&&onBasla(x.ders,k)};
 const renk=d=>d<=1?"from-rose-600/40 to-orange-600/20 border-rose-400/50":d<=3?"from-amber-600/30 to-orange-500/10 border-amber-400/40":"from-indigo-700/30 to-sky-800/20 border-indigo-400/40";
 const kutu="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-sm font-bold text-white";
 if(form){const konular=form.ders?Object.keys((ce[g]||{})[form.ders]||{}):[],sec=form.konular||[];
  return h("div",{className:"sz-sinav mb-4 p-4 rounded-3xl bg-slate-900/80 border border-white/10 space-y-2"},h("p",{className:"font-black"},form.id?"✏️ Sınavı düzenle":"🗓️ Yeni sınav ekle"),
   h("div",{className:"flex flex-wrap gap-1.5"},Object.entries(SZ_SNV_TUR_AD).map(([k,t])=>h("button",{key:k,"data-snv-tur":k,onClick:()=>setForm({...form,tur:k}),className:"px-3 py-1.5 rounded-xl text-xs font-black border "+((form.tur||"yazili")===k?"bg-indigo-600 border-indigo-400":"bg-white/5 border-white/10")},t))),
   h("select",{value:form.ders||"","data-snv":"ders",onChange:x=>setForm({...form,ders:x.target.value,konular:[]}),className:kutu},h("option",{value:"",className:"text-black"},"Ders seç"),dersler.map(d=>h("option",{key:d,value:d,className:"text-black"},d))),
   h("label",{className:"block text-[11px] text-white/60 font-bold"},"Sınav tarihi",h("input",{type:"date","data-snv":"tarih",value:form.tarih||"",min:szG(),onChange:x=>setForm({...form,tarih:x.target.value}),className:kutu+" mt-1"})),
   konular.length?h("div",null,h("p",{className:"text-[11px] text-white/60 font-bold mb-1"},"Sınav konuları (seçmezsen hepsi)"),h("div",{className:"flex flex-wrap gap-1.5 max-h-48 overflow-y-auto"},konular.map(k=>{const v=sec.includes(k);return h("button",{key:k,"data-snv-konu":k,onClick:()=>setForm({...form,konular:v?sec.filter(y=>y!==k):[...sec,k]}),className:"px-2.5 py-1.5 rounded-xl text-[11px] font-bold border "+(v?"bg-emerald-600/40 border-emerald-400":"bg-white/5 border-white/10")},(v?"✓ ":"")+k)}))):null,
   h("div",{className:"grid grid-cols-2 gap-2 pt-1"},h("button",{onClick:kaydet,"data-snv":"kaydet",className:"py-3 rounded-xl bg-emerald-600 font-black text-sm"},"Kaydet"),h("button",{onClick:()=>setForm(null),className:"py-3 rounded-xl bg-white/10 font-black text-sm"},"Vazgeç")))}
 if(!ilk)return h("button",{"data-snv":"ekle",onClick:()=>setForm({tur:"yazili"}),className:"sz-sinav w-full mb-4 p-4 rounded-3xl bg-slate-900/70 border border-dashed border-white/20 flex items-center gap-3 text-left"},h("span",{className:"text-3xl"},"🗓️"),
  h("div",{className:"flex-1"},h("p",{className:"font-black text-sm"},"Yaklaşan sınavın var mı?"),h("p",{className:"text-[11px] text-white/50"},"Tarihini ekle, geri sayalım ve tekrar testleri önerelim")),h("span",{className:"text-xs font-black text-indigo-300"},"➕ Ekle"));
 const gun=szSnvGun(ilk.tarih);
 return h("div",{className:"sz-sinav mb-4"},
  h("div",{className:"p-4 rounded-3xl bg-gradient-to-br border "+renk(gun)},
   h("div",{className:"flex items-center gap-3"},h("div",{className:"w-16 h-16 shrink-0 rounded-2xl bg-black/30 flex flex-col items-center justify-center"},h("span",{"data-snv-gun":gun,className:"text-2xl font-black leading-none"},gun),h("span",{className:"text-[9px] font-black text-white/60"},"GÜN")),
    h("div",{className:"flex-1 min-w-0"},h("p",{className:"font-black leading-tight"},ilk.ders+" "+(SZ_SNV_TUR[ilk.tur]||"sınavı")),h("p",{className:"text-[11px] text-white/70"},szSnvMetin(gun)+" · "+new Date(ilk.tarih+"T12:00:00").toLocaleDateString("tr-TR",{day:"numeric",month:"long",weekday:"long"})),
     ilk.konular&&ilk.konular.length?h("p",{className:"text-[10px] text-white/50 truncate"},ilk.konular.join(", ")):null)),
   h("div",{className:"grid grid-cols-2 gap-2 mt-3"},h("button",{"data-snv":"calis",onClick:()=>calis(ilk),className:"py-2.5 rounded-xl bg-white text-slate-900 font-black text-xs"},"🔁 Tekrar testi çöz"),
    h("button",{onClick:()=>setAcik(!acik),className:"py-2.5 rounded-xl bg-black/30 font-black text-xs"},acik?"▲ Kapat":"📋 Tüm sınavlar ("+L.length+")")),
   h("p",{className:"text-[10px] text-white/60 mt-2"},(ilk.test||0)?"Bu sınav için "+ilk.test+" tekrar testi çözdün. "+(gun>1?"Her gün bir tane çöz!":"Son kontroller 💪"):gun>1?"💡 Her gün bir tekrar testi çöz, sınavda rahat et.":"💡 Bugün kısa bir tekrar yap ve erken uyu.")),
  acik?h("div",{className:"mt-2 space-y-1.5"},L.map(x=>{const d=szSnvGun(x.tarih);return h("div",{key:x.id,className:"flex items-center gap-2 p-2.5 rounded-2xl bg-white/5 border border-white/10"},
    h("span",{className:"w-10 text-center font-black "+(d<=1?"text-rose-300":d<=3?"text-amber-300":"text-sky-300")},d+"g"),h("div",{className:"flex-1 min-w-0"},h("p",{className:"text-sm font-bold truncate"},x.ders+" "+(SZ_SNV_TUR[x.tur]||"sınavı")),h("p",{className:"text-[10px] text-white/50"},new Date(x.tarih+"T12:00:00").toLocaleDateString("tr-TR",{day:"numeric",month:"short"}))),
    h("button",{onClick:()=>calis(x),title:"Tekrar testi",className:"px-2 py-1.5 rounded-lg bg-white/10 text-xs"},"🔁"),h("button",{onClick:()=>setForm({...x}),title:"Düzenle",className:"px-2 py-1.5 rounded-lg bg-white/10 text-xs"},"✏️"),h("button",{onClick:()=>sil(x),title:"Sil",className:"px-2 py-1.5 rounded-lg bg-white/10 text-xs"},"🗑️"))}),
   h("button",{"data-snv":"ekle",onClick:()=>setForm({tur:"yazili"}),className:"w-full py-2.5 rounded-2xl border border-dashed border-white/20 text-xs font-black text-white/70"},"➕ Sınav ekle")):null)}
