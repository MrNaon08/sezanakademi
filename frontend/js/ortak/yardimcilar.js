"use strict";
/* Sezan Akademi · ortak/yardimcilar.js */
/* Sekme listesi (kısıtlama için) */
const SZ_SEKME=[["dashboard","Ana Sayfa"],["sinif","Sınıfım"],["sinavlar","Sınavlar"],["petler","Petler"],["leaderboard","Sıralama"],["profile","Profil"],["esyalar","Eşyalar"],["friends","Arkadaşlar"],["talep","Talep (Ticket)"],["okuma","Okuma"],["games","Oyunlar"],["altinyol","Altın Yol"],["store","Rozet Mağazası"],["purchase","Satın Al (Pro)"],["hesap","Hesap Makinesi"],["islam","İslam"],["info","Hakkında"],["settings","Ayarlar"],["pro","Pro Özel"]];
/* ---------- Ayarlar: şifre değiştirme (30 günde en fazla 2 kez, eski şifre sorulur) ---------- */
const SZ_SF_GUN=30,SZ_SF_HAK=2;
function SzSifre({uid}){const h=e.createElement,[u,setU]=z(null),[f,setF]=z({e:"",y:"",y2:""}),[bek,setBek]=z(!1),[msg,setMsg]=z(null),[ac,setAc]=z(!1);
const lk="sezan_sifre_"+uid,gecmis=x=>{let a=[];try{a=JSON.parse(localStorage.getItem(lk)||"[]")}catch{}const m=x&&x.user_metadata&&x.user_metadata.sz_sifre||[];const sinir=Date.now()-SZ_SF_GUN*864e5;return[...new Set([...a,...m])].filter(t=>Date.parse(t)>sinir).sort()};
te(()=>{let c=!1;A&&A.auth.getUser().then(({data})=>{c||setU(data&&data.user||null)}).catch(()=>{});return()=>{c=!0}},[uid]);
const son=gecmis(u),kalan=Math.max(0,SZ_SF_HAK-son.length),acilis=son.length>=SZ_SF_HAK?new Date(Date.parse(son[son.length-SZ_SF_HAK])+SZ_SF_GUN*864e5):null;
const prov=u&&u.app_metadata&&u.app_metadata.providers||[],sifresiz=u&&prov.length>0&&!prov.includes("email");
const kisaMi=em=>/^(weriqx|selim|admin)@example\.com$/i.test(em||"");
const gonder=async ev=>{ev.preventDefault();setMsg(null);if(!A||!u||!u.email)return setMsg({k:1,t:"Bağlantı kurulamadı, sayfayı yenileyip tekrar dene."});
 if(kalan<=0)return setMsg({k:1,t:"30 gün içinde en fazla 2 kez şifre değiştirebilirsin."});
 const kisa=kisaMi(u.email),min=kisa?4:6;if(f.y.length<min)return setMsg({k:1,t:"Yeni şifre en az "+min+" karakter olmalı."});
 if(f.y!==f.y2)return setMsg({k:1,t:"Yeni şifreler aynı değil."});if(f.y===f.e)return setMsg({k:1,t:"Yeni şifre eski şifreyle aynı olamaz."});
 setBek(!0);try{const S=window.supabase.createClient(eo,ao,{auth:{storageKey:"sb-sezan-sifre-kontrol",persistSession:!1,autoRefreshToken:!1,detectSessionInUrl:!1}});
  const dene=[f.e];kisa&&f.e.length<6&&dene.unshift(f.e+"#sz");let ok=!1;for(const p of dene){try{const{data,error}=await S.auth.signInWithPassword({email:u.email,password:p});if(!error&&data&&data.user&&data.user.id===u.id){ok=!0;try{await S.auth.signOut()}catch{}break}}catch{}}
  if(!ok){setBek(!1);return setMsg({k:1,t:"Eski şifre hatalı."})}
  const yeni=kisa&&f.y.length<6?f.y+"#sz":f.y,liste=[...son,new Date().toISOString()];
  const{data:d2,error}=await A.auth.updateUser({password:yeni,data:{sz_sifre:liste}});if(error)throw error;
  try{localStorage.setItem(lk,JSON.stringify(liste))}catch{}d2&&d2.user&&setU(d2.user);setF({e:"",y:"",y2:""});setAc(!1);
  setMsg({k:0,t:"✅ Şifren değiştirildi. Bir dahaki girişte yeni şifreni kullan."+(liste.length>=SZ_SF_HAK?" Bu 30 gün içinde başka değişiklik hakkın kalmadı.":" 30 gün içinde 1 hakkın daha var.")})}
 catch(x){setMsg({k:1,t:"Şifre değiştirilemedi: "+(x&&x.message||"bilinmeyen hata")})}setBek(!1)};
const inp="w-full p-3 rounded-xl bg-slate-800 border border-white/10 outline-none text-sm focus:border-blue-500";
return h("div",{className:"bg-slate-900/70 border border-white/10 rounded-3xl p-5 space-y-3"},
 h("div",{className:"flex items-center justify-between gap-2"},h("p",{className:"text-[11px] font-black uppercase text-white/50"},"🔑 Şifre Değiştir"),u&&!sifresiz&&h("span",{className:"text-[10px] font-black px-2 py-1 rounded-lg "+(kalan?"bg-emerald-500/20 text-emerald-300":"bg-red-500/20 text-red-300")},kalan+"/"+SZ_SF_HAK+" hak")),
 !u?h("p",{className:"text-[11px] text-white/40"},"Yükleniyor..."):sifresiz?h("p",{className:"text-[11px] text-white/50"},"Bu hesap Google ile giriş yapıyor, şifresi yok."):
 kalan<=0?h("p",{className:"text-[11px] text-amber-300"},"30 gün içinde en fazla 2 kez şifre değiştirilebilir. Tekrar değiştirebileceğin tarih: ",h("b",null,acilis?acilis.toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"}):"-")):
 !ac?h("button",{onClick:()=>{setAc(!0),setMsg(null)},className:"w-full py-3 rounded-xl bg-blue-600 font-black text-xs uppercase"},"Şifremi Değiştir"):
 h("form",{onSubmit:gonder,className:"space-y-2"},
  h("input",{type:"password",required:!0,placeholder:"Eski şifre",autoComplete:"current-password",value:f.e,onChange:x=>setF({...f,e:x.target.value}),className:inp}),
  h("input",{type:"password",required:!0,placeholder:"Yeni şifre",autoComplete:"new-password",value:f.y,onChange:x=>setF({...f,y:x.target.value}),className:inp}),
  h("input",{type:"password",required:!0,placeholder:"Yeni şifre (tekrar)",autoComplete:"new-password",value:f.y2,onChange:x=>setF({...f,y2:x.target.value}),className:inp}),
  h("div",{className:"flex gap-2"},h("button",{type:"button",onClick:()=>{setAc(!1),setF({e:"",y:"",y2:""})},className:"flex-1 py-3 rounded-xl bg-white/10 font-black text-xs uppercase"},"Vazgeç"),h("button",{disabled:bek,className:"flex-1 py-3 rounded-xl bg-blue-600 font-black text-xs uppercase disabled:opacity-50"},bek?"Kontrol ediliyor...":"Kaydet")),
  h("p",{className:"text-[10px] text-white/40"},"Güvenlik için eski şifren sorulur. 30 gün içinde en fazla 2 kez değiştirebilirsin.")),
 msg&&h("p",{className:"text-[11px] font-bold "+(msg.k?"text-red-300":"text-emerald-300")},msg.t))}
/* ---------- Ortak yardımcılar ---------- */
const szAdNorm=t=>String(t||"").trim().toLocaleLowerCase("tr-TR").replace(/\s+/g," ");
const szGunIso=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const szDun=()=>{const d=new Date();d.setDate(d.getDate()-1);return szGunIso(d)};
const szSaat=t=>{try{const d=new Date(t),b=new Date();return d.toDateString()===b.toDateString()?d.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"}):d.toLocaleDateString("tr-TR",{day:"numeric",month:"short"})+" "+d.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"})}catch{return""}};
const szTabloYok=er=>!!er&&(/42P01|PGRST205|42703|PGRST204/.test(er.code||"")||/does not exist|Could not find/i.test(er.message||""));
const SzKurulumYok=({ne})=>e.createElement("div",{className:"bg-slate-900/70 border border-white/10 rounded-3xl p-6 text-center space-y-2"},e.createElement("p",{className:"text-4xl"},"🛠️"),e.createElement("p",{className:"font-black"},ne+" henüz kurulmadı"),e.createElement("p",{className:"text-[11px] text-white/50"},"Yöneticinin Supabase'de kurulum SQL'ini çalıştırması gerekiyor."));
