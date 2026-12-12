"use strict";
/* Sezan Akademi · lig/haftalik-lig.js */
/* ================= 6: Haftalık lig ================= */
const SZ_LIG=[{ad:"Bronz Lig",em:"🥉",renk:"from-amber-700 to-orange-900"},{ad:"Gümüş Lig",em:"🥈",renk:"from-slate-400 to-slate-600"},{ad:"Altın Lig",em:"🥇",renk:"from-yellow-400 to-amber-600"},{ad:"Elmas Lig",em:"💎",renk:"from-cyan-400 to-blue-700"},{ad:"Şampiyonlar Ligi",em:"👑",renk:"from-fuchsia-500 to-purple-800"}];
const szLigK=uid=>"sz_lig_"+uid,szLigOku=uid=>{try{return JSON.parse(localStorage.getItem(szLigK(uid))||"null")||{}}catch{return{}}},szLigYaz=(uid,o)=>{try{localStorage.setItem(szLigK(uid),JSON.stringify(o))}catch{}};
const szLigDevir=(o,hk)=>{if(o.h&&o.h!==hk){o.onceki={h:o.h,xp:o.xp||0,sira:o.sira||null,top:o.top||null}}if(o.h!==hk){o.h=hk;o.xp=0;o.sira=null;o.top=null}return o};
let szLigT=null;
function szLigGonder(uid){const o=szLigOku(uid);if(!A||!uid||!o.h)return Promise.resolve();return A.from("profiles").update({lig_hafta:o.h,lig_xp:o.xp||0,lig_seviye:o.sv||0}).eq("id",uid).then(({error})=>{const y=szLigOku(uid);y.yok=!!error;szLigYaz(uid,y)},()=>{})}
function szLigEkle(uid,i){if(!uid||!(i>0))return;const o=szLigDevir(szLigOku(uid),szPzt());o.xp=(o.xp||0)+i;szLigYaz(uid,o);clearTimeout(szLigT);szLigT=setTimeout(()=>szLigGonder(uid),2500)}
// geçen haftanın sonucunu uygula (bir kez)
function szLigSonuc(o){const on=o.onceki;if(!on||o.isl===on.h)return null;o.isl=on.h;const sv=o.sv||0,gecen=szGEk(szPzt(),-7);let r="kal";
 if(on.h!==gecen)r=sv>0?"dus":"kal";
 else if(on.top&&on.sira){const n=Math.max(1,Math.ceil(on.top*.2));if(on.sira<=n&&on.xp>=100&&sv<SZ_LIG.length-1)r="cik";else if(on.top>=5&&on.sira>on.top-n&&sv>0)r="dus"}
 else if(on.xp>=600&&sv<SZ_LIG.length-1)r="cik";
 if(!on.xp&&sv>0)r="dus";
 o.sv=r==="cik"?sv+1:r==="dus"?sv-1:sv;return{r,on,eski:sv,yeni:o.sv,odul:r==="cik"?10*(sv+2):on.sira&&on.sira<=3&&on.xp>0?5:0}}
