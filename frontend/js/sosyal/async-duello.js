// Sıra Sende Düellosu: sen oyna, arkadaşın sonra aynı 5 soruyu oynasın. Davet ve sonuç mesajla gider.
// Davet: [sz-duello]|id|gonderenId|gonderenAd|tohum|sinif|dogru|sure
// Sonuç: [sz-duello-sonuc]|id|cevaplayanAd|dogru|sure|davetEdenAd|dogru|sure
const szMulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function szDuelloSorular(tohum,g){const o=Math.random;Math.random=szMulberry(tohum);try{return szOyunSoru(g,5)}finally{Math.random=o}}
const szDlTemiz=s=>String(s||"").replace(/\|/g," ").slice(0,40);
const szDlOku=uid=>{try{return JSON.parse(localStorage.getItem("sz_aduello_"+uid))||{}}catch{return{}}};
const szDlYaz=(uid,o)=>{try{localStorage.setItem("sz_aduello_"+uid,JSON.stringify(o))}catch{}};
const szDlCoz=b=>{const p=String(b||"").split("|");if(p[0]==="[sz-duello]")return{tur:"davet",id:p[1],from:p[2],ad:p[3],tohum:+p[4],g:+p[5],d:+p[6],s:+p[7]};
 if(p[0]==="[sz-duello-sonuc]")return{tur:"sonuc",id:p[1],ad:p[2],d:+p[3],s:+p[4],ad2:p[5],d2:+p[6],s2:+p[7]};return null};
const szDlKazanan=(d1,s1,d2,s2)=>d1>d2||d1===d2&&s1<s2?1:d1===d2&&s1===s2?0:2;
async function szDlGonder(from,to,body){if(!A)throw new Error("Bağlantı yok");const{error}=await A.from("messages").insert({from_id:from,to_id:to,body});if(error)throw error}

// Ortak oyun ekranı: 5 soru, süre tutulur
function SzDuelloOyna({sorular,baslik,onBitti}){const h=e.createElement,[i,setI]=z(0),[sec,setSec]=z(null),[dogru,setDogru]=z(0),bas=oe(Date.now()),[gecen,setGecen]=z(0);
 te(()=>{const t=setInterval(()=>setGecen(Math.floor((Date.now()-bas.current)/1000)),500);return()=>clearInterval(t)},[]);
 const Q=sorular[i];
 const cevap=o=>{if(sec!=null)return;const dg=o===Q.a;setSec(o);szOySes(dg?"correct":"wrong");try{szKayit(window.__szUid,{ders:Q.ders,konu:Q.konu,dogru:dg,soru:Q.q})}catch{}const yeni=dogru+(dg?1:0);setDogru(yeni);
  setTimeout(()=>{if(i>=sorular.length-1){onBitti({dogru:yeni,sure:Math.max(1,Math.round((Date.now()-bas.current)/1000))});return}setI(i+1);setSec(null)},dg?650:1200)};
 if(!Q)return h("p",{className:"text-center text-white/60 p-10"},"Sorular hazırlanamadı.");
 return h("div",{className:"p-4 max-w-md mx-auto space-y-4"},
  h("div",{className:"flex items-center justify-between text-xs font-black"},h("span",{className:"text-amber-300"},baslik+" · "+(i+1)+"/"+sorular.length),h("span",{className:"px-2 py-1 rounded-lg bg-white/10"},"⏱️ "+gecen+" sn")),
  h("div",{className:"flex gap-1"},sorular.map((_,k)=>h("div",{key:k,className:"flex-1 h-2 rounded-full "+(k<i?"bg-emerald-400":k===i?"bg-amber-400":"bg-white/10")}))),
  h("div",{className:"p-5 rounded-[1.75rem] bg-gradient-to-br from-rose-700/30 to-indigo-900/40 border border-rose-400/30"},h("p",{className:"text-[10px] text-rose-200 font-black uppercase"},Q.ders),h("p",{className:"font-black text-lg mt-1 sz-dl-soru"},Q.q)),
  h("div",{className:"grid gap-2"},Q.opts.map((o,k)=>h("button",{key:k,"data-dl-sec":k,disabled:sec!=null,onClick:()=>cevap(o),className:"p-4 rounded-2xl border-2 text-left font-bold "+(sec!=null&&o===Q.a?"bg-emerald-500/40 border-emerald-300":sec===o?"bg-rose-600/40 border-rose-300":"bg-white/5 border-white/15")},o))))}

