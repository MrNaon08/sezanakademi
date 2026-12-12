"use strict";
/* Sezan Akademi · lgs/lgs-kampi.js */
/* ---------- LGS Kampı (8. sınıf, Pro Özel) ---------- */
const SZL_TARIH=new Date("2027-06-13T09:30:00+03:00");
const SZL_D=[["Türkçe","Türkçe","\u{1F4D6}",20,4,"sozel"],["T.C. İnkılap Tarihi ve Atatürkçülük","İnkılap","\u{1F1F9}\u{1F1F7}",10,1,"sozel"],["Din Kültürü ve Ahlak Bilgisi","Din","\u{1F54C}",10,1,"sozel"],["İngilizce","İngilizce","\u{1F1EC}\u{1F1E7}",10,1,"sozel"],["Matematik","Matematik","\u{1F4D0}",20,4,"sayisal"],["Fen Bilimleri","Fen","\u{1F52C}",20,4,"sayisal"]];
const SZL_GUN=["Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"];
const SZL_IS=["Konu tekrarı + 15 soru","20 soru çöz, yanlışları deftere yaz","Konu videosu izle + 10 soru","Özet çıkar + 15 soru","Yeni nesil 10 soru + çözüm analizi"];
const SZL_SIRA=[4,0,5,4,0,5,1,3,2,4,5,0,1,3];
const SZL_TAV=["Her gün aynı saatte çalış; düzen başarıyı getirir.","Yanlış yaptığın soruları bir deftere yaz ve hafta sonu tekrar çöz.","Yeni nesil sorularda önce soru kökünü oku, sonra metne dön.","Türkçede paragraf sorularına her gün en az 10 soru ayır.","Matematikte formül ezberleme, örnek çözerek öğren.","Fen'de deney ve grafik yorumlama sorularına ağırlık ver.","Her hafta en az bir deneme çöz ve süre tutarak çalış.","3 yanlış 1 doğruyu götürür; emin olmadığın soruyu boş bırakmayı düşün.","Uyku çok önemli! Sınav öncesi gece en az 8 saat uyu.","40 dakika çalış, 10 dakika mola ver; beynin dinlensin.","Sözel oturumda süre yetmezse önce kısa soruları çöz.","Sınav sabahı hafif ve doyurucu bir kahvaltı yap."];
function szlSoru(c,t){const D=ce[8]&&ce[8][c];if(!D)return null;const ks=Object.keys(D),k=t&&D[t]?t:ks[Math.floor(Math.random()*ks.length)],T=D[k];let q=typeof T=="function"?T():T[Math.floor(Math.random()*T.length)];if(!q)return null;
 return{q:q.q,a:q.a,opts:[q.a,...(q.w||[])].sort(()=>Math.random()-.5),ex:q.ex,c,t:k}}
function szlSet(c,n,t){const r=[],g=new Set();for(let i=0;i<n*6&&r.length<n;i++){const q=szlSoru(c,t);if(!q)break;if(g.has(q.q+"|"+q.a))continue;g.add(q.q+"|"+q.a);r.push(q)}return r}
function szlHafta(){const d=new Date();d.setHours(0,0,0,0);const gun=(d.getDay()+6)%7;d.setDate(d.getDate()-gun);return{pzt:d,gun,no:Math.floor(d.getTime()/6048e5)}}
function szlPlan(saat,no){const blok=saat===1?2:saat===2?3:4,say={},gunler=[];let s=no*3;
 for(let g=0;g<7;g++){const b=[];if(g===6){b.push({tip:"den",ad:"Mini LGS Denemesi",is:"45 soru • 75 dk • sonra yanlış analizi"});b.push({tip:"tek",ad:"Haftalık yanlış tekrarı",is:"Hafta boyunca yanlış yaptığın soruları tekrar çöz"})}
  else{const n=g===5?blok+1:blok;for(let i=0;i<n;i++){const di=SZL_SIRA[s++%SZL_SIRA.length],dd=SZL_D[di],ks=Object.keys(ce[8]&&ce[8][dd[0]]||{});say[di]=(say[di]||0)+1;
   const t=ks.length?ks[(no*2+say[di]-1)%ks.length]:"";b.push({tip:"ders",di,ad:dd[1],t,is:SZL_IS[(g+i+no)%SZL_IS.length]})}}
  gunler.push(b)}return gunler}
