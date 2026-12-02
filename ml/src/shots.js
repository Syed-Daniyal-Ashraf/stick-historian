/* ============================== ml: The Theft of the Mona Lisa (1911) - STAGE C build, stick rig.
   Picture sits in y 290-1040, big captions below (letters y 1050-1175). Narrated shots are split by CUT_EP (end of file) into sub-shots
   (part(n,u) -> {i,pu}); each sub-shot is its own function (pu = seconds into the sub-shot, u = into the shot, t = absolute).
   Poses never snap: SKEL.seq / SKEL.mix / continuous maths. Timings: ml/vo/timing.json. Brief: ml/brief.md section 5. */
const COVER_T=.2;
const fin=(g,t,o)=>finish(g,t,{boil:0,paper:.16,vig:.7,...(o||{})});
const id=SKEL.idle, SC=345, PS=SC*PERU_S;
/* solve a hand target on screen (tx,ty) for a prop held in the hand: returns the pose with hR/hL set (out fixed) */
function aim(base,o,sd,tx,ty,{out=.12,it=7}={}){ const key='h'+sd; let f=.5,u=.3;
  const ev=(f,u)=>{ const j=jts({...base,[key]:[out,f,u]},o); return sd==='R'?j.R:j.L; };
  for(let i=0;i<it;i++){ const a=ev(f,u), d=.03, a1=ev(f+d,u), a2=ev(f,u+d), A=(a1[0]-a[0])/d, B=(a2[0]-a[0])/d, C=(a1[1]-a[1])/d, D=(a2[1]-a[1])/d;
    const ex=tx-a[0], ey=ty-a[1], det=A*D-B*C; if(Math.abs(det)<1e-3) break;
    f+=clamp((D*ex-B*ey)/det,-.4,.4); u+=clamp((-C*ex+A*ey)/det,-.4,.4); }
  return {...base,[key]:[out,f,u]}; }
const wx=(x0,ux,s,dir='right')=>x0+(dir==='left'?-1:1)*STICK.walkX(ux)*s;     // planted-foot walk: strides ux
const rx=(x0,ux,s,dir='right')=>x0+(dir==='left'?-1:1)*STICK.runX(ux)*s;
const dropSweat=(x,y,k)=>k<=0?'':`<path d="M${N(x)} ${N(y-18*k)}Q${N(x+11*k)} ${N(y+4*k)} ${N(x)} ${N(y+10*k)}Q${N(x-11*k)} ${N(y+4*k)} ${N(x)} ${N(y-18*k)}Z" fill="#8fd0f0" stroke="${INKC}" stroke-width="3"/>`;
const SCR=SKEL.P('stand',{hR:[.15,.42,.82],gR:'relax'});
const LEAN=SKEL.P('stand',{wst:[9,0,0],hed:[8,0,0]});
const CHEER=SKEL.P('stand',{hR:[.3,.3,.95],hL:[.3,.3,.95],gR:'hold',gL:'hold'});
const HANDSUP=SKEL.P('stand',{hR:[.35,.3,.9],hL:[.35,.3,.9],gR:'splay',gL:'splay'});
const FLASHY=(x,y,k)=>k<=0?'':`<path d="M${N(x)} ${N(y-60*k)}L${N(x+12*k)} ${N(y-12*k)}L${N(x+60*k)} ${N(y)}L${N(x+12*k)} ${N(y+12*k)}L${N(x)} ${N(y+60*k)}L${N(x-12*k)} ${N(y+12*k)}L${N(x-60*k)} ${N(y)}L${N(x-12*k)} ${N(y-12*k)}Z" fill="#fffbe0" stroke="#e0b030" stroke-width="2"/>`;
const PJ={hat:{kind:'cap',col:'#6a5a3c',band:'#3a3020'},acc:{mus:'#e6dfcf',tie:'#3a2a1a'}};   // Peruggia without the smock
const BER={hat:{kind:'bowler',col:'#6a3a3a'},acc:{beard:'#d9d2c2',scarf:'#2a7f78'}};
const PHOTO={hat:{kind:'cap',col:'#3a3a44',band:'#141016'}};
const COP={hat:'bowler',acc:{skirt:'#3b3b46',mus:'#d9d2c2'}};
const PLUMB={hat:{kind:'cap',col:'#3a5a8a',band:'#1c2a44'},acc:{scarf:'#c8372d'}};
const SUIT={hat:'top',acc:{bowtie:'#222'}};
const smockFig=(pose,o,cos,{k=1,expr='neutral',look=[.6,0]}={})=>{ const cid='smk'+Math.round(o.x*7+o.s);
  const sm=smock(pose,o), h=k<1?`<clipPath id="${cid}"><rect x="-1500" y="${N(o.y-2.1*o.s)}" width="4000" height="${N(2.1*o.s*k*1.01+4)}"/></clipPath>`:'';
  return fshade(o.x,o.y,o.s)+h+(k<1?`<g clip-path="url(#${cid})">${sm}</g>`:sm)+stick(pose,{...o,expr,look,...cos}); };
const figS=(pose,o)=>fshade(o.x,o.y,o.s)+stick(pose,o);
const bgRect=(col)=>rr(-1400,-300,4000,2800,col,{sw:0});

/* ---------- 1 HOOK ---------- */
function sh1(t){ const u=t-S(1), P=part(1,u); return [sh1a,sh1b][P.i](P.pu,u,t); }
function sh1a(pu,u,t){ const c=gc(540,1.02+.05*pu/2), s=SC;
  const A=SKEL.seq(pu,[[0,ST,'io'],[.55,LEAN,'io'],[.9,LEAN,'io'],[1.3,SCR,'io'],[2.0,SCR]]), B=SKEL.seq(pu,[[0,ST,'io'],[.8,SHRUG,'io'],[1.6,SHRUG]]);
  let g=gallery()+clockAt(760,430,8+pu*.02)
   +figS(id(A,pu,.35,2),{x:250,y:GY,s,dir:'qr',expr:pu<1.1?'neutral':'shock',look:[.7,-.4],...VIS})
   +figS(id(B,pu,.3,5),{x:845,y:GY,s,dir:'ql',expr:pu<.7?'neutral':'tired',look:[-.6,-.3],...VIS2});
  g=cam(c,g)+lab('THE LOUVRE, 1911',540,345,sat(pu/.25),{size:48});
  return fin(g,t); }
function sh1b(pu,u,t){ const k=sat(pu/2.04), c={x:600,y:660,z:1.32+.05*pu/2}, s=SC, hrs=8+24*k;
  const w1=SKEL.walk(1.15*pu), w2=SKEL.walk(1.05*Math.max(0,pu-.5)), seen=seg(pu,.75,1.05)*(1-seg(pu,1.3,1.65));
  let g=gallery()+clockAt(760,430,hrs)
   +(pu>.45?figS(w2,{x:wx(1050,1.05*Math.max(0,pu-.5),s*.92,'left'),y:GY-30,s:s*.92,dir:'left',expr:'neutral',look:[0,0],...VIS2}):'')
   +figS(w1,{x:wx(150,1.15*pu,s,'right'),y:GY,s,dir:'right',expr:seen>.5?'smug':'neutral',look:[seen*.9,-.5*seen],...VIS});
  g=cam(c,g,720)+dayTone(k)+skyBadge(300,372,k);
  return fin(g,t); }

