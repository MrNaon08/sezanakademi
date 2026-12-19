"use strict";
/* Sezan Akademi · oyunlar/sudoku.js
   🔢 Sudoku: 4×4 (1-3. sınıf), 6×6 (4-5. sınıf), 9×9 kolay/orta/zor. Her bulmaca tek çözümlü üretilir.
   Rekorlar: sz_oyun_sudoku_<uid> (bulut yedeğine dahil). */
const SZ_SDK_TUR={k4:{n:4,br:2,bc:2,sil:10,ad:"4×4 Mini",p:5},k6:{n:6,br:2,bc:3,sil:20,ad:"6×6 Küçük",p:10},kolay:{n:9,br:3,bc:3,sil:40,ad:"9×9 Kolay",p:15},orta:{n:9,br:3,bc:3,sil:48,ad:"9×9 Orta",p:25},zor:{n:9,br:3,bc:3,sil:56,ad:"9×9 Zor",p:40}};
const szSdkKar=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function szSdkUygun(G,T,i,v){const{n,br,bc}=T,r=Math.floor(i/n),c=i%n;for(let k=0;k<n;k++){if(G[r*n+k]===v||G[k*n+c]===v)return!1}
 const r0=r-r%br,c0=c-c%bc;for(let a=0;a<br;a++)for(let b=0;b<bc;b++)if(G[(r0+a)*n+c0+b]===v)return!1;return!0}
function szSdkDoldur(G,T){const i=G.indexOf(0);if(i<0)return!0;for(const v of szSdkKar([...Array(T.n)].map((_,k)=>k+1))){if(szSdkUygun(G,T,i,v)){G[i]=v;if(szSdkDoldur(G,T))return!0;G[i]=0}}return!1}
function szSdkSay(G,T,sinir){let say=0;const coz=()=>{let i=-1,en=99,adaylar=null;
  for(let k=0;k<G.length;k++)if(!G[k]){const A=[];for(let v=1;v<=T.n;v++)szSdkUygun(G,T,k,v)&&A.push(v);if(A.length<en){en=A.length;i=k;adaylar=A;if(!en)break}}
  if(i<0){say++;return}for(const v of adaylar){G[i]=v;coz();G[i]=0;if(say>=sinir)return}};coz();return say}
function szSdkUret(tur){const T=SZ_SDK_TUR[tur],G=Array(T.n*T.n).fill(0);szSdkDoldur(G,T);const cozum=G.slice(),P=G.slice();let silinen=0;
 for(const i of szSdkKar([...Array(P.length).keys()])){if(silinen>=T.sil)break;const v=P[i];P[i]=0;const K=P.slice();if(szSdkSay(K,T,2)!==1)P[i]=v;else silinen++}
 return{tur,T,cozum,bas:P}}
