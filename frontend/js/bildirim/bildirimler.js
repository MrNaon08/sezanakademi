"use strict";
/* Sezan Akademi · bildirim/bildirimler.js
   1) Cihaz bildirimi: uygulama açıkken / arka plandayken (sunucu gerekmez)
   2) Web Push: uygulama kapalıyken (Supabase: push_abonelik tablosu + bildirim-gonder fonksiyonu,
      app_settings'te "vapid_public" anahtarı). Kurulum: backend/README.md */
const SZ_BLD_TUR=[["seri","🔥","Seri hatırlatma","Akşam serin yanmak üzereyse haber verir"],["mesaj","💬","Mesajlar","Arkadaşın sana yazınca"],["dond","🧊","Seri dondurma istekleri","Arkadaşın serisini kurtarmak için yardım isteyince"],["lig","🏅","Lig","Biri seni ligde geçince"],["duyuru","📢","Duyurular","Yeni duyuru yayınlanınca"]];
const szBldK=uid=>"sz_bld_"+uid,szBldOku=uid=>{try{const o=JSON.parse(localStorage.getItem(szBldK(uid))||"null")||{};o.tur=o.tur||{};return o}catch{return{tur:{}}}},szBldYaz=(uid,o)=>{try{localStorage.setItem(szBldK(uid),JSON.stringify(o))}catch{}};
const szBldDestek=()=>typeof window!="undefined"&&"Notification"in window,szBldIzin=()=>window.Android&&typeof window.Android.showNotification=="function"?"granted":szBldDestek()?Notification.permission:"desteklenmiyor";
const szBldIos=()=>/iPhone|iPad|iPod/.test(navigator.userAgent||""),szBldKurulu=()=>{try{return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0}catch{return!1}};
const szBldWebView=()=>/; wv\)|\bwv\b|WebView/i.test(navigator.userAgent||"")&&/Android/i.test(navigator.userAgent||""),szBldKopru=()=>window.Android&&typeof window.Android.showNotification=="function";
const szBldTurAcik=(uid,tur)=>{const o=szBldOku(uid);return!!o.acik&&o.tur[tur]!==!1};
/* Bildirim göster. hep=true ise sayfa açıkken de gösterir. */
async function szBildir(uid,tur,baslik,govde,etiket,hep){try{if(uid&&szBldKopru()&&szBldTurAcik(uid,tur)){if(!hep&&!document.hidden)return!1;window.Android.showNotification(baslik,govde);return!0}if(!uid||!szBldDestek()||Notification.permission!=="granted"||!szBldTurAcik(uid,tur))return!1;if(!hep&&!document.hidden)return!1;
 const se={body:govde,icon:"/icon-192.png",badge:"/icon-192.png",tag:etiket||tur,renotify:!0,data:{url:"/"}};
 if("serviceWorker"in navigator){const r=await navigator.serviceWorker.getRegistration();if(r&&r.showNotification){await r.showNotification(baslik,se);return!0}}
 const n=new Notification(baslik,se);n.onclick=()=>{window.focus();n.close()};return!0}catch(x){console.warn("bildirim",x);return!1}}
/* Gelen mesaj (canlı kanal) */
function szBildirMesaj(uid,m){if(!m)return;const b=String(m.body||"");
 if(b.startsWith("[sz-dond-istek]")){const p=b.split("|");szBildir(uid,"dond","🧊 "+(p[1]||"Arkadaşın")+" yardım istiyor","Serisi donmak üzere! Bir seri dondurma hediye ederek kurtarabilirsin.","dond-"+m.id)}
 else if(b.startsWith("[sz-dond-hediye]")){const p=b.split("|");szBildir(uid,"dond","🎁 "+(p[1]||"Arkadaşın")+" sana seri dondurma yolladı!","Serin güvende. Teşekkür etmeyi unutma 💙","dondh-"+m.id)}
 else if(b.startsWith("[sz-duello]|")){const p=b.split("|");szBildir(uid,"mesaj","⚔️ "+(p[3]||"Arkadaşın")+" seni düelloya çağırdı!","5 soruluk düello seni bekliyor. Mesajlardan oyna!","dl-"+m.id)}
 else if(b.startsWith("[sz-duello-sonuc]|")){const p=b.split("|");szBildir(uid,"mesaj","🏁 "+(p[2]||"Arkadaşın")+" düelloyu oynadı!","Sonucu görmek için mesajlarına bak.","dls-"+m.id)}
 else szBildir(uid,"mesaj","💬 Yeni mesaj",b.startsWith("[")?"Bir arkadaşın sana yazdı.":b.slice(0,120),"msg-"+(m.from_id||""))}
