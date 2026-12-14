"use strict";
/* Sezan Akademi · kesfet/atasozleri.js
   Atasözü ve Deyim Köşesi: günün atasözü/deyimi, liste, arama, favori, günlük mini test.
   Biçim: [metin ({süslü} parantezdeki kelime boşluk doldurmada sorulur), anlam, örnek cümle] */
const SZ_ATASOZ=[
 ["Damlaya damlaya {göl} olur.","Küçük birikimler zamanla büyük bir varlık oluşturur.","Her gün 10 lira biriktirdi, damlaya damlaya göl oldu."],
 ["Bugünün işini {yarına} bırakma.","Yapılması gereken iş vaktinde yapılmalı, ertelenmemelidir.","Ödevini hemen yaptı; bugünün işini yarına bırakmadı."],
 ["Ağaç yaşken {eğilir}.","İnsan küçük yaşta kolay eğitilir, iyi alışkanlıklar erken kazanılır.","Kitap okuma sevgisini küçükken kazandı; ağaç yaşken eğilir."],
 ["Sakla samanı, gelir {zamanı}.","Değersiz görünen şeyler bir gün işe yarayabilir.","Eski kutuları atmadı, proje ödevinde işine yaradı."],
 ["Bir elin nesi var, iki elin {sesi} var.","Birlikte çalışmak tek başına çalışmaktan daha verimlidir.","Sınıfça el ele verip bahçeyi bir günde temizlediler."],
 ["Komşu komşunun {külüne} muhtaçtır.","Komşular her zaman birbirine ihtiyaç duyar, yardımlaşmalıdır.","Elektrik kesilince komşumuzdan fener aldık."],
 ["Ayağını yorganına göre {uzat}.","Harcamalarını gelirine göre ayarla.","Harçlığı bitmesin diye ayağını yorganına göre uzattı."],
 ["Sabır acıdır, meyvesi {tatlıdır}.","Sabretmek zordur ama sonunda güzel sonuçlar verir.","Aylarca çalıştı ve sonunda sınavı kazandı."],
 ["Dost kara günde {belli} olur.","Gerçek dost zor zamanda yanında olandır.","Hastalandığında her gün arayan arkadaşı gerçek dostuydu."],
 ["Emek olmadan {yemek} olmaz.","Çalışmadan bir şey elde edilemez.","Başarı için emek vermek gerektiğini biliyordu."],
 ["Üzüm üzüme baka baka {kararır}.","İnsanlar birbirinden etkilenir, arkadaşlarına benzer.","Çalışkan arkadaşları sayesinde o da derslerine sarıldı."],
 ["Ak akçe kara gün {içindir}.","Biriktirilen para zor günlerde işe yarar.","Biriktirdiği para bozulan bisikleti tamir ettirmeye yetti."],
 ["Gülü seven {dikenine} katlanır.","Bir şeyi seven, onun zorluklarına da katlanır.","Futbolu sevdiği için zorlu antrenmanlara katlandı."],
 ["İşleyen demir {ışıldar}.","Çalışan insan her zaman gelişir ve parlar.","Her gün piyano çaldıkça daha da ustalaştı."],
 ["Bin bilsen de bir bilene {danış}.","Ne kadar bilgili olursan ol, bilenin fikrini almalısın.","Projesini öğretmenine danışıp daha da geliştirdi."],
 ["Söz gümüşse sükût {altındır}.","Bazen konuşmamak, konuşmaktan daha değerlidir.","Tartışma büyümesin diye susmayı tercih etti."],
 ["Tatlı dil yılanı {deliğinden} çıkarır.","Güzel ve kibar konuşarak her işi çözebilirsin.","Kibar konuşunca küs arkadaşıyla hemen barıştı."],
 ["Az olsun, {öz} olsun.","Miktarı az ama kalitesi yüksek olan şey daha değerlidir.","Uzun değil ama anlamlı bir yazı yazdı."],
 ["Acele işe {şeytan} karışır.","Aceleyle yapılan işte hata olur.","Testi hızlı bitirmeye çalışınca kolay soruları yanlış yaptı."],
 ["Ne ekersen onu {biçersin}.","Ne yaparsan karşılığını onunla alırsın.","Herkese iyilik yaptığı için herkes onu seviyordu."],
 ["Her yokuşun bir {inişi} vardır.","Her zorluğun sonunda bir kolaylık gelir.","Zor geçen sınav haftasının ardından tatil geldi."],
 ["Mum dibine {ışık} vermez.","İnsan en yakınındakilere bazen faydalı olamaz.","Herkese matematik anlatan abisi kardeşine vakit ayıramadı."],
 ["Bilmemek ayıp değil, {öğrenmemek} ayıptır.","Bir şeyi bilmemek normaldir; öğrenmeye çalışmamak ayıptır.","Anlamadığı konuyu sormaktan çekinmedi."],
 ["Gönül ne kahve ister ne kahvehane, gönül {sohbet} ister.","İnsanlar için asıl değerli olan dostça konuşma ve ilgidir.","Dedesi hediyeden çok onunla sohbet etmesine sevindi."],
 ["Yalancının mumu yatsıya kadar {yanar}.","Yalan uzun süre saklanamaz, kısa sürede ortaya çıkar.","Ödevini yaptığını söyledi ama yalanı hemen anlaşıldı."],
 ["Ateş düştüğü yeri {yakar}.","Bir acıyı en çok, onu yaşayan hisseder.","Kaybın acısını en çok ailesi hissediyordu."],
 ["Taşıma su ile değirmen {dönmez}.","Sürekli dışarıdan yardımla bir iş yürütülemez.","Hep arkadaşının ödevine bakarak öğrenemeyeceğini anladı."],
 ["Bal tutan {parmağını} yalar.","Değerli bir işin başında olan, ondan faydalanır.","Pastaneyi işleten amcası her gün tatlı yiyordu."],
 ["Keskin sirke {küpüne} zarar.","Çabuk sinirlenen insan en çok kendine zarar verir.","Öfkelenip kalemini kırdı, sonra yazacak kalemi kalmadı."],
 ["Kervan yolda {düzülür}.","İşler başladıktan sonra zamanla yoluna girer.","Kulübü kurduklarında eksikleri vardı ama zamanla düzeldi."],
 ["Rüzgâr eken {fırtına} biçer.","Kötülük yapan, daha büyük kötülükle karşılaşır.","Herkesle kavga eden çocuk sonunda yalnız kaldı."],
 ["Akıl akıldan {üstündür}.","Herkesin fikri farklıdır; bir başkası daha iyi çözüm bulabilir.","Arkadaşının önerisi sorunu çok daha kolay çözdü."],
 ["Birlikten {kuvvet} doğar.","Birleşen insanlar daha güçlü olur.","Takım halinde çalışınca turnuvayı kazandılar."],
 ["Sağlık {varlıktan} iyidir.","Sağlık her türlü zenginlikten değerlidir.","Dedem, 'Paran olmasa da olur, yeter ki sağlığın olsun' derdi."],
 ["İyilik eden {iyilik} bulur.","İyilik yapan karşılığında iyilik görür.","Kaybolan kediyi sahibine götürdü, ertesi gün ona hediye geldi."],
 ["Her işte bir {hayır} vardır.","Kötü görünen olayların da sonunda iyi bir tarafı olabilir.","Otobüsü kaçırdı ama yürürken eski arkadaşıyla karşılaştı."],
 ["Erken kalkan {yol} alır.","İşine erken başlayan, işini daha çabuk ve kolay bitirir.","Sabah erken kalkıp ödevini öğlene kadar bitirdi."],
 ["Dereyi görmeden {paçaları} sıvama.","Bir iş kesinleşmeden ona göre hazırlık yapma.","Maç başlamadan kutlama yapmaya kalktılar."],
 ["Yuvayı dişi kuş {yapar}.","Bir evin düzeni ve mutluluğu, onu çekip çevirenin emeğine bağlıdır.","Annesinin emeğiyle evleri her zaman sıcacıktı."],
 ["Görünen köy {kılavuz} istemez.","Açıkça belli olan bir şeyi kanıtlamaya gerek yoktur.","Kimin kazandığı belliydi, görünen köy kılavuz istemezdi."],
 ["Kaz gelecek yerden {tavuk} esirgenmez.","Büyük kazanç beklenen yerde küçük harcamalardan kaçınılmaz.","Kitap almak için harçlığını harcadı, çünkü bilgi daha değerliydi."],
 ["Ummadığın taş baş {yarar}.","Önemsiz sanılan biri ya da şey beklenmedik bir etki yapabilir.","Hiç beklenmeyen takım şampiyon oldu."],
 ["Göz görmeyince gönül {katlanır}.","Uzakta olan şeyin yokluğuna daha kolay alışılır.","Tableti göremeyince oynamayı hiç düşünmedi."],
 ["Aç ayı {oynamaz}.","İhtiyacı karşılanmayan kişiden iş beklenmez.","Kahvaltı yapmadan okula gelince derse odaklanamadı."],
 ["Bir fincan kahvenin kırk yıl {hatırı} vardır.","Küçük bir iyilik bile uzun süre unutulmaz.","Yıllar önce yardım ettiği komşusu onu hiç unutmadı."],
 ["Ağlamayan çocuğa {meme} vermezler.","İsteğini dile getirmeyen kişinin ihtiyacı fark edilmez.","Kitap istediğini söyleyince öğretmeni hemen getirdi."],
 ["Eşek hoşaftan ne {anlar}.","Bir şeyin değerini bilmeyen kişi ondan zevk alamaz.","Değerli tabloya bakmadan geçip gitti."],
 ["El elden {üstündür}.","Her zaman birinden daha usta biri bulunur.","Kendini en iyi oyuncu sanıyordu ama turnuvada daha iyisini gördü."],
 ["Dilin kemiği {yoktur}.","İnsan düşünmeden her şeyi söyleyebilir; bu yüzden söze dikkat etmek gerekir.","Kızgınken söylediği sözlere sonradan çok pişman oldu."],
 ["Yerin kulağı {vardır}.","Gizli sanılan şeyler bir şekilde duyulur.","Sürpriz parti planını fısıldarken bile dikkat ettiler."],
 ["Zaman her şeyin {ilacıdır}.","Pek çok üzüntü ve sorun zamanla geçer.","Taşındığı için üzgündü ama zamanla yeni okuluna alıştı."],
 ["Sona kalan {dona} kalır.","Bir işi geciktiren fırsatı kaçırır.","Kayıt için son güne kalınca kontenjan dolmuştu."],
 ["Sütten ağzı yanan yoğurdu {üfleyerek} yer.","Bir kez zarar gören, benzer durumlarda çok dikkatli olur.","Bir kez bisikletten düşünce kaskı hiç çıkarmadı."],
 ["Kılıç kınını {keser}.","Sert ve öfkeli davranış en çok sahibine zarar verir.","Her şeye kızdığı için sonunda arkadaşsız kaldı."],
 ["Ne doğrarsan aşına, o gelir {kaşığına}.","Yaptığın her şeyin sonucuyla sen karşılaşırsın.","Dersleri boşladığı için karnesi zayıf geldi."],
 ["Bin işit, bir {söyle}.","Çok dinle, az konuş.","Toplantıda herkesi dinledi, en sonda tek ama etkili bir fikir söyledi."],
 ["Gemisini kurtaran {kaptandır}.","Zor durumdan kendini kurtarabilen akıllı ve beceriklidir.","Son dakikada projeyi toparladı, gemisini kurtardı."],
 ["Dost acı {söyler}.","Gerçek dost, hoşuna gitmese de doğruyu söyler.","Arkadaşı hatasını yüzüne söyledi, çünkü onu seviyordu."],
 ["Söz ola kese {savaşı}, söz ola kestire başı.","Söz çok güçlüdür: güzel bir söz kavgayı bitirir, kötü bir söz büyük zarara yol açar.","Arabulucunun yatıştırıcı sözleri kavgayı hemen bitirdi."]
];
const SZ_DEYIM=[
 ["Gözden {düşmek}","Değerini, saygınlığını yitirmek.","Yalan söyleyince arkadaşlarının gözünden düştü."],
 ["Etekleri zil {çalmak}","Çok sevinmek.","Karnesini görünce etekleri zil çaldı."],
 ["Kulak {kabartmak}","Gizlice dinlemeye çalışmak.","Yan masadaki konuşmaya kulak kabarttı."],
 ["Burnu {havada}","Kendini beğenmiş, kibirli.","Yarışmayı kazanınca burnu havada dolaşmaya başladı."],
 ["Ağzı kulaklarına {varmak}","Çok sevinmek, sevinçten gülümsemek.","Hediyesini açınca ağzı kulaklarına vardı."],
 ["Göz {kulak} olmak","Bir şeyi korumak, gözetmek.","Annem çıkarken kardeşime göz kulak olmamı istedi."],
 ["Pabucu dama {atılmak}","Değerini yitirip unutulmak, gözden düşmek.","Yeni telefon gelince eskisinin pabucu dama atıldı."],
 ["Dili {tutulmak}","Şaşkınlık ya da heyecandan konuşamamak.","Sahneye çıkınca dili tutuldu."],
 ["Ateş {pahası}","Çok pahalı.","Meyveler bu kış ateş pahasıydı."],
 ["Kılı kırk {yarmak}","Bir işi çok titiz ve ayrıntılı yapmak.","Ödevini kılı kırk yararak hazırladı."],
 ["Ayaklarına {kara} sular inmek","Çok yorulmak.","Bütün gün yürüyünce ayaklarına kara sular indi."],
 ["Gözü {tutmak}","Beğenmek.","Mağazadaki mavi montu gözü tuttu."],
 ["Diken üstünde {olmak}","Çok tedirgin, huzursuz olmak.","Sınav sonucunu beklerken diken üstündeydi."],
 ["Burnundan {solumak}","Çok öfkelenmek.","Maçı kaybedince burnundan soluyordu."],
 ["Kafa {patlatmak}","Bir konu üzerinde çok düşünmek.","Zor problem için saatlerce kafa patlattı."],
 ["Eli {açık}","Cömert.","Dedem çok eli açık biridir, herkese yardım eder."],
 ["Eli {sıkı}","Cimri, para harcamaktan kaçınan.","Eli sıkı olduğu için hiç dondurma ısmarlamazdı."],
 ["Ağzı {sıkı}","Sır tutan, sır vermeyen.","Ona güvenebilirsin, çok ağzı sıkıdır."],
 ["Gözünü {dört} açmak","Çok dikkatli olmak.","Karşıdan karşıya geçerken gözünü dört aç."],
 ["İğneyle kuyu {kazmak}","Çok zor bir işi sabırla, azar azar yapmak.","Bu kocaman kütüphaneyi iğneyle kuyu kazar gibi kurdu."],
 ["Pireyi deve {yapmak}","Küçük bir şeyi çok büyütmek.","Kalemi kırıldı diye pireyi deve yaptı."],
 ["Dört {gözle} beklemek","Çok sabırsızlıkla beklemek.","Yaz tatilini dört gözle bekliyordu."],
 ["Kulak {asmamak}","Önemsememek, dinlememek.","Uyarılara kulak asmayınca ıslandı."],
 ["Eteğindeki taşları {dökmek}","İçinde tuttuğu bütün dertleri söylemek.","Annesine eteğindeki taşları döktü ve rahatladı."],
 ["Yüzü {kızarmak}","Utanmak.","Öğretmen onu övünce yüzü kızardı."],
 ["Gözü {pek}","Cesur, korkusuz.","Gözü pek itfaiyeci yangına hemen koştu."],
 ["Dünyaya {kazık} çakmak","Çok uzun yaşamak, hiç ölmeyecekmiş gibi davranmak.","Kimse dünyaya kazık çakmaz, zamanı iyi kullanmalı."],
 ["Taş {kesilmek}","Şaşkınlıktan donup kalmak.","Sürprizi görünce taş kesildi."],
 ["Başı {göğe} ermek","Çok sevinmek, onur duymak.","Kitabı basılınca başı göğe erdi."],
 ["Ağzında {bakla} ıslanmamak","Sır saklayamamak.","Onun ağzında bakla ıslanmaz, sürprizi hemen söyler."],
 ["Gözden {kaçırmak}","Fark etmemek.","Son soruyu gözden kaçırmış."],
 ["Kollarını {sıvamak}","Bir işe girişmek, hazırlanmak.","Bahçeyi düzenlemek için kollarını sıvadı."],
 ["Ayağını {denk} almak","Dikkatli davranmak.","Müdür geldi, ayağını denk al."],
 ["Gözüne {uyku} girmemek","Endişe ya da heyecandan uyuyamamak.","Gezi heyecanından gözüne uyku girmedi."],
 ["Kalbi {kırılmak}","Üzülmek, gücenmek.","Doğum gününü unutunca kalbi kırıldı."],
 ["Yerinde {saymak}","Hiç ilerleme kaydetmemek.","Ders çalışmayınca notları yerinde saydı."],
 ["Ağzını {havaya} açmak","Fırsatı kaçırıp eli boş kalmak.","Geç kalınca biletler bitti, ağzını havaya açtı."],
 ["Göze {girmek}","Beğenilmek, sevilmek.","Çalışkanlığıyla öğretmeninin gözüne girdi."],
 ["Ateşe {atılmak}","Tehlikeli bir işe girişmek.","Arkadaşı için ateşe atılmaktan çekinmezdi."],
 ["Kulağına {küpe} olmak","Yaşanan olaydan ders almak.","O gün yaşadıkları kulağına küpe oldu."],
 ["Dilinde {tüy} bitmek","Aynı şeyi defalarca söylemekten bıkmak.","Odanı topla demekten dilimde tüy bitti."],
 ["Ağır {başlı}","Ciddi, olgun.","Ablam çok ağır başlı bir insandır."],
 ["Etekleri {tutuşmak}","Çok telaşlanmak.","Otobüsü kaçıracağını anlayınca etekleri tutuştu."],
 ["Burnunun {dibinde}","Çok yakınında.","Aradığı gözlük burnunun dibindeydi."],
 ["İnce {eleyip} sık dokumak","Bir işi çok titiz yapmak.","Proje için ince eleyip sık dokudular."],
 ["Gönlünü {almak}","Kırılan birini sevindirip barıştırmak.","Küsen kardeşinin gönlünü çikolatayla aldı."],
 ["Sabrı {taşmak}","Artık dayanamamak.","Gürültü bitmeyince sabrı taştı."],
 ["Kafası {karışmak}","Ne yapacağını bilememek.","Çok seçenek görünce kafası karıştı."],
 ["Tepesi {atmak}","Birden çok sinirlenmek.","Haksızlığa uğrayınca tepesi attı."],
 ["Hapı {yutmak}","Çok kötü bir duruma düşmek.","Ödevini evde unuttuğunu anlayınca hapı yuttuğunu düşündü."],
 ["Göbeğini {kaşımak}","Boş oturmak, hiçbir iş yapmamak.","Herkes çalışırken o göbeğini kaşıyordu."],
 ["Aklı {başına} gelmek","Hatasını anlayıp doğru davranmaya başlamak.","Düşük notu görünce aklı başına geldi."],
 ["Ayvayı {yemek}","Kötü bir duruma düşmek.","Anahtarı içeride unutunca ayvayı yedik."],
 ["Ser {verip} sır vermemek","Ölse bile sırrı söylememek.","Ser verdi, sır vermedi."],
 ["İşi {yokuşa} sürmek","Bir işi zorlaştırıp yapmamak için bahaneler üretmek.","Odasını toplamamak için işi yokuşa sürdü."],
 ["Ağzının {payını} almak","Sert bir karşılık alıp susmak zorunda kalmak.","Kaba konuşunca ağzının payını aldı."]
];
const szAtTemiz=s=>s.replace(/[{}]/g,"");
const szAtKelime=s=>(s.match(/\{([^}]+)\}/)||[])[1]||"";
const szAtGun=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)};
const szAtBugun=()=>{const n=szAtGun();return{a:SZ_ATASOZ[n%SZ_ATASOZ.length],d:SZ_DEYIM[(n*7+3)%SZ_DEYIM.length]}};
const szAtOku=uid=>{try{return JSON.parse(localStorage.getItem("sz_atasoz_"+(uid||"misafir")))||{}}catch{return{}}};
const szAtYaz=(uid,o)=>{try{localStorage.setItem("sz_atasoz_"+(uid||"misafir"),JSON.stringify(o))}catch{}};
const szAtKar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

