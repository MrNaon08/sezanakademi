"use strict";
/* Sezan Akademi · araclar/hesap-makinesi.js */
/* ---------- Hesap Makinesi ---------- */
function szHesapla(s){s=s.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/,/g,".").replace(/π/g,"(p)").replace(/√/g,"r");let i=0;const fac=n=>{if(n<0||n%1||n>170)throw 0;let r=1;for(let k=2;k<=n;k++)r*=k;return r};
 const sp=()=>{while(s[i]===" ")i++},rd=Math.PI/180;
 const ifade=()=>{let v=terim();for(;;){sp();if(s[i]==="+"){i++;v+=terim()}else if(s[i]==="-"){i++;v-=terim()}else return v}};
 const terim=()=>{let v=us();for(;;){sp();if(s[i]==="*"){i++;v*=us()}else if(s[i]==="/"){i++;const b=us();if(b===0)throw"Sıfıra bölünemez";v/=b}else if(s[i]==="("||/[a-zr]/.test(s[i]||"")){v*=us()}else return v}};
 const us=()=>{let v=tekli();sp();if(s[i]==="^"){i++;v=Math.pow(v,us())}return v};
 const tekli=()=>{sp();if(s[i]==="-"){i++;return-us()}if(s[i]==="+"){i++;return us()}return son()};
 const son=()=>{let v=temel();for(;;){sp();if(s[i]==="!"){i++;v=fac(v)}else if(s[i]==="%"){i++;v/=100}else if(s[i]==="²"){i++;v*=v}else return v}};
 const temel=()=>{sp();const c=s[i];if(c==="("){i++;const v=ifade();sp();if(s[i]===")")i++;return v}
  if(/[0-9.]/.test(c||"")){let j=i;while(/[0-9.]/.test(s[i]||""))i++;if(s[i]==="e"&&/[+\-0-9]/.test(s[i+1]||"")){i++;if(/[+\-]/.test(s[i]))i++;while(/[0-9]/.test(s[i]||""))i++}const t=s.slice(j,i);if((t.match(/\./g)||[]).length>1)throw 0;return parseFloat(t)}
  const F={sin:x=>Math.sin(x*rd),cos:x=>Math.cos(x*rd),tan:x=>{if(Math.abs((x%180+180)%180-90)<1e-9)throw"Tanımsız";return Math.tan(x*rd)},log:x=>Math.log10(x),ln:x=>Math.log(x),r:x=>{if(x<0)throw"Negatif sayının karekökü yok";return Math.sqrt(x)}};
  for(const k of["sin","cos","tan","log","ln","r"])if(s.startsWith(k,i)){i+=k.length;return F[k](tekli())}
  if(c==="p"){i++;return Math.PI}if(c==="e"){i++;return Math.E}throw 0};
 const v=ifade();sp();if(i<s.length)throw 0;if(!isFinite(v))throw"Tanımsız";return v}