function SzLGS({uid:u,special:sp,onExit:cik,onPoints:puanVer}){
 const h=e.createElement,K="sezan_lgs_"+(u||"x"),oku=(k,v)=>{try{const x=JSON.parse(localStorage.getItem(K+k)||"null");return x==null?v:x}catch{return v}},yaz=(k,v)=>{try{localStorage.setItem(K+k,JSON.stringify(v))}catch{}};
 const[sek,setSek]=z("plan"),[saat,setSaat]=z(()=>oku("_saat",2)),H=szlHafta(),[bitti,setBitti]=z(()=>oku("_w"+H.no,{})),[test,setTest]=z(null),[gecmis,setGecmis]=z(()=>oku("_den",[])),[an,setAn]=z(Date.now()),[acik,setAcik]=z(H.gun);
 const[nh,setNh]=z(()=>SZL_D.map(()=>({d:"",y:""})));
 te(()=>{const i=setInterval(()=>setAn(Date.now()),1e3);return()=>clearInterval(i)},[]);
 const plan=oe({});const pk=saat+"_"+H.no;if(!plan.current[pk])plan.current[pk]=szlPlan(saat,H.no);const P=plan.current[pk];
 const isaretle=(id,v)=>{const n={...bitti,[id]:v===undefined?!bitti[id]:v};setBitti(n);yaz("_w"+H.no,n)};
 const kalan=Math.max(0,SZL_TARIH-an),gunK=Math.floor(kalan/864e5),saK=Math.floor(kalan/36e5)%24,dkK=Math.floor(kalan/6e4)%60,snK=Math.floor(kalan/1e3)%60;
 const topB=P.reduce((s,g)=>s+g.length,0),yapB=P.reduce((s,g,gi)=>s+g.filter((_,bi)=>bitti[gi+"_"+bi]).length,0);
 // ---- test / deneme ekrani ----
 const baslatDeneme=tur=>{const k=tur==="tam"?1:.5,qs=[];SZL_D.forEach(d=>qs.push(...szlSet(d[0],Math.round(d[3]*k))));setTest({tur,qs,cev:{},i:0,sure:tur==="tam"?155*60:75*60,bas:Date.now(),bitti:!1})};
 const baslatKonu=(di,t,id)=>{const qs=szlSet(SZL_D[di][0],10,t);setTest({tur:"konu",qs,cev:{},i:0,sure:20*60,bas:Date.now(),bitti:!1,id})};
 const sonuc=T=>{const r={};SZL_D.forEach(d=>r[d[0]]={d:0,y:0,b:0});T.qs.forEach((q,i)=>{const x=r[q.c],c=T.cev[i];if(c==null)x.b++;else if(String(c)===String(q.a))x.d++;else x.y++});
  let net=0,ag=0;SZL_D.forEach(d=>{const x=r[d[0]];x.n=Math.max(0,x.d-x.y/3);net+=x.n;ag+=x.n*d[4]});return{r,net:Math.round(net*100)/100,ag:Math.round(ag*100)/100}};
 const bitir=()=>{if(!test||test.bitti)return;const S=sonuc(test);setTest({...test,bitti:!0,S});
  if(test.tur==="konu"){if(test.id)isaretle(test.id,!0)}
  else{const g=[{t:Date.now(),tur:test.tur,net:S.net,ag:S.ag,d:SZL_D.map(d=>Math.round(S.r[d[0]].n*100)/100)},...gecmis].slice(0,12);setGecmis(g);yaz("_den",g);
   if(test.tur==="mini"){P[6].forEach((b,bi)=>{if(b.tip==="den")isaretle("6_"+bi,!0)})}
   const p=test.tur==="tam"?20:10;if(S.net>=(test.tur==="tam"?10:5)&&puanVer)puanVer(p)}};
 te(()=>{if(!test||test.bitti)return;if((Date.now()-test.bas)/1e3>=test.sure)bitir()},[an]);
 const geri=h("button",{onClick:test&&!test.bitti?()=>{if(confirm("Testten çıkmak istiyor musun? Cevapların kaydedilmez."))setTest(null)}:test?()=>setTest(null):cik,className:"flex items-center gap-2 text-white/70 mb-3"},h(ui,{size:18}),test?" LGS Kampı":" Pro Özel");
 if(test){const T=test,q=T.qs[T.i],ks=Math.max(0,T.sure-Math.floor((an-T.bas)/1e3)),dk=Math.floor(ks/60),sn=ks%60,cevS=Object.keys(T.cev).length;
  if(T.bitti){const S=T.S;return h("div",{className:"max-w-md mx-auto py-4"},geri,
   h("div",{className:"p-5 rounded-3xl bg-gradient-to-br from-amber-600/25 to-slate-900 border border-amber-400/40 text-center mb-4"},h("div",{className:"text-4xl mb-1"},"\u{1F4CA}"),h("p",{className:"font-black text-lg"},T.tur==="konu"?"Konu Testi Bitti":T.tur==="tam"?"Tam LGS Denemesi Sonucu":"Mini LGS Denemesi Sonucu"),
    h("p",{className:"text-3xl font-black text-amber-300 mt-2"},S.net+" net"),T.tur!=="konu"&&h("p",{className:"text-xs text-white/60"},"Ağırlıklı net: "+S.ag+" (Türkçe, Matematik, Fen ×4)")),
   h("div",{className:"rounded-2xl overflow-hidden border border-white/10 mb-4"},h("div",{className:"grid grid-cols-5 text-[11px] font-black bg-white/10 p-2"},h("span",{className:"col-span-2"},"Ders"),h("span",null,"D"),h("span",null,"Y"),h("span",null,"Net")),
    SZL_D.filter(d=>T.qs.some(q=>q.c===d[0])).map(d=>{const x=S.r[d[0]];return h("div",{key:d[0],className:"grid grid-cols-5 text-xs p-2 border-t border-white/5"},h("span",{className:"col-span-2 font-bold"},d[2]+" "+d[1]),h("span",{className:"text-emerald-300"},x.d),h("span",{className:"text-rose-300"},x.y),h("span",{className:"font-black"},Math.round(x.n*100)/100))})),
   h("p",{className:"text-xs font-black text-white/60 mb-2"},"Yanlış ve boş bıraktıkların:"),
   h("div",{className:"space-y-2 mb-4"},T.qs.map((q,i)=>({q,i,c:T.cev[i]})).filter(x=>String(x.c)!==String(x.q.a)).slice(0,30).map(x=>h("div",{key:x.i,className:"p-3 rounded-2xl bg-slate-900/80 border border-white/10 text-xs"},h("p",{className:"font-bold mb-1 whitespace-pre-line"},(x.i+1)+". "+x.q.q),
    h("p",{className:"text-rose-300"},"Senin cevabın: "+(x.c==null?"Boş":x.c)),h("p",{className:"text-emerald-300"},"Doğru cevap: "+x.q.a),x.q.ex&&!/^Doğru cevap/i.test(x.q.ex)&&h("p",{className:"text-white/50 mt-1"},x.q.ex)))),
   h("button",{onClick:()=>setTest(null),className:"w-full py-3 rounded-2xl bg-amber-600 font-black uppercase text-sm"},"LGS Kampına Dön"))}
  return h("div",{className:"max-w-md mx-auto py-4"},geri,
   h("div",{className:"flex justify-between items-center mb-3 text-xs font-black"},h("span",{className:"bg-white/10 px-3 py-1.5 rounded-xl"},"Soru "+(T.i+1)+"/"+T.qs.length),h("span",{className:`px-3 py-1.5 rounded-xl ${ks<300?"bg-rose-600":"bg-white/10"}`},"⏱️ "+dk+":"+String(sn).padStart(2,"0")),h("span",{className:"bg-white/10 px-3 py-1.5 rounded-xl"},cevS+" cevaplı")),
   h("div",{className:"p-4 rounded-3xl bg-slate-900/90 border border-amber-400/30 mb-3"},h("p",{className:"text-[11px] font-black uppercase text-amber-300 mb-1"},(SZL_D.find(d=>d[0]===q.c)||[])[2]+" "+(SZL_D.find(d=>d[0]===q.c)||[])[1]+" • "+q.t),
    h("p",{className:"font-black mb-3 whitespace-pre-line"},q.q),
    h("div",{className:"space-y-2"},q.opts.map((o,j)=>{const s=String(T.cev[T.i])===String(o);return h("button",{key:j,onClick:()=>setTest({...T,cev:{...T.cev,[T.i]:o}}),className:`w-full p-3 rounded-2xl border text-left text-sm font-bold ${s?"bg-amber-600/40 border-amber-400":"bg-slate-800 border-white/10"}`,style:{overflowWrap:"anywhere"}},h("span",{className:"text-white/40 mr-2"},"ABCD"[j]+")"),String(o))})),
    T.cev[T.i]!=null&&h("button",{onClick:()=>{const c={...T.cev};delete c[T.i];setTest({...T,cev:c})},className:"mt-2 text-[11px] text-white/50 underline"},"Cevabı sil (boş bırak)")),
   h("div",{className:"flex gap-2 mb-3"},h("button",{disabled:T.i===0,onClick:()=>setTest({...T,i:T.i-1}),className:"flex-1 py-3 rounded-xl bg-white/10 font-black text-xs disabled:opacity-30"},"← Önceki"),
    T.i<T.qs.length-1?h("button",{onClick:()=>setTest({...T,i:T.i+1}),className:"flex-1 py-3 rounded-xl bg-amber-600 font-black text-xs"},"Sonraki →"):h("button",{onClick:()=>{if(confirm("Testi bitirmek istiyor musun?"))bitir()},className:"flex-1 py-3 rounded-xl bg-emerald-600 font-black text-xs"},"Testi Bitir ✓")),
   h("div",{className:"grid grid-cols-10 gap-1"},T.qs.map((_,j)=>h("button",{key:j,onClick:()=>setTest({...T,i:j}),className:`text-[10px] py-1 rounded ${j===T.i?"bg-amber-500 text-black font-black":T.cev[j]!=null?"bg-emerald-700":"bg-white/10"}`},j+1))),
   T.i<T.qs.length-1&&h("button",{onClick:()=>{if(confirm("Testi şimdi bitirmek istiyor musun? Boş sorular boş sayılır."))bitir()},className:"w-full mt-3 py-2 rounded-xl bg-white/5 text-xs font-bold text-white/60"},"Testi şimdi bitir"))}
 // ---- ana ekran ----
 const sekB=(k,t)=>h("button",{onClick:()=>setSek(k),className:`flex-1 py-2 rounded-xl text-[11px] font-black ${sek===k?"bg-amber-500 text-black":"bg-white/5 text-white/70"}`},t);
 const sayac=h("div",{className:"p-4 rounded-3xl bg-gradient-to-br from-amber-600/30 via-slate-900 to-rose-700/25 border border-amber-400/40 mb-4 text-center"},
  h("p",{className:"text-[11px] font-black uppercase text-amber-300"},"LGS'ye kalan süre • 13 Haziran 2027 Pazar"),
  kalan>0?h("div",{className:"flex justify-center gap-2 mt-2"},[[gunK,"gün"],[saK,"saat"],[dkK,"dk"],[snK,"sn"]].map(([v,t])=>h("div",{key:t,className:"bg-black/30 rounded-2xl px-3 py-2 min-w-[60px]"},h("div",{className:"text-2xl font-black tabular-nums"},v),h("div",{className:"text-[10px] text-white/60"},t)))):h("p",{className:"text-xl font-black mt-2"},"\u{1F340} Sınav günü geldi, başarılar!"),
  h("p",{className:"text-[11px] text-white/60 mt-2"},"\u{1F4A1} "+SZL_TAV[Math.floor(an/864e5)%SZL_TAV.length]));
 let govde;
 if(sek==="plan")govde=h("div",null,
  h("div",{className:"flex items-center justify-between mb-2"},h("p",{className:"text-xs font-black text-white/70"},"Günde ne kadar çalışabilirsin?"),
   h("div",{className:"flex gap-1"},[1,2,3].map(s=>h("button",{key:s,onClick:()=>{setSaat(s);yaz("_saat",s)},className:`px-3 py-1 rounded-lg text-xs font-black ${saat===s?"bg-amber-500 text-black":"bg-white/10"}`},s+" saat")))),
  h("div",{className:"mb-3"},h("div",{className:"flex justify-between text-[11px] font-black text-white/60 mb-1"},h("span",null,"Bu haftanın programı"),h("span",null,yapB+"/"+topB+" görev")),h("div",{className:"h-2 bg-white/10 rounded-full overflow-hidden"},h("div",{className:"h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all",style:{width:(topB?yapB/topB*100:0)+"%"}}))),
  P.map((g,gi)=>{const ac=acik===gi,bs=g.filter((_,bi)=>bitti[gi+"_"+bi]).length;return h("div",{key:gi,className:`mb-2 rounded-2xl border ${gi===H.gun?"border-amber-400/60 bg-amber-500/10":"border-white/10 bg-slate-900/70"}`},
   h("button",{onClick:()=>setAcik(ac?-1:gi),className:"w-full flex justify-between items-center p-3 text-sm font-black"},h("span",null,SZL_GUN[gi]+(gi===H.gun?" • Bugün":"")),h("span",{className:`text-xs ${bs===g.length?"text-emerald-300":"text-white/50"}`},(bs===g.length?"✅ ":"")+bs+"/"+g.length+(ac?" ▲":" ▼"))),
   ac&&h("div",{className:"px-3 pb-3 space-y-2"},g.map((b,bi)=>{const id=gi+"_"+bi,ok=!!bitti[id],dd=b.tip==="ders"?SZL_D[b.di]:null;return h("div",{key:bi,className:`flex items-center gap-2 p-2 rounded-xl ${ok?"bg-emerald-600/15":"bg-white/5"}`},
    h("button",{onClick:()=>isaretle(id),className:`w-6 h-6 shrink-0 rounded-lg border-2 flex items-center justify-center text-xs ${ok?"bg-emerald-500 border-emerald-400":"border-white/30"}`},ok?"✓":""),
    h("div",{className:"flex-1 min-w-0"},h("p",{className:`text-xs font-black ${ok?"line-through text-white/50":""}`},(dd?dd[2]+" "+b.ad+" • "+b.t:"\u{1F4DD} "+b.ad)),h("p",{className:"text-[10px] text-white/50"},b.is)),
    b.tip==="ders"?h("button",{onClick:()=>baslatKonu(b.di,b.t,id),className:"shrink-0 text-[10px] font-black px-2 py-1 rounded-lg bg-amber-600"},"Çöz"):b.tip==="den"?h("button",{onClick:()=>baslatDeneme("mini"),className:"shrink-0 text-[10px] font-black px-2 py-1 rounded-lg bg-rose-600"},"Başla"):null)})))}),
  h("p",{className:"text-[10px] text-white/40 mt-2"},"Program her pazartesi yenilenir ve konular sırayla değişir. ‘Çöz’ ile o konudan 10 soruluk test açılır; bitirince görev işaretlenir."));
 else if(sek==="den")govde=h("div",null,
  h("div",{className:"grid grid-cols-2 gap-2 mb-4"},
   h("button",{onClick:()=>baslatDeneme("mini"),className:"p-4 rounded-2xl bg-gradient-to-br from-amber-600/40 to-slate-900 border border-amber-400/40 text-left"},h("div",{className:"text-2xl"},"⚡"),h("p",{className:"font-black text-sm"},"Mini Deneme"),h("p",{className:"text-[10px] text-white/60"},"45 soru • 75 dk • +10 puan")),
   h("button",{onClick:()=>baslatDeneme("tam"),className:"p-4 rounded-2xl bg-gradient-to-br from-rose-600/40 to-slate-900 border border-rose-400/40 text-left"},h("div",{className:"text-2xl"},"\u{1F3C6}"),h("p",{className:"font-black text-sm"},"Tam LGS Denemesi"),h("p",{className:"text-[10px] text-white/60"},"90 soru • 155 dk • +20 puan"))),
  h("p",{className:"text-[10px] text-white/50 mb-3"},"Sorular 8. sınıf müfredatından, LGS'deki ders dağılımıyla gelir. 3 yanlış 1 doğruyu götürür. Puan için mini denemede en az 5, tam denemede en az 10 net gerekir."),
  h("p",{className:"text-xs font-black text-white/70 mb-2"},"\u{1F4C8} Deneme geçmişin"),
  gecmis.length?h("div",{className:"space-y-1"},(()=>{const mx=Math.max(...gecmis.map(g=>g.net),1);return gecmis.map((g,i)=>h("div",{key:i,className:"flex items-center gap-2 text-[11px]"},h("span",{className:"w-16 text-white/50"},new Date(g.t).toLocaleDateString("tr-TR",{day:"2-digit",month:"2-digit"})),h("span",{className:"w-10 font-black"},g.tur==="tam"?"Tam":"Mini"),
   h("div",{className:"flex-1 h-4 bg-white/5 rounded-full overflow-hidden"},h("div",{className:`h-full ${g.tur==="tam"?"bg-rose-500":"bg-amber-500"}`,style:{width:g.net/mx*100+"%"}})),h("span",{className:"w-14 text-right font-black"},g.net+" net")))})()):h("p",{className:"text-xs text-white/40"},"Henüz deneme çözmedin. İlk denemeni şimdi çöz!"));
 else if(sek==="net"){let tn=0,ta=0;const sat=SZL_D.map((d,i)=>{const D=Math.min(d[3],Math.max(0,parseInt(nh[i].d)||0)),Y=Math.min(d[3]-D,Math.max(0,parseInt(nh[i].y)||0)),n=Math.max(0,D-Y/3);tn+=n;ta+=n*d[4];return{d,n,D,Y}});
  const inp=(i,k)=>h("input",{type:"number",min:0,max:SZL_D[i][3],value:nh[i][k],placeholder:"0",onChange:ev=>{const v=nh.map(x=>({...x}));v[i][k]=ev.target.value;setNh(v)},className:"w-full bg-slate-800 border border-white/10 rounded-lg px-2 py-1 text-xs text-center"});
  govde=h("div",null,h("div",{className:"grid grid-cols-12 gap-1 text-[10px] font-black text-white/60 mb-1"},h("span",{className:"col-span-5"},"Ders (soru)"),h("span",{className:"col-span-2 text-center"},"Doğru"),h("span",{className:"col-span-2 text-center"},"Yanlış"),h("span",{className:"col-span-3 text-right"},"Net")),
   sat.map((s,i)=>h("div",{key:i,className:"grid grid-cols-12 gap-1 items-center mb-1"},h("span",{className:"col-span-5 text-xs font-bold"},s.d[2]+" "+s.d[1]+" ("+s.d[3]+")"),h("div",{className:"col-span-2"},inp(i,"d")),h("div",{className:"col-span-2"},inp(i,"y")),h("span",{className:"col-span-3 text-right text-xs font-black"},Math.round(s.n*100)/100))),
   h("div",{className:"mt-3 p-4 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-center"},h("p",{className:"text-2xl font-black text-amber-300"},Math.round(tn*100)/100+" / 90 net"),h("p",{className:"text-xs text-white/70"},"Ağırlıklı net: "+Math.round(ta*100)/100+" / 270")),
   h("p",{className:"text-[10px] text-white/40 mt-2"},"Net = Doğru − Yanlış ÷ 3. Türkçe, Matematik ve Fen'in katsayısı 4, diğer derslerin 1'dir. LGS puanı MEB tarafından standart puanla hesaplandığı için kesin puan burada gösterilmez."))}
 else govde=h("div",{className:"space-y-3"},
  h("div",{className:"rounded-2xl overflow-hidden border border-white/10"},h("div",{className:"grid grid-cols-3 text-[11px] font-black bg-white/10 p-2"},h("span",null,"Ders"),h("span",{className:"text-center"},"Soru"),h("span",{className:"text-right"},"Katsayı")),
   SZL_D.map(d=>h("div",{key:d[0],className:"grid grid-cols-3 text-xs p-2 border-t border-white/5"},h("span",null,d[2]+" "+d[1]),h("span",{className:"text-center font-black"},d[3]),h("span",{className:"text-right"},"×"+d[4])))),
  h("div",{className:"p-3 rounded-2xl bg-slate-900/80 border border-white/10 text-xs text-white/80 space-y-1"},h("p",null,"\u{1F4DD} ",h("b",null,"Sözel oturum:")," Türkçe, İnkılap, Din, İngilizce • 50 soru • 75 dk"),h("p",null,"\u{1F522} ",h("b",null,"Sayısal oturum:")," Matematik, Fen • 40 soru • 80 dk"),h("p",null,"⚠️ 3 yanlış 1 doğruyu götürür."),h("p",{className:"text-white/50"},"Saat, soru sayısı ve süreler önceki yıllara göredir; kesin bilgi MEB kılavuzunda açıklanır.")),
  h("p",{className:"text-xs font-black text-white/70"},"\u{1F4A1} Çalışma tavsiyeleri"),
  h("div",{className:"space-y-1"},SZL_TAV.map((t,i)=>h("p",{key:i,className:"text-xs p-2 rounded-xl bg-white/5"},(i+1)+". "+t))));
 return h("div",{className:"max-w-md mx-auto py-4"},geri,h("h2",{className:"text-2xl font-black italic uppercase mb-3 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-rose-300"},"\u{1F3AF} LGS Kampı"),sayac,
  h("div",{className:"flex gap-1 mb-4"},sekB("plan","\u{1F4C5} Program"),sekB("den","\u{1F4DD} Deneme"),sekB("net","\u{1F9EE} Net Hesapla"),sekB("bilgi","ℹ️ LGS")),govde)}