const SZ_AT_GRUP=[["sevin","sevin"],["öfke","ofke"],["sinir","ofke"],["kötü bir dur","kotu"],["dikkat","dikkat"],["telaş","telas"],["tedirgin","telas"],["huzursuz","telas"],["değer","deger"],["beğen","begen"],["titiz","titiz"],["karşılığ","karsilik"],["sonucuyla","karsilik"],["kötülük","karsilik"],["konuş","konus"],["gerçek dost","dost"],["zarar","zarar"],["biriktir","birikim"],["birikim","birikim"],["harcama","birikim"],["yorul","yorgun"],["çalışan","emek"],["çalışmadan","emek"],["emek","emek"],["sabr","sabir"],["sabır","sabir"],["birlikte","birlik"],["birleş","birlik"]];
const szAtGrup=m=>{const l=m.toLocaleLowerCase("tr-TR");const g=SZ_AT_GRUP.find(([k])=>l.includes(k));return g?g[1]:l};
function szAtTestUret(){
 const T=[],tum=[...SZ_ATASOZ.map(x=>["a",x]),...SZ_DEYIM.map(x=>["d",x])],sec=szAtKar(tum).slice(0,8);
 sec.forEach(([tur,x],i)=>{const havuz=tur==="a"?SZ_ATASOZ:SZ_DEYIM,gx=szAtGrup(x[1]),diger=szAtKar(havuz.filter(y=>y!==x&&szAtGrup(y[1])!==gx));
  if(i%3===0){const k=szAtKelime(x[0]),yan=szAtKar([...new Set(diger.map(y=>szAtKelime(y[0])).filter(w=>w&&w.toLocaleLowerCase("tr-TR")!==k.toLocaleLowerCase("tr-TR")))]).slice(0,3);
   T.push({metin:"Boşluğu doldur:",cumle:x[0].replace(/\{[^}]+\}/,"_____"),secenek:szAtKar([k,...yan]),dogru:k,x})}
  else if(i%3===1)T.push({metin:"“"+szAtTemiz(x[0])+"” ne anlama gelir?",secenek:szAtKar([x[1],...diger.slice(0,3).map(y=>y[1])]),dogru:x[1],x});
  else T.push({metin:"Bu anlama gelen "+(tur==="a"?"atasözü":"deyim")+" hangisi?",cumle:x[1],secenek:szAtKar([szAtTemiz(x[0]),...diger.slice(0,3).map(y=>szAtTemiz(y[0]))]),dogru:szAtTemiz(x[0]),x})});
 return T}

