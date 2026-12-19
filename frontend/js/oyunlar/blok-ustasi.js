"use strict";
/* Sezan Akademi · oyunlar/blok-ustasi.js
   🧱 Blok Ustası: 8×8 tahtaya parçaları sürükle (ya da parçaya dokun, sonra kareye dokun).
   Dolan satır ve sütunlar patlar. Yer kalmayınca bir soruyu bilirsen tek seferlik "devam" hakkı.
   Rekor: sz_oyun_blok_<uid> (bulut yedeğine dahil). */
const SZ_BLK_N=8;
const SZ_BLK_SEKIL=[[[0,0]],[[0,0],[0,1]],[[0,0],[1,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2],[0,3]],[[0,0],[1,0],[2,0],[3,0]],
 [[0,0],[0,1],[0,2],[0,3],[0,4]],[[0,0],[1,0],[2,0],[3,0],[4,0]],[[0,0],[0,1],[1,0],[1,1]],[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]],
 [[0,0],[1,0],[1,1]],[[0,1],[1,0],[1,1]],[[0,0],[0,1],[1,0]],[[0,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[2,1]],[[0,1],[1,1],[2,1],[2,0]],[[0,0],[0,1],[0,2],[1,0]],[[0,0],[0,1],[0,2],[1,2]],
 [[0,0],[0,1],[0,2],[1,1]],[[0,1],[1,0],[1,1],[1,2]],[[0,0],[1,0],[1,1],[2,1]],[[0,1],[0,2],[1,0],[1,1]],[[0,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[2,0],[2,1],[2,2]]];
const SZ_BLK_RENK=["#f43f5e","#f59e0b","#10b981","#0ea5e9","#8b5cf6","#ec4899","#22c55e","#f97316"];
const szBlkYeni=()=>[0,1,2].map(()=>({s:SZ_BLK_SEKIL[Math.floor(Math.random()*SZ_BLK_SEKIL.length)],r:SZ_BLK_RENK[Math.floor(Math.random()*SZ_BLK_RENK.length)]}));
const szBlkSigar=(T,s,r,c)=>s.every(([a,b])=>{const y=r+a,x=c+b;return y>=0&&x>=0&&y<SZ_BLK_N&&x<SZ_BLK_N&&!T[y*SZ_BLK_N+x]});
const szBlkYerVar=(T,s)=>{for(let r=0;r<SZ_BLK_N;r++)for(let c=0;c<SZ_BLK_N;c++)if(szBlkSigar(T,s,r,c))return!0;return!1};
const szBlkBoy=s=>[Math.max(...s.map(x=>x[0]))+1,Math.max(...s.map(x=>x[1]))+1];
const szBlkK=uid=>"sz_oyun_blok_"+(uid||"x"),szBlkOku=uid=>{try{return JSON.parse(localStorage.getItem(szBlkK(uid))||"{}")||{}}catch{return{}}},szBlkYaz=(uid,o)=>{try{localStorage.setItem(szBlkK(uid),JSON.stringify(o))}catch{}};
function SzBlokUstasi({u,onPuan,onKapat}){const h=e.createElement,uid=u&&u.id,g=Math.min(8,Math.max(1,parseInt(u&&u.grade)||5)),
 [T,setT]=z(()=>Array(64).fill(null)),[P,setP]=z(szBlkYeni),[skor,setSkor]=z(0),[rekor,setRekor]=z(()=>szBlkOku(uid).rekor||0),[sec,setSec]=z(null),[gol,setGol]=z(null),[patla,setPatla]=z([]),[seri,setSeri]=z(0),
 [bitti,setBitti]=z(!1),[hak,setHak]=z(!0),[soru,setSoru]=z(null),[cev,setCev]=z(null),[yazi,setYazi]=z(""),[surukle,setSurukle]=z(null),tahtaR=oe(null),durR=oe({});
 durR.current={T,P,sec};
 const hucre=()=>{const el=tahtaR.current;if(!el)return null;const b=el.getBoundingClientRect();return{b,w:b.width/SZ_BLK_N}};
 const hedefBul=(i,x,y,dokun)=>{const H=hucre();if(!H)return null;const[rh,rw]=szBlkBoy(P[i].s),yy=y-(dokun?70:0);const c=Math.round((x-H.b.left)/H.w-rw/2),r=Math.round((yy-H.b.top)/H.w-rh/2);return{r,c}};
 const bitisKontrol=(T2,P2)=>{const kalan=P2.filter(Boolean);if(kalan.length&&!kalan.some(p=>szBlkYerVar(T2,p.s))){setBitti(!0);try{He.wrong&&He.wrong()}catch{}}};
 const koy=(i,r,c)=>{const p=P[i];if(!p||!szBlkSigar(T,p.s,r,c))return!1;const T2=T.slice();p.s.forEach(([a,b])=>T2[(r+a)*SZ_BLK_N+c+b]=p.r);
  const satir=[],sutun=[];for(let k=0;k<SZ_BLK_N;k++){[...Array(SZ_BLK_N).keys()].every(j=>T2[k*SZ_BLK_N+j])&&satir.push(k);[...Array(SZ_BLK_N).keys()].every(j=>T2[j*SZ_BLK_N+k])&&sutun.push(k)}
  const sil=new Set;satir.forEach(k=>{for(let j=0;j<SZ_BLK_N;j++)sil.add(k*SZ_BLK_N+j)});sutun.forEach(k=>{for(let j=0;j<SZ_BLK_N;j++)sil.add(j*SZ_BLK_N+k)});
  const hat=satir.length+sutun.length,yeniSeri=hat?seri+1:0;let ek=p.s.length;if(hat){ek+=hat*10*hat+(yeniSeri>1?yeniSeri*5:0);setYazi(hat>=3?"🔥 MÜTHİŞ! +"+(ek-p.s.length):hat===2?"⚡ Çifte! +"+(ek-p.s.length):yeniSeri>1?"🔗 Seri x"+yeniSeri+"!":"✨ Patladı!");setTimeout(()=>setYazi(""),1100)}
  setSeri(yeniSeri);const S=skor+ek;setSkor(S);if(S>rekor){setRekor(S);const o=szBlkOku(uid);o.rekor=S;szBlkYaz(uid,o)}
  try{hat?He.correct&&He.correct():He.click&&He.click()}catch{}
  let P2=P.slice();P2[i]=null;if(P2.every(x=>!x))P2=szBlkYeni();
  if(sil.size){setPatla([...sil]);setT(T2);setTimeout(()=>{const T3=T2.slice();sil.forEach(k=>T3[k]=null);setT(T3);setPatla([]);bitisKontrol(T3,P2)},260)}else{setT(T2);bitisKontrol(T2,P2)}
  setP(P2);setSec(null);setGol(null);return!0};
 // Sürükle-bırak
 te(()=>{if(!surukle)return;const hareket=ev=>{const x=ev.clientX,y=ev.clientY;setSurukle(s=>s&&{...s,x,y});const t=hedefBul(surukle.i,x,y,surukle.dokun);setGol(t&&szBlkSigar(durR.current.T,durR.current.P[surukle.i].s,t.r,t.c)?{...t,i:surukle.i}:null)};
  const birak=ev=>{const t=hedefBul(surukle.i,ev.clientX,ev.clientY,surukle.dokun),uzak=Math.hypot(ev.clientX-surukle.x0,ev.clientY-surukle.y0)>12;setSurukle(null);setGol(null);
   if(uzak&&t)koy(surukle.i,t.r,t.c);else if(!uzak)setSec(x=>x===surukle.i?null:surukle.i)};
  window.addEventListener("pointermove",hareket);window.addEventListener("pointerup",birak);window.addEventListener("pointercancel",birak);
  return()=>{window.removeEventListener("pointermove",hareket);window.removeEventListener("pointerup",birak);window.removeEventListener("pointercancel",birak)}},[surukle&&surukle.i,surukle&&surukle.dokun]);
 const yeniOyun=()=>{setT(Array(64).fill(null));setP(szBlkYeni());setSkor(0);setSeri(0);setBitti(!1);setHak(!0);setSoru(null);setCev(null);setSec(null);setGol(null);try{szOlay(uid,"blok")}catch{}};
 const bitir=()=>{const p=Math.min(30,Math.floor(skor/40));p&&onPuan&&onPuan(p);yeniOyun()};
 const soruAl=()=>{let q=null;try{const D=Object.keys(ce[g]||{});const L=szDnmSoru(g,D[Math.floor(Math.random()*D.length)],1);q=L&&L[0];q=q&&q.q&&{q:q.q,a:String(q.a),opts:(q.opts||szSdkKar([q.a,...(q.w||[]).slice(0,3)])).map(String)}}catch{q=null}
  if(!q||!q.q){const a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8);q={q:a+" × "+b+" = ?",a:String(a*b),opts:szSdkKar([a*b,a*b+1,a*b-1,a*b+a].map(String))}}setSoru(q);setCev(null)};
 const cevap=x=>{if(cev)return;setCev(x);if(x===soru.a){try{He.correct&&He.correct()}catch{}setTimeout(()=>{// en dolu 3 satırı temizle, yeni parçalar ver
   const dol=[...Array(SZ_BLK_N).keys()].map(r=>({r,n:T.slice(r*SZ_BLK_N,r*SZ_BLK_N+SZ_BLK_N).filter(Boolean).length})).sort((a,b)=>b.n-a.n).slice(0,3),T2=T.slice();dol.forEach(({r})=>{for(let j=0;j<SZ_BLK_N;j++)T2[r*SZ_BLK_N+j]=null});
   setT(T2);setP(szBlkYeni());setHak(!1);setBitti(!1);setSoru(null)},900)}else{try{He.wrong&&He.wrong()}catch{}setTimeout(()=>{setHak(!1);setSoru(null)},1400)}};
 const golH=new Set;if(gol&&P[gol.i])P[gol.i].s.forEach(([a,b])=>golH.add((gol.r+a)*SZ_BLK_N+gol.c+b));
 const tikla=k=>{if(sec==null||!P[sec])return;const s=P[sec].s,r=Math.floor(k/SZ_BLK_N),c=k%SZ_BLK_N;koy(sec,r,c)||(()=>{try{He.wrong&&He.wrong()}catch{}})()};
 const parca=(p,i,boyut)=>{const[rh,rw]=szBlkBoy(p.s),S=new Set(p.s.map(([a,b])=>a*10+b));return h("div",{style:{display:"grid",gridTemplateColumns:"repeat("+rw+", "+boyut+"px)",gap:"2px"}},
  [...Array(rh*rw)].map((_,k)=>{const a=Math.floor(k/rw),b=k%rw;return h("div",{key:k,style:{width:boyut,height:boyut,borderRadius:4,background:S.has(a*10+b)?p.r:"transparent",boxShadow:S.has(a*10+b)?"inset 0 -3px 0 rgba(0,0,0,.25)":"none"}})}))};
 const kap="fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-blok select-none";
 return h("div",{className:kap},h("div",{className:"max-w-md mx-auto p-4 pb-10"},
  h("div",{className:"flex items-center gap-3 mb-3"},h("button",{onClick:()=>{skor&&!bitti&&onPuan&&onPuan(Math.min(30,Math.floor(skor/40)));onKapat()},className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"✕"),
   h("div",{className:"flex-1"},h("p",{className:"text-xl font-black"},"Blok Ustası"),h("p",{className:"text-[11px] text-white/50"},"🧱 Satır ya da sütunu doldur, patlat!")),
   h("div",{className:"text-right"},h("p",{"data-blk-skor":skor,className:"text-2xl font-black text-amber-300 leading-none"},skor),h("p",{className:"text-[10px] text-white/50"},"🏆 "+rekor))),
  h("div",{className:"relative"},h("div",{ref:tahtaR,"data-blk-tahta":"1",className:"mx-auto p-1.5 rounded-2xl bg-slate-900 border border-white/10",style:{display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:"3px",width:"min(92vw, 24rem)",touchAction:"none"}},
   T.map((v,k)=>h("button",{key:k,"data-blk-h":k,onClick:()=>tikla(k),style:{aspectRatio:"1",borderRadius:6,background:patla.includes(k)?"#fff":v?v:golH.has(k)?P[gol.i].r+"88":"rgba(255,255,255,.06)",boxShadow:v?"inset 0 -4px 0 rgba(0,0,0,.25)":"none",transition:"background .2s"}}))),
   yazi?h("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none"},h("p",{className:"text-3xl font-black text-white drop-shadow-lg animate-bounce"},yazi)):null),
  h("div",{className:"grid grid-cols-3 gap-2 mt-4 min-h-[7rem]"},P.map((p,i)=>h("div",{key:i,"data-blk-parca":i,onPointerDown:ev=>{if(!p||bitti)return;ev.preventDefault();setSurukle({i,x:ev.clientX,y:ev.clientY,x0:ev.clientX,y0:ev.clientY,dokun:ev.pointerType!=="mouse"})},
   className:"h-28 rounded-2xl flex items-center justify-center border "+(sec===i?"border-amber-300 bg-amber-500/15":"border-white/10 bg-white/5")+(p&&!szBlkYerVar(T,p.s)?" opacity-30":""),style:{touchAction:"none",opacity:surukle&&surukle.i===i?.25:void 0}},p?parca(p,i,16):null))),
  h("p",{className:"text-[10px] text-white/40 text-center mt-2"},"Parçayı tahtaya sürükle ya da parçaya dokunup sonra kareye dokun."),
  surukle&&P[surukle.i]?h("div",{className:"fixed pointer-events-none z-[150]",style:{left:surukle.x,top:surukle.y-(surukle.dokun?70:0),transform:"translate(-50%,-50%)"}},parca(P[surukle.i],surukle.i,Math.round(((hucre()||{w:36}).w)-3))):null,
  bitti?h("div",{className:"fixed inset-0 z-[140] bg-black/80 flex items-center justify-center p-5"},h("div",{"data-blk-bitti":"1",className:"w-full max-w-sm p-5 rounded-3xl bg-slate-900 border border-white/10 text-center"},
   soru?h(e.Fragment,null,h("p",{className:"text-[11px] font-black text-amber-300 mb-2"},"🧠 Bil ve devam et!"),h("p",{className:"text-lg font-black mb-3"},soru.q),
     h("div",{className:"grid gap-2"},soru.opts.map(x=>h("button",{key:x,onClick:()=>cevap(x),className:"p-3 rounded-xl border text-sm font-bold "+(cev?(x===soru.a?"bg-emerald-500/30 border-emerald-400":x===cev?"bg-rose-500/30 border-rose-400":"opacity-40 border-white/10"):"bg-white/5 border-white/10")},x)))):
   h(e.Fragment,null,h("p",{className:"text-5xl"},"🧱"),h("p",{className:"text-2xl font-black"},"Yer kalmadı!"),h("p",{className:"text-white/70"},"Skor: "+skor+(skor>=rekor&&skor?" · 🏆 Rekor!":"")),
    hak?h("button",{"data-blk":"devam",onClick:soruAl,className:"w-full mt-4 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 font-black"},"🧠 Soruyu bil, devam et"):null,
    h("button",{"data-blk":"yeni",onClick:bitir,className:"w-full mt-2 py-3 rounded-2xl bg-white/10 font-black"},"Yeni oyun"+(Math.floor(skor/40)?" (+"+Math.min(30,Math.floor(skor/40))+" puan)":""))))):null))}
