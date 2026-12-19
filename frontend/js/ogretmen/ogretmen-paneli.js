// Öğretmen paneli (sınıf, kod, öğrenci istatistikleri, ödev) + öğrenci tarafı "Sınıfım" kartı
// Tablolar: siniflar, sinif_uyeleri, sinif_odevleri, odev_teslim, rpc sinif_katil (SQL yöneticide)
function szKonuSorular(g,ders,konu,n){const f=((ce[g]||{})[ders]||{})[konu];if(!f)return szDnmSoru(g,ders,n);const R=[],gor=new Set,ok=x=>x&&x.q&&x.a&&x.w&&x.w.length>=3&&!gor.has(x.q);
 if(typeof f=="function"){for(let i=0;i<n*8&&R.length<n;i++){try{const x=f();ok(x)&&(gor.add(x.q),R.push(x))}catch{}}}else szDnmKar(f.filter(ok)).slice(0,n).forEach(x=>R.push(x));
 return R.map(x=>({q:String(x.q),a:String(x.a),opts:szDnmKar([x.a,...x.w.slice(0,3)]).map(String),ex:x.ex||"",ders,konu}))}
const szOgYuzde=(d,t)=>t?Math.round(100*d/t):0;
const szOgTarih=s=>s?new Date(s+(String(s).length<=10?"T12:00:00":"")).toLocaleDateString("tr-TR",{day:"numeric",month:"short"}):"";
function szOgOzet(veri){const o={g:{},k:{},...(veri||{})},bg=szG();let d=0,y=0,akt=0;for(let i=0;i<7;i++){const x=o.g[szGEk(bg,-i)];x&&x.d+x.y&&(akt++,d+=x.d,y+=x.y)}
 const zayif=Object.entries(o.k).filter(([,v])=>v.d+v.y>=5).map(([k,v])=>({k,p:szOgYuzde(v.d,v.d+v.y)})).sort((a,b)=>a.p-b.p).slice(0,2);
 const son=Object.keys(o.g).filter(g=>o.g[g].d+o.g[g].y>0).sort().pop();return{d,y,akt,zayif,son}}
const szOgKutu="p-4 rounded-2xl bg-slate-900/80 border border-white/10";
const szOgGirdi="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-sm font-bold";

