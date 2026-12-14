"use strict";
/* Sezan Akademi · oyunlastirma/olaylar.js
   Oyunlaştırma çekirdeği: olay sayaçları, başarımlar, günlük görevler, sezon kartı,
   etkinlik takvimi, evcil hayvan, unvan ve çerçeveler. Veri: localStorage sz_oyun_<uid> */

const szOyGun=()=>{const x=new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const szOyAy=()=>szOyGun().slice(0,7);
const szOyGunFark=(a,b)=>Math.round((new Date(b+"T12:00:00")-new Date(a+"T12:00:00"))/864e5);
const szOyK=uid=>"sz_oyun_"+(uid||"x");
function szOyOku(uid){let o={};try{o=JSON.parse(localStorage.getItem(szOyK(uid)))||{}}catch{}
 o.t=o.t||{};o.g=o.g&&o.g.gun===szOyGun()?o.g:{gun:szOyGun()};o.bas=o.bas||{};o.gorev=o.gorev||{};
 if(o.sezon&&o.sezon.ay!==szOyAy())o.t.sezonSvMax=Math.max(o.t.sezonSvMax||0,szSezonSv(o.sezon.xp||0));o.sezon=o.sezon&&o.sezon.ay===szOyAy()?o.sezon:{ay:szOyAy(),xp:0,al:[]};o.takvim=o.takvim||{};o.pet=o.pet||null;o.acik=o.acik||{unvan:["caylak"],cerceve:["yok"]};return o}
function szOyYaz(uid,o){try{localStorage.setItem(szOyK(uid),JSON.stringify(o))}catch{}window.dispatchEvent(new Event("sz-oyun"));szOySenkron(uid,o)}
function szOyKullan(uid){const[,s]=z(0);te(()=>{const f=()=>s(x=>x+1);window.addEventListener("sz-oyun",f);return()=>window.removeEventListener("sz-oyun",f)},[]);return szOyOku(uid)}

/* ders adını gruba çevir (başarım ve görevler için) */
const SZ_DERS_GRUP=[["mat",/matemat/i,"Matematik"],["tr",/türkçe|turkce/i,"Türkçe"],["fen",/fen/i,"Fen Bilimleri"],["sos",/sosyal/i,"Sosyal Bilgiler"],["ing",/ingilizce|english/i,"İngilizce"],["din",/din/i,"Din Kültürü"],["hay",/hayat/i,"Hayat Bilgisi"],["ink",/inkılap|inkilap/i,"İnkılap Tarihi"]];
const szDersGrup=d=>{const g=SZ_DERS_GRUP.find(x=>x[1].test(d||""));return g?g[0]:null};

/* ---------- Başarımlar: [id, emoji, ad, açıklama, sayaç anahtarı, hedef] ---------- */
const SZ_BASARIM=[
 ["soru10","👣","İlk Adımlar","10 soru çöz","soru",10],["soru100","🎯","Soru Avcısı","100 soru çöz","soru",100],["soru500","⚙️","Soru Makinesi","500 soru çöz","soru",500],["soru1000","🚀","Bin Soru","1000 soru çöz","soru",1000],["soru5000","🌌","Soru Efsanesi","5000 soru çöz","soru",5000],
 ["dogru50","💡","Keskin Zekâ","50 doğru cevap","dogru",50],["dogru250","🧠","Parlak Beyin","250 doğru cevap","dogru",250],["dogru1000","🏛️","Doğru Ustası","1000 doğru cevap","dogru",1000],
 ["test1","📝","İlk Test","1 test bitir","test",1],["test10","📚","Çalışkan","10 test bitir","test",10],["test50","🐛","Test Kurdu","50 test bitir","test",50],["test200","🏰","Test Kalesi","200 test bitir","test",200],
 ["tam1","💯","Kusursuz","Bir testi hatasız bitir","tam",1],["tam10","🌟","Mükemmeliyetçi","10 testi hatasız bitir","tam",10],["tam50","👑","Hatasız Kral","50 testi hatasız bitir","tam",50],
 ["seri3","🔥","Kıvılcım","3 günlük seri","seri",3],["seri7","🔥","Haftalık Alev","7 günlük seri","seri",7],["seri14","☄️","İki Hafta","14 günlük seri","seri",14],["seri30","🌋","Ay Boyu Alev","30 günlük seri","seri",30],["seri100","💎","Yüz Gün","100 günlük seri","seri",100],
 ["d_mat","🔢","Sayı Büyücüsü","100 Matematik doğrusu","d_mat",100],["d_tr","✍️","Kelime Ustası","100 Türkçe doğrusu","d_tr",100],["d_fen","🔬","Genç Bilim İnsanı","100 Fen doğrusu","d_fen",100],["d_sos","🏺","Tarih Dedektifi","100 Sosyal doğrusu","d_sos",100],
 ["d_ing","🇬🇧","English Star","100 İngilizce doğrusu","d_ing",100],["d_din","🕌","Bilge Kalp","100 Din Kültürü doğrusu","d_din",100],["d_hay","🌻","Hayat Rehberi","100 Hayat Bilgisi doğrusu","d_hay",100],["d_ink","🇹🇷","Cumhuriyet Neferi","100 İnkılap doğrusu","d_ink",100],
 ["gece","🦉","Gece Kuşu","Saat 21'den sonra 20 soru çöz","gece",20],["sabah","🐓","Erkenci Kuş","Saat 8'den önce 20 soru çöz","sabah",20],["hsonu","🏖️","Hafta Sonu Savaşçısı","Hafta sonu 50 soru çöz","hsonu",50],
 ["puan500","⭐","Yıldız Toplayıcı","500 puan kazan","puan",500],["puan2000","🌠","Yıldız Yağmuru","2000 puan kazan","puan",2000],["puan10000","🪐","Galaksi","10000 puan kazan","puan",10000],
 ["sayfa20","📖","Okur","Kitaplıkta 20 sayfa oku","kitapSayfa",20],["sayfa200","🐛","Kitap Kurdu","Kitaplıkta 200 sayfa oku","kitapSayfa",200],["kitap1","📕","İlk Kitap","Bir kitabı bitir","kitapBitir",1],["kitap5","🏛️","Kütüphane Faresi","5 kitap bitir","kitapBitir",5],
 ["konu5","🎞️","Meraklı","5 konu anlatımı izle","konu",5],["konu25","🎓","Konu Uzmanı","25 konu anlatımı izle","konu",25],
 ["deney1","🧪","Minik Bilimci","İlk deneyini yap","deney",1],["deney5","⚗️","Deneyci","5 deney yap","deney",5],["deney17","🥼","Laboratuvar Şefi","Bütün deneyleri yap","deney",17],
 ["harita1","🧭","Gezgin","Harita oyunu oyna","harita",1],["haritaTam","🗺️","Harita Ustası","Harita oyununda 10/10 yap","haritaTam",1],
 ["atasoz1","📜","Söz Ustası","Atasözü testini çöz","atasoz",1],["atasoz7","🧙","Bilge","7 atasözü testi çöz","atasoz",7],
 ["gorev1","✅","Görev Başladı","Günlük görevlerin hepsini bitir","gorevGun",1],["gorev7","🎖️","Görev Adamı","7 gün tüm görevleri bitir","gorevGun",7],["gorev30","🏅","Görev Ustası","30 gün tüm görevleri bitir","gorevGun",30],
 ["takvim5","📅","Kapı Açıcı","Etkinlik takviminde 5 kapı aç","takvim",5],["takvim20","🎁","Sürpriz Avcısı","Etkinlik takviminde 20 kapı aç","takvim",20],
 ["pet1","🐣","Yumurta Çatladı","Evcil hayvanını büyüt","petEvre",1],["pet4","🐉","Efsane Dost","Evcil hayvanını son evreye ulaştır","petEvre",4],["besle20","🍖","Şefkatli","Evcil hayvanını 20 kez besle","besle",20],
 ["sezon10","🎫","Sezon Yıldızı","Sezon kartında 10. seviye","sezonSv",10],["sezon30","🏆","Sezon Efsanesi","Sezon kartında 30. seviye","sezonSv",30],
 ["lig2","🥇","Altın Ligci","Altın lige yüksel","lig",2],["lig4","💠","Elmas Ligci","En üst lige yüksel","lig",4],
 ["giris7","📆","Düzenli","7 farklı gün giriş yap","giris",7],["giris30","🗓️","Sadık Öğrenci","30 farklı gün giriş yap","giris",30],["giris100","🏵️","Okulun Demirbaşı","100 farklı gün giriş yap","giris",100]
];
/* unvanlar: [id, ad, gereken başarım] */
const SZ_UNVAN=[["caylak","Çaylak",null],["avci","Soru Avcısı","soru100"],["makine","Soru Makinesi","soru500"],["efsane","Soru Efsanesi","soru5000"],["kusursuz","Mükemmeliyetçi","tam10"],
 ["mat","Matematik Ustası","d_mat"],["tr","Kelime Ustası","d_tr"],["fen","Genç Bilim İnsanı","d_fen"],["sos","Tarih Dedektifi","d_sos"],["ing","English Star","d_ing"],["din","Bilge Kalp","d_din"],["hay","Hayat Rehberi","d_hay"],["ink","Cumhuriyet Neferi","d_ink"],
 ["gece","Gece Kuşu","gece"],["sabah","Erkenci Kuş","sabah"],["alev","Seri Canavarı","seri30"],["elmas","Yüz Gün Efsanesi","seri100"],["kurt","Kitap Kurdu","kitap5"],["bilim","Laboratuvar Şefi","deney17"],["gezgin","Harita Ustası","haritaTam"],
 ["bilge","Bilge","atasoz7"],["gorev","Görev Ustası","gorev30"],["sezon","Sezon Yıldızı","sezon10"],["sezonE","Sezon Efsanesi","sezon30"],["elmasLig","Elmas Ligci","lig4"],["dost","Efsane Dost","pet4"],["sadik","Sadık Öğrenci","giris100"]];
/* çerçeveler: [id, ad, CSS sınıfı, gereken başarım veya "sezonN"/"takvim"] */
const SZ_CERCEVE=[["yok","Sade","",null],["bronz","Bronz","sz-crc-bronz","sezon:5"],["gumus","Gümüş","sz-crc-gumus","sezon:15"],["altin","Altın","sz-crc-altin","sezon:25"],["gokkusagi","Gökkuşağı","sz-crc-gokkusagi","sezon:30"],
 ["alev","Alev","sz-crc-alev","seri30"],["yildiz","Yıldız","sz-crc-yildiz","tam10"],["doga","Doğa","sz-crc-doga","deney5"],["okyanus","Okyanus","sz-crc-okyanus","haritaTam"],["kar","Kar Tanesi","sz-crc-kar","takvim20"],["mor","Galaksi","sz-crc-mor","puan10000"]];

/* ---------- Evcil hayvan ---------- */
const SZ_PET=[["kedi","Kedi",["🥚","🐱","😺","🐈","🦁"]],["kopek","Köpek",["🥚","🐶","🐕","🦮","🐺"]],["ejder","Ejderha",["🥚","🦎","🐊","🐲","🐉"]],["baykus","Baykuş",["🥚","🐣","🐥","🦉","🦅"]],["tavsan","Tavşan",["🥚","🐭","🐰","🐇","🦄"]],["penguen","Penguen",["🥚","🐣","🐧","🦭","🐋"]]];
const SZ_PET_EVRE=[0,30,150,400,1000],SZ_PET_EVRE_AD=["Yumurta","Bebek","Genç","Yetişkin","Efsane"];
const SZ_PET_AKS=[["yok","",0],["fiyonk","🎀",1],["sapka","🎩",2],["gozluk","🕶️",3],["tac","👑","sezon:20"],["yildiz","⭐",4]];
const szPetEvre=xp=>{let e=0;SZ_PET_EVRE.forEach((v,i)=>{if(xp>=v)e=i});return e};
function szPetGuncel(p){if(!p)return p;const bug=szOyGun(),fark=p.son?Math.max(0,szOyGunFark(p.son,bug)):0;
 if(fark>0){p={...p,tok:Math.max(0,(p.tok??80)-25*fark),mutlu:Math.max(0,(p.mutlu??80)-15*fark),son:bug,sev:0}}return p}

/* ---------- Sezon kartı ---------- */
const SZ_SEZON_XP=120,SZ_SEZON_MAX=30;
const szSezonSv=xp=>Math.min(SZ_SEZON_MAX,Math.floor(xp/SZ_SEZON_XP));
/* her seviyenin ödülü: [tür, değer, etiket] */
const SZ_SEZON_ODUL=[...Array(SZ_SEZON_MAX)].map((_,i)=>{const s=i+1;
 if(s===5)return["cerceve","bronz","Bronz çerçeve"];if(s===10)return["unvan","sezon","“Sezon Yıldızı” unvanı"];if(s===15)return["cerceve","gumus","Gümüş çerçeve"];
 if(s===20)return["aks","tac","Evcil hayvana 👑 taç"];if(s===25)return["cerceve","altin","Altın çerçeve"];if(s===30)return["cerceve","gokkusagi","Gökkuşağı çerçeve + “Sezon Efsanesi”"];
 if(s%3===0)return["mama",2,"2 mama 🍖"];return["kredi",s<10?5:s<20?10:15,(s<10?5:s<20?10:15)+" Kredi"]});
const SZ_AY_AD=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];

