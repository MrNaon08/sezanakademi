// Günün kelimesi (5 harf, TR/EN) + Adam asmaca
const szTrBuyuk=s=>String(s).toLocaleUpperCase("tr-TR");
const szHarfler=s=>[...s];
const SZ_KLM_TR="KALEM KİTAP ARMUT BALIK ELMAS ÇİÇEK BULUT GÜNEŞ DENİZ ORMAN KÖPEK TAVUK ASLAN ZEBRA PANDA HAVUÇ LİMON KİRAZ BİBER SOĞAN MASAL ŞARKI RESİM MÜZİK ROBOT ROKET KÖPRÜ SAHİL KAYAK ÇADIR BAHAR GÜLÜŞ SEVGİ BARIŞ KESİR ÜÇGEN DOĞRU KÜTLE GÖLGE BEYİN KEMİK DAMAR HÜCRE BİTKİ TOHUM FİDAN ÇAMUR DÜNYA ATLAS ŞEHİR TARİH HABER YAZAR ROMAN CÜMLE EKMEK ÇORBA PİLAV SİMİT BÖREK KEBAP HELVA TATLI ŞEKER ÇANTA SİLGİ TAHTA SINIF OKUMA YAZMA SINAV DOLAP YATAK LAMBA EKRAN DÜĞME MAKAS İPLİK KUMAŞ ŞAPKA ÇORAP CEKET ÇİZME KAZAK SERÇE MARTI ÖRDEK HOROZ TİLKİ BÖCEK SİNEK YILAN YUNUS KAVUN ÇİLEK İNCİR MARUL NOHUT MISIR KAŞIK ÇATAL BARDAK TABAK TUZLU BAHÇE ÇİFTÇİ DOKTOR HEMŞİRE PİLOT ASKER HAKİM KAPTAN BEKÇİ TERZİ FIRIN BANKA MÜZE OTLAK KAVAK ÇINAR LALE PAPATYA DUMAN BUZUL KARLI YAĞIŞ NEHİR GÖLET KUMLU KAYIK YELEK SABUN HAVLU TARAK FIRÇA KALIP ÇUBUK TOPAÇ UÇURTMA BİLYE".split(" ");
const SZ_KLM_EN="APPLE:elma HOUSE:ev WATER:su PLANT:bitki TIGER:kaplan HORSE:at MONEY:para MUSIC:müzik SMILE:gülümseme HAPPY:mutlu BREAD:ekmek CHAIR:sandalye TABLE:masa CLOCK:saat RIVER:nehir OCEAN:okyanus EARTH:dünya SPACE:uzay ROBOT:robot LIGHT:ışık NIGHT:gece SUNNY:güneşli CLOUD:bulut STORM:fırtına GREEN:yeşil BROWN:kahverengi WHITE:beyaz BLACK:siyah PIZZA:pizza LEMON:limon MANGO:mango GRAPE:üzüm PEACH:şeftali SNAKE:yılan SHEEP:koyun ZEBRA:zebra EAGLE:kartal MOUSE:fare TRAIN:tren PLANE:uçak TRUCK:kamyon BEACH:plaj PAPER:kâğıt STORY:hikâye QUEEN:kraliçe HEART:kalp BRAIN:beyin TEETH:dişler SHIRT:gömlek SHOES:ayakkabılar DRESS:elbise SPORT:spor FIELD:tarla DANCE:dans PAINT:boya COLOR:renk SUGAR:şeker SWEET:tatlı HONEY:bal FRUIT:meyve CLEAN:temiz FRESH:taze QUIET:sessiz LUNCH:öğle yemeği DRINK:içmek SLEEP:uyumak WRITE:yazmak SPEAK:konuşmak LEARN:öğrenmek THINK:düşünmek LAUGH:gülmek WATCH:izlemek CLASS:sınıf FRIEND:arkadaş NURSE:hemşire PILOT:pilot CHEF:aşçı RADIO:radyo PHONE:telefon TOWEL:havlu BRUSH:fırça".split(" ").map(x=>x.split(":"));
const szKlmListe=dil=>dil==="en"?SZ_KLM_EN.filter(x=>x[0].length===5).map(x=>x[0]):SZ_KLM_TR.filter(x=>szHarfler(x).length===5);
const szKlmAnlam=w=>{const x=SZ_KLM_EN.find(y=>y[0]===w);return x?x[1]:""};
const szKlmGun=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const szKlmGunNo=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const szKlmGunluk=dil=>{const L=szKlmListe(dil);return L[(szKlmGunNo()*7+(dil==="en"?3:0))%L.length]};
// Harf renkleri: 2 = yerinde, 1 = var ama yeri yanlış, 0 = yok (tekrarlı harfler doğru sayılır)
function szKlmPuanla(tahmin,hedef){const t=szHarfler(tahmin),h=szHarfler(hedef),r=t.map(()=>0),kal={};
 h.forEach((c,k)=>{if(t[k]===c)r[k]=2;else kal[c]=(kal[c]||0)+1});
 t.forEach((c,k)=>{if(r[k]!==2&&kal[c]>0){r[k]=1;kal[c]--}});return r}
