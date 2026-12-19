// Bulut senkronu: telefonda tutulan ilerleme (oyunlar, Keşfet, deneme, eşyalar...) Supabase'e yedeklenir,
// başka cihazda giriş yapınca geri gelir. Tablo: kullanici_veri (SQL yöneticide). Tablo yoksa sessizce kapanır.
// Kural: her anahtar için son yazılan kazanır; ilk kez eşleşirken (zaman bilgisi yoksa) daha dolu olan kazanır.
const SZ_BULUT_ON=["sz_oyun_","sz_deneme_","sz_milyoner_","sz_kelime_","sz_hikaye_","sz_aduello_","sz_harita_","sz_atasoz_","sz_deney_",
 "sz_kitap_","sz_konus_","sz_zayif_","sezan_inv_","sezan_lgs_","sezan_altin_","sz_sinav_","sz_belge_"];
const SZ_BULUT_MAKS=200000;
const szBulutMi=(k,uid)=>!!uid&&typeof k==="string"&&k.includes(uid)&&SZ_BULUT_ON.some(p=>k.startsWith(p));
window.__szBulutDurum=window.__szBulutDurum||{durum:"kapali",son:0};
(function(){if(window.__szBulutYama)return;window.__szBulutYama=1;const asil=Storage.prototype.setItem;
 Storage.prototype.setItem=function(k,v){asil.call(this,k,v);try{this===window.localStorage&&window.__szBulutYaz&&window.__szBulutYaz(k)}catch{}}})();
function szBulutSenkron(uid){if(!A||!uid)return()=>{};let bitti=!1,kapali=!1,uyguluyor=!1,zam=0;const kirli=new Set(),MK="sz_bulut_meta_"+uid;
 const meta=(()=>{try{return JSON.parse(localStorage.getItem(MK))||{}}catch{return{}}})();
 const metaYaz=()=>{try{Storage.prototype.setItem.call(localStorage,MK,JSON.stringify(meta))}catch{}};
 const durum=(d,ek)=>{window.__szBulutDurum={...window.__szBulutDurum,durum:d,...(ek||{})};window.dispatchEvent(new Event("sz-bulut-durum"))};
 const gonder=async()=>{clearTimeout(zam);if(kapali||!kirli.size)return;const L=[...kirli];kirli.clear();
  const satir=L.map(k=>({user_id:uid,anahtar:k,veri:localStorage.getItem(k),guncel:new Date(meta[k]||Date.now()).toISOString()})).filter(r=>r.veri!=null&&r.veri.length<=SZ_BULUT_MAKS);
  if(!satir.length)return;const{error}=await A.from("kullanici_veri").upsert(satir);
  if(error){if(szTabloYok(error)){kapali=!0;durum("kurulmadi");return}L.forEach(k=>kirli.add(k));durum("hata",{hata:error.message});zam=setTimeout(gonder,3e4);return}
  durum("tamam",{son:Date.now()})};
 const planla=()=>{clearTimeout(zam);zam=setTimeout(gonder,4e3)};
 window.__szBulutYaz=k=>{if(uyguluyor||kapali||bitti||!szBulutMi(k,uid))return;meta[k]=Date.now();metaYaz();kirli.add(k);planla()};
 const gizlen=()=>{document.visibilityState==="hidden"&&gonder()};document.addEventListener("visibilitychange",gizlen);
 (async()=>{durum("yukleniyor");const{data,error}=await A.from("kullanici_veri").select("anahtar,veri,guncel").eq("user_id",uid);if(bitti)return;
  if(error){if(szTabloYok(error)){kapali=!0;durum("kurulmadi")}else durum("hata",{hata:error.message});return}
  const uzak={};(data||[]).forEach(r=>uzak[r.anahtar]=r);let degisti=0;uyguluyor=!0;
  try{Object.values(uzak).forEach(r=>{if(!szBulutMi(r.anahtar,uid)||r.veri==null)return;const yerel=localStorage.getItem(r.anahtar),lt=meta[r.anahtar],rt=Date.parse(r.guncel)||0;
   let al=!1;if(yerel==null)al=!0;else if(yerel===r.veri)al=!1;else if(!lt)al=r.veri.length>yerel.length;else al=rt>lt+1000;
   if(al){localStorage.setItem(r.anahtar,r.veri);meta[r.anahtar]=rt||Date.now();degisti++}})}finally{uyguluyor=!1}
  // Bulutta olmayan ya da telefonda daha yeni olanları gönder
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!szBulutMi(k,uid))continue;const r=uzak[k],v=localStorage.getItem(k);
   if(!r){meta[k]=meta[k]||Date.now();kirli.add(k)}else if(r.veri!==v&&(meta[k]||0)>(Date.parse(r.guncel)||0)+1000)kirli.add(k);else if(r.veri!==v&&!meta[k]&&v.length>=r.veri.length){meta[k]=Date.now();kirli.add(k)}}
  metaYaz();durum("tamam",{son:Date.now(),alinan:degisti});if(degisti){window.dispatchEvent(new Event("sz-bulut"));window.dispatchEvent(new Event("sz-ist"))}
  kirli.size&&gonder()})();
 return()=>{bitti=!0;gonder();window.__szBulutYaz=null;document.removeEventListener("visibilitychange",gizlen)}}
// Ayarlar'da küçük durum satırı
function SzBulutDurum(){const h=e.createElement,[,y]=z(0);te(()=>{const f=()=>y(v=>v+1);window.addEventListener("sz-bulut-durum",f);return()=>window.removeEventListener("sz-bulut-durum",f)},[]);
 const d=window.__szBulutDurum||{},t=d.son?new Date(d.son).toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"}):"";
 const [em,yazi,renk]=d.durum==="tamam"?["☁️","İlerlemen buluta yedekleniyor"+(t?" · son: "+t:""),"text-emerald-300"]:d.durum==="yukleniyor"?["⏳","Buluttan yükleniyor…","text-white/60"]:
  d.durum==="kurulmadi"?["⚠️","Bulut yedeği henüz kurulmadı (yöneticine söyle). İlerlemen sadece bu cihazda.","text-amber-300"]:d.durum==="hata"?["⚠️","Bulut yedeği şu an yapılamadı, tekrar denenecek.","text-amber-300"]:["☁️","Bulut yedeği","text-white/50"];
 return h("div",{"data-bulut":d.durum||"",className:"bg-slate-900/80 border border-white/10 rounded-2xl p-4 mb-4 flex items-center gap-3"},h("div",{className:"text-2xl"},em),
  h("div",{className:"flex-1"},h("p",{className:"font-black text-sm"},"Bulut yedeği"),h("p",{className:"text-[11px] "+renk},yazi)))}
