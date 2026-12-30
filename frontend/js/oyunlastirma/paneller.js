"use strict";
/* Sezan Akademi · oyunlastirma/paneller.js
   Ana sayfa "Bugün" paneli + Başarımlar, Sezon Kartı, Evcil Hayvan, Etkinlik Takvimi ekranları */

const szOySes=t=>{try{He[t]()}catch{}};
const szOyBar=(oran,renk)=>e.createElement("div",{className:"h-2 rounded-full bg-black/30 overflow-hidden"},e.createElement("div",{className:"h-full rounded-full transition-all duration-500 "+(renk||"bg-emerald-400"),style:{width:Math.max(0,Math.min(100,oran*100))+"%"}}));
const szOyKap=(baslik,onKapat,cocuk,sag)=>{const h=e.createElement,gom=onKapat===null;return h("div",{className:gom?"text-white sz-oy-sayfa":"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-oy-sayfa"},
 h("div",{className:gom?"flex items-center gap-3 px-1 py-3":"sticky top-0 z-10 flex items-center gap-3 px-4 py-3 bg-[#070b19]/95 border-b border-white/10"},
  gom?null:h("button",{onClick:onKapat,className:"w-10 h-10 rounded-xl bg-white/10 font-black","aria-label":"Geri"},"←"),h("p",{className:"flex-1 font-black text-lg"},baslik),sag),
 h("div",{className:"max-w-xl mx-auto p-4 pb-12"},cocuk))};

/* ödül ver: kredi, xp, mama, çerçeve, unvan, aksesuar */
function szOdulUygula(uid,o,[tur,deger],onKr){
 if(tur==="kredi")onKr&&onKr(deger);
 else if(tur==="xp")o.sezon.xp+=deger;
 else if(tur==="mama"){if(o.pet)o.pet={...szPetGuncel(o.pet),mama:(o.pet.mama||0)+deger};else o.t.bekMama=(o.t.bekMama||0)+deger}
 else if(tur==="cerceve"){o.acik.cerceve=[...new Set([...(o.acik.cerceve||[]),deger])];if(deger==="gokkusagi")o.acik.unvan=[...new Set([...(o.acik.unvan||[]),"sezonE"])]}
 else if(tur==="unvan")o.acik.unvan=[...new Set([...(o.acik.unvan||[]),deger])];
 else if(tur==="aks")o.acik.aks=[...new Set([...(o.acik.aks||[]),deger])]}

/* ---------- Başarım bildirimi (her ekranda) ---------- */
function SzBasarimBildirim(){const h=e.createElement,[l,setL]=z([]);
 te(()=>{const f=ev=>{setL(x=>[...x,...(ev.detail||[])]);szOySes("reveal")};window.addEventListener("sz-basarim",f);return()=>window.removeEventListener("sz-basarim",f)},[]);
 te(()=>{if(!l.length)return;const t=setTimeout(()=>setL(x=>x.slice(1)),l.length>2?1600:2800);return()=>clearTimeout(t)},[l]);
 if(!l.length)return null;const b=l[0];
 return h("div",{className:"sz-bas-bildirim fixed left-1/2 top-4 z-[150] -translate-x-1/2 w-[92%] max-w-sm",onClick:()=>setL(x=>x.slice(1))},
  h("div",{className:"flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-black shadow-2xl border-2 border-amber-200"},
   h("span",{className:"sz-bas-ikon text-4xl"},b[1]),h("div",{className:"flex-1"},h("p",{className:"text-[10px] font-black uppercase opacity-80"},"🏆 Yeni başarım!"),h("p",{className:"font-black text-lg leading-tight"},b[2]),h("p",{className:"text-[11px] font-bold opacity-80"},b[3])),l.length>1&&h("span",{className:"px-2 py-1 rounded-lg bg-black/20 text-[10px] font-black"},"+"+(l.length-1)+" daha")))}

