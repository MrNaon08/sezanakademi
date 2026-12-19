"use strict";
/* Sezan Akademi · ogrenme/gorunum.js
   Görünüm ayarları (cihaza kaydedilir): açık/koyu tema, yazı boyu, gece filtresi, soruları otomatik sesli okuma.
   Sesli soru okuma butonu (SzSoruSes) ve ana sayfadaki Çalışma Merkezi kartı. */
/* Okuma cetveli: parmağın / farenin olduğu satırı aydınlatır, gerisini karartır */
let szCetvelDin=null;function szCetvel(ac){let c=document.getElementById("sz-cetvel");if(ac&&!c){c=document.createElement("div");c.id="sz-cetvel";c.setAttribute("aria-hidden","true");document.body.appendChild(c);
  szCetvelDin=ev=>{const t=ev.touches&&ev.touches[0],y=t?t.clientY:ev.clientY;if(y!=null){const el=document.getElementById("sz-cetvel");el&&(el.style.top=Math.max(0,y-el.offsetHeight/2)+"px")}};
  window.addEventListener("pointermove",szCetvelDin,{passive:!0});window.addEventListener("touchmove",szCetvelDin,{passive:!0})}
 else if(!ac&&c){c.remove();szCetvelDin&&(window.removeEventListener("pointermove",szCetvelDin),window.removeEventListener("touchmove",szCetvelDin),szCetvelDin=null)}}
