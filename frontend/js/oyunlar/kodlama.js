"use strict";
/* Sezan Akademi · oyunlar/kodlama.js
   🤖 Kodlama oyunu: komut bloklarını dizip robotu hedefe götür. İleri / sola dön / sağa dön ve 7. bölümden sonra 🔁 Tekrarla.
   Az blokla bitiren 3 yıldız alır. İlerleme: sz_oyun_kod_<uid> (bulut yedeğine dahil). */
// Harita: R robot, G hedef, # duvar, . yol. y: robotun yönü (0 yukarı, 1 sağ, 2 aşağı, 3 sol). hedef: 3 yıldız için en fazla blok (yoksa en kısa yol)
const SZ_KOD_BOLUM=[
 {ad:"İlk adımlar",ipucu:"⬆️ İleri bloğunu ekle ve ▶ Çalıştır'a bas.",y:1,m:[".....","R...G","....."]},
 {ad:"Köşeyi dön",ipucu:"Robot sağa dönünce aşağı bakar.",y:1,m:["R....","####.","####G"]},
 {ad:"Sola dönüş",ipucu:"↩️ Sola dön: robot kendi soluna döner.",y:1,m:["####G","R...."]},
 {ad:"Yılan yolu",ipucu:"Önce yolu parmağınla takip et, sonra blokları diz.",y:1,m:["R...#","###.#","G...#"]},
 {ad:"Merdiven",ipucu:"Sağ, sol, sağ, sol… Yönleri karıştırma!",y:1,m:["R.###","#..##","##..#","###.G"]},
 {ad:"Uzun dönüş",ipucu:"İki kez aynı yöne dönmek robotu geri çevirir.",y:1,m:["R....","####.","G...."]},
 {ad:"Tekrarla!",ipucu:"🔁 Tekrarla bloğunu ekle, içine ⬆️ koy ve sayıyı 6 yap. Sadece 2 blok!",y:1,m:["R.....G"],dongu:1,hedef:2},
 {ad:"Döngülü merdiven",ipucu:"Tekrarla içine: ⬆️ ↪️ ⬆️ ↩️. Robot hedefe varınca durur.",y:1,m:["R.####","#..###","##..##","###..#","####.G"],dongu:1,hedef:5},
 {ad:"Kare tur",ipucu:"Kenarlar aynı uzunlukta: bir kenarı döngüye koy.",y:1,m:["R....","####.","G###.",".###.","....."],dongu:1,hedef:9},
 {ad:"Zikzak",ipucu:"Bazen döngüden sonra birkaç blok daha gerekir.",y:1,m:["R....","####.",".....",".####","....G"],dongu:1},
 {ad:"Büyük sarmal",ipucu:"Kenarlar kısalıyor; döngüleri art arda kullan.",y:1,m:["R......","######.",".....#.",".###.#.",".###G#.",".#####.","......."],dongu:1,hedef:22},
 {ad:"Dev merdiven",ipucu:"Usta kodcular bunu 5 blokla bitirir!",y:1,m:["R.#####","#..####","##..###","###..##","####..#","#####.G"],dongu:1,hedef:5}];
const SZ_KOD_YON=[[-1,0],[0,1],[1,0],[0,-1]],SZ_KOD_OK=["▲","▶","▼","◀"];
const szKodK=uid=>"sz_oyun_kod_"+(uid||"x"),szKodOku=uid=>{try{return JSON.parse(localStorage.getItem(szKodK(uid))||"{}")||{}}catch{return{}}},szKodYaz=(uid,o)=>{try{localStorage.setItem(szKodK(uid),JSON.stringify(o))}catch{}};
function szKodHarita(B){let r=0,c=0,gr=0,gc=0;B.m.forEach((s,i)=>[...s].forEach((ch,j)=>{ch==="R"&&(r=i,c=j);ch==="G"&&(gr=i,gc=j)}));return{r,c,gr,gc,R:B.m.length,C:Math.max(...B.m.map(s=>s.length))}}
const szKodDuvar=(B,r,c)=>r<0||c<0||r>=B.m.length||c>=B.m[r].length||B.m[r][c]==="#";
// En kısa komut sayısı (döngüsüz): durum = konum + yön
function szKodEnKisa(B){const H=szKodHarita(B),k=(r,c,d)=>r+","+c+","+d,Q=[[H.r,H.c,B.y,0]],gor=new Set([k(H.r,H.c,B.y)]);
 while(Q.length){const[r,c,d,n]=Q.shift();if(r===H.gr&&c===H.gc)return n;const[dr,dc]=SZ_KOD_YON[d],A=[[r+dr,c+dc,d],[r,c,(d+3)%4],[r,c,(d+1)%4]];
  for(const[a,b,e2]of A){if(szKodDuvar(B,a,b)||gor.has(k(a,b,e2)))continue;gor.add(k(a,b,e2));Q.push([a,b,e2,n+1])}}return 99}
