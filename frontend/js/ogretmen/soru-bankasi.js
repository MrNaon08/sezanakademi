"use strict";
/* Sezan Akademi · ogretmen/soru-bankasi.js
   📚 Öğretmen soru bankası: öğretmen kendi sorularını yazar (4 şık, doğru cevap, açıklama), sonra sınıfına
   "kendi sorularım" kaynaklı ödev olarak gönderir. Tablo: ogretmen_sorular (SQL yöneticide).
   Ödevde sorular sinif_odevleri.sorular alanına kopyalanır; öğrenci tam bu soruları çözer. */
async function szBankaYukle(){if(!A)return{hata:"Bağlantı yok"};const{data,error}=await A.from("ogretmen_sorular").select("*").order("created_at",{ascending:!1}).limit(500);
 if(error)return{hata:szTabloYok(error)?"kurulum":error.message};return{liste:data||[]}}
const szBankaSoru=x=>{const o=(Array.isArray(x.secenekler)?x.secenekler:[]).map(String),a=o[x.dogru|0]||o[0]||"";return{q:String(x.soru||""),a,opts:o,ex:x.aciklama||"",ders:x.ders||"",konu:x.konu||""}};
const szBankaKar=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
// Öğrenciye giderken şıkları karıştır
const szBankaOyna=L=>(L||[]).filter(x=>x&&x.q&&x.a&&Array.isArray(x.opts)&&x.opts.length>=2).map(x=>({...x,opts:szBankaKar(x.opts)}));
function SzSoruBankasi({me,onKapat}){const h=e.createElement,g=parseInt(me&&me.grade)||5,[liste,setListe]=z(null),[hata,setHata]=z(""),[form,setForm]=z(null),[filtre,setFiltre]=z(""),[msj,setMsj]=z(""),[bek,setBek]=z(!1);
 const yukle=async()=>{const r=await szBankaYukle();r.hata?setHata(r.hata):(setHata(""),setListe(r.liste))};te(()=>{yukle()},[]);
 const tumDers=[...new Set(Object.values(typeof ce!="undefined"?ce:{}).flatMap(x=>Object.keys(x||{})))].sort((a,b)=>a.localeCompare(b,"tr"));
 const bos=()=>({seviye:String(g),ders:"",konu:"",soru:"",secenekler:["","","",""],dogru:0,aciklama:""});
 const kaydet=async()=>{const f=form,sec=f.secenekler.map(x=>String(x||"").trim());
  if(!f.ders)return setMsj("Ders seç.");if(f.soru.trim().length<5)return setMsj("Soruyu yaz.");if(sec.filter(Boolean).length<2)return setMsj("En az 2 şık yaz.");if(!sec[f.dogru])return setMsj("Doğru şık boş olamaz.");
  if(new Set(sec.filter(Boolean)).size!==sec.filter(Boolean).length)return setMsj("Aynı şıkkı iki kez yazdın.");
  const temiz=sec.map((x,i)=>({x,i})).filter(y=>y.x),dogru=temiz.findIndex(y=>y.i===f.dogru);
  const satir={seviye:f.seviye,ders:f.ders,konu:f.konu.trim().slice(0,80),soru:f.soru.trim().slice(0,600),secenekler:temiz.map(y=>y.x.slice(0,160)),dogru,aciklama:(f.aciklama||"").trim().slice(0,400)};
  setBek(!0);const{error}=f.id?await A.from("ogretmen_sorular").update(satir).eq("id",f.id):await A.from("ogretmen_sorular").insert({...satir,ogretmen_id:me.id});setBek(!1);
  if(error)return setMsj(szTabloYok(error)?"Soru bankası için yöneticinin Supabase kurulumu yapması gerekiyor.":"Kaydedilemedi: "+error.message);
  setMsj(f.id?"✅ Soru güncellendi.":"✅ Soru bankana eklendi.");setForm(f.id?null:{...bos(),seviye:f.seviye,ders:f.ders,konu:f.konu});yukle()};
 const sil=async x=>{if(!confirm("Bu soru silinsin mi? (Daha önce verilen ödevler etkilenmez.)"))return;await A.from("ogretmen_sorular").delete().eq("id",x.id);yukle()};
 const kutu=szOgGirdi;
 const ust=h("div",{className:"flex items-center gap-3 mb-4"},h("button",{onClick:onKapat,"data-banka":"geri",className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),h("div",null,h("h2",{className:"text-2xl font-black italic uppercase"},"📚 Soru Bankam"),h("p",{className:"text-[11px] text-white/50"},"Kendi sorularını yaz, ödev verirken \"Kendi sorularım\"ı seç.")));
 if(hata==="kurulum")return h("div",{className:"sz-banka"},ust,h("div",{className:szOgKutu+" text-sm text-amber-200"},"Soru bankası için yöneticinin Supabase'de ogretmen_sorular tablosunu kurması gerekiyor."));
 if(form){const f=form;return h("div",{className:"sz-banka space-y-3"},ust,msj?h("p",{className:"text-xs font-bold text-amber-200"},msj):null,
  h("div",{className:szOgKutu+" space-y-2"},h("p",{className:"font-black text-sm"},f.id?"✏️ Soruyu düzenle":"➕ Yeni soru"),
   h("div",{className:"grid grid-cols-2 gap-2"},h("select",{value:f.seviye,onChange:x=>setForm({...f,seviye:x.target.value}),className:kutu},[1,2,3,4,5,6,7,8].map(s=>h("option",{key:s,value:String(s),className:"text-black"},s+". sınıf"))),
    h("select",{value:f.ders,"data-banka":"ders",onChange:x=>setForm({...f,ders:x.target.value}),className:kutu},h("option",{value:"",className:"text-black"},"Ders"),Object.keys((ce[parseInt(f.seviye)]||{})).concat(tumDers).filter((d,i,a)=>a.indexOf(d)===i).map(d=>h("option",{key:d,value:d,className:"text-black"},d)))),
   h("input",{value:f.konu,onChange:x=>setForm({...f,konu:x.target.value}),maxLength:80,placeholder:"Konu (isteğe bağlı, ör. Kesirler)",className:kutu}),
   h("textarea",{value:f.soru,"data-banka":"soru",onChange:x=>setForm({...f,soru:x.target.value}),maxLength:600,rows:3,placeholder:"Soru metni",className:kutu}),
   h("p",{className:"text-[11px] text-white/50 font-bold"},"Şıklar · doğru olanın yanındaki daireye dokun"),
   f.secenekler.map((s,i)=>h("div",{key:i,className:"flex items-center gap-2"},h("button",{"data-banka-dogru":i,onClick:()=>setForm({...f,dogru:i}),"aria-label":"Doğru şık "+"ABCD"[i],className:"w-9 h-9 shrink-0 rounded-full border-2 font-black text-sm "+(f.dogru===i?"bg-emerald-500 border-emerald-300":"border-white/20")},f.dogru===i?"✓":"ABCD"[i]),
    h("input",{value:s,"data-banka-sik":i,onChange:x=>{const L=f.secenekler.slice();L[i]=x.target.value;setForm({...f,secenekler:L})},maxLength:160,placeholder:"ABCD"[i]+" şıkkı",className:kutu}))),
   h("textarea",{value:f.aciklama,onChange:x=>setForm({...f,aciklama:x.target.value}),maxLength:400,rows:2,placeholder:"Açıklama (yanlış yapan öğrenci görür, isteğe bağlı)",className:kutu}),
   h("div",{className:"grid grid-cols-2 gap-2"},h("button",{disabled:bek,onClick:kaydet,"data-banka":"kaydet",className:"py-3 rounded-xl bg-emerald-600 font-black text-sm"},bek?"Kaydediliyor…":"Kaydet"),h("button",{onClick:()=>{setForm(null);setMsj("")},className:"py-3 rounded-xl bg-white/10 font-black text-sm"},"Kapat"))))}
 const L=(liste||[]).filter(x=>!filtre||x.ders===filtre),dersler=[...new Set((liste||[]).map(x=>x.ders))];
 return h("div",{className:"sz-banka space-y-3"},ust,msj?h("p",{className:"text-xs font-bold text-amber-200"},msj):null,hata?h("p",{className:"text-xs text-rose-300"},hata):null,
  h("button",{"data-banka":"yeni",onClick:()=>{setMsj("");setForm(bos())},className:"w-full py-3 rounded-2xl bg-indigo-600 font-black text-sm"},"➕ Yeni soru yaz"),
  dersler.length>1?h("div",{className:"flex flex-wrap gap-1.5"},["",...dersler].map(d=>h("button",{key:d||"hepsi",onClick:()=>setFiltre(d),className:"px-3 py-1.5 rounded-xl text-xs font-black "+(filtre===d?"bg-indigo-600":"bg-white/10")},d||"Hepsi"))):null,
  liste===null?h("p",{className:"text-sm text-white/50"},"Yükleniyor…"):L.length?L.map(x=>{const s=szBankaSoru(x);return h("div",{key:x.id,"data-banka-soru":x.id,className:szOgKutu},
   h("p",{className:"text-[10px] font-black text-white/50 uppercase"},(x.seviye?x.seviye+". sınıf · ":"")+x.ders+(x.konu?" · "+x.konu:"")),h("p",{className:"font-bold text-sm mt-1 whitespace-pre-wrap"},s.q),
   h("div",{className:"grid grid-cols-2 gap-1 mt-2"},s.opts.map((o,i)=>h("p",{key:i,className:"text-[11px] px-2 py-1 rounded-lg "+(o===s.a?"bg-emerald-600/30 text-emerald-100 font-bold":"bg-white/5 text-white/70")},"ABCD"[i]+") "+o))),
   h("div",{className:"flex gap-3 mt-2 text-[11px] font-bold"},h("button",{onClick:()=>{setMsj("");setForm({id:x.id,seviye:String(x.seviye||g),ders:x.ders,konu:x.konu||"",soru:x.soru,secenekler:[0,1,2,3].map(i=>s.opts[i]||""),dogru:Math.max(0,s.opts.indexOf(s.a)),aciklama:x.aciklama||""})},className:"text-sky-300"},"✏️ Düzenle"),h("button",{onClick:()=>sil(x),className:"text-rose-300"},"🗑️ Sil")))}):
   h("p",{className:"text-sm text-white/50 text-center py-6"},"Henüz soru yazmadın. İlk sorunu ekle, sonra ödev verirken \"Kendi sorularım\"ı seç!"))}
// Ödev verirken bankadan soru seçme
function SzBankaSec({ders,secili,onDegis}){const h=e.createElement,[liste,setListe]=z(null),[hata,setHata]=z("");
 te(()=>{szBankaYukle().then(r=>r.hata?setHata(r.hata):setListe(r.liste))},[]);
 if(hata)return h("p",{className:"text-[11px] text-amber-200"},hata==="kurulum"?"Soru bankası henüz kurulmadı (yöneticiye söyle).":hata);
 if(!liste)return h("p",{className:"text-[11px] text-white/50"},"Sorular yükleniyor…");
 const L=liste.filter(x=>!ders||x.ders===ders);
 if(!L.length)return h("p",{className:"text-[11px] text-white/60"},(ders?ders+" dersinde ":"")+"bankanda soru yok. Önce Sınıflarım → 📚 Soru Bankam'dan soru ekle.");
 const hepsi=L.every(x=>secili.includes(x.id));
 return h("div",{className:"space-y-1.5"},h("div",{className:"flex items-center justify-between"},h("p",{className:"text-[11px] font-black text-white/60"},secili.length+" soru seçildi"),
  h("button",{onClick:()=>onDegis(hepsi?secili.filter(i=>!L.some(x=>x.id===i)):[...new Set([...secili,...L.map(x=>x.id)])]),className:"text-[11px] font-black text-sky-300"},hepsi?"Seçimi kaldır":"Hepsini seç")),
  h("div",{className:"max-h-60 overflow-y-auto space-y-1"},L.map(x=>{const v=secili.includes(x.id);return h("button",{key:x.id,"data-banka-sec":x.id,onClick:()=>onDegis(v?secili.filter(i=>i!==x.id):[...secili,x.id]),className:"w-full text-left flex gap-2 p-2 rounded-xl border text-xs "+(v?"bg-emerald-600/25 border-emerald-400/50":"bg-white/5 border-white/10")},
   h("span",{className:"font-black"},v?"☑":"☐"),h("span",{className:"flex-1 line-clamp-2"},x.soru))})))}
