"use strict";
/* Sezan Akademi · pro/odev-plani.js */
/* ---------- Pro Özel: Ödev / çalışma programı oluşturucu ---------- */
const SZ_OD_TUR={odev:["📝 Ödev",6],test:["📘 Test kitabı",8],kitap:["📖 Kitap okuma",3],proje:["🧪 Proje / Araştırma",10],tekrar:["🔁 Konu tekrarı",7]};
const SZ_OD_GUN=["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"];
const szOdIso=d=>{const x=new Date(d);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const szOdGun=s=>new Date(s+"T00:00:00");
const szOdYaz=s=>{try{return szOdGun(s).toLocaleDateString("tr-TR",{weekday:"short",day:"numeric",month:"short"})}catch{return s}};
const SZ_OD_IP={odev:["Önce yönergeyi oku, ne istendiğini anla.","Bilmediğin yeri işaretle, ertesi gün öğretmenine sor.","Temiz ve okunaklı yaz; bitince kontrol et."],test:["Süre tutarak çöz.","Yanlışlarını ve boşlarını konu anlatımından tekrar et.","Yanlış soruları defterine yaz."],kitap:["Okurken bilmediğin kelimeleri not al.","Her gün okuduğun bölümü 2-3 cümleyle özetle.","Ana karakterleri ve olayları not et."],proje:["İlk gün konu ve kaynakları belirle.","Araştırdıklarını kendi cümlelerinle yaz.","Son gün görselleri ve kapak sayfasını tamamla."],tekrar:["Önce konu özetini oku, sonra soru çöz.","Kendi kendine anlatarak tekrar et.","Unuttuklarını küçük kartlara yaz."]};
function szOdUret(f){const bas=szOdGun(f.bas),bit=szOdGun(f.bit),sp=Math.max(1,Math.floor(+f.sayfa||0)),dk=SZ_OD_TUR[f.tur][1],hazir=[];
 for(let d=new Date(bas);d<bit;d.setDate(d.getDate()+1)){const g=(d.getDay()+6)%7;f.kapali.includes(g)||hazir.push(szOdIso(d))}
 if(!hazir.length)return{hata:"Başlangıç ile teslim günü arasında çalışabileceğin gün yok. Başlangıcı öne al ya da kapalı günleri azalt."};
 let gunler=hazir;const max=Math.max(1,Math.floor((+f.dk||60)/dk));const enAz=Math.ceil(sp/gunler.length);
 const tekrarGun=gunler.length>=4&&sp>=gunler.length?gunler[gunler.length-1]:null,isGun=tekrarGun?gunler.slice(0,-1):gunler;
 const n=isGun.length,taban=Math.floor(sp/n),art=sp%n;let s=1;const plan=isGun.map((t,i)=>{const k=taban+(i<art?1:0),a=s,b=s+k-1;s+=k;return{t,a:k?a:0,b:k?b:0,k,ok:!1}}).filter(x=>x.k>0);
 tekrarGun&&plan.push({t:tekrarGun,a:0,b:0,k:0,tekrar:!0,ok:!1});
 const yogun=Math.max(...plan.map(x=>x.k));return{plan,uyari:yogun>max?"Günde ~"+yogun+" sayfa düşüyor; bu, seçtiğin "+f.dk+" dakikayı aşabilir. Başlangıcı öne almayı düşün.":null,dk}}
function SzOdevPlan({u,dersler}){const h=e.createElement,lk="sezan_odev_"+(u&&u.id),bugun=szOdIso(new Date()),[L,setL]=z(()=>{try{return JSON.parse(localStorage.getItem(lk)||"[]")}catch{return[]}}),
 [f,setF]=z({tur:"odev",ders:"",ad:"",sayfa:"",bas:bugun,bit:"",dk:"45",kapali:[]}),[ac,setAc]=z(null);
 const kaydet=v=>{setL(v);try{localStorage.setItem(lk,JSON.stringify(v.slice(0,12)))}catch{}};
 const ders=dersler&&dersler.length?dersler:["Matematik","Türkçe","Fen Bilimleri","Sosyal Bilgiler","İngilizce","Din Kültürü ve Ahlak Bilgisi"];
 const olustur=()=>{if(!f.ders)return alert("Dersi seç.");if(!(+f.sayfa>0))return alert("Kaç sayfa olduğunu yaz.");if(+f.sayfa>2000)return alert("Sayfa sayısı çok fazla.");if(!f.bas)return alert("Başlangıç tarihini seç.");if(!f.bit)return alert("Teslim (son) gününü seç.");if(f.bit<=f.bas)return alert("Teslim günü başlangıçtan sonra olmalı.");
  const r=szOdUret(f);if(r.hata)return alert(r.hata);const p={id:Date.now(),tur:f.tur,ders:f.ders,ad:f.ad.trim(),sayfa:+f.sayfa,bas:f.bas,bit:f.bit,dk:r.dk,uyari:r.uyari,gunler:r.plan};kaydet([p,...L]);setAc(p.id);setF({...f,ad:"",sayfa:""});try{He.reveal&&He.reveal("rare")}catch{}};
 const isaret=(pid,i)=>kaydet(L.map(p=>p.id!==pid?p:{...p,gunler:p.gunler.map((g,j)=>j===i?{...g,ok:!g.ok}:g)}));
 const inp="w-full p-3 rounded-xl bg-slate-900 border border-white/10 outline-none text-sm focus:border-emerald-500",lbl=t=>h("p",{className:"text-[10px] font-bold uppercase text-white/40 mb-1"},t);
 return h("div",{className:"mt-6 mb-2"},h("div",{className:"bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 border border-emerald-500/30 rounded-3xl p-5 space-y-3"},
  h("h3",{className:"font-black text-sm uppercase text-emerald-300"},"📅 Ödev & Çalışma Programı"),
  h("p",{className:"text-[11px] text-white/50"},"Ödevini anlat; teslim gününe kadar her gün kaç sayfa yapacağın otomatik planlansın."),
  h("div",{className:"grid grid-cols-2 gap-2"},h("div",null,lbl("Ne yapacaksın?"),h("select",{value:f.tur,onChange:x=>setF({...f,tur:x.target.value}),className:inp},Object.entries(SZ_OD_TUR).map(([k,v])=>h("option",{key:k,value:k},v[0])))),
   h("div",null,lbl("Ders"),h("select",{value:f.ders,onChange:x=>setF({...f,ders:x.target.value}),className:inp},h("option",{value:""},"Ders seç"),ders.map(d=>h("option",{key:d,value:d},d))))),
  h("div",{className:"grid grid-cols-2 gap-2"},h("div",null,lbl("Ödevin adı (isteğe bağlı)"),h("input",{maxLength:60,placeholder:"Örn. Kesirler testi",value:f.ad,onChange:x=>setF({...f,ad:x.target.value}),className:inp})),
   h("div",null,lbl("Kaç sayfa?"),h("input",{type:"number",min:1,max:2000,inputMode:"numeric",placeholder:"Örn. 40",value:f.sayfa,onChange:x=>setF({...f,sayfa:x.target.value}),className:inp}))),
  h("div",{className:"grid grid-cols-2 gap-2"},h("div",null,lbl("Başlangıç tarihi"),h("input",{type:"date",min:bugun,value:f.bas,onChange:x=>setF({...f,bas:x.target.value}),className:inp})),
   h("div",null,lbl("Teslim günü"),h("input",{type:"date",min:f.bas||bugun,value:f.bit,onChange:x=>setF({...f,bit:x.target.value}),className:inp}))),
  h("div",null,lbl("Günde ne kadar çalışabilirsin?"),h("select",{value:f.dk,onChange:x=>setF({...f,dk:x.target.value}),className:inp},["20","30","45","60","90","120"].map(d=>h("option",{key:d,value:d},"Günde "+d+" dk")))),
  h("div",null,lbl("Çalışmayacağın günler (dokun = kapalı)"),h("div",{className:"flex flex-wrap gap-1.5"},SZ_OD_GUN.map((g,i)=>{const k=f.kapali.includes(i);return h("button",{type:"button",key:g,onClick:()=>setF({...f,kapali:k?f.kapali.filter(x=>x!==i):[...f.kapali,i]}),className:"px-3 py-1.5 rounded-xl text-[11px] font-black border "+(k?"bg-red-500/20 border-red-400/50 text-red-300 line-through":"bg-white/5 border-white/10 text-white/70")},g)}))),
  h("button",{onClick:olustur,className:"w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 font-black uppercase text-sm"},"📅 Programı Oluştur")),
 L.map(p=>{const top=p.gunler.filter(g=>!g.tekrar).reduce((a,g)=>a+g.k,0),yap=p.gunler.filter(g=>g.ok&&!g.tekrar).reduce((a,g)=>a+g.k,0),gerek=p.gunler.filter(g=>g.t<bugun&&!g.tekrar&&!g.ok).reduce((a,g)=>a+g.k,0),yuz=top?Math.round(yap/top*100):0,acik=ac===p.id,bitti=p.gunler.every(g=>g.ok),bg=p.gunler.find(g=>g.t===bugun),kalanGun=Math.round((szOdGun(p.bit)-szOdGun(bugun))/864e5),tip=SZ_OD_TUR[p.tur]||SZ_OD_TUR.odev;
  return h("div",{key:p.id,className:"mt-4 bg-slate-900/70 border border-white/10 rounded-3xl p-5"},
   h("div",{className:"flex items-start justify-between gap-2"},h("button",{onClick:()=>setAc(acik?null:p.id),className:"text-left min-w-0 flex-1"},h("p",{className:"font-black text-sm text-emerald-300 truncate"},tip[0].split(" ")[0]," ",p.ders,p.ad?" • "+p.ad:""),h("p",{className:"text-[10px] text-white/50"},p.sayfa+" sayfa • "+szOdYaz(p.bas)+" → teslim "+szOdYaz(p.bit)+(bitti?" • 🎉 Bitti!":kalanGun>=0?" • "+(kalanGun===0?"teslim bugün":kalanGun+" gün kaldı"):" • teslim günü geçti"))),
    h("div",{className:"flex gap-2 shrink-0"},h("button",{onClick:()=>setAc(acik?null:p.id),className:"text-[10px] font-bold px-2 py-1.5 rounded-lg bg-white/10"},acik?"Kapat":"Aç"),h("button",{onClick:()=>{window.confirm("Bu program silinsin mi?")&&kaydet(L.filter(x=>x.id!==p.id))},className:"text-[10px] font-bold px-2 py-1.5 rounded-lg bg-red-500/20 text-red-300"},"Sil"))),
   h("div",{className:"mt-3 h-2 rounded-full bg-white/10 overflow-hidden"},h("div",{className:"h-full bg-gradient-to-r from-emerald-400 to-cyan-400",style:{width:yuz+"%"}})),
   h("p",{className:"text-[10px] text-white/50 mt-1"},yap+"/"+top+" sayfa tamam (%"+yuz+")"+(bg&&!bg.ok?" • Bugün: "+(bg.tekrar?"genel kontrol":"s. "+bg.a+"–"+bg.b):"")),
   gerek>0&&!bitti&&h("p",{className:"text-[11px] font-bold text-amber-300 mt-1"},"⚠️ "+gerek+" sayfa geridesin, bugün biraz fazla çalışarak yetişebilirsin."),
   acik&&h("div",{className:"mt-3 space-y-1.5"},p.uyari&&h("p",{className:"text-[11px] text-amber-300 mb-2"},"⚠️ "+p.uyari),
    p.gunler.map((g,i)=>h("button",{key:g.t,onClick:()=>isaret(p.id,i),className:"w-full flex items-center gap-3 p-3 rounded-xl text-left border "+(g.ok?"bg-emerald-500/10 border-emerald-400/30":g.t===bugun?"bg-cyan-500/10 border-cyan-400/50":g.t<bugun?"bg-red-500/5 border-red-400/20":"bg-white/5 border-white/10")},
     h("span",{className:"w-6 h-6 shrink-0 rounded-lg flex items-center justify-center text-xs font-black "+(g.ok?"bg-emerald-500 text-slate-900":"bg-white/10")},g.ok?"✓":""),
     h("div",{className:"min-w-0 flex-1"},h("p",{className:"text-[11px] font-black "+(g.t===bugun?"text-cyan-300":"text-white/60")},szOdYaz(g.t)+(g.t===bugun?" • BUGÜN":"")),h("p",{className:"text-sm font-bold"+(g.ok?" line-through text-white/40":"")},g.tekrar?"🔁 Genel kontrol: eksikleri tamamla, baştan sona göz gezdir":(g.a===g.b?"Sayfa "+g.a:"Sayfa "+g.a+" – "+g.b)+" ("+g.k+" sayfa)")),
     h("span",{className:"text-[10px] text-white/40 shrink-0"},"~"+(g.tekrar?Math.min(30,Math.max(10,Math.round(top*.5))):g.k*p.dk)+" dk"))),
    h("div",{className:"p-3 rounded-xl bg-white/5 text-[11px] text-white/70"},h("p",{className:"font-black text-white/50 uppercase text-[10px] mb-1"},"💡 İpuçları"),(SZ_OD_IP[p.tur]||[]).map(t=>h("p",{key:t},"• "+t)),h("p",null,"• "+szOdYaz(p.bit)+" günü ödevini çantana koymayı unutma!"))))}))}