function SzAtasozuKosesi({u,onPuan,onKapat}){
 const h=e.createElement,uid=u&&u.id,[sekme,setSekme]=z("gun"),[ara,setAra]=z(""),[kayit,setKayit]=z(()=>szAtOku(uid)),
  [test,setTest]=z(null),[ti,setTi]=z(0),[tdogru,setTdogru]=z(0),[tcev,setTcev]=z(null);
 const bug=szAtBugun(),gun=new Date().toLocaleDateString("sv-SE"),fav=kayit.fav||[];
 const favla=m=>{const f=fav.includes(m)?fav.filter(x=>x!==m):[...fav,m],y={...kayit,fav:f};setKayit(y);szAtYaz(uid,y)};
 const ses=t=>{try{He[t]()}catch{}};
 const kart=(x,tur,buyuk)=>h("div",{key:x[0],className:`sz-at-kart p-4 rounded-2xl border ${buyuk?"bg-gradient-to-br from-amber-600/25 to-slate-900 border-amber-400/40":"bg-white/5 border-white/10"}`},
  h("div",{className:"flex items-start gap-2"},h("p",{className:`flex-1 font-black ${buyuk?"text-xl":"text-sm"}`},szAtTemiz(x[0])),
   h("button",{onClick:()=>favla(x[0]),"aria-label":"Favori",className:"text-lg"},fav.includes(x[0])?"⭐":"☆")),
  h("p",{className:`text-white/80 mt-1.5 ${buyuk?"text-sm":"text-xs"}`},x[1]),
  x[2]&&h("p",{className:"text-[11px] text-white/50 italic mt-1.5"},"Örnek: "+x[2]),
  h("p",{className:"text-[9px] font-black uppercase mt-2 "+(tur==="a"?"text-amber-300":"text-sky-300")},tur==="a"?"Atasözü":"Deyim"));
 const kap="fixed inset-0 z-[130] bg-[#0b0a14] text-white overflow-y-auto sz-atasoz";
 const ust=(t,fn)=>h("div",{className:"sticky top-0 z-10 flex items-center gap-3 px-4 py-3 bg-[#0b0a14]/95 border-b border-white/10"},
  h("button",{onClick:fn,className:"w-10 h-10 rounded-xl bg-white/10 font-black","aria-label":"Geri"},"←"),h("p",{className:"flex-1 font-black text-lg"},t),
  test&&ti<test.length&&h("span",{className:"text-xs font-black text-white/70"},(ti+1)+"/"+test.length+" · ✅ "+tdogru));

 /* mini test */
 if(test){const s=test[ti];
  if(!s){const ilk=kayit.testGun!==gun;return h("div",{className:kap},ust("📝 Mini Test",()=>setTest(null)),
   h("div",{className:"max-w-md mx-auto p-6 text-center sz-at-son"},h("div",{className:"text-7xl mt-6"},tdogru>=7?"🏆":tdogru>=5?"🎉":"📚"),
    h("p",{className:"text-4xl font-black mt-3"},tdogru+"/"+test.length),
    h("p",{className:"text-white/70 mt-2"},tdogru>=7?"Muhteşem! Dilimizin inceliklerini çok iyi biliyorsun.":tdogru>=5?"Çok iyi! Her gün yeni bir atasözü öğrenmeye devam.":"Listeye göz at, yarın daha iyisini yaparsın!"),
    h("p",{className:"mt-3 text-amber-300 font-black text-sm"},kayit.odul===gun?"Bugünün ödülü alındı ✔ (+"+(kayit.oduluPuan||0)+" puan)":""),
    h("div",{className:"flex gap-3 mt-6"},h("button",{onClick:()=>{setTest(szAtTestUret());setTi(0);setTdogru(0);setTcev(null)},className:"flex-1 py-3 rounded-2xl bg-amber-600 font-black"},"🔁 Yeni test"),
     h("button",{onClick:()=>setTest(null),className:"flex-1 py-3 rounded-2xl bg-white/10 font-black"},"Köşeye dön"))))}
  const cevap=v=>{if(tcev!=null)return;const ok=v===s.dogru;ses(ok?"correct":"wrong");setTcev(v);const yeni=tdogru+(ok?1:0);if(ok)setTdogru(yeni);
   setTimeout(()=>{setTcev(null);if(ti+1>=test.length){ses("reveal");if(kayit.odul!==gun&&yeni>0){const y={...kayit,odul:gun,oduluPuan:yeni*5,testGun:gun,enIyi:Math.max(kayit.enIyi||0,yeni)};setKayit(y);szAtYaz(uid,y);onPuan&&onPuan(yeni*5)}
    else{const y={...kayit,testGun:gun,enIyi:Math.max(kayit.enIyi||0,yeni)};setKayit(y);szAtYaz(uid,y)}}if(ti+1>=test.length)try{szOlay(uid,"atasoz")}catch{}setTi(ti+1)},ok?900:2200)};
  return h("div",{className:kap},ust("📝 Mini Test",()=>setTest(null)),
   h("div",{className:"max-w-xl mx-auto p-4"},h("div",{className:"h-1.5 rounded-full bg-white/10 overflow-hidden mb-4"},h("div",{className:"h-full bg-amber-400 transition-all",style:{width:ti/test.length*100+"%"}})),
    h("p",{className:"sz-at-soru font-black text-lg"},s.metin),s.cumle&&h("p",{className:"mt-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-base font-bold"},s.cumle),
    h("div",{className:"grid gap-2 mt-4"},s.secenek.map((v,k)=>h("button",{key:k,"data-cevap":v===s.dogru?"d":"y",onClick:()=>cevap(v),disabled:tcev!=null,
     className:`p-3.5 rounded-2xl text-left text-sm font-bold border ${tcev!=null?(v===s.dogru?"bg-emerald-600 border-emerald-400":v===tcev?"bg-rose-600 border-rose-400":"bg-white/5 border-white/10 opacity-60"):"bg-white/10 border-white/15 hover:bg-white/20"}`},v))),
    tcev!=null&&h("p",{className:"mt-4 text-xs text-white/70 p-3 rounded-xl bg-white/5"},"💡 "+szAtTemiz(s.x[0])+": "+s.x[1])))}

 const liste=sekme==="a"?SZ_ATASOZ.map(x=>["a",x]):sekme==="d"?SZ_DEYIM.map(x=>["d",x]):[...SZ_ATASOZ.map(x=>["a",x]),...SZ_DEYIM.map(x=>["d",x])].filter(([,x])=>fav.includes(x[0]));
 const q=ara.trim().toLocaleLowerCase("tr-TR"),suzul=q?liste.filter(([,x])=>(szAtTemiz(x[0])+" "+x[1]).toLocaleLowerCase("tr-TR").includes(q)):liste;
 return h("div",{className:kap},ust("📜 Atasözü ve Deyim Köşesi",onKapat),
  h("div",{className:"max-w-xl mx-auto p-4"},
   h("div",{className:"flex gap-1.5 mb-4 overflow-x-auto"},[["gun","☀️ Bugün"],["a","📜 Atasözleri ("+SZ_ATASOZ.length+")"],["d","💬 Deyimler ("+SZ_DEYIM.length+")"],["fav","⭐ Favoriler ("+fav.length+")"]].map(([k,t])=>
    h("button",{key:k,"data-sekme":k,onClick:()=>setSekme(k),className:`shrink-0 px-3 py-2 rounded-xl text-xs font-black ${sekme===k?"bg-amber-600":"bg-white/10 text-white/60"}`},t))),
   sekme==="gun"?h("div",{className:"grid gap-3"},
    h("p",{className:"text-[11px] font-black uppercase text-white/50"},"Günün atasözü"),kart(bug.a,"a",!0),
    h("p",{className:"text-[11px] font-black uppercase text-white/50 mt-2"},"Günün deyimi"),kart(bug.d,"d",!0),
    h("button",{"data-at":"test",onClick:()=>{setTest(szAtTestUret());setTi(0);setTdogru(0);setTcev(null);ses("click")},className:"mt-3 p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-black font-black text-left"},
     h("p",{className:"text-lg"},"📝 Günlük mini test"),h("p",{className:"text-xs font-bold opacity-80"},kayit.odul===gun?"Bugünün ödülünü aldın. Yine de pratik yapabilirsin!":"8 soru · her doğruya 5 puan (günde bir kez)"),
     kayit.enIyi!=null&&h("p",{className:"text-[11px] font-black mt-1"},"🏆 En iyi: "+kayit.enIyi+"/8"))):
   h("div",null,h("input",{value:ara,onChange:v=>setAra(v.target.value),placeholder:"🔎 Ara: kelime ya da anlam…",className:"w-full p-3 rounded-2xl bg-white/10 border border-white/15 text-sm mb-3 outline-none"}),
    h("div",{className:"grid gap-2"},suzul.length?suzul.map(([t,x])=>kart(x,t)):h("p",{className:"text-center text-sm text-white/50 p-6"},sekme==="fav"?"Henüz favorin yok. Beğendiğin maddedeki ☆ işaretine dokun.":"Sonuç bulunamadı.")))))}
