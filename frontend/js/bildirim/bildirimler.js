"use strict";
/* Sezan Akademi · bildirim/bildirimler.js
   1) Cihaz bildirimi: uygulama açıkken / arka plandayken (sunucu gerekmez)
   2) Web Push: uygulama kapalıyken (Supabase: push_abonelik tablosu + bildirim-gonder fonksiyonu,
      app_settings'te "vapid_public" anahtarı). Kurulum: backend/README.md
   3) Ayarlar: her bildirim türü için şalter, kişisel hatırlatma saati, sessiz saatler
   4) Bildirime basınca doğru sayfa (?git=…), yönetici bildirim paneli */
// [anahtar, simge, ad, açıklama, varsayılan açık mı]
const SZ_BLD_TUR=[["seri","🔥","Günlük seri","Akşam serin yanmak üzereyse haber verir",!0],["hatirlat","⏰","Çalışma hatırlatıcısı","Seçtiğin saatte, o gün çalışmadıysan",!1],["mesaj","💬","Mesajlar ve düellolar","Arkadaşın sana yazınca",!0],["arkadas","🤝","Arkadaşlık istekleri","Biri seni eklemek isteyince",!0],["dond","🧊","Seri dondurma","Arkadaşın yardım isteyince ya da hediye yollayınca",!0],["lig","🏅","Lig","Biri seni geçince ve hafta biterken",!0],["gunun","☀️","Günün sorusu","Her sabah yeni soru hazır olunca",!0],["odul","🎁","Günlük kredi","Bugünkü Kredin alınmayı beklerken",!0],["odev","📝","Ödevler","Yeni ödev gelince ve teslimden 1 gün önce",!0],["sinav","🗓️","Sınav hatırlatma","Eklediğin sınavdan bir gün önce akşam",!0],["duyuru","📢","Duyurular","Yeni duyuru yayınlanınca",!0],["yonetici","👑","Önemli bildirimler","Pro onayı ve yöneticiden gelen mesajlar",!0]];
const szBldK=uid=>"sz_bld_"+uid,szBldOku=uid=>{try{const o=JSON.parse(localStorage.getItem(szBldK(uid))||"null")||{};o.tur=o.tur||{};return o}catch{return{tur:{}}}},szBldYaz=(uid,o)=>{try{localStorage.setItem(szBldK(uid),JSON.stringify(o))}catch{}};
const szBldTurDurum=(o,k)=>{const v=o.tur&&o.tur[k];if(v!=null)return v!==!1;const t=SZ_BLD_TUR.find(x=>x[0]===k);return t?t[4]:!0};
const szBldSaat=o=>o.saat==null?18:o.saat,szBldSessiz=o=>({acik:!0,bas:22,bit:8,...(o.sessiz||{})});
const szBldSessizMi=o=>{const s=szBldSessiz(o),h=new Date().getHours();if(!s.acik||s.bas===s.bit)return!1;return s.bas<s.bit?h>=s.bas&&h<s.bit:h>=s.bas||h<s.bit};
const szBldDestek=()=>typeof window!="undefined"&&"Notification"in window,szBldIzin=()=>window.Android&&typeof window.Android.showNotification=="function"?"granted":szBldDestek()?Notification.permission:"desteklenmiyor";
const szBldIos=()=>/iPhone|iPad|iPod/.test(navigator.userAgent||""),szBldKurulu=()=>{try{return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0}catch{return!1}};
const szBldWebView=()=>/; wv\)|\bwv\b|WebView/i.test(navigator.userAgent||"")&&/Android/i.test(navigator.userAgent||""),szBldKopru=()=>window.Android&&typeof window.Android.showNotification=="function";
const szBldTurAcik=(uid,tur)=>{const o=szBldOku(uid);return!!o.acik&&szBldTurDurum(o,tur)};
/* Bildirim göster. hep=true ise sayfa açıkken de gösterir. url: basınca gidilecek sayfa (/?git=friends) */
async function szBildir(uid,tur,baslik,govde,etiket,hep,url){try{if(uid&&tur!=="deneme"&&szBldSessizMi(szBldOku(uid)))return!1;
 if(uid&&szBldKopru()&&szBldTurAcik(uid,tur)){if(!hep&&!document.hidden)return!1;window.Android.showNotification(baslik,govde);return!0}if(!uid||!szBldDestek()||Notification.permission!=="granted"||!szBldTurAcik(uid,tur))return!1;if(!hep&&!document.hidden)return!1;
 const se={body:govde,icon:"/icon-192.png",badge:"/icon-192.png",tag:etiket||tur,renotify:!0,data:{url:url||"/"}};
 if("serviceWorker"in navigator){const r=await navigator.serviceWorker.getRegistration();if(r&&r.showNotification){await r.showNotification(baslik,se);return!0}}
 const n=new Notification(baslik,se);n.onclick=()=>{window.focus();n.close();url&&szGitUrl(url)};return!0}catch(x){console.warn("bildirim",x);return!1}}