/* ---------- Etkinlik takvimi ---------- */
function szHicri(d){try{const p=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric"}).formatToParts(d);return{ay:+p.find(x=>x.type==="month").value,gun:+p.find(x=>x.type==="day").value}}catch{return null}}
const SZ_ETKINLIK={
 kis:{ad:"Kış Takvimi",emoji:"❄️",renk:"from-sky-600/40",bilgi:["Kar taneleri hep altı köşelidir.","Penguenler yalnızca Güney Yarımküre'de yaşar.","Türkiye'nin en soğuk yeri Erzurum ve Ardahan çevresidir.","Ayılar kış uykusunda kalp atışlarını yavaşlatır.","Buz sudan hafif olduğu için gölün üstü donar, altı canlı kalır.","Yılbaşında pek çok ülke yeni yılı farklı saatlerde karşılar."]},
 ramazan:{ad:"Ramazan Takvimi",emoji:"🌙",renk:"from-indigo-600/40",bilgi:["Ramazan, Hicri takvimin dokuzuncu ayıdır.","Kur'an-ı Kerim'in indirilmeye başlandığı ay Ramazan'dır.","Kadir Gecesi bin aydan hayırlıdır.","Oruç, sabır ve paylaşmayı öğretir.","Fitre, bayramdan önce ihtiyaç sahiplerine verilir.","Sahur, oruca başlamadan önce yenen yemektir."]},
 bayram:{ad:"Bayram Kutuları",emoji:"🍬",renk:"from-pink-600/40",bilgi:["Bayramda büyüklerin eli öpülür, küsler barışır.","Bayram, sevinci paylaşma zamanıdır.","Bayram ziyaretleri akraba bağlarını güçlendirir."]},
 nisan23:{ad:"23 Nisan Çocuk Bayramı",emoji:"🎈",renk:"from-red-600/40",bilgi:["TBMM 23 Nisan 1920'de açıldı.","Atatürk bu bayramı çocuklara armağan etti.","23 Nisan, dünyada çocuklara armağan edilen ilk bayramdır.","Bu günde dünyanın dört bir yanından çocuklar Türkiye'ye gelir."]},
 mayis19:{ad:"19 Mayıs Gençlik Haftası",emoji:"🏃",renk:"from-red-600/40",bilgi:["Atatürk 19 Mayıs 1919'da Samsun'a çıktı.","19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı'dır.","Atatürk, Bandırma Vapuru ile Samsun'a gitti."]},
 yaz:{ad:"Yaz Tatili Takvimi",emoji:"☀️",renk:"from-amber-500/40",bilgi:["Güneş ışığının Dünya'ya ulaşması yaklaşık 8 dakika sürer.","Yazın gölgede kalmak ve bol su içmek çok önemlidir.","Deniz suyu tuzlu olduğu için tatlı sudan daha kolay yüzülür.","Ağustos böcekleri sıcak havada daha çok öter."]},
 cumhuriyet:{ad:"Cumhuriyet Haftası",emoji:"🇹🇷",renk:"from-red-600/40",bilgi:["Cumhuriyet 29 Ekim 1923'te ilan edildi.","İlk Cumhurbaşkanımız Mustafa Kemal Atatürk'tür.","Ankara 13 Ekim 1923'te başkent oldu.","Cumhuriyet, halkın kendi kendini yönetmesidir."]},
 ogretmen:{ad:"Öğretmenler Haftası",emoji:"🍎",renk:"from-emerald-600/40",bilgi:["24 Kasım Öğretmenler Günü'dür.","Atatürk 'Başöğretmen' unvanını 24 Kasım 1928'de aldı.","Bu hafta öğretmenine bir teşekkür mesajı yazmaya ne dersin?"]}
};
function szEtkinlikBul(d){d=d||new Date();const ay=d.getMonth()+1,g=d.getDate(),y=d.getFullYear(),h=szHicri(d);
 const ar=(id,bas,bit,gun)=>({id,...SZ_ETKINLIK[id],anahtar:id+"-"+(id==="kis"&&ay===1?y-1:y)+(h&&(id==="ramazan"||id==="bayram")?"-"+(h.ay):""),gun,top:bit-bas+1});
 if(h&&h.ay===9)return ar("ramazan",1,30,h.gun);
 if(h&&h.ay===10&&h.gun<=3)return ar("bayram",1,3,h.gun);
 if(h&&h.ay===12&&h.gun>=10&&h.gun<=13)return ar("bayram",10,13,h.gun-9);
 if(ay===12)return ar("kis",1,31,g);
 if(ay===4&&g>=17&&g<=23)return ar("nisan23",17,23,g-16);
 if(ay===5&&g>=13&&g<=19)return ar("mayis19",13,19,g-12);
 if(ay===10&&g>=23&&g<=29)return ar("cumhuriyet",23,29,g-22);
 if(ay===11&&g>=18&&g<=24)return ar("ogretmen",18,24,g-17);
 if((ay===6&&g>=20)||ay===7||ay===8){const bas=new Date(y,5,20),gun=Math.floor((new Date(y,ay-1,g)-bas)/864e5)+1;return ar("yaz",1,73,gun)}
 return null}
function szSiradakiEtkinlik(){const d=new Date();for(let i=1;i<200;i++){const x=new Date(d.getTime()+i*864e5),e=szEtkinlikBul(x);if(e)return{...e,kalan:i}}return null}
/* kapı ödülü: gün numarasına göre, son gün büyük ödül */
const szKapiOdul=(e,gun)=>gun===e.top?["kredi",30,"30 Kredi + büyük sandık 🎉"]:[["kredi",5,"5 Kredi"],["xp",60,"60 sezon XP"],["mama",1,"1 mama 🍖"],["kredi",8,"8 Kredi"],["xp",90,"90 sezon XP"],["mama",2,"2 mama 🍖"]][(gun-1)%6];

/* ---------- Günlük görevler ---------- */
const szTohum=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}};
function szGorevUret(u){const g=parseInt(u&&u.grade)||5,r=szTohum((u&&u.id||"x")+szOyGun()),sec=a=>a[Math.floor(r()*a.length)];
 let dersler=[];try{dersler=Object.keys(ce[Math.min(8,Math.max(1,g))]||{})}catch{}dersler=dersler.filter(d=>szDersGrup(d));
 const kucuk=g<=3,L=[];
 L.push(sec([["soru",kucuk?10:15,(kucuk?10:15)+" soru çöz","📝"],["dogru",kucuk?8:12,(kucuk?8:12)+" doğru cevap ver","✅"],["soru",kucuk?15:20,(kucuk?15:20)+" soru çöz","📝"]]));
 if(dersler.length){const d=sec(dersler);L.push(["d_"+szDersGrup(d),5,d+" dersinden 5 doğru yap","📘"])}else L.push(["test",1,"1 test bitir","📚"]);
 L.push(sec([["test",2,"2 test bitir","📚"],["puan",40,"40 puan kazan","⭐"],["atasoz",1,"Atasözü mini testini çöz","📜"],["harita",1,"Harita oyununda bir tur oyna","🗺️"],["besle",1,"Evcil hayvanını besle","🍖"],["tam",1,"Bir testi hatasız bitir","💯"],["deney",1,"Bir deney yap","🧪"]]));
 return L}

