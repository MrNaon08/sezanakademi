"use strict";
/* Sezan Akademi · cevrimdisi/cevrimdisi.js */
/* ================= 48: İnternetsiz çalışma ================= */
const szProfK=uid=>"sz_prof_"+uid,szBekK=uid=>"sz_bek_puan_"+uid;
const szProfOku=uid=>{try{return JSON.parse(localStorage.getItem(szProfK(uid))||"null")}catch{return null}};
const szProfYaz=(uid,p)=>{try{uid&&p&&(localStorage.setItem(szProfK(uid),JSON.stringify(p)),localStorage.setItem("sz_son_uid",uid))}catch{}};
const szProfGuncelle=(uid,ek)=>{const p=szProfOku(uid);p&&szProfYaz(uid,{...p,...ek})};
const szSonProf=()=>{try{const id=localStorage.getItem("sz_son_uid");return id?szProfOku(id):null}catch{return null}};
const szBekOku=uid=>{try{return+(localStorage.getItem(szBekK(uid))||0)||0}catch{return 0}};
const szBekEkle=(uid,d)=>{try{uid&&d&&localStorage.setItem(szBekK(uid),String(szBekOku(uid)+d))}catch{}};
const szBekSil=uid=>{try{localStorage.removeItem(szBekK(uid))}catch{}};
// sunucudan gelen profile, internetsizken kazanılan puanları ekle
const szBekUygula=f=>{if(!f||!f.id)return f;const d=szBekOku(f.id);if(!d)return f;const p=Math.max(0,(f.points||0)+d);
 A&&A.from("profiles").update({points:p}).eq("id",f.id).then(({error})=>{error||szBekSil(f.id)});return{...f,points:p}};
// bağlantı geri gelince bekleyen puanları gönder
let szGonderiyor=!1;
async function szBekGonder(){if(szGonderiyor||!A||!navigator.onLine)return;const uid=localStorage.getItem("sz_son_uid");if(!uid||!szBekOku(uid))return;szGonderiyor=!0;
 try{await A.auth.getSession();const d=szBekOku(uid);if(!d)return;const{data,error}=await A.from("profiles").select("points").eq("id",uid).maybeSingle();if(error||!data)return;
  const p=Math.max(0,(data.points||0)+d),r=await A.from("profiles").update({points:p}).eq("id",uid);if(!r.error){szBekSil(uid);szProfGuncelle(uid,{points:p});window.dispatchEvent(new CustomEvent("sz-gonderildi",{detail:{d}}))}}
 catch{}finally{szGonderiyor=!1}}
if(typeof window!="undefined"){window.addEventListener("online",()=>setTimeout(szBekGonder,1500));setTimeout(szBekGonder,4000);
 // service worker: siteyi telefona kaydeder
 if("serviceWorker"in navigator&&/^https?:$/.test(location.protocol)){const kayit=()=>navigator.serviceWorker.register("/sw.js").catch(()=>{});document.readyState==="complete"?kayit():window.addEventListener("load",kayit)}
 window.addEventListener("beforeinstallprompt",ev=>{ev.preventDefault();window.__szKur=ev;window.dispatchEvent(new Event("sz-kur"))})}