/* ---------- Başarımlar ---------- */
function SzBasarimSayfa({u,onKapat}){const h=e.createElement,uid=u&&u.id,o=szOyKullan(uid),[f,setF]=z("hep");
 const say=Object.keys(o.bas).length,L=SZ_BASARIM.filter(b=>f==="hep"||(f==="acik"?o.bas[b[0]]:!o.bas[b[0]]));
 return szOyKap("🏆 Başarımlar",onKapat,h(e.Fragment,null,
  h("div",{className:"p-4 rounded-3xl bg-gradient-to-br from-amber-600/30 to-slate-900 border border-amber-400/30 mb-4"},
   h("div",{className:"flex items-end justify-between mb-2"},h("p",{className:"font-black text-3xl"},say,h("span",{className:"text-base text-white/50"}," / "+SZ_BASARIM.length)),h("p",{className:"text-xs text-white/60 font-bold"},"%"+Math.round(say/SZ_BASARIM.length*100)+" tamamlandı")),
   szOyBar(say/SZ_BASARIM.length,"bg-amber-400")),
  h("div",{className:"flex gap-1.5 mb-3"},[["hep","Tümü"],["acik","Kazandıklarım"],["kilit","Kilitli"]].map(([k,t])=>h("button",{key:k,onClick:()=>setF(k),className:`px-3 py-2 rounded-xl text-xs font-black ${f===k?"bg-amber-600":"bg-white/10 text-white/60"}`},t))),
  h("div",{className:"grid grid-cols-3 gap-2"},L.map(b=>{const ac=!!o.bas[b[0]],cur=Math.min(b[5],szOyDeger(o,uid,b[4]));
   return h("div",{key:b[0],"data-bas":b[0],className:`sz-bas-kart p-3 rounded-2xl text-center border ${ac?"bg-gradient-to-b from-amber-500/25 to-slate-900 border-amber-400/50":"bg-white/5 border-white/10"}`},
    h("div",{className:"text-3xl "+(ac?"":"grayscale opacity-40")},b[1]),h("p",{className:"text-[11px] font-black mt-1 leading-tight"},b[2]),h("p",{className:"text-[9px] text-white/50 mt-0.5 leading-tight"},b[3]),
    ac?h("p",{className:"text-[9px] font-black text-amber-300 mt-1"},"✓ "+o.bas[b[0]].slice(5).split("-").reverse().join(".")):h("div",{className:"mt-1.5"},szOyBar(cur/b[5],"bg-sky-400"),h("p",{className:"text-[9px] text-white/40 mt-0.5"},cur+"/"+b[5])))}))))}