/* ---------- 2 THE THIEF ---------- */
function sh2(t){ const u=t-S(2), P=part(2,u); return [sh2a,sh2b,(pu,u,t)=>sh2b(pu+1.7,u,t),sh2c][P.i](P.pu,u,t); }
const PANE=(c,w,h,glint)=>`<g transform="translate(${N(c[0])} ${N(c[1])})"><path d="M${N(-w/2)} ${N(-h/2)}L${N(w/2)} ${N(-h/2)}L${N(w/2)} ${N(h/2)}L${N(-w/2)} ${N(h/2)}Z" fill="#bfe6f4" fill-opacity=".5" stroke="${INKC}" stroke-width="7" stroke-linejoin="round"/>`
  +`<path d="M${N(-w*.32)} ${N(h*.38)}L${N(w*.12)} ${N(-h*.42)}" stroke="#fff" stroke-width="12" opacity=".7" stroke-linecap="round"/><path d="M${N(-w*.1)} ${N(h*.42)}L${N(w*.34)} ${N(-h*.3)}" stroke="#fff" stroke-width="7" opacity=".6" stroke-linecap="round"/>`
  +(glint>0?`<g transform="translate(${N(w*.1)} ${N(-h*.1)})">${FLASHY(0,0,glint*1.3)}</g>`:'')+`</g>`;
function sh2a(pu,u,t){ const s=PS, z=1.12, ux=1.5*E.io(sat(pu/2.4)), x=wx(80,ux,s,'right')+60, c=gc(540,z);
  const o={x,y:GY,s,dir:'qr'}, pose={...SKEL.walk(ux),gR:'flat',gL:'flat',hR:[.12,.5,.0],hL:[.12,.5,.0]}, J=jts(pose,o), mid=[(J.L[0]+J.R[0])/2,(J.L[1]+J.R[1])/2];
  const gl=seg(pu,1.75,2.1,E.lin)*(1-seg(pu,2.1,2.5,E.lin));
  let g=gallery({patchOn:false,pegsOn:false})+pegs(540,690)+panel(540,690)
   +fshade(x,GY,s)+stick(id(pose,pu,.15,3),{...o,expr:gl>.3?'tired':'determined',look:[.8,0],...PERU});
  g+=PANE([mid[0]+10,mid[1]+s*.1],s*.7,s*.72,gl);
  g=cam(c,g)+lab('VINCENZO PERUGGIA',540,345,sat((pu-.1)/.2),{size:46})+lab('ONCE WORKED AT THE LOUVRE',540,418,sat((pu-1.2)/.2),{size:34,bg:'#6a5a3c'});
  return fin(g,t); }
const WK=[{cos:WORKER,sc:1.0},{cos:{hat:{kind:'cap',col:'#7a4a3a',band:'#2a1a14'}},sc:1.03},{cos:{hat:{kind:'cap',col:'#4a6a4a',band:'#1a2a1a'},acc:{mus:'#cfc8b8'}},sc:.98}];
function wallDoorCal(pu,x=860){ let g=rr(x,520,190,490,'#a8774a',{r:6})+rr(x+18,548,154,190,'#8a5c34',{r:4,sw:3})+rr(x+18,758,154,220,'#8a5c34',{r:4,sw:3})+circ(x+16,800,8,PAL.gold,{sw:3});
  g+=`<g transform="translate(${x+95} 566) rotate(${N(wob(pu,.1,9,5,1.8))})"><path d="M0 0L0 -34" stroke="${INKC}" stroke-width="4"/>${tag('CLOSED',0,40,34,'#c8372d','#fff6e0',{rot:0,fam:AN,wt:400})}</g>`;
  return g; }
const calLeaf=(x,y,k=1)=>rr(x,y,150*k,170*k,'#fbf6e6',{r:6})+rr(x,y,150*k,46*k,PAL.red,{r:6})+ttl('MON',x+75*k,y+115*k,60*k,'#1d1a20',{fam:AN,wt:400,sw:0,shadow:false})+ttl('21 AUG',x+75*k,y+152*k,28*k,'#5a5040',{fam:AN,wt:400,sw:0,shadow:false});
function sh2b(pu,u,t){ const z=lerp(1.45,1.0,seg(pu,1.4,3.0)), c={x:lerp(430,540,seg(pu,1.4,3.0)),y:GY-150/z,z}, s=SC, ps=PS;
  const up=SKEL.P('stand',{hR:[.28,.25,.95],hL:[.28,.25,.95],gR:'hold',gL:'hold'}), pose=SKEL.seq(pu,[[0,up,'io'],[.35,up,'io'],[1.05,ST]]), pk=seg(pu,.45,1.1,E.io);
  const go=seg(pu,1.4,3.4,E.io), ux=2.8*go;
  let g=gallery({patchOn:false,pegsOn:false})+pegs(540,690)+panel(540,690)+wallDoorCal(pu)+calLeaf(130,560);
  WK.forEach((w,i)=>{ const x0=60-i*230, sw=s*w.sc; g+=smockFig(SKEL.walk(ux+i*.13),{x:wx(x0,ux,sw),y:GY+(i-1)*6,s:sw,dir:'right'},w.cos); });
  const cl=1-seg(pu,.1,.5), tx=pu>1.6?wx(330,2.8*seg(pu,1.9,3.4,E.io),ps):330, tp=pu>1.6?SKEL.walk(2.8*seg(pu,1.9,3.4,E.io)+.5):id(pose,pu,.15,3);
  g+=smockFig(tp,{x:tx,y:GY,s:ps,dir:pu>1.6?'right':'qr'},PERU,{k:pk,expr:pu<1.3?'smug':'neutral'});
  if(cl>0) g+=`<path d="M${N(tx-60)} ${N(GY-1.72*ps-10*cl)}Q${N(tx)} ${N(GY-1.72*ps-90*cl)} ${N(tx+62)} ${N(GY-1.72*ps-10*cl)}Z" fill="${PAL.smock}" stroke="${INKC}" stroke-width="5"/>`;
  g=cam(c,g);
  return fin(g,t); }
function sh2c(pu,u,t){ const s=SC, c=gc(540,1.0);
  const go=sat(pu/1.9), ux=1.7*go;
  let g=gallery({patchOn:false,pegsOn:false})+pegs(540,690)+panel(540,690);
  [0,1,2,3].forEach(i=>{ const ps=i===3?PS:s*WK[i].sc; g+=smockFig(SKEL.walk(ux+i*.15),{x:wx(380-i*205,ux,ps),y:GY+8,s:ps,dir:'right'},i===3?PERU:WK[i].cos,{expr:'neutral'}); });
  const flip=wob(pu,.3,1,6,3), gp=SKEL.P('stand',{hR:[.2,.45,.3],hL:[.2,.45,.3],gR:'hold',gL:'hold'});
  g+=rr(100,930,340,200,'#6a4a2a',{r:6})+rr(100,920,340,24,'#8a6a40',{r:4})+rr(150,884,240,40,'#1d1a20',{r:5})+ttl('SECURITY',270,918,32,'#f6ecd2',{fam:AN,wt:400,sw:0,shadow:false});
  g+=figS(id(gp,pu,.25,7),{x:270,y:GY-120,s:s*.85,dir:'front',expr:'neutral',look:[0,.6],...GUARD}).replace(/^/,'');
  g+=`<g transform="translate(270 ${N(790+wob(pu,.3,6,5,2))}) scale(${N(1+flip*.12)} 1)"><rect x="-96" y="-80" width="192" height="150" fill="#f1ead8" stroke="${INKC}" stroke-width="5"/>${[0,1,2,3].map(i=>`<path d="M-70 ${-52+i*26}L70 ${-52+i*26}" stroke="#7a7466" stroke-width="${i?5:10}"/>`).join('')}</g>`;
  g=cam(c,g);
  return fin(g,t); }