/* Gelen mesaj (canlı kanal) */
function szBildirMesaj(uid,m){if(!m)return;const b=String(m.body||""),u="/?git=friends";
 if(b.startsWith("[sz-dond-istek]")){const p=b.split("|");szBildir(uid,"dond","🧊 "+(p[1]||"Arkadaşın")+" yardım istiyor","Serisi donmak üzere! Bir seri dondurma hediye ederek kurtarabilirsin.","dond-"+m.id,!1,u)}
 else if(b.startsWith("[sz-dond-hediye]")){const p=b.split("|");szBildir(uid,"dond","🎁 "+(p[1]||"Arkadaşın")+" sana seri dondurma yolladı!","Serin güvende. Teşekkür etmeyi unutma 💙","dondh-"+m.id,!1,u)}
 else if(b.startsWith("[sz-duello]|")){const p=b.split("|");szBildir(uid,"mesaj","⚔️ "+(p[3]||"Arkadaşın")+" seni düelloya çağırdı!","5 soruluk düello seni bekliyor. Mesajlardan oyna!","dl-"+m.id,!1,u)}
 else if(b.startsWith("[sz-duello-sonuc]|")){const p=b.split("|");szBildir(uid,"mesaj","🏁 "+(p[2]||"Arkadaşın")+" düelloyu oynadı!","Sonucu görmek için mesajlarına bak.","dls-"+m.id,!1,u)}
 else szBildir(uid,"mesaj","💬 Yeni mesaj",b.startsWith("[")?"Bir arkadaşın sana yazdı.":b.slice(0,120),"msg-"+(m.from_id||""),!1,u)}
/* Web Push aboneliği */
const szB64=s=>{const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)))};
async function szPushKey(){const{data,error}=await A.from("app_settings").select("value").eq("key","vapid_public").maybeSingle();if(error||!data||!data.value)return null;return typeof data.value=="string"?data.value:data.value.key||data.value.public||null}
async function szPushCihaz(key){const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();if(!s)s=await r.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:szB64(key)});return s.toJSON()}
async function szPushAbone(uid){try{if(!A||!uid||!("serviceWorker"in navigator)||!("PushManager"in window)||Notification.permission!=="granted")return"yok";
 const key=await szPushKey();if(!key)return"kurulmadi";const j=await szPushCihaz(key),o=szBldOku(uid),ss=szBldSessiz(o);
 const temel={user_id:uid,endpoint:j.endpoint,abonelik:j,turler:SZ_BLD_TUR.map(t=>t[0]).filter(t=>szBldTurDurum(o,t)),guncel:new Date().toISOString()};
 let{error:e2}=await A.from("push_abonelik").upsert({...temel,hatirlat_saat:szBldTurDurum(o,"hatirlat")?szBldSaat(o):null,sessiz_bas:ss.acik?ss.bas:null,sessiz_bit:ss.acik?ss.bit:null},{onConflict:"endpoint"});
 if(e2&&/column|schema/i.test(e2.message||""))({error:e2}=await A.from("push_abonelik").upsert(temel,{onConflict:"endpoint"}));// yeni sütunlar henüz eklenmediyse
 return e2?"tablo-yok":"tamam"}catch(x){console.warn("push",x);return"hata"}}