/* ---------- Sezon kartı ---------- */
function SzSezonSayfa({u,onKapat,onKr}){const h=e.createElement,uid=u&&u.id,o=szOyKullan(uid),sv=szSezonSv(o.sezon.xp),ayNo=+o.sezon.ay.slice(5)-1,pro=!!(u&&u.isPro);
 const bugun=new Date(),son=new Date(bugun.getFullYear(),bugun.getMonth()+1,0).getDate(),kalan=son-bugun.getDate();
 const al=s=>{const x=szOyOku(uid);if(x.sezon.al.includes(s)||szSezonSv(x.sezon.xp)<s)return;const od=SZ_SEZON_ODUL[s-1];szOdulUygula(uid,x,[od[0],od[0]==="kredi"&&pro?od[1]*2:od[1]],onKr);x.sezon.al=[...x.sezon.al,s];x.t.sezonSvMax=Math.max(x.t.sezonSvMax||0,szSezonSv(x.sezon.xp));szOyBasarimKontrol(uid,x);szOyYaz(uid,x);szOySes("ding")};
 return szOyKap("🎫 Sezon Kartı",onKapat,h(e.Fragment,null,
  h("div",{className:"p-4 rounded-3xl bg-gradient-to-br from-violet-600/40 to-slate-900 border border-violet-400/30 mb-4"},
   h("p",{className:"text-[10px] font-black uppercase text-violet-300"},SZ_AY_AD[ayNo]+" Sezonu · "+kalan+" gün kaldı"),
   h("div",{className:"flex items-end justify-between mt-1"},h("p",{className:"font-black text-3xl"},"Seviye "+sv),h("p",{className:"text-xs font-bold text-white/60"},sv>=SZ_SEZON_MAX?"Maksimum!":(o.sezon.xp%SZ_SEZON_XP)+"/"+SZ_SEZON_XP+" XP")),
   h("div",{className:"mt-2"},szOyBar(sv>=SZ_SEZON_MAX?1:(o.sezon.xp%SZ_SEZON_XP)/SZ_SEZON_XP,"bg-violet-400")),
   h("p",{className:"text-[11px] text-white/60 mt-2"},"Kazandığın her puan sezon XP'si olur. Günlük görevler ve takvim kapıları ekstra XP verir. Sezon her ayın başında yenilenir."),
   pro&&h("p",{className:"text-[11px] font-black text-amber-300 mt-1"},"⭐ Pro üyesin: kredi ödülleri 2 katı!")),
  h("div",{className:"grid gap-2"},SZ_SEZON_ODUL.map((od,i)=>{const s=i+1,acik=sv>=s,alindi=o.sezon.al.includes(s),buyuk=od[0]!=="kredi"&&od[0]!=="mama";
   return h("div",{key:s,"data-sezon":s,className:`flex items-center gap-3 p-3 rounded-2xl border ${alindi?"bg-white/5 border-white/10 opacity-60":acik?"bg-violet-600/25 border-violet-400/50":buyuk?"bg-amber-500/10 border-amber-400/30":"bg-white/5 border-white/10"}`},
    h("div",{className:`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center font-black ${acik?"bg-violet-500":"bg-white/10 text-white/50"}`},s),
    h("div",{className:"flex-1"},h("p",{className:"text-sm font-black"},(od[0]==="kredi"?"💳 ":od[0]==="mama"?"":od[0]==="cerceve"?"🖼️ ":od[0]==="unvan"?"🏷️ ":"🎁 ")+(od[0]==="kredi"&&pro?od[1]*2+" Kredi (Pro x2)":od[2])),
     buyuk&&h("p",{className:"text-[10px] text-amber-300 font-black"},"Özel ödül")),
    alindi?h("span",{className:"text-xs font-black text-emerald-300"},"✓ Alındı"):acik?h("button",{"data-sezon-al":s,onClick:()=>al(s),className:"px-3 py-2 rounded-xl bg-amber-400 text-black text-xs font-black"},"Al"):h("span",{className:"text-lg"},"🔒"))}))))}

