"use strict";
/* Sezan Akademi · basari/yil-ozeti.js
   🎬 Yıl Sonu Özeti: "Bu yıl 1.240 soru çözdün, en sevdiğin ders Fen, en uzun serin 45 gün" diyen,
   hikâye biçiminde, her kartı paylaşılabilir resim olan özet. Haziran-Ağustos'ta ana sayfada çıkar,
   yıl içinde de "şimdiye kadar" olarak Başarı Belgelerim'den açılır. */
const SZ_AYLAR=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"],SZ_GUNLER=["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
const szEgYilSimdi=()=>szEgYil(szG());
function szYilVeri(u,yk){const uid=u&&u.id,o=szIstOku(uid),[y1]=yk.split("-").map(Number),bas=y1+"-09-01",bit=(y1+1)+"-08-31",ok=g=>g>=bas&&g<=bit;
 const gun={},dr={};Object.entries(o.ar||{}).forEach(([g,v])=>{ok(g)&&(gun[g]=[v[0]||0,v[1]||0])});
 Object.entries(o.g||{}).forEach(([g,v])=>{if(!ok(g))return;gun[g]=[v.d||0,v.y||0];Object.entries(v.dr||{}).forEach(([d,x])=>{const t=dr[d]||(dr[d]=[0,0]);t[0]+=x.d||0;t[1]+=x.y||0})});
 Object.entries((o.ard||{})[yk]||{}).forEach(([d,x])=>{const t=dr[d]||(dr[d]=[0,0]);t[0]+=x[0];t[1]+=x[1]});
 const gunler=Object.keys(gun).filter(g=>gun[g][0]+gun[g][1]>0).sort();let d=0,yy=0;gunler.forEach(g=>{d+=gun[g][0];yy+=gun[g][1]});
 let seri=0,cur=0,onc=null;gunler.forEach(g=>{cur=onc&&szGEk(onc,1)===g?cur+1:1;seri=Math.max(seri,cur);onc=g});
 const ay={},hg={};gunler.forEach(g=>{const t=gun[g][0]+gun[g][1];ay[+g.slice(5,7)-1]=(ay[+g.slice(5,7)-1]||0)+t;const w=new Date(g+"T12:00:00").getDay();hg[w]=(hg[w]||0)+t});
 const enAy=Object.entries(ay).sort((a,b)=>b[1]-a[1])[0],enGun=Object.entries(hg).sort((a,b)=>b[1]-a[1])[0];
 const dersL=Object.entries(dr).filter(([k])=>k!=="Genel").map(([k,v])=>({k,n:v[0]+v[1],p:v[0]+v[1]?v[0]/(v[0]+v[1]):0}));
 const sevilen=dersL.slice().sort((a,b)=>b.n-a.n)[0],basarili=dersL.filter(x=>x.n>=20).sort((a,b)=>b.p-a.p)[0];
 const konuL=Object.values(o.k||{}).filter(k=>k.son?ok(k.son):!0).map(k=>({k:k.konu,d:k.ders,n:(k.d||0)+(k.y||0)})).sort((a,b)=>b.n-a.n);
 let belge=0;try{const v=szBelgeVeri(u);belge=SZ_BELGE.filter(b=>b[4](v)).length}catch{}
 let anlat=0;try{anlat=Object.values(szAnlatOku(uid)).filter(x=>x&&x.izlendi).length}catch{}
 return{yk,soru:d+yy,dogru:d,aktif:gunler.length,seri,enAy:enAy?SZ_AYLAR[+enAy[0]]:null,enAyN:enAy?enAy[1]:0,enGun:enGun?SZ_GUNLER[+enGun[0]]:null,sevilen,basarili,konu:konuL[0]||null,belge,anlat,puan:u&&u.points||0,ilk:gunler[0]||null}}
