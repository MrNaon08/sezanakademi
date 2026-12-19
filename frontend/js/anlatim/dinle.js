"use strict";
/* Sezan Akademi · anlatim/dinle.js
   🎧 Dinleme modu: bir dersin konu anlatımlarını ekrana bakmadan, podcast gibi art arda sesli dinle. */
const szDinleMetin=(g,d,k)=>{const data=szAnlatBul(g,d,k)||[];return[k+".",...data.flatMap(x=>[x[1]+".",...String(x[2]||"").split("|").filter(Boolean),x[3]||""])].filter(Boolean)};
function SzDinleCalar({g,ders,liste,bas,onKapat}){const h=e.createElement,[i,setI]=z(bas||0),[oyn,setOyn]=z(!0),[hiz,setHiz]=z(1),[yok,setYok]=z(!szSesVar()),durR=oe(null);
 te(()=>{if(!oyn||yok)return;let son=!1;const dur=szSesSirasi(szDinleMetin(g,ders,liste[i]),hiz,ok=>{if(son)return;if(!ok)return setYok(!0);i+1<liste.length?setTimeout(()=>setI(x=>x+1),900):setOyn(!1)});durR.current=dur;return()=>{son=!0;dur&&dur()}},[i,oyn,hiz,yok]);
 te(()=>()=>{try{szSesVar()&&window.speechSynthesis.cancel()}catch{}},[]);
 const git=n=>{if(n<0||n>=liste.length)return;durR.current&&durR.current();setI(n);setOyn(!0)};
 const btn="w-11 h-11 rounded-2xl bg-white/10 font-black disabled:opacity-30";
 return h("div",{className:"sz-dinle fixed inset-x-0 bottom-0 z-[125] p-3"},h("div",{className:"max-w-xl mx-auto p-3 rounded-3xl bg-slate-900 border border-fuchsia-400/40 shadow-2xl"},
  h("div",{className:"flex items-center gap-3 mb-2"},h("span",{className:"text-3xl "+(oyn?"animate-pulse":"")},"🎧"),h("div",{className:"flex-1 min-w-0"},h("p",{className:"font-black text-sm truncate"},liste[i]),h("p",{className:"text-[10px] text-white/50"},ders+" • "+(i+1)+"/"+liste.length+" konu")),
   h("button",{onClick:()=>{durR.current&&durR.current();onKapat()},className:"px-3 py-2 rounded-xl bg-white/10 text-xs font-black"},"✕")),
  h("div",{className:"flex gap-1 mb-2"},liste.map((_,j)=>h("div",{key:j,className:"flex-1 h-1.5 rounded-full "+(j<i?"bg-fuchsia-400":j===i?"bg-amber-400":"bg-white/10")}))),
  yok?h("p",{className:"text-[11px] text-amber-200 text-center"},"🔇 Bu cihazda sesli okuma yok."):
  h("div",{className:"flex items-center gap-2"},h("button",{onClick:()=>git(i-1),disabled:i===0,className:btn},"⏮"),
   h("button",{"data-dinle":"oynat",onClick:()=>{oyn?(durR.current&&durR.current(),setOyn(!1)):setOyn(!0)},className:"flex-1 h-11 rounded-2xl bg-fuchsia-500 font-black text-sm"},oyn?"⏸ Durdur":"▶ Dinle"),
   h("button",{onClick:()=>git(i+1),disabled:i>=liste.length-1,className:btn},"⏭"),
   h("button",{onClick:()=>setHiz(x=>x===1?1.25:x===1.25?.85:1),className:"w-14 h-11 rounded-2xl bg-white/10 text-xs font-black"},hiz+"x"))))}