/* ---------- Evcil hayvan ---------- */
function SzEvcilSayfa({u,onKapat}){const h=e.createElement,uid=u&&u.id,o=szOyKullan(uid),[ad,setAd]=z(""),[tur,setTur]=z("kedi"),[anim,setAnim]=z(""),[mesaj,setMesaj]=z("");
 const oyna=a=>{setAnim(a);setTimeout(()=>setAnim(""),700)};
 if(!o.pet)return szOyKap("🐾 Evcil Hayvan",onKapat,h("div",null,
  h("p",{className:"text-center text-6xl my-4 sz-pet-yumurta"},"🥚"),h("p",{className:"text-center font-black text-xl"},"Bir yumurta sahiplen!"),
  h("p",{className:"text-center text-sm text-white/60 mt-1 mb-4"},"Soru çözdükçe yumurtan çatlar ve evcil hayvanın büyür. Her 5 doğru cevap 1 mama kazandırır."),
  h("div",{className:"grid grid-cols-3 gap-2"},SZ_PET.map(p=>h("button",{key:p[0],"data-pet":p[0],onClick:()=>setTur(p[0]),className:`p-3 rounded-2xl border text-center ${tur===p[0]?"bg-emerald-600/30 border-emerald-400":"bg-white/5 border-white/10"}`},h("div",{className:"text-3xl"},p[2][3]),h("p",{className:"text-xs font-black mt-1"},p[1])))),
  h("input",{value:ad,onChange:x=>setAd(x.target.value.slice(0,14)),placeholder:"Adını yaz (ör. Pamuk)",className:"w-full mt-4 p-3 rounded-2xl bg-white/10 border border-white/15 text-sm outline-none"}),
  h("button",{"data-pet-al":"1",onClick:()=>{const x=szOyOku(uid);x.pet={tur,ad:ad.trim()||(SZ_PET.find(p=>p[0]===tur)||[])[1],xp:0,mama:2+(x.t.bekMama||0),tok:80,mutlu:80,son:szOyGun(),sev:0,aks:"yok"};x.t.bekMama=0;szOyYaz(uid,x);szOySes("reveal")},
   className:"w-full mt-3 py-3.5 rounded-2xl bg-emerald-500 text-black font-black"},"🥚 Sahiplen")));
 const p=szPetGuncel(o.pet),tanim=SZ_PET.find(x=>x[0]===p.tur)||SZ_PET[0],ev=szPetEvre(p.xp||0),sonraki=SZ_PET_EVRE[ev+1];
 const kaydet=fn=>{const x=szOyOku(uid);x.pet=fn(szPetGuncel(x.pet));szOyBasarimKontrol(uid,x);szOyYaz(uid,x)};
 const besle=()=>{if((p.mama||0)<1){setMesaj("Maman kalmadı! 5 doğru cevap = 1 mama.");return}if(p.tok>=100){setMesaj(p.ad+" tok, sonra besle.");return}
  kaydet(q=>({...q,mama:q.mama-1,tok:Math.min(100,q.tok+30),xp:(q.xp||0)+10}));szOlay(uid,"besle");oyna("sz-pet-ham");szOySes("correct");setMesaj("Ham ham! +10 XP")};
 const sev=()=>{if((p.sev||0)>=3){setMesaj(p.ad+" bugün yeterince sevildi, yarın yine gel!");return}kaydet(q=>({...q,mutlu:Math.min(100,q.mutlu+15),sev:(q.sev||0)+1,son:szOyGun()}));oyna("sz-pet-sev");szOySes("ding");setMesaj("💕 Çok mutlu oldu!")};
 const ruh=p.tok<25?"😫 Çok acıktım!":p.mutlu<25?"😢 Biraz ilgi ister misin?":p.tok>70&&p.mutlu>70?"😄 Harika hissediyorum!":"🙂 İyiyim, birlikte soru çözelim!";
 const aksAcik=a=>a[2]===0||(typeof a[2]==="number"?ev>=a[2]:(o.acik.aks||[]).includes(a[0]));
 const aks=SZ_PET_AKS.find(a=>a[0]===p.aks);
 return szOyKap("🐾 "+p.ad,onKapat,h(e.Fragment,null,
  h("div",{className:"relative rounded-3xl bg-gradient-to-b from-emerald-700/30 to-slate-900 border border-emerald-400/30 p-6 text-center overflow-hidden"},
   h("p",{className:"text-[10px] font-black uppercase text-emerald-300"},tanim[1]+" · "+SZ_PET_EVRE_AD[ev]),
   h("div",{className:"relative inline-block my-3"},h("div",{className:"sz-pet "+anim+(p.tok<25||p.mutlu<25?" sz-pet-uzgun":""),style:{fontSize:ev===0?"5rem":"6.5rem",lineHeight:1}},tanim[2][ev]),
    aks&&aks[1]&&h("span",{className:"absolute -top-3 left-1/2 -translate-x-1/2 text-4xl"},aks[1])),
   h("p",{className:"font-bold text-sm"},ruh),
   h("div",{className:"grid grid-cols-2 gap-3 mt-4 text-left"},
    h("div",null,h("p",{className:"text-[10px] font-black text-white/60 mb-1"},"🍖 Tokluk "+p.tok+"%"),szOyBar(p.tok/100,p.tok<25?"bg-rose-500":"bg-amber-400")),
    h("div",null,h("p",{className:"text-[10px] font-black text-white/60 mb-1"},"💖 Mutluluk "+p.mutlu+"%"),szOyBar(p.mutlu/100,p.mutlu<25?"bg-rose-500":"bg-pink-400"))),
   h("div",{className:"mt-3 text-left"},h("p",{className:"text-[10px] font-black text-white/60 mb-1"},sonraki?"✨ Büyüme "+(p.xp||0)+"/"+sonraki+" XP → "+SZ_PET_EVRE_AD[ev+1]:"✨ Son evreye ulaştı! "+(p.xp||0)+" XP"),szOyBar(sonraki?(p.xp||0)/sonraki:1,"bg-emerald-400"))),
  h("div",{className:"grid grid-cols-2 gap-2 mt-3"},
   h("button",{"data-pet-besle":"1",onClick:besle,className:"py-3.5 rounded-2xl bg-amber-500 text-black font-black"},"🍖 Besle ("+(p.mama||0)+" mama)"),
   h("button",{"data-pet-sev":"1",onClick:sev,className:"py-3.5 rounded-2xl bg-pink-500 text-black font-black"},"💕 Sev ("+(3-(p.sev||0))+")")),
  mesaj&&h("p",{className:"text-center text-sm font-bold text-amber-200 mt-3"},mesaj),
  h("p",{className:"font-black mt-5 mb-2"},"🎀 Aksesuarlar"),
  h("div",{className:"grid grid-cols-6 gap-2"},SZ_PET_AKS.map(a=>{const ac=aksAcik(a);return h("button",{key:a[0],disabled:!ac,onClick:()=>kaydet(q=>({...q,aks:a[0]})),title:ac?"":typeof a[2]==="number"?SZ_PET_EVRE_AD[a[2]]+" evresinde açılır":"Sezon kartı 20. seviye",
   className:`h-12 rounded-xl border text-2xl ${p.aks===a[0]?"bg-emerald-600/40 border-emerald-400":"bg-white/5 border-white/10"} ${ac?"":"opacity-30"}`},a[1]||"✖")})),
  h("p",{className:"text-[11px] text-white/50 mt-4"},"İpucu: Her doğru cevap evcil hayvanına 1 XP, her besleme 10 XP verir. Çalışmadığın günler acıkır ve üzülür, onu ihmal etme!")))}

