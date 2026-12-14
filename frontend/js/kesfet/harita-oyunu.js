"use strict";
/* Sezan Akademi · kesfet/harita-oyunu.js
   Türkiye Harita Oyunu: keşif, il bul, plaka, bölge, komşu iller, dağ-göl-ova */

/* enlem/boylam -> harita koordinatı (il merkezlerinden uydurulmuş doğrusal dönüşüm) */
const szGeo=(enlem,boylam)=>[Math.round(52.33*boylam-1323.5),Math.round(-61.8*enlem+2777)];

/* [tür, ad, enlem, boylam, bilgi] · tür: d=dağ, g=göl, o=ova */
const SZ_HARITA_YER=[
 ["d","Ağrı Dağı",39.70,44.30,"5137 m ile Türkiye'nin en yüksek dağı. Sönmüş bir volkandır."],
 ["d","Erciyes Dağı",38.53,35.45,"Kayseri'de, 3917 m yüksekliğinde sönmüş volkan. Kayak merkeziyle ünlüdür."],
 ["d","Uludağ",40.07,29.22,"Bursa'da, Marmara Bölgesi'nin en yüksek dağı (2543 m)."],
 ["d","Kaçkar Dağı",40.83,41.16,"Rize'de, Karadeniz Bölgesi'nin en yüksek dağı (3937 m)."],
 ["d","Süphan Dağı",38.93,42.83,"Van Gölü'nün kuzeyinde, 4058 m yüksekliğinde volkanik dağ."],
 ["d","Nemrut Dağı",37.98,38.74,"Adıyaman'da, zirvesindeki dev heykellerle ünlü. UNESCO Dünya Mirası."],
 ["d","Hasan Dağı",38.13,34.17,"Aksaray'da sönmüş volkan. Kapadokya'nın oluşumunda payı var."],
 ["d","Palandöken",39.85,41.27,"Erzurum'un hemen yanında, kış sporlarıyla ünlü dağ."],
 ["d","Kaz Dağları",39.70,26.85,"Balıkesir-Çanakkale arasında, oksijeni bol ormanlarıyla ünlü (İda Dağı)."],
 ["d","Aladağlar",37.83,35.15,"Toros Dağları'nın en yüksek kesimlerinden, Niğde-Kayseri-Adana arasında."],
 ["d","Ilgaz Dağı",41.08,33.73,"Kastamonu-Çankırı arasında, milli parkıyla ünlü."],
 ["d","Cudi Dağı",37.38,42.45,"Şırnak'ta. Nuh'un gemisinin indiği yer olarak da anılır."],
 ["g","Van Gölü",38.63,42.90,"Türkiye'nin en büyük gölü. Suyu sodalıdır, inci kefali yaşar."],
 ["g","Tuz Gölü",38.83,33.33,"Türkiye'nin ikinci büyük gölü. Ülkenin tuzunun büyük kısmı buradan çıkar."],
 ["g","Beyşehir Gölü",37.75,31.55,"Konya'da, Türkiye'nin en büyük tatlı su gölü."],
 ["g","Eğirdir Gölü",38.05,30.87,"Isparta'da, Göller Yöresi'nin ünlü tatlı su gölü."],
 ["g","Burdur Gölü",37.73,30.17,"Göller Yöresi'nde, tuzlu (acı) sulu bir göl."],
 ["g","İznik Gölü",40.43,29.53,"Bursa'da, Marmara Bölgesi'nin en büyük gölü."],
 ["g","Sapanca Gölü",40.72,30.27,"Sakarya'da, içme suyu kaynağı olan tatlı su gölü."],
 ["g","Kuş Gölü (Manyas)",40.20,27.97,"Balıkesir'de. Kıyısındaki Kuş Cenneti'ne yüzlerce kuş türü gelir."],
 ["g","Çıldır Gölü",41.03,43.23,"Ardahan-Kars arasında. Kışın donar, üstünde atlı kızak yapılır."],
 ["g","Hazar Gölü",38.48,39.42,"Elazığ'da, Dicle Nehri'nin kaynağına yakın tektonik göl."],
 ["g","Atatürk Barajı",37.48,38.32,"Fırat Nehri üzerinde, Türkiye'nin en büyük baraj gölü."],
 ["g","Salda Gölü",37.55,29.68,"Burdur'da, beyaz kumsalı ve turkuaz suyuyla 'Türkiye'nin Maldivleri'."],
 ["o","Çukurova",36.95,35.35,"Adana'da, Türkiye'nin en verimli ovası. Pamuk ve narenciye yetişir."],
 ["o","Konya Ovası",37.85,32.75,"Türkiye'nin en geniş ovası, 'tahıl ambarı'."],
 ["o","Harran Ovası",36.90,39.00,"Şanlıurfa'da, GAP sulamasıyla pamuk üretiminin merkezi oldu."],
 ["o","Bafra Ovası",41.60,35.95,"Samsun'da, Kızılırmak'ın taşıdığı alüvyonlarla oluşmuş delta ovası."],
 ["o","Çarşamba Ovası",41.20,36.72,"Samsun'da, Yeşilırmak'ın oluşturduğu delta ovası."],
 ["o","Ergene Ovası",41.20,27.10,"Trakya'da, ayçiçeği ve buğday tarlalarıyla ünlü."],
 ["o","Gediz Ovası",38.60,27.90,"Manisa'da, üzüm bağlarıyla ünlü verimli ova."],
 ["o","Erzurum-Pasinler Ovası",39.95,41.65,"Doğu Anadolu'nun yüksek ovalarından, hayvancılık yaygın."]
];
const SZ_YER_TUR={d:["⛰️","Dağ","#fbbf24"],g:["💧","Göl","#38bdf8"],o:["🌾","Ova","#a3e635"]};