const szKlmOku=uid=>{try{return JSON.parse(localStorage.getItem("sz_kelime_"+uid))||{}}catch{return{}}};
const szKlmYaz=(uid,o)=>{try{localStorage.setItem("sz_kelime_"+uid,JSON.stringify(o))}catch{}};
const SZ_KLAVYE={tr:["ERTYUIOPĞÜ","ASDFGHJKLŞİ","ZCVBNMÖÇ"],en:["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"]};

function SzKelimeOyunu({u,onPuan,onKapat}){
 const h=e.createElement,uid=u&&u.id||"misafir";
 const[dil,setDil]=z("tr"),[mod,setMod]=z("gun"),[hedef,setHedef]=z(()=>szKlmGunluk("tr")),[tah,setTah]=z([]),[yaz,setYaz]=z(""),[mesaj,setMesaj]=z(""),[bitti,setBitti]=z(null),[sars,setSars]=z(!1),[kayit,setKayit]=z(()=>szKlmOku(uid));
 const yukle=(d,m)=>{setDil(d);setMod(m);setYaz("");setMesaj("");setSars(!1);
  if(m==="gun"){const w=szKlmGunluk(d),k=szKlmOku(uid)[d]||{};setHedef(w);if(k.gun===szKlmGun()){setTah(k.tah||[]);setBitti(k.bitti||null);k.bitti&&setMesaj(k.bitti==="kazandi"?"Bugünün kelimesini buldun! ✅":"Bugünün kelimesi: "+w)}else{setTah([]);setBitti(null)}}
  else{const L=szKlmListe(d);setHedef(L[Math.floor(Math.random()*L.length)]);setTah([]);setBitti(null)}};
 te(()=>{yukle("tr","gun")},[]);
 const kaydet=(t,b)=>{if(mod!=="gun")return;const o=szKlmOku(uid),k=o[dil]||{};const yeniBit=b&&!(k.gun===szKlmGun()&&k.bitti);
  o[dil]={...k,gun:szKlmGun(),tah:t,bitti:b};if(b&&yeniBit){o[dil].oyun=(k.oyun||0)+1;if(b==="kazandi"){o[dil].kazan=(k.kazan||0)+1;o[dil].seri=(k.sonKazan===szKlmGunNo()-1?(k.seri||0):0)+1;o[dil].sonKazan=szKlmGunNo()}else o[dil].seri=0}
  szKlmYaz(uid,o);setKayit(o)};
 const gonder=()=>{if(bitti)return;const w=szHarfler(yaz);if(w.length!==5){setMesaj("5 harf yazmalısın");setSars(!0);setTimeout(()=>setSars(!1),450);szOySes("wrong");return}
  const t=[...tah,yaz];setTah(t);setYaz("");setMesaj("");
  if(yaz===hedef){setBitti("kazandi");kaydet(t,"kazandi");szOySes("correct");const p=mod==="gun"?Math.max(10,34-t.length*4):5;onPuan&&onPuan(p);setMesaj("Bildin! +"+p+" puan");try{szOlay(u&&u.id,"kelime")}catch{}}
  else if(t.length>=6){setBitti("kaybetti");kaydet(t,"kaybetti");szOySes("wrong");setMesaj("Kelime: "+hedef)}else{kaydet(t,null);szOySes("click")}};
 const bas=c=>{if(bitti)return;if(c==="⌫")setYaz(y=>szHarfler(y).slice(0,-1).join(""));else if(c==="↵")gonder();else setYaz(y=>szHarfler(y).length<5?y+c:y)};
 te(()=>{const f=ev=>{if(ev.ctrlKey||ev.metaKey||ev.altKey)return;if(ev.key==="Enter"){ev.preventDefault();gonder()}else if(ev.key==="Backspace")bas("⌫");
   else if(ev.key&&ev.key.length===1){const c=dil==="tr"?szTrBuyuk(ev.key):ev.key.toUpperCase();if(SZ_KLAVYE[dil].join("").includes(c))bas(c)}};
  window.addEventListener("keydown",f);return()=>window.removeEventListener("keydown",f)});
 const renk=["bg-slate-700 border-slate-600","bg-amber-500 border-amber-400","bg-emerald-500 border-emerald-400"];
 const tus={};tah.forEach(t=>szKlmPuanla(t,hedef).forEach((r,k)=>{const c=szHarfler(t)[k];tus[c]=Math.max(tus[c]==null?-1:tus[c],r)}));
 const satirlar=[];for(let s=0;s<6;s++){const t=tah[s],r=t?szKlmPuanla(t,hedef):null,harf=t?szHarfler(t):s===tah.length?szHarfler(yaz):[];
  satirlar.push(h("div",{key:s,className:"grid grid-cols-5 gap-1.5"+(s===tah.length&&sars?" sz-sars":"")},[0,1,2,3,4].map(k=>h("div",{key:k,"data-klm-hucre":s+"-"+k,"data-r":r?r[k]:"",className:"aspect-square rounded-xl border-2 flex items-center justify-center text-2xl font-black "+(r?renk[r[k]]+" sz-klm-don":harf[k]?"border-white/50 bg-white/5":"border-white/15")},harf[k]||""))))}
 const k=kayit[dil]||{};
 return h("div",{className:"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-kelime"},
  h("div",{className:"flex items-center gap-3 p-4 border-b border-white/10"},h("button",{onClick:onKapat,className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),h("h2",{className:"font-black text-lg"},"🔤 Günün Kelimesi")),
  h("div",{className:"p-4 max-w-sm mx-auto space-y-3"},
   h("div",{className:"grid grid-cols-2 gap-2"},[["tr","🇹🇷 Türkçe"],["en","🇬🇧 English"]].map(([d,t])=>h("button",{key:d,"data-klm-dil":d,onClick:()=>yukle(d,mod),className:"py-2 rounded-xl font-black text-sm "+(dil===d?"bg-emerald-600":"bg-white/10")},t))),
   h("div",{className:"grid grid-cols-2 gap-2"},[["gun","📅 Günün kelimesi"],["serbest","🎲 Serbest"]].map(([m,t])=>h("button",{key:m,"data-klm-mod":m,onClick:()=>yukle(dil,m),className:"py-2 rounded-xl font-black text-xs "+(mod===m?"bg-sky-600":"bg-white/10")},t))),
   h("p",{className:"text-[11px] text-white/50 text-center"},"6 hakta 5 harfli kelimeyi bul. 🟩 harf doğru yerde · 🟨 kelimede var ama yeri farklı · ⬛ kelimede yok"),
   h("div",{className:"space-y-1.5 px-3"},satirlar),
   mesaj&&h("p",{"data-klm-mesaj":"1",className:"text-center font-black "+(bitti==="kazandi"?"text-emerald-300":"text-amber-200")},mesaj),
   bitti&&dil==="en"&&h("p",{className:"text-center text-sm text-white/70"},hedef+" = "+szKlmAnlam(hedef)),
   bitti&&h("div",{className:"text-center space-y-2"},mod==="gun"?h("p",{className:"text-xs text-white/60"},"Yeni kelime yarın! 🔥 Seri: "+(k.seri||0)+" · Kazanılan: "+(k.kazan||0)+"/"+(k.oyun||0)):null,
    h("button",{"data-klm":"yeni",onClick:()=>yukle(dil,"serbest"),className:"px-5 py-3 rounded-2xl font-black bg-gradient-to-r from-emerald-500 to-teal-600"},"🎲 Serbest kelime oyna")),
   h("div",{className:"space-y-1.5 pt-1"},SZ_KLAVYE[dil].map((sat,si)=>h("div",{key:si,className:"flex justify-center gap-1"},
    si===2&&h("button",{onClick:()=>bas("↵"),"data-klm-tus":"↵",className:"px-2 h-12 rounded-lg bg-emerald-700 font-black text-[11px]"},"GİR"),
    szHarfler(sat).map(c=>h("button",{key:c,"data-klm-tus":c,onClick:()=>bas(c),className:"flex-1 max-w-[34px] h-12 rounded-lg font-black text-sm "+(tus[c]===2?"bg-emerald-500":tus[c]===1?"bg-amber-500":tus[c]===0?"bg-slate-800 text-white/30":"bg-white/15")},c)),
    si===2&&h("button",{onClick:()=>bas("⌫"),"data-klm-tus":"⌫",className:"px-2 h-12 rounded-lg bg-white/15 font-black"},"⌫"))))))}

// ---------- Adam asmaca ----------
const SZ_ASMACA={
 "🐾 Hayvanlar":["ZÜRAFA","KAPLUMBAĞA","PENGUEN","KANGURU","SİNCAP","KELEBEK","FLAMİNGO","GERGEDAN","SU AYGIRI","KUTUP AYISI","DEVEKUŞU","AHTAPOT","DENİZATI","YARASA","KİRPİ","TİMSAH","PAPAĞAN","KARINCA"],
 "🍎 Meyve ve sebze":["KARPUZ","ŞEFTALİ","MANDALİNA","ANANAS","BÖĞÜRTLEN","PATLICAN","KABAK","BROKOLİ","ISPANAK","ENGİNAR","KAYISI","DOMATES","SALATALIK","PORTAKAL","HİNDİSTAN CEVİZİ"],
 "👩‍⚕️ Meslekler":["ÖĞRETMEN","MÜHENDİS","ASTRONOT","ARKEOLOG","VETERİNER","İTFAİYECİ","MİMAR","AŞÇI","FOTOĞRAFÇI","ECZACI","GAZETECİ","DİŞ HEKİMİ","BİLİM İNSANI","KÜTÜPHANECİ"],
 "🌍 Ülkeler":["JAPONYA","BREZİLYA","AVUSTRALYA","KANADA","MISIR","İTALYA","ALMANYA","AZERBAYCAN","MEKSİKA","HİNDİSTAN","NORVEÇ","ARJANTİN","GÜNEY KORE","FAS"],
 "🔬 Bilim":["FOTOSENTEZ","MIKNATIS","YERÇEKİMİ","GEZEGEN","MİKROSKOP","ELEKTRİK","BUHARLAŞMA","İSKELET","OKSİJEN","EKOSİSTEM","TELESKOP","DEPREM","BESİN ZİNCİRİ","GÜNEŞ SİSTEMİ"],
 "🇬🇧 English":["ELEPHANT:fil","BUTTERFLY:kelebek","SCHOOL:okul","TEACHER:öğretmen","BIRTHDAY:doğum günü","KITCHEN:mutfak","RAINBOW:gökkuşağı","HOSPITAL:hastane","LIBRARY:kütüphane","BICYCLE:bisiklet","WEATHER:hava durumu","BREAKFAST:kahvaltı","HOMEWORK:ödev","DOLPHIN:yunus"]};
const szAsmacaIller=()=>typeof SZ_ILLER!=="undefined"?SZ_ILLER.map(x=>szTrBuyuk(x[1])):[];
const SZ_ASMACA_CAN=6;
function SzAdamAsmaca({u,onPuan,onKapat}){
 const h=e.createElement,uid=u&&u.id;
 const kategoriler=[...Object.keys(SZ_ASMACA),...(szAsmacaIller().length?["🏙️ Şehirlerimiz"]:[])];
 const[kat,setKat]=z(null),[kel,setKel]=z(null),[tah,setTah]=z([]),[seri,setSeri]=z(0),[top,setTop]=z(0);
 const sec=kt=>{const L=kt==="🏙️ Şehirlerimiz"?szAsmacaIller():SZ_ASMACA[kt];const x=L[Math.floor(Math.random()*L.length)].split(":");setKat(kt);setKel({w:x[0],ipucu:x[1]||""});setTah([]);szOySes("click")};
 const en=kat==="🇬🇧 English",harfler=kel?szHarfler(kel.w):[],yanlis=tah.filter(c=>!harfler.includes(c)).length;
 const kazandi=kel&&harfler.every(c=>c===" "||tah.includes(c)),kaybetti=yanlis>=SZ_ASMACA_CAN,bitti=kazandi||kaybetti;
 const dene=c=>{if(!kel||bitti||tah.includes(c))return;const t=[...tah,c];setTah(t);const hs=szHarfler(kel.w);
  if(!hs.includes(c)){szOySes("wrong");if(t.filter(x=>!hs.includes(x)).length>=SZ_ASMACA_CAN)setSeri(0);return}
  szOySes("correct");if(hs.every(x=>x===" "||t.includes(x))){const p=3+(SZ_ASMACA_CAN-t.filter(x=>!hs.includes(x)).length);onPuan&&onPuan(p);setTop(v=>v+p);setSeri(s=>s+1);try{szOlay(uid,"asmaca")}catch{}}};
 te(()=>{const f=ev=>{if(!kel||ev.ctrlKey||ev.metaKey||ev.altKey||!ev.key||ev.key.length!==1)return;const c=en?ev.key.toUpperCase():szTrBuyuk(ev.key);if(SZ_KLAVYE[en?"en":"tr"].join("").includes(c))dene(c)};
  window.addEventListener("keydown",f);return()=>window.removeEventListener("keydown",f)});
 const parca=[h("circle",{key:1,cx:140,cy:62,r:16}),h("line",{key:2,x1:140,y1:78,x2:140,y2:128}),h("line",{key:3,x1:140,y1:92,x2:118,y2:112}),h("line",{key:4,x1:140,y1:92,x2:162,y2:112}),h("line",{key:5,x1:140,y1:128,x2:122,y2:158}),h("line",{key:6,x1:140,y1:128,x2:158,y2:158})];
 const cizim=h("svg",{viewBox:"0 0 200 180",className:"w-44 h-40 mx-auto",fill:"none",stroke:"currentColor",strokeWidth:5,strokeLinecap:"round"},
  h("g",{className:"text-amber-200/70"},h("line",{x1:20,y1:172,x2:110,y2:172}),h("line",{x1:50,y1:172,x2:50,y2:12}),h("line",{x1:50,y1:12,x2:140,y2:12}),h("line",{x1:140,y1:12,x2:140,y2:46})),
  h("g",{className:kaybetti?"text-rose-400":"text-white"},parca.slice(0,yanlis)));
 const ust=h("div",{className:"flex items-center gap-3 p-4 border-b border-white/10"},h("button",{onClick:kel?()=>setKel(null):onKapat,className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),h("h2",{className:"font-black text-lg"},"🪢 Adam Asmaca"),
  top>0&&h("span",{className:"ml-auto text-xs font-black px-2 py-1 rounded-lg bg-amber-500/30"},"+"+top+" · 🔥"+seri));
 if(!kel)return h("div",{className:"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-asmaca"},ust,
  h("div",{className:"p-4 max-w-md mx-auto space-y-3"},h("p",{className:"text-sm text-white/60 text-center"},"Bir kategori seç. Harfleri tahmin et, "+SZ_ASMACA_CAN+" yanlışta oyun biter!"),
   h("div",{className:"grid grid-cols-2 gap-2"},kategoriler.map(kt=>h("button",{key:kt,"data-asm-kat":kt,onClick:()=>sec(kt),className:"p-4 rounded-2xl font-black text-sm text-left bg-gradient-to-br from-indigo-600/30 to-fuchsia-700/20 border border-indigo-400/30"},kt)))));
 return h("div",{className:"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-asmaca"},ust,
  h("div",{className:"p-4 max-w-md mx-auto space-y-3 text-center"},
   h("p",{className:"text-xs font-black text-indigo-200"},kat+(kel.ipucu?" · ipucu: "+kel.ipucu:"")),cizim,
   h("p",{className:"text-[11px] text-white/50"},"Kalan hak: "+"❤️".repeat(Math.max(0,SZ_ASMACA_CAN-yanlis))+"🤍".repeat(Math.min(SZ_ASMACA_CAN,yanlis))),
   h("div",{className:"flex flex-wrap justify-center gap-1.5 py-2","data-asm-kelime":"1"},harfler.map((c,k)=>c===" "?h("div",{key:k,className:"w-4"}):h("div",{key:k,className:"w-8 h-10 border-b-4 flex items-end justify-center text-2xl font-black "+(tah.includes(c)?"border-emerald-400":kaybetti?"border-rose-400 text-rose-300":"border-white/40")},tah.includes(c)||kaybetti?c:""))),
   bitti&&h("div",{className:"space-y-2"},h("p",{"data-asm-son":kazandi?"kazandi":"kaybetti",className:"font-black text-lg "+(kazandi?"text-emerald-300":"text-rose-300")},kazandi?"Harika, bildin! 🎉":"Olmadı! Kelime: "+kel.w),
    h("div",{className:"grid grid-cols-2 gap-2"},h("button",{"data-asm":"sonraki",onClick:()=>sec(kat),className:"py-3 rounded-2xl font-black bg-gradient-to-r from-emerald-500 to-teal-600"},"Sonraki ➜"),h("button",{onClick:()=>setKel(null),className:"py-3 rounded-2xl font-black bg-white/10"},"Kategori"))),
   h("div",{className:"space-y-1.5"},SZ_KLAVYE[en?"en":"tr"].map((sat,si)=>h("div",{key:si,className:"flex justify-center gap-1"},szHarfler(sat).map(c=>{const kul=tah.includes(c),var_=harfler.includes(c);
    return h("button",{key:c,"data-asm-tus":c,disabled:kul||bitti,onClick:()=>dene(c),className:"flex-1 max-w-[34px] h-11 rounded-lg font-black text-sm "+(kul?(var_?"bg-emerald-600":"bg-slate-800 text-white/25"):"bg-white/15")},c)}))))))}