const szSayi=v=>{if(Math.abs(v)<1e-12)v=0;let t=Math.abs(v)>=1e12||(Math.abs(v)<1e-7&&v!==0)?v.toExponential(6):String(parseFloat(v.toPrecision(12)));return t.replace(".",",")};
const SZ_BIRIM={"Uzunluk":[["mm",.001],["cm",.01],["dm",.1],["m",1],["dam",10],["hm",100],["km",1e3]],"Kütle":[["mg",.001],["g",1],["kg",1e3],["ton",1e6]],"Sıvı":[["mL",.001],["cL",.01],["dL",.1],["L",1]],"Zaman":[["saniye",1],["dakika",60],["saat",3600],["gün",86400],["hafta",604800]],"Alan":[["mm²",1e-6],["cm²",1e-4],["dm²",.01],["m²",1],["ar",100],["dönüm",1e3],["hektar",1e4],["km²",1e6]]};
function SzHesap({uid:u}){const h=e.createElement,K="sezan_hesap_"+(u||"x");
 const[sek,setSek]=z("hesap"),[ifd,setIfd]=z(""),[son,setSon]=z(null),[hata,setHata]=z(""),[bil,setBil]=z(!1),[gec,setGec]=z(()=>{try{return JSON.parse(localStorage.getItem(K)||"[]")}catch{return[]}});
 const[kf,setKf]=z({a:"1",b:"2",op:"+",c:"1",d:"3"}),[bt,setBt]=z("Uzunluk"),[bv,setBv]=z("1"),[b1,setB1]=z("km"),[b2,setB2]=z("m");
 const onizle=(()=>{if(!ifd)return"";try{const v=szHesapla(ifd);return szSayi(v)}catch{return""}})();
 const bas=t=>{setHata("");if(son!==null&&/^[0-9,π(√]|^(sin|cos|tan|log|ln)/.test(t)){setIfd(t);setSon(null);return}setSon(null);setIfd(x=>x+t)};
 const esit=()=>{if(!ifd)return;try{const v=szHesapla(ifd),r=szSayi(v),g=[{i:ifd,r},...gec.filter(x=>x.i!==ifd)].slice(0,12);setGec(g);try{localStorage.setItem(K,JSON.stringify(g))}catch{};setIfd(r);setSon(v);setHata("")}catch(err){setHata(typeof err=="string"?err:"Hatalı işlem")}};
 const sil=()=>{setHata("");setSon(null);setIfd(x=>x.replace(/(sin|cos|tan|log|ln)$/,"").length<x.length?x.replace(/(sin|cos|tan|log|ln)$/,""):x.slice(0,-1))};
 const temizle=()=>{setIfd("");setSon(null);setHata("")};
 const isaret=()=>{try{const v=szHesapla(ifd);setIfd(szSayi(-v));setSon(-v)}catch{setIfd(x=>x.startsWith("−(")&&x.endsWith(")")?x.slice(2,-1):"−("+x+")")}};
 te(()=>{if(sek!=="hesap")return;const f=ev=>{if(ev.target&&/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName))return;const k=ev.key;
  if(/^[0-9]$/.test(k))bas(k);else if(k==="."||k===",")bas(",");else if(k==="+")bas("+");else if(k==="-")bas("−");else if(k==="*"||k==="x")bas("×");else if(k==="/"){ev.preventDefault();bas("÷")}else if(k==="(")bas("(");else if(k===")")bas(")");else if(k==="%")bas("%");else if(k==="^")bas("^");
  else if(k==="Enter"||k==="="){ev.preventDefault();esit()}else if(k==="Backspace")sil();else if(k==="Escape"||k==="Delete")temizle()};window.addEventListener("keydown",f);return()=>window.removeEventListener("keydown",f)},[sek,ifd,son,gec]);
 const T=(l,on,cls)=>h("button",{key:l,onClick:on,className:`py-4 rounded-2xl text-lg font-black active:scale-95 transition-all ${cls||"bg-slate-800 hover:bg-slate-700"}`},l);
 const sek_b=(k,t)=>h("button",{onClick:()=>setSek(k),className:`flex-1 py-2 rounded-xl text-xs font-black ${sek===k?"bg-cyan-500 text-black":"bg-white/5 text-white/70"}`},t);
 let govde;
 if(sek==="hesap"){const op="bg-cyan-700/60 hover:bg-cyan-600 text-cyan-50",fn="bg-slate-700/70 hover:bg-slate-600 text-sm";
  govde=h("div",null,
   h("div",{className:"p-4 rounded-3xl bg-slate-950 border border-cyan-400/30 mb-3 text-right min-h-[110px] flex flex-col justify-end"},
    h("div",{className:"text-white/90 text-2xl font-bold break-all leading-tight"},ifd||"0"),
    h("div",{className:`text-sm mt-1 min-h-[1.25rem] ${hata?"text-rose-400 font-bold":"text-cyan-300/70"}`},hata||(onizle&&son===null&&onizle!==ifd?"= "+onizle:""))),
   h("div",{className:"flex justify-between items-center mb-2"},h("button",{onClick:()=>setBil(!bil),className:`text-xs font-black px-3 py-1.5 rounded-xl ${bil?"bg-cyan-500 text-black":"bg-white/10"}`},bil?"✓ Bilimsel":"Bilimsel tuşlar"),h("span",{className:"text-[10px] text-white/40"},"Açılar derece cinsindendir")),
   bil&&h("div",{className:"grid grid-cols-5 gap-2 mb-2"},[["sin","sin("],["cos","cos("],["tan","tan("],["log","log("],["ln","ln("],["x²","²"],["xʸ","^"],["n!","!"],["π","π"],["e","e"]].map(([l,t])=>T(l,()=>bas(t),fn))),
   h("div",{className:"grid grid-cols-4 gap-2"},
    T("C",temizle,"bg-rose-700/70 hover:bg-rose-600"),T("(",()=>bas("("),fn),T(")",()=>bas(")"),fn),T("⌫",sil,fn),
    T("√",()=>bas("√("),fn),T("%",()=>bas("%"),fn),T("±",isaret,fn),T("÷",()=>bas("÷"),op),
    T("7",()=>bas("7")),T("8",()=>bas("8")),T("9",()=>bas("9")),T("×",()=>bas("×"),op),
    T("4",()=>bas("4")),T("5",()=>bas("5")),T("6",()=>bas("6")),T("−",()=>bas("−"),op),
    T("1",()=>bas("1")),T("2",()=>bas("2")),T("3",()=>bas("3")),T("+",()=>bas("+"),op),
    T("0",()=>bas("0")),T("00",()=>bas("00")),T(",",()=>bas(",")),T("=",esit,"bg-gradient-to-br from-cyan-500 to-blue-600 text-white")),
   gec.length>0&&h("div",{className:"mt-4"},h("div",{className:"flex justify-between items-center mb-2"},h("p",{className:"text-xs font-black text-white/60"},"\u{1F552} Geçmiş"),h("button",{onClick:()=>{setGec([]);try{localStorage.removeItem(K)}catch{}},className:"text-[10px] text-white/40 underline"},"Temizle")),
    h("div",{className:"space-y-1 max-h-48 overflow-y-auto"},gec.map((g,i)=>h("button",{key:i,onClick:()=>{setIfd(g.i);setSon(null);setHata("")},className:"w-full flex justify-between gap-2 text-xs p-2 rounded-xl bg-white/5 hover:bg-white/10 text-left"},h("span",{className:"text-white/60 truncate"},g.i),h("span",{className:"font-black text-cyan-300 shrink-0"},"= "+g.r))))))}
 else if(sek==="kesir"){const N=x=>parseInt(x),a=N(kf.a),b=N(kf.b),c=N(kf.c),d=N(kf.d);let r=null,adim="",err="";
  if([a,b,c,d].some(isNaN))err="Tüm kutuları doldur.";else if(b===0||d===0)err="Payda 0 olamaz.";else{let p,q;
   if(kf.op==="+"||kf.op==="−"){q=b*d;p=kf.op==="+"?a*d+c*b:a*d-c*b;adim=`${a}/${b} ${kf.op} ${c}/${d} = ${a*d}/${q} ${kf.op} ${c*b}/${q} = ${p}/${q}`}
   else if(kf.op==="×"){p=a*c;q=b*d;adim=`${a}/${b} × ${c}/${d} = ${a}×${c} / ${b}×${d} = ${p}/${q}`}
   else{if(c===0)err="0'a bölünemez.";else{p=a*d;q=b*c;adim=`${a}/${b} ÷ ${c}/${d} = ${a}/${b} × ${d}/${c} = ${p}/${q}`}}
   if(!err){if(q<0){p=-p;q=-q}const g=ynG(p,q)||1;r={p:p/g,q:q/g}}}
  const kutu=(k,cls)=>h("input",{type:"number",value:kf[k],onChange:ev=>setKf({...kf,[k]:ev.target.value}),className:`w-16 bg-slate-800 border border-white/15 rounded-xl px-2 py-2 text-center font-black text-lg ${cls||""}`});
  const kes=(p,q)=>h("div",{className:"flex flex-col items-center"},p,h("div",{className:"w-16 h-0.5 bg-white/70 my-1"}),q);
  govde=h("div",null,h("p",{className:"text-xs text-white/50 mb-3"},"İki kesri yaz, işlemi seç; sonuç sadeleştirilmiş olarak ve adım adım gösterilir."),
   h("div",{className:"flex items-center justify-center gap-3 p-4 rounded-3xl bg-slate-900/80 border border-white/10"},kes(kutu("a"),kutu("b")),
    h("div",{className:"flex flex-col gap-1"},["+","−","×","÷"].map(o=>h("button",{key:o,onClick:()=>setKf({...kf,op:o}),className:`w-9 h-8 rounded-lg font-black ${kf.op===o?"bg-cyan-500 text-black":"bg-white/10"}`},o))),kes(kutu("c"),kutu("d"))),
   h("div",{className:"mt-4 p-4 rounded-3xl bg-cyan-500/10 border border-cyan-400/40 text-center"},err?h("p",{className:"text-rose-300 font-bold text-sm"},err):r&&h("div",null,
    h("div",{className:"flex items-center justify-center gap-3 text-2xl font-black"},"=",r.q===1?h("span",null,r.p):kes(h("span",null,r.p),h("span",null,r.q)),
     r.q!==1&&Math.abs(r.p)>r.q&&h("span",{className:"text-sm text-white/60 font-bold ml-2"},"= "+(r.p<0?"−":"")+Math.floor(Math.abs(r.p)/r.q)+" tam "+(Math.abs(r.p)%r.q)+"/"+r.q),
     h("span",{className:"text-sm text-white/60 font-bold ml-2"},"≈ "+szSayi(r.p/r.q))),
    h("p",{className:"text-[11px] text-white/60 mt-3"},"\u{1F4A1} "+adim+(adim.endsWith(r.p+"/"+r.q)?"":" = "+r.p+"/"+r.q)))))}
 else{const L=SZ_BIRIM[bt],f1=(L.find(x=>x[0]===b1)||L[0]),f2=(L.find(x=>x[0]===b2)||L[1]),v=parseFloat(String(bv).replace(",",".")),r=isNaN(v)?null:v*f1[1]/f2[1];
  const secim=(val,set)=>h("select",{value:val,onChange:ev=>set(ev.target.value),className:"bg-slate-800 border border-white/15 rounded-xl px-3 py-2 font-black"},L.map(x=>h("option",{key:x[0],value:x[0]},x[0])));
  govde=h("div",null,h("div",{className:"flex flex-wrap gap-1 mb-3"},Object.keys(SZ_BIRIM).map(k=>h("button",{key:k,onClick:()=>{setBt(k);setB1(SZ_BIRIM[k][Math.min(3,SZ_BIRIM[k].length-1)][0]);setB2(SZ_BIRIM[k][Math.max(0,Math.min(3,SZ_BIRIM[k].length-1)-1)][0])},className:`px-3 py-1.5 rounded-xl text-xs font-black ${bt===k?"bg-cyan-500 text-black":"bg-white/10"}`},k))),
   h("div",{className:"p-4 rounded-3xl bg-slate-900/80 border border-white/10 space-y-3"},h("div",{className:"flex gap-2"},h("input",{type:"text",inputMode:"decimal",value:bv,onChange:ev=>setBv(ev.target.value),className:"flex-1 min-w-0 bg-slate-800 border border-white/15 rounded-xl px-3 py-2 font-black text-lg"}),secim(b1,setB1)),
    h("div",{className:"flex items-center justify-center"},h("button",{onClick:()=>{setB1(b2);setB2(b1)},className:"px-4 py-1 rounded-xl bg-white/10 font-black"},"⇅")),
    h("div",{className:"flex gap-2 items-center"},h("div",{className:"flex-1 min-w-0 bg-cyan-500/10 border border-cyan-400/40 rounded-xl px-3 py-2 font-black text-lg text-cyan-200 truncate"},r===null?"—":szSayi(r)),secim(b2,setB2))),
   h("p",{className:"text-[11px] text-white/50 mt-3"},"\u{1F4A1} 1 "+f1[0]+" = "+szSayi(f1[1]/f2[1])+" "+f2[0]))}
 return h("div",{className:"max-w-sm mx-auto py-2 animate-in fade-in duration-300"},h("h2",{className:"text-3xl font-black italic uppercase text-cyan-300 mb-4 flex items-center gap-3"},"\u{1F9EE} Hesap Makinesi"),
  h("div",{className:"flex gap-1 mb-4"},sek_b("hesap","\u{1F522} Hesap"),sek_b("kesir","➗ Kesir"),sek_b("birim","\u{1F4CF} Birim Çevir")),govde)}
