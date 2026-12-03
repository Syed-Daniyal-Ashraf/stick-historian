/* ============================== x5: Stage B test of the don-film port (not an episode)
   1 pose gallery (24_skel.js library poses on the toon rig)   2 sprint + walk cycles   3 a fight from SKEL.seq + act()
   4 lightning (35_fx.js)   5 ink-burst transition   6 drawn smoke   7 gouache plate (engine/tools/gouache.py)   8 everything */
const COVER_T=1.0;
const PAPER=`<rect x="-200" y="-200" width="1480" height="2320" fill="#efe6d3"/>`;
const fin=(g,t,o)=>finish(g,t,{boil:2.2,paper:.22,vig:.6,...(o||{})});
const label=(s,x,y)=>tag(s,x,y,34,'#fff3c4',INK,{k:1,rot:-2});

function sh1(t){ const u=t-S(1); const names=['guard','punch_hit','kick','leap','land','kneel','duck','stagger','headhands'];
  let g=PAPER; names.forEach((n,i)=>{ const x=200+(i%3)*340, y=560+Math.floor(i/3)*330;
    g+=toon('ranger',x,y,.62,1,skelToon(SKEL.idle(n,u,1,i)),t,i)+label(n,x,y+50); });
  return fin(g,t); }
function sh2(t){ const u=t-S(2); let g=PAPER+`<path d="M-50 1000H1130" stroke="${INK}" stroke-width="6"/>`;
  const x=((u*620)%1500)-200; g+=toon('ranger',x,1000,1.0,1,skelToon(SKEL.sprint(u*1.55),{expr:'shock'}),t,1)+label('SKEL.sprint',540,350);
  const x2=((u*150)%1400)-150; g+=toon('boxer',x2,640,.7,1,skelToon(SKEL.walk(u*.85)),t,2)+label('SKEL.walk',540,700);
  return fin(g,t); }
function sh3(t){ const u=(t-S(3))%3.2; let g=PAPER+`<path d="M-50 1060H1130" stroke="${INK}" stroke-width="6"/>`;
  const a=SKEL.seq(u,[[0,'guard'],[.5,'punch_wind','snap'],[.75,'punch_hit','out'],[1.1,'punch_follow'],[2.0,'guard']]);
  const b=SKEL.seq(u,[[0,'guard'],[.78,'guard','snap'],[.9,'stagger','out'],[1.6,'knees'],[2.6,'guard']]);
  g+=toon('boxer',650,1060,1.05,-1,skelToon(SKEL.idle(b,u,.6,3),{expr:u>.8&&u<2.3?'shock':'determined'}),t,4);
  g+=toon('ranger',330,1060,1.05,1,skelToon(SKEL.idle(a,u,.6),{expr:'angry'}),t,5)+label('SKEL.seq + skelToon',540,350);
  return fin(g,t); }
/* the ridge plate: x5/plates/ridge.jpg is the gouache repaint of GUIDE() (flat colours).  Remake it with
   node engine/tools/still.js x5 40 /tmp/guide.png  (renders GUIDE while no plate exists)  then
   python3 engine/tools/gouache.py /tmp/guide.png x5/plates/ridge.jpg --regions 8 --flow .18 */
const HAS_PLATE=typeof PLATE_SRC!=='undefined'&&!!PLATE_SRC.ridge;
function GUIDE(){ const ridge=(y,a,f,ph)=>{ let d=`M-60 1980L-60 ${y}`; for(let x=-60;x<=1140;x+=20) d+=`L${x} ${N(y-a*(.5+.5*Math.sin(x*f+ph))*(.6+.4*Math.sin(x*f*2.3+ph*1.7)))}`; return d+'L1140 1980Z'; };
  return `<defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151327"/><stop offset=".3" stop-color="#2b2546"/><stop offset=".5" stop-color="#5a4466"/><stop offset=".6" stop-color="#c0714f"/><stop offset=".66" stop-color="#f0b870"/></linearGradient></defs>`
    +`<rect x="-60" y="-60" width="1200" height="2040" fill="url(#gsky)"/><path d="${ridge(1230,170,.006,1)}" fill="#56496a"/><path d="${ridge(1330,190,.0052,2.4)}" fill="#3a334f"/>`
    +`<path d="${ridge(1450,150,.0045,4.1)}" fill="#262338"/><path d="${ridge(1560,60,.003,.5)}" fill="#15141d"/>`; }
const plateBg=(c,t)=>{ if(HAS_PLATE) paint(ctx=>PNT.plate(ctx,'ridge',{c,par:.35})); return HAS_PLATE?'':GUIDE(); };
const GY=1580;   // ground line on the ridge plate