function SzCevrimdisi(){const h=e.createElement,[on,setOn]=z(typeof navigator=="undefined"?!0:navigator.onLine),[msg,setMsg]=z(""),[kucuk,setKucuk]=z(!1);
 te(()=>{const a=()=>{setOn(!0);setKucuk(!1);setMsg("✅ İnternet geldi! Kaydedilenler gönderiliyor…");setTimeout(()=>setMsg(""),4000)},b=()=>{setOn(!1);setKucuk(!1)},g=ev=>{setMsg("✅ İnternetsizken kazandığın "+ev.detail.d+" puan hesabına eklendi.");setTimeout(()=>setMsg(""),5000)};
  window.addEventListener("online",a);window.addEventListener("offline",b);window.addEventListener("sz-gonderildi",g);return()=>{window.removeEventListener("online",a);window.removeEventListener("offline",b);window.removeEventListener("sz-gonderildi",g)}},[]);
 if(on&&!msg)return null;
 if(!on&&kucuk)return h("button",{onClick:()=>setKucuk(!1),title:"Çevrimdışı mod",className:"sz-cevrimdisi fixed top-2 left-1/2 -translate-x-1/2 z-[400] px-3 py-1 rounded-full bg-amber-400 text-slate-900 text-[11px] font-black shadow-lg"},"📴 Çevrimdışı");
 return h("div",{onClick:()=>!on&&setKucuk(!0),className:"sz-cevrimdisi fixed top-0 inset-x-0 z-[400] px-3 py-1.5 text-center text-[11px] sm:text-sm font-black shadow-lg cursor-pointer "+(on?"bg-emerald-600 text-white":"bg-amber-400 text-slate-900")},
  on?msg:"📴 İnternet yok: çevrimdışı mod. Soru çözebilirsin, puanların internet gelince gönderilir. (Küçültmek için dokun)")}
function SzUygulamaKur(){const h=e.createElement,[kur,setKur]=z(!!window.__szKur),[ios]=z(/iphone|ipad|ipod/i.test(navigator.userAgent)),
 [kurulu]=z(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0),[sw,setSw]=z(!1);
 te(()=>{const f=()=>setKur(!0);window.addEventListener("sz-kur",f);navigator.serviceWorker&&navigator.serviceWorker.getRegistration&&navigator.serviceWorker.getRegistration().then(r=>setSw(!!(r&&r.active))).catch(()=>{});return()=>window.removeEventListener("sz-kur",f)},[]);
 const yukle=async()=>{const ev=window.__szKur;if(!ev)return;ev.prompt();try{await ev.userChoice}catch{}window.__szKur=null;setKur(!1)};
 return h("div",{className:"sz-kur mt-4 p-4 rounded-2xl bg-white/5 border border-white/10"},h("p",{className:"font-black text-white"},"📲 Uygulama olarak yükle & internetsiz kullan"),
  h("p",{className:"text-xs text-white/60 mt-1"},kurulu?"Sezan Akademi bu cihazda uygulama olarak yüklü. İnternet yokken de açılır, soruları çözebilirsin.":"Telefonuna yükle; ana ekrandan açılsın, internet yokken de soru çözebilesin. Puanların internet gelince otomatik gönderilir."),
  h("p",{className:"text-[11px] mt-2 font-bold "+(sw?"text-emerald-300":"text-white/40")},sw?"✅ Site bu cihaza kaydedildi: internetsiz açılmaya hazır.":"⏳ Site bu cihaza kaydediliyor (bir kez internetle açman yeterli)."),
  !kurulu&&kur?h("button",{onClick:yukle,className:"w-full mt-3 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 font-black text-sm text-white"},"📲 Uygulamayı yükle"):null,
  !kurulu&&!kur&&ios?h("p",{className:"text-xs text-amber-200 mt-2 font-bold"},"iPhone/iPad: Safari'de alttaki Paylaş (□↑) düğmesine bas → \"Ana Ekrana Ekle\"."):null,
  !kurulu&&!kur&&!ios?h("p",{className:"text-xs text-white/50 mt-2"},"Android/Bilgisayar: Chrome menüsünden (⋮) \"Uygulamayı yükle\" veya \"Ana ekrana ekle\"yi seç."):null)}
// çıkış yapınca kayıtlı profil ile internetsiz açılmasın
try{if(A&&A.auth&&!A.auth.__szSar){const so=A.auth.signOut.bind(A.auth);A.auth.signOut=(...a)=>{try{localStorage.removeItem("sz_son_uid")}catch{}return so(...a)};A.auth.__szSar=1}}catch{}