const szGorOku=()=>{try{return JSON.parse(localStorage.getItem("sz_gorunum"))||{}}catch{return{}}};
function szGorUygula(o){o=o||szGorOku();const H=document.documentElement;H.classList.toggle("sz-acik",o.tema==="acik");H.classList.toggle("sz-yazi-b",o.yazi==="b");H.classList.toggle("sz-yazi-cb",o.yazi==="cb");H.classList.toggle("sz-font-okuma",o.font==="okuma");H.classList.toggle("sz-font-disleksi",o.font==="disleksi");H.classList.toggle("sz-satir-genis",!!o.satir);H.classList.toggle("sz-harf-genis",!!o.harf);H.classList.toggle("sz-az-hareket",!!o.hareket);szCetvel(!!o.cetvel);
 let f=document.getElementById("sz-gece");if(o.gece&&!f){f=document.createElement("div");f.id="sz-gece";f.className="sz-gece-filtre";document.body.appendChild(f)}else if(!o.gece&&f)f.remove();
 const m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content",o.tema==="acik"?"#f1f5f9":"#070b19")}
try{szGorUygula()}catch{}
const szGorYaz=o=>{try{localStorage.setItem("sz_gorunum",JSON.stringify(o))}catch{}szGorUygula(o);window.dispatchEvent(new Event("sz-gorunum"))};

function SzGorunumAyar({u}){const h=e.createElement,[o,setO]=z(szGorOku()),g=parseInt(u&&u.grade)||9;
 const deg=(k,v)=>{const y={...o,[k]:v};setO(y);szGorYaz(y);try{He.click()}catch{}};
 const oto=o.oto==null?g<=3:o.oto;
 const sec=(k,v,t)=>h("button",{key:v,"data-gor":k+"-"+v,onClick:()=>deg(k,v),className:`flex-1 py-2.5 rounded-xl text-xs font-black border ${(o[k]||(k==="tema"?"koyu":"n"))===v?"bg-indigo-600 border-indigo-400 text-white":"bg-white/5 border-white/10"}`},t);
 const anahtar=(k,v,t,alt)=>h("div",{className:"flex items-center justify-between gap-3 mt-3"},h("div",null,h("p",{className:"text-sm font-black"},t),h("p",{className:"text-[11px] text-white/50"},alt)),
  h("button",{"data-gor":k,onClick:()=>deg(k,!v),className:"w-14 h-8 shrink-0 rounded-full p-1 transition "+(v?"bg-emerald-500":"bg-white/15")},h("div",{className:"w-6 h-6 rounded-full bg-white transition "+(v?"translate-x-6":"")})));
 return h("div",{className:"sz-gorunum bg-slate-900/80 border border-white/10 rounded-2xl p-4 mb-4"},
  h("p",{className:"font-black text-sm"},"🎨 Görünüm ve okuma"),h("p",{className:"text-[11px] text-white/50 mb-3"},"Bu ayarlar bu cihaza kaydedilir."),
  h("p",{className:"text-[11px] font-black text-white/60 mb-1.5"},"Tema"),h("div",{className:"flex gap-2"},sec("tema","koyu","🌙 Koyu"),sec("tema","acik","☀️ Açık")),
  h("p",{className:"text-[11px] font-black text-white/60 mt-3 mb-1.5"},"Yazı boyu"),h("div",{className:"flex gap-2"},sec("yazi","n","A Normal"),sec("yazi","b","A+ Büyük"),sec("yazi","cb","A++ Çok büyük")),
  anahtar("gece",!!o.gece,"🌅 Gece modu","Ekrana sıcak bir renk verir, akşam gözü daha az yorar."),
  anahtar("oto",oto,"🔊 Soruları otomatik sesli oku","Her soru açıldığında soru ve şıklar okunur."),
  h("p",{className:"text-[11px] font-black text-white/60 mt-4 mb-1.5"},"📖 Okuma kolaylığı · Yazı tipi"),h("div",{className:"flex gap-2"},sec("font","n","Normal"),sec("font","okuma","Okuma dostu"),sec("font","disleksi","Disleksi dostu")),
  h("p",{className:"sz-onizle text-sm mt-2 p-3 rounded-xl bg-white/5 text-white/80"},"Örnek: Ağaçların gölgesinde şarkı söyleyen çocuklar, ılık rüzgârı hissetti."),
  anahtar("satir",!!o.satir,"↕️ Geniş satır aralığı","Satırlar birbirinden ayrışır, okurken satır kaçmaz."),
  anahtar("harf",!!o.harf,"↔️ Geniş harf aralığı","Harfler ve kelimeler arasında daha fazla boşluk."),
  anahtar("cetvel",!!o.cetvel,"📏 Okuma cetveli","Parmağının olduğu satırı aydınlatır, gerisini karartır."),
  anahtar("hareket",!!o.hareket,"🐢 Hareketleri azalt","Animasyonları kapatır; dikkat dağılmaz, göz yorulmaz."))}

/* soru ekranındaki sesli okuma butonu */
const szSoruOkunacak=(q,opts)=>q+(opts&&opts.length?". Şıklar: "+opts.map((x,i)=>"ABCD"[i]+", "+x).join(". "):"");
function SzSoruSes({metin,secenek,ders,grade}){const h=e.createElement,[okuyor,setOkuyor]=z(!1),dil=/ingilizce|english/i.test(ders||"")?"en-US":"tr-TR";
 const oku=()=>{try{const S=window.speechSynthesis;if(!S)return;S.cancel();const ut=new SpeechSynthesisUtterance(szSoruOkunacak(metin,secenek));ut.lang=dil;ut.rate=(parseInt(grade)||9)<=3?.85:.95;ut.onend=()=>setOkuyor(!1);ut.onerror=()=>setOkuyor(!1);setOkuyor(!0);S.speak(ut)}catch{}};
 te(()=>{const o=szGorOku(),oto=o.oto==null?(parseInt(grade)||9)<=3:o.oto;let t;if(oto)t=setTimeout(oku,350);return()=>{clearTimeout(t);try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}},[metin]);
 if(!("speechSynthesis"in window))return null;
 return h("button",{type:"button","data-soru-ses":"1","aria-label":"Soruyu sesli oku",onClick:x=>{x.stopPropagation();okuyor?(window.speechSynthesis.cancel(),setOkuyor(!1)):oku()},
  className:`ml-2 align-middle inline-flex items-center justify-center w-9 h-9 rounded-full text-base ${okuyor?"bg-sky-500 animate-pulse":"bg-white/10"}`},okuyor?"⏹":"🔊")}

/* ana sayfa: Çalışma Merkezi (deneme sınavı + konu haritası) */
function SzCalismaMerkezi({u,onPuan,onBasla}){const h=e.createElement,[ac,setAc]=z(null);if(!u||u.isSpecial)return null;
 const son=szDnmOku(u.id)[0];
 return h("div",{className:"sz-calisma mb-6 grid grid-cols-2 gap-3"},
  ac==="deneme"&&h(SzDenemeSinavi,{u,onPuan,onKapat:()=>setAc(null)}),ac==="harita"&&h(SzKonuHaritasi,{u,onBasla,onKapat:()=>setAc(null)}),
  h("button",{"data-cm":"deneme",onClick:()=>setAc("deneme"),className:"p-4 rounded-3xl border border-blue-400/40 bg-gradient-to-br from-blue-600/30 to-slate-900 text-left hover:scale-[1.02] transition-all"},
   h("div",{className:"text-3xl"},"📝"),h("p",{className:"font-black mt-1"},"Deneme Sınavı"),h("p",{className:"text-[10px] text-white/60"},son?"Son: "+son.net+" net":"Süreli sınav, net ve puan")),
  h("button",{"data-cm":"harita",onClick:()=>setAc("harita"),className:"p-4 rounded-3xl border border-indigo-400/40 bg-gradient-to-br from-indigo-600/30 to-slate-900 text-left hover:scale-[1.02] transition-all"},
   h("div",{className:"text-3xl"},"🧭"),h("p",{className:"font-black mt-1"},"Konu Haritası"),h("p",{className:"text-[10px] text-white/60"},"Hangi konuda ustasın?")))}