async function szPushBirak(uid){try{if(!("serviceWorker"in navigator))return;const r=await navigator.serviceWorker.getRegistration();const s=r&&r.pushManager&&await r.pushManager.getSubscription();if(s){A&&await A.from("push_abonelik").delete().eq("endpoint",s.endpoint);await s.unsubscribe()}}catch{}}
/* Arka plan kontrolleri: seri, lig, duyuru (uygulama açıkken / arka plandayken) */
let szBldTm=null;
function szBldBaslat(u){clearInterval(szBldTm);if(!u||!u.id||u.isSpecial)return;const uid=u.id;
 const kontrol=async()=>{if(!szBldOku(uid).acik||szBldIzin()!=="granted")return;const bugun=new Date().toLocaleDateString("sv-SE"),o=szBldOku(uid),saat=new Date().getHours();
  // 🔥 seri: 19:00 sonrası, bugün çalışmadıysa, günde 1 kez
  try{const s=JSON.parse(localStorage.getItem("sezan_streak_"+uid)||"null");if(s&&s.count>0&&s.last!==bugun&&saat>=19&&o.seriGun!==bugun){if(await szBildir(uid,"seri","🔥 Serin yanmak üzere!",s.count+" günlük serin bu gece bitecek. Bir test çöz, alev sönmesin!","seri",!0,"/?git=dashboard")){o.seriGun=bugun;szBldYaz(uid,o)}}}catch{}
  // ⏰ kişisel hatırlatma saati
  try{const s=JSON.parse(localStorage.getItem("sezan_streak_"+uid)||"null"),y=szBldOku(uid);if(szBldTurDurum(y,"hatirlat")&&saat===szBldSaat(y)&&y.hatGun!==bugun&&!(s&&s.last===bugun)){if(await szBildir(uid,"hatirlat","⏰ Çalışma zamanı!","Kendi seçtiğin saat geldi. 10 soru çöz, serini koru! 💪","hatirlat",!0,"/?git=dashboard")){y.hatGun=bugun;szBldYaz(uid,y)}}}catch{}
  // 🗓️ yarın sınav var: 18:00 sonrası, günde 1 kez
  try{if(typeof szSnvYakin=="function"&&saat>=18){const y=szBldOku(uid),x=szSnvYakin(uid).find(k=>szSnvGun(k.tarih)===1);if(x&&y.snvGun!==bugun&&await szBildir(uid,"sinav","🗓️ Yarın "+x.ders+" "+(SZ_SNV_TUR[x.tur]||"sınavın")+" var!","Kısa bir tekrar testi çöz, sonra erken uyu. Başarılar! 🍀","sinav",!0,"/?git=dashboard")){y.snvGun=bugun;szBldYaz(uid,y)}}}catch{}
  // 🏅 lig: biri seni geçtiyse
  try{if(A&&szBldTurAcik(uid,"lig")&&typeof szLigOku=="function"){const L=szLigOku(uid),hk=szPzt();if(L.h===hk&&L.xp>0){const{data,error}=await A.from("profiles").select("id,name,lig_xp").eq("lig_hafta",hk).eq("lig_seviye",L.sv||0).gt("lig_xp",L.xp||0).order("lig_xp",{ascending:!0}).limit(50);
   if(!error&&data){const sira=data.filter(x=>x.id!==uid).length+1,y=szBldOku(uid);if(y.ligSira&&sira>y.ligSira&&y.ligHafta===hk){const g=data.find(x=>x.id!==uid);szBildir(uid,"lig","🏅 "+((g&&g.name)||"Biri")+" seni geçti!","Lig'de "+sira+". sıraya düştün. Birkaç soru çöz, yerini geri al!","lig",!0,"/?git=leaderboard")}y.ligSira=sira;y.ligHafta=hk;szBldYaz(uid,y)}}}}catch{}
  // 📢 duyuru
  try{if(A&&szBldTurAcik(uid,"duyuru")){const{data}=await A.from("announcements").select("id,title,message,created_at").order("created_at",{ascending:!1}).limit(1);const d=data&&data[0],y=szBldOku(uid);
   if(d){if(y.duyuru&&y.duyuru!==String(d.id))szBildir(uid,"duyuru","📢 "+(d.title||"Yeni duyuru"),String(d.message||"").slice(0,140),"duyuru",!0,"/?git=duyurular");y.duyuru=String(d.id);szBldYaz(uid,y)}}}catch{}};
 setTimeout(kontrol,8000);szBldTm=setInterval(kontrol,5*60*1000)}

/* ---------- Şalter (yazısız açma-kapama anahtarı) ---------- */
function SzSalter({acik,onDegis,ad,veri}){const h=e.createElement;
 return h("button",{type:"button",role:"switch","aria-checked":!!acik,"aria-label":ad,title:ad,"data-salter":veri||"",onClick:()=>onDegis(!acik),
  className:"w-14 h-8 shrink-0 rounded-full p-1 transition "+(acik?"bg-emerald-500":"bg-white/15")},h("div",{className:"w-6 h-6 rounded-full bg-white transition "+(acik?"translate-x-6":"")}))}
