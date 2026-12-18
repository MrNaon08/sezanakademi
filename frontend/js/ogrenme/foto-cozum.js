// Fotoğrafla soru çözümü (Pro): fotoğraf küçültülür, soru-coz edge function'ına gider, adım adım çözüm gelir
function szResimKucult(dosya,maks=1600,kalite=.82){return new Promise((ok,red)=>{const r=new FileReader();r.onerror=()=>red(new Error("Dosya okunamadı"));
 r.onload=()=>{const img=new Image();img.onerror=()=>red(new Error("Bu bir resim değil"));img.onload=()=>{let w=img.naturalWidth,h=img.naturalHeight;const o=Math.min(1,maks/Math.max(w,h));w=Math.round(w*o);h=Math.round(h*o);
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);ok(c.toDataURL("image/jpeg",kalite))};img.src=r.result};r.readAsDataURL(dosya)})}
async function szFotoCozIstek(resim,not){if(!A||!A.functions)throw new Error("Bağlantı yok");
 const{data,error}=await A.functions.invoke("soru-coz",{body:{resim,tur:"image/jpeg",not}});
 if(error){let m="",st=error.context&&error.context.status;try{const j=error.context&&await error.context.json();m=j&&j.hata}catch{}if(!m&&st===404)m="Çözüm servisi henüz yüklenmemiş (Supabase → Edge Functions → soru-coz). Yöneticine söyle.";throw new Error(m||"Çözüm servisine ulaşılamadı. Biraz sonra tekrar dene.")}
 if(!data||!data.cozum)throw new Error(data&&data.hata||"Çözüm alınamadı.");return data}