/* ---------- 3 THE LIFT ---------- */
function stairBG(){ let g=bgRect('#b3c0aa')+rr(-1400,-300,4000,360,'#9aa790',{sw:0});
  let d='M1700 520'; for(let i=0;i<12;i++){ const x=1500-i*117, y=520+i*59; d+=`L${x} ${y}L${x} ${y+59}`; } d+='L-1400 1110L-1400 1900L1700 1900Z';
  g+=`<path d="${d}" fill="#9a8f78" stroke="${INKC}" stroke-width="5" stroke-linejoin="round"/>`;
  for(let i=0;i<12;i++){ const x=1500-i*117, y=520+i*59; g+=ln([x,y+3],[x-117,y+3],8,'#cbbfa4')+rr(x-117,y,117,59,'#867b66',{sw:0,op:.0}); }
  g+=rr(-1400,1110,4000,900,'#7d7464',{sw:0});
  for(let i=0;i<10;i++){ const x=1500-i*117, y=520+i*59; g+=ln([x-20,y-8],[x-20,y-300],9,'#5a3a22')+ln([x-20,y-300],[x-137,y-300+59],9,'#5a3a22'); }
  return g; }
function stairY(x){ return x>=330?520+(1500-x)*59/117:1110; }
function doorBG(open=0,{face=0}={}){ const x=-80, w=300; let g=rr(x-26,470,w+52,650,'#4a3320',{r:4,sw:0})+rr(x,500,w,610,'#8a5a38',{r:3});
  g+=rr(x+26,530,w-52,190,'#d6ebf2',{r:4,sw:5})+rr(x+26,750,w-52,170,'#7a4e2e',{r:4,sw:3})+rr(x+26,940,w-52,150,'#7a4e2e',{r:4,sw:3});
  g+=ln([x+26,625],[x+w-26,625],4,'#94b6c4');
  g+=circ(x+w-34,830,12,'#2a1a10',{stroke:'#2a1a10',sw:0})+circ(x+w-34,830,6,'#00000066',{sw:0});     // hole where the knob was
  return g; }
function sh3(t){ const u=t-S(3), P=part(3,u); return [sh3a,sh3b,sh3c][P.i](P.pu,u,t); }
function sh3a(pu,u,t){ const s=PS, z=1.3+.12*pu/2.7, c={x:470,y:700,z}, x0=380;
  const pk=keys(pu,[[0,[540,690]],[.9,[540,690]],[1.3,[540,632]],[1.9,[470,690],E.io],[2.7,[400,800],E.io]]), k=PS/300;
  const o={x:x0,y:GY,s,dir:'right'}, P0=pu<1.8?SKEL.mix(ST,ST,0):ST;
  let base=SKEL.P('stand',{gR:'flat',gL:'flat',fR:[.06,.12,.0],fL:[.06,-.14,.0],wst:[5,0,0]});
  base=aim(base,o,'R',pk[0]-72*k,pk[1]+36*k,{out:.1}); base=aim(base,o,'L',pk[0]-58*k,pk[1]+54*k,{out:.1});
  const pose=id(base,pu,.18,4), ex=pu<1.2?'determined':pu<2.0?'smug':'shock';
  let g=gallery({patchOn:true,pegsOn:true})+fshade(x0,GY,s)+stick(pose,{...o,expr:ex,look:[.9,-.2],...PERU})+panel(pk[0],pk[1],k)
   +dropSweat(x0+60,GY-1.78*s,sat((pu-1.5)/.3));
  g=cam(c,g,640)+lab('FOUR PEGS',540,345,0,{});
  return fin(jolt(shakeV(pu,1.3,5,.25),g),t); }
function sh3b(pu,u,t){ const s=PS, go=seg(pu,0,2.0,E.lin), ux=2.5*go, x=Math.max(250,wx(1020,ux,s,'left')), y=stairY(x), c={x:lerp(780,260,seg(pu,.1,2.0)),y:800,z:1.0};
  const at=pu>=2.0, rat=wob(pu,2.0,1,16,3);
  const pose0=at?SKEL.P('stand',{gL:'flat'}):{...SKEL.walk(ux),hL:[.08,.3,-.4]};
  const o={x,y,s,dir:'left'}, door=[130+(-50)+220,830];
  let pose=at?aim({...pose0,hL:[.08,.3,-.4]},o,'R',door[0]-10,door[1]-4,{out:.1}):{...pose0,hR:[.12,.1,-.5],gR:'fist'};
  pose=id(pose,pu,.1,2);
  const jj=jts(pose,o), cx=jj.pj(jj.J.chest);
  let g=stairBG()+doorBG()+fshade(x,y,s)+stick(pose,{...o,expr:at?'shock':'determined',look:[-.9,.1],...PERU})
   +panel(cx[0]-s*.04,cx[1]+s*.2,PS/300*.9);
  if(at) g+=circ(jj.R[0]-2,jj.R[1]-2,9,PAL.gold,{sw:3});
  g=cam(c,g,720)+lab('LOCKED',540,345,sat((pu-2.0)/.2),{bg:'#c8372d'});
  return fin(jolt([rat*6,0],g),t); }