const szKodSay=P=>P.reduce((s,x)=>s+(x.t==="tekrar"?1+szKodSay(x.ic):1),0);
const szKodDuz=(P,out=[])=>{for(const x of P){if(out.length>400)break;x.t==="tekrar"?[...Array(x.n)].forEach(()=>szKodDuz(x.ic,out)):out.push(x.t)}return out};
const SZ_KOD_BLOK={ileri:["⬆️","İleri","bg-sky-600"],sol:["↩️","Sola dön","bg-violet-600"],sag:["↪️","Sağa dön","bg-fuchsia-600"],tekrar:["🔁","Tekrarla","bg-amber-500"]};

function SzKodlamaOyunu({u,onPuan,onKapat}){const h=e.createElement,uid=u&&u.id,[kay,setKay]=z(()=>szKodOku(uid)),[bi,setBi]=z(null),[P,setP]=z([]),[hedef,setHedef]=z(null),
 [rob,setRob]=z(null),[calis,setCalis]=z(!1),[sonuc,setSonuc]=z(null),tmR=oe(null);
 te(()=>()=>clearTimeout(tmR.current),[]);
 const acik=Math.min(SZ_KOD_BOLUM.length-1,kay.acik||0),B=bi!=null?SZ_KOD_BOLUM[bi]:null,H=B&&szKodHarita(B);
 const sifirla=()=>{clearTimeout(tmR.current);setCalis(!1);setSonuc(null);H&&setRob({r:H.r,c:H.c,d:B.y,adim:-1})};
 te(()=>{bi!=null&&(setP([]),setHedef(null),sifirla())},[bi]);
 const ekle=t=>{if(calis)return;setSonuc(null);const yeni=t==="tekrar"?{t,n:3,ic:[]}:{t};
  if(hedef!=null&&t!=="tekrar"){setP(P.map((x,i)=>i===hedef?{...x,ic:[...x.ic,yeni].slice(0,8)}:x))}else{if(P.length>=24)return;setP([...P,yeni]);t==="tekrar"&&setHedef(P.length)};try{He.click&&He.click()}catch{}};
 const sil=(i,j)=>{if(calis)return;setSonuc(null);if(j==null){setP(P.filter((_,k)=>k!==i));setHedef(null)}else setP(P.map((x,k)=>k===i?{...x,ic:x.ic.filter((_,m)=>m!==j)}:x))};
 const sayi=i=>{if(calis)return;setP(P.map((x,k)=>k===i?{...x,n:x.n>=9?2:x.n+1}:x))};
 const bitir=(ok,mesaj)=>{setCalis(!1);if(!ok){setSonuc({ok:!1,mesaj});try{He.wrong&&He.wrong()}catch{}return}
  const n=szKodSay(P),en=B.hedef||szKodEnKisa(B),yil=n<=en?3:n<=en+2?2:1,o=szKodOku(uid),once=(o.y||{})[bi]||0;
  o.y={...(o.y||{}),[bi]:Math.max(once,yil)};o.acik=Math.max(o.acik||0,bi+1);szKodYaz(uid,o);setKay(o);
  const p=Math.max(0,yil-once)*3+(once?0:2);p&&onPuan&&onPuan(p);try{He.correct&&He.correct()}catch{}try{szOlay(uid,"kodlama")}catch{}setSonuc({ok:!0,yil,n,en,p})};
 const calistir=()=>{if(calis||!P.length)return;const S=szKodDuz(P);if(S.length>400)return setSonuc({ok:!1,mesaj:"Program çok uzun! Tekrar sayılarını azalt."});
  setSonuc(null);setHedef(null);setCalis(!0);let r=H.r,c=H.c,d=B.y,i=0;setRob({r,c,d,adim:-1});
  const adim=()=>{if(i>=S.length)return bitir(!1,r===H.gr&&c===H.gc?"":"Komutlar bitti ama robot hedefe ulaşamadı. Biraz daha blok ekle!");const t=S[i];
   if(t==="sol")d=(d+3)%4;else if(t==="sag")d=(d+1)%4;else{const[dr,dc]=SZ_KOD_YON[d];if(szKodDuvar(B,r+dr,c+dc)){setRob({r,c,d,adim:i,carp:1});return bitir(!1,"💥 Robot duvara çarptı! Komutlarını kontrol et.")}r+=dr;c+=dc}
   setRob({r,c,d,adim:i});i++;if(r===H.gr&&c===H.gc){tmR.current=setTimeout(()=>bitir(!0),350);return}tmR.current=setTimeout(adim,380)};
  tmR.current=setTimeout(adim,250)};
 const kap="fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-kodlama";
 const ust=(baslik,geri)=>h("div",{className:"flex items-center gap-3 mb-4"},h("button",{onClick:geri,className:"w-10 h-10 rounded-xl bg-white/10 font-black"},geri===onKapat?"✕":"←"),h("div",{className:"flex-1"},h("p",{className:"text-xl font-black"},baslik),h("p",{className:"text-[11px] text-white/50"},"🤖 Kodlama · robotu hedefe götür")));
 if(!B){const top=Object.values(kay.y||{}).reduce((a,b)=>a+b,0);
  return h("div",{className:kap},h("div",{className:"max-w-lg mx-auto p-4"},ust("Kodlama Oyunu",onKapat),
   h("div",{className:"p-4 rounded-3xl bg-gradient-to-br from-sky-700/30 to-violet-800/20 border border-sky-400/30 mb-4 flex items-center gap-3"},h("span",{className:"text-5xl"},"🤖"),h("div",{className:"flex-1"},h("p",{className:"font-black"},"Robotu hedefe götür!"),h("p",{className:"text-[11px] text-white/60"},"Blokları sırayla diz, ▶ ile çalıştır. Algoritma böyle kurulur.")),h("span",{className:"text-sm font-black text-amber-300"},"⭐ "+top+"/"+SZ_KOD_BOLUM.length*3)),
   h("div",{className:"grid grid-cols-3 gap-2"},SZ_KOD_BOLUM.map((b,i)=>{const kilit=i>acik,y=(kay.y||{})[i]||0;return h("button",{key:i,"data-kod-bolum":i,disabled:kilit,onClick:()=>setBi(i),className:"p-3 rounded-2xl border text-center "+(kilit?"bg-white/5 border-white/5 opacity-40":y?"bg-emerald-600/20 border-emerald-400/40":"bg-sky-600/20 border-sky-400/40")},
    h("p",{className:"text-2xl font-black"},kilit?"🔒":i+1),h("p",{className:"text-[10px] font-bold leading-tight mt-1 h-6"},b.ad),h("p",{className:"text-xs mt-1"},[0,1,2].map(k=>k<y?"⭐":"☆").join("")),b.dongu?h("p",{className:"text-[9px] text-amber-300 font-black"},"🔁 döngü"):null)}))))}
 const hucre="min(13vw, 3.4rem)",bloklar=["ileri","sol","sag",...(B.dongu?["tekrar"]:[])];
 const chip=(x,i,j)=>{const[em,ad,renk]=SZ_KOD_BLOK[x.t];return h("button",{key:i+"-"+j,title:ad+" (silmek için dokun)",onClick:()=>sil(i,j),className:"h-9 min-w-9 px-2 rounded-xl text-base font-black "+renk},em)};
 return h("div",{className:kap},h("div",{className:"max-w-lg mx-auto p-4 pb-10"},ust((bi+1)+". "+B.ad,()=>setBi(null)),
  h("p",{className:"text-[12px] text-sky-200 mb-3 p-2.5 rounded-xl bg-sky-500/10 border border-sky-400/20"},"💡 "+B.ipucu),
  // Tahta
  h("div",{className:"mx-auto w-fit p-2 rounded-2xl bg-slate-900 border border-white/10",style:{display:"grid",gridTemplateColumns:"repeat("+H.C+", "+hucre+")",gap:"4px"}},
   [...Array(H.R*H.C)].map((_,k)=>{const r=Math.floor(k/H.C),c=k%H.C,ch=(B.m[r]||"")[c]||"#",burada=rob&&rob.r===r&&rob.c===c;
    return h("div",{key:k,style:{width:hucre,height:hucre},className:"rounded-lg flex items-center justify-center relative "+(ch==="#"?"bg-slate-700/60":"bg-white/10")},
     ch==="#"?h("span",{className:"text-lg opacity-70"},"🧱"):r===H.gr&&c===H.gc?h("span",{className:"text-2xl"},burada&&sonuc&&sonuc.ok?"🎉":"⭐"):null,
     burada?h("div",{className:"absolute inset-0 flex flex-col items-center justify-center "+(rob.carp?"bg-rose-500/40 rounded-lg":"")},h("span",{className:"text-2xl leading-none"},"🤖"),h("span",{className:"text-[10px] font-black text-amber-300 leading-none"},SZ_KOD_OK[rob.d])):null)})),
  // Program
  h("div",{className:"mt-4 p-3 rounded-2xl bg-slate-900/80 border border-white/10"},h("div",{className:"flex items-center justify-between mb-2"},h("p",{className:"text-[11px] font-black text-white/60"},"📜 PROGRAMIN · "+szKodSay(P)+" blok"),
    h("button",{onClick:()=>{if(calis)return;setP([]);setHedef(null);sifirla()},className:"text-[11px] font-bold text-rose-300"},"Temizle")),
   P.length?h("div",{"data-kod-program":"1",className:"flex flex-wrap gap-1.5 items-center"},P.map((x,i)=>x.t==="tekrar"?h("div",{key:i,onClick:()=>!calis&&setHedef(hedef===i?null:i),className:"flex flex-wrap items-center gap-1 p-1.5 rounded-xl border-2 cursor-pointer "+(hedef===i?"border-amber-300 bg-amber-500/20":"border-amber-500/40 bg-amber-500/10")},
     h("span",{className:"text-sm"},"🔁"),h("button",{"data-kod-sayi":i,onClick:ev=>{ev.stopPropagation();sayi(i)},className:"px-1.5 rounded-lg bg-amber-500 text-slate-900 text-xs font-black"},"×"+x.n),
     x.ic.length?x.ic.map((y,j)=>h("span",{key:j,onClick:ev=>ev.stopPropagation()},chip(y,i,j))):h("span",{className:"text-[10px] text-amber-200/70 px-1"},hedef===i?"blok ekle ↓":"boş"),
     h("button",{onClick:ev=>{ev.stopPropagation();sil(i)},className:"text-xs px-1 text-white/50"},"🗑")):chip(x,i,null))):
    h("p",{className:"text-[11px] text-white/40"},"Aşağıdan blok ekle. Bir bloğu silmek için üstüne dokun."),
   hedef!=null?h("p",{className:"text-[10px] text-amber-200 mt-2"},"🔁 Eklediğin bloklar tekrarla bloğunun İÇİNE giriyor. Dışarı eklemek için tekrarla bloğuna tekrar dokun."):null),
  // Blok paleti
  h("div",{className:"grid grid-cols-4 gap-2 mt-3"},bloklar.map(t=>{const[em,ad,renk]=SZ_KOD_BLOK[t];return h("button",{key:t,"data-kod-blok":t,onClick:()=>ekle(t),disabled:calis,className:"py-2.5 rounded-2xl font-black text-xs "+renk},h("span",{className:"block text-xl"},em),ad)})),
  h("div",{className:"grid grid-cols-3 gap-2 mt-3"},h("button",{onClick:sifirla,className:"py-3.5 rounded-2xl bg-white/10 font-black text-sm"},"⟲ Başa al"),
   h("button",{"data-kod":"calistir",onClick:calistir,disabled:calis||!P.length,className:"col-span-2 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 font-black text-sm disabled:opacity-40"},calis?"🤖 Çalışıyor…":"▶ Çalıştır")),
  sonuc?h("div",{"data-kod-sonuc":sonuc.ok?"ok":"hata",className:"mt-4 p-4 rounded-2xl text-center border "+(sonuc.ok?"bg-emerald-600/20 border-emerald-400/40":"bg-rose-600/15 border-rose-400/30")},
   sonuc.ok?h(e.Fragment,null,h("p",{className:"text-3xl"},[0,1,2].map(k=>k<sonuc.yil?"⭐":"☆").join("")),h("p",{className:"font-black text-lg"},"Harika, başardın!"),
     h("p",{className:"text-[11px] text-white/70"},sonuc.n+" blok kullandın"+(sonuc.yil<3?" · 3 yıldız için en fazla "+sonuc.en+" blok":" · Mükemmel kod!")+(sonuc.p?" · +"+sonuc.p+" puan":"")),
     h("div",{className:"grid grid-cols-2 gap-2 mt-3"},h("button",{onClick:sifirla,className:"py-2.5 rounded-xl bg-white/10 font-black text-xs"},"↺ Tekrar dene"),bi<SZ_KOD_BOLUM.length-1?h("button",{"data-kod":"sonraki",onClick:()=>setBi(bi+1),className:"py-2.5 rounded-xl bg-emerald-600 font-black text-xs"},"Sonraki bölüm ➜"):h("button",{onClick:()=>setBi(null),className:"py-2.5 rounded-xl bg-emerald-600 font-black text-xs"},"🏆 Hepsi bitti!"))):
    h("p",{className:"text-sm font-bold text-rose-200"},sonuc.mesaj)):null))}