const szSay=n=>Number(n||0).toLocaleString("tr-TR");
// Kart tanımları: [arka plan renkleri, emoji, küçük başlık, büyük yazı, açıklama]
function szYilKartlar(v,ad){const yuzde=v.soru?Math.round(v.dogru*100/v.soru):0,K=[];
 K.push([["#4338ca","#a21caf"],"🎬",v.yk+" Eğitim Yılı",ad,"Bu yıl Sezan Akademi'de neler yaptın? Hadi bakalım!"]);
 K.push([["#0f766e","#0369a1"],"📚","Bu yıl tam",szSay(v.soru)+" soru","çözdün! Bunların "+szSay(v.dogru)+" tanesi doğru: %"+yuzde+" başarı."]);
 K.push([["#c2410c","#be123c"],"🔥","En uzun serin",v.seri+" gün","üst üste çalıştın. Toplam "+v.aktif+" gün ders başındaydın."]);
 if(v.sevilen)K.push([["#7c3aed","#db2777"],"💜","En çok çalıştığın ders",v.sevilen.k,szSay(v.sevilen.n)+" soru"+(v.basarili&&v.basarili.k!==v.sevilen.k?" · En başarılı olduğun ders: "+v.basarili.k+" (%"+Math.round(v.basarili.p*100)+")":v.basarili?" · Başarın %"+Math.round(v.basarili.p*100):"")]);
 if(v.enAy)K.push([["#047857","#65a30d"],"📅","En çalışkan ayın",v.enAy,szSay(v.enAyN)+" soru çözdün."+(v.enGun?" En sevdiğin çalışma günü: "+v.enGun+".":"")]);
 if(v.konu)K.push([["#1d4ed8","#0891b2"],"🎯","En çok çalıştığın konu",v.konu.k,v.konu.d+" · "+szSay(v.konu.n)+" soru"]);
 K.push([["#b45309","#ca8a04"],"🏅","Kazandıkların",szSay(v.puan)+" puan",v.belge+" başarı belgesi"+(v.anlat?" · "+v.anlat+" konu anlatımı izledin":"")+"."]);
 K.push([["#312e81","#0f172a"],"🚀","Harikaydın!","Görüşmek üzere","Yeni yılda daha da büyük hedefler seni bekliyor. Seninle gurur duyuyoruz! 💙"]);
 return K}
async function szYilCiz(k,i,top,ad){const W=1080,H=1920,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),F="'Segoe UI',Roboto,Arial,sans-serif";
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,k[0][0]);g.addColorStop(1,k[0][1]);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.globalAlpha=.12;x.fillStyle="#fff";[[180,260,220],[900,520,160],[820,1600,280],[140,1500,140]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});x.globalAlpha=1;
 for(let j=0;j<top;j++){x.fillStyle=j<=i?"rgba(255,255,255,.95)":"rgba(255,255,255,.3)";const w=(W-120-(top-1)*12)/top;x.fillRect(60+j*(w+12),70,w,10)}
 const logo=await szBelgeLogoYukle();if(logo){x.save();x.beginPath();x.arc(120,170,44,0,7);x.clip();x.drawImage(logo,76,126,88,88);x.restore()}
 x.fillStyle="#fff";x.font="700 34px "+F;x.textAlign="left";x.fillText("Sezan Akademi",186,182);
 x.textAlign="center";x.font="230px "+F;x.fillText(k[1],W/2,720);
 x.font="700 48px "+F;x.fillStyle="rgba(255,255,255,.85)";x.fillText(k[2],W/2,880);
 let fs=150;x.font="900 "+fs+"px "+F;while(x.measureText(k[3]).width>W-120&&fs>60){fs-=6;x.font="900 "+fs+"px "+F}x.fillStyle="#fff";x.fillText(k[3],W/2,1060);
 x.font="500 46px "+F;x.fillStyle="rgba(255,255,255,.92)";const kel=String(k[4]).split(" ");let sat="",yy=1200;const satirlar=[];kel.forEach(w=>{const t=sat?sat+" "+w:w;x.measureText(t).width>W-180?(satirlar.push(sat),sat=w):sat=t});sat&&satirlar.push(sat);
 satirlar.slice(0,6).forEach(s=>{x.fillText(s,W/2,yy);yy+=66});
 x.font="600 32px "+F;x.fillStyle="rgba(255,255,255,.7)";x.fillText(ad+" · sezanakademi.onrender.com",W/2,H-90);
 return c}