function sh3c(pu,u,t){ const s=SC, c=gc(540,1.05), open=seg(pu,1.55,2.15,E.io), px=wx(-140,1.6*seg(pu,0,1.15,E.io),s,'right');
  const dw=300*(1-open*.88), hx=390;
  let g=bgRect('#aab7a2')+rr(-1400,1110,4000,900,'#7d7464',{sw:0});
  g+=rr(hx-26,500,352,640,'#4a3320',{r:4,sw:0});
  // street seen through the open door
  g+=`<g><rect x="${hx}" y="528" width="300" height="582" fill="#ffe7a3"/><path d="M${hx} 800L${hx+300} 740L${hx+300} 1110L${hx} 1110Z" fill="#d9c7a0"/>${rr(hx+30,600,80,200,'#e7a96c',{sw:3})+rr(hx+150,560,110,240,'#cf8b6a',{sw:3})}</g>`;
  g+=`<g><path d="M${hx} 528L${hx+dw} ${528+open*18}L${hx+dw} ${1110-open*18}L${hx} 1110Z" fill="#8a5a38" stroke="${INKC}" stroke-width="5" stroke-linejoin="round"/>`
    +`<path d="M${hx+26*(dw/300)} 560L${hx+(300-26)*(dw/300)} ${560+open*14}L${hx+(300-26)*(dw/300)} ${720-open*10}L${hx+26*(dw/300)} 720Z" fill="#d6ebf2" stroke="${INKC}" stroke-width="4"/></g>`;
  // the thief behind the glass, then in the doorway
  const out=seg(pu,2.0,2.7,E.io);
  if(open<.2) g+=circ(hx+95,640,28,INKC,{sw:0})+circ(hx+84,636,4,PAPERC,{sw:0})+circ(hx+106,636,4,PAPERC,{sw:0});
  const wp=SKEL.walk(1.6*seg(pu,0,1.15,E.io)), idle=SKEL.seq(pu,[[1.15,ST,'io'],[1.5,SCR,'io'],[1.9,SKEL.P('stand',{hR:[.18,.32,.72],gR:'flat'})]]);
  const plumb=pu<1.15?wp:id(pu<1.3?SKEL.mix(wp,ST,sat((pu-1.15)/.15)):idle,pu,.15,9);
  g+=`<g>${figS(plumb,{x:px,y:GY,s:s*.95,dir:'right',expr:pu>.8?(pu<1.5?'tired':'smug'):'neutral',look:[.9,0],heads:4.8,...PLUMB})}</g>`;
  if(out>0){ const ts=PS, tx=lerp(hx+130,hx+520,out), tp=SKEL.walk(1.2*out+.5); g+=figS({...tp,hL:[.08,.3,-.4]},{x:tx,y:GY,s:ts,dir:'right',expr:'smug',...PERU})+panel(tx-ts*.05,GY-ts*1.0,PS/300*.9); }
  g=cam(c,g)+lab('WORKED THERE',540,345,sat((pu-.9)/.2),{size:46,bg:'#3a5a8a'});
  return fin(g,t); }

/* ---------- 4 DISCOVERY ---------- */
const easel=(x,y,k=1,cv=true)=>ln([x-50*k,y],[x,y-230*k],7*k,'#5a3a22')+ln([x+50*k,y],[x,y-230*k],7*k,'#5a3a22')+ln([x,y-60*k],[x,y],7*k,'#5a3a22')+(cv?rr(x-62*k,y-200*k,124*k,150*k,'#fbf6e6',{r:3,sw:4*k}):'');
const numPop=(n,x,y,k)=>k<=0?'':ttl(String(n),x,y,86*k,'#fff6e0',{k,fam:AN,wt:400,sw:.14});
function sh4(t){ const u=t-S(4), P=part(4,u); return [sh4a,sh4b,sh4c][P.i](P.pu,u,t); }
function sh4a(pu,u,t){ const s=SC, z=lerp(1.0,1.55,E.io(seg(pu,1.4,2.9))), c={x:lerp(540,540,0),y:lerp(GY-150,700,seg(pu,1.4,2.9,E.io)),z};
  const ux=2.4*E.io(sat(pu/1.6)), x=wx(-120,ux,s,'right');
  const stand=SKEL.seq(pu,[[1.5,SKEL.walk(2.4),'io'],[1.8,SKEL.P('stand',{hed:[-14,0,0],hR:[.15,.35,.5],gR:'hold'}),'io'],[2.9,SKEL.P('stand',{hed:[-18,0,0],hR:[.15,.35,.5],gR:'hold'})]]);
  const pose=pu<1.5?SKEL.walk(ux):id(stand,pu,.15,6);
  let g=gallery({patchOn:true,pegsOn:true})+easel(180,GY,1.3)+fshade(x,GY,s)+stick(pose,{x,y:GY,s,dir:'right',expr:pu<1.5?'neutral':'shock',look:[.9,-.6*seg(pu,1.5,1.9)],...BER});
  g+=rr(x+s*.05,GY-s*.82,70,50,'#f0e6c4',{r:3,sw:4});
  g=cam(c,g,640)+lab('TUESDAY',540,345,sat((pu-.2)/.2),{size:46});
  return fin(g,t); }
function sh4b(pu,u,t){ const lu=pu+0, z=1.5, c={x:540,y:700,z}, s=SC;
  const pose=SKEL.seq(lu,[[0,SKEL.P('stand',{hR:[.2,.38,.55],gR:'splay'}),'io'],[1.0,SKEL.P('stand',{hR:[.2,.38,.78],gR:'splay'}),'io'],[2.0,SKEL.P('stand',{hR:[.2,.38,.55],gR:'splay'})]]);
  let g=gallery({patchOn:true,pegsOn:true})+fshade(300,GY,s)+stick(id(pose,lu,.15,3),{x:300,y:GY,s,dir:'right',expr:'tired',look:[.9,-.5],...BER});
  const pg=[[456,636],[624,636],[456,744],[624,744]]; pg.forEach(([px,py],i)=>{ g+=numPop(i+1,px+(i%2?44:-44),py-24,sat((lu-.15-i*.4)/.2)); });
  g+=ttl('?',540,610,120,'#fff6e0',{k:sat((lu-1.8)/.2),fam:AN,wt:400,sw:.14});
  g=cam(c,g,720)+lab('FOUR PEGS',540,345,sat((lu-.1)/.2),{size:46});
  return fin(g,t); }
const tripod=(x,y,k=1,rot=0)=>ln([x,y-130*k],[x-60*k,y],6*k,'#3a2a1a')+ln([x,y-130*k],[x+60*k,y],6*k,'#3a2a1a')+ln([x,y-130*k],[x,y],6*k,'#3a2a1a')
  +`<g transform="translate(${N(x)} ${N(y-150*k)}) rotate(${N(rot)})">${rr(-48*k,-34*k,96*k,68*k,'#2a2630',{r:6*k,sw:5*k})}${circ(-54*k,0,24*k,'#1a1820',{sw:5*k})}${circ(-54*k,0,10*k,'#7fb7d6',{sw:3*k})}</g>`;
function sh4c(pu,u,t){ const c=gc(540,1.0+.08*pu/1.45), s=SC;
  const sh=seg(pu,.1,.5), pointU=SKEL.P('stand',{hR:[.45,.4,.45],gR:'flat'});
  const photoA=SKEL.seq(pu,[[0,ST,'io'],[.15,SKEL.P('stand',{hR:[.4,.1,.5],hL:[.4,.1,.5],gR:'splay',gL:'splay'}),'io'],[1.4,SKEL.P('stand',{hR:[.4,.1,.5],hL:[.4,.1,.5],gR:'splay',gL:'splay'})]]);
  let g=gallery({patchOn:true,pegsOn:true})+tripod(930,GY,1.1,-8+pu*-40*seg(pu,.5,1.4)*1)
   +figS(id(pointU,pu,.15,3),{x:230,y:GY,s,dir:'right',expr:'determined',look:[.9,0],...BER})
   +figS(id(photoA,pu,.2,5),{x:640,y:GY,s,dir:'qr',expr:pu>.2?'tired':'neutral',look:[-.4,0],...PHOTO})
   +figS(id(SKEL.P('stand'),pu,.2,8),{x:790,y:GY+6,s:s*.96,dir:'ql',expr:'neutral',look:[0,0],hat:{kind:'cap',col:'#6a3a2a',band:'#2a1a14'}});
  g=cam(c,g)+lab('PHOTOGRAPHERS?',540,345,sat(pu/.2),{size:46,bg:'#6a3a2a'});
  return fin(g,t); }