/* Web Push aboneliği */
const szB64=s=>{const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)))};
async function szPushAbone(uid){try{if(!A||!uid||!("serviceWorker"in navigator)||!("PushManager"in window)||Notification.permission!=="granted")return"yok";
 const{data,error}=await A.from("app_settings").select("value").eq("key","vapid_public").maybeSingle();if(error||!data||!data.value)return"kurulmadi";
 const key=typeof data.value=="string"?data.value:data.value.key||data.value.public;if(!key)return"kurulmadi";
 const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();if(!s)s=await r.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:szB64(key)});
 const j=s.toJSON(),o=szBldOku(uid),turler=SZ_BLD_TUR.map(t=>t[0]).filter(t=>o.tur[t]!==!1);
 const{error:e2}=await A.from("push_abonelik").upsert({user_id:uid,endpoint:j.endpoint,abonelik:j,turler,guncel:new Date().toISOString()},{onConflict:"endpoint"});return e2?"tablo-yok":"tamam"}catch(x){console.warn("push",x);return"hata"}}
async function szPushBirak(uid){try{if(!("serviceWorker"in navigator))return;const r=await navigator.serviceWorker.getRegistration();const s=r&&r.pushManager&&await r.pushManager.getSubscription();if(s){A&&await A.from("push_abonelik").delete().eq("endpoint",s.endpoint);await s.unsubscribe()}}catch{}}
/* Arka plan kontrolleri: seri, lig, duyuru (uygulama açıkken / arka plandayken) */
let szBldTm=null;
function szBldBaslat(u){clearInterval(szBldTm);if(!u||!u.id||u.isSpecial)return;const uid=u.id;
 const kontrol=async()=>{if(!szBldOku(uid).acik||szBldIzin()!=="granted")return;const bugun=new Date().toLocaleDateString("sv-SE"),o=szBldOku(uid),saat=new Date().getHours();
  // 🔥 seri: 19:00 sonrası, bugün çalışmadıysa, günde 1 kez
  try{const s=JSON.parse(localStorage.getItem("sezan_streak_"+uid)||"null");if(s&&s.count>0&&s.last!==bugun&&saat>=19&&o.seriGun!==bugun){if(await szBildir(uid,"seri","🔥 Serin yanmak üzere!",s.count+" günlük serin bu gece bitecek. Bir test çöz, alev sönmesin!","seri",!0)){o.seriGun=bugun;szBldYaz(uid,o)}}}catch{}
  // 🏅 lig: biri seni geçtiyse
  try{if(A&&szBldTurAcik(uid,"lig")&&typeof szLigOku=="function"){const L=szLigOku(uid),hk=szPzt();if(L.h===hk&&L.xp>0){const{data,error}=await A.from("profiles").select("id,name,lig_xp").eq("lig_hafta",hk).eq("lig_seviye",L.sv||0).gt("lig_xp",L.xp||0).order("lig_xp",{ascending:!0}).limit(50);
   if(!error&&data){const sira=data.filter(x=>x.id!==uid).length+1,y=szBldOku(uid);if(y.ligSira&&sira>y.ligSira&&y.ligHafta===hk){const g=data.find(x=>x.id!==uid);szBildir(uid,"lig","🏅 "+((g&&g.name)||"Biri")+" seni geçti!","Lig'de "+sira+". sıraya düştün. Birkaç soru çöz, yerini geri al!","lig",!0)}y.ligSira=sira;y.ligHafta=hk;szBldYaz(uid,y)}}}}catch{}
  // 📢 duyuru
  try{if(A&&szBldTurAcik(uid,"duyuru")){const{data}=await A.from("announcements").select("id,title,message,created_at").order("created_at",{ascending:!1}).limit(1);const d=data&&data[0],y=szBldOku(uid);
   if(d){if(y.duyuru&&y.duyuru!==String(d.id))szBildir(uid,"duyuru","📢 "+(d.title||"Yeni duyuru"),String(d.message||"").slice(0,140),"duyuru",!0);y.duyuru=String(d.id);szBldYaz(uid,y)}}}catch{}};
 setTimeout(kontrol,8000);szBldTm=setInterval(kontrol,5*60*1000)}
