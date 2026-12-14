// Hikâye modu: macera haritası, her bölümün kapısı o dersten 3 soruyla açılır (2 doğru yeter)
const SZ_HIKAYE=[
 {id:"ada",em:"🏝️",ad:"Bilgi Adası'nın Hazinesi",renk:"from-cyan-700/40 via-teal-800/30 to-amber-700/30",ozet:"Eski bir harita seni kayıp hazineye götürüyor. Her kapıda bir bilmece seni bekliyor!",
  bolum:[
   ["⛵","Kıyıya Çıkış","mat","Teknen sabah sisinde adaya yanaşıyor. Kumda yarı gömülü bir sandık var; kilidinde rakamlar dönüyor. Doğru sayıları bulursan sandık açılacak!"],
   ["🌴","Konuşan Palmiyeler","turk","Palmiyelerin yaprakları fısıldıyor: 'Kelimeleri doğru kullanan geçer.' Yapraklar arasında yazılar beliriyor."],
   ["🦜","Papağanın Sorusu","ing","Renkli bir papağan omzuna konuyor ve sadece İngilizce konuşuyor. Ona doğru cevap verirsen yolu gösterecek."],
   ["🌋","Duman Tüten Dağ","fen","Dağın eteğinde sıcak buhar yükseliyor. Bir bilim insanının bıraktığı notlar, güvenli yolu bulmanın formülünü veriyor."],
   ["🗿","Taş Heykeller","sos","Dev taş heykeller eski bir uygarlığın izlerini taşıyor. Geçmişi bilen, kapıdan geçebilir."],
   ["🌉","Sallanan Köprü","mat","Köprünün tahtalarında sayılar yazılı. Yanlış tahtaya basmamak için hesabını iyi yapmalısın!"],
   ["🦇","Yankı Mağarası","fen","Mağara karanlık; ses ve ışık hakkında bildiklerin sana fener olacak."],
   ["📜","Kayıp Parşömen","turk","Yerde eski bir parşömen buluyorsun. Eksik kelimeleri tamamlarsan haritanın son parçası görünecek."],
   ["🧭","Pusulanın Sırrı","sos","Pusula garip davranıyor. Yönleri ve haritaları iyi bilen, doğru patikayı seçebilir."],
   ["💎","Hazine Odası","karisik","Son kapı! Bütün öğrendiklerin bir araya geliyor. Hazineye sadece bir adım kaldı!"]]},
 {id:"zaman",em:"⏳",ad:"Zaman Makinesi",renk:"from-violet-700/40 via-indigo-800/30 to-fuchsia-700/30",ozet:"Okulun bodrumundaki eski makine çalıştı! Geri dönmek için her çağda bir görevi tamamlamalısın.",
  bolum:[
   ["⚙️","Makine Çalışıyor","fen","Dişliler dönüyor, ışıklar yanıp sönüyor. Makineyi dengede tutmak için enerji hakkında bildiklerini kullan!"],
   ["🦖","Dinozorlar Çağı","fen","Kocaman ayak izleri! Fosiller ve canlılar hakkında bilgin seni dinozorlardan koruyacak."],
   ["🏺","Mısır Piramitleri","mat","Piramidin girişinde şekiller ve sayılar var. Hesaplar doğruysa taş kapı kayıyor."],
   ["🏛️","Antik Kütüphane","turk","Rafları sonsuz bir kütüphane. Doğru kitabı bulmak için kelimelerin anlamını bilmelisin."],
   ["🐎","İpek Yolu","sos","Kervanlar ipek ve baharat taşıyor. Ticaret yollarını ve kültürleri bilen yolcu kervana katılır."],
   ["🏰","Şövalye Kalesi","ing","Kale muhafızı yabancı bir dilde konuşuyor: 'Answer me, traveler!'"],
   ["🔭","Gökyüzü Gözlemevi","fen","Bir gökbilimci yıldızları inceliyor. Uzay hakkındaki sorularını cevaplarsan sana zaman taşını verecek."],
   ["🇹🇷","Kurtuluş Yılları","sos","Cumhuriyet'in kuruluş yıllarına geldin. Tarihimizi bilmek bu kapının anahtarı."],
   ["🚀","Gelecek Şehri","mat","Uçan arabalar ve robotlar! Şehrin kapısındaki robot sadece doğru hesaplara güveniyor."],
   ["🏠","Eve Dönüş","karisik","Makineyi son kez çalıştırmalısın. Bütün yolculuğun bilgisiyle evine dön!"]]}];