/* ---------- 5 SUSPECTS ---------- */
const POET={hat:{kind:'cap',col:'#4a2a5a',band:'#1a1020'},acc:{scarf:'#b0342c'}};
const PICA={hat:{kind:'cap',col:'#1d1d24',band:'#1d1d24'},acc:{}};
const POLWALL=(k=0)=>bgRect('#cfc6a8')+FLOOR('#8a7f68')+[0,1,2,3,4,5,6].map(i=>ln([-300,430+i*95],[1400,430+i*95],i%2?3:5,'#7a705a')+ttl(String(150+i*10),-250+2*0,430+i*95-6,28,'#5a5040',{anchor:'start',fam:AN,wt:400,sw:0,shadow:false})).join('');
function sh5(t){ const u=t-S(5), P=part(5,u); return [sh5a,sh5b,sh5c,sh5d,sh5d][P.i](P.pu,u,t); }
function sh5a(pu,u,t){ const s=SC, c=gc(540,1.0), ux=1.9*E.io(sat(pu/2.0)), xs=wx(-100,ux,s,'right');
  const w=SKEL.walk(ux);
  let g=POLWALL();
  g+=figS(SKEL.walk(ux+.1),{x:xs-210,y:GY+6,s,dir:'right',expr:'neutral',look:[.8,0],...COP});
  g+=figS(w,{x:xs,y:GY,s,dir:'right',expr:'tired',look:[.5,.2],...POET});
  g+=figS(SKEL.walk(ux+.2),{x:xs+210,y:GY+6,s,dir:'right',expr:'neutral',look:[.8,0],...COP});
  g=cam(c,g)+lab('APOLLINAIRE',540,345,sat((pu-1.0)/.2),{size:46,bg:'#4a2a5a'});
  return fin(g,t); }
function sh5b(pu,u,t){ const s=SC, c=gc(540,1.0+.09*pu/1.4);
  const shake=SKEL.P('stand',{hR:[.3,.3,.6],gR:'claw'});
  let g=POLWALL();
  g+=figS(id(ST,pu,.3,2),{x:340,y:GY,s,dir:'front',expr:'tired',look:[0,.4],...POET});
  g+=figS(id(SKEL.P('stand',{hR:[.3,.35,.15],gR:'hold'}),pu,.3,4),{x:640,y:GY,s,dir:'front',expr:'tired',look:[0,.4],...PICA});
  g+=rr(670,GY-260,64,90,'#c8956a',{r:30,sw:4})+circ(700,GY-240,6,'#2a5aa0',{sw:0})+circ(715,GY-216,6,'#c8372d',{sw:0});
  g+=figS(id(ST,pu,.3,9),{x:900,y:GY+6,s,dir:'ql',expr:'neutral',look:[-.6,0],...COP});
  g=cam(c,g)+lab('PICASSO',540,345,sat(pu/.2),{size:46,bg:'#1d1d24'});
  return fin(g,t); }
function sh5c(pu,u,t){ const s=SC, pan=lerp(0,230,E.io(seg(pu,.5,1.6))), c={x:540+pan,y:GY-150,z:1.0}, ps=PS;
  const shr=SKEL.seq(pu,[[0,ST,'io'],[.35,SHRUG,'io'],[1.3,ST,'io']]);
  const dp=pu<1.9?id(SKEL.P('stand',{hR:[.25,.35,.6],gR:'hold'}),pu,.2,3):SKEL.walk(1.5*seg(pu,1.9,2.5,E.lin));
  const dx=pu<1.9?280:280-STICK.walkX(1.5*seg(pu,1.9,2.5,E.lin))*s, tip=seg(pu,1.6,1.9)*(1-seg(pu,1.9,2.0));
  const glow=sat((pu-.9)/.4);
  let g=bgRect('#b9a98a')+FLOOR('#6e5a42')+rr(120,430,230,300,'#a9d4e6',{r:4,sw:6})+ln([235,430],[235,730],5,INKC)+ln([120,580],[350,580],5,INKC)
   +rr(900,GY-90,70,90,'#5a4028',{r:2,sw:5})+rr(1120,GY-170,310,170,'#6a4a2a',{r:4,sw:6})+rr(1120,GY-190,310,26,'#8a6234',{r:3,sw:5})
   +`<path d="M1124 ${GY-176}L1426 ${GY-176}" stroke="#f3c64a" stroke-width="7" opacity="${N(glow)}"/>`
   +`<path d="M1124 ${GY-186}L1426 ${GY-186}" stroke="#ffe9a0" stroke-width="22" opacity="${N(glow*.35)}"/>`;
  g+=figS(dp,{x:dx,y:GY,s,dir:pu<1.9?'qr':'left',expr:'neutral',look:[.7,0],...COP});
  g+=figS(id(shr,pu,.2,5),{x:640,y:GY,s:ps,dir:'ql',expr:pu<.35?'neutral':'smug',look:[-.4,0],...PJ});
  g+=ttl('?',dx+30,GY-1.9*s-10,80,'#fff6e0',{k:sat((pu-.2)/.2)*(1-sat((pu-1.6)/.2)),fam:AN,wt:400,sw:.14});
  g=cam(c,g)+lab('STILL IN HIS FLAT',540,345,sat((pu-.9)/.2),{size:46,bg:'#6a4a2a'});
  return fin(g,t); }
function queueWall(pu,u,t,k){ const c={x:lerp(380,700,k),y:GY-150,z:1.0}, s=SC*.9;
  let g=gallery({patchOn:true,pegsOn:true});
  for(let i=0;i<8;i++){ const x0=-120-i*230+1600*k*0+0, ux=2.0+ (u-6.06)*.95, xx=wx(x0,ux-0,s,'right')+ (u-6.06)*0; 
    const xw=x0+STICK.walkX(ux)*s, near=Math.exp(-Math.pow((xw-540)/260,2));
    const pose=SKEL.walk(ux+i*.11), small=i===3, ss=small?s*.55:s*(.92+(i%3)*.05);
    g+=fshade(xw,GY+(i%2)*10,ss)+stick(pose,{x:xw,y:GY+(i%2)*10,s:ss,dir:'right',expr:near>.5?'shock':'neutral',look:[.5+.5*near,-.5*near],hat:i%3===0?'top':(i%3===1?{kind:'cap',col:'#6a5a3c'}:'bowler'),acc:i===5?{skirt:'#6a3a5a'}:i===2?{skirt:'#3a5a6a'}:{}});
    if(i===3&&false) g+='';
    if(i===5){ g+=rr(xw+s*.18,GY-s*.82,52,38,'#f0e6c4',{r:3,sw:4}); } }
  return {c,g}; }
function sh5d(pu,u,t){ const k=sat((u-6.06)/3.75), Q=queueWall(pu,u,t,k); let g=Q.g;
  g=cam(Q.c,g)+lab('REOPENED A WEEK LATER',540,345,sat((u-6.2)/.2),{size:40});
  return fin(g,t); }