/* Ayarlar kartı */
function SzBildirimAyar({u}){const h=e.createElement,uid=u&&u.id,[o,setO]=z(()=>szBldOku(uid)),[izin,setIzin]=z(szBldIzin()),[push,setPush]=z(""),[mesaj,setMesaj]=z("");
 if(!uid)return null;const kaydet=y=>{szBldYaz(uid,y);setO({...y})};
 const ac=async()=>{if(szBldKopru()){kaydet({...o,acik:!0});setIzin("granted");setMesaj("Bildirimler açıldı! 🎉");szBldBaslat(u);return}if(!szBldDestek()||szBldWebView()){setMesaj(szBldWebView()?"Bu uygulama bildirimleri desteklemiyor. Bildirim almak için telefonda Chrome ile sezanakademi.onrender.com adresini aç, menüden 'Ana ekrana ekle' / 'Uygulamayı yükle'ye bas ve oradan aç.":szBldIos()&&!szBldKurulu()?"iPhone'da bildirim için önce siteyi Ana Ekrana ekle (Paylaş → Ana Ekrana Ekle), sonra oradan açıp tekrar dene.":"Bu tarayıcı bildirimleri desteklemiyor.");return}
  let p=Notification.permission;if(p==="default")p=await Notification.requestPermission();setIzin(p);
  if(p!=="granted"){setMesaj(p==="denied"?"Bildirim izni kapalı. Tarayıcı / telefon ayarlarından Sezan Akademi için bildirimlere izin ver.":"İzin verilmedi.");return}
  kaydet({...o,acik:!0});setMesaj("Bildirimler açıldı! 🎉");szBldBaslat(u);const r=await szPushAbone(uid);setPush(r)};
 const kapat=()=>{kaydet({...o,acik:!1});szPushBirak(uid);setPush("");setMesaj("Bildirimler kapatıldı.")};
 const tur=(t,v)=>{const y={...o,tur:{...o.tur,[t]:v}};kaydet(y);y.acik&&szPushAbone(uid)};
 const dene=async()=>{const ok=await szBildir(uid,"seri","🔔 Sezan Akademi","Bildirimler çalışıyor! Serin yanmak üzereyken haber vereceğim.","deneme",!0);setMesaj(ok?"Deneme bildirimi gönderildi.":"Gönderilemedi. İzinleri kontrol et.")};
 const acik=o.acik&&izin==="granted";
 return h("div",{className:"sz-bld bg-slate-900/70 border border-white/10 rounded-3xl p-5 space-y-3"},
  h("div",{className:"flex items-center gap-3"},h("span",{className:"text-3xl"},acik?"🔔":"🔕"),h("div",{className:"flex-1"},h("p",{className:"font-black"},"Bildirimler"),h("p",{className:"text-[11px] text-white/50"},acik?"Açık · serin, mesajların ve ligin için haber veririz":"Serin yanmasın diye seni uyaralım mı?")),
   h("button",{"data-bld":acik?"kapat":"ac",onClick:acik?kapat:ac,className:"px-4 py-2 rounded-xl font-black text-sm "+(acik?"bg-white/10":"bg-gradient-to-r from-amber-500 to-orange-500")},acik?"Kapat":"Aç")),
  acik?h("div",{className:"space-y-1.5"},SZ_BLD_TUR.map(([k,em,ad,ac2])=>h("label",{key:k,className:"flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 cursor-pointer"},h("span",{className:"text-xl"},em),h("span",{className:"flex-1"},h("span",{className:"block text-sm font-bold"},ad),h("span",{className:"block text-[10px] text-white/50"},ac2)),
    h("input",{type:"checkbox","data-bld-tur":k,checked:o.tur[k]!==!1,onChange:x=>tur(k,x.target.checked),className:"w-5 h-5 accent-amber-500"}))),
   h("button",{onClick:dene,className:"w-full p-2.5 rounded-2xl bg-white/10 font-bold text-sm"},"🔔 Deneme bildirimi gönder")):null,
  acik&&push&&push!=="tamam"?h("p",{className:"text-[10px] text-white/40"},"Not: Uygulama kapalıyken gelen bildirimler (Web Push) henüz sunucuda kurulmadı; uygulama açıkken / arka plandayken bildirimler çalışır."):null,
  szBldWebView()&&!szBldKopru()?h("p",{className:"text-[11px] text-amber-200/80"},"📱 Uygulama içinde bildirim çalışmayabilir. Chrome'dan siteyi açıp 'Ana ekrana ekle' ile kurarsan bildirimler gelir."):szBldIos()&&!szBldKurulu()?h("p",{className:"text-[11px] text-amber-200/80"},"📱 iPhone'da bildirimler için siteyi Ana Ekrana ekleyip oradan açmalısın (iOS 16.4 ve üstü)."):null,
  mesaj?h("p",{className:"text-xs font-bold text-amber-200"},mesaj):null)}