const SZ_HARITA_MOD=[
 ["kesfet","🔍","Keşfet","İllere dokun, bilgilerini öğren","from-sky-600/40"],
 ["il","📍","İli Bul","Sorulan ili haritada bul","from-emerald-600/40"],
 ["plaka","🚗","Plaka Oyunu","Plakadan ili, ilden plakayı bil","from-amber-600/40"],
 ["bolge","🗺️","Bölgeler","Bu il hangi bölgede?","from-fuchsia-600/40"],
 ["komsu","🤝","Komşu İller","Sorulan ilin komşusunu seç","from-teal-600/40"],
 ["yer","⛰️","Dağ, Göl, Ova","Yeryüzü şekillerini bul","from-rose-600/40"]
];
const SZ_HARITA_KUTU=[10,135,1030,465];
const szHrtKarisik=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const szHrtIl=p=>SZ_ILLER.find(x=>x[0]===p);
const szHrtSes=t=>{try{He[t]()}catch{}};
const szHrtSayi=n=>Number(n).toLocaleString("tr-TR");

/* soru üretici · her soru: {tip, metin, ...} */
function szHrtSorular(mod){
 const iller=szHrtKarisik(SZ_ILLER),S=[];
 if(mod==="il")iller.slice(0,10).forEach(x=>S.push({tip:"dokun",metin:x[1]+" ilini bul",dogru:[x[0]]}));
 if(mod==="plaka")iller.slice(0,10).forEach((x,i)=>{
  if(i%2===0)S.push({tip:"dokun",metin:"Plakası "+String(x[0]).padStart(2,"0")+" olan ili bul",dogru:[x[0]]});
  else{const yanlis=szHrtKarisik(SZ_ILLER.filter(y=>y[0]!==x[0])).slice(0,3).map(y=>y[0]);
   S.push({tip:"secim",metin:"Parlayan ilin ("+x[1]+") plakası kaç?",vurgu:x[0],secenek:szHrtKarisik([x[0],...yanlis]).map(v=>[v,String(v).padStart(2,"0")]),dogru:x[0]})}});
 if(mod==="bolge")iller.slice(0,10).forEach(x=>S.push({tip:"secim",metin:x[1]+" hangi bölgede?",vurgu:x[0],secenek:SZ_BOLGE.map((b,i)=>[i,b[0]]),dogru:x[2]}));
 if(mod==="komsu")iller.filter(x=>x[7].length>=2).slice(0,10).forEach(x=>S.push({tip:"dokun",metin:x[1]+" ilinin bir komşusunu bul",vurgu:x[0],dogru:x[7]}));
 if(mod==="yer")szHrtKarisik(SZ_HARITA_YER.map((y,i)=>i)).slice(0,10).forEach((yi,i)=>{const y=SZ_HARITA_YER[yi];
  if(i%2===0)S.push({tip:"isaret",metin:y[1]+" nerede? İşaretlerden birine dokun",dogru:yi});
  else{const diger=SZ_HARITA_YER.map((v,j)=>j).filter(j=>j!==yi),ayni=[...szHrtKarisik(diger.filter(j=>SZ_HARITA_YER[j][0]===y[0])),...szHrtKarisik(diger.filter(j=>SZ_HARITA_YER[j][0]!==y[0]))].slice(0,3);
   S.push({tip:"secim",metin:"Parlayan "+SZ_YER_TUR[y[0]][1].toLowerCase()+" hangisi?",yerVurgu:yi,secenek:szHrtKarisik([yi,...ayni]).map(j=>[j,SZ_HARITA_YER[j][1]]),dogru:yi})}});
 return S}