/* ---------- 6 THE LETTER ---------- */
const LAMP=(x,y,k=1)=>ln([x,y],[x,y-150*k],7*k,'#3a2a1a')+`<path d="M${N(x-32*k)} ${N(y-150*k)}L${N(x+32*k)} ${N(y-150*k)}L${N(x+20*k)} ${N(y-195*k)}L${N(x-20*k)} ${N(y-195*k)}Z" fill="#e8c46a" stroke="${INKC}" stroke-width="${N(4*k)}"/>`;
const FLOOR=(c2)=>rr(-1400,GY-8,4000,1100,c2,{sw:0})+[0,1,2,3,4,5,6,7].map(i=>ln([-1400,GY+30+i*i*9+i*22],[2600,GY+30+i*i*9+i*22],3,'#00000030')).join('')+[-6,-4,-2,0,2,4,6].map(i=>ln([540+i*70,GY-8],[540+i*330,1900],3,'#00000025')).join('');
const ROOMBG=(c1='#c9b48a',c2='#7a5a3a')=>bgRect(c1)+FLOOR(c2);
function sh6(t){ const u=t-S(6), P=part(6,u); return [sh6a,sh6b,sh6c,sh6d][P.i](P.pu,u,t); }
function sh6a(pu,u,t){ const s=PS, c=gc(540,1.0+.08*pu/2.55), slide=E.io(seg(pu,.0,.8)), sx=lerp(0,1500,slide);
  const wr=SKEL.seq(pu,[[0,SKEL.P('stand',{hR:[.3,.5,.35],gR:'hold',hed:[14,0,0]}),'io'],[2.55,SKEL.P('stand',{hR:[.3,.5,.35],gR:'hold',hed:[14,0,0]})]]);
  let g=ROOMBG()+LAMP(1000,GY-170,1.1)+rr(160,GY-205,740,40,'#6a4a2a',{r:4,sw:6})+ln([220,GY-165],[220,GY],10,'#5a3a22')+ln([840,GY-165],[840,GY],10,'#5a3a22');
  const wob2=wob(pu,.8,3,22,6);
  g+=figS(id(wr,pu,.12,2),{x:520,y:GY-30,s,dir:'qr',expr:pu<1.6?'determined':'smug',look:[.3,.8],...PJ});
  g+=rr(380,GY-232,320,34,'#fbf6e0',{r:2,sw:4});
  const wrote=sat((pu-.9)/.7), cross=sat((pu-1.7)/.2), real=sat((pu-1.95)/.35);
  g+=`<g transform="translate(540 ${GY-245})">`+ttl('VINCENZO',0,0,40*1,'#2a2a5a',{anchor:'middle',fam:AN,wt:400,sw:0,shadow:false,k:wrote>0?1:0})+`<path d="M-110 -14L${N(-110+220*cross)} -14" stroke="#c8372d" stroke-width="6"/></g>`;
  g+=ttl('LEONARDO',540,GY-290,real>0?74*E.o(real)+12:0,'#2a2a5a',{fam:AN,wt:400,sw:0,shadow:false,k:real>0?1:0});
  // calendar sliding away
  g+=`<g transform="translate(${N(sx*-1+0)} 0)">${rr(-1400,-300,4000,2800,'#00000000',{sw:0})}</g>`;
  g=cam(c,g)+lab('2 YEARS LATER',540,345,sat((pu-.1)/.2)*(1-sat((pu-1.5)/.2)),{size:46});
  g+=`<g transform="translate(${N(lerp(540,2200,slide))} 700) rotate(${N(slide*20)})">${calLeaf(-110,-200,1.4)}</g>`;
  return fin(g,t); }
const CITIES=[[2.35,48.86],[11.25,43.77]];
function sh6b(pu,u,t){ const view=E.io(seg(pu,0,2.0)), k=E.io(seg(pu,.2,1.7)), swap=E.io(seg(pu,2.0,2.6)), c={x:540,y:GY-150,z:1.0};
  const G={cx:540,cy:690,r:360,lon:lerp(0,8,view),lat:lerp(40,44,view)};
  paint(ctx=>{ const g=ctx.createLinearGradient(0,0,0,1920); g.addColorStop(0,'#0e1a3a'); g.addColorStop(1,'#1d3a6a'); ctx.fillStyle=g; ctx.fillRect(0,0,1080,1920); PNT.stars(ctx,{n:300,alpha:.9,y1:1900,t:0,seed:4}); globe3d(ctx,G); });
  const A=globe3dAt(G,...CITIES[0]), B=globe3dAt(G,...CITIES[1]);
  const mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2-90, ex=(1-k)*(1-k)*A[0]+2*k*(1-k)*mx+k*k*B[0], ey=(1-k)*(1-k)*A[1]+2*k*(1-k)*my+k*k*B[1];
  let g=circ(A[0],A[1],10,'#c8372d',{sw:3})+circ(B[0],B[1],10,'#2e8b4e',{sw:3})+`<path d="M${N(A[0])} ${N(A[1])}Q${N(mx)} ${N(my)} ${N(ex)} ${N(ey)}" stroke="#f6ecd2" stroke-width="5" stroke-dasharray="14 10" fill="none"/>`+envelope(ex,ey-6,.9,-12+k*24);
  g+=lab('PARIS',A[0]-90,A[1]-24,sat((pu-.2)/.2),{size:34,bg:'#c8372d'})+lab('FLORENCE',B[0]+110,B[1]+44,sat((pu-1.5)/.2),{size:34,bg:'#2e8b4e'});
  // dealer opens the letter
  if(swap>0){ const s=SC, op=swap, ee=sat((pu-2.5)/.4);
    const pose=SKEL.seq(pu,[[2.0,SKEL.P('stand',{hR:[.25,.4,.55],hL:[.25,.4,.55],gR:'hold',gL:'hold'}),'io'],[3.0,SKEL.P('stand',{hR:[.25,.4,.55],hL:[.25,.4,.55],gR:'hold',gL:'hold'})]]);
    let r=`<g opacity="${N(op)}">`+ROOMBG('#cdb98f','#7a5a3a')+LAMP(980,GY-100,1.0)+rr(120,GY-180,300,180,'#6a4a2a',{r:4,sw:6})
      +rr(700,330,220,160,'#e9d9b0',{r:2,sw:5})+figS(id(pose,pu,.15,3),{x:540,y:GY,s,dir:'front',expr:ee>.5?'shock':'neutral',look:[0,.5],hat:{kind:'bowler',col:'#3a3a44'},acc:{mus:'#2a2a2a',tie:'#7a2a2a'}})
      +envelope(540-48,GY-s*.82,.8,-8)+lab('ALFREDO GERI',540,345,sat((pu-2.4)/.2),{size:46,bg:'#7a2a2a'});
    r+=`</g>`; g+=r; }
  return fin(g,t); }
const UFFIZI=(x,y,k=1)=>{ let g=rr(x,y-520*k,640*k,520*k,'#d9c28c',{r:4,sw:6})+rr(x-30*k,y-560*k,700*k,60*k,'#b8a070',{r:4,sw:6});
  for(let i=0;i<6;i++) g+=rr(x+30*k+i*100*k,y-480*k,48*k,480*k,'#efe3c0',{r:6,sw:5}); g+=rr(x+240*k,y-300*k,160*k,300*k,'#4a3320',{r:6,sw:5})
   +rr(x+130*k,y-640*k,380*k,70*k,'#1d1a20',{r:5,sw:5})+ttl('UFFIZI',x+320*k,y-585*k,50*k,'#f6ecd2',{fam:AN,wt:400,sw:0,shadow:false}); return g; };
