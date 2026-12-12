"use strict";
/* Sezan Akademi · mufredat/eksik-konular.js */
/* ---------- MEB müfredatında olup eksik kalan konular: anlatım + soru ---------- */
const SZ_EKSIK=[
// [sınıf, ders, konu, anlatım slaytları, sorular]
[1,"Türkçe","Okuduğunu Anlama",[
["📖","Metni okuyalım","Metni yavaş ve dikkatli okuruz.|Bilmediğimiz kelimeyi öğretmenimize sorarız.","Örnek: 'Ali parkta top oynadı.' cümlesini okuyunca Ali'nin ne yaptığını anlarız."],
["❓","Kim, ne, nerede?","Okuduktan sonra kendimize sorular sorarız.|Kim? Ne yaptı? Nerede? Ne zaman?","Örnek: 'Ayşe sabah okula gitti.' Kim? Ayşe. Nereye? Okula. Ne zaman? Sabah."],
["🖼️","Resimden anlam çıkarma","Metindeki resimler bize ipucu verir.|Resme bakıp ne olacağını tahmin edebiliriz.","Örnek: Resimde yağmur ve şemsiye varsa hikâyede hava yağmurludur."]],[
["'Ali parkta top oynadı.' Ali nerede top oynadı?","Parkta","Evde","Okulda","Bahçede","Cümlede 'parkta' yazıyor."],
["'Elif sabah süt içti.' Elif ne içti?","Süt","Su","Meyve suyu","Çay","Cümlede 'süt içti' yazıyor."],
["'Kedi ağaca tırmandı.' Kim ağaca tırmandı?","Kedi","Köpek","Kuş","Çocuk","Ağaca tırmanan kedidir."],
["'Can akşam kitap okudu.' Can ne zaman kitap okudu?","Akşam","Sabah","Öğlen","Gece yarısı","Cümlede 'akşam' yazıyor."],
["Bilmediğimiz bir kelimeyi görünce ne yaparız?","Öğretmenimize sorarız","Atlayıp geçeriz","Kitabı kapatırız","Ağlarız","Bilmediğimizi sorarak öğreniriz."],
["'Murat bahçeye çiçek dikti.' Murat ne dikti?","Çiçek","Ağaç","Domates","Fasulye","Cümlede 'çiçek dikti' yazıyor."]]],

[2,"Türkçe","Hece Bilgisi ve Alfabe",[
["🔤","Alfabemiz","Türk alfabesinde 29 harf vardır.|8 sesli (ünlü), 21 sessiz (ünsüz) harf bulunur.","Örnek: Sesli harfler: a, e, ı, i, o, ö, u, ü."],
["✂️","Hecelere ayırma","Her hecede bir sesli harf bulunur.|Kelimedeki sesli harf sayısı kadar hece vardır.","Örnek: ki-tap (2 hece), ar-ka-daş (3 hece)."],
["🔠","Alfabetik sıralama","Kelimeleri ilk harflerine göre alfabedeki sırayla dizeriz.|İlk harf aynıysa ikinci harfe bakarız.","Örnek: armut, elma, kiraz sıralaması alfabetiktir."]],[
["Türk alfabesinde kaç harf vardır?","29","26","30","21","Alfabemizde 29 harf vardır."],
["'Kalem' kelimesi kaç hecelidir?","2","1","3","4","ka-lem: 2 hece."],
["Hangisi sesli (ünlü) bir harftir?","e","k","m","t","a, e, ı, i, o, ö, u, ü sesli harflerdir."],
["'Bilgisayar' kelimesi kaç hecelidir?","4","3","5","2","bil-gi-sa-yar: 4 hece."],
["Hangi sıralama alfabetiktir?","ayva, çilek, muz","muz, ayva, çilek","çilek, muz, ayva","muz, çilek, ayva","a, ç, m sırası alfabeye uygundur."],
["Türk alfabesinde kaç sesli harf vardır?","8","6","10","21","8 sesli harf vardır."]]],

[2,"Türkçe","Dinleme ve Konuşma",[
["👂","İyi bir dinleyici","Konuşan kişinin yüzüne bakarız.|Sözünü kesmeden sonuna kadar dinleriz.","Örnek: Arkadaşımız anlatırken araya girmeyiz."],
["🗣️","Güzel konuşma","Anlaşılır ve uygun ses tonuyla konuşuruz.|Sırayla söz alırız, nazik kelimeler kullanırız.","Örnek: 'Lütfen', 'teşekkür ederim', 'özür dilerim' nazik sözlerdir."],
["🎭","Anlatma","Bir olayı başından sonuna sırayla anlatırız.|Önce, sonra, en sonunda gibi kelimeler kullanırız.","Örnek: Önce kahvaltı yaptım, sonra okula gittim, en sonunda eve döndüm."]],[
["İyi bir dinleyici ne yapar?","Sözü kesmeden dinler","Sürekli araya girer","Başka yere bakar","Bağırır","İyi dinleyici sözü kesmez."],
["Hangisi nazik bir sözdür?","Teşekkür ederim","Sus","Çekil","Bana ne","'Teşekkür ederim' nazik bir sözdür."],
["Sınıfta söz almak için ne yaparız?","Parmak kaldırırız","Bağırırız","Masaya vururuz","Ayağa fırlarız","Söz almak için parmak kaldırırız."],
["Bir olayı anlatırken hangi sıra doğrudur?","Önce, sonra, en sonunda","En sonunda, önce, sonra","Sonra, en sonunda, önce","Karışık anlatırız","Olaylar oluş sırasıyla anlatılır."],
["Biri konuşurken nereye bakarız?","Konuşan kişiye","Pencereye","Tavana","Telefona","Konuşana bakmak saygıdır."],
["Hangisi güzel konuşmanın özelliğidir?","Anlaşılır konuşmak","Çok hızlı konuşmak","Fısıldamak","Bağırmak","Anlaşılır konuşmak gerekir."]]],

[3,"Türkçe","Atasözleri ve Deyimler",[
["📜","Atasözü nedir?","Atalarımızın deneyimlerinden çıkan öğüt veren kısa sözlerdir.|Kalıplaşmıştır, kelimeleri değiştirilmez.","Örnek: 'Damlaya damlaya göl olur.' Küçük birikimler büyür."],
["💬","Deyim nedir?","Genellikle gerçek anlamından farklı bir anlam taşıyan kalıp sözlerdir.|Öğüt vermez, bir durumu anlatır.","Örnek: 'Göz atmak' kısaca bakmak demektir."],
["⚖️","Farkları","Atasözü genellikle cümle hâlindedir ve öğüt verir.|Deyim çoğu zaman mastarla (-mak, -mek) biter.","Örnek: 'Kulak vermek' deyimdir, 'Bugünün işini yarına bırakma' atasözüdür."]],[
["'Damlaya damlaya göl olur.' sözü ne anlatır?","Küçük birikimler büyür","Yağmur çok yağar","Göller kurur","Su israf edilmemeli","Az az biriktirilen şey zamanla çoğalır."],
["Hangisi bir deyimdir?","Göz atmak","Ağaç yaşken eğilir","Sakla samanı gelir zamanı","Damlaya damlaya göl olur","'Göz atmak' bir deyimdir."],
["'Kulak vermek' ne demektir?","Dikkatle dinlemek","Kulak ağrımak","Kulağı vermek","Bağırmak","Kulak vermek dikkatle dinlemektir."],
["Atasözlerinin özelliği hangisidir?","Öğüt verir","Hep soru sorar","Şiir gibi uzundur","Kelimeleri değişebilir","Atasözleri öğüt veren kalıp sözlerdir."],
["'Bugünün işini yarına bırakma.' ne öğütler?","İşleri ertelememeyi","Çok uyumayı","Tatil yapmayı","Yarın çalışmayı","İş zamanında yapılmalıdır."],
["'Etekleri zil çalmak' ne demektir?","Çok sevinmek","Çok üzülmek","Koşmak","Zil çalmak","Bu deyim çok sevinmeyi anlatır."]]],

[3,"Türkçe","Metin Türleri",[
["📚","Hikâye","Olay, kişi, yer ve zaman unsurları vardır.|Giriş, gelişme ve sonuç bölümlerinden oluşur.","Örnek: 'Tavşan ile Kaplumbağa' bir hikâyedir."],
["🎵","Şiir","Dizelerden ve kıtalardan oluşur.|Çoğu şiirde uyak (kafiye) bulunur.","Örnek: 'Kar yağar lapa lapa / Çocuklar koşar kapa' dizeleri uyaklıdır."],
["ℹ️","Bilgilendirici metin","Bir konu hakkında gerçek bilgi verir.|Hayal ürünü değildir.","Örnek: 'Arılar bal yapar ve çiçekleri tozlaştırır.' bilgilendirici bir cümledir."]],[
["Şiirdeki her bir satıra ne denir?","Dize","Paragraf","Bölüm","Sayfa","Şiirin satırlarına dize denir."],
["Hikâyede hangi unsur bulunur?","Olay, kişi, yer, zaman","Sadece dize","Sadece sayı","Sadece tablo","Hikâyenin dört temel unsuru vardır."],
["Bir konu hakkında gerçek bilgi veren metin hangisidir?","Bilgilendirici metin","Masal","Şiir","Fıkra","Bilgilendirici metin gerçek bilgi verir."],
["Hikâyenin bölümleri hangileridir?","Giriş, gelişme, sonuç","Başlık, dize, kıta","Soru, cevap, not","Tablo, grafik, şekil","Hikâye giriş, gelişme ve sonuçtan oluşur."],
["Dizelerin sonundaki ses benzerliğine ne denir?","Uyak (kafiye)","Başlık","Hece","Noktalama","Ses benzerliği uyaktır."],
["'Arılar bal yapar.' cümlesi hangi metin türüne uygundur?","Bilgilendirici","Masal","Şiir","Tiyatro","Gerçek bir bilgi verir."]]],

[3,"Matematik","Kütle, Sıvı Ölçme ve Paralarımız",[
["⚖️","Kütle ölçme","Kütleyi kilogram (kg) ve gram (g) ile ölçeriz.|1 kilogram = 1000 gramdır.","Örnek: Bir karpuz 3 kg, bir elma yaklaşık 150 g gelir."],
["🥛","Sıvı ölçme","Sıvıları litre (L) ile ölçeriz.|Yarım litre, çeyrek litre gibi ifadeler kullanırız.","Örnek: 2 tane yarım litrelik şişe 1 litre eder."],
["💰","Paralarımız","1 lira 100 kuruştur.|Banknot ve madeni paralarla alışveriş yaparız.","Örnek: 50 kuruş + 50 kuruş = 1 lira."]],[
["1 kilogram kaç gramdır?","1000","100","10","500","1 kg = 1000 g."],
["1 lira kaç kuruştur?","100","10","1000","50","1 lira = 100 kuruş."],
["Sıvıları hangi birimle ölçeriz?","Litre","Metre","Kilogram","Saat","Sıvılar litre ile ölçülür."],
["2 yarım litrelik şişe kaç litre eder?","1","2","4","Yarım","Yarım + yarım = 1 litre."],
["Hangisinin kütlesi en fazladır?","Karpuz","Elma","Kalem","Silgi","Karpuz en ağırıdır."],
["5 lira ile 3 liralık bir şey alırsak kaç lira para üstü alırız?","2","3","8","1","5 − 3 = 2 lira."]]],

[4,"Türkçe","Kök ve Ekler",[
["🌱","Kök","Kelimenin parçalanamayan, anlamlı en küçük parçasıdır.","Örnek: 'gözlükçü' kelimesinin kökü 'göz'dür."],
["🧩","Yapım eki","Kelimeye eklenince yeni bir anlam kazandırır.","Örnek: göz → gözlük, tuz → tuzluk. -lük yeni kelime yapar."],
["🔗","Çekim eki","Kelimenin anlamını değiştirmez, cümlede görev verir.|Çoğul eki -ler/-lar bir çekim ekidir.","Örnek: kitap → kitaplar, ev → evde."]],[
["'Gözlükçü' kelimesinin kökü nedir?","göz","gözlük","gözlükçü","gö","Kök anlamlı en küçük parçadır: göz."],
["Hangisinde yapım eki vardır?","tuzluk","evler","okulda","kitabı","-luk yeni bir kelime yapmıştır."],
["Hangisinde çekim eki vardır?","kalemler","kalemci","kalemlik","silgi","-ler çoğul çekim ekidir."],
["'Balıkçı' kelimesindeki -çı eki hangi türdendir?","Yapım eki","Çekim eki","Kök","Hiçbiri","Balıkçı yeni bir anlam taşır."],
["'Evde' kelimesindeki ek kelimenin anlamını değiştirir mi?","Hayır, çekim ekidir","Evet, yapım ekidir","Kelimenin köküdür","Ek yoktur","-de bulunma hâl ekidir."],
["'Çiçekçi' kelimesinin kökü nedir?","çiçek","çiçekçi","çi","çek","Kök: çiçek."]]],

[4,"Türkçe","Paragraf",[
["📄","Paragraf nedir?","Bir düşünceyi anlatan cümleler topluluğudur.|Paragrafa satır başından biraz içeride başlanır.","Örnek: Hikâyelerdeki her bölüm bir paragraftır."],
["🎯","Ana düşünce","Yazarın okura vermek istediği temel mesajdır.","Örnek: Arkadaşlık anlatılan bir paragrafın ana düşüncesi 'Dostluk değerlidir.' olabilir."],
["🏷️","Konu ve başlık","Konu, metnin neyi anlattığıdır.|Başlık konuyu kısaca özetler.","Örnek: Arılar anlatılan metne 'Çalışkan Arılar' başlığı uygundur."]],[
["Yazarın okura vermek istediği mesaja ne denir?","Ana düşünce","Başlık","Dize","Kafiye","Temel mesaja ana düşünce denir."],
["Paragrafın ilk satırına nasıl başlanır?","Biraz içeriden","En sağdan","Büyük boşluk bırakmadan sondan","Sayfanın ortasından","Paragraf girintili başlar."],
["Metnin neyi anlattığına ne denir?","Konu","Ana düşünce","Başlık","Paragraf","Metnin anlattığı şey konudur."],
["Ağaç dikmenin faydalarını anlatan bir metne hangi başlık uygundur?","Yeşil Bir Dünya İçin","Uzay Yolculuğu","Futbol Maçı","Denizde Tatil","Başlık konuya uygun olmalıdır."],
["Paragraf neyden oluşur?","Cümlelerden","Sadece bir kelimeden","Dizelerden","Sayılardan","Paragraf cümlelerden oluşur."],
["Bir paragrafta kaç ana düşünce olur?","Bir","Beş","Hiç","On","Her paragraf tek bir ana düşünce etrafında yazılır."]]],

[4,"Trafik Güvenliği","Trafikte Yaya ve Yolcu",[
["🚶","Güvenli yürüme","Kaldırımda yürürüz, kaldırım yoksa yolun solundan, gelen araçları görerek yürürüz.","Örnek: Kaldırımı olmayan köy yolunda yolun sol kenarından yürürüz."],
["🚦","Karşıdan karşıya geçme","Yaya geçidini, alt veya üst geçidi kullanırız.|Önce sola, sonra sağa, tekrar sola bakarız.","Örnek: Yaya ışığı yeşilse ve araçlar durduysa geçeriz."],
["🚗","Güvenli yolculuk","Araçta arka koltukta otururuz ve emniyet kemeri takarız.|Okul servisinde ayakta durmayız.","Örnek: 12 yaşından küçük çocuklar ön koltukta oturmamalıdır."]],[
["Kaldırımı olmayan yolda nereden yürümeliyiz?","Yolun solundan","Yolun ortasından","Yolun sağından, sırtımız araçlara dönük","Hiç fark etmez","Solda yürürsek gelen araçları görürüz."],
["Karşıdan karşıya geçerken önce hangi tarafa bakarız?","Sola","Sağa","Yukarı","Arkaya","Önce sol, sonra sağ, sonra tekrar sol."],
["Yaya ışığında hangi renk yandığında geçeriz?","Yeşil","Kırmızı","Turuncu","Mor","Yeşil ışık geçebilirsin demektir."],
["Araçta hangisini mutlaka takarız?","Emniyet kemeri","Kask","Gözlük","Şapka","Emniyet kemeri hayat kurtarır."],
["Çocuklar araçta nerede oturmalıdır?","Arka koltukta","Ön koltukta","Bagajda","Sürücünün kucağında","Çocuklar için en güvenli yer arka koltuktur."],
["Karşıdan karşıya geçmek için en güvenli yer hangisidir?","Yaya geçidi","İki park etmiş arabanın arası","Viraj","Kavşağın ortası","Yaya geçidi yayalar içindir."]]],

[4,"Trafik Güvenliği","Trafik İşaretleri ve Kuralları",[
["🛑","Trafik işaretleri","Trafik işaretleri sürücü ve yayalara yol gösterir.|Üçgen işaretler tehlike uyarısı, yuvarlak işaretler yasak ya da zorunluluk bildirir.","Örnek: 'DUR' işareti sekizgen ve kırmızıdır."],
["🚥","Trafik ışıkları","Kırmızı dur, sarı hazırlan, yeşil geç demektir.","Örnek: Sarı ışık yanınca sürücüler durmaya hazırlanır."],
["👮","Trafik polisi","Trafik polisinin işaretleri ışıklardan önce gelir.|Kurallara uymak hepimizin görevidir.","Örnek: Işık yeşil olsa bile polis dur derse durulur."]],[
["Trafik ışığında kırmızı ne anlama gelir?","Dur","Geç","Hızlan","Dön","Kırmızı ışık dur demektir."],
["'DUR' işaretinin şekli nedir?","Sekizgen","Üçgen","Kare","Yıldız","DUR işareti sekizgendir."],
["Üçgen trafik işaretleri genellikle neyi bildirir?","Tehlike uyarısını","Park yerini","Hastaneyi","Benzinliği","Üçgen işaretler uyarı işaretidir."],
["Işık yeşilken trafik polisi 'dur' işareti verirse ne yapılır?","Durulur","Geçilir","Korna çalınır","Hızlanılır","Trafik polisinin işareti önceliklidir."],
["Sarı ışık ne anlama gelir?","Hazırlan","Kesin geç","Dur ve in","Geri git","Sarı ışık hazırlan demektir."],
["Trafik kurallarına kim uymalıdır?","Herkes","Sadece sürücüler","Sadece polisler","Sadece büyükler","Kurallar yaya, yolcu ve sürücü herkes içindir."]]],

[5,"Türkçe","Paragraf",[
["🎯","Konu ve ana düşünce","Konu metnin neyi anlattığıdır.|Ana düşünce yazarın vermek istediği mesajdır.","Örnek: Konu 'kitap okumak', ana düşünce 'Kitap okumak insanı geliştirir.' olabilir."],
["🧱","Yardımcı düşünceler","Ana düşünceyi destekleyen, açıklayan düşüncelerdir.","Örnek: 'Kitap okuyan kişinin kelime hazinesi genişler.' yardımcı bir düşüncedir."],
["🏷️","Başlık","Başlık metnin konusunu ya da ana düşüncesini yansıtır.|Kısa ve dikkat çekici olmalıdır.","Örnek: Su tasarrufunu anlatan metne 'Her Damla Değerli' başlığı uygundur."],
["🔍","Soru çözme ipucu","Önce soru kökünü okuyun.|Sonra metinde anahtar kelimeleri bulun, metinde olmayan bilgiyi seçmeyin.","Örnek: 'Bu paragrafta değinilmemiştir' sorularında metinde geçmeyen seçeneği ararız."]],[
["Yazarın okura vermek istediği temel mesaja ne denir?","Ana düşünce","Konu","Başlık","Yardımcı düşünce","Temel mesaj ana düşüncedir."],
["Ana düşünceyi destekleyen düşüncelere ne denir?","Yardımcı düşünce","Konu","Başlık","Özet","Ana fikri destekleyen düşünceler yardımcı düşüncedir."],
["Su tasarrufunu anlatan bir metne hangi başlık en uygundur?","Her Damla Değerli","Uzayın Sırları","Futbolun Tarihi","Kış Tatili","Başlık konuyu yansıtmalıdır."],
["'Bu paragrafta hangisine değinilmemiştir?' sorusunda ne aranır?","Metinde geçmeyen bilgi","Metnin ilk cümlesi","En uzun seçenek","Başlık","Metinde olmayan bilgi aranır."],
["Paragraf sorularında ilk olarak ne yapılmalıdır?","Soru kökü okunmalı","Seçenekler ezberlenmeli","Metin atlanmalı","Rastgele işaretlenmeli","Soru kökü neyin arandığını gösterir."],
["'Metin neyi anlatıyor?' sorusu neyi sorar?","Konuyu","Ana düşünceyi","Yazarı","Başlığı","Neyi anlattığı konudur."]]],

[5,"Türkçe","Deyimler ve Atasözleri",[
["📜","Atasözü","Uzun deneyimlerden çıkmış, öğüt veren kalıp sözlerdir.|Genellikle bir yargı bildirir.","Örnek: 'Sakla samanı, gelir zamanı.' Gereksiz görünen şeyler bir gün işe yarar."],
["💬","Deyim","Çoğu mecaz anlamlı, kalıplaşmış söz gruplarıdır.|Genellikle öğüt vermez, bir durumu anlatır.","Örnek: 'Ağzı kulaklarına varmak' çok sevinmek demektir."],
["🔒","Kalıplaşma","Deyim ve atasözlerinin kelimeleri değiştirilemez.","Örnek: 'Damlaya damlaya göl olur' yerine 'Damlaya damlaya deniz olur' denmez."],
["🧭","Anlamı bulma","Sözün geçtiği cümleye ve duruma bakarız.|Kelimelerin gerçek anlamına takılmayız.","Örnek: 'Etekleri tutuşmak' telaşa kapılmaktır, gerçekten yanmak değildir."]],[
["'Ağzı kulaklarına varmak' deyiminin anlamı nedir?","Çok sevinmek","Çok konuşmak","Kulağı ağrımak","Bağırmak","Bu deyim büyük sevinci anlatır."],
["Hangisi bir atasözüdür?","Sakla samanı, gelir zamanı","Göz atmak","Kulak vermek","Etekleri tutuşmak","Öğüt veren kalıp söz atasözüdür."],
["'Etekleri tutuşmak' ne demektir?","Telaşa kapılmak","Ateş yakmak","Elbise almak","Dans etmek","Mecaz anlamda telaşlanmaktır."],
["Deyim ve atasözlerinin ortak özelliği nedir?","Kalıplaşmış olmaları","Hep soru olmaları","Sayı içermeleri","Şiir olmaları","Kelimeleri değiştirilemez."],
["'Ayağını yorganına göre uzat.' atasözü neyi öğütler?","Gelirine göre harcamayı","Uzun uyumayı","Yorgan almayı","Spor yapmayı","Kazancına göre harcamalısın."],
["'Kulak asmamak' deyimi ne anlama gelir?","Önemsememek","Dikkatle dinlemek","Kulağı duymamak","Şarkı söylemek","Söylenene aldırmamak demektir."]]],

[5,"Türkçe","Söz Sanatları",[
["🧑‍🎨","Kişileştirme","İnsana özgü özellikleri insan dışı varlıklara vermektir.","Örnek: 'Ağaçlar rüzgârla dans ediyordu.'"],
["🔁","Benzetme","Bir varlığı bir özelliği bakımından başka bir varlığa benzetmektir.|Genellikle 'gibi' kelimesi kullanılır.","Örnek: 'Kar gibi beyaz elleri vardı.'"],
["📈","Abartma","Bir durumu olduğundan çok büyük ya da küçük göstermektir.","Örnek: 'Sana bin kere söyledim!'"],
["🗣️","Konuşturma","İnsan dışındaki varlıkları konuşturmaktır.","Örnek: Masallarda tilkinin 'Merhaba karga kardeş!' demesi."]],[
["'Güneş bize gülümsüyordu.' cümlesinde hangi söz sanatı var?","Kişileştirme","Benzetme","Abartma","Konuşturma","Gülümsemek insana özgüdür."],
["'Aslan gibi güçlüydü.' cümlesinde hangi söz sanatı var?","Benzetme","Kişileştirme","Abartma","Konuşturma","'Gibi' ile benzetme yapılmıştır."],
["'Sana bin kere söyledim!' cümlesinde hangi söz sanatı var?","Abartma","Benzetme","Kişileştirme","Konuşturma","Durum olduğundan büyük anlatılmış."],
["Masalda kurbağanın 'Bana yardım et!' demesi hangi sanattır?","Konuşturma","Benzetme","Abartma","Ünlem","İnsan dışı varlık konuşmuştur."],
["Benzetmede genellikle hangi kelime kullanılır?","gibi","ama","çünkü","ve","Benzetmelerde 'gibi' sık kullanılır."],
["'Çiçekler susuzluktan ağlıyordu.' hangi sanata örnektir?","Kişileştirme","Benzetme","Abartma","Konuşturma","Ağlamak insana özgü bir davranıştır."]]],

[6,"Türkçe","Ekler ve Sözcük Yapısı",[
["🌱","Kök","Sözcüğün anlamlı en küçük parçasıdır.|İsim kökü ya da fiil kökü olabilir.","Örnek: 'yazıcı' sözcüğünün kökü 'yaz-' fiilidir."],
["🧩","Yapım ekleri","Yeni sözcük türetir, anlamı değiştirir.","Örnek: yaz- → yazı → yazıcı."],
["🔗","Çekim ekleri","Sözcüğün anlamını değiştirmez.|Çoğul, hâl, iyelik, şahıs ekleri çekim ekidir.","Örnek: kitap → kitaplarımızdan (çoğul + iyelik + hâl)."],
["🏗️","Sözcük yapısı","Basit: yapım eki almamış (göz).|Türemiş: yapım eki almış (gözlük).|Birleşik: iki sözcükten oluşmuş (bilgisayar).","Örnek: 'Hanımeli' birleşik bir sözcüktür."]],[
["'Gözlükçü' sözcüğü yapı bakımından nasıldır?","Türemiş","Basit","Birleşik","Kök","Yapım eki almıştır."],
["Hangisi birleşik bir sözcüktür?","Bilgisayar","Kalemlik","Evler","Okul","Bilgi + sayar birleşmiştir."],
["Hangisi çekim eki almıştır?","Kitaplar","Kitapçı","Kitaplık","Kitapsız","-lar çoğul çekim ekidir."],
["'Yazıcı' sözcüğünün kökü nedir?","yaz-","yazı","yazıcı","ya","Kök: yaz- (fiil)."],
["Yapım ekinin görevi nedir?","Yeni sözcük türetmek","Sadece çoğul yapmak","Kişi bildirmek","Sözcüğü kısaltmak","Yapım ekleri yeni sözcük yapar."],
["'Ağaç' sözcüğü yapı bakımından nasıldır?","Basit","Türemiş","Birleşik","Ek","Hiç yapım eki almamıştır."]]],

[6,"Türkçe","Zamirler",[
["🙋","Kişi zamirleri","İnsan adlarının yerini tutar.|ben, sen, o, biz, siz, onlar","Örnek: 'Ali geldi.' yerine 'O geldi.'"],
["👉","İşaret zamirleri","Varlıkların yerini işaret yoluyla tutar.|bu, şu, o, bunlar, şunlar, onlar","Örnek: 'Şunu bana uzatır mısın?'"],
["❓","Soru zamirleri","Varlıkların yerini soru yoluyla tutar.|kim, ne, hangisi, kaçı","Örnek: 'Kim geldi?'"],
["🔄","Belgisiz zamirler","Varlıkların yerini belirsiz olarak tutar.|biri, birkaçı, herkes, hepsi, kimse","Örnek: 'Herkes sınıfa girdi.'"]],[
["'Herkes bahçeye çıktı.' cümlesindeki zamir türü nedir?","Belgisiz zamir","Kişi zamiri","Soru zamiri","İşaret zamiri","'Herkes' belgisiz zamirdir."],
["Hangisi kişi zamiridir?","biz","bu","kim","hepsi","ben, sen, o, biz, siz, onlar kişi zamiridir."],
["'Bunu kim yaptı?' cümlesinde soru zamiri hangisidir?","kim","bunu","yaptı","Hiçbiri","'Kim' soru zamiridir."],
["'Şunu bana ver.' cümlesindeki 'şunu' hangi zamirdir?","İşaret zamiri","Kişi zamiri","Soru zamiri","Belgisiz zamir","İşaret yoluyla varlığın yerini tutar."],
["Zamirlerin görevi nedir?","İsimlerin yerini tutmak","Fiil çekimi yapmak","Cümleleri bağlamak","Sıfat yapmak","Zamirler adların yerini tutar."],
["'Kimse gelmedi.' cümlesinde zamir hangisidir?","kimse","gelmedi","Zamir yoktur","de","'Kimse' belgisiz zamirdir."]]],

[6,"Türkçe","Deyimler, Atasözleri ve Söz Sanatları",[
["📜","Atasözü ve deyim","Atasözü öğüt verir ve yargı bildirir.|Deyim bir durumu kalıp bir sözle anlatır.","Örnek: 'Ak akçe kara gün içindir.' (atasözü), 'Gözden düşmek' (deyim)."],
["🧑‍🎨","Kişileştirme","İnsana ait özellikleri başka varlıklara vermektir.","Örnek: 'Dağlar derin bir uykuya dalmıştı.'"],
["🔁","Benzetme","Zayıf olan güçlü olana bir yönden benzetilir.","Örnek: 'Bal gibi tatlı bir sesi vardı.'"],
["📈","Abartma ve karşıtlık","Abartma: durumu büyütmek.|Karşıtlık: zıt kavramları bir arada kullanmak.","Örnek: 'Gözyaşları sel oldu.' (abartma), 'Ağlarım hatıra geldikçe gülüştüklerimiz.' (karşıtlık)."]],[
["'Ak akçe kara gün içindir.' atasözü neyi öğütler?","Tasarruf yapmayı","Beyaz para almayı","Gece çalışmayı","Hep harcamayı","Zor günler için birikim yapılmalıdır."],
["'Gözden düşmek' deyiminin anlamı nedir?","Değerini kaybetmek","Gözü ağrımak","Düşüp yaralanmak","Uyumak","Birinin gözünde önemini yitirmektir."],
["'Dağlar uykuya dalmıştı.' cümlesinde hangi söz sanatı var?","Kişileştirme","Benzetme","Abartma","Karşıtlık","Uyumak insana özgüdür."],
["'Gözyaşları sel oldu.' cümlesinde hangi sanat var?","Abartma","Kişileştirme","Benzetme","Konuşturma","Durum olduğundan büyük anlatılmıştır."],
["'Bal gibi tatlı bir sesi vardı.' hangi sanata örnektir?","Benzetme","Abartma","Kişileştirme","Karşıtlık","Ses bala benzetilmiştir."],
["'Gülmek' ve 'ağlamak' kavramlarının birlikte kullanılması hangi sanattır?","Karşıtlık","Benzetme","Abartma","Kişileştirme","Zıt kavramlar karşıtlık oluşturur."]]],

[6,"Matematik","Üslü İfadeler ve İşlem Önceliği",[
["🔢","Üslü ifade","Bir sayının kendisiyle tekrarlı çarpımını kısaca gösterir.|aⁿ: a taban, n üstür.","Örnek: 2³ = 2 · 2 · 2 = 8."],
["⬛","Kare ve küp","Bir sayının 2. kuvvetine karesi, 3. kuvvetine küpü denir.","Örnek: 5² = 25, 3³ = 27."],
["1️⃣","Özel durumlar","Sıfırdan farklı her sayının 0. kuvveti 1'dir.|Bir sayının 1. kuvveti kendisidir.","Örnek: 7⁰ = 1, 9¹ = 9."],
["🧮","İşlem önceliği","Önce parantez, sonra üslü ifadeler, sonra çarpma-bölme, en son toplama-çıkarma yapılır.","Örnek: 2 + 3 · 2² = 2 + 3 · 4 = 2 + 12 = 14."]],[
["2⁴ ifadesinin değeri kaçtır?","16","8","6","32","2·2·2·2 = 16."],
["5² ifadesinin değeri kaçtır?","25","10","7","52","5·5 = 25."],
["8⁰ ifadesinin değeri kaçtır?","1","0","8","80","Sıfırdan farklı sayının 0. kuvveti 1'dir."],
["3³ ifadesinin değeri kaçtır?","27","9","6","33","3·3·3 = 27."],
["10 − 2 · 3 işleminin sonucu kaçtır?","4","24","5","16","Önce çarpma: 10 − 6 = 4."],
["(4 + 2)² işleminin sonucu kaçtır?","36","20","12","18","Önce parantez: 6² = 36."],
["2 + 3 · 2² işleminin sonucu kaçtır?","14","20","100","12","2 + 3·4 = 2 + 12 = 14."]]],

[7,"Türkçe","Söz Sanatları",[
["🔁","Benzetme (Teşbih)","Benzeyen, kendisine benzetilen, benzetme yönü ve edatından oluşur.","Örnek: 'Ahmet aslan gibi güçlüdür.' Ahmet benzeyen, aslan benzetilen, güçlü benzetme yönü, gibi edattır."],
["🧑‍🎨","Kişileştirme ve konuşturma","Kişileştirme insan özelliğini başka varlıklara vermek, konuşturma onları konuşturmaktır.","Örnek: 'Rüzgâr kulağıma bir şarkı fısıldadı.'"],
["📈","Abartma","Bir durumu olduğundan aşırı büyük ya da küçük göstermektir.","Örnek: 'Öyle bağırdı ki dağlar yerinden oynadı.'"],
["⚖️","Karşıtlık ve soru sorma","Karşıtlık zıt kavramları bir arada kullanmaktır.|Soru sorma, cevap beklemeden duyguyu güçlendirmek için soru sormaktır.","Örnek: 'Ne güzel şeydir bu memleket, değil mi?'"]],[
["'Ahmet aslan gibi güçlüdür.' cümlesinde benzetme yönü nedir?","Güçlü","Ahmet","Aslan","gibi","Benzetme yönü ortak özelliktir."],
["'Rüzgâr kulağıma şarkı fısıldadı.' cümlesinde hangi sanat var?","Kişileştirme","Abartma","Karşıtlık","Benzetme","Fısıldamak insana özgüdür."],
["'Öyle bağırdı ki dağlar yerinden oynadı.' hangi sanattır?","Abartma","Benzetme","Kişileştirme","Soru sorma","Durum aşırı büyütülmüştür."],
["Zıt kavramların bir arada kullanılması hangi sanattır?","Karşıtlık","Abartma","Benzetme","Konuşturma","Buna karşıtlık (tezat) denir."],
["Benzetmenin temel ögeleri hangileridir?","Benzeyen ve kendisine benzetilen","Özne ve yüklem","Kök ve ek","Dize ve kıta","Benzetmenin iki temel ögesi vardır."],
["Masalda tilkinin konuşması hangi sanata örnektir?","Konuşturma","Abartma","Karşıtlık","Benzetme","İnsan dışı varlık konuşmaktadır."]]],

[7,"Türkçe","Metin Türleri",[
["📖","Hikâye ve roman","Hikâye kısa, tek bir olay etrafında gelişir.|Roman uzun, birçok olay ve kişi içerir.","Örnek: 'Kaşağı' bir hikâye, 'Çalıkuşu' bir romandır."],
["📰","Haber ve makale","Haber güncel bir olayı 5N1K ile verir.|Makale bir düşünceyi kanıtlarla savunur.","Örnek: 'Dün şehrimize kar yağdı.' haber cümlesidir."],
["✉️","Biyografi ve otobiyografi","Biyografi başka birinin hayatını anlatır.|Otobiyografide kişi kendi hayatını yazar.","Örnek: 'Atatürk'ün hayatı' kitabı başkası yazdıysa biyografidir."],
["📔","Günlük ve anı","Günlük, olayların yaşandığı gün tarih atılarak yazılır.|Anı, geçmişte yaşananların üzerinden zaman geçtikten sonra yazılır.","Örnek: '12 Mart: Bugün ilk kez bisiklete bindim.' bir günlüktür."]],[
["Bir kişinin kendi hayatını anlattığı türe ne denir?","Otobiyografi","Biyografi","Roman","Makale","Kendi hayatını yazmak otobiyografidir."],
["Olayların yaşandığı gün tarih atılarak yazılan tür hangisidir?","Günlük","Anı","Roman","Masal","Günlük her gün tarihli yazılır."],
["Güncel bir olayı 5N1K sorularıyla veren tür hangisidir?","Haber","Şiir","Masal","Anı","Haber 5N1K'ye cevap verir."],
["Hikâye ile romanın farkı nedir?","Roman daha uzun ve çok olaylıdır","Hikâye daha uzundur","Romanda kişi yoktur","Hikâyede olay yoktur","Roman daha kapsamlıdır."],
["Başka birinin hayatını anlatan tür hangisidir?","Biyografi","Otobiyografi","Günlük","Fıkra","Başkasının hayatı biyografidir."],
["Bir düşünceyi kanıtlarla savunan yazı türü hangisidir?","Makale","Masal","Fıkra","Şiir","Makale düşünceyi kanıtlarla savunur."]]],

[8,"Türkçe","Deyimler ve Atasözleri",[
["📜","Atasözü","Toplumun ortak deneyiminden çıkan, öğüt veren kalıp sözlerdir.","Örnek: 'Sütten ağzı yanan yoğurdu üfleyerek yer.' Kötü bir deneyim insanı tedbirli yapar."],
["💬","Deyim","Kalıplaşmış, çoğunlukla mecaz anlamlı söz gruplarıdır.","Örnek: 'Dilinde tüy bitmek' bir şeyi defalarca söylemekten yorulmaktır."],
["🔍","Anlam ilişkisi","Sorularda deyim ya da atasözünün cümlede verdiği anlamı buluruz.|Bağlamı okumak çok önemlidir.","Örnek: 'Bu işi hallederiz, merak etme; dereyi görmeden paçaları sıvama.' Erken davranma uyarısıdır."],
["🎯","LGS ipucu","Seçeneklerdeki deyimlerin anlamlarını tek tek düşünün.|Cümledeki duruma en uygun olanı seçin.","Örnek: Çok sevinmeyi anlatan durum için 'etekleri zil çalmak' uygundur."]],[
["'Dilinde tüy bitmek' deyiminin anlamı nedir?","Bir şeyi defalarca söylemekten yorulmak","Çok susamak","Hasta olmak","Yeni dil öğrenmek","Defalarca tekrar etmekten yorulmaktır."],
["'Sütten ağzı yanan yoğurdu üfleyerek yer.' atasözü ne anlatır?","Kötü deneyim insanı tedbirli yapar","Süt sıcak içilmez","Yoğurt faydalıdır","Acele etmek iyidir","Zarar gören kişi sonra çok dikkatli olur."],
["'Dereyi görmeden paçaları sıvama.' atasözü neyi öğütler?","Erken davranmamayı","Yüzme öğrenmeyi","Acele etmeyi","Pantolon almayı","Zamanı gelmeden harekete geçme."],
["Çok sevinmeyi anlatan deyim hangisidir?","Etekleri zil çalmak","Burnundan solumak","Gözü korkmak","Ağzı açık kalmak","Etekleri zil çalmak büyük sevinçtir."],
["'Burnundan solumak' deyimi ne anlama gelir?","Çok öfkelenmek","Nezle olmak","Koşmak","Mutlu olmak","Çok kızgın olmayı anlatır."],
["'Bin işittim, bir görmedim.' cümlesiyle anlatılan nedir?","Duyulanla görülenin farklı olduğu","Çok saymak","Görme bozukluğu","Sessiz olmak","Söylentilere güvenilmeyebileceğini anlatır."]]],

[8,"Türkçe","Metin Türleri",[
["📖","Edebi metinler","Hikâye, roman, masal, şiir, tiyatro duygu ve hayal ağırlıklıdır.","Örnek: Fabl, hayvanların konuştuğu ve ders veren bir türdür."],
["ℹ️","Bilgilendirici metinler","Makale, deneme, fıkra (köşe yazısı), haber, biyografi bilgi ve düşünce ağırlıklıdır.","Örnek: Deneme yazarın kendi kendine konuşur gibi samimi anlattığı türdür."],
["🗂️","Sohbet ve röportaj","Sohbet, yazarın okuruyla konuşur gibi yazdığı türdür.|Röportaj, bir kişiyle görüşmeye dayanır.","Örnek: Ünlü bir bilim insanıyla yapılan soru-cevap yazısı röportajdır."],
["🎭","Tiyatro","Sahnede oynanmak için yazılır, diyalog ağırlıklıdır.|Komedi, trajedi, dram türleri vardır.","Örnek: Karagöz ile Hacivat geleneksel Türk tiyatrosudur."]],[
["Hayvanların konuştuğu ve ders veren tür hangisidir?","Fabl","Makale","Röportaj","Biyografi","Fabl ders veren hayvan hikâyesidir."],
["Yazarın kendi kendine konuşur gibi samimi anlattığı tür hangisidir?","Deneme","Haber","Röportaj","Makale","Deneme samimi bir türdür."],
["Bir kişiyle görüşmeye dayanan tür hangisidir?","Röportaj","Masal","Fabl","Şiir","Röportaj görüşmeye dayanır."],
["Sahnede oynanmak için yazılan tür hangisidir?","Tiyatro","Roman","Deneme","Makale","Tiyatro sahne içindir."],
["Karagöz ile Hacivat hangi türe örnektir?","Geleneksel Türk tiyatrosu","Roman","Haber","Deneme","Gölge oyunu geleneksel tiyatrodur."],
["Hangisi bilgilendirici bir metin türüdür?","Makale","Masal","Fabl","Şiir","Makale bilgi ve düşünce verir."]]]
];
(()=>{try{for(const[g,d,k,an,qs]of SZ_EKSIK){if(!ce[g])continue;ce[g][d]=ce[g][d]||{};if(!ce[g][d][k])ce[g][d][k]=qs.map(r=>({q:r[0],a:r[1],w:[r[2],r[3],r[4]],ex:r[5]||""}));SZ_ANLAT[g]=SZ_ANLAT[g]||{};SZ_ANLAT[g][d]=SZ_ANLAT[g][d]||{};if(!SZ_ANLAT[g][d][k])SZ_ANLAT[g][d][k]=an}}catch(err){console.warn("SZ_EKSIK",err)}})();