const szSdkK=uid=>"sz_oyun_sudoku_"+(uid||"x"),szSdkOku=uid=>{try{return JSON.parse(localStorage.getItem(szSdkK(uid))||"{}")||{}}catch{return{}}},szSdkYaz=(uid,o)=>{try{localStorage.setItem(szSdkK(uid),JSON.stringify(o))}catch{}};
const szSdkSure=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
function SzSudoku({u,onPuan,onKapat}){const h=e.createElement,uid=u&&u.id,g=parseInt(u&&u.grade)||5,[kay,setKay]=z(()=>szSdkOku(uid)),[oyun,setOyun]=z(null),[G,setG]=z([]),[sec,setSec]=z(-1),[hata,setHata]=z(0),[ipucu,setIpucu]=z(3),[sn,setSn]=z(0),[bitti,setBitti]=z(null);
 te(()=>{if(!oyun||bitti)return;const t=setInterval(()=>setSn(x=>x+1),1000);return()=>clearInterval(t)},[oyun,bitti]);
 const basla=tur=>{const o=szSdkUret(tur);setOyun(o);setG(o.bas.slice());setSec(-1);setHata(0);setIpucu(3);setSn(0);setBitti(null)};
 const kontrol=Y=>{if(Y.some((v,i)=>v!==oyun.cozum[i]))return;const o=szSdkOku(uid),k=oyun.tur,rek=(o.r||{})[k],yeni=!rek||sn<rek;o.r={...(o.r||{}),[k]:yeni?sn:rek};o.n=(o.n||0)+1;szSdkYaz(uid,o);setKay(o);
  const p=Math.max(1,oyun.T.p-hata*2);onPuan&&onPuan(p);try{He.correct&&He.correct()}catch{}try{szOlay(uid,"sudoku")}catch{}setBitti({p,yeni})};
 const yaz=v=>{if(sec<0||bitti||oyun.bas[sec])return;const Y=G.slice();Y[sec]=v;setG(Y);if(v&&v!==oyun.cozum[sec]){setHata(x=>x+1);try{He.wrong&&He.wrong()}catch{}}else if(v){try{He.click&&He.click()}catch{}}kontrol(Y)};
 const ip=()=>{if(bitti||ipucu<=0)return;let i=sec>=0&&!oyun.bas[sec]&&G[sec]!==oyun.cozum[sec]?sec:G.findIndex((v,k)=>v!==oyun.cozum[k]);if(i<0)return;const Y=G.slice();Y[i]=oyun.cozum[i];setG(Y);setSec(i);setIpucu(x=>x-1);kontrol(Y)};
 const kap="fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-sudoku";
 const ust=(t,geri)=>h("div",{className:"flex items-center gap-3 mb-4"},h("button",{onClick:geri,className:"w-10 h-10 rounded-xl bg-white/10 font-black"},geri===onKapat?"✕":"←"),h("div",{className:"flex-1"},h("p",{className:"text-xl font-black"},t),h("p",{className:"text-[11px] text-white/50"},"🔢 Sudoku · her satır, sütun ve kutuda rakamlar bir kez")));
 if(!oyun){const oner=g<=3?"k4":g<=5?"k6":"kolay";
  return h("div",{className:kap},h("div",{className:"max-w-md mx-auto p-4"},ust("Sudoku",onKapat),
   h("div",{className:"p-4 rounded-3xl bg-indigo-600/20 border border-indigo-400/30 mb-4 text-sm text-white/80"},"Her satırda, her sütunda ve her kalın çizgili kutuda rakamlar ",h("b",null,"yalnızca bir kez")," bulunur. Boş kareye dokun, aşağıdan rakam seç."),
   h("div",{className:"space-y-2"},Object.entries(SZ_SDK_TUR).map(([k,T])=>h("button",{key:k,"data-sdk-tur":k,onClick:()=>basla(k),className:"w-full p-4 rounded-2xl border flex items-center gap-3 text-left "+(k===oner?"bg-indigo-600/30 border-indigo-400/60":"bg-white/5 border-white/10")},
    h("span",{className:"text-2xl font-black w-14 text-center"},T.n+"×"+T.n),h("div",{className:"flex-1"},h("p",{className:"font-black"},T.ad+(k===oner?" · sana uygun":"")),h("p",{className:"text-[11px] text-white/50"},"+"+T.p+" puan"+((kay.r||{})[k]!=null?" · rekor "+szSdkSure(kay.r[k]):""))),h("span",{className:"text-white/40"},"▶"))))))}
 const{n,br,bc}=oyun.T,hc=n===9?"min(10vw, 2.6rem)":n===6?"min(14vw, 3.4rem)":"min(20vw, 4.5rem)",sr=sec>=0?Math.floor(sec/n):-1,sc=sec>=0?sec%n:-1,sv=sec>=0?G[sec]:0;
 const kutuAyni=i=>sec>=0&&Math.floor(Math.floor(i/n)/br)===Math.floor(sr/br)&&Math.floor((i%n)/bc)===Math.floor(sc/bc);
 return h("div",{className:kap},h("div",{className:"max-w-md mx-auto p-4 pb-10"},ust(oyun.T.ad,()=>setOyun(null)),
  h("div",{className:"flex justify-between text-xs font-black text-white/70 mb-2"},h("span",null,"⏱️ "+szSdkSure(sn)),h("span",{className:hata?"text-rose-300":""},"❌ "+hata+" hata"),h("span",null,"💡 "+ipucu+" ipucu")),
  h("div",{"data-sdk-tahta":"1",className:"mx-auto w-fit rounded-xl overflow-hidden",style:{display:"grid",gridTemplateColumns:"repeat("+n+", "+hc+")",border:"3px solid rgba(255,255,255,.55)"}},G.map((v,i)=>{const r=Math.floor(i/n),c=i%n,sabit=!!oyun.bas[i],yanlis=v&&v!==oyun.cozum[i],secili=i===sec,iliskili=sec>=0&&(r===sr||c===sc||kutuAyni(i)),ayni=sv&&v===sv;
   return h("button",{key:i,"data-sdk-h":i,onClick:()=>setSec(i),style:{width:hc,height:hc,borderRight:c%bc===bc-1&&c<n-1?"3px solid rgba(255,255,255,.55)":"1px solid rgba(255,255,255,.12)",borderBottom:r%br===br-1&&r<n-1?"3px solid rgba(255,255,255,.55)":"1px solid rgba(255,255,255,.12)",fontSize:n===9?"1.15rem":"1.6rem",
     background:secili?"rgba(99,102,241,.55)":ayni?"rgba(99,102,241,.3)":iliskili?"rgba(255,255,255,.08)":"rgba(15,23,42,.9)"},className:"font-black "+(yanlis?"text-rose-400":sabit?"text-white":"text-sky-300")},v||"")})),
  bitti?h("div",{"data-sdk-bitti":"1",className:"mt-4 p-5 rounded-3xl bg-emerald-600/20 border border-emerald-400/40 text-center"},h("p",{className:"text-4xl"},"🎉"),h("p",{className:"text-xl font-black"},"Tebrikler, çözdün!"),h("p",{className:"text-sm text-white/70"},"Süre "+szSdkSure(sn)+(bitti.yeni?" · 🏆 Yeni rekor!":"")+" · +"+bitti.p+" puan"),
   h("div",{className:"grid grid-cols-2 gap-2 mt-3"},h("button",{onClick:()=>basla(oyun.tur),className:"py-3 rounded-xl bg-emerald-600 font-black text-sm"},"Yeni bulmaca"),h("button",{onClick:()=>setOyun(null),className:"py-3 rounded-xl bg-white/10 font-black text-sm"},"Seviye seç"))):
  h(e.Fragment,null,h("div",{className:"grid gap-2 mt-4",style:{gridTemplateColumns:"repeat("+Math.min(n,5)+", 1fr)"}},[...Array(n)].map((_,k)=>h("button",{key:k,"data-sdk-r":k+1,onClick:()=>yaz(k+1),className:"py-3.5 rounded-2xl bg-white/10 text-xl font-black"},k+1))),
   h("div",{className:"grid grid-cols-2 gap-2 mt-2"},h("button",{onClick:()=>yaz(0),className:"py-3 rounded-2xl bg-white/5 font-black text-sm"},"⌫ Sil"),h("button",{onClick:ip,disabled:ipucu<=0,"data-sdk":"ipucu",className:"py-3 rounded-2xl bg-amber-500 text-slate-900 font-black text-sm disabled:opacity-40"},"💡 İpucu ("+ipucu+")")))))}