function sh6c(pu,u,t){ const s=SC, c=gc(540,1.0), run=E.io(sat(pu/1.0)), ux=1.6*run;
  const xs=-200+STICK.runX(ux)*s, hand=sat((pu-1.05)/.25);
  let g=bgRect('#e0d0a8')+FLOOR('#9a8860')+UFFIZI(560,GY+10,.62)+UFFIZI(560,GY,.0);
  g+=figS(pu<1.0?SKEL.sprint(ux):SKEL.P('stand',{hR:[.3,.4,.5],gR:'hold'}),{x:pu<1.0?xs:-200+STICK.runX(1.6)*s,y:GY,s,dir:'right',expr:'shock',look:[.9,0],hat:{kind:'bowler',col:'#3a3a44'},acc:{mus:'#2a2a2a',tie:'#7a2a2a'}});
  g+=figS(id(ST,pu,.2,6),{x:880,y:GY,s:s*1.1,dir:'ql',expr:hand>.5?'shock':'neutral',look:[-.7,0],hat:'top',acc:{beard:'#555'}});
  g+=envelope(lerp(-200+STICK.runX(1.6)*s+60,880-60,hand),GY-s*.9,.7,0)+lab('POGGI',880,345,sat((pu-.9)/.2),{size:46,bg:'#3a5a8a'});
  g=cam(c,g);
  return fin(g,t); }
function sh6d(pu,u,t){ const s=PS, c=gc(540,1.0), un=sat((pu-.05)/.6), burst=E.o(seg(pu,.55,.85)), up=seg(pu,.95,1.25,E.o);
  const hold=SKEL.seq(pu,[[0,SKEL.P('stand',{hR:[.2,.5,.15],hL:[.2,.5,.15],gR:'hold',gL:'hold',wst:[10,0,0]}),'io'],[.95,SKEL.P('stand',{hR:[.2,.5,.15],hL:[.2,.5,.15],gR:'hold',gL:'hold',wst:[10,0,0]}),'io'],[1.3,SKEL.P('stand',{hR:[.4,.3,.95],hL:[.4,.3,.95],gR:'hold',gL:'hold'}),'io'],[2.0,SKEL.P('stand',{hR:[.4,.3,.95],hL:[.4,.3,.95],gR:'hold',gL:'hold'})]]);
  let g=ROOMBG('#d1b79a','#6a4630')+rr(100,GY-170,520,170,'#9a5a3a',{r:10,sw:6})+rr(100,GY-210,520,50,'#e9dcc0',{r:14,sw:6})+rr(780,420,160,220,'#9ad0e0',{r:4,sw:6});
  // bed with the red silk and the little painting
  g+=`<path d="M170 ${GY-176}L560 ${GY-176}L600 ${GY-120}L130 ${GY-120}Z" fill="#c8372d" stroke="${INKC}" stroke-width="6" stroke-linejoin="round" opacity="${N(1-un*.0)}"/>`;
  g+=panel(365,GY-290,.5);
  g+=figS(id(hold,pu,.12,4),{x:300,y:GY,s,dir:'front',expr:pu<.6?'smug':'shock',look:[0,0],...PJ});
  const bx=lerp(1500,820,burst), bx2=lerp(1650,1000,burst);
  g+=figS(SKEL.walk(burst*1.2),{x:bx,y:GY,s:SC,dir:'left',expr:'determined',look:[-.9,0],...COP})+figS(SKEL.walk(burst*1.2+.3),{x:bx2,y:GY+8,s:SC,dir:'left',expr:'determined',look:[-.9,0],...COP});
  g+=ttl('!',540,380,150,'#fff6e0',{k:sat((pu-.55)/.15),fam:AN,wt:400,sw:.14});
  g=cam(c,g)+lab('ARRESTED',540,345,sat((pu-.8)/.2),{size:46,bg:'#c8372d'});
  return fin(jolt(shakeV(pu,.6,6,.25),g),t); }

/* ---------- 7 THE EXCUSE ---------- */
const COURT=()=>ROOMBG('#b79a6a','#6a4a2a')+rr(-1400,300,4000,60,'#8a6a3a',{sw:0})+rr(60,GY-150,520,150,'#7a5430',{r:4,sw:6})+rr(40,GY-176,560,34,'#9a7040',{r:3,sw:6});
function sh7(t){ const u=t-S(7), P=part(7,u); return [sh7a,sh7b][P.i](P.pu,u,t); }
function sh7a(pu,u,t){ const s=PS, c=gc(540,1.0), pat=SKEL.P('stand',{hR:[.18,.4,.46],gR:'flat',gL:'relax'}), pose=SKEL.mix(ST,pat,E.io(sat((pu-.5)/.6)));
  const cl=E.back(sat((pu-.9)/.5)), nap=SKEL.walk(1.4*pu+.2), nx=lerp(560,860,sat(pu/2.8));
  let g=COURT()+flag(840,GY,1.6,pu);
  g+=figS(id(pose,pu,.12,2),{x:330,y:GY,s,dir:'qr',expr:pu<.5?'neutral':'determined',look:[.6,-.2],...PJ});
  if(cl>0){ const cx=640, cy=560; g+=`<g transform="translate(${cx} ${cy}) scale(${N(cl)}) translate(${-cx} ${-cy})">`+cloud(cx,cy,330,250)
    +`<g clip-path="url(#nc)"><g transform="translate(${N(cx-60+pu*8)} ${cy+86})">${figS({...nap,hR:[.3,.3,.35],hL:[.3,.3,.35],gR:'hold',gL:'hold'},{x:0,y:0,s:120,dir:'right',expr:'smug',look:[.5,0],hat:{kind:'bowler',col:'#17131c'}})}${panel(40,-40,.22)}</g></g></g>`;
    g=`<defs><clipPath id="nc"><ellipse cx="640" cy="562" rx="150" ry="108"/></clipPath></defs>`+g; }
  g=cam(c,g)+lab('NAPOLEON?',640,345,sat((pu-1.1)/.2),{size:46,bg:'#3a5a8a'});
  return fin(g,t); }
