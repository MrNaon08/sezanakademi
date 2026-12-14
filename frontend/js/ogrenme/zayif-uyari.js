"use strict";
/* Sezan Akademi · ogrenme/zayif-uyari.js
   Zayıf konu uyarısı: aynı konuda üst üste 2 yanlışta kısa hatırlatma + konu anlatımı önerisi */
const szZayifSay={};
function szZayifIzle(uid,ders,konu,dogru){if(!uid||!konu)return;const k=ders+"|"+konu;szZayifSay[k]=dogru?0:(szZayifSay[k]||0)+1;
 if(szZayifSay[k]!==2)return;let o={};try{o=JSON.parse(localStorage.getItem("sz_zayif_"+uid))||{}}catch{}const gun=new Date().toLocaleDateString("sv-SE");
 if(o[k]===gun)return;o[k]=gun;Object.keys(o).forEach(x=>{if(o[x]!==gun&&Object.keys(o).length>60)delete o[x]});try{localStorage.setItem("sz_zayif_"+uid,JSON.stringify(o))}catch{}
 setTimeout(()=>window.dispatchEvent(new CustomEvent("sz-zayif",{detail:{ders,konu}})),2900)}

function SzZayifUyari({u}){const h=e.createElement,[v,setV]=z(null),[anlat,setAnlat]=z(!1);
 te(()=>{const f=ev=>{setV(ev.detail);setAnlat(!1)};window.addEventListener("sz-zayif",f);return()=>window.removeEventListener("sz-zayif",f)},[]);
 if(!v||!u)return null;const g=Math.min(8,Math.max(1,parseInt(u.grade)||5)),pro=!!(u.isPro||u.isSpecial);
 let ders=null;try{ders=SZ_ANLAT[g]&&(SZ_ANLAT[g][v.ders]?v.ders:Object.keys(SZ_ANLAT[g]).find(d=>szDersGrup(d)===szDersGrup(v.ders)))}catch{}
 const L=ders&&SZ_ANLAT[g][ders]&&SZ_ANLAT[g][ders][v.konu];
 if(anlat&&L)return h(SzKonuAnlatim,{g,ders,konu:v.konu,u,onPuan:null,onKapat:()=>{setAnlat(!1);setV(null)}});
 const ipucu=L&&L[0]?String(L[0][2]||"").split("|").slice(0,2):[];
 return h("div",{className:"fixed inset-0 z-[135] bg-black/60 flex items-end justify-center",onClick:()=>setV(null)},
  h("div",{className:"sz-zayif w-full max-w-lg m-3 p-5 rounded-3xl bg-slate-900 border border-amber-400/40",onClick:x=>x.stopPropagation()},
   h("div",{className:"flex items-center gap-3"},h("span",{className:"text-4xl"},"🤔"),h("div",null,h("p",{className:"font-black text-lg leading-tight"},"Bu konu biraz zorladı mı?"),h("p",{className:"text-xs text-amber-300 font-bold"},v.ders+" › "+v.konu))),
   h("p",{className:"text-sm text-white/70 mt-3"},"Üst üste iki yanlış yaptın. Sorun değil, herkes zorlanır! Kısa bir hatırlatma işine yarayabilir."),
   ipucu.length>0&&h("div",{className:"mt-3 p-3 rounded-2xl bg-white/5 border border-white/10"},h("p",{className:"text-[10px] font-black uppercase text-white/50 mb-1"},"💡 Hatırlatma: "+(L[0][1]||"")),ipucu.map((p,i)=>h("p",{key:i,className:"text-sm"},"• "+p))),
   h("div",{className:"grid gap-2 mt-4"},
    L&&(pro?h("button",{"data-zayif":"anlat",onClick:()=>setAnlat(!0),className:"py-3 rounded-2xl bg-fuchsia-600 font-black"},"🎞️ Konu anlatımını izle"):h("p",{className:"text-[11px] text-center text-fuchsia-300"},"🎞️ Animasyonlu konu anlatımı Pro üyelere özel")),
    h("button",{"data-zayif":"devam",onClick:()=>setV(null),className:"py-3 rounded-2xl bg-white/10 font-black"},"Devam et 💪"))))}