function SzBilim({grade:g,special:sp,onExit:cik}){const[sev,setSev]=z(g<=4?"ilk":"orta"),[id,setId]=z(null),L=SZ_LAB[sev].filter(v=>sp||!v[5]||v[5].includes(g)),x=L.find(v=>v[0]===id);return szH("div",{className:"max-w-md mx-auto py-4"},szH("button",{onClick:x?()=>setId(null):cik,className:"flex items-center gap-2 text-white/70 mb-3"},szH(ui,{size:18}),x?" Bilim Merkezi":" Oyun Salonu"),szH("h2",{className:"text-2xl font-black mb-1"},x?x[1]+" "+x[2]:"\u{1F52C} Bilim Merkezi"),!x&&szH("p",{className:"text-xs text-white/50 mb-4"},sp?(sev==="ilk"?"İlkokul (1-4. sınıf)":"Ortaokul (5-8. sınıf)"):"Sınıfının müfredatına uygun deneyler"," • sınıfın: ",g),!x&&!L.length&&szH("p",{className:"text-sm text-white/60 p-4 rounded-2xl bg-white/5"},"Sınıfına uygun yeni deneyler yakında eklenecek. 🔬"),!x&&sp&&szH("div",{className:"flex gap-2 mb-3"},szBtn(sev==="ilk","İlkokul",()=>setSev("ilk")),szBtn(sev==="orta","Ortaokul",()=>setSev("orta"))),x?szH(x[4],{key:x[0]}):szH("div",{className:"grid gap-3"},L.map(v=>szH("button",{key:v[0],onClick:()=>setId(v[0]),className:"text-left rounded-3xl p-4 border border-white/10 bg-gradient-to-br from-sky-600/30 to-slate-900 flex items-center gap-4"},szH("span",{className:"text-5xl"},v[1]),szH("span",null,szH("span",{className:"block font-black"},v[2]),szH("span",{className:"block text-xs text-white/60 mt-0.5"},v[3]))))))}