const SZ_HK_DERS={mat:/Mat/i,turk:/Türk/i,ing:/İngiliz|Ingiliz/i,fen:/Fen|Hayat/i,sos:/Sosyal|Hayat|İnkılap/i};
function szHkDers(g,tur){const D=Object.keys(ce[g]||{});if(!D.length)return null;const r=SZ_HK_DERS[tur],b=r&&D.filter(d=>r.test(d));
 if(b&&b.length)return b[0];const C=D.filter(d=>!/Din/.test(d)),K=C.length?C:D;return K[Math.floor(Math.random()*K.length)]}
const szHkOku=uid=>{try{return JSON.parse(localStorage.getItem("sz_hikaye_"+uid))||{}}catch{return{}}};
const szHkYaz=(uid,o)=>{try{localStorage.setItem("sz_hikaye_"+uid,JSON.stringify(o))}catch{}};

function SzHikayeModu({u,onPuan,onKapat}){
 const h=e.createElement,uid=u&&u.id||"misafir",g=szOySinif(u);
 const[ilerleme,setIlerleme]=z(()=>szHkOku(uid)),[hk,setHk]=z(null),[acik,setAcik]=z(null),[S,setS]=z(null),[si,setSi]=z(0),[cev,setCev]=z([]),[sec,setSec]=z(null);
 const H=hk&&SZ_HIKAYE.find(x=>x.id===hk),gecen=H?(ilerleme[H.id]||0):0;
 const kapiAc=k=>{const B=H.bolum[k];let L;if(B[2]==="karisik")L=szOyunSoru(g,3);else{const d=szHkDers(g,B[2]);L=d?szDnmSoru(g,d,3):[]}
  if(L.length<3)L=[...L,...szOyunSoru(g,3-L.length)];setS(L);setSi(0);setCev([]);setSec(null);szOySes("reveal")};
 const cevapla=o=>{if(sec!=null)return;const Q=S[si],dg=o===Q.a;setSec(o);szOySes(dg?"correct":"wrong");try{szKayit(u&&u.id,{ders:Q.ders,konu:Q.konu,dogru:dg,soru:Q.q})}catch{}
  setTimeout(()=>{const c=[...cev,dg];setCev(c);setSec(null);if(si<S.length-1){setSi(si+1);return}
   if(c.filter(Boolean).length>=2&&acik===gecen){const o2=szHkOku(uid);o2[H.id]=gecen+1;szHkYaz(uid,o2);setIlerleme(o2);const son=gecen+1===H.bolum.length;
    onPuan&&onPuan(son?50:10);try{szOlay(u&&u.id,"hikayeBolum");son&&szOlay(u&&u.id,"hikayeBitir")}catch{}}
   setSi(S.length)},dg?800:1400)};
 const ust=(t,geri)=>h("div",{className:"flex items-center gap-3 p-4 border-b border-white/10 sticky top-0 bg-[#070b19]/95 backdrop-blur z-10"},h("button",{onClick:geri,"data-hk":"geri",className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),h("h2",{className:"font-black text-lg"},t));
 const sar=c=>h("div",{className:"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-hikaye"},c);
 // Hikâye seçimi
 if(!H)return sar(h(e.Fragment,null,ust("📖 Hikâye Modu",onKapat),
  h("div",{className:"p-4 max-w-md mx-auto space-y-3"},h("p",{className:"text-sm text-white/60 text-center"},"Bir macera seç. Her bölümün kapısını açmak için 3 sorudan en az 2'sini bil!"),
   SZ_HIKAYE.map(x=>{const n=ilerleme[x.id]||0;return h("button",{key:x.id,"data-hk-sec":x.id,onClick:()=>{setHk(x.id);setAcik(null);szOySes("click")},className:"w-full text-left p-5 rounded-[1.75rem] border border-white/15 bg-gradient-to-br "+x.renk},
    h("div",{className:"flex items-center gap-3"},h("div",{className:"text-5xl"},x.em),h("div",{className:"flex-1"},h("p",{className:"font-black text-lg"},x.ad),h("p",{className:"text-xs text-white/70"},x.ozet))),
    h("div",{className:"mt-3 h-2 rounded-full bg-black/30 overflow-hidden"},h("div",{className:"h-full bg-amber-400",style:{width:n*10+"%"}})),
    h("p",{className:"text-[11px] font-black text-amber-200 mt-1"},n>=x.bolum.length?"🏆 Tamamlandı!":n+"/"+x.bolum.length+" bölüm"))}))));
 // Bölüm ekranı
 if(acik!=null){const B=H.bolum[acik],Q=S&&S[si],bitti=S&&si>=S.length,dogru=cev.filter(Boolean).length,gecti=bitti&&dogru>=2,tekrar=acik<gecen;
  let ic;
  if(!S)ic=h("div",{className:"space-y-4"},h("div",{className:"p-5 rounded-[1.75rem] bg-gradient-to-br "+H.renk+" border border-white/15"},h("div",{className:"text-6xl text-center sz-hk-yuz"},B[0]),
    h("p",{className:"text-[11px] font-black text-amber-200 uppercase mt-2"},(acik+1)+". bölüm"),h("p",{className:"text-2xl font-black"},B[1]),h("p",{className:"text-sm text-white/80 mt-2 leading-relaxed"},B[3])),
   h("button",{"data-hk":"kapi",onClick:()=>kapiAc(acik),className:"w-full py-4 rounded-2xl font-black text-lg bg-gradient-to-r from-amber-500 to-orange-600"},tekrar?"🔁 Kapıyı yeniden aç":"🚪 Kapıyı açmayı dene"));
  else if(!bitti)ic=h("div",{className:"space-y-4"},h("div",{className:"flex justify-center gap-2"},S.map((_,k)=>h("div",{key:k,className:"w-3 h-3 rounded-full "+(k<cev.length?(cev[k]?"bg-emerald-400":"bg-rose-500"):k===si?"bg-amber-400":"bg-white/20")}))),
   h("div",{className:"p-5 rounded-[1.75rem] bg-white/5 border border-white/10"},h("p",{className:"text-[10px] font-black text-white/50 uppercase"},"🔐 Kapı bilmecesi "+(si+1)+"/3 · "+Q.ders),h("p",{className:"font-black text-lg mt-1"},Q.q)),
   h("div",{className:"grid gap-2"},Q.opts.map((o,k)=>h("button",{key:k,"data-hk-sec-o":k,disabled:sec!=null,onClick:()=>cevapla(o),className:"p-4 rounded-2xl border-2 text-left font-bold "+(sec!=null&&o===Q.a?"bg-emerald-500/40 border-emerald-300":sec===o?"bg-rose-600/40 border-rose-300":"bg-white/5 border-white/15")},o))));
  else ic=h("div",{className:"space-y-4 text-center"},h("div",{className:"text-7xl "+(gecti?"sz-hk-kapi":"")},gecti?(acik===H.bolum.length-1?"🏆":"🚪✨"):"🔒"),
   h("p",{"data-hk-sonuc":gecti?"gecti":"kaldi",className:"text-2xl font-black"},gecti?(acik===H.bolum.length-1?"Macerayı tamamladın!":"Kapı açıldı!"):"Kapı açılmadı"),
   h("p",{className:"text-sm text-white/70"},dogru+"/3 doğru"+(gecti&&!tekrar?" · +"+(acik===H.bolum.length-1?50:10)+" puan":"")+(gecti?"":" · En az 2 doğru gerekli")),
   h("div",{className:"grid grid-cols-2 gap-2"},gecti?h("button",{"data-hk":"devam",onClick:()=>{setAcik(null);setS(null)},className:"py-4 rounded-2xl font-black bg-gradient-to-r from-emerald-500 to-teal-600"},"Haritaya dön 🗺️"):h("button",{"data-hk":"tekrar",onClick:()=>kapiAc(acik),className:"py-4 rounded-2xl font-black bg-gradient-to-r from-amber-500 to-orange-600"},"🔁 Tekrar dene"),
    h("button",{onClick:()=>{setAcik(null);setS(null)},className:"py-4 rounded-2xl font-black bg-white/10"},"Harita")));
  return sar(h(e.Fragment,null,ust(H.em+" "+B[1],()=>{setAcik(null);setS(null)}),h("div",{className:"p-4 max-w-md mx-auto"},ic)))}
 // Macera haritası
 return sar(h(e.Fragment,null,ust(H.em+" "+H.ad,()=>setHk(null)),
  h("div",{className:"p-4 max-w-md mx-auto"},h("div",{className:"relative rounded-[2rem] p-4 bg-gradient-to-b "+H.renk+" border border-white/10"},
   H.bolum.map((B,k)=>{const durum=k<gecen?"bitti":k===gecen?"sira":"kilit",sol=k%2===0;
    return h("div",{key:k,className:"flex "+(sol?"justify-start":"justify-end")+" py-1.5"},
     h("button",{"data-hk-bolum":k,disabled:durum==="kilit",onClick:()=>{setAcik(k);setS(null);szOySes("click")},className:"flex items-center gap-3 w-[78%] p-3 rounded-2xl border-2 text-left "+(durum==="bitti"?"bg-emerald-600/30 border-emerald-400/50":durum==="sira"?"bg-amber-500/30 border-amber-300 sz-kh-sira":"bg-black/30 border-white/10 opacity-60")},
      h("div",{className:"w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-black/30 shrink-0"},durum==="kilit"?"🔒":B[0]),
      h("div",{className:"min-w-0"},h("p",{className:"text-[10px] font-black text-white/60"},(k+1)+". bölüm"+(durum==="bitti"?" ✅":"")),h("p",{className:"font-black text-sm leading-tight"},B[1]))))}),
   gecen>=H.bolum.length&&h("p",{className:"text-center font-black text-amber-200 pt-3"},"🏆 Bu macerayı tamamladın! Tekrar oynamak için bölümlere dokunabilirsin.")))))}
// Paket 3 başarımları
typeof SZ_BASARIM!=="undefined"&&SZ_BASARIM.push(
 ["milyoner1","💰","Yarışmacı","Bilgi yarışmasında 1 oyun bitir","milyoner",1],["milyoner10","🎙️","Stüdyo Yıldızı","Bilgi yarışmasında 10 oyun bitir","milyoner",10],["milyonerTam","👑","Zirvedeki","Bilgi yarışmasında 12 soruyu da bil","milyonerTam",1],
 ["kelime1","🔤","Kelime Dedektifi","Bir gizli kelime bul","kelime",1],["kelime20","📰","Bulmaca Ustası","20 gizli kelime bul","kelime",20],
 ["asmaca10","🪢","Harf Avcısı","Adam asmacada 10 kelime bil","asmaca",10],
 ["hikaye5","🗺️","Maceracı","Hikâye modunda 5 kapı aç","hikayeBolum",5],["hikayeBitir","🏴‍☠️","Hazine Avcısı","Bir hikâyeyi baştan sona bitir","hikayeBitir",1]);