/* ---------- Olay kaydı ---------- */
function szOlay(uid,tur,v){if(!uid)return;v=v||{};const o=szOyOku(uid),T=o.t,G=o.g,ek=(k,n)=>{n=n==null?1:n;T[k]=(T[k]||0)+n;G[k]=(G[k]||0)+n};
 const saat=new Date().getHours(),gun=new Date().getDay();
 if(tur==="soru"){ek("soru");v.dogru&&ek("dogru");if(saat>=21)ek("gece");if(saat<8&&saat>=4)ek("sabah");if(gun===0||gun===6)ek("hsonu");
  const dg=szDersGrup(v.ders);if(v.dogru&&dg)ek("d_"+dg);
  if(v.dogru&&o.pet){const p=szPetGuncel(o.pet);p.xp=(p.xp||0)+1;p.sayac=(p.sayac||0)+1;if(p.sayac>=5){p.sayac=0;p.mama=(p.mama||0)+1}o.pet=p}}
 else if(tur==="puan"){ek("puan",v.n||0);o.sezon.xp+=v.n||0}
 else if(tur==="test"){ek("test");if(v.n>0&&v.d===v.n)ek("tam")}
 else if(tur==="harita"){ek("harita");if(v.d>=10)ek("haritaTam")}
 else if(tur==="giris"){if(T.sonGiris===szOyGun())return;T.sonGiris=szOyGun();T.giris=(T.giris||0)+1}
 else ek(tur,v.n);
 szOyBasarimKontrol(uid,o);szOyYaz(uid,o)}
