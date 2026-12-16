// Haftalık veli raporu: bu hafta / geçen hafta karşılaştırması, günlük grafik, güçlü-zayıf konular, paylaş
function szHaftaRapor(veri){const o={g:{},k:{},...(veri||{})},bg=szG(),top=(bas,n)=>{let d=0,y=0,akt=0;for(let i=0;i<n;i++){const x=o.g[szGEk(bg,bas-i)];x&&x.d+x.y&&(akt++,d+=x.d,y+=x.y)}return{d,y,n:d+y,akt,p:d+y?Math.round(100*d/(d+y)):0}};
 const bu=top(0,7),gecen=top(-7,7),gunler=[...Array(7)].map((_,i)=>{const g=szGEk(bg,i-6),x=o.g[g]||{d:0,y:0};return{g,d:x.d||0,y:x.y||0}});
 const K=Object.entries(o.k).filter(([,v])=>v.d+v.y>=5).map(([k,v])=>({ders:k.split("|")[0],konu:k.split("|")[1]||k,p:Math.round(100*v.d/(v.d+v.y)),n:v.d+v.y}));
 const zayif=[...K].filter(x=>x.p<65).sort((a,b)=>a.p-b.p).slice(0,3),guclu=[...K].filter(x=>x.p>=80).sort((a,b)=>b.p-a.p||b.n-a.n).slice(0,3);
 let oneri;if(!bu.n)oneri="Bu hafta hiç soru çözülmemiş. Günde 10 dakikalık kısa bir çalışma bile alışkanlık kazandırır.";
 else if(bu.akt<3)oneri="Çalışma günleri az. Her gün az ama düzenli çalışmak, haftada bir uzun çalışmaktan daha etkilidir.";
 else if(zayif.length)oneri="“"+zayif[0].konu+"” konusunda zorlanıyor. Bu konunun anlatımını birlikte okuyup 10 soru çözmesi iyi gelir.";
 else if(bu.p>=80)oneri="Harika bir hafta! Başarısı yüksek; deneme sınavıyla kendini sınayabilir.";
 else oneri="İstikrarlı bir hafta geçirdi. Yanlış defterindeki soruları tekrar etmesi başarıyı artırır.";
 return{bu,gecen,gunler,zayif,guclu,oneri}}
function szRaporMetin(ad,R){const ok=(a,b)=>a>b?"⬆️":a<b?"⬇️":"➡️";
 return["📊 Sezan Akademi haftalık rapor"+(ad?" – "+ad:""),"",
  "📝 Çözülen soru: "+R.bu.n+" "+ok(R.bu.n,R.gecen.n)+" (geçen hafta "+R.gecen.n+")","🎯 Başarı: %"+R.bu.p+" "+ok(R.bu.p,R.gecen.p)+" (geçen hafta %"+R.gecen.p+")","📅 Aktif gün: "+R.bu.akt+"/7",
  R.guclu.length?"💪 Güçlü: "+R.guclu.map(x=>x.konu+" %"+x.p).join(", "):"",R.zayif.length?"📌 Çalışmalı: "+R.zayif.map(x=>x.konu+" %"+x.p).join(", "):"","","💡 "+R.oneri,"","📲 Sezan Akademi: https://sezanakademi.onrender.com"].filter((x,i,a)=>x!==""||a[i-1]!=="").join("\n")}
