"use strict";
/* Sezan Akademi · oyunlar/yazim-oyunu.js
   ✍️ Yazım ve Noktalama: iki yazımdan doğrusunu seç (TDK kurallarına göre).
   Modlar: ⚡ Hızlı tur (60 sn) · 📖 Öğrenme (10 soru, her soruda kural açıklaması).
   Rekor: sz_oyun_yazim_<uid> (bulut yedeğine dahil). */
const SZ_YZM=[
 {k:"yazim",ad:"Kelime yazımı",em:"🔤",ack:"Bu kelimenin TDK'ye göre doğru yazılışı budur.",L:[
  ["herkes","herkez","\"Herkes\" s ile yazılır; \"herkez\" yanlıştır."],["yanlış","yalnış","\"Yanlış\" kelimesi \"yanılmak\"tan gelir: önce n, sonra l."],["yalnız","yanlız","\"Yalnız\" kelimesi \"yalın\"dan gelir: önce l, sonra n."],
  ["şoför","şöför"],["orijinal","orjinal","\"Orijinal\" kelimesinde \"ri\" hecesi vardır."],["sürpriz","süpriz","\"Sürpriz\" kelimesinde r harfi unutulmamalı."],["egzoz","egzos"],["tıraş","traş"],["kılavuz","klavuz"],
  ["laboratuvar","laboratuar"],["antrenman","antreman"],["makine","makina"],["meyve","meyva"],["pantolon","pantalon"],["mütevazı","mütevazi"],["eşkıya","eşkiya"],["rastgele","rasgele"],
  ["metot","metod","Türkçede kelime sonunda genellikle sert ünsüz (p, ç, t, k) bulunur: metot."],["kalp","kalb","Kelime sonunda b değil p yazılır: kalp, ahbap, kitap."],["ahbap","ahbab","Kelime sonunda b değil p yazılır: ahbap."],
  ["aşçı","ahçı"],["fermuar","fermuvar"],["eczane","ezcane","\"Eczane\" kelimesi \"ecza\" (ilaç) kelimesinden gelir."],["kütüphane","kütüpane"],["teşekkür","teşekür","\"Teşekkür\" iki k ile yazılır."],["psikolog","pisikolog","Ses eklenmez: psikolog, spor, tren."],
  ["tren","tiren","Söylerken araya ses girse de yazarken eklenmez: tren."],["spor","sipor","Söylerken araya ses girse de yazarken eklenmez: spor."],["eşofman","eşortman"],["lütfen","lüften"],["yumurta","yumurda"],["çikolata","çukulata"],["ambulans","ambülans"],
  ["sandviç","sandeviç"],["bisiklet","bisikilet"],["ayakkabı","ayakabı","\"Ayak + kabı\" birleşiminden gelir, iki k ile yazılır."],["kahvaltı","kahfaltı"],["istasyon","istasyön"],["televizyon","televizyön"]]},
 {k:"ses",ad:"Ses olayları",em:"🔊",ack:"Birleşik fiillerde ve ses olaylarında kelimenin aslına dikkat edilir.",L:[
  ["zannetmek","zanetmek","\"Zan + etmek\": iki n yazılır."],["hapsetmek","hapisetmek","\"Hapis + etmek\" birleşirken ünlü düşer: hapsetmek."],["affetmek","afetmek","\"Af + etmek\" birleşirken ses türer: affetmek."],
  ["hissetmek","hisetmek","\"His + etmek\" birleşirken ses türer: hissetmek."],["kaybetmek","kayıbetmek","\"Kayıp + etmek\" birleşirken ünlü düşer: kaybetmek."],["sabretmek","sabıretmek","\"Sabır + etmek\": ünlü düşer, sabretmek."],
  ["gideceğim","gidicem","Konuşma dilindeki \"gidicem\" yazıda kullanılmaz; doğrusu \"gideceğim\"."],["geliyorum","geliyom","Konuşma dilindeki kısaltmalar yazıda kullanılmaz: geliyorum."],["yapacağım","yapıcam","Doğrusu \"yapacağım\"."]]},
 {k:"bitisik",ad:"Bitişik mi, ayrı mı?",em:"🔗",ack:"Bazı kelimeler kalıplaşıp bitişik yazılır, bazıları ayrı kalır.",L:[
  ["hiçbir","hiç bir","\"Hiçbir\" bitişik yazılır."],["birçok","bir çok","\"Çok sayıda\" anlamındaki \"birçok\" bitişik yazılır."],["herhangi","her hangi","\"Herhangi\" bitişik yazılır."],["birkaç","bir kaç","\"Birkaç\" bitişik yazılır."],
  ["pek çok","pekçok","\"Pek çok\" ayrı yazılır."],["her şey","herşey","\"Her şey\" ayrı yazılır."],["hiçbir şey","hiçbirşey","\"Hiçbir\" bitişik, \"şey\" her zaman ayrı yazılır."],["bir şey","birşey","\"Şey\" kelimesi her zaman ayrı yazılır."],
  ["art arda","ardarda","\"Art arda\" ayrı yazılır."],["ya da","yada","Bağlaç olan \"ya da\" ayrı yazılır."],["birbiri","bir biri","\"Birbiri\" bitişik yazılır."],["her biri","herbiri","\"Her biri\" ayrı yazılır."],["her zaman","herzaman","\"Her\" kelimesiyle kurulanlar genellikle ayrı yazılır: her zaman, her gün."],
  ["her gün","hergün","\"Her gün\" ayrı yazılır."],["hoşça kal","hoşçakal","\"Hoşça kal\" ayrı yazılır."],["birdenbire","birden bire","\"Birdenbire\" bitişik yazılır."],["bir an önce","biran önce","\"Bir an önce\" ayrı yazılır."],["ortaokul","orta okul","\"Ortaokul\" bitişik yazılır, \"ilkokul\" gibi."],["yüz yirmi","yüzyirmi","Sayılar ayrı yazılır: yüz yirmi, on beş."],["on beş","onbeş","Sayılar ayrı yazılır: on beş."]]},
 {k:"dedaki",ad:"de / da · ki · mi",em:"🧩",ack:"\"de/da\" bağlacı, \"ki\" bağlacı ve \"mi\" soru eki ayrı yazılır.",L:[
  ["Ben de geleceğim.","Bende geleceğim.","\"Ben de\" = \"ben dahi\": bağlaç olan \"de\" ayrı yazılır."],["Sen de gel.","Sende gel.","Cümleden \"de\" çıkınca anlam bozulmuyorsa bağlaçtır ve ayrı yazılır."],["Kardeşim de okula gitti.","Kardeşimde okula gitti.","\"de\" çıkarılınca cümle bozulmuyor; bağlaçtır, ayrı yazılır."],
  ["Biliyorum ki gelecek.","Biliyorumki gelecek.","Bağlaç olan \"ki\" ayrı yazılır."],["Evdeki kedi uyuyor.","Evde ki kedi uyuyor.","\"Evdeki\" sözcüğünde \"-ki\" sıfat yapan ektir, bitişik yazılır."],["bugünkü","bugünki","\"-ki\" eki bazı kelimelerde \"-kü\" olur: bugünkü, dünkü, öbürkü."],
  ["dünkü","dünki","\"-ki\" eki burada \"-kü\" olur: dünkü."],["yarınki","yarınkı","\"-ki\" eki genellikle değişmez: yarınki, akşamki."],["sanki","san ki","\"Sanki\" kalıplaşmıştır, bitişik yazılır."],["oysaki","oysa ki","\"Oysaki\" kalıplaşmıştır, bitişik yazılır."],["hâlbuki","hâlbu ki","\"Hâlbuki\" bitişik yazılır."],
  ["Geldin mi?","Geldinmi?","Soru eki \"mi\" her zaman ayrı yazılır."],["Değil mi?","Değilmi?","Soru eki \"mi\" ayrı yazılır."],["Bilmiyor musun?","Bilmiyormusun?","Soru eki \"mu/mü\" ayrı yazılır, ondan sonra gelen ekler ona bitişir."],["Tabii ki","Tabi ki","\"Doğal olarak\" anlamındaki \"tabii\" iki i ile yazılır."]]},
 {k:"kesme",ad:"Kesme işareti",em:"✂️",ack:"Özel isimlere gelen ekler kesme işaretiyle ayrılır.",L:[
  ["Ankara'ya","Ankaraya","Özel isimlere (şehir adı) gelen ekler kesmeyle ayrılır."],["Türkiye'nin","Türkiyenin","Ülke adlarına gelen ekler kesmeyle ayrılır."],["Atatürk'ün","Atatürkün","Kişi adlarına gelen ekler kesmeyle ayrılır."],["İstanbul'da","İstanbulda","Şehir adlarına gelen ekler kesmeyle ayrılır."],
  ["Mehmet'in","Mehmetin","Kişi adlarına gelen ekler kesmeyle ayrılır."],["Türkçeyi","Türkçe'yi","Dil adları (Türkçe, İngilizce) özel isim sayılmaz; ekleri kesmeyle ayrılmaz."],["İngilizceden","İngilizce'den","Dil adlarına gelen ekler kesmeyle ayrılmaz."],
  ["TDK'nin","TDK'nın","Kısaltmalara gelen ekler okunuşa göre yazılır: \"Te-De-Ke\" okunur, ek \"-nin\" olur."],["3'üncü","3'ncü","Rakamla yazılan sıra sayılarında ek tam yazılır: 3'üncü (ya da 3.)."],["okulda","okul'da","Cins isimlere (okul, ev) gelen ekler kesmeyle ayrılmaz."]]},
 {k:"buyuk",ad:"Büyük harf",em:"🔠",ack:"Cümle başları ve özel isimler büyük harfle başlar.",L:[
  ["Ahmet okula gitti.","ahmet okula gitti.","Kişi adları ve cümle başları büyük harfle başlar."],["Karadeniz","karadeniz","Deniz adları özel isimdir, büyük harfle başlar."],["Ağrı Dağı","Ağrı dağı","Dağ, göl gibi coğrafi adlarda tür adı da büyük yazılır: Ağrı Dağı, Van Gölü."],
  ["Van Gölü","Van gölü","Coğrafi adlarda tür adı da büyük yazılır: Van Gölü."],["Türkçe dersi","türkçe dersi","Dil adları büyük harfle başlar."],["Bugün hava güzel.","bugün hava güzel.","Cümle büyük harfle başlar."]]},
 {k:"nokta",ad:"Noktalama",em:"❓",ack:"Noktalama işaretleri cümlenin anlamını ve tonunu gösterir.",L:[
  ["Adın ne?","Adın ne.","Soru cümlelerinin sonuna soru işareti konur."],["Ne zaman geleceksin?","Ne zaman geleceksin.","Soru cümlesi soru işaretiyle biter."],["Eyvah, geç kaldık!","Eyvah, geç kaldık.","Heyecan, korku, şaşırma bildiren cümlelerin sonuna ünlem konur."],
  ["Elma, armut ve muz aldım.","Elma armut, ve muz aldım.","Sıralanan kelimeler virgülle ayrılır; \"ve\"den önce virgül konmaz."],["Ayşe, buraya gel.","Ayşe buraya, gel.","Hitaptan (seslenmeden) sonra virgül konur."],["Kitap, defter, kalem aldım.","Kitap defter kalem, aldım.","Sıralanan eş görevli kelimeler virgülle ayrılır."],
  ["Evet, bunu biliyorum.","Evet bunu, biliyorum.","\"Evet, hayır\" gibi cevap sözlerinden sonra virgül konur."],["Ödevimi bitirdim.","Ödevimi bitirdim,","Tamamlanmış cümlenin sonuna nokta konur."],["Yaşasın, tatil başladı!","Yaşasın, tatil başladı?","Sevinç bildiren cümle ünlemle biter."]]}];
