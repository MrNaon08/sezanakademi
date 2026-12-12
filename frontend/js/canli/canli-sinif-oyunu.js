"use strict";
/* Sezan Akademi · canli/canli-sinif-oyunu.js */
/* ================= 40: Canlı sınıf yarışması ================= */
const szKarist=l=>{const k=[...l];for(let i=k.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[k[i],k[j]]=[k[j],k[i]]}return k};
function szSoruUret(g,ders,konu,adet){const m=parseInt(g);let f=(((m>=1&&ce[m]?ce[m]:tl)[ders]||{})[konu])||[];
 if(typeof f=="function"){const ie=f,S=new Set,R=[];for(let o=0;o<300&&R.length<Math.max(adet,10);o++){let k;try{k=ie()}catch{continue}!k||!k.q||!k.a||!k.w||k.w.length<3||S.has(k.q)||(S.add(k.q),R.push(k))}f=R}
 f=(f||[]).filter(k=>k&&k.q&&k.a&&k.w&&k.w.length>=3);return szKarist(f).slice(0,adet).map(k=>({q:String(k.q),a:String(k.a),opts:szKarist([k.a,...k.w.slice(0,3)]).map(String)}))}
const SZ_CY_RENK=["from-rose-500 to-red-600","from-sky-500 to-blue-600","from-amber-400 to-orange-500","from-emerald-500 to-green-600"],SZ_CY_SEK=["▲","◆","●","■"];
const SZ_CY_OYUN={
 araba:{ad:"Araba Yarışı",em:"🏎️",ac:"Her doğru cevap arabanı ileri fırlatır. Bitiş çizgisine ilk sen ulaş!",renk:"from-red-500 to-orange-500"},
 roket:{ad:"Uzay Roketi",em:"🚀",ac:"Doğru cevaplar roketine yakıt olur. Ay'a, Mars'a, yıldızlara uç!",renk:"from-sky-500 to-indigo-600"},
 ejder:{ad:"Ejderha Avı",em:"🐉",ac:"Tüm sınıf tek takım! Doğru cevaplarla ejderhanın canını bitirin.",renk:"from-emerald-500 to-lime-600"},
 halat:{ad:"Halat Çekme",em:"🪢",ac:"Kırmızı takım ile Mavi takım karşı karşıya. Halatı kendi tarafına çek!",renk:"from-rose-500 to-blue-600"},
 kule:{ad:"Kule Kurma",em:"🏰",ac:"Her doğru cevap kulene bir kat ekler. En yüksek kuleyi sen yap!",renk:"from-amber-500 to-yellow-600"},
 hazine:{ad:"Hazine Avı",em:"💰",ac:"Puanların altına dönüşür, şans sandıkları çıkar. En zengin korsan sen ol!",renk:"from-yellow-500 to-amber-700"},
 penalti:{ad:"Penaltı Atışı",em:"⚽",ac:"Her soru bir penaltı! Doğru cevap gol, yanlış cevapta kaleci kurtarır.",renk:"from-green-500 to-emerald-700"},
 klasik:{ad:"Klasik Yarışma",em:"🏆",ac:"Hızlı ve doğru cevapla, zirveye çık!",renk:"from-indigo-500 to-fuchsia-500"}};
const SZ_CY_EMOJI=["👏","😂","😮","🔥","😎","💪"];
const SZ_CY_CSS="@keyframes szCyShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px) rotate(-4deg)}40%{transform:translateX(8px) rotate(4deg)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}"+
 "@keyframes szCyUc{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1;transform:translateY(-20px) scale(1.2)}100%{transform:translateY(-320px) scale(1);opacity:0}}"+
 "@keyframes szCyPop{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.15);opacity:1}100%{transform:scale(1)}}"+
 "@keyframes szCyKonf{0%{transform:translateY(-10vh) rotate(0)}100%{transform:translateY(110vh) rotate(720deg)}}"+
 "@keyframes szCyAlev{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.4)}}"+
 "@keyframes szCyParla{0%,100%{box-shadow:0 0 0 rgba(251,191,36,0)}50%{box-shadow:0 0 40px rgba(251,191,36,.8)}}";