function SzLig({u,onKr}){const h=e.createElement,uid=u&&u.id,hk=szPzt(),[L,setL]=z(null),[yok,setYok]=z(!1),[son,setSon]=z(null),[,yen]=z(0),[st,setSt]=z(Date.now());
 te(()=>{if(!uid)return;let o=szLigOku(uid);if(o.sv==null)o.sv=typeof u.lig_seviye=="number"?u.lig_seviye:0;o=szLigDevir(o,hk);const s=szLigSonuc(o);szLigYaz(uid,o);
  if(s){setSon(s);s.odul&&onKr&&onKr(s.odul)}szLigGonder(uid).then(yukle);const t=setInterval(()=>setSt(Date.now()),30000);return()=>clearInterval(t)},[uid]);
 async function yukle(){const o=szLigOku(uid);if(!A){setL([]);return}const{data,error}=await A.from("profiles").select("id,name,grade,lig_xp,lig_seviye,lig_hafta").eq("lig_hafta",hk).eq("lig_seviye",o.sv||0).order("lig_xp",{ascending:!1}).limit(50);
  if(error){setYok(!0);setL([]);return}let d=(data||[]).filter(x=>x.id!==uid);d.push({id:uid,name:u.name,lig_xp:o.xp||0});d.sort((a,b)=>(b.lig_xp||0)-(a.lig_xp||0));const i=d.findIndex(x=>x.id===uid);
  const y=szLigOku(uid);y.sira=i+1;y.top=d.length;szLigYaz(uid,y);setL(d);yen(x=>x+1)}
 if(!uid||u.isSpecial&&!u.grade)return null;
 const o=szLigOku(uid),sv=Math.min(SZ_LIG.length-1,o.sv||0),G=SZ_LIG[sv],bitis=new Date(szGEk(hk,7)+"T00:00:00").getTime(),ms=Math.max(0,bitis-st),gun=Math.floor(ms/864e5),saat=Math.floor(ms%864e5/36e5),dk=Math.floor(ms%36e5/6e4);
 const top=(L||[]).length,n=Math.max(1,Math.ceil(top*.2)),bolge=i=>top<3?"":i<n&&sv<SZ_LIG.length-1?"cik":top>=5&&i>=top-n&&sv>0?"dus":"";
 return h("div",{className:"sz-lig mb-8 rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900/80"},h("style",null,"@keyframes szLigPop{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.15);opacity:1}100%{transform:scale(1)}}@keyframes szLigDon{0%{transform:rotateY(0)}100%{transform:rotateY(360deg)}}"),
  son?h("div",{className:"fixed inset-0 z-[260] bg-black/80 grid place-items-center p-6",onClick:()=>setSon(null)},h("div",{className:"sz-lig-sonuc max-w-sm w-full p-6 rounded-[2rem] text-center bg-gradient-to-br "+SZ_LIG[son.yeni].renk+" text-white shadow-2xl",style:{animation:"szLigPop .6s"}},
    h("p",{className:"text-xs font-black uppercase tracking-widest text-white/80"},"Geçen haftanın sonucu"),h("div",{className:"text-8xl my-3",style:{animation:"szLigDon 1.2s"}},SZ_LIG[son.yeni].em),
    h("p",{className:"font-black text-2xl"},son.r==="cik"?SZ_LIG[son.yeni].ad+"'e yükseldin! 🎉":son.r==="dus"?SZ_LIG[son.yeni].ad+"'e düştün":SZ_LIG[son.yeni].ad+"'de kaldın"),
    h("p",{className:"text-sm mt-2 text-white/90"},(son.on.sira?son.on.sira+". oldun · ":"")+(son.on.xp||0)+" XP topladın"),son.odul?h("p",{className:"mt-3 inline-block px-4 py-2 rounded-full bg-white text-slate-900 font-black"},"🎁 +"+son.odul+" Kredi"):null,
    h("p",{className:"text-xs mt-4 text-white/80"},son.r==="dus"?"Bu hafta daha çok soru çöz, geri yüksel! 💪":"Bu hafta da devam, zirve seni bekliyor!"),h("button",{className:"mt-4 w-full p-3 rounded-2xl bg-black/30 font-black"},"Tamam"))):null,
  h("div",{className:"p-5 bg-gradient-to-br "+G.renk+" text-white"},h("div",{className:"flex items-center gap-4"},h("div",{className:"text-6xl",style:{animation:"szLigPop .6s"}},G.em),h("div",{className:"flex-1"},h("p",{className:"text-[10px] font-black uppercase tracking-widest text-white/80"},"Haftalık Lig"),h("p",{className:"sz-lig-ad font-black text-2xl leading-tight"},G.ad),h("p",{className:"text-xs font-bold text-white/90 mt-0.5"},"⏳ Bitişe "+gun+"g "+saat+"sa "+dk+"dk")),
    h("div",{className:"text-right"},h("p",{className:"sz-lig-xp text-3xl font-black"},o.xp||0),h("p",{className:"text-[10px] font-black uppercase text-white/80"},"Bu hafta XP"))),
   h("div",{className:"flex justify-between mt-4 px-1"},SZ_LIG.map((x,i)=>h("div",{key:i,className:"flex flex-col items-center "+(i===sv?"":"opacity-40 grayscale")},h("span",{className:i===sv?"text-3xl":"text-xl"},x.em),h("span",{className:"text-[9px] font-black"},x.ad.split(" ")[0])))),
   h("p",{className:"text-[11px] mt-3 bg-black/20 rounded-xl p-2 font-bold"},"⬆️ İlk %20 bir üst lige çıkar · ⬇️ Son %20 bir alt lige düşer · Her doğru cevap XP kazandırır. Yükselenlere Kredi ödülü!")),
  h("div",{className:"p-4 space-y-1.5"},L===null?h("p",{className:"text-center text-white/50 text-sm py-4"},"Lig yükleniyor…"):yok?h("p",{className:"text-center text-white/60 text-sm py-3"},"Lig sıralaması şu an yüklenemedi; XP'n kaydediliyor, birazdan tekrar bak."):
   L.map((x,i)=>{const b=bolge(i),ben=x.id===uid;return h("div",{key:x.id,className:"sz-lig-satir flex items-center gap-3 p-2.5 rounded-2xl border "+(ben?"bg-amber-400/25 border-amber-300":b==="cik"?"bg-emerald-500/10 border-emerald-500/30":b==="dus"?"bg-red-500/10 border-red-500/30":"bg-white/5 border-white/5")},
    h("span",{className:"w-7 text-center font-black"},i<3?["🥇","🥈","🥉"][i]:i+1),h("span",{className:"flex-1 font-bold truncate"},x.name||"Öğrenci",ben?" (sen)":""),b?h("span",{className:"text-xs"},b==="cik"?"⬆️":"⬇️"):null,h("span",{className:"font-black text-amber-300"},(x.lig_xp||0)+" XP"))})))}
function SzCanliKart({onAc}){const h=e.createElement;return h("button",{onClick:onAc,className:"sz-cy-kart w-full mb-4 p-4 rounded-3xl bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-sky-600 text-white text-left flex items-center gap-3 shadow-lg hover:scale-[1.01] transition"},
 h("span",{className:"text-4xl"},"🏆"),h("span",{className:"flex-1"},h("span",{className:"block font-black text-lg"},"Canlı Sınıf Oyunu"),h("span",{className:"block text-xs text-white/80"},"🏎️ Araba yarışı, 🐉 ejderha avı, 🪢 halat çekme ve dahası!")),h("span",{className:"font-black"},"➜"))}
function SzKonusKart({u,onPuan}){const h=e.createElement,[ac,setAc]=z(!1);if(!u||(parseInt(u.grade)||0)<2)return null;
 return h(e.Fragment,null,h("button",{onClick:()=>setAc(!0),className:"sz-konus-kart w-full mt-4 p-4 rounded-3xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white text-left flex items-center gap-3 shadow-lg hover:scale-[1.01] transition"},
  h("span",{className:"text-4xl"},"🗣️"),h("span",{className:"flex-1"},h("span",{className:"block font-black text-lg"},"Konuşarak İngilizce"),h("span",{className:"block text-xs text-white/80"},"Cümleyi dinle, mikrofona söyle, telaffuzunu gör!")),h("span",{className:"font-black"},"➜")),
  ac&&h(SzKonusIngilizce,{u,onPuan,onKapat:()=>setAc(!1)}))}
