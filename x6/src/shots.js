/* ============================== x6: Stage B test of the STICK RIG (40_stick.js). Not an episode.
   1 the Roy Sullivan teaser's opening, rebuilt in this engine   2 faces: every expression, front view   3 a punch exchange (profile)
   4 one figure turning through every view   5 identity by hat and props (walking, planted feet)   6 sprint + leap + land with dust
   7 two-shot talk on the plate   8 ink-burst out */
const COVER_T=1.0;
const PAPER=`<rect x="-200" y="-200" width="1480" height="2320" fill="#efe6d3"/>`;
const fin=(g,t,o)=>finish(g,t,{boil:0,paper:.18,vig:.55,...(o||{})});            // boil 0: stick figures stay still between moves
const label=(s,x,y)=>tag(s,x,y,34,'#fff3c4',INK,{k:1,rot:-2});
const plateBg=c=>{ paint(ctx=>PNT.plate(ctx,'ridge',{c,par:.35})); return ''; };
const GY=1580, HALO={col:'#f6cf93',a:.7,r:3};
const RANGER={hat:'campaign',acc:{}};

/* 1: runs from the tower, struck, stiff, smoking, deadpan blink */
function sh1(t){ const u=t-S(1), c={x:540,y:1000,z:1+.02*u}, H=.6, rate=1.4;
  const ux=Math.min(u,H)*rate, x=860-STICK.runX(ux)*240;
  const pose=u<H?SKEL.sprint(ux):SKEL.seq(u-H,[[0,'thrown','snap'],[.12,'stagger','snap'],[.24,'thrown','snap'],[.36,'stagger','out'],[.7,SKEL.P({hL:[.62,.05,-.55],hR:[.62,.05,-.55],gL:'splay',gR:'splay'})],[9,SKEL.P({hL:[.62,.05,-.55],hR:[.62,.05,-.55],gL:'splay',gR:'splay'})]]);
  const dir=u<H+.6?'left':(u<H+1.1?'ql':'front');
  const zap=u>H&&u<H+.4&&Math.floor((u-H)*15)%2===0;
  let g=plateBg(c)+stick(SKEL.idle(pose,u,u<H?0:.6),{x,y:GY,s:240,dir:u<H+.6?'left':u<H+1.1?'ql':'front',hat:'campaign',expr:u<H?'determined':u<H+.7?'shock':'tired',
    blink:(u>3.2&&u<3.32)?1:0,ink:zap?'#f3ede0':INK,paper:zap?INK:'#f3ede0',halo:HALO});
  g+=FX.strike(x,GY-420,u-H,{seed:3,w:16})+FX.flash(u-H,{a:.5});
  if(u>H+.3) g+=FX.smoke(x+6,GY-440,(u-H-.3)%2.2,70,{seed:Math.floor((u-H-.3)/2.2)+4,pal:FX.SMOKE})+FX.smoke(x-30,GY-30,u-H-.3,40,{seed:9,pal:FX.SMOKE,life:2.4});
  return fin(cam(c,g),t)+label('stick() teaser rebuild',540,330); }

/* 2: faces */
function sh2(t){ const u=t-S(2); const ex=Object.keys(STICK.EXS); let g=PAPER;
  ex.forEach((e,i)=>{ const cx=200+(i%3)*340, cy=520+Math.floor(i/3)*330, id='fc'+i, s=900;
    g+=`<clipPath id="${id}"><rect x="${cx-150}" y="${cy-150}" width="300" height="300" rx="24"/></clipPath><rect x="${cx-150}" y="${cy-150}" width="300" height="300" rx="24" fill="#f7f0e0" stroke="${INK}" stroke-width="4"/>`;
    g+=`<g clip-path="url(#${id})">`+stick(SKEL.idle('stand',u,1,i),{x:cx,y:cy+1.52*s,s,dir:'front',expr:e,look:[Math.sin(u*1.3+i)*.7,0],blink:((u+i*.7)%3.1)<.12?1:0})+`</g>`+label(e,cx,cy+175); });
  return fin(g,t)+label('expressions (front)',540,330); }

/* 3: punch exchange, profile, camera pushes in on the hit */
function sh3(t){ const u=(t-S(3))%3.2, c={x:540,y:1000,z:1+.12*Math.min(1,Math.max(0,(u-.6)/.4))};
  const a=SKEL.seq(u,[[0,'guard'],[.5,'punch_wind','io'],[.75,'punch_hit','out'],[1.1,'punch_follow','io'],[2.2,'guard']]);
  const b=SKEL.seq(u,[[0,'guard'],[.74,'guard','snap'],[.86,'stagger','out'],[1.6,'knees','io'],[2.8,'guard']]);
  let g=PAPER+`<path d="M-200 1160H1280" stroke="${INK}" stroke-width="5"/>`;
  g+=stick(SKEL.idle(b,u,.5,3),{x:640,y:1160,s:300,dir:'left',hat:'bowler',expr:u>.8&&u<2.4?'shock':'determined'});
  g+=stick(SKEL.idle(a,u,.5),{x:400,y:1160,s:300,dir:'right',hat:'campaign',expr:'angry'});
  g+=FX.smoke(735,770,u-.76,55,{seed:2,pal:FX.LIGHT,life:.55,rise:.2});
  return fin(cam(c,g),t)+label('SKEL.seq + stick()',540,330); }