const szSaatAd=s=>String(s).padStart(2,"0")+":00";
function SzSaatSec({deger,onDegis,veri}){const h=e.createElement;
 return h("select",{value:deger,"data-saat":veri||"",onChange:x=>onDegis(parseInt(x.target.value)),className:"bg-slate-800 border border-white/10 rounded-xl px-2 py-1.5 text-sm font-bold text-white"},[...Array(24)].map((_,i)=>h("option",{key:i,value:i},szSaatAd(i))))}

/* Ayarlar kartı */
let szBldAyarTm=null;
function SzBildirimAyar({u}){const h=e.createElement,uid=u&&u.id,[o,setO]=z(()=>szBldOku(uid)),[izin,setIzin]=z(szBldIzin()),[push,setPush]=z(""),[mesaj,setMesaj]=z("");
 if(!uid)return null;const kaydet=y=>{szBldYaz(uid,y);setO({...y})};
 const ac=async()=>{if(szBldKopru()){kaydet({...o,acik:!0});setIzin("granted");setMesaj("Bildirimler açıldı! 🎉");szBldBaslat(u);return}if(!szBldDestek()||szBldWebView()){setMesaj(szBldWebView()?"Bu uygulama bildirimleri desteklemiyor. Bildirim almak için telefonda Chrome ile sezanakademi.onrender.com adresini aç, menüden 'Ana ekrana ekle' / 'Uygulamayı yükle'ye bas ve oradan aç.":szBldIos()&&!szBldKurulu()?"iPhone'da bildirim için önce siteyi Ana Ekrana ekle (Paylaş → Ana Ekrana Ekle), sonra oradan açıp tekrar dene.":"Bu tarayıcı bildirimleri desteklemiyor.");return}
  let p=Notification.permission;if(p==="default")p=await Notification.requestPermission();setIzin(p);
  if(p!=="granted"){setMesaj(p==="denied"?"Bildirim izni kapalı. Tarayıcı / telefon ayarlarından Sezan Akademi için bildirimlere izin ver.":"İzin verilmedi.");return}
  kaydet({...o,acik:!0});setMesaj("Bildirimler açıldı! 🎉");szBldBaslat(u);const r=await szPushAbone(uid);setPush(r)};
 const kapat=()=>{kaydet({...o,acik:!1});szPushBirak(uid);setPush("");setMesaj("Bildirimler kapatıldı.")};
 const sunucu=y=>{clearTimeout(szBldAyarTm);szBldAyarTm=setTimeout(()=>{y.acik&&szPushAbone(uid)},600)};
 const degis=y=>{kaydet(y);sunucu(y)};
 const tur=(t,v)=>degis({...o,tur:{...o.tur,[t]:v}});
 const ss=szBldSessiz(o),sessiz=k=>v=>degis({...o,sessiz:{...ss,[k]:v}});
 const dene=async()=>{const ok=await szBildir(uid,"deneme","🔔 Sezan Akademi","Bildirimler çalışıyor! Serin yanmak üzereyken haber vereceğim.","deneme",!0);setMesaj(ok?"Deneme bildirimi gönderildi.":"Gönderilemedi. İzinleri kontrol et.")};
 const acik=o.acik&&izin==="granted",satir="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5";
 return h("div",{className:"sz-bld bg-slate-900/70 border border-white/10 rounded-3xl p-5 space-y-3"},
  h("div",{className:"flex items-center gap-3"},h("span",{className:"text-3xl"},acik?"🔔":"🔕"),h("div",{className:"flex-1"},h("p",{className:"font-black"},"Bildirimler"),h("p",{className:"text-[11px] text-white/50"},acik?"İstemediklerini aşağıdan kapatabilirsin":"Serin yanmasın diye seni uyaralım mı?")),
   h(SzSalter,{acik,ad:"Bildirimler",veri:"bld",onDegis:v=>v?ac():kapat()})),
  acik?h("div",{className:"space-y-1.5"},SZ_BLD_TUR.map(([k,em,ad,ac2])=>{const v=szBldTurDurum(o,k);return h("div",{key:k,className:"rounded-2xl bg-white/5"},
    h("div",{className:"flex items-center gap-3 p-2.5"},h("span",{className:"text-xl"},em),h("span",{className:"flex-1"},h("span",{className:"block text-sm font-bold"},ad),h("span",{className:"block text-[10px] text-white/50"},ac2)),
     h(SzSalter,{acik:v,ad,veri:"tur-"+k,onDegis:x=>tur(k,x)})),
    k==="hatirlat"&&v?h("div",{className:"flex items-center gap-2 px-3 pb-3 text-[11px] text-white/60"},"Her gün saat",h(SzSaatSec,{deger:szBldSaat(o),veri:"hatirlat",onDegis:s=>degis({...o,saat:s})}),"'da hatırlat"):null)}),
   h("div",{className:"rounded-2xl bg-white/5"},h("div",{className:"flex items-center gap-3 p-2.5"},h("span",{className:"text-xl"},"🌙"),h("span",{className:"flex-1"},h("span",{className:"block text-sm font-bold"},"Sessiz saatler"),h("span",{className:"block text-[10px] text-white/50"},"Bu saatlerde rahatsız etmeyiz; mesajlar sabaha kalır")),
     h(SzSalter,{acik:ss.acik,ad:"Sessiz saatler",veri:"sessiz",onDegis:sessiz("acik")})),
    ss.acik?h("div",{className:"flex items-center gap-2 px-3 pb-3 text-[11px] text-white/60"},h(SzSaatSec,{deger:ss.bas,veri:"sessiz-bas",onDegis:sessiz("bas")}),"ile",h(SzSaatSec,{deger:ss.bit,veri:"sessiz-bit",onDegis:sessiz("bit")}),"arası"):null),
   h("button",{onClick:dene,className:"w-full p-2.5 rounded-2xl bg-white/10 font-bold text-sm"},"🔔 Deneme bildirimi gönder")):null,
  acik&&push&&push!=="tamam"?h("p",{className:"text-[10px] text-white/40"},"Not: Uygulama kapalıyken gelen bildirimler (Web Push) henüz sunucuda kurulmadı; uygulama açıkken / arka plandayken bildirimler çalışır."):null,
  szBldWebView()&&!szBldKopru()?h("p",{className:"text-[11px] text-amber-200/80"},"📱 Uygulama içinde bildirim çalışmayabilir. Chrome'dan siteyi açıp 'Ana ekrana ekle' ile kurarsan bildirimler gelir."):szBldIos()&&!szBldKurulu()?h("p",{className:"text-[11px] text-amber-200/80"},"📱 iPhone'da bildirimler için siteyi Ana Ekrana ekleyip oradan açmalısın (iOS 16.4 ve üstü)."):null,
  mesaj?h("p",{className:"text-xs font-bold text-amber-200"},mesaj):null)}