function szOyDis(uid){let seri=0,lig=0;try{const s=JSON.parse(localStorage.getItem("sezan_streak_"+uid)||"{}");seri=Math.max(s.best||0,s.count||0)}catch{}try{lig=(JSON.parse(localStorage.getItem("sz_lig_"+uid)||"{}").sv)||0}catch{}return{seri,lig}}
function szOyDeger(o,uid,k){const d=szOyDis(uid);if(k==="seri")return d.seri;if(k==="lig")return d.lig;if(k==="sezonSv")return Math.max(o.t.sezonSvMax||0,szSezonSv(o.sezon.xp));if(k==="petEvre")return o.pet?szPetEvre(o.pet.xp||0):0;return o.t[k]||0}
function szOyBasarimKontrol(uid,o){const yeni=[];SZ_BASARIM.forEach(b=>{if(!o.bas[b[0]]&&szOyDeger(o,uid,b[4])>=b[5]){o.bas[b[0]]=szOyGun();yeni.push(b)}});
 if(yeni.length)setTimeout(()=>window.dispatchEvent(new CustomEvent("sz-basarim",{detail:yeni})),1200);return yeni}
const szUnvanAcik=(o,un)=>!un[2]||!!o.bas[un[2]]||(o.acik.unvan||[]).includes(un[0]);
const szCerceveAcik=(o,c,uid)=>{if(!c[3])return!0;if((o.acik.cerceve||[]).includes(c[0]))return!0;if(/^sezon:/.test(c[3]))return!1;return!!o.bas[c[3]]};
const szUnvanAd=id=>(SZ_UNVAN.find(x=>x[0]===id)||[])[1]||"";
const szCerceveSinif=id=>(SZ_CERCEVE.find(x=>x[0]===id)||[])[2]||"";

/* sunucuya unvan/çerçeve/başarım sayısı yaz (profiles.unvan, profiles.cerceve, profiles.basarim) */
let szOySenkT=null,szOySenkYok=!1,szOySenkSon="";
function szOySenkron(uid,o){if(szOySenkYok||typeof A==="undefined"||!A||!uid)return;const v={unvan:szUnvanAd(o.unvan||"caylak"),cerceve:o.cerceve||"yok",basarim:Object.keys(o.bas).length},js=JSON.stringify(v);
 if(js===szOySenkSon)return;clearTimeout(szOySenkT);szOySenkT=setTimeout(()=>{A.from("profiles").update(v).eq("id",uid).then(({error})=>{if(error){if(/column|schema/i.test(error.message||""))szOySenkYok=!0}else szOySenkSon=js})},4000)}
