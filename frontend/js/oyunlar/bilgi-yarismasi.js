// 12 basamaklı bilgi yarışması: jokerler (%50, seyirci, telefon), barajlar, çekilme
const szOySinif=u=>Math.min(8,Math.max(1,parseInt(u&&u.grade)||5));
// Sınıfın derslerinden karışık n soru (müfredattan)
function szOyunSoru(g,n){const D=Object.keys(ce[g]||{});if(!D.length)return[];const R=[],gor=new Set;
 for(let t=0;t<n*4&&R.length<n;t++){const d=D[Math.floor(Math.random()*D.length)];const s=szDnmSoru(g,d,1)[0];if(s&&!gor.has(s.q)){gor.add(s.q);R.push(s)}}
 return R}
const SZ_MIL_ODUL=[2,4,6,10,15,20,30,40,55,70,90,120],SZ_MIL_BARAJ=[3,7];
const szMilOku=uid=>{try{return JSON.parse(localStorage.getItem("sz_milyoner_"+uid))||{oyun:0,enIyi:0,toplam:0}}catch{return{oyun:0,enIyi:0,toplam:0}}};

function SzBilgiYarismasi({u,onPuan,onKapat}){
 const h=e.createElement,uid=u&&u.id,g=szOySinif(u),sure0=g<=3?45:30;
 const[faz,setFaz]=z("giris"),[S,setS]=z([]),[i,setI]=z(0),[sec,setSec]=z(null),[durum,setDurum]=z(null),[gizli,setGizli]=z([]),
  [joker,setJoker]=z({yari:1,seyirci:1,telefon:1}),[seyirci,setSeyirci]=z(null),[telefon,setTelefon]=z(null),[kalan,setKalan]=z(sure0),[kazanc,setKazanc]=z(0),[kayit,setKayit]=z(()=>szMilOku(uid));
 const zam=oe(null);
 const basla=()=>{const a=szOyunSoru(Math.max(1,g-1),4),b=szOyunSoru(g,8);const L=[...a,...b];if(L.length<12)while(L.length<12&&b.length)L.push(b[L.length%b.length]);
  setS(L.slice(0,12));setI(0);setSec(null);setDurum(null);setGizli([]);setJoker({yari:1,seyirci:1,telefon:1});setSeyirci(null);setTelefon(null);setKalan(sure0);setKazanc(0);setFaz("oyun");szOySes("click")};
 const baraj=k=>{let b=0;SZ_MIL_BARAJ.forEach(x=>{if(k>x)b=SZ_MIL_ODUL[x]});return b};
 const bitir=(p,tam)=>{setKazanc(p);setFaz("son");const k=szMilOku(uid);k.oyun++;k.toplam+=p;k.enIyi=Math.max(k.enIyi,tam?12:i);try{localStorage.setItem("sz_milyoner_"+uid,JSON.stringify(k))}catch{}setKayit(k);
  p>0&&onPuan&&onPuan(p);try{szOlay(uid,"milyoner");tam&&szOlay(uid,"milyonerTam")}catch{}};
 te(()=>{if(faz!=="oyun"||durum)return;if(kalan<=0){cevapla(null);return}zam.current=setTimeout(()=>setKalan(x=>x-1),1000);return()=>clearTimeout(zam.current)},[faz,kalan,durum]);
 const Q=S[i];
 function cevapla(o){if(durum||!Q)return;setSec(o);setDurum("bekle");szOySes("click");
  setTimeout(()=>{const dg=o===Q.a;setDurum(dg?"dogru":"yanlis");szOySes(dg?"correct":"wrong");try{szKayit(uid,{ders:Q.ders,konu:Q.konu,dogru:dg,soru:Q.q})}catch{}
   setTimeout(()=>{if(!dg){bitir(baraj(i),!1);return}if(i===11){bitir(SZ_MIL_ODUL[11],!0);return}
    setI(i+1);setSec(null);setDurum(null);setGizli([]);setSeyirci(null);setTelefon(null);setKalan(sure0)},dg?1100:1700)},1100)}
 const jYari=()=>{if(!joker.yari||durum)return;const yan=szDnmKar(Q.opts.filter(o=>o!==Q.a)).slice(0,2);setGizli(yan);setJoker(j=>({...j,yari:0}));szOySes("reveal")};
 const jSeyirci=()=>{if(!joker.seyirci||durum)return;const acik=Q.opts.filter(o=>!gizli.includes(o)),dg=Math.max(35,75-i*4)+Math.floor(Math.random()*15);let kal=100-dg;const r={};
  const yan=acik.filter(o=>o!==Q.a);yan.forEach((o,k)=>{const v=k===yan.length-1?kal:Math.floor(Math.random()*kal);r[o]=v;kal-=v});r[Q.a]=dg;setSeyirci(r);setJoker(j=>({...j,seyirci:0}));szOySes("reveal")};
 const jTelefon=()=>{if(!joker.telefon||durum)return;const acik=Q.opts.filter(o=>!gizli.includes(o)),dogruMu=Math.random()<Math.max(.55,.92-i*.035),yan=acik.filter(o=>o!==Q.a);
  const t=dogruMu||!yan.length?Q.a:yan[Math.floor(Math.random()*yan.length)],em=dogruMu?60+Math.floor(Math.random()*35):40+Math.floor(Math.random()*30);
  setTelefon({t,em});setJoker(j=>({...j,telefon:0}));szOySes("reveal")};
 const ust=h("div",{className:"flex items-center gap-3 p-4 border-b border-white/10 sticky top-0 bg-[#070b19]/95 backdrop-blur z-10"},
  h("button",{onClick:onKapat,"data-mil":"kapat",className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),h("h2",{className:"font-black text-lg"},"💰 Bilgi Yarışması"));
 let govde;
 if(faz==="giris")govde=h("div",{className:"p-5 space-y-4 max-w-md mx-auto"},
  h("div",{className:"p-6 rounded-[2rem] text-center bg-gradient-to-br from-amber-500/30 via-violet-800/30 to-indigo-900/40 border border-amber-400/40"},
   h("div",{className:"text-6xl"},"💰"),h("p",{className:"text-2xl font-black mt-2"},"12 soru, 120 puan!"),h("p",{className:"text-sm text-white/70 mt-1"},"Sorular gittikçe zorlaşır. 4. ve 8. sorular baraj: buraya kadar kazandığın puan güvende.")),
  h("div",{className:"grid grid-cols-3 gap-2 text-center text-xs"},[["✂️","%50","İki yanlışı siler"],["👥","Seyirci","Seyirci oylaması"],["📞","Telefon","Arkadaşına sor"]].map(([em,a,b])=>h("div",{key:a,className:"p-3 rounded-2xl bg-white/5 border border-white/10"},h("div",{className:"text-2xl"},em),h("p",{className:"font-black"},a),h("p",{className:"text-[10px] text-white/50"},b)))),
  h("p",{className:"text-xs text-white/50 text-center"},"Her soruya "+sure0+" saniye. İstersen çekilip kazandığını alabilirsin."),
  kayit.oyun>0&&h("p",{className:"text-xs text-center text-amber-200"},"🏅 En iyi: "+kayit.enIyi+". basamak · "+kayit.oyun+" oyun · toplam "+kayit.toplam+" puan"),
  h("button",{onClick:basla,"data-mil":"basla",className:"w-full py-4 rounded-2xl font-black text-lg bg-gradient-to-r from-amber-500 to-orange-600 text-white"},"Yarışmaya başla 🎬"));
 else if(faz==="oyun"&&Q){const opsR=(o,k)=>{const giz=gizli.includes(o);let c="bg-indigo-950/80 border-indigo-400/40";
   if(sec===o&&durum==="bekle")c="bg-amber-500/40 border-amber-300";if(durum==="dogru"||durum==="yanlis"){if(o===Q.a)c="bg-emerald-500/50 border-emerald-300";else if(o===sec)c="bg-rose-600/50 border-rose-300"}
   return h("button",{key:o+k,disabled:giz||!!durum,"data-mil-sec":k,onClick:()=>cevapla(o),className:"p-3 rounded-2xl border-2 text-left font-bold text-sm transition-all "+c+(giz?" opacity-0":"")},h("span",{className:"text-amber-300 font-black mr-2"},"ABCD"[k]+":"),o)};
  govde=h("div",{className:"p-4 space-y-4 max-w-md mx-auto"},
   h("div",{className:"flex gap-1"},SZ_MIL_ODUL.map((p,k)=>h("div",{key:k,title:p+" puan",className:"flex-1 h-2 rounded-full "+(k<i?"bg-emerald-400":k===i?"bg-amber-400 animate-pulse":SZ_MIL_BARAJ.includes(k)?"bg-sky-600/40":"bg-white/10")}))),
   h("div",{className:"flex items-center justify-between text-xs"},h("span",{className:"font-black text-amber-300"},(i+1)+". soru · "+SZ_MIL_ODUL[i]+" puan"+(SZ_MIL_BARAJ.includes(i)?" · BARAJ":"")),
    h("span",{className:"font-black px-2 py-1 rounded-lg "+(kalan<=10?"bg-rose-600/50 text-white":"bg-white/10")},"⏱️ "+kalan)),
   h("div",{className:"p-5 rounded-[1.75rem] bg-gradient-to-br from-indigo-900/60 to-violet-900/40 border border-indigo-400/40"},h("p",{className:"text-[10px] text-indigo-200 font-black uppercase mb-1"},Q.ders),h("p",{className:"font-black text-lg leading-snug"},Q.q)),
   h("div",{className:"grid gap-2"},Q.opts.map(opsR)),
   seyirci&&h("div",{className:"p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1"},h("p",{className:"text-[11px] font-black text-white/60"},"👥 Seyirci oyları"),
    Q.opts.map((o,k)=>h("div",{key:k,className:"flex items-center gap-2 text-xs"},h("span",{className:"w-5 font-black"},"ABCD"[k]),h("div",{className:"flex-1 h-3 rounded-full bg-white/10 overflow-hidden"},h("div",{className:"h-full bg-sky-400",style:{width:(seyirci[o]||0)+"%"}})),h("span",{className:"w-9 text-right"},"%"+(seyirci[o]||0))))),
   telefon&&h("div",{className:"p-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-sm"},"📞 Arkadaşın: “Bence cevap ",h("b",null,"ABCD"[Q.opts.indexOf(telefon.t)]+") "+telefon.t),". %"+telefon.em+" eminim.”"),
   h("div",{className:"grid grid-cols-4 gap-2"},
    [["yari","✂️ %50",jYari],["seyirci","👥",jSeyirci],["telefon","📞",jTelefon]].map(([k,t,f])=>h("button",{key:k,"data-mil-j":k,disabled:!joker[k]||!!durum,onClick:f,className:"py-3 rounded-2xl font-black text-sm bg-violet-600/40 border border-violet-300/40 disabled:opacity-30"},t)),
    h("button",{"data-mil":"cekil",disabled:!!durum||i===0,onClick:()=>bitir(i>0?SZ_MIL_ODUL[i-1]:0,!1),className:"py-3 rounded-2xl font-black text-xs bg-white/10 disabled:opacity-30"},"🏳️ Çekil")))}
 else if(faz==="son")govde=h("div",{className:"p-5 space-y-4 max-w-md mx-auto text-center"},
  h("div",{className:"p-6 rounded-[2rem] bg-gradient-to-br from-amber-500/30 to-violet-800/30 border border-amber-400/40"},h("div",{className:"text-6xl"},kazanc>=120?"🏆":kazanc>0?"🎉":"💪"),
   h("p",{className:"text-3xl font-black mt-2","data-mil-son":kazanc},"+"+kazanc+" puan"),h("p",{className:"text-sm text-white/70 mt-1"},kazanc>=120?"Tüm basamakları geçtin, şampiyon!":kazanc>0?"Güzel yarıştın!":"Bu sefer olmadı, bir daha dene!")),
  Q&&durum==="yanlis"&&h("div",{className:"p-4 rounded-2xl bg-white/5 border border-white/10 text-left text-sm"},h("p",{className:"font-black"},"Doğru cevap: "+Q.a),Q.ex&&h("p",{className:"text-white/60 text-xs mt-1"},Q.ex)),
  h("div",{className:"grid grid-cols-2 gap-2"},h("button",{onClick:basla,"data-mil":"tekrar",className:"py-4 rounded-2xl font-black bg-gradient-to-r from-amber-500 to-orange-600"},"🔁 Tekrar"),h("button",{onClick:onKapat,className:"py-4 rounded-2xl font-black bg-white/10"},"Çık")));
 return h("div",{className:"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-milyoner"},ust,govde)}