/* ---------- Bildirime basınca doğru sayfa ---------- */
const SZ_GIT_IZIN=["dashboard","friends","leaderboard","duyurular","pro","settings","ogretmen","games"];
let szGitBekle=null,szGitTm=null,szGitHazir=0;
function szGitDene(){const n=window.__szNav;if(!szGitBekle||!n||!n.d||!n.c||n.c==="login"){szGitHazir=0;return}
 if(++szGitHazir<3)return;// giriş bittikten sonra uygulama kendini yerleştirsin
 const v=szGitBekle;szGitBekle=null;try{n.pe&&n.pe(!1);n.c!==v&&n.d(v);window.scrollTo(0,0)}catch{}}
function szGit(v){if(!SZ_GIT_IZIN.includes(v))return;szGitBekle=v;szGitHazir=window.__szNav&&window.__szNav.c&&window.__szNav.c!=="login"?2:0;clearInterval(szGitTm);let i=0;szGitTm=setInterval(()=>{szGitDene();(!szGitBekle||++i>120)&&clearInterval(szGitTm)},400)}
function szGitUrl(url){try{const g=new URL(url,location.origin).searchParams.get("git");g&&szGit(g)}catch{}}
(function(){try{const q=new URLSearchParams(location.search),g=q.get("git");if(g){q.delete("git");history.replaceState(history.state,"",location.pathname+(q.toString()?"?"+q:"")+location.hash);szGit(g)}}catch{}
 try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener("message",ev=>{const d=ev.data||{};d.tip==="sz-git"&&szGit(d.hedef)})}catch{}})();