function SzFotoCozum({u,onKapat}){const h=e.createElement,pro=!!(u&&(u.isPro||u.isSpecial));
 const[resim,setResim]=z(null),[not,setNot]=z(""),[bek,setBek]=z(!1),[sonuc,setSonuc]=z(null),[hata,setHata]=z(""),[konus,setKonus]=z(!1),inp=oe(null);
 te(()=>()=>{try{speechSynthesis.cancel()}catch{}},[]);
 const sec=async ev=>{const f=ev.target.files&&ev.target.files[0];ev.target.value="";if(!f)return;setHata("");setSonuc(null);try{setResim(await szResimKucult(f))}catch(x){setHata(x.message)}};
 const coz=async()=>{if(!resim||bek)return;setBek(!0);setHata("");try{const d=await szFotoCozIstek(resim,not.trim());setSonuc(d);szOySes("reveal");try{szOlay(u&&u.id,"fotoCoz")}catch{}}catch(x){setHata(x.message)}setBek(!1)};
 const dinle=()=>{try{if(konus){speechSynthesis.cancel();setKonus(!1);return}const s=new SpeechSynthesisUtterance(sonuc.cozum.replace(/[×]/g," çarpı ").replace(/÷/g," bölü "));s.lang="tr-TR";s.rate=.95;s.onend=()=>setKonus(!1);speechSynthesis.cancel();speechSynthesis.speak(s);setKonus(!0)}catch{}};
 const ust=h("div",{className:"flex items-center gap-3 p-4 border-b border-white/10 sticky top-0 bg-[#070b19]/95 backdrop-blur z-10"},h("button",{onClick:onKapat,"data-fc":"kapat",className:"w-10 h-10 rounded-xl bg-white/10 font-black"},"←"),h("h2",{className:"font-black text-lg"},"📸 Fotoğrafla Soru Çöz"));
 const sar=c=>h("div",{className:"fixed inset-0 z-[130] bg-[#070b19] text-white overflow-y-auto sz-foto-coz"},ust,h("div",{className:"p-4 max-w-md mx-auto space-y-3"},c));
 if(!pro)return sar(h("div",{className:"p-6 rounded-[2rem] text-center bg-gradient-to-br from-amber-500/20 to-violet-800/30 border border-amber-400/40"},h("div",{className:"text-6xl"},"🔒"),
  h("p",{className:"font-black text-lg mt-2"},"Pro üyelere özel"),h("p",{className:"text-sm text-white/70 mt-1"},"Takıldığın sorunun fotoğrafını çek, adım adım çözümünü anında gör! Pro'ya geçince açılır.")));
 return sar(h(e.Fragment,null,
  h("input",{ref:inp,type:"file",accept:"image/*",capture:"environment",onChange:sec,className:"hidden","data-fc":"dosya"}),
  !resim?h("button",{onClick:()=>inp.current&&inp.current.click(),"data-fc":"sec",className:"w-full p-8 rounded-[2rem] border-2 border-dashed border-sky-400/50 bg-sky-500/10 text-center"},
    h("div",{className:"text-6xl"},"📷"),h("p",{className:"font-black text-lg mt-2"},"Sorunun fotoğrafını çek"),h("p",{className:"text-xs text-white/60 mt-1"},"Soruyu düz ve aydınlık bir yerde, tek soru görünecek şekilde çek.")):
   h("div",{className:"space-y-2"},h("img",{src:resim,alt:"Soru fotoğrafı",className:"w-full max-h-72 object-contain rounded-2xl bg-white"}),
    h("div",{className:"grid grid-cols-2 gap-2"},h("button",{onClick:()=>inp.current&&inp.current.click(),className:"py-2.5 rounded-xl bg-white/10 text-xs font-black"},"🔄 Başka fotoğraf"),h("button",{onClick:()=>{setResim(null);setSonuc(null)},className:"py-2.5 rounded-xl bg-white/10 text-xs font-black"},"🗑️ Temizle"))),
  resim&&!sonuc&&h("input",{value:not,onChange:x=>setNot(x.target.value),maxLength:200,placeholder:"İstersen not ekle (ör. 3. soruyu çöz)",className:"w-full p-3 rounded-xl bg-white/5 border border-white/15 text-sm"}),
  resim&&!sonuc&&h("button",{onClick:coz,disabled:bek,"data-fc":"coz",className:"w-full py-4 rounded-2xl font-black text-lg bg-gradient-to-r from-sky-500 to-indigo-600 disabled:opacity-60"},bek?"🤔 Çözülüyor…":"✨ Çöz"),
  bek&&h("p",{className:"text-xs text-white/50 text-center"},"Bu 10-30 saniye sürebilir."),
  hata&&h("p",{"data-fc-hata":"1",className:"p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-sm text-rose-200"},"⚠️ "+hata),
  sonuc&&h("div",{className:"p-5 rounded-[1.75rem] bg-white/5 border border-white/10 space-y-3"},h("div",{className:"flex items-center gap-2"},h("p",{className:"font-black flex-1"},"🧑‍🏫 Çözüm"),h("button",{onClick:dinle,className:"px-3 py-1.5 rounded-xl bg-white/10 text-xs font-black"},konus?"⏹️ Durdur":"🔊 Dinle")),
   h("div",{"data-fc-cozum":"1",className:"text-sm leading-relaxed whitespace-pre-wrap"},sonuc.cozum),
   h("p",{className:"text-[10px] text-white/40"},"Yapay zekâ ile hazırlandı; nadiren hata yapabilir. Kendin de kontrol et."+(sonuc.kalan!=null?" · Bugün kalan hak: "+sonuc.kalan:""))),
  sonuc&&h("button",{onClick:()=>{setResim(null);setSonuc(null);setNot("")},className:"w-full py-3 rounded-2xl font-black bg-gradient-to-r from-sky-500 to-indigo-600"},"📷 Yeni soru")))}
// Pro Özel sekmesinin en üstündeki kart
function SzProFotoKart({u}){const h=e.createElement,[ac,setAc]=z(!1);
 return h(e.Fragment,null,ac&&h(SzFotoCozum,{u,onKapat:()=>setAc(!1)}),
  h("button",{"data-pro":"foto",onClick:()=>setAc(!0),className:"w-full mb-4 p-5 rounded-[2rem] border border-sky-400/40 bg-gradient-to-r from-sky-600/40 to-indigo-700/40 text-left flex items-center gap-4 hover:scale-[1.01] active:scale-95 transition-all shadow-xl"},
   h("div",{className:"text-5xl"},"📸"),
   h("div",{className:"flex-1"},h("p",{className:"font-black text-lg text-white"},"Fotoğrafla Soru Çöz"),h("p",{className:"text-xs text-white/70"},"Takıldığın sorunun fotoğrafını çek, adım adım çözümünü gör")),
   h("span",{className:"text-2xl text-white/70"},"›")))}
