"use strict";
/* Sezan Akademi · cekirdek/temel.js */
const e=window.__SZ.React,{useState:z,useEffect:te,useLayoutEffect:Ys,useRef:oe,useMemo:Kn}=e;
const{createRoot:Os}=window.__SZ.ReactDOMClient;
const{Calculator:jt,ArrowLeft:ui,Play:Ps,LogOut:js,Trophy:Bn,Star:ki,BookOpen:Ft,GraduationCap:It,ShoppingBag:_t,X:tr,Send:Fs,Beaker:qt,Globe:Lt,Sparkles:Vt,HelpCircle:Is,ChevronRight:Zt,CheckCircle2:_s,XCircle:qs,ShieldAlert:lr,Users:ci,Plus:Ls,Gamepad2:Ut,Timer:Vs,Award:Zs,Info:Wt,Medal:Jt,Zap:Br,LayoutList:Us,Megaphone:Mn,Trash2:Mr,Volume2:Xt,VolumeX:Ws,Home:Js,Settings:Tn,Music:Xs}=window.__SZ.Lucide;
const Qs=`<!DOCTYPE html>
<html lang="tr">
<head>
<base target="_top">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Sezan Akademi \xB7 Bak\u0131mday\u0131z</title>
<style>
:root{
  color-scheme:light;
  --bg:#f4f1ff; --card:rgba(255,255,255,.72); --line:rgba(90,70,200,.16);
  --text:#1b1740; --muted:#625d8a; --a:#6d4aff; --b:#00b8d9; --c:#ff6bb5;
  --glow1:rgba(109,74,255,.35); --glow2:rgba(0,184,217,.30); --glow3:rgba(255,107,181,.28);
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --bg:#0a0820; --card:rgba(24,20,56,.62); --line:rgba(160,140,255,.18);
    --text:#f1eeff; --muted:#a39ed0; --a:#8f73ff; --b:#35d4f0; --c:#ff7fc2;
    --glow1:rgba(120,90,255,.45); --glow2:rgba(0,200,230,.32); --glow3:rgba(255,100,180,.30);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --bg:#0a0820; --card:rgba(24,20,56,.62); --line:rgba(160,140,255,.18);
  --text:#f1eeff; --muted:#a39ed0; --a:#8f73ff; --b:#35d4f0; --c:#ff7fc2;
  --glow1:rgba(120,90,255,.45); --glow2:rgba(0,200,230,.32); --glow3:rgba(255,100,180,.30);
}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box;margin:0}
body{
  background:var(--bg);color:var(--text);min-height:100vh;
  font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  display:grid;place-items:center;padding:24px 16px;overflow-x:hidden;position:relative;
}
.orb{position:fixed;border-radius:50%;filter:blur(70px);pointer-events:none;z-index:0;animation:float 14s ease-in-out infinite}
.o1{width:46vmax;height:46vmax;background:var(--glow1);top:-15vmax;left:-12vmax}
.o2{width:40vmax;height:40vmax;background:var(--glow2);bottom:-14vmax;right:-10vmax;animation-delay:-5s}
.o3{width:30vmax;height:30vmax;background:var(--glow3);top:40%;left:55%;animation-delay:-9s}
@keyframes float{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(4vmax,3vmax) scale(1.12)}}
.grid{position:fixed;inset:0;z-index:0;opacity:.5;pointer-events:none;
  background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);
  background-size:48px 48px;
  -webkit-mask-image:radial-gradient(ellipse at center,#000 10%,transparent 70%);mask-image:radial-gradient(ellipse at center,#000 10%,transparent 70%)}
main{
  position:relative;z-index:1;width:100%;max-width:560px;text-align:center;
  background:var(--card);border:1px solid var(--line);border-radius:32px;
  padding:46px 28px 40px;
  -webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);
  box-shadow:0 30px 80px -30px var(--glow1);
  animation:rise .9s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes rise{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:800;letter-spacing:.02em;font-size:15px;color:var(--muted)}
.brand i{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;color:#fff;font-style:normal;font-size:16px;
  background:linear-gradient(135deg,var(--a),var(--b))}
.gear{width:112px;height:112px;margin:28px auto 6px;position:relative}
.gear svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.g1{animation:spin 14s linear infinite}
.g2{animation:spin 9s linear infinite reverse}
@keyframes spin{to{transform:rotate(360deg)}}
h1{font-size:clamp(38px,10vw,58px);line-height:1.05;font-weight:800;letter-spacing:-.035em;margin:16px 0 14px}
h1 span{background:linear-gradient(100deg,var(--a),var(--b) 55%,var(--c));-webkit-background-clip:text;background-clip:text;color:transparent}
p.lead{color:var(--muted);font-size:16px;line-height:1.6;max-width:380px;margin:0 auto 30px}
.btn{
  display:inline-flex;align-items:center;gap:10px;padding:15px 28px;border-radius:99px;
  font-size:16px;font-weight:700;color:#fff;text-decoration:none;
  background:linear-gradient(100deg,var(--a),var(--b));
  box-shadow:0 14px 34px -12px var(--glow1);
  transition:transform .25s,box-shadow .25s;
}
.btn:hover{transform:translateY(-3px);box-shadow:0 20px 40px -12px var(--glow1)}
.btn:active{transform:translateY(0)}
.btn svg{width:20px;height:20px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div class="grid"></div>

<main>
  <div class="brand"><i>S</i> Sezan Akademi</div>

  <div class="gear" aria-hidden="true">
    <svg viewBox="0 0 120 120">
      <defs>
        <linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f73ff"/><stop offset="1" stop-color="#35d4f0"/></linearGradient>
        <linearGradient id="gB" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ff7fc2"/><stop offset="1" stop-color="#8f73ff"/></linearGradient>
      </defs>
      <g class="g1" style="transform-origin:46px 56px">
        <path fill="none" stroke="url(#gA)" stroke-width="9" stroke-linecap="round" stroke-dasharray="7 9.6" d="M46 18a38 38 0 1 0 .01 0z"/>
        <circle cx="46" cy="56" r="26" fill="none" stroke="url(#gA)" stroke-width="7"/>
        <circle cx="46" cy="56" r="9" fill="url(#gA)"/>
      </g>
      <g class="g2" style="transform-origin:92px 88px">
        <path fill="none" stroke="url(#gB)" stroke-width="7" stroke-linecap="round" stroke-dasharray="5 7.4" d="M92 68a20 20 0 1 0 .01 0z"/>
        <circle cx="92" cy="88" r="12" fill="none" stroke="url(#gB)" stroke-width="5"/>
        <circle cx="92" cy="88" r="4.5" fill="url(#gB)"/>
      </g>
    </svg>
  </div>

  <h1><span>Bak\u0131mday\u0131z</span></h1>
  <p class="lead">Daha iyi bir deneyim i\xE7in \xE7al\u0131\u015F\u0131yoruz. \xC7ok yak\u0131nda d\xF6nece\u011Fiz.</p>

  <a class="btn" href="mailto:sezaniletisim@gmail.com">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg>
    Bize ula\u015F\u0131n
  </a>
</main>
</body>
</html>
`,ed="",ad="Ad Soyad",Rs=500,Qt=l=>l.trim().toLowerCase().replace(/\u0307/g,"").replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ş/g,"s").replace(/ü/g,"u").replace(/[^a-z0-9]/g,""),Rt=(l,k)=>Qt(l)+"."+Qt(k)+"@personel.sezan.local",Hn=l=>{const k=(l||"").match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);return k?"https://www.youtube.com/embed/"+k[1]:null},el={video:"Pro video ekleyebilir",pro:"Pro \xF6demelerini onaylayabilir",hide_lb:"S\u0131ralamada g\xF6r\xFCnmesin",adm_maint:"Y\xF6netim: bak\u0131m modu ve sekme bak\u0131m\u0131",adm_users:"Y\xF6netim: kullan\u0131c\u0131 listesi",adm_ann:"Y\xF6netim: duyurular",ticket:"Talepleri (ticket) cevaplayabilir",tasarim:"Oyun tasarımcısı (Tasarım sekmesi)"},eo="https://iwwfaihghcbskylfwomf.supabase.co",ao="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3d2ZhaWhnaGNic2t5bGZ3b21mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA5Njc1MzEsImV4cCI6MjEwNjU0MzUzMX0._QE3h08moC__wePjsq9czGCikRkaQyCQbBIbWjJeSlE",io="service_cwlzwd5",ro="template_96j0h3g",no="YgHCxHht0KJsTftau",al=.2,il=1/0;