function SzOgretmenPaneli({me}){const h=e.createElement;
 const[siniflar,setSiniflar]=z(null),[yok,setYok]=z(!1),[sec,setSec]=z(null),[uyeler,setUyeler]=z([]),[istat,setIstat]=z({}),[odevler,setOdevler]=z([]),[teslim,setTeslim]=z([]),[sek,setSek]=z("ogr"),
  [yeniAd,setYeniAd]=z(""),[yeniSv,setYeniSv]=z(String(parseInt(me&&me.grade)||5)),[od,setOd]=z(null),[acikOdev,setAcikOdev]=z(null),[msj,setMsj]=z(""),[banka,setBanka]=z(!1);
 const yukle=async()=>{if(!A)return;const{data,error}=await A.from("siniflar").select("*").eq("ogretmen_id",me.id).order("created_at",{ascending:!1});if(error){szTabloYok(error)?setYok(!0):setMsj(error.message);setSiniflar([]);return}setSiniflar(data||[])};
 te(()=>{yukle()},[me&&me.id]);
 const detay=async S=>{setSec(S);setSek("ogr");setMsj("");const[u,o]=await Promise.all([A.from("sinif_uyeleri").select("*").eq("sinif_id",S.id),A.from("sinif_odevleri").select("*").eq("sinif_id",S.id).order("created_at",{ascending:!1})]);
  const U=u.data||[],O=o.data||[];setUyeler(U);setOdevler(O);
  if(U.length){const{data}=await A.from("ogrenci_istat").select("user_id,veri,updated_at").in("user_id",U.map(x=>x.user_id));const m={};(data||[]).forEach(x=>m[x.user_id]=x);setIstat(m)}else setIstat({});
  if(O.length){const{data}=await A.from("odev_teslim").select("*").in("odev_id",O.map(x=>x.id));setTeslim(data||[])}else setTeslim([])};
 const olustur=async()=>{const ad=yeniAd.trim();if(ad.length<2)return setMsj("Sınıfa bir ad ver (ör. 6-A Matematik).");const kod=szRastgele(6).toUpperCase();
  const{error}=await A.from("siniflar").insert({ogretmen_id:me.id,ogretmen_ad:me.name||"",ad,seviye:yeniSv,kod});if(error)return setMsj(szTabloYok(error)?"Önce Supabase kurulumu yapılmalı.":"Oluşturulamadı: "+error.message);setYeniAd("");setMsj("✅ Sınıf oluşturuldu. Kodu öğrencilerine ver.");yukle()};
 const sinifSil=async S=>{if(!confirm(S.ad+" silinsin mi? Ödevler ve üyelikler de silinir."))return;await A.from("siniflar").delete().eq("id",S.id);setSec(null);yukle()};
 const cikar=async x=>{if(!confirm(x.user_name+" sınıftan çıkarılsın mı?"))return;await A.from("sinif_uyeleri").delete().eq("sinif_id",sec.id).eq("user_id",x.user_id);detay(sec)};
 const odevVer=async()=>{if(!od)return;let satir;
  if(od.kaynak==="banka"){const ids=od.secili||[];if(!ids.length)return setMsj("Bankandan en az 1 soru seç.");const{data:Q,error:e1}=await A.from("ogretmen_sorular").select("*").in("id",ids);if(e1||!Q||!Q.length)return setMsj("Sorular alınamadı"+(e1?": "+e1.message:"."));
   const sor=ids.map(i=>Q.find(x=>x.id===i)).filter(Boolean).map(szBankaSoru),ders=od.ders||sor[0].ders||"Genel",konu=od.konu||(sor.every(x=>x.konu&&x.konu===sor[0].konu)?sor[0].konu:"Öğretmen soruları");
   satir={sinif_id:sec.id,baslik:(od.baslik||"").trim()||"✍️ "+ders+" · öğretmenin soruları",ders,konu,soru_sayisi:sor.length,son_tarih:od.son||null,sorular:sor}}
  else{if(!od.ders||!od.konu)return setMsj("Ders ve konu seç.");satir={sinif_id:sec.id,baslik:(od.baslik||"").trim()||od.konu,ders:od.ders,konu:od.konu,soru_sayisi:od.n||10,son_tarih:od.son||null}}
  const{error}=await A.from("sinif_odevleri").insert(satir);
  if(error)return setMsj(/sorular/.test(error.message||"")?"Kendi sorularınla ödev vermek için yöneticinin Supabase kurulumunu yapması gerekiyor.":"Ödev verilemedi: "+error.message);setOd(null);setMsj("✅ Ödev verildi.");detay(sec)};
 const odevSil=async O=>{if(!confirm("Ödev silinsin mi?"))return;await A.from("sinif_odevleri").delete().eq("id",O.id);detay(sec)};
 const kopyala=async t=>{try{await navigator.clipboard.writeText(t);setMsj("📋 Kopyalandı")}catch{prompt("Kopyala:",t)}};
 const baslik=h("div",{className:"flex items-center gap-3 mb-4"},sec&&h("button",{onClick:()=>{setSec(null);setMsj("")},"data-og":"geri",className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),
  h("div",null,h("h2",{className:"text-2xl font-black italic uppercase"},sec?sec.ad:"👩‍🏫 Sınıflarım"),h("p",{className:"text-[11px] text-white/50"},sec?sec.seviye+". sınıf · kod: "+sec.kod:"Sınıf oluştur, kodu öğrencilerine ver, ilerlemelerini takip et.")));
 const mesaj=msj&&h("p",{"data-og-msj":"1",className:"text-xs font-bold text-amber-200 mb-3"},msj);
 if(yok)return h("div",{className:"sz-ogretmen"},baslik,h("div",{className:szOgKutu+" text-sm text-amber-200"},"Öğretmen paneli için yöneticinin Supabase'de sınıf tablolarını kurması gerekiyor."));
 if(siniflar===null)return h("div",{className:"sz-ogretmen"},baslik,h("p",{className:"text-white/50 text-sm"},"Yükleniyor…"));
 // Sınıf listesi
 if(banka)return h(SzSoruBankasi,{me,onKapat:()=>setBanka(!1)});
 if(!sec)return h("div",{className:"sz-ogretmen space-y-3"},baslik,mesaj,
  h("button",{"data-og":"banka",onClick:()=>{setMsj("");setBanka(!0)},className:"w-full "+szOgKutu+" flex items-center gap-3 text-left"},h("span",{className:"text-3xl"},"📚"),h("div",{className:"flex-1"},h("p",{className:"font-black"},"Soru Bankam"),h("p",{className:"text-[11px] text-white/50"},"Kendi sorularını yaz, sınıfına test olarak gönder")),h("span",{className:"text-white/40 font-black"},"›")),
  h("div",{className:szOgKutu+" space-y-2"},h("p",{className:"font-black text-sm"},"➕ Yeni sınıf"),h("input",{value:yeniAd,onChange:x=>setYeniAd(x.target.value),maxLength:40,placeholder:"Sınıf adı (ör. 6-A)","data-og":"ad",className:szOgGirdi}),
   h("div",{className:"flex gap-2"},h("select",{value:yeniSv,onChange:x=>setYeniSv(x.target.value),className:szOgGirdi+" flex-1"},[1,2,3,4,5,6,7,8].map(g=>h("option",{key:g,value:String(g),className:"text-black"},g+". sınıf"))),
    h("button",{onClick:olustur,"data-og":"olustur",className:"px-5 rounded-xl bg-emerald-600 font-black text-sm"},"Oluştur"))),
  siniflar.length?siniflar.map(S=>h("button",{key:S.id,"data-og-sinif":S.id,onClick:()=>detay(S),className:"w-full text-left "+szOgKutu+" flex items-center gap-3"},h("div",{className:"text-3xl"},"🏫"),
   h("div",{className:"flex-1"},h("p",{className:"font-black"},S.ad),h("p",{className:"text-[11px] text-white/50"},S.seviye+". sınıf")),h("span",{className:"font-mono font-black text-amber-300 px-2 py-1 rounded-lg bg-white/5"},S.kod))):
   h("p",{className:"text-sm text-white/50 text-center py-6"},"Henüz sınıfın yok. Yukarıdan ilk sınıfını oluştur!"));
 // Sınıf detayı
 const g=parseInt(sec.seviye)||5,dersler=Object.keys(ce[g]||{}),ozet=uyeler.map(x=>({x,o:szOgOzet(istat[x.user_id]&&istat[x.user_id].veri)}));
 const sinifZayif=(()=>{const t={};uyeler.forEach(x=>{const v=istat[x.user_id]&&istat[x.user_id].veri;v&&v.k&&Object.entries(v.k).forEach(([k,s])=>{t[k]=t[k]||{d:0,y:0,n:0};t[k].d+=s.d;t[k].y+=s.y;t[k].n++})});
  return Object.entries(t).filter(([,s])=>s.d+s.y>=8).map(([k,s])=>({k,p:szOgYuzde(s.d,s.d+s.y),n:s.n})).sort((a,b)=>a.p-b.p).slice(0,5)})();
 const davet="Sezan Akademi'de "+sec.ad+" sınıfına katıl!\n1) https://sezanakademi.onrender.com adresine gir ve giriş yap\n2) Ana sayfa → 🏫 Sınıfım → kod: "+sec.kod;
 const ogrSek=h("div",{className:"space-y-2"},
  h("div",{className:szOgKutu+" flex items-center gap-3"},h("div",{className:"flex-1"},h("p",{className:"text-[10px] font-black text-white/50 uppercase"},"Katılım kodu"),h("p",{"data-og-kod":"1",className:"text-3xl font-black font-mono tracking-widest text-amber-300"},sec.kod)),
   h("button",{onClick:()=>kopyala(davet),className:"px-3 py-2 rounded-xl bg-white/10 text-xs font-black"},"📋 Davet"),h("a",{href:"https://wa.me/?text="+encodeURIComponent(davet),target:"_blank",rel:"noreferrer",className:"px-3 py-2 rounded-xl bg-emerald-600 text-xs font-black"},"💬")),
  sinifZayif.length>0&&h("div",{className:szOgKutu},h("p",{className:"text-xs font-black mb-2"},"📉 Sınıfın zorlandığı konular"),sinifZayif.map(z_=>h("div",{key:z_.k,className:"flex items-center gap-2 text-xs py-1"},h("span",{className:"flex-1 truncate"},z_.k.replace("|"," › ")),h("span",{className:"text-white/40"},z_.n+" öğr."),h("span",{className:"font-black "+(z_.p<50?"text-rose-300":"text-amber-300")},"%"+z_.p)))),
  h("p",{className:"text-xs font-black text-white/50 uppercase pt-2"},"Öğrenciler ("+uyeler.length+")"),
  ozet.length?ozet.map(({x,o})=>h("div",{key:x.user_id,"data-og-ogr":x.user_id,className:szOgKutu},h("div",{className:"flex items-center gap-2"},h("p",{className:"font-black flex-1"},x.user_name||"Öğrenci"),h("button",{onClick:()=>cikar(x),className:"text-[10px] text-rose-300 font-bold"},"Çıkar")),
   h("div",{className:"grid grid-cols-3 gap-2 mt-2 text-center"},[["7 gün soru",o.d+o.y],["Başarı","%"+szOgYuzde(o.d,o.d+o.y)],["Aktif gün",o.akt+"/7"]].map(([a,b])=>h("div",{key:a,className:"p-2 rounded-xl bg-white/5"},h("p",{className:"text-[9px] text-white/50"},a),h("p",{className:"font-black"},b)))),
   h("p",{className:"text-[10px] text-white/50 mt-2"},"Son çalışma: "+(o.son?szOgTarih(o.son):"bilgi yok")+(o.zayif.length?" · Zorlandığı: "+o.zayif.map(q=>q.k.split("|")[1]+" %"+q.p).join(", "):"")))):
   h("p",{className:"text-sm text-white/50 text-center py-4"},"Henüz katılan öğrenci yok. Kodu paylaş!"));
 const konular=od&&od.ders?Object.keys((ce[g]||{})[od.ders]||{}):[];
 const odevSek=h("div",{className:"space-y-2"},
  od?h("div",{className:szOgKutu+" space-y-2"},h("p",{className:"font-black text-sm"},"📝 Yeni ödev"),
   h("div",{className:"grid grid-cols-2 gap-2"},[["hazir","🎲 Hazır sorular"],["banka","✍️ Kendi sorularım"]].map(([k,t])=>h("button",{key:k,"data-og-kaynak":k,onClick:()=>setOd({...od,kaynak:k}),className:"py-2 rounded-xl text-xs font-black border "+((od.kaynak||"hazir")===k?"bg-indigo-600 border-indigo-400":"bg-white/5 border-white/10")},t))),
   h("select",{value:od.ders||"","data-og":"ders",onChange:x=>setOd({...od,ders:x.target.value,konu:""}),className:szOgGirdi},h("option",{value:"",className:"text-black"},"Ders seç"),dersler.map(d=>h("option",{key:d,value:d,className:"text-black"},d))),
   od.kaynak==="banka"?h(SzBankaSec,{ders:od.ders,secili:od.secili||[],onDegis:L=>setOd({...od,secili:L})}):h("select",{value:od.konu||"","data-og":"konu",onChange:x=>setOd({...od,konu:x.target.value}),className:szOgGirdi},h("option",{value:"",className:"text-black"},"Konu seç"),konular.map(k=>h("option",{key:k,value:k,className:"text-black"},k))),
   h("input",{value:od.baslik||"",onChange:x=>setOd({...od,baslik:x.target.value}),maxLength:60,placeholder:"Başlık (isteğe bağlı)",className:szOgGirdi}),
   h("div",{className:"grid grid-cols-2 gap-2"},od.kaynak==="banka"?h("p",{className:szOgGirdi+" text-center text-white/60"},(od.secili||[]).length+" soru"):h("select",{value:od.n||10,onChange:x=>setOd({...od,n:+x.target.value}),className:szOgGirdi},[5,10,15,20].map(n=>h("option",{key:n,value:n,className:"text-black"},n+" soru"))),
    h("input",{type:"date",value:od.son||"",onChange:x=>setOd({...od,son:x.target.value}),className:szOgGirdi})),
   h("div",{className:"grid grid-cols-2 gap-2"},h("button",{onClick:odevVer,"data-og":"odev-ver",className:"py-3 rounded-xl bg-emerald-600 font-black text-sm"},"Ödevi ver"),h("button",{onClick:()=>setOd(null),className:"py-3 rounded-xl bg-white/10 font-black text-sm"},"Vazgeç"))):
   h("button",{onClick:()=>setOd({n:10}),"data-og":"odev-yeni",className:"w-full py-3 rounded-2xl bg-indigo-600 font-black text-sm"},"➕ Ödev ver"),
  odevler.length?odevler.map(O=>{const T=teslim.filter(t=>t.odev_id===O.id),ort=T.length?Math.round(T.reduce((s,t)=>s+szOgYuzde(t.dogru,t.soru),0)/T.length):0,ac=acikOdev===O.id;
   return h("div",{key:O.id,"data-og-odev":O.id,className:szOgKutu},h("button",{onClick:()=>setAcikOdev(ac?null:O.id),className:"w-full text-left"},
     h("div",{className:"flex items-center gap-2"},h("p",{className:"font-black flex-1"},O.baslik),h("span",{className:"text-xs font-black text-emerald-300"},T.length+"/"+uyeler.length)),
     h("p",{className:"text-[11px] text-white/50"},O.ders+" › "+O.konu+" · "+O.soru_sayisi+" soru"+(O.son_tarih?" · son: "+szOgTarih(O.son_tarih):"")+(T.length?" · ort. %"+ort:""))),
    ac&&h("div",{className:"mt-2 space-y-1"},uyeler.map(x=>{const t=T.find(q=>q.user_id===x.user_id);return h("div",{key:x.user_id,className:"flex text-xs py-1 border-t border-white/5"},h("span",{className:"flex-1"},x.user_name),
      h("span",{className:"font-black "+(t?"text-emerald-300":"text-white/30")},t?t.dogru+"/"+t.soru+" · %"+szOgYuzde(t.dogru,t.soru):"yapmadı"))}),h("button",{onClick:()=>odevSil(O),className:"text-[11px] text-rose-300 font-bold pt-1"},"🗑️ Ödevi sil")))}):
   h("p",{className:"text-sm text-white/50 text-center py-4"},"Henüz ödev vermedin."));
 return h("div",{className:"sz-ogretmen space-y-3"},baslik,mesaj,
  h("div",{className:"grid grid-cols-2 gap-2"},[["ogr","👥 Öğrenciler"],["odev","📝 Ödevler"]].map(([k,t])=>h("button",{key:k,"data-og-sek":k,onClick:()=>setSek(k),className:"py-2.5 rounded-xl font-black text-xs "+(sek===k?"bg-indigo-600":"bg-white/10")},t))),
  sek==="ogr"?ogrSek:odevSek,
  h("button",{onClick:()=>sinifSil(sec),className:"w-full py-2 text-[11px] font-bold text-rose-300"},"Sınıfı sil"))}

// Öğrenci: sınıfa katıl + ödevler
function SzSinifOdev({u,onPuan}){const h=e.createElement,uid=u&&u.id;
 const[ac,setAc]=z(!1),[yok,setYok]=z(!1),[siniflar,setSiniflar]=z([]),[odevler,setOdevler]=z([]),[teslim,setTeslim]=z({}),[kod,setKod]=z(""),[msj,setMsj]=z(""),[oyna,setOyna]=z(null),[son,setSon]=z(null);
 const yukle=async()=>{if(!A||!uid)return;const{data,error}=await A.from("sinif_uyeleri").select("sinif_id,siniflar(id,ad,seviye,ogretmen_ad)").eq("user_id",uid);
  if(error){szTabloYok(error)&&setYok(!0);return}const S=(data||[]).map(x=>x.siniflar).filter(Boolean);setSiniflar(S);
  if(S.length){const{data:O}=await A.from("sinif_odevleri").select("*").in("sinif_id",S.map(x=>x.id)).order("created_at",{ascending:!1}).limit(40);setOdevler(O||[]);
   if(O&&O.length){const{data:T}=await A.from("odev_teslim").select("odev_id,dogru,soru").eq("user_id",uid).in("odev_id",O.map(x=>x.id));const m={};(T||[]).forEach(t=>m[t.odev_id]=t);setTeslim(m)}}else setOdevler([])};
 te(()=>{yukle()},[uid]);
 const katil=async()=>{const k=kod.trim().toUpperCase();if(k.length<4)return setMsj("Öğretmeninin verdiği kodu yaz.");const{data,error}=await A.rpc("sinif_katil",{p_kod:k,p_ad:u.name||""});
  if(error)return setMsj(szTabloYok(error)?"Bu özellik henüz kurulmadı.":/bulunamad/i.test(error.message)?"Bu kodla bir sınıf bulunamadı.":"Katılamadın: "+error.message);setKod("");setMsj("✅ "+(data&&data.ad||"Sınıfa")+" katıldın!");try{szOlay(uid,"sinifKatil")}catch{}yukle()};
 const ayril=async S=>{if(!confirm(S.ad+" sınıfından ayrılmak istiyor musun?"))return;await A.from("sinif_uyeleri").delete().eq("sinif_id",S.id).eq("user_id",uid);yukle()};
 const bekleyen=odevler.filter(O=>!teslim[O.id]);
 if(yok)return null;
 const bitti=async r=>{const O=oyna.O;setSon({...r,n:oyna.S.length});onPuan&&onPuan(r.dogru*2);try{szOlay(uid,"odev")}catch{}
  const{error}=await A.from("odev_teslim").upsert({odev_id:O.id,user_id:uid,user_name:u.name||"",dogru:r.dogru,soru:oyna.S.length,sure:r.sure,created_at:new Date().toISOString()});
  error?setMsj("Sonuç gönderilemedi: "+error.message):(setTeslim(m=>({...m,[O.id]:{odev_id:O.id,dogru:r.dogru,soru:oyna.S.length}})))};
 const katman=oyna&&szDlSar("📝 "+oyna.O.baslik,()=>{setOyna(null);setSon(null)},son?h("div",{className:"p-5 max-w-md mx-auto text-center space-y-4"},h("div",{className:"text-7xl"},son.dogru>=son.n*.7?"🌟":"💪"),
  h("p",{"data-odev-son":son.dogru,className:"text-2xl font-black"},son.dogru+"/"+son.n+" doğru"),h("p",{className:"text-sm text-white/70"},"Sonucun öğretmenine gönderildi. +"+son.dogru*2+" puan"),h("button",{onClick:()=>{setOyna(null);setSon(null)},className:"w-full py-4 rounded-2xl font-black bg-white/10"},"Tamam")):
  h(SzDuelloOyna,{sorular:oyna.S,baslik:"Ödev",onBitti:bitti}));
 return h("div",{className:"mb-6 rounded-[2rem] border border-indigo-400/40 bg-gradient-to-br from-indigo-700/25 via-slate-900 to-sky-800/20 overflow-hidden sz-sinifim"},katman,
  h("button",{"data-snf":"ac",onClick:()=>setAc(!ac),className:"w-full p-5 flex items-center gap-3 text-left"},h("div",{className:"text-4xl"},"🏫"),
   h("div",{className:"flex-1"},h("p",{className:"font-black"},"Sınıfım"+(bekleyen.length?" · "+bekleyen.length+" ödev":"")),h("p",{className:"text-[11px] text-white/60"},siniflar.length?siniflar.map(s=>s.ad).join(", "):"Öğretmeninin verdiği kodla sınıfına katıl")),
   bekleyen.length>0&&h("span",{className:"w-6 h-6 rounded-full bg-rose-500 text-xs font-black flex items-center justify-center"},bekleyen.length),h("span",{className:"text-white/50"},ac?"▲":"▼")),
  ac&&h("div",{className:"px-5 pb-5 space-y-2"},msj&&h("p",{"data-snf-msj":"1",className:"text-xs font-bold text-amber-200"},msj),
   odevler.map(O=>{const t=teslim[O.id],gec=O.son_tarih&&O.son_tarih<szG();return h("div",{key:O.id,"data-snf-odev":O.id,className:"flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10"},
    h("div",{className:"flex-1 min-w-0"},h("p",{className:"font-black text-sm truncate"},O.baslik),h("p",{className:"text-[10px] text-white/50"},O.ders+" · "+O.soru_sayisi+" soru"+(O.son_tarih?" · son: "+szOgTarih(O.son_tarih):"")+(gec&&!t?" · süresi geçti":""))),
    t?h("span",{className:"text-xs font-black text-emerald-300"},"✅ "+t.dogru+"/"+t.soru):h("button",{"data-snf-basla":O.id,onClick:()=>{const S=siniflar.find(s=>s.id===O.sinif_id),g=parseInt(S&&S.seviye)||szOySinif(u);setSon(null);setOyna({O,S:Array.isArray(O.sorular)&&O.sorular.length?szBankaOyna(O.sorular):szKonuSorular(g,O.ders,O.konu,O.soru_sayisi||10)})},className:"px-3 py-2 rounded-xl bg-indigo-600 text-xs font-black"},"Başla"))}),
   h("div",{className:"flex gap-2 pt-1"},h("input",{value:kod,onChange:x=>setKod(x.target.value.toUpperCase()),maxLength:8,placeholder:"Sınıf kodu","data-snf":"kod",className:szOgGirdi+" font-mono uppercase"}),h("button",{onClick:katil,"data-snf":"katil",className:"px-4 rounded-xl bg-emerald-600 font-black text-sm"},"Katıl")),
   siniflar.map(S=>h("div",{key:S.id,className:"flex items-center text-[11px] text-white/50"},h("span",{className:"flex-1"},"🏫 "+S.ad+(S.ogretmen_ad?" · "+S.ogretmen_ad:"")),h("button",{onClick:()=>ayril(S),className:"text-rose-300 font-bold"},"Ayrıl")))))}