function szCyKonfeti(h){return h("div",{className:"pointer-events-none fixed inset-0 overflow-hidden z-[310]"},Array.from({length:44},(_,i)=>h("span",{key:i,style:{position:"absolute",left:(i*37%100)+"%",top:0,fontSize:(14+i%4*6)+"px",animation:"szCyKonf "+(2.4+i%5*.5)+"s linear "+(i%9*.25)+"s infinite"}},["🎉","✨","🎊","⭐","🟡","🔵","🔴","🟢"][i%8])))}
function SzCyArena({oyun,sira,n,boss,vurgu,vurus}){const h=e.createElement,L=(sira||[]).slice(0,8),topP=Math.max(1,(n||10)*1000,...L.map(o=>o.p)),pc=o=>Math.min(100,o.p/topP*100),ben=o=>o.id===vurgu;
 const etiket=o=>h("span",{className:"text-[11px] font-black truncate "+(ben(o)?"text-amber-300":"text-white/80")},(ben(o)?"⭐ ":"")+o.ad);
 if(!L.length&&oyun!=="ejder")return h("p",{className:"text-center text-white/50 text-sm py-4"},"Oyuncular bekleniyor…");
 if(oyun==="araba")return h("div",{className:"sz-cy-arena p-3 rounded-3xl bg-slate-800 border-4 border-slate-600 space-y-1.5"},L.map((o,i)=>h("div",{key:o.id},etiket(o),h("div",{className:"relative h-9 rounded-lg bg-slate-700 overflow-hidden border-y-2 border-dashed border-white/20"},
   h("span",{className:"absolute right-1 top-1 text-xl"},"🏁"),h("span",{className:"absolute top-0.5 text-2xl",style:{left:"calc("+pc(o)*.88+"% )",transition:"left 1s cubic-bezier(.3,1.4,.6,1)",transform:"scaleX(-1)"}},["🏎️","🚗","🚙","🚕","🚓","🛻","🚐","🏍️"][i%8])))));
 if(oyun==="roket")return h("div",{className:"sz-cy-arena relative p-3 pt-6 rounded-3xl bg-gradient-to-b from-indigo-950 via-slate-900 to-sky-900 border border-white/10 overflow-hidden"},
   h("div",{className:"absolute inset-x-0 top-1 flex justify-around text-lg opacity-80"},"⭐ ✨ 🪐 ✨ ⭐"),h("div",{className:"absolute left-2 text-[10px] font-black text-white/50",style:{top:"30%"}},"🪐 Mars"),h("div",{className:"absolute left-2 text-[10px] font-black text-white/50",style:{top:"60%"}},"🌙 Ay"),
   h("div",{className:"flex justify-around items-end h-56 pl-10"},L.map(o=>h("div",{key:o.id,className:"flex flex-col items-center justify-end h-full w-12"},h("div",{style:{marginBottom:pc(o)*1.7+"px",transition:"margin 1.2s cubic-bezier(.3,1.3,.6,1)"},className:"flex flex-col items-center"},h("span",{className:"text-3xl"},"🚀"),h("span",{className:"text-sm -mt-1",style:{animation:"szCyAlev .3s infinite"}},o.p?"🔥":"")),etiket(o)))));
 if(oyun==="ejder"){const mx=(boss&&boss.max)||1,hs=Math.min(mx,(boss&&boss.hasar)||0),kalan=Math.max(0,mx-hs),olu=kalan<=0;return h("div",{className:"sz-cy-arena p-4 rounded-3xl bg-gradient-to-b from-emerald-900/60 to-slate-900 border border-emerald-400/30 text-center"},
   h("div",{key:vurus||0,className:"text-7xl sm:text-8xl my-2",style:{animation:olu?"szCyPop .6s":"szCyShake .6s"}},olu?"💀":"🐉"),h("p",{className:"font-black text-lg"},olu?"Ejderha yenildi! 🎉":"Ejderha Kralı"),
   h("div",{className:"h-5 rounded-full bg-black/50 overflow-hidden border border-white/20 my-2"},h("div",{className:"h-full bg-gradient-to-r from-red-600 to-rose-400",style:{width:(kalan/mx*100)+"%",transition:"width 1s"}})),
   h("p",{className:"text-xs font-black text-white/70"},"❤️ "+kalan+" / "+mx+" can"),L.length?h("div",{className:"flex flex-wrap justify-center gap-1.5 mt-3"},L.map(o=>h("span",{key:o.id,className:"px-2 py-1 rounded-full text-[11px] font-black "+(ben(o)?"bg-amber-400 text-slate-900":"bg-white/10")},"⚔️ "+o.ad+" "+o.p))):null)}
 if(oyun==="halat"){const all=sira||[],kr=all.filter(o=>!o.t).reduce((a,o)=>a+o.p,0),mv=all.filter(o=>o.t).reduce((a,o)=>a+o.p,0),poz=50-(kr-mv)/Math.max(1,kr+mv)*40;return h("div",{className:"sz-cy-arena p-4 rounded-3xl bg-gradient-to-r from-rose-900/50 via-slate-900 to-blue-900/50 border border-white/10"},
   h("div",{className:"flex justify-between font-black mb-2"},h("span",{className:"text-rose-300"},"🔴 Kırmızı "+kr),h("span",{className:"text-sky-300"},mv+" Mavi 🔵")),
   h("div",{className:"relative h-14"},h("div",{className:"absolute left-1/2 top-0 bottom-0 w-1 bg-white/40"}),h("div",{className:"absolute inset-x-0 top-1/2 h-2 -mt-1 rounded-full",style:{background:"repeating-linear-gradient(90deg,#a16207 0 10px,#ca8a04 10px 20px)"}}),
    h("span",{className:"absolute top-1 text-3xl",style:{left:"calc("+poz+"% - 18px)",transition:"left 1s cubic-bezier(.3,1.4,.6,1)"}},"🎀"),h("span",{className:"absolute left-0 top-2 text-3xl"},"💪"),h("span",{className:"absolute right-0 top-2 text-3xl",style:{transform:"scaleX(-1)"}},"💪")),
   h("div",{className:"grid grid-cols-2 gap-2 mt-2 text-[11px] font-bold"},[0,1].map(t=>h("div",{key:t,className:"flex flex-wrap gap-1 "+(t?"justify-end":"")},all.filter(o=>(o.t||0)===t).slice(0,12).map(o=>h("span",{key:o.id,className:"px-2 py-0.5 rounded-full "+(ben(o)?"bg-amber-400 text-slate-900":t?"bg-sky-500/30":"bg-rose-500/30")},o.ad))))))}
 if(oyun==="kule")return h("div",{className:"sz-cy-arena p-3 rounded-3xl bg-gradient-to-b from-sky-400/30 to-emerald-800/40 border border-white/10"},h("div",{className:"flex justify-around items-end h-56"},L.map(o=>h("div",{key:o.id,className:"flex flex-col items-center justify-end h-full"},
   h("span",{className:"text-lg"},o.d?"🚩":""),h("div",{className:"flex flex-col-reverse"},Array.from({length:Math.min(12,o.d||0)},(_,j)=>h("span",{key:j,className:"leading-none text-xl",style:{animation:"szCyPop .4s"}},j%3===2?"🟫":"🧱"))),h("span",{className:"text-[10px] font-black"},(o.d||0)+" kat"),etiket(o)))));
 if(oyun==="hazine")return h("div",{className:"sz-cy-arena p-3 rounded-3xl bg-gradient-to-b from-cyan-800/50 to-amber-900/40 border border-amber-300/30 space-y-1.5"},L.map((o,i)=>h("div",{key:o.id,className:"flex items-center gap-2 p-2 rounded-2xl "+(ben(o)?"bg-amber-400/30":"bg-black/20")},h("span",{className:"text-xl"},i===0?"👑":"🏴‍☠️"),h("span",{className:"flex-1 min-w-0"},etiket(o)),
   h("span",{className:"text-sm"},"💎".repeat(Math.min(5,Math.floor(o.p/1500)))),h("span",{className:"font-black text-amber-300 text-sm"},"🪙 "+Math.round(o.p/10)))));
 if(oyun==="penalti")return h("div",{className:"sz-cy-arena p-3 rounded-3xl bg-gradient-to-b from-green-700/60 to-green-900/60 border-4 border-white/30 space-y-1.5"},h("p",{className:"text-center text-2xl"},"🥅"),L.map(o=>h("div",{key:o.id,className:"flex items-center gap-2 p-1.5 rounded-xl "+(ben(o)?"bg-amber-400/30":"bg-black/20")},h("span",{className:"w-24 min-w-0"},etiket(o)),
   h("span",{className:"flex-1 text-base tracking-tight truncate"},"⚽".repeat(o.d||0)+"🧤".repeat(Math.max(0,(o.c||0)-(o.d||0)))),h("span",{className:"font-black text-sm"},(o.d||0)+" gol"))));
 return null}