/* ---------- Etkinlik takvimi ---------- */
function SzTakvimSayfa({u,onKapat,onKr}){const h=e.createElement,uid=u&&u.id,o=szOyKullan(uid),et=szEtkinlikBul(),[acilan,setAcilan]=z(null);
 if(!et){const s=szSiradakiEtkinlik();return szOyKap("📅 Etkinlik Takvimi",onKapat,h("div",{className:"text-center p-6"},h("div",{className:"text-6xl"},s?s.emoji:"📅"),
  h("p",{className:"font-black text-xl mt-3"},"Şu an etkinlik yok"),s&&h("p",{className:"text-white/70 mt-2"},"Sıradaki: ",h("b",null,s.ad)," · "+s.kalan+" gün sonra başlıyor")))}
 const ac=o.takvim[et.anahtar]||[];
 const kapiAc=g=>{if(g!==et.gun||ac.includes(g))return;const x=szOyOku(uid),od=szKapiOdul(et,g);szOdulUygula(uid,x,od,onKr);if(g===et.top){x.sezon.xp+=150;if(et.id==="kis")x.acik.cerceve=[...new Set([...(x.acik.cerceve||[]),"kar"])]}
  x.takvim[et.anahtar]=[...(x.takvim[et.anahtar]||[]),g];x.t.takvim=(x.t.takvim||0)+1;szOyBasarimKontrol(uid,x);szOyYaz(uid,x);szOySes("reveal");setAcilan({g,od,bilgi:et.bilgi[(g-1)%et.bilgi.length]})};
 return szOyKap(et.emoji+" "+et.ad,onKapat,h(e.Fragment,null,
  h("div",{className:`p-4 rounded-3xl bg-gradient-to-br ${et.renk} to-slate-900 border border-white/10 mb-4`},h("p",{className:"font-black"},"Bugün "+et.gun+". gün · "+ac.length+" kapı açtın"),
   h("p",{className:"text-xs text-white/70 mt-1"},"Her gün bir kapı açılır. Kaçırılan günler geri gelmez! Son gün büyük ödül var.")),
  acilan&&h("div",{className:"sz-kapi-odul mb-4 p-4 rounded-3xl bg-gradient-to-br from-amber-500/30 to-slate-900 border border-amber-400/50 text-center"},
   h("div",{className:"text-5xl"},"🎁"),h("p",{className:"font-black text-lg mt-1"},acilan.od[2]),h("p",{className:"text-sm text-white/80 mt-2"},"💡 "+acilan.bilgi)),
  h("div",{className:"grid grid-cols-5 gap-2"},[...Array(et.top)].map((_,i)=>{const g=i+1,acildi=ac.includes(g),bugun=g===et.gun,gecti=g<et.gun;
   return h("button",{key:g,"data-kapi":g,onClick:()=>kapiAc(g),disabled:!bugun||acildi,className:`aspect-square rounded-2xl font-black text-sm border flex flex-col items-center justify-center ${acildi?"bg-emerald-600/30 border-emerald-400/50":bugun?"sz-kapi-bugun bg-gradient-to-br from-amber-400 to-orange-500 text-black border-amber-200":gecti?"bg-white/5 border-white/5 text-white/30":"bg-white/10 border-white/10"}`},
    h("span",{className:"text-lg"},acildi?"✅":bugun?"🎁":gecti?"✖":g===et.top?"🏆":"🔒"),h("span",{className:"text-[10px]"},g))}))))}