/* 4 lightning: walks, is struck twice; the second time he stays down */
function sh4(t){ const u=t-S(4), c={x:540,y:960,z:1}; const H1=1.3, H2=4.0;
  const pose=SKEL.seq(u,[[0,SKEL.walk(u*.9)],[H1,'thrown','snap'],[H1+.35,'stagger','out'],[H1+1.2,'stand'],[H2,'thrown','snap'],[H2+.4,'knees','out'],[7.5,'knees']]);
  const x=u<H1?250+u*120:250+H1*120;
  let g=plateBg(c,t)+toon('ranger',x,GY,1.0,1,skelToon(u<H1?SKEL.walk(u*.9):SKEL.idle(pose,u,.5),{expr:u<H1?'neutral':'shock'}),t,1);
  for(const [k,h] of [[1,H1],[2,H2]]) if(u>h+.1) g+=FX.smoke(x+10,GY-370,u-h-.1,90,{seed:k*7,pal:FX.SMOKE});
  g+=FX.strike(x+10,GY-330,u-H1,{seed:3})+FX.strike(x+10,GY-330,u-H2,{seed:8,w:20})+FX.flash(u-H1)+FX.flash(u-H2,{a:.55});
  return fin(cam(c,g),t)+label('FX.strike + FX.smoke',540,330); }
/* 5 ink burst into a paper card */
function sh5(t){ const u=t-S(5), c={x:540,y:960,z:1}; let g=plateBg(c,t)+toon('ranger',540,GY,1.0,1,skelToon(SKEL.idle('contra',u),{expr:'happy'}),t,2);
  const k=Math.min(1,Math.max(0,(u-.8)/1.6));
  if(k>0) g+=FX.inkBurst(560,1150,1550*Math.min(1,k*1.4),k,{seed:4});
  if(u>2.6) g+=PAPER+ttl('the ink burst',540,900,96,INK,{k:Math.min(1,(u-2.6)*3)});
  return fin(cam(c,g),t)+label('FX.inkBurst',540,330); }
/* 6 dust and smoke: a leap, a landing, dust thrown both ways */
function sh6(t){ const u=t-S(6), c={x:540,y:960,z:1}; const L=1.3;
  const pose=SKEL.seq(u,[[0,'guard'],[.6,'kick_wind','snap'],[.8,'leap','out'],[L,'land','snap'],[L+.6,'guard'],[4,'guard']]);
  const y=GY-(u>.8&&u<L?Math.sin((u-.8)/(L-.8)*Math.PI)*260:0);
  let g=PAPER+`<path d="M-60 ${GY}H1140" stroke="${INK}" stroke-width="6"/>`+toon('boxer',540,y,1.0,1,skelToon(pose,{expr:'determined'}),t,3);
  g+=FX.smoke(430,GY-20,u-L,110,{seed:5,pal:FX.DUST,drift:-160,rise:.5})+FX.smoke(650,GY-20,u-L,110,{seed:6,pal:FX.DUST,drift:160,rise:.5});
  return fin(cam(c,g),t)+label('SKEL.seq + FX.smoke(DUST)',540,330); }
/* 7 the gouache plate under the rig, with a slow push */
function sh7(t){ const u=t-S(7), c={x:540+u*10,y:960,z:1+u*.012};
  if(!HAS_PLATE) return GUIDE();
  const g=plateBg(c,t)+toon('ranger',470,GY,1.05,1,skelToon(SKEL.idle('pockets',u),{expr:'neutral',look:[2,0]}),t,4);
  return fin(cam(c,g),t)+label('gouache.py plate + PNT.plate',540,330); }
/* 8 all together */
function sh8(t){ const u=t-S(8), c={x:540,y:960,z:1.05}, H=1.6;
  const x=u<H?120+u*260:120+H*260;
  const pose=u<H?SKEL.sprint(u*1.6):SKEL.seq(u-H,[[0,'thrown'],[.4,'land','out'],[1.2,'knees'],[5,'knees']]);
  let g=plateBg(c,t)+toon('ranger',x,GY,1.0,1,skelToon(pose,{expr:u<H?'shock':'tired'}),t,5);
  if(u>H) g+=FX.smoke(x,GY-330,u-H-.1,95,{seed:9})+FX.smoke(x+20,GY-10,u-H,70,{seed:10,pal:FX.DUST,drift:90,rise:.4});
  g+=FX.strike(x,GY-330,u-H,{seed:12,w:22})+FX.flash(u-H,{a:.5});
  const k=Math.max(0,(u-4.4)/1.2); if(k>0) g+=FX.inkBurst(x,GY-200,1600*Math.min(1,k*1.3),Math.min(1,k),{seed:11});
  return fin(cam(c,g),t); }
const CUT_EP={}; const CUT_HOLD_EP=[]; const HOLD_OK_EP=[];
const SEQ=[1,2,3,4,5,6,7,8].map(n=>({from:n,r:[sh1,sh2,sh3,sh4,sh5,sh6,sh7,sh8][n-1],out:'cut'}));
SEQ.forEach((q,i)=>{ q.start=S(q.from); q.end=i+1<SEQ.length?S(SEQ[i+1].from):TOTAL; });
function overlays(t){ return ''; }