function sh7b(pu,u,t){ const c=gc(540,1.0), s=SC, sl=E.io(sat(pu/1.8)), ox=lerp(0,-620,sl), k=sat((pu-1.9)/.3), er=SKEL.seq(pu,[[0,ST,'io'],[1.9,ST,'io'],[2.3,SKEL.P('stand',{hed:[0,-6,0]})]]);
  let g=bgRect('#cdb88c')+FLOOR('#6a4a2a');
  g+=`<g transform="translate(${N(ox)} 0)">`;
  for(let i=0;i<7;i++){ const x=-700+i*330, hh=300+(i%3)*90; g+=rr(x,GY-8-hh,260,hh,['#b8a070','#c9b88a','#a89870'][i%3],{sw:5})+[0,1,2].map(j=>rr(x+40+j*70,GY-8-hh+50,36,70,'#6a5a3a',{sw:3})).join('')+(i%2?`<path d="M${x-10} ${GY-8-hh}L${x+130} ${GY-8-hh-90}L${x+270} ${GY-8-hh}Z" fill="#8a6a4a" stroke="${INKC}" stroke-width="5"/>`:''); }
  g+=`</g>`;
  const lamp=sat((sl-.3)/.5); g+=`<g opacity="${N(1-lamp)}">${ln([140,GY-340],[140,GY-260],6,'#3a2a1a')+`<path d="M140 ${GY-380}Q124 ${GY-340} 140 ${GY-320}Q156 ${GY-340} 140 ${GY-380}Z" fill="#ffb02e" stroke="${INKC}" stroke-width="4"/>`}</g><g opacity="${N(lamp)}">${LAMP(140,GY-120,1.0)}</g>`;
  g+=panel(540,640,.62)+`<g transform="translate(640 560)"></g>`;
  g+=figS(id(er,pu,.12,5),{x:880,y:GY,s,dir:'ql',expr:k>.5?'tired':'neutral',look:[-.6,.1],hat:'top',acc:{beard:'#c8c0b0'}})
   +(k>.2?`<path d="M${N(880-54)} ${N(GY-1.62*s-34)}Q${N(880-24)} ${N(GY-1.62*s-52*k)} ${N(880+6)} ${N(GY-1.62*s-30)}" stroke="${INKC}" stroke-width="6" fill="none"/>`:'');
  g+=cloud(180,520,260,200,1-sat((pu-2.0)/.3));
  g=cam(c,g)+stampMark(220,560,['WRONG'],'#c8372d',sat((pu-2.0)/.25),-14,80);
  return fin(g,t); }

/* ---------- 8 PAYOFF ---------- */
function sh8(t){ const u=t-S(8), P=part(8,u); return [sh8a,sh8b,sh8c,sh8c,sh8d][P.i](P.pu,u,t); }
function sh8a(pu,u,t){ const s=PS, c=gc(540,1.0), n=7, go=E.io(seg(pu,.95,1.85));
  let g=ROOMBG('#cdb88c','#7a5a3a')+rr(700,GY-560,200,560,'#a8774a',{r:6})+rr(718,GY-530,164,230,'#8a5c34',{r:4,sw:3});
  for(let i=0;i<n;i++){ const k=seg(pu,.1+i*.11,.1+i*.11+.35,E.i), x=300+i*0, rot=-20-18*i*k; if(k>=1) continue;
    g+=`<g transform="translate(${N(240+k*-900)} ${N(520+k*-360)}) rotate(${N(k*-60)})" opacity="${N(1-k*.4)}">${calLeaf(-75,-85,1.0)}</g>`; }
  g+=ttl('7 MONTHS',250,820,64,'#fff6e0',{k:sat((pu-.8)/.2),fam:AN,wt:400,sw:.14});
  const wx0=wx(760,2.4*go,s,'right');
  g+=figS(SKEL.walk(2.4*go),{x:wx0,y:GY,s,dir:'right',expr:'smug',look:[.9,0],...PJ});
  g=cam(c,g);
  return fin(g,t); }
function crowdFlags(pu,u,t){ const c=gc(540,1.0), s=SC; let g=bgRect('#bfd5e0')+FLOOR('#9a8860');
  [[90,'#2e8b4e'],[230,'#2e8b4e'],[860,'#c8372d'],[1000,'#2e8b4e']].forEach(([x,col],i)=>{ g+=figS(id(i%2?CHEER:HANDSUP,pu,.35,i+3),{x,y:GY+(i%2)*10,s:s*(.92+(i%2)*.06),dir:'front',expr:'smug',look:[0,-.3],hat:i%2?'cap':'bowler',acc:i===1?{skirt:'#6a3a5a'}:{}})+flag(x+30,GY-1.5*s,1.0,pu+i*.6); });
  return {c,g}; }
function sh8b(pu,u,t){ const C=crowdFlags(pu,u,t), s=PS, lift=E.o(sat(pu/.5)), bob=Math.sin(pu*6)*8*lift;
  let g=C.g+fshade(540,GY,s);
  [[350,0],[540,1],[730,2]].forEach(([x,i])=>{ g+=stick(id(HANDSUP,pu,.3,i+10),{x,y:GY+(i%2)*8,s:SC*.9,dir:'front',expr:'smug',look:[0,-.3],hat:'bowler'}); });
  g+=stick(id(CHEER,pu,.2,2),{x:540,y:GY-lift*(SC*.62)+bob,s,dir:'front',expr:'smug',look:[0,0],...PJ});
  const cake=sat((pu-1.1)/.3);
  g+=cake>0?`<g transform="translate(870 ${N(GY-1.2*SC)}) scale(${N(cake)})">${rr(-46,0,92,48,'#f4d8e0',{r:6,sw:5})+rr(-34,-24,68,28,'#fff6e8',{r:6,sw:5})+ln([0,-24],[0,-48],5,INKC)+`<path d="M0 -70Q-9 -56 0 -48Q9 -56 0 -70Z" fill="#ffb02e" stroke="${INKC}" stroke-width="3"/>`}</g>`:'';
  g=cam(C.c,g);
  return fin(g,t); }
function sh8c(pu,u,t){ const lu=u-3.85, c={x:540,y:GY-150,z:1.0}, s=SC*.9, drop=E.o(seg(lu,.15,.55)), hangWob=wob(lu,.55,5,18,5);
  let g=gallery({patchOn:true,pegsOn:true});
  g+=panel(540,lerp(300,690,drop)+hangWob,1.0);
  for(let i=0;i<9;i++){ const ux=1.6+lu*.6-i*.0, xw=-80-i*190+STICK.walkX(ux)*s, ss=s*(.9-.05*(i%3)); g+=fshade(xw,GY+(i%2)*8,ss)+stick(SKEL.walk(ux+i*.12),{x:xw,y:GY+(i%2)*8,s:ss,dir:'right',expr:'shock',look:[.6,-.4],hat:i%2?{kind:'cap',col:'#6a5a3c'}:'top',acc:{}}); }
  [[0,.6],[1,1.2],[2,1.8],[3,2.4]].forEach(([i,tt])=>{ const f=(lu-tt)%1.1; if(lu>tt&&f<.3) g+=FLASHY(180+i*220+((i*53)%90),420+((i*71)%60),sat(1-f/.3)*.6); });
  g=cam(c,g)+lab('100,000+ IN TWO DAYS',540,345,sat((u-6.4)/.25),{size:40});
  return fin(g,t); }
function sh8d(pu,u,t){ const k=sat(pu/1.0), z=1.0+.1*k, c={x:540,y:690,z};
  let g=gallery({patchOn:true,pegsOn:true})+panel(540,690,1.0);
  g=cam(c,g,720);
  return fin(g,t); }

const CUT_EP={1:[2.0],2:[2.75,4.45,6.15],3:[2.78,5.48],4:[2.91,4.9],5:[2.16,3.56,6.06,7.9],6:[2.55,5.65,7.25],7:[2.82],8:[1.85,3.85,5.75,7.65]};
const CUT_HOLD_EP=[];
const HOLD_OK_EP=[];
const SEQ=[1,2,3,4,5,6,7,8].map(n=>({from:n,r:[sh1,sh2,sh3,sh4,sh5,sh6,sh7,sh8][n-1],out:'cut'}));
SEQ.forEach((q,i)=>{ q.start=S(q.from); q.end=i+1<SEQ.length?S(SEQ[i+1].from):TOTAL; });
function overlays(t){ return mySubs(t); }
