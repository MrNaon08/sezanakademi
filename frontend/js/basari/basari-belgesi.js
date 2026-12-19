"use strict";
/* Sezan Akademi · basari/basari-belgesi.js
   🏅 Başarı Belgesi: öğrenci bir hedefe ulaşınca adının yazılı olduğu, indirilip yazdırılabilen sertifika. */
const SZ_BELGE=[
 ["soru10","🌱","İlk Adım","İlk 10 sorusunu çözdü",v=>v.soru>=10],
 ["soru100","📘","Yüz Soru","100 soru çözdü",v=>v.soru>=100],
 ["soru500","📚","Beş Yüz Soru","500 soru çözdü",v=>v.soru>=500],
 ["soru1000","🏆","Bin Soru Ustası","1.000 soru çözdü",v=>v.soru>=1000],
 ["soru2500","👑","Soru Şampiyonu","2.500 soru çözdü",v=>v.soru>=2500],
 ["isabet","🎯","Keskin Nişancı","En az 100 soruda %80 başarıya ulaştı",v=>v.soru>=100&&v.dogru/v.soru>=.8],
 ["seri3","🔥","Kıvılcım","3 gün üst üste çalıştı",v=>v.seri>=3],
 ["seri7","🔥","Bir Hafta Serisi","7 gün üst üste çalıştı",v=>v.seri>=7],
 ["seri30","☄️","Ateş Topu","30 gün üst üste çalıştı",v=>v.seri>=30],
 ["seri100","🌋","Yanardağ","100 gün üst üste çalıştı",v=>v.seri>=100],
 ["puan1000","⭐","Bin Puan","1.000 puan topladı",v=>v.puan>=1000],
 ["puan5000","🌟","Yıldız Öğrenci","5.000 puan topladı",v=>v.puan>=5000],
 ["puan20000","💫","Süper Yıldız","20.000 puan topladı",v=>v.puan>=2e4],
 ["konu5","🎞️","Konu Kâşifi","5 konu anlatımını bitirdi",v=>v.konu>=5],
 ["konu25","🧭","Konu Gezgini","25 konu anlatımını bitirdi",v=>v.konu>=25],
 ["hedef7","✅","Hedef Avcısı","Günlük hedefine 7 kez ulaştı",v=>v.hedef>=7],
 ["meydan5","🏅","Meydan Okuyucu","5 meydan okumayı tamamladı",v=>v.meydan>=5]];
function szBelgeVeri(u){const uid=u&&u.id,o=typeof szIstOku=="function"?szIstOku(uid):{g:{},k:{},hk:{},mo:{}};let gd=0,gy=0,kd=0,ky=0;
 Object.values(o.g||{}).forEach(x=>{gd+=x.d||0;gy+=x.y||0});Object.values(o.k||{}).forEach(x=>{kd+=x.d||0;ky+=x.y||0});
 const [d,y]=kd+ky>gd+gy?[kd,ky]:[gd,gy];let seri=0;try{const s=JSON.parse(localStorage.getItem("sezan_streak_"+uid)||"null");seri=Math.max(s&&s.best||0,s&&s.count||0)}catch{}
 let konu=0;try{konu=Object.values(szAnlatOku(uid)).filter(x=>x&&x.izlendi).length}catch{}
 return{soru:d+y,dogru:d,seri:Math.max(seri,u&&u.streakBest||0),puan:u&&u.points||0,konu,hedef:Object.keys(o.hk||{}).length,meydan:Object.values(o.mo||{}).filter(x=>x&&x.ok).length}}