function SzCanliYarisma({u,yonetebilir,onKapat}){const h=e.createElement,uid=u&&u.id,ad=(u&&u.name)||"Öğrenci";
 const[mod,setMod]=z(null),[kod,setKod]=z(""),[gir,setGir]=z(""),[hata,setHata]=z(""),[faz,setFaz]=z("kur"),[soru,setSoru]=z(null),[kalan,setKalan]=z(0),[oyuncu,setOyuncu]=z([]),[cevapSay,setCevapSay]=z(0),[sonuc,setSonuc]=z(null),[secim,setSecim]=z(null),[sira,setSira]=z([]),[bagli,setBagli]=z(!1);
 const[oyun,setOyun]=z("araba"),[geri,setGeri]=z(null),[geriN,setGeriN]=z(3),[boss,setBoss]=z(null),[uclar,setUclar]=z([]),[vurus,setVurus]=z(0),[takim,setTakim]=z(null),emR=oe(0);
 const gr0=parseInt(u&&u.grade)||5,[kur,setKur]=z({g:ce[gr0]?gr0:5,ders:"",konu:"",adet:10,sure:20,oyun:"araba"});
 const chR=oe(null),R=oe({sorular:[],i:-1,puan:{},cevap:{},son:null,bitis:0,t0:0,mod:null}),tmR=oe(null);
 const dersler=Object.keys(ce[kur.g]||tl||{}),konular=kur.ders?Object.keys((ce[kur.g]||tl)[kur.ders]||{}):[];
 const O=SZ_CY_OYUN[oyun]||SZ_CY_OYUN.klasik;
 const gonder=p=>{try{chR.current&&chR.current.send({type:"broadcast",event:"m",payload:p})}catch{}};
 const kapatKanal=()=>{try{chR.current&&A.removeChannel(chR.current)}catch{}chR.current=null};
 te(()=>()=>{kapatKanal();clearTimeout(tmR.current)},[]);
 const ses=k=>{try{He[k]&&He[k]()}catch{}};
 // sayaç
 te(()=>{if(faz!=="soru")return;const t=setInterval(()=>{const k=Math.max(0,Math.ceil((R.current.bitis-Date.now())/1000));setKalan(k);if(k<=0&&R.current.mod==="host")acikla()},250);return()=>clearInterval(t)},[faz,soru&&soru.i]);
 // geri sayım 3-2-1
 te(()=>{if(faz!=="geri")return;setGeriN(3);ses("click");let n=3;const t=setInterval(()=>{n--;n>0&&ses("click");setGeriN(Math.max(0,n));n<=0&&clearInterval(t)},1000);return()=>clearInterval(t)},[faz,geri&&geri.i]);
 // oyuncu: sonuç sesi
 te(()=>{if(mod!=="oyuncu"||faz!=="sonuc"||!sonuc)return;const c=(sonuc.cv||{})[uid];c&&c.dg?ses("correct"):ses("wrong")},[faz,sonuc&&sonuc.i]);
 const ucur=(em,kim)=>{const id=Date.now()+Math.random();setUclar(L=>[...L.slice(-24),{id,em,kim,x:8+Math.random()*80}]);setTimeout(()=>setUclar(L=>L.filter(o=>o.id!==id)),2800)};
 const yeniP=(id,ad2)=>{const r=R.current;const n=Object.keys(r.puan).length;return{ad:ad2,p:0,d:0,c:0,s:0,t:n%2}};
 const siraHesap=()=>{const P=R.current.puan;return Object.entries(P).map(([id,v])=>({id,ad:v.ad,p:v.p,d:v.d,c:v.c||0,s:v.s||0,t:v.t||0})).sort((a,b)=>b.p-a.p).slice(0,60)};
 const bossBilgi=()=>{const r=R.current;return r.oyun==="ejder"?{max:r.boss,hasar:Object.values(r.puan).reduce((a,v)=>a+v.p,0)}:null};
 const presenceListe=ch=>{const st=ch.presenceState()||{},L=[];Object.entries(st).forEach(([k,v])=>{const m=(v&&v[0])||{};k!==uid&&!m.host&&L.push({id:k,ad:m.ad||"Öğrenci"})});return L};
 // ---------- HOST ----------
 const baslatHost=()=>{if(!A)return setHata("Bağlantı yok.");const S=szSoruUret(kur.g,kur.ders,kur.konu,kur.adet);if(S.length<3)return setHata("Bu konuda yeterli soru yok, başka konu seç.");
  const alt=new Set;if(S.length>=4){const say=Math.max(1,Math.floor(S.length/4));while(alt.size<say)alt.add(1+Math.floor(Math.random()*(S.length-1)))}S.forEach((q,i)=>q.altin=alt.has(i));
  const k=String(Math.floor(1e5+Math.random()*9e5));R.current={sorular:S,i:-1,puan:{},cevap:{},son:null,bitis:0,t0:0,mod:"host",sure:kur.sure,oyun:kur.oyun,boss:0};setOyun(kur.oyun);
  const ch=A.channel("cy-"+k,{config:{presence:{key:uid},broadcast:{self:!1}}});chR.current=ch;
  ch.on("broadcast",{event:"m"},({payload:p})=>{if(!p)return;const r=R.current;
    if(p.t==="merhaba"){r.puan[p.uid]=r.puan[p.uid]||yeniP(p.uid,p.ad);const tk=r.puan[p.uid].t;if(r.son){const s=r.son.t==="soru"?{...r.son,kalan:Math.max(1,Math.ceil((r.bitis-Date.now())/1000))}:r.son;gonder({...s,hedef:p.uid,oyun:r.oyun,takim:tk})}else gonder({t:"lobi",hedef:p.uid,oyun:r.oyun,takim:tk});setSira(siraHesap())}
    else if(p.t==="emoji"&&SZ_CY_EMOJI.includes(p.e)){ucur(p.e,String(p.ad||"").slice(0,14))}
    else if(p.t==="cevap"&&r.son&&r.son.t==="soru"&&p.i===r.i&&!r.cevap[p.uid]){const q=r.sorular[r.i],dg=p.x===q.a,ms=Math.max(0,Math.min(r.sure*1e3,+p.ms||0)),pr=r.puan[p.uid]=r.puan[p.uid]||yeniP(p.uid,p.ad),bon=[];
     let pu=dg?500+Math.round(500*(1-ms/(r.sure*1e3))):0;
     if(dg){pr.s=(pr.s||0)+1;if(pr.s>=3){const b=Math.min(500,100*(pr.s-2));pu+=b;bon.push("🔥 "+pr.s+" doğru üst üste +"+b)}if(q.altin){pu*=2;bon.push("⭐ Altın soru ×2")}if(Math.random()<.15){const b=[150,250,400][Math.floor(Math.random()*3)];pu+=b;bon.push("🎁 Şans sandığı +"+b)}}else pr.s=0;
     pr.p+=pu;dg&&pr.d++;pr.c=(pr.c||0)+1;r.cevap[p.uid]={x:p.x,dg,pu,bon};const n=Object.keys(r.cevap).length;setCevapSay(n);setSira(siraHesap());if(r.oyun==="ejder"&&dg){setBoss(bossBilgi());setVurus(v=>v+1)}
     const aktif=presenceListe(ch).length;n>=Math.max(1,aktif)&&setTimeout(acikla,400)}})
   .on("presence",{event:"sync"},()=>{const L=presenceListe(ch);setOyuncu(L);L.forEach(o=>{R.current.puan[o.id]=R.current.puan[o.id]||yeniP(o.id,o.ad)});setSira(siraHesap())})
   .subscribe(s=>{s==="SUBSCRIBED"&&(ch.track({host:!0,ad}),setBagli(!0))});
  setKod(k);setMod("host");setFaz("lobi");setHata("")};
 const sonrakiSoru=()=>{const r=R.current;if(r.son&&r.son.t==="geri")return;r.i++;if(r.i>=r.sorular.length)return bitir();
  if(r.i===0&&r.oyun==="ejder"){r.boss=Math.max(2000,Math.round(Math.max(1,Object.keys(r.puan).length)*r.sorular.length*300/100)*100);setBoss(bossBilgi())}
  const q=r.sorular[r.i],g={t:"geri",i:r.i,n:r.sorular.length,altin:!!q.altin,oyun:r.oyun};r.son=g;gonder(g);setGeri(g);setSonuc(null);setFaz("geri");
  clearTimeout(tmR.current);tmR.current=setTimeout(()=>{r.cevap={};r.bitis=Date.now()+r.sure*1e3;const msg={t:"soru",i:r.i,n:r.sorular.length,q:q.q,opts:q.opts,kalan:r.sure,altin:!!q.altin,oyun:r.oyun};r.son=msg;gonder(msg);setSoru({...msg,a:q.a});setCevapSay(0);setKalan(r.sure);setFaz("soru")},3000)};
 function acikla(){const r=R.current;if(!r.son||r.son.t!=="soru")return;const q=r.sorular[r.i],dag={};q.opts.forEach(o=>dag[o]=0);Object.values(r.cevap).forEach(c=>{dag[c.x]=(dag[c.x]||0)+1});
  Object.entries(r.puan).forEach(([id,v])=>{if(!r.cevap[id]){v.s=0;v.c=(v.c||0)+1}});
  const s=siraHesap(),cv={};Object.entries(r.cevap).forEach(([id,c])=>cv[id]={dg:c.dg,pu:c.pu,bon:c.bon});const msg={t:"sonuc",i:r.i,n:r.sorular.length,q:q.q,opts:q.opts,dogru:q.a,dag,sira:s,cv,oyun:r.oyun,boss:bossBilgi()};r.son=msg;gonder(msg);setSonuc(msg);setSira(s);setBoss(msg.boss);setFaz("sonuc")}
 function bitir(){const r=R.current,s=siraHesap(),msg={t:"bitti",sira:s,oyun:r.oyun,boss:bossBilgi(),n:r.sorular.length};r.son=msg;gonder(msg);setSira(s);setBoss(msg.boss);setFaz("bitti");ses("reveal")}
 // ---------- OYUNCU ----------
 const katil=()=>{const k=gir.replace(/\D/g,"");if(k.length!==6)return setHata("6 haneli kodu yaz.");if(!A)return setHata("Bağlantı yok.");
  R.current={mod:"oyuncu",t0:0,bitis:0,son:null};const ch=A.channel("cy-"+k,{config:{presence:{key:uid},broadcast:{self:!1}}});chR.current=ch;let geldi=!1;
  ch.on("broadcast",{event:"m"},({payload:p})=>{if(!p||(p.hedef&&p.hedef!==uid))return;geldi=!0;setBagli(!0);p.oyun&&SZ_CY_OYUN[p.oyun]&&setOyun(p.oyun);p.takim!=null&&p.hedef&&setTakim(p.takim);
    if(p.t==="lobi"){setFaz("lobi")}
    else if(p.t==="geri"){R.current.son=p;setGeri(p);setSonuc(null);setSecim(null);setFaz("geri")}
    else if(p.t==="soru"){if(R.current.son&&R.current.son.t==="soru"&&R.current.son.i===p.i)return;R.current.son=p;R.current.t0=Date.now();R.current.bitis=Date.now()+p.kalan*1e3;setSoru(p);setSecim(null);setSonuc(null);setKalan(p.kalan);setFaz("soru")}
    else if(p.t==="sonuc"){R.current.son=p;setSonuc(p);setSira(p.sira||[]);setBoss(p.boss||null);setFaz("sonuc")}
    else if(p.t==="bitti"){R.current.son=p;setSira(p.sira||[]);setBoss(p.boss||null);setFaz("bitti");ses("reveal")}})
   .on("presence",{event:"sync"},()=>{const st=ch.presenceState()||{};const hostVar=Object.values(st).some(v=>v&&v[0]&&v[0].host);hostVar&&setBagli(!0)})
   .subscribe(s=>{if(s==="SUBSCRIBED"){ch.track({ad});const sor=()=>gonder({t:"merhaba",uid,ad});sor();setTimeout(()=>{!geldi&&sor()},1500);setTimeout(()=>{!geldi&&setHata("Bu kodla açık bir yarışma bulunamadı. Kodu kontrol et.")},6000)}});
  setKod(k);setMod("oyuncu");setFaz("bekle");setHata("")};
 const cevapla=x=>{if(secim||faz!=="soru"||kalan<=0)return;setSecim(x);ses("click");gonder({t:"cevap",uid,ad,i:soru.i,x,ms:Date.now()-R.current.t0})};
 const emojiAt=em=>{if(Date.now()-emR.current<1200)return;emR.current=Date.now();gonder({t:"emoji",e:em,ad});ucur(em,"Sen")};
 const cik=()=>{kapatKanal();clearTimeout(tmR.current);onKapat&&onKapat()};
 // ---------- GÖRÜNÜM ----------
 const ucanlar=uclar.length?h("div",{className:"pointer-events-none fixed inset-x-0 bottom-0 h-96 z-[320] overflow-hidden"},uclar.map(o=>h("div",{key:o.id,className:"absolute bottom-4 flex flex-col items-center",style:{left:o.x+"%",animation:"szCyUc 2.8s ease-out forwards"}},h("span",{className:"text-5xl"},o.em),h("span",{className:"text-[10px] font-black bg-black/50 px-1.5 rounded"},o.kim)))):null;
 const kutu=(c,...k)=>h("div",{className:"sz-cy fixed inset-0 z-[300] bg-gradient-to-br from-indigo-950 via-slate-950 to-fuchsia-950 text-white overflow-y-auto"},h("style",null,SZ_CY_CSS),ucanlar,h("div",{className:"max-w-2xl mx-auto p-4 sm:p-6 pb-24 "+(c||"")},
   h("div",{className:"flex items-center justify-between mb-4"},h("p",{className:"font-black text-lg"},(mod?O.em+" "+O.ad:"🏆 Canlı Sınıf Yarışması")),h("button",{onClick:()=>{(faz==="kur"||faz==="bitti"||confirm("Yarışmadan çıkmak istiyor musun?"))&&cik()},className:"px-3 py-1.5 rounded-xl bg-white/10 hover:bg-red-500/40 font-black text-sm"},"✕ Çık")),...k));
 const secSinif="w-full p-3 rounded-2xl bg-white/10 border border-white/20 font-bold text-white outline-none";
 const siraList=(L,vurgu)=>h("div",{className:"space-y-1.5"},L.length?L.slice(0,10).map((o,i)=>h("div",{key:o.id,className:"flex items-center gap-3 p-2.5 rounded-2xl "+(o.id===vurgu?"bg-amber-400/30 border border-amber-300":"bg-white/10")},
   h("span",{className:"w-7 text-center font-black"},i<3?["🥇","🥈","🥉"][i]:i+1),h("span",{className:"flex-1 font-bold truncate"},o.ad,oyun==="halat"?h("span",{className:"ml-1"},o.t?"🔵":"🔴"):null,o.s>=3?h("span",{className:"ml-1 text-xs"},"🔥"+o.s):null),h("span",{className:"font-black text-amber-300"},o.p))):h("p",{className:"text-white/60 text-sm"},"Henüz puan yok."));
 const arena=v=>oyun==="klasik"?null:h("div",{className:"mb-4"},h(SzCyArena,{oyun,sira,n:(soru&&soru.n)||(sonuc&&sonuc.n)||(geri&&geri.n)||10,boss,vurgu:v,vurus}));
 const emojiBar=()=>h("div",{className:"flex justify-center gap-2 mt-4"},SZ_CY_EMOJI.map(em=>h("button",{key:em,onClick:()=>emojiAt(em),className:"sz-cy-emoji w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-2xl active:scale-90 transition"},em)));
 const geriEkran=()=>h("div",{className:"text-center py-10"},h("p",{className:"text-6xl mb-2"},O.em),h("p",{className:"font-black text-white/70"},"Soru "+((geri&&geri.i||0)+1)+"/"+(geri&&geri.n||"")),
   geri&&geri.altin?h("div",{className:"sz-cy-altin mx-auto my-4 max-w-sm p-4 rounded-3xl bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 font-black text-xl",style:{animation:"szCyParla 1s infinite, szCyPop .5s"}},"⭐ ALTIN SORU ⭐",h("p",{className:"text-sm"},"Bu soruda puanlar 2 katı!")):null,
   h("div",{key:geriN,className:"text-[120px] leading-none font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-fuchsia-300 mt-4",style:{animation:"szCyPop .5s"}},geriN>0?geriN:"🚦"),h("p",{className:"font-black text-xl mt-2"},geriN>0?"Hazır ol!":"Başla!"));
 const sonEkran=(vurgu,altKisim)=>{const all=sira||[],kr=all.filter(o=>!o.t).reduce((a,o)=>a+o.p,0),mv=all.filter(o=>o.t).reduce((a,o)=>a+o.p,0),ben=all.findIndex(o=>o.id===vurgu);
  let bas="Yarışma bitti!",em="🏆";
  if(oyun==="ejder"){const ol=boss&&boss.hasar>=boss.max;bas=ol?"Ejderhayı birlikte yendiniz!":"Ejderha kaçtı… bir dahakine!";em=ol?"🐉💀":"🐉💨"}
  else if(oyun==="halat"){bas=kr===mv?"Berabere!":(kr>mv?"🔴 Kırmızı takım":"🔵 Mavi takım")+" kazandı!";em="🪢"}
  else if(mod==="oyuncu"&&ben>=0){em=ben===0?"🏆":ben<3?"🏅":"🎯"}
  return kutu("",szCyKonfeti(h),h("p",{className:"text-center text-6xl",style:{animation:"szCyPop .6s"}},em),h("p",{className:"sz-cy-bitti text-center font-black text-2xl mb-1"},bas),
   mod==="oyuncu"?h("p",{className:"text-center text-lg font-black mb-3 text-amber-300"},ben>=0?(ben+1)+". oldun · "+all[ben].p+" puan · "+all[ben].d+" doğru"+(oyun==="halat"?" · "+((all[ben].t?mv>kr:kr>mv)?"Takımın kazandı! 🎉":kr===mv?"":"Takımın kaybetti"):""):"Katılım için teşekkürler!"):null,
   all.length?h("div",{className:"flex items-end justify-center gap-3 my-5"},[1,0,2].map(i=>all[i]?h("div",{key:i,className:"text-center",style:{animation:"szCyPop "+(0.4+i*.3)+"s"}},h("p",{className:"font-black truncate max-w-[110px]"},all[i].ad),h("div",{className:"w-24 rounded-t-2xl grid place-items-center font-black text-2xl "+(i===0?"h-32 bg-amber-400":i===1?"h-24 bg-slate-300 text-slate-800":"h-20 bg-orange-400")},["🥇","🥈","🥉"][i]),h("p",{className:"text-amber-300 font-black"},all[i].p)):null)):null,
   arena(vurgu),siraList(all,vurgu),altKisim||null,h("button",{onClick:cik,className:"w-full mt-5 p-4 rounded-2xl bg-white/15 font-black"},"Kapat"))};
 if(!mod)return kutu("",
   h("div",{className:"p-5 rounded-3xl bg-white/10 border border-white/20 mb-4"},h("p",{className:"font-black text-xl mb-1"},"🔢 Kodla katıl"),h("p",{className:"text-sm text-white/70 mb-3"},"Öğretmeninin ekranındaki 6 haneli kodu yaz."),
    h("input",{value:gir,onChange:x=>setGir(x.target.value.replace(/\D/g,"").slice(0,6)),inputMode:"numeric",placeholder:"123456",className:"w-full p-4 rounded-2xl bg-white text-slate-900 text-center text-3xl font-black tracking-[0.4em] outline-none"}),
    h("button",{onClick:katil,className:"w-full mt-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 font-black text-lg"},"Katıl ➜")),
   yonetebilir?h("div",{className:"p-5 rounded-3xl bg-white/10 border border-white/20"},h("p",{className:"font-black text-xl mb-1"},"🎮 Oyun başlat"),h("p",{className:"text-sm text-white/70 mb-3"},"Oyunu seç, konuyu seç; öğrenciler telefonlarından katılsın."),
    h("p",{className:"text-xs font-black uppercase text-white/60 mb-2"},"1. Oyun modu"),
    h("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2"},Object.entries(SZ_CY_OYUN).map(([k,o])=>h("button",{key:k,onClick:()=>setKur({...kur,oyun:k}),className:"sz-cy-mod p-3 rounded-2xl bg-gradient-to-br "+o.renk+" text-left transition "+(kur.oyun===k?"ring-4 ring-white scale-[1.03]":"opacity-60 hover:opacity-90")},h("span",{className:"block text-3xl"},o.em),h("span",{className:"block font-black text-sm leading-tight mt-1"},o.ad)))),
    h("p",{className:"text-xs text-white/80 mb-4 p-2.5 rounded-xl bg-black/20"},(SZ_CY_OYUN[kur.oyun]||{}).ac," ⭐ Altın sorular, 🔥 seri bonusları ve 🎁 şans sandıkları her modda var!"),
    h("p",{className:"text-xs font-black uppercase text-white/60 mb-2"},"2. Konu"),
    h("div",{className:"grid grid-cols-2 gap-2"},
     h("select",{value:kur.g,onChange:x=>setKur({...kur,g:+x.target.value,ders:"",konu:""}),className:secSinif},Object.keys(ce).map(g=>h("option",{key:g,value:g,className:"text-slate-900"},g+". sınıf"))),
     h("select",{value:kur.ders,onChange:x=>setKur({...kur,ders:x.target.value,konu:""}),className:secSinif},h("option",{value:"",className:"text-slate-900"},"Ders seç"),dersler.map(d=>h("option",{key:d,value:d,className:"text-slate-900"},d))),
     h("select",{value:kur.konu,onChange:x=>setKur({...kur,konu:x.target.value}),className:secSinif+" col-span-2"},h("option",{value:"",className:"text-slate-900"},"Konu seç"),konular.map(d=>h("option",{key:d,value:d,className:"text-slate-900"},d))),
     h("select",{value:kur.adet,onChange:x=>setKur({...kur,adet:+x.target.value}),className:secSinif},[5,10,15,20].map(a=>h("option",{key:a,value:a,className:"text-slate-900"},a+" soru"))),
     h("select",{value:kur.sure,onChange:x=>setKur({...kur,sure:+x.target.value}),className:secSinif},[10,20,30].map(a=>h("option",{key:a,value:a,className:"text-slate-900"},a+" saniye")))),
    h("button",{disabled:!kur.ders||!kur.konu,onClick:baslatHost,className:"w-full mt-3 p-4 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 font-black text-lg disabled:opacity-40"},"Kod oluştur 🚀")):null,
   hata?h("p",{className:"mt-3 p-3 rounded-2xl bg-red-500/30 font-bold text-sm"},hata):null);
 // HOST ekranları
 if(mod==="host"){const r=R.current;
  if(faz==="lobi")return kutu("",h("div",{className:"text-center p-6 rounded-3xl bg-gradient-to-br "+O.renk+" border border-white/20"},h("p",{className:"text-5xl"},O.em),h("p",{className:"font-black text-2xl"},O.ad),h("p",{className:"text-sm text-white/90 mt-1"},O.ac),
    h("p",{className:"text-white/80 font-bold mt-4"},"Katılım kodu"),h("p",{className:"sz-cy-kod text-6xl sm:text-7xl font-black tracking-[0.2em] my-2 text-white drop-shadow-lg"},kod),
    h("p",{className:"text-sm text-white/80"},"Öğrenciler: Oyunlar › Canlı Yarışma › Kodla katıl"),h("p",{className:"mt-2 text-xs text-white/70"},kur.g+". sınıf · "+kur.ders+" › "+kur.konu+" · "+r.sorular.length+" soru"),!bagli&&h("p",{className:"mt-2 text-xs text-amber-200"},"Bağlanıyor…")),
   h("p",{className:"font-black mt-5 mb-2"},"👥 Katılanlar ("+oyuncu.length+")"),h("div",{className:"flex flex-wrap gap-2 min-h-[48px]"},oyuncu.length?oyuncu.map(o=>{const t=(r.puan[o.id]||{}).t;return h("span",{key:o.id,className:"px-3 py-1.5 rounded-full font-bold text-sm "+(oyun==="halat"?(t?"bg-sky-500/40":"bg-rose-500/40"):"bg-white/15"),style:{animation:"szCyPop .4s"}},(oyun==="halat"?(t?"🔵 ":"🔴 "):"")+o.ad)}):h("p",{className:"text-white/50 text-sm"},"Öğrenciler bekleniyor…")),
   h("button",{disabled:!oyuncu.length,onClick:sonrakiSoru,className:"w-full mt-5 p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 font-black text-lg disabled:opacity-40"},"Oyunu başlat ▶"));
  if(faz==="geri")return kutu("",geriEkran(),arena());
  if(faz==="soru"&&soru)return kutu("",h("div",{className:"flex justify-between items-center mb-3"},h("span",{className:"font-black text-white/70"},"Soru "+(soru.i+1)+"/"+soru.n,soru.altin?h("span",{className:"ml-2 px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 text-xs"},"⭐ ×2"):null),h("span",{className:"sz-cy-sure w-14 h-14 rounded-full bg-white/15 grid place-items-center text-2xl font-black "+(kalan<=5?"text-red-300 animate-pulse":"")},kalan)),
   h("div",{className:"h-2 rounded-full bg-white/10 overflow-hidden mb-3"},h("div",{className:"h-full bg-gradient-to-r from-emerald-400 to-amber-400",style:{width:(kalan/(r.sure||20)*100)+"%",transition:"width .25s linear"}})),
   h("div",{className:"p-5 rounded-3xl bg-white text-slate-900 text-xl sm:text-2xl font-black text-center mb-4"},soru.q),
   h("div",{className:"grid grid-cols-2 gap-2"},soru.opts.map((o,i)=>h("div",{key:i,className:"p-4 rounded-2xl bg-gradient-to-br "+SZ_CY_RENK[i]+" font-black flex items-center gap-2"},h("span",null,SZ_CY_SEK[i]),h("span",null,o)))),
   h("p",{className:"text-center my-4 font-black"},"✋ "+cevapSay+" / "+oyuncu.length+" cevapladı"),arena(),h("button",{onClick:acikla,className:"w-full mt-1 p-3 rounded-2xl bg-white/10 font-black"},"Süreyi bitir ⏭"));
  if(faz==="sonuc"&&sonuc){const top=Math.max(1,...Object.values(sonuc.dag));return kutu("",h("p",{className:"font-black text-white/70 mb-2"},"Soru "+(sonuc.i+1)+"/"+sonuc.n+" · Doğru cevap"),
   h("div",{className:"p-4 rounded-3xl bg-emerald-500/30 border border-emerald-300 font-black text-xl text-center mb-4"},"✅ "+sonuc.dogru),
   h("div",{className:"flex items-end gap-2 h-28 mb-5"},sonuc.opts.map((o,i)=>h("div",{key:i,className:"flex-1 flex flex-col items-center justify-end h-full"},h("span",{className:"font-black text-sm"},sonuc.dag[o]||0),
     h("div",{className:"w-full rounded-t-xl bg-gradient-to-t "+SZ_CY_RENK[i]+(o===sonuc.dogru?"":" opacity-50"),style:{height:Math.max(6,(sonuc.dag[o]||0)/top*100)+"%"}}),h("span",{className:"text-xs mt-1"},SZ_CY_SEK[i])))),
   arena(),h("p",{className:"font-black mb-2"},"📊 Sıralama"),siraList(sira),
   h("button",{onClick:sonrakiSoru,className:"w-full mt-5 p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 font-black text-lg"},sonuc.i+1>=sonuc.n?"Sonuçları göster 🏁":"Sonraki soru ▶"))}
  if(faz==="bitti")return sonEkran(null)}
 // OYUNCU ekranları
 const benS=sira.findIndex(o=>o.id===uid),ben=sira[benS];
 if(faz==="bekle"||faz==="lobi")return kutu("",h("div",{className:"text-center p-8 rounded-3xl bg-gradient-to-br "+(faz==="lobi"?O.renk:"from-white/10 to-white/5")+" border border-white/20"},h("p",{className:"text-6xl mb-3 animate-bounce"},faz==="lobi"?O.em:"📡"),
   h("p",{className:"font-black text-xl"},faz==="lobi"?"Katıldın! "+ad:"Bağlanıyor…"),faz==="lobi"?h("p",{className:"font-black text-lg mt-2"},O.ad):null,h("p",{className:"text-white/85 mt-1 text-sm"},faz==="lobi"?O.ac:"Kod: "+kod),
   faz==="lobi"&&oyun==="halat"&&takim!=null?h("p",{className:"mt-3 inline-block px-4 py-2 rounded-full font-black "+(takim?"bg-sky-500":"bg-rose-500")},takim?"🔵 Mavi takımdasın":"🔴 Kırmızı takımdasın"):null,
   faz==="lobi"?h("p",{className:"text-white/70 mt-3 text-xs"},"Öğretmen başlatınca oyun burada başlayacak."):null,
   hata?h("p",{className:"mt-4 p-3 rounded-2xl bg-red-500/30 font-bold text-sm"},hata):null),faz==="lobi"?emojiBar():null);
 if(faz==="geri")return kutu("",geriEkran());
 if(faz==="soru"&&soru)return kutu("",h("div",{className:"flex justify-between items-center mb-3"},h("span",{className:"font-black text-white/70"},"Soru "+(soru.i+1)+"/"+soru.n,soru.altin?h("span",{className:"ml-2 px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 text-xs"},"⭐ ×2"):null),h("span",{className:"w-12 h-12 rounded-full bg-white/15 grid place-items-center text-xl font-black "+(kalan<=5?"text-red-300 animate-pulse":"")},kalan)),
   h("div",{className:"p-4 rounded-3xl bg-white text-slate-900 text-lg font-black text-center mb-4"},soru.q),
   secim?h("div",{className:"text-center p-8 rounded-3xl bg-white/10"},h("p",{className:"text-5xl mb-2 animate-bounce"},O.em),h("p",{className:"font-black"},"Cevabın gönderildi"),h("p",{className:"text-white/70 text-sm mt-1"},"Seçimin: "+secim)):
   h("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2"},soru.opts.map((o,i)=>h("button",{key:i,disabled:kalan<=0,onClick:()=>cevapla(o),className:"sz-cy-sec p-5 rounded-2xl bg-gradient-to-br "+SZ_CY_RENK[i]+" font-black text-lg flex items-center gap-3 active:scale-95 transition disabled:opacity-40 text-left"},h("span",null,SZ_CY_SEK[i]),h("span",null,o)))));
 if(faz==="sonuc"&&sonuc){const c=(sonuc.cv||{})[uid],oyunMsj=c&&c.dg?{araba:"Arabana nitro! 🔥",roket:"Roketine yakıt doldu! ⛽",ejder:"Ejderhaya kılıç darbesi! ⚔️",halat:"Halatı çektin! 💪",kule:"Kulene yeni kat! 🧱",hazine:"Altınları topladın! 🪙",penalti:"GOOOL! ⚽",klasik:""}[oyun]:c?{penalti:"Kaleci kurtardı! 🧤",ejder:"Ejderha savuşturdu! 🛡️"}[oyun]||"":"";
  return kutu("",h("div",{className:"sz-cy-sonuc text-center p-6 rounded-3xl mb-4 "+(c&&c.dg?"bg-emerald-500/40":"bg-red-500/40"),style:{animation:"szCyPop .5s"}},h("p",{className:"text-5xl mb-2"},c?c.dg?"🎉":"❌":"⌛"),
   h("p",{className:"font-black text-2xl"},c?c.dg?"Doğru! +"+c.pu:"Yanlış":"Süre doldu"),oyunMsj?h("p",{className:"font-black mt-1"},oyunMsj):null,
   c&&c.bon&&c.bon.length?h("div",{className:"flex flex-wrap justify-center gap-1.5 mt-2"},c.bon.map((b,i)=>h("span",{key:i,className:"px-2.5 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-black",style:{animation:"szCyPop "+(0.5+i*.2)+"s"}},b))):null,
   h("p",{className:"mt-2 text-white/80"},"Doğru cevap: "+sonuc.dogru)),
   h("p",{className:"text-center font-black text-lg mb-3"},ben?"Sıran: "+(benS+1)+". · "+ben.p+" puan"+(ben.s>=2?" · 🔥"+ben.s+" seri":""):""),arena(uid),siraList(sira,uid),emojiBar(),h("p",{className:"text-center text-white/60 text-sm mt-4"},"Sonraki soru bekleniyor…"))}
 if(faz==="bitti")return sonEkran(uid,emojiBar());
 return kutu("",h("p",null,"…"))}