/* ---------- Profil: unvan ve çerçeve ---------- */
function SzUnvanEtiket({u,ben}){const h=e.createElement,o=ben&&u?szOyKullan(u.id):null,ad=ben?szUnvanAd(o.unvan||"caylak"):u&&u.unvan;if(!ad)return null;
 return h("div",{className:"sz-unvan inline-block mt-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/30 to-fuchsia-500/30 border border-amber-300/40 text-[11px] font-black text-amber-200"},"🏷️ "+ad)}
const szProfilCerceve=(u,ben)=>{if(!u)return"";if(ben){const o=szOyOku(u.id);return szCerceveSinif(o.cerceve||"yok")}return szCerceveSinif(u.cerceve||"yok")};
function SzProfilOyun({u,onKapat}){const h=e.createElement,uid=u&&u.id,o=szOyKullan(uid),[ac,setAc]=z(!1);
 const sec=(k,v)=>{const x=szOyOku(uid);x[k]=v;szOyYaz(uid,x);szOySes("click")};
 const son=SZ_BASARIM.filter(b=>o.bas[b[0]]).sort((a,b)=>o.bas[b[0]]<o.bas[a[0]]?-1:1).slice(0,8);
 return h("div",{className:"sz-profil-oyun bg-white/5 rounded-2xl p-3"},
  h("div",{className:"flex items-center justify-between mb-2"},h("p",{className:"font-bold"},"🏆 Başarımlar "+Object.keys(o.bas).length+"/"+SZ_BASARIM.length),h("button",{onClick:()=>setAc(!ac),className:"text-[11px] font-black px-3 py-1.5 rounded-lg bg-white/10"},ac?"Kapat":"🏷️ Unvan & çerçeve")),
  son.length?h("div",{className:"flex flex-wrap gap-1.5"},son.map(b=>h("span",{key:b[0],title:b[2],className:"text-2xl"},b[1]))):h("p",{className:"text-xs text-white/50"},"Henüz başarımın yok. Soru çözmeye başla!"),
  ac&&h("div",{className:"mt-3"},
   h("p",{className:"text-[11px] font-black text-white/60 mb-1.5"},"Unvanın"),
   h("div",{className:"flex flex-wrap gap-1.5"},SZ_UNVAN.map(un=>{const a=szUnvanAcik(o,un);return h("button",{key:un[0],"data-unvan":un[0],disabled:!a,onClick:()=>sec("unvan",un[0]),
    className:`px-2.5 py-1.5 rounded-lg text-[11px] font-black border ${(o.unvan||"caylak")===un[0]?"bg-amber-500 text-black border-amber-300":a?"bg-white/10 border-white/15":"bg-white/5 border-white/5 text-white/30"}`},(a?"":"🔒 ")+un[1])})),
   h("p",{className:"text-[11px] font-black text-white/60 mt-3 mb-1.5"},"Profil çerçeven"),
   h("div",{className:"grid grid-cols-4 gap-2"},SZ_CERCEVE.map(c=>{const a=szCerceveAcik(o,c,uid);return h("button",{key:c[0],"data-cerceve":c[0],disabled:!a,onClick:()=>sec("cerceve",c[0]),
    className:`p-2 rounded-xl text-[10px] font-black border ${(o.cerceve||"yok")===c[0]?"border-amber-300 bg-amber-500/20":"border-white/10 bg-white/5"} ${a?"":"opacity-35"}`},
    h("div",{className:"h-8 rounded-lg mb-1 bg-slate-800 "+c[2]}),(a?"":"🔒 ")+c[1])})),
   h("p",{className:"text-[10px] text-white/40 mt-2"},"Kilitli olanları başarımlar ve sezon kartı açar.")))}