// İlk kazanma tarihini sakla (belgede o tarih yazar)
const szBelgeTarihK=uid=>"sz_belge_"+uid,szBelgeTarih=(uid,kaz)=>{let o={};try{o=JSON.parse(localStorage.getItem(szBelgeTarihK(uid))||"{}")}catch{}let d=!1;kaz.forEach(k=>{o[k]||(o[k]=new Date().toISOString().slice(0,10),d=!0)});if(d)try{localStorage.setItem(szBelgeTarihK(uid),JSON.stringify(o))}catch{}return o};
const szBelgeNo=(uid,k)=>{let h=7;const t=String(uid)+k;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return"SA-"+h.toString(36).toUpperCase().padStart(7,"0").slice(0,7)};
let szBelgeLogo=null;const szBelgeLogoYukle=()=>szBelgeLogo||(szBelgeLogo=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src="/icon-512.png"}));
async function szBelgeCiz(ad,b,tarih,no){const W=1600,H=1130,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),F="'Segoe UI',Roboto,Arial,sans-serif";
 const bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#fffaf0");bg.addColorStop(1,"#fdf1d6");x.fillStyle=bg;x.fillRect(0,0,W,H);
 const altin=x.createLinearGradient(0,0,W,0);altin.addColorStop(0,"#b7791f");altin.addColorStop(.5,"#f6d365");altin.addColorStop(1,"#b7791f");
 x.strokeStyle=altin;x.lineWidth=26;x.strokeRect(30,30,W-60,H-60);x.strokeStyle="#c8a24a";x.lineWidth=3;x.strokeRect(68,68,W-136,H-136);
 [[100,100],[W-100,100],[100,H-100],[W-100,H-100]].forEach(([a,b2])=>{x.fillStyle="#c8a24a";x.beginPath();x.arc(a,b2,12,0,7);x.fill()});
 const logo=await szBelgeLogoYukle();if(logo){x.save();x.beginPath();x.arc(W/2,190,70,0,7);x.clip();x.drawImage(logo,W/2-70,120,140,140);x.restore()}
 x.textAlign="center";x.fillStyle="#7a5a12";x.font="700 30px "+F;x.fillText("SEZAN AKADEMİ",W/2,305);
 x.fillStyle="#1e293b";x.font="900 92px Georgia,'Times New Roman',serif";x.fillText("BAŞARI BELGESİ",W/2,410);
 x.fillStyle="#64748b";x.font="400 32px "+F;x.fillText("Bu belge",W/2,485);
 let fs=86;x.font="700 "+fs+"px Georgia,serif";while(x.measureText(ad).width>W-300&&fs>40){fs-=4;x.font="700 "+fs+"px Georgia,serif"}x.fillStyle="#0f172a";x.fillText(ad,W/2,580);
 x.strokeStyle="#c8a24a";x.lineWidth=2;x.beginPath();x.moveTo(W/2-380,610);x.lineTo(W/2+380,610);x.stroke();
 x.fillStyle="#475569";x.font="400 34px "+F;x.fillText("adlı öğrencimize, Sezan Akademi'de",W/2,670);
 x.font="64px "+F;x.fillText(b[1],W/2,760);x.fillStyle="#9a6b00";x.font="800 52px "+F;x.fillText("“"+b[2]+"”",W/2,835);
 x.fillStyle="#334155";x.font="400 34px "+F;x.fillText(b[3]+" için verilmiştir. Tebrikler! 🎉",W/2,895);
 const gun=new Date(tarih+"T12:00:00").toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"});
 x.font="400 26px "+F;x.fillStyle="#64748b";x.textAlign="left";x.fillText("Tarih: "+gun,150,1010);x.textAlign="right";x.fillText("Belge no: "+no,W-150,1010);
 x.textAlign="center";x.fillStyle="#7a5a12";x.font="italic 700 34px Georgia,serif";x.fillText("Sezan Akademi",W/2,1000);x.strokeStyle="#c8a24a";x.beginPath();x.moveTo(W/2-150,1015);x.lineTo(W/2+150,1015);x.stroke();
 x.font="400 20px "+F;x.fillStyle="#94a3b8";x.fillText("sezanakademi.onrender.com",W/2,1045);
 return c}
