"use strict";
/* Sezan Akademi · magaza/seri-dondurma-hediye.js */
/* ================= Seri dondurma: mağaza, arkadaş hediyesi, buz kırma ================= */
const SZ_DOND_FIYAT=30,SZ_DOND_HEDIYE=10;
const szGunNo=d=>{const[y,m,g]=String(d).split("-").map(Number);return Math.round(Date.UTC(y,m-1,g)/864e5)};
const szLsO=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}},szLsY=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
const szDondMesaj=b=>{const s=String(b||"");if(s.startsWith("[sz-duello")&&typeof szDuelloMesaj==="function")return szDuelloMesaj(s);if(s.startsWith("[sz-dond-istek]"))return"❄️ Seri dondurma hakkım kalmadı! Bana bir seri dondurma gönderir misin?";if(s.startsWith("[sz-dond-hediye]"))return"🎁❄️ Sana bir seri dondurma gönderdim! Serin kurtulsun.";return b};
/* çıt sesi */
const szCit=(g=1)=>{try{const C=window.__szAC||(window.__szAC=new(window.AudioContext||window.webkitAudioContext)),n=C.sampleRate*.09,b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);const s=C.createBufferSource(),f=C.createBiquadFilter(),v=C.createGain();s.buffer=b;f.type="highpass";f.frequency.value=1800+g*900;v.gain.value=.5+g*.15;s.connect(f).connect(v).connect(C.destination);s.start()}catch{}};
const szAlev=()=>{try{const C=window.__szAC||(window.__szAC=new(window.AudioContext||window.webkitAudioContext)),n=C.sampleRate*1.2,b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)*.6;const s=C.createBufferSource(),f=C.createBiquadFilter(),v=C.createGain();s.buffer=b;f.type="lowpass";f.frequency.value=900;v.gain.value=.5;s.connect(f).connect(v).connect(C.destination);s.start()}catch{}};
const SZ_DOND_CSS=`@keyframes szBuzSal{0%,100%{transform:translateX(0) rotate(0)}20%{transform:translateX(-7px) rotate(-3deg)}40%{transform:translateX(7px) rotate(3deg)}60%{transform:translateX(-5px) rotate(-2deg)}80%{transform:translateX(4px) rotate(1deg)}}
@keyframes szParca{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(var(--r))}}
@keyframes szAlevCik{0%{transform:scale(.4);filter:grayscale(1) brightness(.7)}45%{transform:scale(1.5);filter:none}70%{transform:scale(1.1)}100%{transform:scale(1.25)}}
@keyframes szAlevTitre{0%,100%{transform:scale(1.25) rotate(-3deg)}50%{transform:scale(1.32) rotate(3deg)}}
@keyframes szKivilcim{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--x),-150px) scale(.3)}}
@keyframes szIsik{0%{opacity:0;transform:scale(.3)}50%{opacity:.95}100%{opacity:.55;transform:scale(1.6)}}
@keyframes szKar{0%{transform:translateY(-20px);opacity:0}20%{opacity:.9}100%{transform:translateY(320px);opacity:0}}
@keyframes szBuzParla{0%,100%{opacity:.25}50%{opacity:.6}}`;
function SzSeriRozet({ke,Ye,donuk,dondSay,onAc}){const h=e.createElement;
 if(donuk)return h("button",{onClick:onAc,"data-seri-donuk":"1",title:"Serin donmuş! Buzu kırmak için dokun",className:"keep px-2.5 py-2 rounded-xl border flex items-center gap-1 font-black text-xs bg-cyan-500/20 border-cyan-300/60 text-cyan-200",style:{boxShadow:"0 0 14px rgba(103,232,249,.45)"}},h("span",{style:{filter:"hue-rotate(170deg) saturate(.6) brightness(1.3)"}},"🔥"),ke,h("span",{className:"text-[10px]"},"🧊"));
 return h("div",{title:Ye?"Bugünkü serin tamam!":"Seriyi korumak için bugün bir ders testi bitir"+(dondSay?" • "+dondSay+" seri dondurman var":""),className:`keep px-2.5 py-2 rounded-xl border flex items-center gap-1 font-black text-xs ${Ye?"bg-orange-500/20 border-orange-400/50 text-orange-300":"bg-slate-800 border-white/10 text-white/40"}`},h("span",{className:Ye?"":"grayscale opacity-60"},"🔥"),ke,dondSay>0&&h("span",{className:"text-[10px] text-cyan-300 ml-0.5"},"❄️"+dondSay))}