function SzHaftalikRapor({veri,ad}){const h=e.createElement,R=szHaftaRapor(veri),mx=Math.max(1,...R.gunler.map(x=>x.d+x.y)),[kop,setKop]=z(!1),metin=szRaporMetin(ad,R);
 const fark=(a,b,son)=>{const d=a-b;return h("span",{className:"text-[11px] font-black "+(d>0?"text-emerald-300":d<0?"text-rose-300":"text-white/40")},(d>0?"▲ +":d<0?"▼ ":"= ")+(d||"")+(son||""))};
 const paylas=async()=>{try{if(navigator.share){await navigator.share({title:"Haftalık rapor",text:metin});return}}catch{}try{await navigator.clipboard.writeText(metin);setKop(!0);setTimeout(()=>setKop(!1),1500)}catch{prompt("Raporu kopyala:",metin)}};
 const kutu=(a,b,c)=>h("div",{className:"p-3 rounded-2xl bg-white/5 border border-white/10"},h("p",{className:"text-[10px] font-black text-white/50 uppercase"},a),h("p",{className:"text-xl font-black"},b),c);
 return h("div",{className:"p-5 rounded-[2rem] bg-gradient-to-br from-emerald-700/20 via-slate-900 to-indigo-800/20 border border-emerald-400/30 space-y-3 sz-hafta-rapor"},
  h("div",{className:"flex items-center gap-2"},h("p",{className:"font-black flex-1"},"📊 Bu haftanın raporu"),h("span",{className:"text-[10px] text-white/50"},"geçen haftayla karşılaştırma")),
  h("div",{className:"grid grid-cols-3 gap-2"},kutu("Soru",R.bu.n,fark(R.bu.n,R.gecen.n)),kutu("Başarı","%"+R.bu.p,fark(R.bu.p,R.gecen.p," puan")),kutu("Aktif gün",R.bu.akt+"/7",fark(R.bu.akt,R.gecen.akt))),
  h("div",{className:"flex items-end gap-1.5 h-24 pt-2"},R.gunler.map(x=>h("div",{key:x.g,className:"flex-1 flex flex-col items-center gap-1 h-full justify-end"},
   h("div",{className:"w-full rounded-t-lg bg-white/10 flex flex-col justify-end overflow-hidden",style:{height:Math.max(4,Math.round(100*(x.d+x.y)/mx))+"%"},title:x.d+" doğru, "+x.y+" yanlış"},
    h("div",{className:"bg-emerald-400",style:{height:(x.d+x.y?Math.round(100*x.d/(x.d+x.y)):0)+"%"}})),
   h("span",{className:"text-[9px] text-white/40"},["Pz","Pt","Sa","Ça","Pe","Cu","Ct"][new Date(x.g+"T12:00:00").getDay()])))),
  R.guclu.length>0&&h("p",{className:"text-xs"},h("b",{className:"text-emerald-300"},"💪 Güçlü: "),R.guclu.map(x=>x.konu+" (%"+x.p+")").join(", ")),
  R.zayif.length>0&&h("p",{className:"text-xs"},h("b",{className:"text-amber-300"},"📌 Çalışmalı: "),R.zayif.map(x=>x.konu+" (%"+x.p+")").join(", ")),
  h("p",{className:"text-xs p-3 rounded-xl bg-white/5 text-white/80"},"💡 "+R.oneri),
  h("div",{className:"grid grid-cols-2 gap-2"},h("button",{onClick:paylas,"data-rapor":"paylas",className:"py-2.5 rounded-xl bg-white/10 text-xs font-black"},kop?"✅ Kopyalandı":"📤 Paylaş"),
   h("a",{href:"https://wa.me/?text="+encodeURIComponent(metin),target:"_blank",rel:"noreferrer",className:"py-2.5 rounded-xl bg-emerald-600 text-xs font-black text-center"},"💬 WhatsApp")))}
// Öğrenci tarafı: veline bu haftanın özetini gönder
function SzRaporGonder({u}){const h=e.createElement,[ac,setAc]=z(!1);if(!u)return null;
 return h("div",{className:"mt-3 pt-3 border-t border-white/10"},h("button",{onClick:()=>setAc(!ac),"data-rapor":"ogr-ac",className:"w-full py-2.5 rounded-xl bg-emerald-600/30 border border-emerald-400/30 text-xs font-black"},ac?"Raporu gizle":"📊 Bu haftanın raporunu gör / veline gönder"),
  ac&&h("div",{className:"mt-3"},h(SzHaftalikRapor,{veri:szIstOku(u.id),ad:u.name})))}