function SzYilOzeti({u,yk,onKapat}){const h=e.createElement,ad=(u&&u.name)||"Öğrenci",v=szYilVeri(u,yk||szEgYilSimdi()),K=szYilKartlar(v,ad),[resim,setResim]=z([]),[i,setI]=z(0),[dur,setDur]=z(!1);
 te(()=>{let ok=!0;(async()=>{const R=[];for(let j=0;j<K.length;j++){const c=await szYilCiz(K[j],j,K.length,ad);R.push(c)}ok&&setResim(R)})();return()=>{ok=!1}},[]);
 te(()=>{if(dur||!resim.length||i>=K.length-1)return;const t=setTimeout(()=>setI(x=>x+1),5500);return()=>clearTimeout(t)},[i,dur,resim.length]);
 const dosya="sezan-akademi-yil-ozeti-"+(i+1)+".png",blob=()=>new Promise(r=>resim[i].toBlob(r,"image/png"));
 const paylas=async()=>{try{const b=await blob(),f=new File([b],dosya,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:"Yıl özetim",text:"Sezan Akademi'de bu yılım 🎬"});else indir()}catch{}};
 const indir=()=>{const a=document.createElement("a");a.href=resim[i].toDataURL("image/png");a.download=dosya;document.body.appendChild(a);a.click();a.remove()};
 if(!v.soru)return h("div",{className:"fixed inset-0 z-[140] bg-black/85 flex items-center justify-center p-6",onClick:onKapat},h("div",{className:"max-w-sm text-center p-6 rounded-3xl bg-slate-900 border border-white/10"},h("div",{className:"text-6xl mb-2"},"🎬"),h("p",{className:"font-black text-lg"},"Özetin henüz boş"),h("p",{className:"text-sm text-white/60 mt-1"},"Soru çözdükçe yıl özetin dolacak. Haziran'da seni harika bir özet bekliyor!"),h("button",{onClick:onKapat,className:"mt-4 w-full py-3 rounded-2xl bg-white/10 font-black"},"Tamam")));
 return h("div",{className:"sz-yil fixed inset-0 z-[140] bg-black flex flex-col items-center justify-center"},
  h("div",{className:"relative w-full max-w-sm flex-1 max-h-[86vh] flex items-center justify-center"},
   resim[i]?h("img",{src:resim[i].toDataURL("image/png"),alt:K[i][2]+": "+K[i][3],className:"max-h-full max-w-full rounded-3xl shadow-2xl",onPointerDown:()=>setDur(!0),onPointerUp:()=>setDur(!1)}):h("p",{className:"text-white/60"},"Özetin hazırlanıyor… 🎬"),
   h("button",{"aria-label":"Önceki",onClick:()=>setI(x=>Math.max(0,x-1)),className:"absolute left-0 top-0 bottom-0 w-1/3"}),
   h("button",{"aria-label":"Sonraki","data-yil":"ileri",onClick:()=>setI(x=>Math.min(K.length-1,x+1)),className:"absolute right-0 top-0 bottom-0 w-1/3"}),
   h("button",{onClick:onKapat,"aria-label":"Kapat",className:"absolute top-3 right-3 w-10 h-10 rounded-full bg-black/40 font-black"},"✕")),
  h("div",{className:"w-full max-w-sm grid grid-cols-2 gap-2 p-3"},h("button",{onClick:paylas,disabled:!resim.length,"data-yil":"paylas",className:"py-3 rounded-2xl bg-white text-slate-900 font-black text-sm"},"📤 Paylaş"),h("button",{onClick:indir,disabled:!resim.length,className:"py-3 rounded-2xl bg-white/15 font-black text-sm"},"⬇️ İndir")))}
// Ana sayfa kartı: Haziran-Ağustos arası
function SzYilOzetiKart({u}){const h=e.createElement,[ac,setAc]=z(!1),ay=new Date().getMonth();
 if(!u||!u.id||u.isSpecial||ay<5||ay>7)return null;const yk=szEgYilSimdi();
 return h("div",{className:"mb-4"},h("button",{"data-yil":"ac",onClick:()=>setAc(!0),className:"w-full p-5 rounded-3xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 flex items-center gap-3 text-left shadow-xl"},h("span",{className:"text-4xl"},"🎬"),
  h("div",{className:"flex-1"},h("p",{className:"font-black text-lg leading-tight"},yk+" yıl özetin hazır!"),h("p",{className:"text-[11px] text-white/80"},"Bu yıl neler başardığına bak ve arkadaşlarınla paylaş")),h("span",{className:"text-2xl"},"▶")),
  ac?h(SzYilOzeti,{u,yk,onKapat:()=>setAc(!1)}):null)}