function SzBuzKir({seri,gun,onBitti}){const h=e.createElement,[t,setT]=z(0),[sal,setSal]=z(0),parca=oe(Array.from({length:22},(_,i)=>{const a=i/22*Math.PI*2+Math.random()*.3,r=150+Math.random()*130;return{x:Math.cos(a)*r,y:Math.sin(a)*r-40,rr:Math.random()*720-360,w:10+Math.random()*26,hh:8+Math.random()*20,d:Math.random()*.12}})).current,kiv=oe(Array.from({length:18},()=>({x:Math.random()*160-80,d:Math.random()*.9,s:4+Math.random()*7}))).current;
 const kir=()=>{if(t>=3)return;const n=t+1;szCit(n);setT(n);setSal(x=>x+1);try{navigator.vibrate&&navigator.vibrate(n<3?30:[40,30,80])}catch{}if(n===3){setTimeout(szAlev,150);setTimeout(()=>onBitti&&onBitti(),3200)}};
 const catlak=["M100 20 L92 70 L110 105 L96 150","M100 105 L60 120 L30 112","M110 105 L150 95 L178 120","M96 150 L70 185","M96 150 L130 182","M92 70 L55 50","M110 105 L140 60 L160 40"].slice(0,t===0?0:t===1?3:7);
 return h("div",{className:"fixed inset-0 z-[160] flex flex-col items-center justify-center p-6 overflow-hidden","data-buz-kir":"1",style:{zIndex:400,background:t>=3?"radial-gradient(circle at 50% 45%,#7c2d12 0,#1c0a05 60%,#05060c 100%)":"radial-gradient(circle at 50% 45%,#0e4a63 0,#071827 60%,#03060c 100%)",transition:"background 1s"},onClick:kir},
  h("style",null,SZ_DOND_CSS),
  t<3&&Array.from({length:16},(_,i)=>h("span",{key:"k"+i,style:{position:"absolute",left:(i*6.3)%100+"%",top:0,fontSize:10+i%3*4,color:"#e0f7ff",animation:`szKar ${3+i%4}s linear ${i*.25}s infinite`}},"❄")),
  h("p",{className:"text-xs font-black uppercase tracking-[0.3em] mb-6",style:{color:t>=3?"#fdba74":"#a5f3fc"}},t>=3?"Serin yeniden alev aldı!":"Serin donmuş"),
  h("div",{style:{position:"relative",width:200,height:220}},
   t>=3&&h("div",{style:{position:"absolute",inset:-40,borderRadius:"50%",background:"radial-gradient(circle,rgba(251,146,60,.9),rgba(239,68,68,.4) 45%,transparent 70%)",animation:"szIsik 1.2s ease-out forwards"}}),
   h("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:110,animation:t>=3?"szAlevCik 1s ease-out forwards, szAlevTitre .5s ease-in-out 1s infinite":"none",filter:t>=3?"none":"grayscale(1) brightness(.75)",opacity:t>=3?1:.75}},"🔥"),
   t>=3&&kiv.map((k,i)=>h("span",{key:"v"+i,style:{position:"absolute",left:100+k.x/3,top:110,width:k.s,height:k.s,borderRadius:"50%",background:i%2?"#fbbf24":"#f97316","--x":k.x+"px",animation:`szKivilcim 1.4s ease-out ${.3+k.d}s infinite`}})),
   t<3&&h("div",{style:{position:"absolute",inset:0,borderRadius:28,background:"linear-gradient(135deg,rgba(207,250,254,.78),rgba(103,232,249,.45) 45%,rgba(14,116,144,.6))",border:"3px solid rgba(236,254,255,.9)",boxShadow:"inset 0 0 40px rgba(255,255,255,.6),0 0 40px rgba(103,232,249,.5)",animation:sal?`szBuzSal .35s ease ${""}`:"none"},key:"b"+sal},
    h("div",{style:{position:"absolute",left:16,top:14,width:60,height:22,borderRadius:20,background:"rgba(255,255,255,.75)",transform:"rotate(-18deg)",animation:"szBuzParla 2s infinite"}}),
    h("svg",{viewBox:"0 0 200 220",style:{position:"absolute",inset:0,width:"100%",height:"100%"}},catlak.map((d,i)=>h("path",{key:i,d,stroke:"#fff",strokeWidth:i<3?4:3,fill:"none",strokeLinecap:"round",style:{filter:"drop-shadow(0 0 3px #0e7490)"}})))),
   t>=3&&parca.map((p,i)=>h("span",{key:"p"+i,style:{position:"absolute",left:100-p.w/2,top:110-p.hh/2,width:p.w,height:p.hh,background:"linear-gradient(135deg,#ecfeff,#67e8f9)",border:"1px solid #fff",clipPath:"polygon(50% 0,100% 40%,80% 100%,10% 85%,0 30%)","--x":p.x+"px","--y":p.y+"px","--r":p.rr+"deg",animation:`szParca .9s cubic-bezier(.2,.7,.3,1) ${p.d}s forwards`}}))),
  h("p",{className:"mt-8 text-3xl font-black italic",style:{color:t>=3?"#fed7aa":"#e0f7ff"}},t>=3?"🔥 "+seri+" günlük seri devam!":["Buzu kırmak için dokun!","Çıt! Bir daha!","Çıt çıt! Son bir kez!"][t]),
  h("p",{className:"mt-2 text-xs",style:{color:t>=3?"#fdba74":"#a5f3fc"}},t>=3?"Seri dondurman serini korudu. Bugün de bir test bitirmeyi unutma!":gun+" gün seri dondurma kullandın. "+(3-t)+" dokunuş kaldı."));
}
function SzSeriKurtar({k,dond,onAl,onIste,istendi}){const h=e.createElement;if(!k)return null;const lazim=Math.max(0,k.eksik-(dond||0));
 return h("div",{className:"mb-6 p-5 rounded-[2rem] border border-cyan-300/50 bg-gradient-to-br from-cyan-500/20 to-slate-900","data-seri-kurtar":"1"},
  h("div",{className:"flex items-center gap-3 mb-2"},h("span",{className:"text-4xl"},"🧊"),h("div",null,h("p",{className:"font-black text-lg leading-tight"},"Serin tehlikede!"),h("p",{className:"text-xs text-cyan-200"},k.count+" günlük serin var ama "+k.eksik+" gün kaçırdın."))),
  h("p",{className:"text-sm text-white/80 mb-3"},"Serini kurtarmak için "+k.eksik+" seri dondurma gerekiyor. Sende "+(dond||0)+" tane var, "+lazim+" tane daha lazım. Mağazadan alabilir ya da arkadaşlarından isteyebilirsin."),
  h("p",{className:"text-[11px] text-amber-200 mb-3"},"⚠️ Dondurma tamamlanmadan test çözersen serin sıfırdan başlar."),
  h("div",{className:"flex gap-2"},h("button",{onClick:onAl,className:"flex-1 py-3 rounded-2xl bg-cyan-400 text-slate-900 font-black text-xs"},"❄️ Satın al ("+SZ_DOND_FIYAT+" ⭐)"),
   h("button",{onClick:onIste,disabled:istendi,className:"flex-1 py-3 rounded-2xl font-black text-xs "+(istendi?"bg-white/10 text-white/50":"bg-white/15 text-white")},istendi?"✅ Arkadaşlarına soruldu":"🙋 Arkadaşlarımdan iste")))}
function SzDondIstek({istek,puan,kr,onGonder,onKapat}){const h=e.createElement;if(!istek)return null;
 const b=(tur,et,yet)=>h("button",{onClick:()=>onGonder(tur),disabled:!yet,"data-dond-gonder":tur,className:"flex-1 py-3 rounded-2xl font-black text-xs "+(yet?tur==="kr"?"bg-violet-500 text-white":"bg-amber-400 text-slate-900":"bg-white/10 text-white/40")},et);
 return h("div",{className:"fixed inset-0 z-[150] bg-black/75 backdrop-blur-sm flex items-center justify-center p-6","data-dond-istek":"1"},h("div",{className:"relative w-full max-w-sm rounded-[2rem] border border-cyan-300/50 bg-slate-900 p-6 text-center"},
  h("button",{onClick:onKapat,"data-dond-kapat":"1",className:"absolute top-3 right-3 w-9 h-9 rounded-full bg-white/10 text-lg font-black"},"✕"),
  h("div",{className:"text-6xl mb-2"},"🧊"),h("p",{className:"font-black text-lg mb-1"},istek.ad+" serisini kaybetmek üzere!"),
  h("p",{className:"text-sm text-white/75 mb-4"},"Arkadaşın "+istek.ad+" seri dondurma hakkını bitirdi"+(istek.seri?" ("+istek.seri+" günlük seri)":"")+". Ona seri dondurma göndermek ister misin?"),
  h("div",{className:"flex gap-2"},b("puan","⭐ "+SZ_DOND_HEDIYE+" Yıldız ile gönder",(puan||0)>=SZ_DOND_HEDIYE),b("kr","💳 "+SZ_DOND_HEDIYE+" Kredi ile gönder",(kr||0)>=SZ_DOND_HEDIYE)),
  h("button",{onClick:onKapat,className:"mt-3 text-xs text-white/50 underline"},"Şimdi değil")))}
/* Supabase yardımcıları (messages tablosu) */
const szDondArkadaslar=async uid=>{try{const{data}=await A.from("friendships").select("*").eq("status","accepted");return(data||[]).filter(f=>f.a===uid||f.b===uid).map(f=>f.a===uid?f.b:f.a)}catch{return[]}};
const szDondIsteGonder=async(u,seri)=>{if(!A||!u)return 0;const ids=await szDondArkadaslar(u.id);for(const id of ids){try{await A.from("messages").insert({from_id:u.id,to_id:id,body:"[sz-dond-istek]|"+String(u.name||"").replace(/\|/g," ")+"|"+(seri||0)})}catch{}}return ids.length};
const szDondGelen=async(uid,tip)=>{if(!A||!uid)return[];try{const{data}=await A.from("messages").select("*").eq("to_id",uid).like("body","[sz-dond-"+tip+"]%").order("created_at",{ascending:!1}).limit(30);return data||[]}catch{return[]}};
const SZ_DOND_ITEM={id:"freeze",emoji:"❄️",label:"Seri Dondurma",desc:"Test çözmediğin bir günde serin bozulmaz, donar. Otomatik kullanılır.",price:SZ_DOND_FIYAT};
const szOnay=({em,ad,fiyat,birim})=>new Promise(res=>{try{const o=document.createElement("div");o.setAttribute("data-sz-onay","1");o.style.cssText="position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.75);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:24px";
const k=document.createElement("div");k.style.cssText="width:100%;max-width:340px;background:#0f172a;border:1px solid rgba(251,191,36,.45);border-radius:28px;padding:24px;text-align:center;color:#fff;box-shadow:0 20px 60px rgba(0,0,0,.6)";
const t=(tag,css,txt)=>{const x=document.createElement(tag);x.style.cssText=css;x.textContent=txt;k.appendChild(x);return x};
t("div","font-size:46px;margin-bottom:6px",em||"🛒");t("div","font-size:17px;font-weight:900;margin-bottom:6px","Satın almak istediğine emin misin?");
t("div","font-size:14px;color:rgba(255,255,255,.8);margin-bottom:4px",ad||"");t("div","font-size:15px;font-weight:900;color:#fbbf24;margin-bottom:18px",fiyat!=null?fiyat+" "+(birim||"Yıldız"):"");
const r=document.createElement("div");r.style.cssText="display:flex;gap:10px";k.appendChild(r);
const b=(txt,css,v)=>{const x=document.createElement("button");x.textContent=txt;x.style.cssText="flex:1;padding:12px;border-radius:16px;font-weight:900;font-size:13px;border:none;cursor:pointer;"+css;x.onclick=ev=>{ev.stopPropagation();o.remove();res(v)};r.appendChild(x);return x};
b("Vazgeç","background:rgba(255,255,255,.1);color:#fff",!1).setAttribute("data-onay","hayir");b("Evet, satın al","background:#f59e0b;color:#0f172a",!0).setAttribute("data-onay","evet");
o.onclick=ev=>{if(ev.target===o){o.remove();res(!1)}};o.appendChild(k);document.body.appendChild(o)}catch{res(window.confirm("Satın almak istediğine emin misin?"))}});
const szSahip=(u,id)=>{if(!u)return!1;if(u.isSpecial)return!0;const k=SZ_KM[id];if(k&&k[8]==="pro")return!!u.isPro;return(u.unlocked||[]).includes(id)};
/* Her gün değişen mağaza: tarih tohumlu karıştırma */
const szGunTohum=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const szGunluk=()=>{let s=szGunTohum();const r=()=>(s=(s*9301+49297)%233280)/233280,L=SZ_KK.filter(k=>!k[8]);const a=[...L];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}const leg=a.filter(k=>k[5]==="l").slice(0,1),ep=a.filter(k=>k[5]==="e").slice(0,3),na=a.filter(k=>k[5]==="n").slice(0,4);return[...leg,...ep,...na]};
/* Hediye kutusu: Nadir %52, Epik %27, Gizemli %13.5, Efsanevi %7, Efsanevi Ultra %0.5 */
const SZ_KUTU=[["n",52],["e",27],["g",13.5],["l",7],["u",.5]];
function szKutuCek(u){let x=Math.random()*100,nd="n";for(const[k,p]of SZ_KUTU){if(x<p){nd=k;break}x-=p}
const yok=f=>SZ_KK.filter(k=>f(k)&&!szSahip(u,k[0])),sec=a=>a[Math.floor(Math.random()*a.length)],kiy=a=>{const k=sec(a);return k?{kiyafet:k[0],em:"\u{1F381}",t:k[4]+" kazandın! Eşyalar sekmesinde giy."}:null};
const T={n:[()=>({pts:15}),()=>({pts:25}),()=>({kr:3}),()=>({inv:{time:1},em:"⏱️",t:"Ekstra Süre kazandın!"}),()=>({inv:{boost:1},em:"⚡",t:"2x Puan (10 dk) kazandın!"})],
e:[()=>({pts:50}),()=>({kr:8}),()=>({inv:{shield:1},em:"\u{1F6E1}️",t:"Can Kalkanı kazandın!"}),()=>({inv:{boost30:1},em:"\u{1F525}",t:"2x Puan (30 dk) kazandın!"}),()=>({inv:{time:2},em:"⏳",t:"2 Ekstra Süre kazandın!"})],
g:[()=>({kutu:2,em:"\u{1F381}",t:"2 yeni Hediye Kutusu çıktı!"}),()=>kiy(yok(k=>k[5]==="g"))||{kr:15},()=>kiy(yok(k=>!k[8]&&k[5]!=="l"))||{kr:15},()=>({kr:15}),()=>({pts:90})],
l:[()=>({pts:150}),()=>({kr:35}),()=>({inv:{shield:3},em:"\u{1F6E1}️",t:"3 Can Kalkanı kazandın!"}),()=>kiy(yok(k=>!k[8]&&k[5]==="l"))||{kr:35},()=>({inv:{boost60:1},em:"\u{1F451}",t:"2x Puan (1 saat) kazandın!"})],
u:[()=>({pts:200}),()=>({pts:350}),()=>({kr:100}),()=>kiy(yok(k=>k[5]==="u"))||{pts:350}]};
const r=sec(T[nd])();r.nd=nd;r.m=SZ_NAD[nd][2];r.pts&&(r.em=r.em||(nd==="u"?"\u{1F48E}":nd==="l"?"\u{1F31F}":"⭐"),r.t=r.t||"+"+r.pts+" yıldız!");r.kr&&(r.em=r.em||"\u{1F4B3}",r.t=r.t||"+"+r.kr+" Kredi!");return r}
