"use strict";
/* Sezan Akademi · oyunlar/soru-labirenti.js */
/* ---------- Soru Labirenti ---------- */
const SZM_D=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];
function szmNb(m,c){const x=c%m.W,y=(c/m.W)|0,r=[];for(const d of SZM_D){const nx=x+d[0],ny=y+d[1];if(nx>=0&&ny>=0&&nx<m.W&&ny<m.H&&(m.open[c]&d[2]))r.push(ny*m.W+nx)}return r}
function szmGen(N){const W=N,H=N,open=new Uint8Array(W*H),seen=new Uint8Array(W*H),st=[Math.floor(Math.random()*W*H)];seen[st[0]]=1;
 while(st.length){const ix=Math.random()<.8?st.length-1:Math.floor(Math.random()*st.length),c=st[ix],x=c%W,y=(c/W)|0,nb=[];
  for(const d of SZM_D){const nx=x+d[0],ny=y+d[1];if(nx>=0&&ny>=0&&nx<W&&ny<H&&!seen[ny*W+nx])nb.push([ny*W+nx,d])}
  if(!nb.length){st.splice(ix,1);continue}const[n,d]=nb[Math.floor(Math.random()*nb.length)];open[c]|=d[2];open[n]|=d[3];seen[n]=1;st.push(n)}
 return{W,H,open}}
function szmBfs(m,s){const dist=new Int32Array(m.W*m.H).fill(-1),prev=new Int32Array(m.W*m.H).fill(-1),q=[s];dist[s]=0;
 for(let i=0;i<q.length;i++){const c=q[i];for(const n of szmNb(m,c))if(dist[n]<0){dist[n]=dist[c]+1;prev[n]=c;q.push(n)}}return{dist,prev}}
function szmLevel(N,Q){let best=null,yedek=null;
 for(let t=0;t<150&&!best;t++){const m=szmGen(N),s=Math.floor(N/2)*N+Math.floor(N/2),{dist,prev}=szmBfs(m,s);let ex=-1,bd=-1;
  for(let c=0;c<N*N;c++){const x=c%N,y=(c/N)|0;if((x===0||y===0||x===N-1||y===N-1)&&dist[c]>bd){bd=dist[c];ex=c}}
  const path=[];for(let c=ex;c>=0;c=prev[c])path.unshift(c);
  const J=[];for(let k=0;k<path.length-1;k++){const nb=szmNb(m,path[k]).filter(v=>v!==path[k-1]&&v!==path[k+1]);if(nb.length)J.push(k)}
  if(J[0]!==0||J.length<2)continue;const J1=J.slice(1),need=Math.min(Q,J.length);
  const cps=[0];for(let i=0;i<need-1;i++){const v=J1[Math.floor((i+.5)*J1.length/(need-1))];if(v>cps[cps.length-1])cps.push(v)}
  const ex_x=ex%N,ex_y=(ex/N)|0,dir=ex_y===0?0:ex_x===N-1?1:ex_y===N-1?2:3;m.open[ex]|=SZM_D[dir][2];
  const lv={...m,s,ex,dir,path,cps};if(cps.length>=Q)best=lv;else if(!yedek||cps.length>yedek.cps.length)yedek=lv}
 return best||yedek}
function szmYanlis(m,c,avoid){const ops=szmNb(m,c).filter(v=>!avoid.includes(v));if(!ops.length)return[];
 const b=ops[Math.floor(Math.random()*ops.length)],par={[b]:c},dep={[b]:1},st=[b],leaves=[];
 while(st.length){const u=st.pop(),ch=szmNb(m,u).filter(v=>v!==par[u]);if(!ch.length)leaves.push(u);for(const v of ch){par[v]=u;dep[v]=dep[u]+1;st.push(v)}}
 let lf=leaves.filter(v=>dep[v]<=14).sort((a,b2)=>dep[b2]-dep[a])[0];if(lf===undefined)lf=leaves.sort((a,b2)=>dep[a]-dep[b2])[0];
 const r=[];for(let u=lf;u!==c;u=par[u])r.unshift(u);return r.slice(0,16)}