const SZ_YZM_HEPSI=SZ_YZM.flatMap(c=>c.L.map(([d,y,a])=>({d,y,a:a||'Doğru yazılış "'+d+'" biçimindedir; "'+y+'" diye yazılmaz.',k:c.k,em:c.em,ad:c.ad})));
const szYzmK=uid=>"sz_oyun_yazim_"+(uid||"x"),szYzmOku=uid=>{try{return JSON.parse(localStorage.getItem(szYzmK(uid))||"{}")||{}}catch{return{}}},szYzmYaz=(uid,o)=>{try{localStorage.setItem(szYzmK(uid),JSON.stringify(o))}catch{}};
const szYzmKar=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const szYzmDeste=(kat,n)=>szYzmKar(SZ_YZM_HEPSI.filter(x=>!kat||x.k===kat)).slice(0,n).map(x=>({...x,s:Math.random()<.5?[x.d,x.y]:[x.y,x.d]}));
function SzYazimOyunu({u,onPuan,onKapat}){const h=e.createElement,uid=u&&u.id,[mod,setMod]=z(null),[kat,setKat]=z(""),[D,setD]=z([]),[i,setI]=z(0),[sec,setSec]=z(null),[dog,setDog]=z(0),[yan,setYan]=z([]),[sure,setSure]=z(60),[bitti,setBitti]=z(!1),[kayit,setKayit]=z(()=>szYzmOku(uid)),[puanV,setPuanV]=z(0),zR=oe(null);
 const basla=m=>{setMod(m);setD(szYzmDeste(m==="ogren"?kat:"",m==="ogren"?10:200));setI(0);setSec(null);setDog(0);setYan([]);setSure(60);setBitti(!1);setPuanV(0);try{szOlay(uid,"yazim")}catch{}};
 const bitir=(d,yl)=>{setBitti(!0);const o=szYzmOku(uid);let p;if(mod==="hizli"){o.hizli=Math.max(o.hizli||0,d);p=Math.min(20,Math.floor(d/2))}else{o.ogren=(o.ogren||0)+1;p=d}o.n=(o.n||0)+1;szYzmYaz(uid,o);setKayit(o);setPuanV(p);p&&onPuan&&onPuan(p);try{(d>=(mod==="hizli"?15:8)?He.correct:He.click)()}catch{}};
 te(()=>{if(mod!=="hizli"||bitti)return;zR.current=setInterval(()=>setSure(s=>s-1),1e3);return()=>clearInterval(zR.current)},[mod,bitti]);
 te(()=>{mod==="hizli"&&!bitti&&sure<=0&&bitir(dog,yan)},[sure]);
 const soru=D[i],sonraki=()=>{if(i+1>=D.length)return bitir(dog,yan);setI(i+1);setSec(null)};
 const cevap=x=>{if(sec||bitti)return;setSec(x);const ok=x===soru.d;ok?setDog(d=>d+1):setYan(l=>[...l,soru]);try{(ok?He.correct:He.wrong)()}catch{}
  if(mod==="hizli")setTimeout(()=>{setI(j=>j+1);setSec(null)},ok?350:1300)};
 const kap="fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto";
 const ust=(alt)=>h("div",{className:"flex items-center gap-3 mb-4"},h("button",{onClick:()=>mod&&!bitti?setMod(null):onKapat(),className:"w-10 h-10 rounded-xl bg-white/10 font-black"},mod&&!bitti?"←":"✕"),
  h("div",{className:"flex-1"},h("p",{className:"text-xl font-black"},"Yazım ve Noktalama"),h("p",{className:"text-[11px] text-white/50"},alt)));
 if(!mod)return h("div",{className:kap},h("div",{className:"max-w-md mx-auto p-4 pb-10"},ust("✍️ Doğru yazılanı seç, kuralı öğren"),
  h("button",{"data-yzm-mod":"hizli",onClick:()=>basla("hizli"),className:"w-full p-4 rounded-2xl text-left bg-gradient-to-br from-orange-600/40 to-amber-700/30 border border-orange-400/40 mb-3"},
   h("p",{className:"text-lg font-black"},"⚡ Hızlı tur"),h("p",{className:"text-xs text-white/70"},"60 saniyede kaç doğru yapabilirsin?"),h("p",{className:"text-[11px] text-amber-200 mt-1"},"🏆 Rekor: "+(kayit.hizli||0))),
  h("div",{className:"p-4 rounded-2xl bg-gradient-to-br from-emerald-600/40 to-lime-700/30 border border-emerald-400/40"},
   h("p",{className:"text-lg font-black"},"📖 Öğrenme"),h("p",{className:"text-xs text-white/70 mb-3"},"10 soru · her sorudan sonra kuralın açıklaması"),
   h("div",{className:"flex flex-wrap gap-1.5 mb-3"},[["","🎲 Karışık"],...SZ_YZM.map(c=>[c.k,c.em+" "+c.ad])].map(([k,ad])=>h("button",{key:k,"data-yzm-kat":k,onClick:()=>setKat(k),className:"px-2.5 py-1.5 rounded-xl text-[11px] font-bold border "+(kat===k?"bg-white text-slate-900 border-white":"bg-white/5 border-white/15")},ad))),
   h("button",{"data-yzm-mod":"ogren",onClick:()=>basla("ogren"),className:"w-full py-3 rounded-2xl bg-white/15 font-black"},"Başla")),
  h("p",{className:"text-[10px] text-white/40 text-center mt-4"},"Kurallar Türk Dil Kurumu (TDK) Yazım Kılavuzu'na göredir.")));
 if(bitti)return h("div",{className:kap},h("div",{className:"max-w-md mx-auto p-4 pb-10"},ust(mod==="hizli"?"⚡ Hızlı tur bitti":"📖 Öğrenme bitti"),
  h("div",{"data-yzm-bitti":dog,className:"p-5 rounded-3xl bg-white/5 border border-white/10 text-center"},h("p",{className:"text-5xl"},dog>=(mod==="hizli"?15:8)?"🏆":"✍️"),
   h("p",{className:"text-2xl font-black mt-1"},dog+" doğru"+(mod==="ogren"?" / "+D.length:"")),mod==="hizli"&&dog>=(kayit.hizli||0)&&dog?h("p",{className:"text-amber-300 font-bold text-sm"},"🎉 Yeni rekor!"):null,
   puanV?h("p",{className:"text-emerald-300 font-bold text-sm mt-1"},"+"+puanV+" puan"):null),
  yan.length?h("div",{className:"mt-4"},h("p",{className:"text-sm font-black mb-2"},"📝 Tekrar et"),yan.slice(0,12).map((x,j)=>h("div",{key:j,className:"p-3 rounded-xl bg-white/5 border border-white/10 mb-2"},
   h("p",{className:"text-sm"},h("span",{className:"text-emerald-300 font-black"},"✓ "+x.d),h("span",{className:"text-rose-300 line-through ml-2"},x.y)),h("p",{className:"text-[11px] text-white/60 mt-1"},x.a)))):null,
  h("div",{className:"grid grid-cols-2 gap-2 mt-4"},h("button",{onClick:()=>basla(mod),className:"py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-lime-500 text-slate-900 font-black"},"Tekrar oyna"),h("button",{onClick:()=>setMod(null),className:"py-3 rounded-2xl bg-white/10 font-black"},"Menü"))));
 if(!soru)return null;
 return h("div",{className:kap},h("div",{className:"max-w-md mx-auto p-4 pb-10"},ust(mod==="hizli"?"⚡ Hızlı tur":"📖 Öğrenme · "+(i+1)+"/"+D.length),
  h("div",{className:"flex items-center justify-between mb-3 text-sm font-bold"},h("span",{className:"text-emerald-300"},"✓ "+dog),
   mod==="hizli"?h("span",{"data-yzm-sure":sure,className:"px-3 py-1 rounded-full "+(sure<=10?"bg-rose-500/30 text-rose-200":"bg-white/10")},"⏱ "+Math.max(0,sure)):h("span",{className:"text-white/50"},soru.em+" "+soru.ad)),
  mod==="hizli"?h("div",{className:"h-1.5 rounded-full bg-white/10 mb-4 overflow-hidden"},h("div",{className:"h-full bg-amber-400",style:{width:Math.max(0,sure)/60*100+"%",transition:"width 1s linear"}})):null,
  h("p",{className:"text-center text-white/70 font-bold mb-3"},"Hangisi doğru yazılmış?"),
  h("div",{className:"grid gap-3"},soru.s.map(x=>h("button",{key:x,"data-yzm-sec":x===soru.d?"d":"y",onClick:()=>cevap(x),className:"p-5 rounded-2xl border-2 text-xl font-black transition "+(sec?(x===soru.d?"bg-emerald-500/25 border-emerald-400":x===sec?"bg-rose-500/25 border-rose-400":"opacity-40 border-white/10"):"bg-white/5 border-white/15 active:scale-95")},x))),
  sec&&(mod==="ogren"||sec!==soru.d)?h("div",{className:"mt-4 p-4 rounded-2xl "+(sec===soru.d?"bg-emerald-500/10 border border-emerald-400/30":"bg-rose-500/10 border border-rose-400/30")},
   h("p",{className:"font-black text-sm mb-1"},sec===soru.d?"✅ Doğru!":"❌ Doğrusu: "+soru.d),h("p",{"data-yzm-ack":"1",className:"text-sm text-white/80"},soru.a)):null,
  sec&&mod==="ogren"?h("button",{"data-yzm":"sonraki",onClick:sonraki,className:"w-full mt-4 py-3 rounded-2xl bg-white/15 font-black"},i+1>=D.length?"Sonucu gör":"Sonraki →"):null))}