/* SVG Türkiye haritası · yakınlaştırma + sürükleme */
function SzTrHarita({renk,onIl,vurgu,isaretler,onIsaret,etiket}){
 const h=e.createElement,[kutu,setKutu]=z(SZ_HARITA_KUTU),ref=oe(null),surukle=oe(null);
 const olcek=SZ_HARITA_KUTU[2]/kutu[2];
 const yakin=(k,mx,my)=>setKutu(b=>{const w=Math.min(SZ_HARITA_KUTU[2],Math.max(SZ_HARITA_KUTU[2]/6,b[2]/k)),hh=w*SZ_HARITA_KUTU[3]/SZ_HARITA_KUTU[2];
  const cx=mx==null?b[0]+b[2]/2:mx,cy=my==null?b[1]+b[3]/2:my;return sinir([cx-w/2,cy-hh/2,w,hh])});
 const sinir=b=>{const B=SZ_HARITA_KUTU;return[Math.min(Math.max(b[0],B[0]),B[0]+B[2]-b[2]),Math.min(Math.max(b[1],B[1]),B[1]+B[3]-b[3]),b[2],b[3]]};
 const ptr=ev=>{const r=ref.current.getBoundingClientRect();return[kutu[0]+(ev.clientX-r.left)/r.width*kutu[2],kutu[1]+(ev.clientY-r.top)/r.height*kutu[3]]};
 const asagi=ev=>{surukle.current={x:ev.clientX,y:ev.clientY,k:kutu,oynadi:!1}};
 const hareket=ev=>{const s=surukle.current;if(!s)return;const dx=ev.clientX-s.x,dy=ev.clientY-s.y;if(Math.abs(dx)+Math.abs(dy)>6)s.oynadi=!0;
  if(s.oynadi&&kutu[2]<SZ_HARITA_KUTU[2]){const r=ref.current.getBoundingClientRect();setKutu(sinir([s.k[0]-dx/r.width*s.k[2],s.k[1]-dy/r.height*s.k[3],s.k[2],s.k[3]]))}};
 const yukari=()=>{setTimeout(()=>{surukle.current=null},0)};
 const tikla=fn=>ev=>{if(surukle.current&&surukle.current.oynadi)return;fn(ev)};
 const sw=1/olcek;
 return h("div",{className:"sz-hrt relative rounded-3xl bg-gradient-to-b from-sky-950 to-slate-950 border border-white/10 overflow-hidden select-none"},
  h("svg",{ref,viewBox:kutu.join(" "),className:"w-full block touch-none",style:{aspectRatio:SZ_HARITA_KUTU[2]+"/"+SZ_HARITA_KUTU[3],cursor:olcek>1?"grab":"pointer"},
   onPointerDown:asagi,onPointerMove:hareket,onPointerUp:yukari,onPointerLeave:yukari,
   onWheel:ev=>{const[mx,my]=ptr(ev);yakin(ev.deltaY<0?1.3:1/1.3,mx,my)}},
   SZ_ILLER.map(x=>h("path",{key:x[0],"data-il":x[0],d:x[8],fill:renk(x[0]),stroke:vurgu===x[0]?"#fff":"#0b1222",strokeWidth:(vurgu===x[0]?2.5:.8)*sw,
    className:"sz-hrt-il transition-colors duration-300"+(vurgu===x[0]?" sz-hrt-vurgu":""),onClick:onIl?tikla(()=>onIl(x[0])):void 0})),
   etiket&&SZ_ILLER.map(x=>h("text",{key:"t"+x[0],x:x[3],y:x[4],textAnchor:"middle",dominantBaseline:"middle",pointerEvents:"none",
    style:{fontSize:(olcek>=2?11:9)*sw*Math.min(olcek,2.2)+"px",fontWeight:800,fill:"#fff",paintOrder:"stroke",stroke:"#0b1222",strokeWidth:2.5*sw+"px"}},olcek>=2?x[1]:x[0])),
   (isaretler||[]).map(m=>{const[x,y]=szGeo(m.y[2],m.y[3]),t=SZ_YER_TUR[m.y[0]],r=(m.vurgu?32:21)/Math.pow(olcek,.75);
    return h("g",{key:"m"+m.i,"data-yer":m.i,transform:`translate(${x},${y})`,onClick:onIsaret?tikla(()=>onIsaret(m.i)):void 0,style:{cursor:onIsaret?"pointer":"default"}},
     h("circle",{r:r*1.25,fill:"transparent"}),
     h("circle",{r,fill:m.renk||t[2],stroke:"#0b1222",strokeWidth:2*sw,className:m.vurgu?"sz-hrt-vurgu":""}),
     h("text",{textAnchor:"middle",dominantBaseline:"central",style:{fontSize:r*1.1+"px"},pointerEvents:"none"},t[0]),
     m.ad&&h("text",{y:r*1.9,textAnchor:"middle",pointerEvents:"none",style:{fontSize:Math.max(14*sw,r*.75)+"px",fontWeight:800,fill:"#fff",paintOrder:"stroke",stroke:"#0b1222",strokeWidth:3*sw+"px"}},m.y[1]))})),
  h("div",{className:"flex items-center gap-1.5 px-2 py-1.5 border-t border-white/10 bg-black/30"},
   h("p",{className:"flex-1 text-[10px] text-white/50 font-bold"},olcek>1?"Sürükleyerek gez":"Küçük illeri görmek için yakınlaştır"),
   olcek>1&&h("button",{"aria-label":"Sıfırla",onClick:()=>setKutu(SZ_HARITA_KUTU),className:"w-9 h-9 rounded-xl bg-white/10 border border-white/20 text-sm"},"⟲"),
   h("button",{"aria-label":"Uzaklaştır",onClick:()=>yakin(1/1.6),className:"w-9 h-9 rounded-xl bg-white/10 border border-white/20 font-black text-lg"},"−"),
   h("button",{"aria-label":"Yakınlaştır",onClick:()=>yakin(1.6),className:"w-9 h-9 rounded-xl bg-white/10 border border-white/20 font-black text-lg"},"+")))}