/* ---------- Ana sayfa paneli ---------- */
function SzOyunPaneli({u,onKr}){const h=e.createElement,uid=u&&u.id,o=szOyKullan(uid),[ekran,setEkran]=z(null);
 te(()=>{uid&&szOlay(uid,"giris")},[uid]);
 if(!uid||u.isSpecial)return null;
 const gor=szGorevUret(u),G=o.g,biten=gor.filter(x=>(G[x[0]]||0)>=x[1]).length,hepsi=biten===gor.length,alindi=!!o.gorev[szOyGun()];
 const sandik=()=>{if(!hepsi||alindi)return;const x=szOyOku(uid);x.gorev[szOyGun()]=1;onKr&&onKr(u.isPro?20:15);x.sezon.xp+=100;szOdulUygula(uid,x,["mama",2]);
  Object.keys(x.gorev).forEach(k=>{if(szOyGunFark(k,szOyGun())>40)delete x.gorev[k]});x.t.gorevGun=(x.t.gorevGun||0)+1;szOyBasarimKontrol(uid,x);szOyYaz(uid,x);szOySes("reveal")};
 const sv=szSezonSv(o.sezon.xp),et=szEtkinlikBul(),kapiHazir=et&&!(o.takvim[et.anahtar]||[]).includes(et.gun),p=o.pet&&szPetGuncel(o.pet),tanim=p&&SZ_PET.find(x=>x[0]===p.tur);
 const alinabilir=[...Array(sv)].map((_,i)=>i+1).filter(s=>!o.sezon.al.includes(s)).length;
 const kutu=(k,em,t,alt,renk,rozet)=>h("button",{key:k,"data-oy":k,onClick:()=>{setEkran(k);szOySes("click")},className:`relative p-3 rounded-2xl border text-left ${renk}`},
  rozet&&h("span",{className:"absolute -top-1.5 -right-1.5 min-w-[1.25rem] h-5 px-1 rounded-full bg-rose-500 text-[10px] font-black flex items-center justify-center"},rozet),
  h("div",{className:"text-2xl"},em),h("p",{className:"text-xs font-black mt-0.5"},t),h("p",{className:"text-[10px] text-white/60 leading-tight"},alt));
 return h("div",{className:"sz-oyun-panel mb-6 p-5 rounded-[2rem] border border-violet-400/40 bg-gradient-to-br from-violet-700/25 via-slate-900 to-amber-700/15"},
  ekran==="bas"&&h(SzBasarimSayfa,{u,onKapat:()=>setEkran(null)}),ekran==="sezon"&&h(SzSezonSayfa,{u,onKr,onKapat:()=>setEkran(null)}),
  ekran==="pet"&&h(SzEvcilSayfa,{u,onKapat:()=>setEkran(null)}),ekran==="takvim"&&h(SzTakvimSayfa,{u,onKr,onKapat:()=>setEkran(null)}),
  h("div",{className:"flex items-center gap-3 mb-3"},h("span",{className:"text-3xl"},"🎯"),h("div",{className:"flex-1"},h("p",{className:"font-black text-lg leading-tight"},"Günlük Görevler"),
   h("p",{className:"text-[10px] font-black uppercase text-violet-300"},alindi?"Bugünün sandığı alındı ✓":biten+"/"+gor.length+" tamamlandı · yarın yenilenir"))),
  h("div",{className:"grid gap-2"},gor.map(x=>{const cur=Math.min(x[1],G[x[0]]||0),tam=cur>=x[1];return h("div",{key:x[0]+x[2],className:`sz-gorev flex items-center gap-3 p-2.5 rounded-xl border ${tam?"bg-emerald-600/20 border-emerald-400/40":"bg-black/20 border-white/10"}`},
   h("span",{className:"text-xl"},tam?"✅":x[3]),h("div",{className:"flex-1"},h("p",{className:"text-xs font-bold "+(tam?"line-through text-white/60":"")},x[2]),h("div",{className:"mt-1"},szOyBar(cur/x[1],tam?"bg-emerald-400":"bg-violet-400"))),
   h("span",{className:"text-[10px] font-black text-white/60"},cur+"/"+x[1]))})),
  h("button",{"data-sandik":"1",onClick:sandik,disabled:!hepsi||alindi,className:`w-full mt-3 py-3 rounded-2xl font-black text-sm ${alindi?"bg-white/5 text-white/40":hepsi?"sz-sandik-hazir bg-gradient-to-r from-amber-400 to-orange-500 text-black":"bg-white/5 text-white/50"}`},
   alindi?"🎁 Sandık açıldı · yarın yeni görevler":hepsi?"🎁 Sandığı aç! ("+(u.isPro?20:15)+" Kredi + 100 XP + 2 mama)":"🔒 Hepsini bitir, sandığı aç"),
  h("div",{className:"grid grid-cols-4 gap-2 mt-3"},
   kutu("pet",p?tanim[2][szPetEvre(p.xp||0)]:"🥚",p?p.ad:"Evcil",p?(p.tok<25?"Acıktı!":p.mutlu<25?"Üzgün":"🍖 "+(p.mama||0)+" mama"):"Sahiplen","bg-emerald-600/20 border-emerald-400/30",p&&(p.tok<25||p.mutlu<25)?"!":null),
   kutu("sezon","🎫","Sezon","Seviye "+sv,"bg-violet-600/25 border-violet-400/30",alinabilir||null),
   kutu("bas","🏆","Başarım",Object.keys(o.bas).length+"/"+SZ_BASARIM.length,"bg-amber-600/20 border-amber-400/30"),
   kutu("takvim",et?et.emoji:"📅","Takvim",et?et.gun+". gün":"Yakında","bg-sky-600/20 border-sky-400/30",kapiHazir?"🎁":null)))}
