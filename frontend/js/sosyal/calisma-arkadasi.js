// Çalışma arkadaşı önerileri: aynı sınıf, yakın seviye, çevrimiçi olanlar öne çıkar. Liste her gün yenilenir.
const szCaGunTohum=()=>{const d=new Date();return d.getFullYear()*1000+d.getMonth()*40+d.getDate()};
function szCaOner(me,profiller,iliskiler){if(!me)return[];const bag=new Set();(iliskiler||[]).forEach(f=>{f.a===me.id&&bag.add(f.b);f.b===me.id&&bag.add(f.a)});
 const g=parseInt(me.grade)||0,p0=me.points||0,r=szMulberry(szCaGunTohum()+(parseInt(String(me.id).slice(0,6),16)||0));
 return(profiller||[]).filter(x=>x&&x.id&&x.id!==me.id&&!bag.has(x.id)&&x.role!=="admin"&&!x.isSpecial&&x.status!=="banned"&&x.status!=="deleted")
  .map(x=>{const xg=parseInt(x.grade)||0,ayni=xg===g,yakin=Math.abs(xg-g)===1;let s=(ayni?60:yakin?20:-100)+(x.isOnline?25:0)-Math.min(30,Math.abs((x.points||0)-p0)/80)+r()*15;
   const neden=[ayni?"Aynı sınıf":yakin?"Yakın sınıf":"",x.isOnline?"Şu an çevrimiçi":"",Math.abs((x.points||0)-p0)<400?"Seviyeniz yakın":""].filter(Boolean);return{x,s,neden}})
  .filter(o=>o.s>0).sort((a,b)=>b.s-a.s).slice(0,6)}
function SzCalismaArkadasi({me,profiller,iliskiler,onIstek}){const h=e.createElement,[ac,setAc]=z(!1),[gonderildi,setGonderildi]=z({});
 const L=ac?szCaOner(me,profiller,iliskiler):[];
 return h("div",{className:"rounded-[2rem] border border-sky-400/40 bg-gradient-to-br from-sky-700/25 via-slate-900 to-emerald-800/20 overflow-hidden sz-calisma-ark"},
  h("button",{"data-ca":"ac",onClick:()=>setAc(!ac),className:"w-full p-5 flex items-center gap-3 text-left"},h("div",{className:"text-4xl"},"🤝"),
   h("div",{className:"flex-1"},h("p",{className:"font-black"},"Çalışma arkadaşı bul"),h("p",{className:"text-[11px] text-white/60"},"Seninle aynı sınıfta ve benzer seviyede öğrenciler. Birlikte çalışmak motivasyonu ikiye katlar!")),h("span",{className:"text-white/50"},ac?"▲":"▼")),
  ac&&h("div",{className:"px-5 pb-5 space-y-2"},
   L.length?L.map(({x,neden})=>h("div",{key:x.id,"data-ca-oneri":x.id,className:"flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10"},
    h("div",{className:"relative w-11 h-11 rounded-full bg-sky-500/20 flex items-center justify-center text-xl font-black shrink-0"},String(x.name||"?").slice(0,1).toLocaleUpperCase("tr-TR"),x.isOnline&&h("span",{className:"absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-900"})),
    h("div",{className:"flex-1 min-w-0"},h("p",{className:"font-black text-sm truncate"},x.name),h("p",{className:"text-[10px] text-white/50"},(x.grade?x.grade+". sınıf · ":"")+"⭐ "+(x.points||0)),h("p",{className:"text-[10px] text-sky-200"},neden.join(" · "))),
    gonderildi[x.id]?h("span",{className:"text-[11px] font-black text-emerald-300"},"✅ İstek gitti"):h("button",{"data-ca-ekle":x.id,onClick:async()=>{await (onIstek&&onIstek(x.id));setGonderildi(o=>({...o,[x.id]:1}))},className:"px-3 py-2 rounded-xl bg-sky-600 text-xs font-black shrink-0"},"👋 Ekle")))
   :h("p",{className:"text-xs text-white/50 text-center py-4"},"Şu an öneri yok. Yarın yeni öneriler gelecek!"),
   h("p",{className:"text-[10px] text-white/40 text-center pt-1"},"🛡️ Sadece Sezan Akademi öğrencileri önerilir. Tanımadığın biriyle kişisel bilgilerini paylaşma.")))}
// Paket 4 başarımları
typeof SZ_BASARIM!=="undefined"&&SZ_BASARIM.push(
 ["duello1","⚔️","Meydan Okuyan","Bir arkadaşını Sıra Sende Düellosu'na çağır","duelloDavet",1],["duelloKazan5","🥇","Düello Ustası","5 düello kazan","duelloKazan",5],
 ["odev5","📚","Ödev Canavarı","Öğretmeninin verdiği 5 ödevi bitir","odev",5],["sinifKatil","🏫","Sınıf Arkadaşı","Bir sınıfa katıl","sinifKatil",1],["fotoCoz1","📸","Fotoğrafçı Öğrenci","Fotoğrafla bir soru çöz","fotoCoz",1]);