const SZM_Z={kolay:{ad:"Kolay",e:"\u{1F331}",dN:-4,dQ:-2,dS:10,can:4,odul:15,renk:"#6ee7b7",glow:"#10b981",cls:"from-emerald-600 to-teal-600"},
 orta:{ad:"Orta",e:"\u{1F525}",dN:0,dQ:0,dS:0,can:3,odul:25,renk:"#67e8f9",glow:"#22d3ee",cls:"from-cyan-600 to-blue-600"},
 zor:{ad:"Zor",e:"\u{1F480}",dN:4,dQ:2,dS:-6,can:2,odul:40,renk:"#f0abfc",glow:"#d946ef",cls:"from-fuchsia-600 to-rose-600"}};
function SzLabirent({grade:g,getQuestion:gq,onWin,onRestart:yeniden,onExit:cik,onHome:ev}){
 const h=e.createElement,bN=g<=3?15:g<=5?19:21,bQ=g<=3?6:g<=5?8:10,bS=g<=4?25:20;
 const[zr,setZr]=z(()=>{try{const v=localStorage.getItem("sezan_maze_z");return SZM_Z[v]?v:"orta"}catch{return"orta"}});
 const C=SZM_Z[zr],N=Math.max(11,bN+C.dN),Q=Math.max(4,bQ+C.dQ),MAXY=C.can,SURE=Math.max(12,bS+C.dS);
 const[faz,setFaz]=z("intro"),[cp,setCp]=z(0),[yan,setYan]=z(0),[soru,setSoru]=z(null),[sec,setSec]=z(null),[kalan,setKalan]=z(SURE),[mesaj,setMesaj]=z(""),[dogruS,setDogruS]=z(0),[seri,setSeri]=z(0),[enSeri,setEnSeri]=z(0),[olcu,setOlcu]=z(340),[j50,setJ50]=z(!0),[jSn,setJSn]=z(!0),[gizli,setGizli]=z([]),[sonuc,setSonuc]=z(null);
 const lv=oe(null),cv=oe(null),kap=oe(null),an=oe({px:0,py:0,q:[],cb:null,iz:[],fog:6,fogT:6,alpha:1,gecilen:0,sars:0,par:[],kut:[]}),odul=oe(!1),zam=oe([]),t0=oe(0);
 if(!lv.current||lv.current.zr!==zr){lv.current={...szmLevel(N,Q),zr};const A=an.current,p0=lv.current;A.px=p0.s%p0.W;A.py=(p0.s/p0.W)|0}
 const L=lv.current,toplamCp=L.cps.length,xy=c=>({x:c%L.W,y:(c/L.W)|0});
 const recK="sezan_maze_rec_"+g+"_"+zr,[rek,setRek]=z(null);
 te(()=>{try{setRek(JSON.parse(localStorage.getItem(recK)||"null"))}catch{setRek(null)}},[recK]);
 const sonra=(f,ms)=>zam.current.push(setTimeout(f,ms));
 te(()=>()=>zam.current.forEach(clearTimeout),[]);
 te(()=>{const f=()=>{const w=kap.current?kap.current.clientWidth:340;setOlcu(Math.min(480,Math.max(260,w)))};f();window.addEventListener("resize",f);return()=>window.removeEventListener("resize",f)},[]);
 // cizim dongusu
 te(()=>{let raf,son=performance.now();const ciz=t=>{const dt=Math.min(.05,(t-son)/1e3);son=t;const A=an.current,cnv=cv.current,L=lv.current,Z=SZM_Z[L.zr],xy=c=>({x:c%L.W,y:(c/L.W)|0});
  if(A.q.length){const hd=A.q[0],dx=hd.x-A.px,dy=hd.y-A.py,d=Math.hypot(dx,dy),v=9*dt;
   if(d<=v){if(hd.c!=null&&A.son!=null)A.iz.push([A.son,hd.c,hd.k]);A.px=hd.x;A.py=hd.y;if(hd.c!=null)A.son=hd.c;A.q.shift();if(!A.q.length&&A.cb){const cb=A.cb;A.cb=null;cb()}}
   else{A.px+=dx/d*v;A.py+=dy/d*v;if(Math.random()<.6)A.par.push({x:A.px,y:A.py,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,l:1,k:hd.k})}}
  A.fog+=(A.fogT-A.fog)*Math.min(1,dt*3);A.sars=Math.max(0,A.sars-dt*2.5);
  if(cnv){const ctx=cnv.getContext("2d"),dpr=window.devicePixelRatio||1,S=olcu,cs=S/(L.W+2);
   if(cnv.width!==Math.round(S*dpr)){cnv.width=Math.round(S*dpr);cnv.height=Math.round(S*dpr)}
   const sx=A.sars?(Math.random()-.5)*cs*A.sars:0,sy=A.sars?(Math.random()-.5)*cs*A.sars:0;
   ctx.setTransform(dpr,0,0,dpr,0,0);const bg=ctx.createLinearGradient(0,0,S,S);bg.addColorStop(0,"#0b1026");bg.addColorStop(1,"#020617");ctx.fillStyle=bg;ctx.fillRect(0,0,S,S);
   ctx.translate(sx,sy);
   const P=(x,y)=>[(x+1.5)*cs,(y+1.5)*cs];
   // zemin noktalari
   ctx.fillStyle="rgba(148,163,184,.10)";for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++){const[a,b]=P(x,y);ctx.fillRect(a-1,b-1,2,2)}
   // izler
   ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=cs*.34;
   for(const[a,b,k]of A.iz){const pa=xy(a),pb=xy(b),[x1,y1]=P(pa.x,pa.y),[x2,y2]=P(pb.x,pb.y);ctx.strokeStyle=k==="y"?"rgba(244,63,94,.5)":"rgba(52,211,153,.55)";ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
   // duvarlar
   ctx.strokeStyle=Z.renk;ctx.lineWidth=Math.max(1.5,cs*.13);ctx.shadowColor=Z.glow;ctx.shadowBlur=cs*.45;ctx.beginPath();
   for(let c=0;c<L.W*L.H;c++){const x=(c%L.W+1)*cs,y=(((c/L.W)|0)+1)*cs,o=L.open[c];
    if(!(o&1)){ctx.moveTo(x,y);ctx.lineTo(x+cs,y)}if(!(o&8)){ctx.moveTo(x,y);ctx.lineTo(x,y+cs)}
    if(c%L.W===L.W-1&&!(o&2)){ctx.moveTo(x+cs,y);ctx.lineTo(x+cs,y+cs)}if(((c/L.W)|0)===L.H-1&&!(o&4)){ctx.moveTo(x,y+cs);ctx.lineTo(x+cs,y+cs)}}
   ctx.stroke();ctx.shadowBlur=0;
   // kavsak isaretleri
   ctx.textAlign="center";ctx.textBaseline="middle";
   L.cps.forEach((k,i)=>{if(i<A.gecilen)return;const p=xy(L.path[k]),[x,y]=P(p.x,p.y),aktif=i===A.gecilen,pl=aktif?1+.15*Math.sin(t/180):1;
    if(aktif){ctx.strokeStyle="rgba(250,204,21,"+(.5+.3*Math.sin(t/180))+")";ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,cs*.55*pl,0,7);ctx.stroke()}
    ctx.fillStyle=aktif?"rgba(250,204,21,.9)":"rgba(168,85,247,.85)";ctx.beginPath();ctx.arc(x,y,cs*.36*pl,0,7);ctx.fill();
    ctx.fillStyle=aktif?"#422006":"#fff";ctx.font=`900 ${cs*.55}px sans-serif`;ctx.fillText("?",x,y+1)});
   // parcaciklar
   A.par=A.par.filter(p=>(p.l-=dt*2.2)>0);for(const p of A.par){const[x,y]=P(p.x+p.vx*(1-p.l),p.y+p.vy*(1-p.l));ctx.globalAlpha=p.l*.8;ctx.fillStyle=p.k==="y"?"#fb7185":"#fde68a";ctx.beginPath();ctx.arc(x,y,cs*.1*p.l,0,7);ctx.fill()}ctx.globalAlpha=1;
   // oyuncu
   const bob=Math.sin(t/220)*cs*.04,[ox,oy0]=P(A.px,A.py),oy=oy0+bob;ctx.globalAlpha=A.alpha;ctx.shadowColor="#fbbf24";ctx.shadowBlur=cs*1.1;
   const og=ctx.createRadialGradient(ox-cs*.1,oy-cs*.1,cs*.05,ox,oy,cs*.36);og.addColorStop(0,"#fef3c7");og.addColorStop(1,"#f59e0b");ctx.fillStyle=og;ctx.beginPath();ctx.arc(ox,oy,cs*.36,0,7);ctx.fill();ctx.shadowBlur=0;
   ctx.fillStyle="#1e293b";ctx.beginPath();ctx.arc(ox-cs*.11,oy-cs*.04,cs*.055,0,7);ctx.arc(ox+cs*.11,oy-cs*.04,cs*.055,0,7);ctx.fill();
   ctx.strokeStyle="#1e293b";ctx.lineWidth=Math.max(1,cs*.04);ctx.beginPath();ctx.arc(ox,oy+cs*.04,cs*.12,.2*Math.PI,.8*Math.PI);ctx.stroke();ctx.globalAlpha=1;
   // sis
   const r=Math.max(.01,A.fog*cs),gr=ctx.createRadialGradient(ox,oy,r*.35,ox,oy,r);gr.addColorStop(0,"rgba(2,6,23,0)");gr.addColorStop(1,"rgba(2,6,23,.97)");ctx.fillStyle=gr;ctx.fillRect(-cs,-cs,S+2*cs,S+2*cs);
   // cikis isigi (her zaman gorunur)
   const e2=xy(L.ex),dd=SZM_D[L.dir],[exx,exy]=P(e2.x+dd[0]*.75,e2.y+dd[1]*.75),pul=.6+.4*Math.sin(t/300);
   ctx.fillStyle="rgba(52,211,153,"+(.18*pul)+")";ctx.beginPath();ctx.arc(exx,exy,cs*1.2*pul,0,7);ctx.fill();
   ctx.shadowColor="#34d399";ctx.shadowBlur=cs*1.2*pul;ctx.font=`${cs*.95}px sans-serif`;ctx.fillText("\u{1F3C1}",exx,exy);ctx.shadowBlur=0;
   // konfeti
   A.kut=A.kut.filter(p=>(p.l-=dt*.5)>0);for(const p of A.kut){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=S*.6*dt;ctx.globalAlpha=Math.min(1,p.l*2);ctx.fillStyle=p.c;ctx.fillRect(p.x-sx,p.y-sy,5,8)}ctx.globalAlpha=1}
  raf=requestAnimationFrame(ciz)};raf=requestAnimationFrame(ciz);return()=>cancelAnimationFrame(raf)},[olcu]);
 const yuru=(hucreler,k,cb)=>{const A=an.current;A.q.push(...hucreler.map(c=>({...xy(c),c,k})));A.cb=cb};
 const sor=()=>{setSoru(gq());setSec(null);setGizli([]);setKalan(SURE);setFaz("question")};
 const zDegis=k=>{if(faz!=="intro")return;setZr(k);try{localStorage.setItem("sezan_maze_z",k)}catch{}};
 const basla=()=>{const A=an.current;A.son=L.s;A.fog=6;A.fogT=6;t0.current=Date.now();setMesaj("Labirentin tam ortasındasın. İlk kavşak burada!");sor()};
 const konfeti=()=>{const A=an.current,S=olcu,cl=["#fbbf24","#34d399","#60a5fa","#f472b6","#a78bfa"];for(let i=0;i<90;i++)A.kut.push({x:S/2,y:S/2,vx:(Math.random()-.5)*S*1.4,vy:-Math.random()*S*1.1,l:1+Math.random(),c:cl[i%5]})};
 // sure sayaci
 te(()=>{if(faz!=="question"||sec!==null)return;if(kalan<=0){cevap(null);return}const i=setTimeout(()=>setKalan(k=>k-1),1e3);return()=>clearTimeout(i)},[faz,sec,kalan]);
 // klavye: 1-4 veya A-D
 te(()=>{if(faz!=="question")return;const f=ev2=>{const k=ev2.key.toUpperCase(),i="1234".indexOf(k)>=0?"1234".indexOf(k):"ABCD".indexOf(k);if(i>=0&&soru&&soru.opts[i]!=null&&!gizli.includes(soru.opts[i]))cevap(soru.opts[i])};window.addEventListener("keydown",f);return()=>window.removeEventListener("keydown",f)},[faz,soru,sec,gizli,cp,yan]);
 const joker50=()=>{if(!j50||sec!==null||!soru)return;const yn=soru.opts.filter(o=>String(o)!==String(soru.a));setGizli([...yn].sort(()=>Math.random()-.5).slice(0,Math.max(0,yn.length-1)));setJ50(!1)};
 const jokerSn=()=>{if(!jSn||sec!==null)return;setKalan(k=>k+10);setJSn(!1)};
 const bitir=()=>{const sn=Math.round((Date.now()-t0.current)/1e3),yild=yan===0?3:yan===1?2:1,r={sn,yild};setSonuc(r);
  try{const es=JSON.parse(localStorage.getItem(recK)||"null");if(!es||yild>es.yild||(yild===es.yild&&sn<es.sn)){localStorage.setItem(recK,JSON.stringify(r));r.yeni=!0}}catch{}};
 const cevap=opt=>{if(sec!==null||faz!=="question"||!soru)return;const ok=opt!==null&&String(opt)===String(soru.a);setSec(opt===null?"__sure":opt);
  try{ok?He.correct():He.wrong()}catch{}
  const A=an.current,k=L.cps[cp];
  if(ok){setDogruS(d=>d+1);setSeri(s=>{const n=s+1;setEnSeri(m=>Math.max(m,n));return n});sonra(()=>{setFaz("moving");const sonK=cp+1<toplamCp?L.cps[cp+1]:L.path.length-1;A.gecilen=cp+1;
    setMesaj(cp+1<toplamCp?"Doğru kapı! Bir sonraki kavşağa ilerliyorsun...":"Son kavşağı da geçtin! Çıkışa koş!");
    yuru(L.path.slice(k+1,sonK+1),"d",()=>{if(cp+1<toplamCp){setCp(cp+1);setMesaj("Yeni kavşak! Doğru kapıyı seç.");sor()}
     else{const ed=SZM_D[L.dir],e2=xy(L.ex);A.q.push({x:e2.x+ed[0]*1.2,y:e2.y+ed[1]*1.2,c:null});A.cb=()=>{A.fogT=30;bitir();konfeti();setFaz("won");try{He.ding()}catch{}if(!odul.current){odul.current=!0;onWin&&onWin(C.odul)}}}})},900)}
  else{const ny=yan+1;setYan(ny);setSeri(0);A.sars=1;const kol=szmYanlis(L,L.path[k],[L.path[k-1],L.path[k+1]]);
   sonra(()=>{setFaz("moving");A.fogT=Math.max(0,6-ny*(6/MAXY)*.75);
    if(ny>=MAXY){A.fogT=0;setMesaj("Yanlış yola saptın... Etraf karardı!");yuru(kol,"y",()=>{const f=()=>{A.alpha-=.06;if(A.alpha>0)sonra(f,40);else{A.alpha=0;setFaz("lost");try{He.wrong()}catch{}}};f()})}
    else{setMesaj("Yanlış kapı! Çıkmaz bir yola girdin...");yuru(kol,"y",()=>{setMesaj("Çıkmaz yol! Geri dönüyorsun, sis koyulaşıyor...");sonra(()=>yuru([...kol].reverse().slice(1).concat(L.path[k]),"y",()=>{setMesaj("Aynı kavşaktasın. Yeni soru, tekrar dene!");sor()}),500)})}},1300)}};
 // ---- arayuz ----
 const kalpler=Array.from({length:MAXY},(_,i)=>i<MAXY-yan?"❤️":"\u{1F5A4}").join("");
 const sureYaz=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
 const ust=h("div",{className:"flex items-center justify-between mb-3"},h("button",{onClick:cik,className:"flex items-center gap-2 text-white/70"},h(ui,{size:18})," Oyun Salonu"),
  h("span",{className:"text-xs font-black bg-white/10 px-3 py-1.5 rounded-xl"},faz==="intro"?g+". sınıf • "+C.e+" "+C.ad:kalpler));
 const baslik=h("h2",{className:"text-2xl font-black italic uppercase text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-300"},"\u{1F9ED} Soru Labirenti");
 const ilerleme=faz!=="intro"&&h("div",{className:"mb-3"},h("div",{className:"flex justify-between text-[11px] font-black text-white/60 mb-1"},h("span",null,"\u{1F6AA} Kavşak "+Math.min(an.current.gecilen,toplamCp)+"/"+toplamCp),h("span",null,seri>=2?"\u{1F525} "+seri+" seri":""),h("span",null,C.e+" "+C.ad)),
  h("div",{className:"h-2 w-full bg-white/10 rounded-full overflow-hidden"},h("div",{className:`h-full bg-gradient-to-r ${C.cls} transition-all duration-700`,style:{width:Math.min(an.current.gecilen,toplamCp)/toplamCp*100+"%"}})));
 const tuval=h("div",{ref:kap,className:"w-full flex justify-center"},h("canvas",{ref:cv,style:{width:olcu,height:olcu},className:"rounded-3xl border border-white/15 shadow-[0_0_40px_rgba(34,211,238,.15)]"}));
 if(faz==="intro")return h("div",{className:"max-w-md mx-auto py-4"},ust,baslik,
  h("div",{className:"grid grid-cols-3 gap-2 mb-3"},Object.entries(SZM_Z).map(([k,v])=>h("button",{key:k,onClick:()=>zDegis(k),className:`p-3 rounded-2xl border text-center transition-all ${zr===k?"bg-gradient-to-br "+v.cls+" border-white/40 scale-[1.03] shadow-lg":"bg-slate-900/80 border-white/10 opacity-70 hover:opacity-100"}`},
   h("div",{className:"text-2xl"},v.e),h("div",{className:"font-black text-sm"},v.ad),h("div",{className:"text-[10px] text-white/80 leading-tight mt-1"},Math.max(4,bQ+v.dQ)+" kavşak • "+v.can+" can"),h("div",{className:"text-[10px] font-black text-amber-300"},"+"+v.odul+" puan")))),
  h("div",{className:"p-4 rounded-3xl border border-white/10 bg-slate-900/80 text-sm text-white/80 space-y-1.5 mb-3"},
   h("p",{className:"text-xs text-white/60"},"\u{1F4D6} Nasıl oynandığını oyun salonundaki oyun kartından okuyabilirsin. Zorluğu seç ve başla!"),
   rek&&h("p",{className:"text-cyan-300 font-black"},"\u{1F3C5} Rekorun: "+"⭐".repeat(rek.yild)+" • "+sureYaz(rek.sn))),
  tuval,h("button",{onClick:basla,className:`w-full mt-4 py-4 rounded-2xl bg-gradient-to-r ${C.cls} font-black uppercase tracking-wide active:scale-95 transition-transform`},"Labirente Gir \u{1F680}"));
 const soruKart=faz==="question"&&soru&&h("div",{className:"mt-4 p-4 rounded-3xl bg-slate-900/90 border border-amber-400/30"},
  h("div",{className:"h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-3"},h("div",{className:`h-full ${kalan<=5?"bg-rose-500 animate-pulse":"bg-cyan-400"} transition-all duration-1000`,style:{width:Math.min(100,kalan/SURE*100)+"%"}})),
  h("div",{className:"flex items-center justify-between mb-1"},h("p",{className:"text-[11px] font-black uppercase text-amber-300"},"\u{1F6AA} Kavşak ",cp+1," • ",kalan," sn"),
   h("div",{className:"flex gap-1"},h("button",{onClick:joker50,disabled:!j50||sec!==null,className:`text-[10px] font-black px-2 py-1 rounded-lg ${j50&&sec===null?"bg-violet-600 hover:bg-violet-500":"bg-white/5 text-white/30 line-through"}`},"%50"),
    h("button",{onClick:jokerSn,disabled:!jSn||sec!==null,className:`text-[10px] font-black px-2 py-1 rounded-lg ${jSn&&sec===null?"bg-sky-600 hover:bg-sky-500":"bg-white/5 text-white/30 line-through"}`},"+10 sn"))),
  h("p",{className:`font-black ${g<=4?"text-lg":"text-base"} mb-3 whitespace-pre-line`},soru.q),
  h("div",{className:"grid grid-cols-2 gap-2"},soru.opts.map((o,i)=>{const dogru=String(o)===String(soru.a),bu=sec!==null&&String(sec)===String(o),gz=gizli.includes(o);
   const cls=gz?"bg-slate-900 border-white/5 opacity-20":sec===null?"bg-slate-800 border-white/10 hover:border-amber-400/60 active:scale-95":dogru?"bg-emerald-600/40 border-emerald-400":bu?"bg-rose-600/40 border-rose-400":"bg-slate-800/50 border-white/5 opacity-50";
   return h("button",{key:i,onClick:()=>cevap(o),disabled:sec!==null||gz,className:`p-3 rounded-2xl border text-left text-sm font-bold transition-all ${cls}`,style:{overflowWrap:"anywhere"}},h("span",{className:"block text-[10px] font-black text-white/40"},"\u{1F6AA} Kapı ","ABCD"[i]),gz?"—":String(o))})),
  sec!==null&&h("p",{className:`mt-3 text-xs font-bold ${String(sec)===String(soru.a)?"text-emerald-300":"text-rose-300"}`},String(sec)===String(soru.a)?"✅ Doğru! ":sec==="__sure"?"⏰ Süre doldu! Doğru cevap: "+soru.a+". ":"❌ Yanlış! Doğru cevap: "+soru.a+". ",soru.ex||""));
 const son=(faz==="won"||faz==="lost")&&h("div",{className:`mt-4 text-center p-6 rounded-3xl border ${faz==="won"?"bg-emerald-600/20 border-emerald-400/40":"bg-rose-600/20 border-rose-400/40"}`},
  h("div",{className:"text-5xl mb-2"},faz==="won"?"\u{1F3C6}":"\u{1F32B}️"),
  h("p",{className:"font-black text-lg"},faz==="won"?"Labirentten çıktın!":"Labirentte kayboldun..."),
  faz==="won"&&sonuc&&h("p",{className:"text-3xl mt-1"},"⭐".repeat(sonuc.yild)+"☆".repeat(3-sonuc.yild)),
  h("p",{className:"text-sm text-white/70 mt-1"},faz==="won"?dogruS+" doğru • "+yan+" yanlış • en uzun seri "+enSeri+(sonuc?" • süre "+sureYaz(sonuc.sn):""):MAXY+" kez yanlış yola saptın. "+an.current.gecilen+"/"+toplamCp+" kavşak geçtin."),
  faz==="won"&&sonuc&&sonuc.yeni&&h("p",{className:"text-xs font-black text-cyan-300 mt-1"},"\u{1F3C5} Yeni rekor!"),
  faz==="won"&&h("p",{className:"text-2xl text-amber-300 font-black mt-2"},"+"+C.odul+" Puan ⭐"),
  h("div",{className:"flex gap-2 mt-4"},h("button",{onClick:yeniden,className:`flex-1 py-3 rounded-xl ${faz==="won"?"bg-emerald-600":"bg-rose-600"} font-black text-xs uppercase`},faz==="won"?"Yeni Labirent":"Tekrar Dene"),h("button",{onClick:ev,className:"flex-1 py-3 rounded-xl bg-white/10 font-black text-xs uppercase"},"Ana Sayfa")));
 return h("div",{className:"max-w-md mx-auto py-4"},ust,baslik,ilerleme,
  h("p",{className:"text-xs text-center text-white/60 mb-3 min-h-[1rem]"},faz==="moving"||faz==="question"?mesaj:""),tuval,soruKart,son)}
