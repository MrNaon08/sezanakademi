"use strict";
/* Sezan Akademi · ogrenme/konu-haritasi.js
   Konu Haritası: her dersin konuları bir yol üzerinde; renk = ustalık, sıradaki konu parlar */

/* ustalık: 0 başlanmadı, 1 başladı, 2 zayıf, 3 iyi, 4 usta */
function szKonuDurum(k){if(!k||k.d+k.y===0)return 0;const top=k.d+k.y,son=(k.s||[]),oran=son.length?son.reduce((a,b)=>a+b,0)/son.length:k.d/top;
 if(top>=10&&oran>=.8)return 4;if(oran>=.6)return 3;if(top>=3&&oran<.5)return 2;return 1}
const SZ_KONU_DURUM=[["Başlanmadı","bg-white/10 border-white/20 text-white/50","⚪"],["Başladın","bg-sky-600/40 border-sky-400","🔵"],["Zorlanıyorsun","bg-rose-600/40 border-rose-400","🔴"],["İyi gidiyor","bg-amber-500/40 border-amber-300","🟡"],["Usta","bg-emerald-500/50 border-emerald-300","⭐"]];

function SzKonuHaritasi({u,onKapat,onBasla}){
 const h=e.createElement,uid=u&&u.id,g=Math.min(8,Math.max(1,parseInt(u&&u.grade)||5)),D=ce[g]||{},dersler=Object.keys(D),o=szIstKullan(uid),
  [ders,setDers]=z(dersler[0]),[sec,setSec]=z(null);
 const pro=!!(u&&(u.isPro||u.isSpecial));
 const konular=Object.keys(D[ders]||{}),durum=konular.map(k=>szKonuDurum(o.k[ders+"|"+k])),usta=durum.filter(x=>x===4).length,
  sonraki=konular.findIndex((k,i)=>durum[i]<3);
 const anlat=k=>{try{return SZ_ANLAT[g]&&SZ_ANLAT[g][ders]&&SZ_ANLAT[g][ders][k]}catch{return null}};
 const [anlatAc,setAnlatAc]=z(null);
 return h("div",{className:"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-konu-harita"},
  anlatAc&&h(SzKonuAnlatim,{g,ders,konu:anlatAc,u,onPuan:null,onKapat:()=>setAnlatAc(null)}),
  h("div",{className:"sticky top-0 z-10 px-4 pt-3 pb-2 bg-[#070b19]/95 border-b border-white/10"},
   h("div",{className:"flex items-center gap-3"},h("button",{onClick:onKapat,className:"w-10 h-10 rounded-xl bg-white/10 font-black","aria-label":"Geri"},"←"),h("p",{className:"flex-1 font-black text-lg"},"🗺️ Konu Haritası")),
   h("div",{className:"flex gap-1.5 mt-2 overflow-x-auto pb-1"},dersler.map(d=>h("button",{key:d,"data-kh-ders":d,onClick:()=>{setDers(d);setSec(null)},className:`shrink-0 px-3 py-2 rounded-xl text-xs font-black ${d===ders?"bg-indigo-600":"bg-white/10 text-white/60"}`},d)))),
  h("div",{className:"max-w-xl mx-auto p-4 pb-12"},
   h("div",{className:"p-4 rounded-2xl bg-white/5 border border-white/10 mb-4"},h("div",{className:"flex justify-between text-sm font-black"},h("span",null,ders),h("span",{className:"text-emerald-300"},"⭐ "+usta+"/"+konular.length+" usta")),
    h("div",{className:"flex h-2 rounded-full overflow-hidden mt-2 bg-white/10"},[4,3,1,2].map(s=>{const n=durum.filter(x=>x===s).length;return n?h("div",{key:s,className:s===4?"bg-emerald-400":s===3?"bg-amber-400":s===1?"bg-sky-400":"bg-rose-500",style:{width:n/konular.length*100+"%"}}):null})),
    h("div",{className:"flex flex-wrap gap-x-3 gap-y-1 mt-2"},SZ_KONU_DURUM.map(d=>h("span",{key:d[0],className:"text-[10px] text-white/60"},d[2]+" "+d[0])))),
   /* yol */
   h("div",{className:"relative"},konular.map((k,i)=>{const s=durum[i],x=[50,78,50,22][i%4],st=SZ_KONU_DURUM[s],acik=sec===i,sira=i===sonraki,ist=o.k[ders+"|"+k];
    return h("div",{key:k,className:"relative",style:{height:acik?"auto":"92px"}},
     i<konular.length-1&&h("svg",{className:"absolute inset-0 w-full pointer-events-none",style:{height:"92px"},viewBox:"0 0 100 92",preserveAspectRatio:"none"},h("path",{d:`M${x} 36 C ${x} 70, ${[50,78,50,22][(i+1)%4]} 60, ${[50,78,50,22][(i+1)%4]} 92`,stroke:s>=3?"#34d399":"rgba(255,255,255,.15)",strokeWidth:2.5,strokeDasharray:s>=3?"0":"5 5",fill:"none",vectorEffect:"non-scaling-stroke"})),
     h("button",{"data-kh-konu":i,onClick:()=>setSec(acik?null:i),className:`absolute -translate-x-1/2 w-16 h-16 rounded-full border-4 flex items-center justify-center text-2xl ${st[1]} ${sira?"sz-kh-sira":""}`,style:{left:x+"%",top:0}},s===4?"⭐":s===2?"❗":i+1),
     h("p",{className:"absolute -translate-x-1/2 text-center text-[11px] font-bold leading-tight w-32 pointer-events-none",style:{left:x+"%",top:"66px"}},(sira?"👉 ":"")+k),
     acik&&h("div",{className:"sz-kh-kart relative mt-24 mb-4 p-4 rounded-2xl bg-slate-900 border border-white/15"},
      h("p",{className:"font-black"},k),h("p",{className:"text-xs text-white/60 mt-1"},st[2]+" "+st[0]+(ist?" · "+ist.d+" doğru, "+ist.y+" yanlış":" · henüz soru çözmedin")),
      h("div",{className:"grid gap-2 mt-3"},
       h("button",{"data-kh-coz":"1",onClick:()=>{onKapat();onBasla&&onBasla(ders,k)},className:"py-3 rounded-xl bg-indigo-600 font-black text-sm"},"📝 10 soru çöz"),
       anlat(k)&&(pro?h("button",{onClick:()=>setAnlatAc(k),className:"py-3 rounded-xl bg-fuchsia-600 font-black text-sm"},"🎞️ Konu anlatımını izle"):h("p",{className:"text-[11px] text-fuchsia-300 text-center"},"🎞️ Animasyonlu konu anlatımı Pro üyelere özel")))))}))))}