/* 4: a turn through every view */
function sh4(t){ const u=t-S(4); let g=PAPER+`<ellipse cx="540" cy="1200" rx="170" ry="22" fill="#000" opacity=".15"/>`;
  g+=stick(SKEL.idle('contra',u),{x:540,y:1200,s:380,dir:-Math.PI/2+u*.9,hat:'top',acc:{bowtie:'#b4161c'},expr:'smug',look:[0,0]});
  return fin(g,t)+label('dir = any angle',540,330); }

/* 5: identity by props, all walking with planted feet */
function sh5(t){ const u=t-S(5); let g=PAPER+`<path d="M-200 1160H1280" stroke="${INK}" stroke-width="5"/>`;
  const cast=[['JOHN',{hat:null,acc:{beard:'#e8e4da',glasses:1,tie:'#e8e4da'},expr:'smug'},0],['WILL',{hat:'bowler',acc:{mus:'#cfc8bc',glasses:1,tie:'#2c3e6a'},expr:'determined'},.33],
    ['ELLA',{hat:null,acc:{bun:1,skirt:'#6a2e4a'},expr:'happy'},.66]];
  cast.forEach(([n,o,ph],i)=>{ const w=u*.9+ph, x=((STICK.walkX(w)*240+i*420)%1500)-220; g+=stick(SKEL.walk(w),{x,y:1160,s:240,dir:'right',...o})+label(n,x,1210); });
  return fin(g,t)+label('hats + props, planted walk',540,330); }

/* 6: sprint, leap, land, dust */
function sh6(t){ const u=t-S(6); const T0=.9, rate=1.2;
  const ux=Math.min(u,T0)*rate, x0=-100+STICK.runX(ux)*230;
  const pose=u<T0?SKEL.sprint(ux):SKEL.seq(u-T0,[[0,'leap','out'],[.45,'land','snap'],[1.2,'stand','io'],[4,'stand']]);
  const x=u<T0?x0:x0+Math.min(u-T0,.45)*600, y=1160-(u>T0&&u<T0+.45?Math.sin((u-T0)/.45*Math.PI)*220:0);
  let g=PAPER+`<path d="M-200 1160H1280" stroke="${INK}" stroke-width="5"/>`+stick(pose,{x,y,s:230,dir:'right',hat:'cap',expr:u<T0+.45?'determined':'happy'});
  g+=FX.smoke(x-90,1150,u-T0-.45,80,{seed:5,pal:FX.DUST,drift:-140,rise:.5})+FX.smoke(x+90,1150,u-T0-.45,80,{seed:6,pal:FX.DUST,drift:140,rise:.5});
  return fin(g,t)+label('planted sprint, leap, land',540,330); }

/* 7: two-shot on the plate */
function sh7(t){ const u=t-S(7), c={x:540+u*8,y:1000,z:1.05+u*.01};
  const tA=Math.floor(u/1.4)%2===0;
  let g=plateBg(c)+stick(SKEL.idle(tA?'contra':'pockets',u,1,1),{x:360,y:GY,s:250,dir:'qr',hat:'campaign',expr:tA?'happy':'neutral',look:[.6,0],halo:HALO});
  g+=stick(SKEL.idle(tA?'pockets':'headhands',u,1,2),{x:720,y:GY,s:250,dir:'ql',hat:'boater',acc:{bun:1,skirt:'#6a2e4a'},expr:tA?'neutral':'shock',look:[-.6,0],halo:HALO});
  return fin(cam(c,g),t)+label('three-quarter views + halo',540,330); }

/* 8: ink burst out */
function sh8(t){ const u=t-S(8), c={x:540,y:1000,z:1.05}; let g=plateBg(c)+stick(SKEL.idle('contra',u),{x:540,y:GY,s:260,dir:'front',hat:'campaign',expr:'smug',halo:HALO});
  const k=Math.max(0,(u-1.2)/1.6); if(k>0) g+=FX.inkBurst(540,1250,1600*Math.min(1,k*1.3),Math.min(1,k),{seed:11});
  return fin(cam(c,g),t); }

const CUT_EP={}; const CUT_HOLD_EP=[]; const HOLD_OK_EP=[];
const SEQ=[1,2,3,4,5,6,7,8].map(n=>({from:n,r:[sh1,sh2,sh3,sh4,sh5,sh6,sh7,sh8][n-1],out:'cut'}));
SEQ.forEach((q,i)=>{ q.start=S(q.from); q.end=i+1<SEQ.length?S(SEQ[i+1].from):TOTAL; });
function overlays(t){ return ''; }
