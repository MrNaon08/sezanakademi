"use strict";
/* Sezan Akademi · magaza/redeem-kod.js
   🎟️ Redeem Code: Eşyalar → Redeem Code sekmesi.
   Öğrenci 12 haneli kodu (ör. 194J-1839-12AB) girer; doğrulama sunucuda (rpc sz_kod_kullan) yapılır,
   kodlar tarayıcıya hiç gelmez. Yöneticiler aynı sekmeden kod oluşturur, kullanımları görür, kapatır/siler.
   Ödül: {pts, kr, inv:{box,freeze,shield,time,boost,boost30,boost60}, kiyafet:[id], pro:true} */
const SZ_KOD_HARF="ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
const SZ_KOD_SAYI=[["pts","⭐","Yıldız"],["kr","💳","Kredi"],["box","🎁","Hediye Kutusu"],["freeze","❄️","Seri Dondurma"],["shield","🛡️","Can Kalkanı"],["time","⏱️","Ekstra Süre"],["boost","⚡","2x Puan (10 dk)"],["boost30","⚡","2x Puan (30 dk)"],["boost60","⚡","2x Puan (1 saat)"]];
const SZ_KOD_INV=["box","freeze","shield","time","boost","boost30","boost60"];
const SZ_KOD_HATA={gecersiz:"Bu kod geçersiz. Harfleri ve rakamları kontrol et.",kullanildi:"Bu kodu daha önce kullandın.",bitti:"Bu kodun kullanım hakkı dolmuş.",suresi:"Bu kodun süresi dolmuş.",pasif:"Bu kod artık kullanılamıyor.",giris:"Kod kullanmak için giriş yapmalısın.",cok:"Çok fazla yanlış deneme yaptın. Biraz sonra tekrar dene."};
const szKodUret=()=>{const a=new Uint32Array(12);(window.crypto||crypto).getRandomValues(a);let s="";for(let i=0;i<12;i++){s+=SZ_KOD_HARF[a[i]%SZ_KOD_HARF.length];(i===3||i===7)&&(s+="-")}return s};
const szKodBicim=v=>{const t=String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,12);return t.replace(/(.{4})(?=.)/g,"$1-")};
const szKodKiyafetler=()=>{const L=[];try{SZ_KK.forEach(k=>{k[8]!=="pro"&&L.push([k[0],k[4]+" · "+(SZ_NAD[k[5]]||["","?"])[1]])})}catch{}try{SZ_ZS.forEach(z=>L.push(["k_"+z[0],z[1]+" · Zinde Okulları"]))}catch{}return L};
const szKodKiyAd=id=>{try{const k=SZ_KM[id];if(k)return k[4]}catch{}try{const z=SZ_ZS.find(z=>"k_"+z[0]===id);if(z)return z[1]}catch{}return id};
const szKodOzet=o=>{o=o||{};const L=[];SZ_KOD_SAYI.forEach(([k,em,ad])=>{const v=k==="pts"||k==="kr"?o[k]:(o.inv||{})[k];v>0&&L.push(em+" "+v+" "+ad)});(o.kiyafet||[]).forEach(id=>L.push("👕 "+szKodKiyAd(id)));o.pro&&L.push("👑 Pro üyelik");return L};
const szKodKopyala=t=>{try{navigator.clipboard.writeText(t)}catch{const x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy")}catch{}x.remove()}};

function SzRedeemKod({u,onKod}){const h=e.createElement,[kod,setKod]=z(""),[bekle,setBekle]=z(!1),[hata,setHata]=z(""),[odul,setOdul]=z(null),[yon,setYon]=z(!!(u&&u.isSpecial));
 te(()=>{if(yon||!A||!u)return;A.rpc("sz_yonetici").then(({data})=>data===!0&&setYon(!0)).catch(()=>{})},[u&&u.id]);
 const kullan=async()=>{const k=szKodBicim(kod);if(k.length!==14)return setHata("Kod 12 haneli olmalı (ör. 194J-1839-12AB).");if(!A)return setHata("Sunucuya bağlanılamadı.");setBekle(!0);setHata("");
  try{const{data,error}=await A.rpc("sz_kod_kullan",{p_kod:k});if(error){setHata(/sz_kod_kullan|function|schema cache/i.test(error.message||"")?"Redeem Code sistemi henüz kurulmadı (yönetici SQL'i çalıştırmalı).":"Bir sorun oldu: "+error.message);return}
   if(!data||data.hata){setHata(SZ_KOD_HATA[data&&data.hata]||"Bu kod geçersiz.");try{He.wrong&&He.wrong()}catch{}return}
   onKod&&onKod(data);setOdul(data);setKod("");try{He.reveal?He.reveal("legendary"):He.correct()}catch{}}
  catch(x){setHata("Bağlantı hatası, tekrar dene.")}finally{setBekle(!1)}};
 return h("div",{className:"mb-5"},
  h("div",{className:"rounded-3xl p-5 border border-amber-400/40 bg-gradient-to-br from-amber-500/20 via-slate-900 to-pink-600/20 mb-4"},
   h("p",{className:"text-lg font-black"},"🎟️ Redeem Code"),h("p",{className:"text-[11px] text-white/60 mb-3"},"Elindeki 12 haneli kodu yaz, ödülünü hemen al."),
   h("input",{"data-kod-gir":"1",value:kod,onChange:ev=>{setKod(szKodBicim(ev.target.value));setHata("")},onKeyDown:ev=>ev.key==="Enter"&&kullan(),placeholder:"XXXX-XXXX-XXXX",maxLength:14,autoCapitalize:"characters",autoComplete:"off",spellCheck:!1,
    className:"w-full p-4 rounded-2xl bg-black/40 border border-white/15 text-center text-2xl font-black tracking-[0.2em] uppercase outline-none focus:border-amber-400",style:{fontFamily:"ui-monospace,Menlo,monospace"}}),
   hata?h("p",{"data-kod-hata":"1",className:"text-xs text-rose-300 font-bold mt-2 text-center"},hata):null,
   h("button",{"data-kod":"kullan",disabled:bekle||kod.length!==14,onClick:kullan,className:"w-full mt-3 py-3 rounded-2xl font-black "+(kod.length===14?"bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900":"bg-white/10 text-white/40")},bekle?"Kontrol ediliyor...":"Kodu Kullan")),
  odul?h("div",{className:"fixed inset-0 z-[140] bg-black/80 flex items-center justify-center p-5",onClick:()=>setOdul(null)},h("div",{"data-kod-odul":"1",className:"w-full max-w-sm p-6 rounded-3xl bg-slate-900 border border-amber-400/50 text-center",onClick:ev=>ev.stopPropagation()},
   h("p",{className:"text-6xl mb-2"},"🎉"),h("p",{className:"text-2xl font-black text-amber-300"},"Kod kabul edildi!"),odul.aciklama?h("p",{className:"text-sm text-white/70 mt-1"},odul.aciklama):null,
   h("div",{className:"mt-4 grid gap-2"},szKodOzet(odul).map((t,i)=>h("div",{key:i,className:"p-3 rounded-xl bg-white/5 border border-white/10 font-black text-sm"},t))),
   h("p",{className:"text-[11px] text-white/50 mt-3"},"Ödüllerin Eşyalarım'a eklendi."),h("button",{onClick:()=>setOdul(null),className:"w-full mt-4 py-3 rounded-2xl bg-amber-500 text-slate-900 font-black"},"Harika!"))):null,
  yon?h(SzKodYonetim,{u}):null)}

function SzKodYonetim({u}){const h=e.createElement,bos={pts:"",kr:"",box:"",freeze:"",shield:"",time:"",boost:"",boost30:"",boost60:""},
 [f,setF]=z(bos),[kiy,setKiy]=z([]),[kSec,setKSec]=z(""),[pro,setPro]=z(!1),[not,setNot]=z(""),[limit,setLimit]=z("1"),[son,setSon]=z(""),[adet,setAdet]=z("1"),[bekle,setBekle]=z(!1),[yeni,setYeni]=z([]),[liste,setListe]=z(null),[msj,setMsj]=z(""),[kopya,setKopya]=z("");
 const KL=oe(null);KL.current||(KL.current=szKodKiyafetler());
 const yukle=async()=>{if(!A)return;const{data,error}=await A.from("sz_kodlar").select("kod,odul,aciklama,limit_adet,kullanim,son_tarih,aktif,olusturma").order("olusturma",{ascending:!1}).limit(150);
  if(error){setListe([]);setMsj(szTabloYok&&szTabloYok(error)?"⚠️ Kod tablosu yok: Supabase'de Redeem Code SQL'ini çalıştır.":"Liste alınamadı: "+error.message);return}setListe(data||[])};
 te(()=>{yukle()},[]);
 const odulYap=()=>{const o={},inv={};SZ_KOD_SAYI.forEach(([k])=>{const v=Math.max(0,Math.min(1e6,parseInt(f[k])||0));if(!v)return;k==="pts"||k==="kr"?o[k]=v:inv[k]=v});Object.keys(inv).length&&(o.inv=inv);kiy.length&&(o.kiyafet=kiy);pro&&(o.pro=!0);return o};
 const olustur=async()=>{const o=odulYap();if(!szKodOzet(o).length)return setMsj("En az bir ödül seç.");const n=Math.max(1,Math.min(50,parseInt(adet)||1)),lim=Math.max(0,parseInt(limit)||0);
  setBekle(!0);setMsj("");const cik=[];
  try{for(let i=0;i<n;i++){let ok=!1;for(let d=0;d<5&&!ok;d++){const k=szKodUret();const{error}=await A.from("sz_kodlar").insert({kod:k,odul:o,aciklama:not.trim()||null,limit_adet:lim,son_tarih:son?new Date(son+"T23:59:59").toISOString():null});
    if(!error){cik.push(k);ok=!0}else if(!/duplicate|23505/.test(error.message+error.code)){setMsj(szTabloYok&&szTabloYok(error)?"⚠️ Kod tablosu yok: Supabase'de Redeem Code SQL'ini çalıştır.":"Kod kaydedilemedi: "+error.message);i=n;break}}}
   if(cik.length){setYeni(cik);setMsj("✅ "+cik.length+" kod oluşturuldu.");setF(bos);setKiy([]);setPro(!1);yukle()}}finally{setBekle(!1)}};
 const degis=async(k,aktif)=>{await A.from("sz_kodlar").update({aktif}).eq("kod",k);yukle()};
 const sil=async k=>{if(!confirm(k+" kodu silinsin mi?"))return;await A.from("sz_kodlar").delete().eq("kod",k);yukle()};
 const kop=t=>{szKodKopyala(t);setKopya(t);setTimeout(()=>setKopya(""),1500)};
 const inp="w-full p-2.5 rounded-xl bg-black/30 border border-white/10 text-sm outline-none focus:border-amber-400";
 return h("div",{"data-kod-yonetim":"1",className:"rounded-3xl p-4 border border-violet-400/40 bg-slate-900/70"},
  h("p",{className:"font-black text-base mb-1"},"🛠️ Kod Oluştur (yönetici)"),h("p",{className:"text-[11px] text-white/50 mb-3"},"Kodun ne kazandıracağını seç. Boş bıraktığın ödüller verilmez."),
  h("div",{className:"grid grid-cols-2 gap-2 mb-3"},SZ_KOD_SAYI.map(([k,em,ad])=>h("label",{key:k,className:"block"},h("span",{className:"text-[11px] font-bold text-white/70"},em+" "+ad),
   h("input",{"data-kod-alan":k,type:"number",min:0,inputMode:"numeric",value:f[k],onChange:ev=>setF(x=>({...x,[k]:ev.target.value})),placeholder:"0",className:inp})))),
  h("p",{className:"text-[11px] font-bold text-white/70"},"👕 Kıyafet"),
  h("div",{className:"flex gap-2 mb-2"},h("select",{"data-kod-kiyafet":"1",value:kSec,onChange:ev=>setKSec(ev.target.value),className:inp+" flex-1"},h("option",{value:""},"Kıyafet seç..."),KL.current.map(([id,ad])=>h("option",{key:id,value:id},ad))),
   h("button",{onClick:()=>{kSec&&!kiy.includes(kSec)&&setKiy(x=>[...x,kSec]);setKSec("")},className:"px-3 rounded-xl bg-white/10 text-xs font-black"},"Ekle")),
  kiy.length?h("div",{className:"flex flex-wrap gap-1.5 mb-3"},kiy.map(id=>h("button",{key:id,onClick:()=>setKiy(x=>x.filter(y=>y!==id)),className:"px-2 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-[11px] font-bold"},szKodKiyAd(id)+" ✕"))):null,
  h("button",{"data-kod-pro":pro?"1":"0",onClick:()=>setPro(x=>!x),className:"w-full flex items-center justify-between p-3 rounded-xl border mb-3 "+(pro?"bg-amber-500/20 border-amber-400":"bg-white/5 border-white/10")},
   h("span",{className:"text-sm font-black"},"👑 Pro üyelik ver"),h("span",{className:"text-xs font-black "+(pro?"text-amber-300":"text-white/40")},pro?"AÇIK":"KAPALI")),
  h("label",{className:"block mb-2"},h("span",{className:"text-[11px] font-bold text-white/70"},"📝 Kullanıcıya görünecek not (isteğe bağlı)"),h("input",{value:not,onChange:ev=>setNot(ev.target.value.slice(0,80)),placeholder:"ör. Yılbaşı hediyesi!",className:inp})),
  h("div",{className:"grid grid-cols-3 gap-2 mb-3"},
   h("label",{className:"block"},h("span",{className:"text-[11px] font-bold text-white/70"},"👥 Kaç kişi"),h("input",{"data-kod-limit":"1",type:"number",min:0,value:limit,onChange:ev=>setLimit(ev.target.value),className:inp})),
   h("label",{className:"block"},h("span",{className:"text-[11px] font-bold text-white/70"},"🔢 Kaç kod"),h("input",{"data-kod-adet":"1",type:"number",min:1,max:50,value:adet,onChange:ev=>setAdet(ev.target.value),className:inp})),
   h("label",{className:"block"},h("span",{className:"text-[11px] font-bold text-white/70"},"📅 Son gün"),h("input",{type:"date",value:son,onChange:ev=>setSon(ev.target.value),className:inp+" px-1"}))),
  h("p",{className:"text-[10px] text-white/40 mb-3"},"Kaç kişi: 0 yazarsan sınırsız kişi kullanabilir. Bir kişi aynı kodu yalnız bir kez kullanabilir."),
  h("div",{className:"p-3 rounded-xl bg-black/30 border border-white/10 mb-3 text-[11px]"},h("p",{className:"font-black text-white/70 mb-1"},"Bu kod verecek:"),szKodOzet(odulYap()).length?szKodOzet(odulYap()).join(" · "):h("span",{className:"text-white/40"},"henüz ödül seçilmedi")),
  h("button",{"data-kod":"olustur",disabled:bekle,onClick:olustur,className:"w-full py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 font-black"},bekle?"Oluşturuluyor...":"🎟️ Kod Oluştur"),
  msj?h("p",{"data-kod-msj":"1",className:"text-xs font-bold mt-2 text-center "+(/^✅/.test(msj)?"text-emerald-300":"text-amber-300")},msj):null,
  yeni.length?h("div",{className:"mt-3 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/40"},yeni.map(k=>h("div",{key:k,className:"flex items-center gap-2 mb-1.5"},h("span",{"data-kod-yeni":k,className:"flex-1 font-black tracking-widest text-emerald-200",style:{fontFamily:"ui-monospace,Menlo,monospace"}},k),h("button",{onClick:()=>kop(k),className:"px-2 py-1 rounded-lg bg-white/10 text-[11px] font-black"},kopya===k?"✓ Kopyalandı":"📋 Kopyala"))),
   yeni.length>1?h("button",{onClick:()=>kop(yeni.join("\n")),className:"w-full mt-1 py-2 rounded-xl bg-white/10 text-xs font-black"},"📋 Hepsini kopyala"):null):null,
  h("p",{className:"font-black text-sm mt-5 mb-2"},"📜 Oluşturulan kodlar"+(liste?" ("+liste.length+")":"")),
  liste==null?h("p",{className:"text-xs text-white/40"},"Yükleniyor..."):!liste.length?h("p",{className:"text-xs text-white/40"},"Henüz kod yok."):
  h("div",{className:"grid gap-2 max-h-[60vh] overflow-y-auto"},liste.map(r=>{const doldu=r.limit_adet>0&&r.kullanim>=r.limit_adet,gecti=r.son_tarih&&new Date(r.son_tarih)<new Date();
   return h("div",{key:r.kod,"data-kod-satir":r.kod,className:"p-3 rounded-xl border "+(r.aktif&&!doldu&&!gecti?"bg-white/5 border-white/10":"bg-black/30 border-white/5 opacity-60")},
    h("div",{className:"flex items-center gap-2"},h("span",{className:"flex-1 font-black tracking-widest text-sm",style:{fontFamily:"ui-monospace,Menlo,monospace"}},r.kod),h("button",{onClick:()=>kop(r.kod),className:"text-[11px] font-black px-2 py-1 rounded-lg bg-white/10"},kopya===r.kod?"✓":"📋")),
    h("p",{className:"text-[11px] text-white/70 mt-1"},szKodOzet(r.odul).join(" · ")),r.aciklama?h("p",{className:"text-[10px] text-white/50"},"📝 "+r.aciklama):null,
    h("div",{className:"flex items-center gap-2 mt-2 text-[10px]"},h("span",{className:"font-black "+(doldu?"text-rose-300":"text-emerald-300")},"👥 "+r.kullanim+"/"+(r.limit_adet||"∞")),
     r.son_tarih?h("span",{className:gecti?"text-rose-300":"text-white/50"},"📅 "+new Date(r.son_tarih).toLocaleDateString("tr-TR")):null,h("span",{className:"flex-1"}),
     h("button",{onClick:()=>degis(r.kod,!r.aktif),className:"px-2 py-1 rounded-lg font-black "+(r.aktif?"bg-amber-500/20 text-amber-200":"bg-emerald-500/20 text-emerald-200")},r.aktif?"⏸ Kapat":"▶ Aç"),
     h("button",{onClick:()=>sil(r.kod),className:"px-2 py-1 rounded-lg bg-rose-500/20 text-rose-200 font-black"},"🗑")))})))}