function SzHaritaOyunu({u,onPuan,onKapat}){
 const h=e.createElement,anah="sz_harita_"+(u&&u.id||"misafir");
 const [mod,setMod]=z(null),[S,setS]=z([]),[i,setI]=z(0),[dogru,setDogru]=z(0),[geri,setGeri]=z(null),[secIl,setSecIl]=z(null),
  [bolgeRenk,setBolgeRenk]=z(!0),[yerGoster,setYerGoster]=z(!1),[etiket,setEtiket]=z(!0),[bitti,setBitti]=z(!1);
 const rekor=(()=>{try{return JSON.parse(localStorage.getItem(anah))||{}}catch{return{}}})();
 const basla=m=>{setMod(m);setI(0);setDogru(0);setGeri(null);setSecIl(null);setBitti(!1);if(m!=="kesfet")setS(szHrtSorular(m));szHrtSes("click")};
 const s=S[i];
 const cevapla=(deger,ilAd)=>{if(geri||!s)return;const ok=Array.isArray(s.dogru)?s.dogru.includes(deger):s.dogru===deger;
  szHrtSes(ok?"correct":"wrong");if(ok)setDogru(d=>d+1);setGeri({ok,deger,ilAd});
  setTimeout(()=>{setGeri(null);if(i+1>=S.length){bitir(dogru+(ok?1:0))}else setI(i+1)},ok?900:2000)};
 const bitir=d=>{setBitti(!0);szHrtSes("reveal");const r={...rekor};if(!r[mod]||d>r[mod])r[mod]=d;try{localStorage.setItem(anah,JSON.stringify(r))}catch{}
  if(d>0&&onPuan)onPuan(d*5);try{szOlay(u&&u.id,"harita",{d})}catch{}};
 const ust=(baslik,geriFn)=>h("div",{className:"sticky top-0 z-10 flex items-center gap-3 px-4 py-3 bg-[#060a16]/95 border-b border-white/10"},
  h("button",{onClick:geriFn,className:"w-10 h-10 rounded-xl bg-white/10 font-black","aria-label":"Geri"},"←"),
  h("p",{className:"flex-1 font-black text-lg"},baslik),
  mod&&mod!=="kesfet"&&!bitti&&h("span",{className:"text-xs font-black text-white/70"},(i+1)+"/"+S.length+" · ✅ "+dogru));
 const kap="fixed inset-0 z-[130] bg-[#060a16] text-white overflow-y-auto";

 /* menü */
 if(!mod)return h("div",{className:kap+" sz-harita"},ust("🗺️ Türkiye Harita Oyunu",onKapat),
  h("div",{className:"max-w-2xl mx-auto p-4"},
   h(SzTrHarita,{renk:p=>SZ_BOLGE[szHrtIl(p)[2]][1]+"cc"}),
   h("div",{className:"flex flex-wrap gap-1.5 mt-3"},SZ_BOLGE.map(b=>h("span",{key:b[0],className:"text-[10px] font-black px-2 py-1 rounded-lg",style:{background:b[1]+"33",color:b[1]}},b[0]))),
   h("div",{className:"grid grid-cols-2 gap-3 mt-4"},SZ_HARITA_MOD.map(m=>h("button",{key:m[0],"data-mod":m[0],onClick:()=>basla(m[0]),
    className:`p-4 rounded-3xl border border-white/10 bg-gradient-to-br ${m[4]} to-slate-900 text-left hover:scale-[1.02] transition-all`},
    h("div",{className:"text-3xl"},m[1]),h("p",{className:"font-black mt-1"},m[2]),h("p",{className:"text-[11px] text-white/60"},m[3]),
    m[0]!=="kesfet"&&rekor[m[0]]!=null&&h("p",{className:"text-[10px] font-black text-amber-300 mt-1"},"🏆 Rekor: "+rekor[m[0]]+"/10"))))));

 /* keşif modu */
 if(mod==="kesfet"){const x=secIl&&szHrtIl(secIl);
  return h("div",{className:kap+" sz-harita"},ust("🔍 Keşfet",()=>setMod(null)),
   h("div",{className:"max-w-2xl mx-auto p-4"},
    h("div",{className:"flex flex-wrap gap-2 mb-3"},
     [[bolgeRenk,setBolgeRenk,"🎨 Bölge renkleri"],[etiket,setEtiket,"🔢 Plaka / ad"],[yerGoster,setYerGoster,"⛰️ Dağ, göl, ova"]].map(([v,f,t])=>
      h("button",{key:t,onClick:()=>f(!v),className:`px-3 py-2 rounded-xl text-xs font-black ${v?"bg-indigo-600":"bg-white/10 text-white/60"}`},t))),
    h(SzTrHarita,{renk:p=>p===secIl?"#fde047":bolgeRenk?SZ_BOLGE[szHrtIl(p)[2]][1]+"bb":"#334155",vurgu:secIl,etiket,
     onIl:p=>{setSecIl(p);szHrtSes("click")},isaretler:yerGoster?SZ_HARITA_YER.map((y,i)=>({y,i,ad:!0})):null,
     onIsaret:k=>{setSecIl(null);setGeri({yer:k})}}),
    geri&&geri.yer!=null?(()=>{const y=SZ_HARITA_YER[geri.yer];return h("div",{className:"sz-hrt-bilgi mt-3 p-4 rounded-2xl bg-slate-900 border border-white/10"},
      h("p",{className:"font-black text-lg"},SZ_YER_TUR[y[0]][0]+" "+y[1]),h("p",{className:"text-[10px] font-black uppercase text-white/50"},SZ_YER_TUR[y[0]][1]),
      h("p",{className:"text-sm text-white/80 mt-2"},y[4]))})():
    x?h("div",{className:"sz-hrt-bilgi mt-3 p-4 rounded-2xl bg-slate-900 border border-white/10"},
     h("div",{className:"flex items-center gap-3"},h("span",{className:"px-2.5 py-1.5 rounded-lg bg-white text-black font-black text-sm border-l-8 border-blue-700"},"TR "+String(x[0]).padStart(2,"0")),
      h("p",{className:"font-black text-xl flex-1"},x[1])),
     h("div",{className:"grid grid-cols-3 gap-2 mt-3 text-center"},
      [["Bölge",SZ_BOLGE[x[2]][0]],["Nüfus",szHrtSayi(x[5])],["Yüzölçümü",szHrtSayi(x[6])+" km²"]].map(([a,b])=>h("div",{key:a,className:"p-2 rounded-xl bg-white/5"},h("p",{className:"text-[10px] text-white/50 font-black uppercase"},a),h("p",{className:"text-xs font-black mt-0.5"},b)))),
     h("p",{className:"text-[11px] font-black text-white/50 uppercase mt-3 mb-1"},"Komşu iller ("+x[7].length+")"),
     h("div",{className:"flex flex-wrap gap-1.5"},x[7].map(k=>h("button",{key:k,onClick:()=>setSecIl(k),className:"px-2 py-1 rounded-lg bg-white/10 text-xs font-bold"},szHrtIl(k)[1]))),
     SZ_HARITA_YER.filter(y=>{const[gx,gy]=szGeo(y[2],y[3]);return Math.hypot(gx-x[3],gy-x[4])<35}).length>0&&
      h("p",{className:"text-[11px] text-white/60 mt-3"},"Yakınında: "+SZ_HARITA_YER.filter(y=>{const[gx,gy]=szGeo(y[2],y[3]);return Math.hypot(gx-x[3],gy-x[4])<35}).map(y=>SZ_YER_TUR[y[0]][0]+" "+y[1]).join(", ")))
    :h("p",{className:"text-center text-sm text-white/50 mt-4"},"👆 Bir ile dokun, bilgilerini gör. "+SZ_ILLER.length+" il seni bekliyor!")))}

 /* bitiş ekranı */
 if(bitti){const m=SZ_HARITA_MOD.find(v=>v[0]===mod);
  return h("div",{className:kap+" sz-harita"},ust(m[1]+" "+m[2],()=>setMod(null)),
   h("div",{className:"max-w-md mx-auto p-6 text-center sz-hrt-son"},
    h("div",{className:"text-7xl mt-6"},dogru>=9?"🏆":dogru>=6?"🎉":"💪"),
    h("p",{className:"text-4xl font-black mt-3"},dogru+"/"+S.length),
    h("p",{className:"text-white/70 mt-2"},dogru>=9?"Harika! Haritayı avucunun içi gibi biliyorsun.":dogru>=6?"Çok iyi! Biraz daha pratikle usta olursun.":"Güzel başlangıç! Keşfet modunda illeri tanıyıp tekrar dene."),
    dogru>0&&h("p",{className:"mt-3 text-amber-300 font-black"},"+"+dogru*5+" puan"),
    h("div",{className:"flex gap-3 mt-6"},h("button",{onClick:()=>basla(mod),className:"flex-1 py-3 rounded-2xl bg-indigo-600 font-black"},"🔁 Tekrar"),
     h("button",{onClick:()=>setMod(null),className:"flex-1 py-3 rounded-2xl bg-white/10 font-black"},"Modlar"))))}

 /* oyun ekranı */
 const vurguIl=s.vurgu,dogruIller=Array.isArray(s.dogru)?s.dogru:[];
 const renk=p=>{if(geri){if(s.tip==="dokun"&&dogruIller.includes(p)&&(!geri.ok||geri.deger===p))return geri.ok?"#22c55e":"#22c55e";
   if(s.tip==="dokun"&&!geri.ok&&p===geri.deger)return"#ef4444"}
  if(p===vurguIl)return"#fde047";if(mod==="bolge")return"#334155";return"#3b4a63"};
 const isaretler=mod==="yer"?SZ_HARITA_YER.map((y,k)=>({y,i:k,vurgu:s.yerVurgu===k||(geri&&k===s.dogru&&s.tip==="isaret"),
  renk:geri&&s.tip==="isaret"?(k===s.dogru?"#22c55e":k===geri.deger?"#ef4444":void 0):s.yerVurgu===k?"#fde047":void 0,
  ad:geri&&s.tip==="isaret"&&(k===s.dogru||k===geri.deger)})):null;
 return h("div",{className:kap+" sz-harita"},ust((SZ_HARITA_MOD.find(v=>v[0]===mod)||[])[2],()=>setMod(null)),
  h("div",{className:"max-w-2xl mx-auto p-4"},
   h("div",{className:"h-1.5 rounded-full bg-white/10 overflow-hidden mb-3"},h("div",{className:"h-full bg-emerald-400 transition-all",style:{width:i/S.length*100+"%"}})),
   h("p",{className:"sz-hrt-soru text-center text-xl font-black mb-3 min-h-[3.5rem] flex items-center justify-center"},s.metin),
   h(SzTrHarita,{renk,vurgu:vurguIl,onIl:s.tip==="dokun"?p=>cevapla(p,szHrtIl(p)[1]):null,isaretler,onIsaret:s.tip==="isaret"?k=>cevapla(k):null,etiket:mod==="komsu"&&!1}),
   s.tip==="secim"&&h("div",{className:`grid ${s.secenek.length>4?"grid-cols-2":"grid-cols-2"} gap-2 mt-3`},s.secenek.map(([v,t])=>
    h("button",{key:v,"data-cevap":v,onClick:()=>cevapla(v),disabled:!!geri,
     className:`py-3 px-2 rounded-2xl font-black text-sm border ${geri?(v===s.dogru?"bg-emerald-600 border-emerald-400":v===geri.deger?"bg-rose-600 border-rose-400":"bg-white/5 border-white/10 opacity-60"):"bg-white/10 border-white/15 hover:bg-white/20"}`},t))),
   h("div",{className:"min-h-[3rem] mt-3 text-center"},geri&&h("p",{className:`sz-hrt-geri font-black ${geri.ok?"text-emerald-300":"text-rose-300"}`},
    geri.ok?"✅ Doğru!"+(mod==="komsu"&&geri.ilAd?" "+geri.ilAd+" komşu.":""):
    "❌ "+(s.tip==="dokun"?(geri.ilAd?"Burası "+geri.ilAd+". ":"")+(mod==="komsu"?"Komşular yeşille gösterildi.":"Doğrusu yeşil olan."):
     s.tip==="isaret"?"Bu "+SZ_HARITA_YER[geri.deger][1]+". Doğrusu yeşil olan.":
     "Doğrusu: "+(s.secenek.find(o=>o[0]===s.dogru)||[])[1])))))}