const szDlSar=(baslik,onKapat,c)=>{const h=e.createElement;return h("div",{className:"fixed inset-0 z-[135] bg-[#070b19] text-white overflow-y-auto sz-aduello"},
 h("div",{className:"flex items-center gap-3 p-4 border-b border-white/10"},h("button",{onClick:onKapat,"data-dl":"kapat",className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),h("h2",{className:"font-black text-lg"},baslik)),c)};

// Oyun menüsünden: arkadaş seç, oyna, davet gönder
function SzSiraSendeDuello({u,onPuan,onKapat,arkadaslar}){const h=e.createElement,uid=u&&u.id;
 const[rakip,setRakip]=z(null),[faz,setFaz]=z("sec"),[sor,setSor]=z(null),[tohum]=z(()=>1+Math.floor(Math.random()*2e9)),[sonuc,setSonuc]=z(null),[hata,setHata]=z("");
 const g=szOySinif(u),L=arkadaslar||[];
 const basla=r=>{setRakip(r);setSor(szDuelloSorular(tohum,g));setFaz("oyna");szOySes("click")};
 const bitti=async r=>{setSonuc(r);setFaz("gonder");const id=Date.now().toString(36)+tohum.toString(36).slice(0,4);
  try{await szDlGonder(uid,rakip.id,["[sz-duello]",id,uid,szDlTemiz(u.name),tohum,g,r.dogru,r.sure].join("|"));const o=szDlOku(uid);o[id]={rol:"davet",rakip:rakip.name,d:r.dogru,s:r.sure,t:Date.now()};szDlYaz(uid,o);onPuan&&onPuan(5);try{szOlay(uid,"duelloDavet")}catch{}setFaz("tamam")}
  catch(x){setHata("Gönderilemedi: "+(x&&x.message||"bağlantı yok"));setFaz("tamam")}};
 if(faz==="oyna")return szDlSar("⚔️ "+rakip.name+" için oyna",onKapat,h(SzDuelloOyna,{sorular:sor,baslik:"Senin turun",onBitti:bitti}));
 if(faz==="gonder"||faz==="tamam")return szDlSar("⚔️ Sıra Sende Düellosu",onKapat,h("div",{className:"p-5 max-w-md mx-auto text-center space-y-4"},
  h("div",{className:"text-6xl"},hata?"⚠️":faz==="gonder"?"📨":"✅"),h("p",{className:"text-2xl font-black"},sonuc.dogru+"/5 doğru · "+sonuc.sure+" sn"),
  h("p",{"data-dl-durum":hata?"hata":faz,className:"text-sm "+(hata?"text-rose-300":"text-white/70")},hata||(faz==="gonder"?"Davet gönderiliyor…":"Davet "+rakip.name+" adlı arkadaşına gitti! O da aynı soruları oynayınca sonucu mesajlarında göreceksin. +5 puan")),
  h("button",{onClick:onKapat,className:"w-full py-4 rounded-2xl font-black bg-white/10"},"Tamam")));
 return szDlSar("⚔️ Sıra Sende Düellosu",onKapat,h("div",{className:"p-4 max-w-md mx-auto space-y-3"},
  h("div",{className:"p-5 rounded-[1.75rem] bg-gradient-to-br from-rose-700/30 to-indigo-900/40 border border-rose-400/30 text-center"},h("div",{className:"text-5xl"},"⚔️"),h("p",{className:"font-black text-lg mt-1"},"Aynı anda olmak zorunda değilsiniz!"),
   h("p",{className:"text-xs text-white/70 mt-1"},"Önce sen 5 soruyu çöz. Arkadaşına mesajla davet gider, o da müsait olunca aynı soruları çözer. Çok doğru yapan, eşitlikte hızlı olan kazanır.")),
  h("p",{className:"text-xs font-black text-white/50 uppercase"},"Arkadaşını seç"),
  L.length?L.map(a=>h("button",{key:a.id,"data-dl-rakip":a.id,onClick:()=>basla(a),className:"w-full flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 text-left"},
   h("span",{className:"w-2.5 h-2.5 rounded-full "+(a.on?"bg-emerald-400":"bg-white/20")}),h("span",{className:"font-black flex-1"},a.name),h("span",{className:"text-xs font-black text-rose-200"},"Meydan oku ➜")))
   :h("p",{className:"text-sm text-white/50 text-center p-6 rounded-2xl bg-white/5"},"Henüz arkadaşın yok. Arkadaş sekmesinden arkadaş ekleyince burada görünecek.")))}

// Sohbet balonundaki kart
function SzDuelloKart({b}){const h=e.createElement,x=szDlCoz(b),ben=window.__szUid,[,yenile]=z(0);
 te(()=>{const f=()=>yenile(v=>v+1);window.addEventListener("sz-duello-guncel",f);return()=>window.removeEventListener("sz-duello-guncel",f)},[]);
 te(()=>{if(ben&&x&&x.tur==="sonuc")window.dispatchEvent(new CustomEvent("sz-duello-sonuc-gor",{detail:x}))},[x&&x.id]);
 if(!x)return b;
 if(x.tur==="davet"){const oyn=ben&&szDlOku(ben)[x.id];
  if(x.from===ben)return h("div",{className:"sz-dl-kart"},h("p",{className:"font-black"},"⚔️ Düello daveti gönderdin"),h("p",{className:"text-[11px] opacity-80"},"Senin skorun: "+x.d+"/5 · "+x.s+" sn. Arkadaşının oynaması bekleniyor."));
  return h("div",{className:"sz-dl-kart space-y-1.5"},h("p",{className:"font-black"},"⚔️ "+x.ad+" seni düelloya çağırdı!"),h("p",{className:"text-[11px] opacity-80"},"5 soru. Onun skoru gizli, bitirince göreceksin."),
   oyn?h("p",{className:"text-[11px] font-black text-emerald-300"},"✅ Oynadın: "+oyn.d+"/5"):h("button",{"data-dl-oyna":x.id,onClick:()=>window.dispatchEvent(new CustomEvent("sz-duello-ac",{detail:x})),className:"w-full py-2 rounded-xl font-black text-xs bg-rose-500"},"Oyna ⚔️"))}
 const k=szDlKazanan(x.d,x.s,x.d2,x.s2);
 return h("div",{className:"sz-dl-kart space-y-1"},h("p",{className:"font-black"},"🏁 Düello sonucu"),
  h("p",{className:"text-[11px]"},x.ad+": "+x.d+"/5 · "+x.s+" sn"),h("p",{className:"text-[11px]"},x.ad2+": "+x.d2+"/5 · "+x.s2+" sn"),
  h("p",{className:"text-xs font-black text-amber-300"},k===0?"🤝 Berabere!":"🏆 Kazanan: "+(k===1?x.ad:x.ad2)))}
const szDuelloMesaj=b=>e.createElement(SzDuelloKart,{b});

// Kök katman: davet edilen kişi burada oynar; davet edenin kazanma ödülü burada verilir
function SzDuelloKatman({u,onPuan}){const h=e.createElement,uid=u&&u.id,[dv,setDv]=z(null),[sor,setSor]=z(null),[son,setSon]=z(null),[hata,setHata]=z("");
 te(()=>{window.__szUid=uid;
  const ac=ev=>{const x=ev.detail;if(!uid||szDlOku(uid)[x.id])return;setDv(x);setSor(szDuelloSorular(x.tohum,x.g));setSon(null);setHata("")};
  const gor=ev=>{const x=ev.detail,o=szDlOku(uid),k=o[x.id];if(!k||k.rol!=="davet"||k.odul)return;const w=szDlKazanan(x.d2,x.s2,x.d,x.s);k.odul=1;szDlYaz(uid,o);
   if(w===1){onPuan&&onPuan(15);try{szOlay(uid,"duelloKazan")}catch{}}else if(w===0)onPuan&&onPuan(8)};
  window.addEventListener("sz-duello-ac",ac);window.addEventListener("sz-duello-sonuc-gor",gor);return()=>{window.removeEventListener("sz-duello-ac",ac);window.removeEventListener("sz-duello-sonuc-gor",gor)}},[uid]);
 if(!dv)return null;
 const kapat=()=>{setDv(null);setSor(null)};
 const bitti=async r=>{const w=szDlKazanan(r.dogru,r.sure,dv.d,dv.s),o=szDlOku(uid);o[dv.id]={rol:"cevap",d:r.dogru,s:r.sure,t:Date.now()};szDlYaz(uid,o);
  setSon({...r,w});window.dispatchEvent(new Event("sz-duello-guncel"));onPuan&&onPuan(w===1?15:w===0?8:5);try{szOlay(uid,"duelloOyna");w===1&&szOlay(uid,"duelloKazan")}catch{}
  try{await szDlGonder(uid,dv.from,["[sz-duello-sonuc]",dv.id,szDlTemiz(u.name),r.dogru,r.sure,szDlTemiz(dv.ad),dv.d,dv.s].join("|"))}catch(x){setHata("Sonuç arkadaşına gönderilemedi.")}};
 if(!son)return szDlSar("⚔️ "+dv.ad+" ile düello",kapat,h(SzDuelloOyna,{sorular:sor,baslik:"Senin turun",onBitti:bitti}));
 return szDlSar("⚔️ Düello sonucu",kapat,h("div",{className:"p-5 max-w-md mx-auto text-center space-y-4"},
  h("div",{className:"text-7xl"},son.w===1?"🏆":son.w===0?"🤝":"💪"),h("p",{"data-dl-sonuc":son.w,className:"text-2xl font-black"},son.w===1?"Kazandın!":son.w===0?"Berabere!":dv.ad+" kazandı"),
  h("div",{className:"grid grid-cols-2 gap-2"},h("div",{className:"p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/30"},h("p",{className:"text-[10px] font-black text-white/60"},"SEN"),h("p",{className:"text-2xl font-black"},son.dogru+"/5"),h("p",{className:"text-xs text-white/60"},son.sure+" sn")),
   h("div",{className:"p-4 rounded-2xl bg-rose-500/15 border border-rose-400/30"},h("p",{className:"text-[10px] font-black text-white/60"},szDlTemiz(dv.ad).toLocaleUpperCase("tr-TR")),h("p",{className:"text-2xl font-black"},dv.d+"/5"),h("p",{className:"text-xs text-white/60"},dv.s+" sn"))),
  h("p",{className:"text-xs text-white/60"},"+"+(son.w===1?15:son.w===0?8:5)+" puan"+(hata?" · "+hata:" · Sonuç arkadaşına mesajla gitti.")),
  h("button",{onClick:kapat,className:"w-full py-4 rounded-2xl font-black bg-white/10"},"Tamam")))}