/* ---------- Yönetici: bildirim gönder ---------- */
function SzBildirimYonetici({u}){const h=e.createElement,[hedef,setHedef]=z("herkes"),[sinif,setSinif]=z("5"),[ara,setAra]=z(""),[kisiler,setKisiler]=z([]),[kisi,setKisi]=z(null),[baslik,setBaslik]=z(""),[govde,setGovde]=z(""),[bek,setBek]=z(!1),[sonuc,setSonuc]=z("");
 te(()=>{if(hedef!=="kisi"||ara.trim().length<2||!A)return setKisiler([]);const t=setTimeout(async()=>{const{data}=await A.from("profiles").select("id,name,grade").ilike("name","%"+ara.trim().replace(/[%_,()]/g,"")+"%").limit(8);setKisiler(data||[])},300);return()=>clearTimeout(t)},[ara,hedef]);
 const gonder=async test=>{const h2=test?"test":hedef;if(!baslik.trim())return setSonuc("Başlık yaz.");if(h2==="kisi"&&!kisi)return setSonuc("Önce kişiyi seç.");
  if(h2==="herkes"&&!confirm("Bu bildirim HERKESE gidecek. Emin misin?"))return;setBek(!0);setSonuc("");
  try{const{data,error}=await A.functions.invoke("bildirim-gonder",{body:{tip:"yonetici",hedef:h2,sinif,kim:kisi&&kisi.id,baslik:baslik.trim(),govde:govde.trim()}});
   if(error){let m=error.message||"";try{const j=await error.context.json();m=j.hata||m}catch{}const k=error.context&&error.context.status;setSonuc(k===404?"Bildirim servisi yüklenmemiş (Supabase → Edge Functions → bildirim-gonder).":"Gönderilemedi: "+m)}
   else setSonuc("✅ Gönderildi · "+((data&&data.gonderilen)||0)+" cihaza ulaştı"+(test?" (sadece sana)":""))}catch(x){setSonuc("Gönderilemedi: "+x.message)}setBek(!1)};
 const sek=(k,t)=>h("button",{key:k,"data-hedef":k,onClick:()=>setHedef(k),className:"flex-1 py-2 rounded-xl text-xs font-black border "+(hedef===k?"bg-indigo-600 border-indigo-400 text-white":"bg-white/5 border-white/10")},t);
 const kutu="w-full bg-slate-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white";
 return h("div",{className:"sz-bld-yon bg-slate-900/80 border border-amber-400/30 rounded-3xl p-5 mb-4 space-y-3"},
  h("div",null,h("p",{className:"font-black"},"🔔 Bildirim gönder"),h("p",{className:"text-[11px] text-white/50"},"Telefonlara anında bildirim gider (uygulama kapalı olsa bile). Sadece yöneticiler görür.")),
  h("div",{className:"flex gap-2"},sek("herkes","👥 Herkes"),sek("sinif","🏫 Sınıf"),sek("kisi","👤 Kişi")),
  hedef==="sinif"?h("select",{value:sinif,onChange:x=>setSinif(x.target.value),className:kutu},[1,2,3,4,5,6,7,8].map(s=>h("option",{key:s,value:String(s)},s+". sınıf"))):null,
  hedef==="kisi"?h("div",{className:"space-y-1.5"},kisi?h("div",{className:"flex items-center justify-between p-2.5 rounded-xl bg-indigo-600/30 text-sm font-bold"},"👤 "+(kisi.name||"?"),h("button",{onClick:()=>setKisi(null),className:"text-xs text-white/60"},"Değiştir")):
   h("div",{className:"space-y-1"},h("input",{value:ara,onChange:x=>setAra(x.target.value),placeholder:"İsim ara…",className:kutu}),kisiler.map(k=>h("button",{key:k.id,onClick:()=>{setKisi(k);setAra("")},className:"w-full text-left p-2 rounded-xl bg-white/5 text-sm"},(k.name||"?")+(k.grade?" · "+k.grade+". sınıf":""))))):null,
  h("input",{value:baslik,onChange:x=>setBaslik(x.target.value.slice(0,80)),placeholder:"Başlık (ör. 🎉 Yeni oyun geldi!)",className:kutu}),
  h("textarea",{value:govde,onChange:x=>setGovde(x.target.value.slice(0,240)),placeholder:"Mesaj",rows:3,className:kutu}),
  h("div",{className:"grid grid-cols-2 gap-2"},h("button",{disabled:bek,onClick:()=>gonder(!0),className:"py-2.5 rounded-xl bg-white/10 text-sm font-black"},"🧪 Bana test"),h("button",{disabled:bek,"data-bld-gonder":"1",onClick:()=>gonder(!1),className:"py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-sm font-black"},bek?"Gönderiliyor…":"📤 Gönder")),
  sonuc?h("p",{className:"text-xs font-bold text-amber-200"},sonuc):null)}