function SzBelgeGoster({u,b,tarih,onKapat}){const h=e.createElement,[url,setUrl]=z(""),[blob,setBlob]=z(null),ad=(u&&u.name)||"Öğrenci",no=szBelgeNo(u&&u.id,b[0]),dosya="sezan-akademi-basari-belgesi-"+b[0]+".png";
 te(()=>{let ok=!0;szBelgeCiz(ad,b,tarih,no).then(c=>{if(!ok)return;setUrl(c.toDataURL("image/png"));c.toBlob&&c.toBlob(x=>ok&&setBlob(x),"image/png")});return()=>{ok=!1}},[b[0]]);
 const paylasVar=blob&&typeof File!="undefined"&&navigator.canShare&&navigator.canShare({files:[new File([blob],dosya,{type:"image/png"})]});
 const paylas=async()=>{try{await navigator.share({files:[new File([blob],dosya,{type:"image/png"})],title:"Başarı Belgem",text:"Sezan Akademi'de "+b[2]+" belgesini kazandım! 🏅"})}catch{}};
 const yazdir=()=>{const w=window.open("","_blank");if(!w)return alert("Yazdırma penceresi açılamadı. İndirip yazdırabilirsin.");w.document.write('<!DOCTYPE html><html><head><title>Başarı Belgesi</title><style>@page{size:A4 landscape;margin:0}body{margin:0;display:flex;align-items:center;justify-content:center;height:100vh}img{max-width:100%;max-height:100vh}</style></head><body><img src="'+url+'" onload="setTimeout(function(){print()},300)"></body></html>');w.document.close()};
 return h("div",{className:"fixed inset-0 z-[140] bg-black/80 flex items-center justify-center p-4",onClick:onKapat},h("div",{className:"w-full max-w-2xl",onClick:x=>x.stopPropagation()},
  url?h("img",{src:url,alt:"Başarı belgesi: "+b[2],className:"w-full rounded-2xl shadow-2xl"}):h("p",{className:"text-center text-white/60 py-20"},"Belge hazırlanıyor…"),
  h("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3"},h("a",{href:url||"#",download:dosya,"data-belge":"indir",className:"py-3 rounded-xl bg-amber-500 text-slate-900 font-black text-sm text-center"},"⬇️ İndir"),
   paylasVar?h("button",{onClick:paylas,className:"py-3 rounded-xl bg-emerald-600 font-black text-sm"},"📤 Paylaş"):null,
   h("button",{onClick:yazdir,disabled:!url,className:"py-3 rounded-xl bg-white/10 font-black text-sm"},"🖨️ Yazdır"),
   h("button",{onClick:onKapat,className:"py-3 rounded-xl bg-white/10 font-black text-sm"},"✕ Kapat"))))}
function SzBasariBelgeleri({u}){const h=e.createElement,uid=u&&u.id,[ac,setAc]=z(!1),[sec,setSec]=z(null),[yil,setYil]=z(!1);
 if(typeof szIstKullan=="function")szIstKullan(uid);
 if(!uid||u.isSpecial)return null;const v=szBelgeVeri(u),kaz=SZ_BELGE.filter(b=>b[4](v)).map(b=>b[0]),tar=szBelgeTarih(uid,kaz);
 return h("div",{className:"sz-belge mb-4"},
  h("button",{"data-belge":"ac",onClick:()=>setAc(!ac),className:"w-full p-4 rounded-3xl bg-gradient-to-r from-amber-600/25 to-yellow-500/10 border border-amber-400/40 flex items-center gap-3 text-left"},
   h("span",{className:"text-4xl"},"🏅"),h("div",{className:"flex-1"},h("p",{className:"font-black"},"Başarı Belgelerim"),h("p",{className:"text-[11px] text-white/60"},kaz.length+" / "+SZ_BELGE.length+" belge kazandın • indir, yazdır, paylaş")),h("span",{className:"text-white/50 font-black"},ac?"▲":"▼")),
  ac?h("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2"},SZ_BELGE.map(b=>{const var_=kaz.includes(b[0]);return h("button",{key:b[0],"data-belge-k":b[0],disabled:!var_,onClick:()=>setSec(b),className:"p-3 rounded-2xl border text-left "+(var_?"bg-amber-500/15 border-amber-400/50":"bg-white/5 border-white/10 opacity-50")},
   h("div",{className:"text-2xl"},var_?b[1]:"🔒"),h("p",{className:"text-xs font-black mt-1"},b[2]),h("p",{className:"text-[10px] text-white/60"},b[3]),var_?h("p",{className:"text-[10px] font-black text-amber-300 mt-1"},"📜 Belgeyi gör"):null)})):null,
  ac?h("button",{"data-yil":"simdi",onClick:()=>setYil(!0),className:"w-full mt-2 p-3 rounded-2xl bg-gradient-to-r from-indigo-600/40 to-fuchsia-600/30 border border-fuchsia-400/40 text-sm font-black"},"🎬 Bu yılki özetim (şimdiye kadar)"):null,
  yil?h(SzYilOzeti,{u,onKapat:()=>setYil(!1)}):null,
  sec?h(SzBelgeGoster,{u,b:sec,tarih:tar[sec[0]]||new Date().toISOString().slice(0,10),onKapat:()=>setSec(null)}):null)}
