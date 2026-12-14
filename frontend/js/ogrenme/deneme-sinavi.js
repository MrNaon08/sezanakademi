"use strict";
/* Sezan Akademi · ogrenme/deneme-sinavi.js
   Deneme Sınavı: sınıfa göre ders dağılımı, süre, soru paleti, net hesabı, tahmini puan, geçmiş */

/* sınıfa göre deneme yapısı: [ders anahtar kelimesi, soru sayısı] ve süre (dk) */
const szDnmYapi=g=>g<=2?{dk:30,d:[["Türkçe",10],["Matematik",10],["Hayat",10]]}:
 g<=4?{dk:45,d:[["Türkçe",10],["Matematik",10],[g===3?"Hayat":"Sosyal",8],["Fen",8],["İngilizce",6]]}:
 g<=7?{dk:80,d:[["Türkçe",15],["Matematik",15],["Fen",15],["Sosyal",10],["İngilizce",10],["Din",10]]}:
 {dk:135,d:[["Türkçe",20],["Matematik",20],["Fen",20],["İnkılap",10],["Din",10],["İngilizce",10]]};
const szDnmKar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function szDnmSoru(g,ders,adet){const D=(ce[g]||{})[ders]||{},konular=szDnmKar(Object.keys(D)),R=[],gor=new Set;
 for(let tur=0;tur<6&&R.length<adet;tur++)for(const k of konular){if(R.length>=adet)break;let f=D[k];
  if(typeof f=="function"){let s=null;for(let i=0;i<25&&!s;i++){try{const x=f();if(x&&x.q&&x.a&&x.w&&x.w.length>=3&&!gor.has(x.q))s=x}catch{}}f=s?[s]:[]}
  else f=szDnmKar((f||[]).filter(x=>x&&x.q&&x.a&&x.w&&x.w.length>=3&&!gor.has(x.q))).slice(0,1);
  f.forEach(x=>{gor.add(x.q);R.push({q:String(x.q),a:String(x.a),opts:szDnmKar([x.a,...x.w.slice(0,3)]).map(String),ex:x.ex||"",ders,konu:k})})}
 return R}
const szDnmOku=uid=>{try{return JSON.parse(localStorage.getItem("sz_deneme_"+uid))||[]}catch{return[]}};
const szDnmSure=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");

function SzDenemeSinavi({u,onPuan,onKapat}){
 const h=e.createElement,uid=u&&u.id,g=Math.min(8,Math.max(1,parseInt(u&&u.grade)||5)),yapi=szDnmYapi(g);
 const dersler=yapi.d.map(([k,n])=>{const d=Object.keys(ce[g]||{}).find(x=>x.toLocaleLowerCase("tr-TR").includes(k.toLocaleLowerCase("tr-TR")));return d&&[d,n]}).filter(Boolean);
 const [faz,setFaz]=z("giris"),[S,setS]=z([]),[cev,setCev]=z({}),[i,setI]=z(0),[kalan,setKalan]=z(yapi.dk*60),[sonuc,setSonuc]=z(null),[gecmis,setGecmis]=z(()=>szDnmOku(uid)),[inc,setInc]=z(null),[palet,setPalet]=z(!1);
 const bas=oe(0);
 te(()=>{if(faz!=="sinav")return;const t=setInterval(()=>setKalan(k=>{if(k<=1){clearInterval(t);setTimeout(()=>bitir(),0);return 0}return k-1}),1000);return()=>clearInterval(t)},[faz]);
 const basla=()=>{const L=[];dersler.forEach(([d,n])=>L.push(...szDnmSoru(g,d,n)));setS(L);setCev({});setI(0);setKalan(yapi.dk*60);bas.current=Date.now();setFaz("sinav");try{He.click()}catch{}};
 const bitirRef=oe(null);
 const bitir=()=>bitirRef.current&&bitirRef.current();
 bitirRef.current=()=>{const D={};let td=0,ty=0,tb=0;S.forEach((s,k)=>{const r=D[s.ders]||(D[s.ders]={d:0,y:0,b:0,n:0});r.n++;const c=cev[k];if(c==null){r.b++;tb++}else if(c===s.a){r.d++;td++}else{r.y++;ty++}});
  const netF=(d,y)=>g>=5?Math.max(0,d-y/3):d,net=Object.values(D).reduce((a,r)=>a+netF(r.d,r.y),0),max=S.length||1;
  const puan=g>=5?Math.round(200+300*net/max):Math.round(100*net/max);
  const r={t:Date.now(),g,D,td,ty,tb,net:Math.round(net*100)/100,max,puan,sure:Math.round((Date.now()-bas.current)/1000)};
  const yeni=[r,...szDnmOku(uid)].slice(0,30);try{localStorage.setItem("sz_deneme_"+uid,JSON.stringify(yeni))}catch{}setGecmis(yeni);setSonuc(r);setFaz("sonuc");
  S.forEach((s,k)=>{if(cev[k]!=null)try{szKayit(uid,{ders:s.ders,konu:s.konu,dogru:cev[k]===s.a,soru:{q:s.q,a:s.a,opts:s.opts,ex:s.ex}})}catch{}});
  try{szOlay(uid,"deneme")}catch{}try{szOlay(uid,"test",{d:td,n:S.length})}catch{}
  if(td>0&&onPuan)onPuan(Math.min(60,td));try{He.reveal()}catch{}};
 const kap="fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-deneme";
 const ust=(t,fn,sag)=>h("div",{className:"sticky top-0 z-10 flex items-center gap-3 px-4 py-3 bg-[#070b19]/95 border-b border-white/10"},h("button",{onClick:fn,className:"w-10 h-10 rounded-xl bg-white/10 font-black","aria-label":"Geri"},"←"),h("p",{className:"flex-1 font-black text-lg"},t),sag);

 if(faz==="giris")return h("div",{className:kap},ust("📝 Deneme Sınavı",onKapat),h("div",{className:"max-w-xl mx-auto p-4 pb-10"},
  h("div",{className:"p-5 rounded-3xl bg-gradient-to-br from-blue-600/30 to-slate-900 border border-blue-400/30"},
   h("p",{className:"text-[10px] font-black uppercase text-blue-300"},g+". sınıf deneme sınavı"+(g===8?" · LGS formatında":"")),
   h("p",{className:"font-black text-3xl mt-1"},dersler.reduce((a,x)=>a+x[1],0)+" soru · "+yapi.dk+" dk"),
   h("div",{className:"grid grid-cols-2 gap-2 mt-4"},dersler.map(([d,n])=>h("div",{key:d,className:"p-2.5 rounded-xl bg-black/25 text-xs font-bold flex justify-between"},h("span",null,d),h("span",{className:"text-blue-300"},n+" soru")))),
   h("p",{className:"text-[11px] text-white/60 mt-3"},g>=5?"Net = Doğru − Yanlış ÷ 3. Emin olmadığın soruyu boş bırakabilirsin. Süre bitince sınav otomatik biter.":"Her doğru 1 puan. Süre bitince sınav otomatik biter."),
   h("button",{"data-dnm":"basla",onClick:basla,className:"w-full mt-4 py-4 rounded-2xl bg-blue-500 font-black text-lg"},"▶ Sınava başla")),
  gecmis.length>0&&h("div",{className:"mt-5"},h("p",{className:"font-black mb-2"},"📈 Geçmiş denemelerin"),
   h("div",{className:"flex items-end gap-1.5 h-28 p-3 rounded-2xl bg-white/5 border border-white/10 mb-3"},gecmis.slice(0,12).reverse().map((r,k)=>h("div",{key:k,className:"flex-1 flex flex-col items-center justify-end h-full"},
    h("span",{className:"text-[9px] font-black text-white/60"},r.net),h("div",{className:"w-full rounded-t-md bg-blue-400",style:{height:Math.max(4,r.net/Math.max(1,r.max)*100)+"%"}})))),
   h("div",{className:"grid gap-2"},gecmis.slice(0,8).map((r,k)=>h("div",{key:k,className:"flex items-center justify-between p-3 rounded-xl bg-white/5 text-xs"},
    h("span",{className:"font-bold"},new Date(r.t).toLocaleDateString("tr-TR",{day:"numeric",month:"long"})),h("span",null,"✅ "+r.td+" ❌ "+r.ty+" ⬜ "+r.tb),h("span",{className:"font-black text-blue-300"},r.net+" net"+(r.g>=5?" · "+r.puan+" puan":""))))))));

 if(faz==="sinav"){const s=S[i];if(!s)return h("div",{className:kap},ust("Deneme",onKapat),h("p",{className:"p-6 text-center"},"Soru bulunamadı."));
  const cevapli=Object.keys(cev).length,azSure=kalan<300;
  return h("div",{className:kap},ust(s.ders,()=>{if(confirm("Sınavdan çıkarsan ilerlemen kaybolur. Çıkılsın mı?"))setFaz("giris")},
    h("span",{className:`px-3 py-1.5 rounded-xl font-black text-sm ${azSure?"bg-rose-600 animate-pulse":"bg-white/10"}`},"⏱ "+szDnmSure(kalan))),
   h("div",{className:"max-w-xl mx-auto p-4 pb-28"},
    h("div",{className:"flex items-center justify-between text-xs font-bold text-white/60 mb-2"},h("span",null,"Soru "+(i+1)+"/"+S.length),h("button",{onClick:()=>setPalet(!palet),className:"px-2.5 py-1 rounded-lg bg-white/10"},"🔢 "+cevapli+"/"+S.length+" cevaplandı")),
    palet&&h("div",{className:"grid grid-cols-10 gap-1 mb-3"},S.map((x,k)=>h("button",{key:k,onClick:()=>{setI(k);setPalet(!1)},className:`h-7 rounded-md text-[10px] font-black ${k===i?"bg-blue-500":cev[k]!=null?"bg-emerald-600/60":"bg-white/10"}`},k+1))),
    h("p",{className:"sz-dnm-soru text-lg font-bold leading-relaxed mb-5"},s.q),
    h("div",{className:"grid gap-2.5"},s.opts.map((o,k)=>h("button",{key:k,"data-dnm-sec":k,onClick:()=>setCev(c=>{const y={...c};y[i]===o?delete y[i]:y[i]=o;return y}),
     className:`w-full p-4 rounded-xl border text-left font-bold flex gap-3 ${cev[i]===o?"bg-blue-600/40 border-blue-400":"bg-white/5 border-white/10"}`},h("span",{className:"font-black text-blue-300"},"ABCD"[k]+")"),o)))),
   h("div",{className:"fixed bottom-0 inset-x-0 z-10 p-3 bg-[#070b19]/95 border-t border-white/10 flex gap-2 max-w-xl mx-auto"},
    h("button",{disabled:i===0,onClick:()=>setI(i-1),className:"flex-1 py-3 rounded-xl bg-white/10 font-black disabled:opacity-30"},"◀"),
    i<S.length-1?h("button",{"data-dnm":"ileri",onClick:()=>setI(i+1),className:"flex-[2] py-3 rounded-xl bg-blue-500 font-black"},cev[i]!=null?"Sonraki ▶":"Boş bırak ▶"):
     h("button",{"data-dnm":"bitir",onClick:()=>{if(confirm((S.length-cevapli)+" boş soru var. Sınavı bitir?"))bitir()},className:"flex-[2] py-3 rounded-xl bg-emerald-500 text-black font-black"},"✔ Sınavı bitir")))}

 /* sonuç */
 const r=sonuc;if(!r)return null;
 const yanlis=S.map((s,k)=>({...s,c:cev[k]})).filter(s=>s.c!=null&&s.c!==s.a);
 return h("div",{className:kap},ust("📊 Deneme Sonucu",()=>setFaz("giris")),h("div",{className:"max-w-xl mx-auto p-4 pb-10 sz-dnm-sonuc"},
  h("div",{className:"p-5 rounded-3xl bg-gradient-to-br from-blue-600/30 to-slate-900 border border-blue-400/30 text-center"},
   h("p",{className:"text-5xl font-black"},r.net),h("p",{className:"text-xs font-black text-blue-300 uppercase"},"Toplam net / "+r.max),
   r.g>=5&&h("p",{className:"mt-2 text-xl font-black text-amber-300"},"Tahmini puan: "+r.puan),
   h("p",{className:"text-sm mt-2 text-white/70"},"✅ "+r.td+" doğru · ❌ "+r.ty+" yanlış · ⬜ "+r.tb+" boş · ⏱ "+szDnmSure(r.sure)),
   r.g>=5&&h("p",{className:"text-[10px] text-white/40 mt-2"},"Tahmini puan yalnızca fikir vermek içindir, gerçek sınav puanı farklı hesaplanır.")),
  h("div",{className:"grid gap-2 mt-4"},Object.entries(r.D).map(([d,x])=>{const n=r.g>=5?Math.max(0,x.d-x.y/3):x.d;return h("div",{key:d,className:"p-3 rounded-2xl bg-white/5 border border-white/10"},
   h("div",{className:"flex justify-between text-sm font-black"},h("span",null,d),h("span",{className:"text-blue-300"},(Math.round(n*100)/100)+" net")),
   h("div",{className:"flex h-2 rounded-full overflow-hidden mt-2 bg-white/10"},h("div",{className:"bg-emerald-400",style:{width:x.d/x.n*100+"%"}}),h("div",{className:"bg-rose-500",style:{width:x.y/x.n*100+"%"}})),
   h("p",{className:"text-[10px] text-white/50 mt-1"},x.d+" D · "+x.y+" Y · "+x.b+" B"))})),
  yanlis.length>0&&h("div",{className:"mt-4"},h("button",{onClick:()=>setInc(!inc),className:"w-full py-3 rounded-2xl bg-white/10 font-black text-sm"},(inc?"▲ ":"▼ ")+"Yanlışlarımı incele ("+yanlis.length+")"),
   inc&&h("div",{className:"grid gap-2 mt-2"},yanlis.map((s,k)=>h("div",{key:k,className:"p-3 rounded-xl bg-white/5 text-sm"},h("p",{className:"font-bold"},s.q),
    h("p",{className:"text-rose-300 text-xs mt-1"},"Senin cevabın: "+s.c),h("p",{className:"text-emerald-300 text-xs"},"Doğru cevap: "+s.a),s.ex&&h("p",{className:"text-white/60 text-xs mt-1"},"💡 "+s.ex),h("p",{className:"text-[10px] text-white/40 mt-1"},s.ders+" › "+s.konu))))),
  h("div",{className:"flex gap-2 mt-5"},h("button",{onClick:basla,className:"flex-1 py-3 rounded-2xl bg-blue-500 font-black"},"🔁 Yeni deneme"),h("button",{onClick:onKapat,className:"flex-1 py-3 rounded-2xl bg-white/10 font-black"},"Kapat"))))}
