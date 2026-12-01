/* ============================== shots: The Kellogg Brothers (kb/) - STAGE C build, POLISHED LOOK
   Picture sits in y 290-1040, big captions below (letters y 1050-1175). Every narrated shot is split by CUT_EP (end of file) into
   sub-shots (part(n,u) -> {i,pu}); each sub-shot is its own function. paint() = canvas under the SVG, SVG on top.
   Every shot calls setLight() first; props go through polish(); real actions use act() (not tween()); squash()/wobble() on impacts.
   Narration timings: kb/vo/timing.json (aligned). Brief: kb/brief.md. */
const COVER_T=1.0;
const LK={lx:-1,ly:-1.2,rim:'#ffe2a8',wall:[34,7,.2]};
const lit0=o=>setLight({...LK,...(o||{})});
/* clamp hand/foot targets to the rig's real reach (shoulder 100 up the spine, arm 114; hip leg 128) so verify.js sees no misses */
function clampT(h,o,mx){ const dx=h[0]-o[0], dy=h[1]-o[1], d=Math.hypot(dx,dy); return d>mx?[o[0]+dx/d*mx,o[1]+dy/d*mx]:h; }
function toonC(who,x,y,s,dir,p,t,seed){ const l=rad(p.lean||0), hip=[p.hx||0,-122+(p.hy||0)], sh=[hip[0]+Math.sin(l)*100,hip[1]-Math.cos(l)*100+2], q={...p};
  if(q.hF) q.hF=clampT(q.hF,sh,111); if(q.hB) q.hB=clampT(q.hB,sh,111); if(q.fF) q.fF=clampT(q.fF,hip,124); if(q.fB) q.fB=clampT(q.fB,hip,124);
  return toon(who,x,y,s,dir,q,t,seed); }
const SKP={stand:full({}),
  pull:full({lean:-15,tilt:-5,hF:[60,-150],hB:[52,-124],handF:'open',handB:'open',expr:'angry',fF:[34,0],fB:[-26,0]}),
  stagger:full({lean:-24,tilt:-9,hF:[70,-200],hB:[40,-210],handF:'open',handB:'open',expr:'shock',fF:[44,0],fB:[-34,0]}),
  smug:full({lean:-3,tilt:-4,hF:[56,-160],hB:[40,-156],handF:'fist',handB:'fist',expr:'smug',look:[4,0]}),
  sad:full({lean:4,tilt:7,hF:[84,-176],hB:[-8,-116],handF:'hold',expr:'sad',look:[6,5]}),
  deadpan:full({lean:0,hF:[40,-120],hB:[-8,-116],expr:'bored'})};

/* ---------- 1 HOOK ---------- */
function sh1(t){ const u=t-S(1), P=part(1,u); return [sh1a,sh1b,sh1c][P.i](P.pu,u,t); }
/* 1a FIRST FRAME: the tug of war. John (white) hugs K-E-L-L, Will (dark) hugs O-G-G, the gap between the halves stretches. */
function sh1a(pu,u,t){ const c={x:540,y:960,z:1+.025*pu}; lit0();
  paint(ctx=>{ ctx.save(); camCtx(ctx,c); paintStreet(ctx,t); ctx.restore(); });
  const gap=lerp(8,76,seg(pu,.1,2.7,E.io))+Math.sin(pu*9)*3, LW=82, LH=190, SP=84, x0=250;
  const LX=i=>x0+LW/2+i*SP+(i<4?-gap/2:gap/2), word='KELLOGG';
  const sw=Math.sin(pu*8), Jx=x0-gap/2-42-2*sw, Wx=x0+7*SP+gap/2+42+2*sw;
  let g=shadowE(540,GY,430,.2);
  // wood splinters bridging the gap (the word is being torn in two)
  const gx0=LX(3)+LW/2, gx1=LX(4)-LW/2; for(let i=0;i<4;i++){ const y=GY-30-i*46; g+=`<path d="M${N(gx0)} ${N(y)}L${N((gx0+gx1)/2+(i%2?5:-5))} ${N(y-8)}L${N(gx1)} ${N(y)}" stroke="#a06a34" stroke-width="${N(Math.max(2,9-gap*.09))}" fill="none" stroke-linecap="round"/>`; }
  let L=''; for(let i=0;i<7;i++) L+=bigLetter(word[i],LX(i),GY,LW,LH,{rot:(i<4?-1:1)*(Math.sin(pu*8+i)*1.2+gap*.02)});
  g+=polish(L,'prop');
  const jh=reachW(Jx,GY,1.05,1,[LX(0)-LW/2+10,GY-118]), jb=[jh[0]*.8,jh[1]-26];
  const wh=reachW(Wx,GY,1.18,-1,[LX(6)+LW/2-10,GY-128]), wb=[wh[0]*.8,wh[1]-26];
  const skid=Math.sin(pu*8)*10;
  g+=toonC('jh',Jx,GY,1.05,1,{...SKP.pull,lean:-15+3*sw,hF:jh,hB:jb,fF:[34+skid,0],fB:[-26-skid,0],handF:'fist',handB:'fist',expr:'angry'},t,1);
  g+=toonC('will',Wx,GY,1.18,-1,{...SKP.pull,lean:-15-3*sw,hF:wh,hB:wb,fF:[34-skid,0],fB:[-26+skid,0],handF:'fist',handB:'fist',expr:'angry',look:[3,0]},t,2);
  for(let i=0;i<6;i++){ const t0=.15+i*.42; g+=puff(Jx-50,GY,pu,t0,1,'#e8d8b4')+puff(Wx+50,GY,pu,t0+.2,1.1,'#e8d8b4'); }
  return fin(cam(c,g)+tag('BROTHER vs BROTHER',540,376,64,MARI,INK,{k:1,rot:-2}),t,{grade:['#ffd89a',.08]}); }
/* 1b: medium push-in on the strain; the L next to the gap cracks (squash/wobble), both faces furious */
function sh1b(pu,u,t){ const z=lerp(1,1.04,seg(pu,0,2.2,E.io)), c={x:540,y:830,z}; lit0({ly:-1});
  paint(ctx=>{ ctx.save(); camCtx(ctx,{x:540,y:830,z:z*1.02},830); paintStreet(ctx,t); ctx.restore(); });
  const gx=lerp(4,20,seg(pu,0,1.1,E.io))+seg(pu,1.15,1.6,E.o)*14, ck=seg(pu,1.15,1.6,E.o), LW=112, LH=225, Y=1030;
  const wob2=wobble(pu-1.15,.05,8,9);
  const x1=300-gx, x2=416-gx, x3=664+gx, x4=780+gx;
  let L=bigLetter('L',x1,Y,LW,LH,{rot:-1+Math.sin(pu*9)*1.2})+bigLetter('L',x2,Y,LW,LH,{rot:-2+wob2*30,crack:ck,sq:wob2*.5})+bigLetter('O',x3,Y,LW,LH,{rot:2+Math.sin(pu*9)*1.2+ck*4})+bigLetter('G',x4,Y,LW,LH,{rot:1+Math.sin(pu*9+1)*1.2});
  let g=shadowE(560,Y,380,.22)+polish(L,'prop');
  const Jx=x1-LW/2-30-ck*4, Wx=x4+LW/2+30+ck*4, s1=1.15, s2=1.22;
  const jT=reachW(Jx,Y,s1,1,[x1-LW/2+8,Y-150]), wT=reachW(Wx,Y,s2,-1,[x4+LW/2-8,Y-170]);
  const sw=Math.sin(pu*9), JP=full({...SKP.pull,lean:-7+2*sw,hF:jT,hB:[jT[0]*.8,jT[1]-26],fF:[36,0],fB:[-28,0],expr:'angry',handF:'fist',handB:'fist'});
  const WP=full({...SKP.pull,lean:-7-2*sw,hF:wT,hB:[wT[0]*.8,wT[1]-26],fF:[36,0],fB:[-28,0],expr:'angry',handF:'fist',handB:'fist',look:[2,0]});
  const JS=full({...JP,lean:-14,tilt:-8,expr:'angry',fF:[50,0],fB:[-40,0]}), WS=full({...WP,lean:-14,tilt:-8,fF:[50,0],fB:[-40,0]});
  g+=toonC('jh',Jx,Y,s1,1,act(u,1.15,JP,JS,{ant:.1,antAmt:.1}),t,1)+toonC('will',Wx,Y,s2,-1,act(u,1.17,WP,WS,{ant:.1,antAmt:.1}),t,2);
  g+=bits(x2+10,Y-LH*.5,pu,1.15,{n:12,col:'#c28a4a',sp:420,seed:3})+impact(x2,Y-LH*.5,seg(pu,1.15,1.4,E.lin),1.2);
  g+=sweatDrops(Jx+30,Y-s1*330,pu,3,1)+sweatDrops(Wx-30,Y-s2*345,pu+.4,3,1);
  return fin(jolt(shakeV(pu,1.15,14,.4),cam(c,g,830)),t,{grade:['#ffd89a',.08]}); }
/* 1c: snap reveal. John is left holding a tiny strip; a ruler slides in under it. Will walks off with the big letters. */
function sh1c(pu,u,t){ const c={x:540,y:830,z:lerp(1.12,1.2,seg(pu,0,2.5,E.io))}; lit0();
  paint(ctx=>{ ctx.save(); camCtx(ctx,{x:540,y:830,z:c.z*1.02},830); paintStreet(ctx,t); ctx.restore(); });
  const Y=1030, Jx=300, s1=1.5;
  const strip={svg:polish(`<g><rect x="-6" y="-17" width="156" height="30" rx="3" ${st('#d8b27a',4)}/><text x="72" y="4" text-anchor="middle" font-family="Baloo, sans-serif" font-weight="700" font-size="17" fill="${INK}">Kellogg</text></g>`,'prop'),rot:0};
  const A=SKP.stagger, B=full({...SKP.sad,hF:[82,-178],holdF:strip,handF:'hold',lean:5,tilt:8,look:[7,6]});
  let g=shadowE(560,Y,420,.2);
  // the big letters, carried off by Will
  const wx=lerp(900,1010,seg(pu,.2,2.2,E.lin)), sm=wobble(pu-.3,.03,3,4);
  let L=''; 'KEL'.split('').forEach((ch,i)=>L+=bigLetter(ch,wx-170-i*60,Y,92,200,{rot:-14+i*9+sm*40}));
  g+=polish(L,'prop');
  g+=toonC('will',wx,Y,1.15,-1,full({...SKP.smug,lean:-2+Math.sin(pu*7)*1.5,fF:[22+Math.sin(pu*7)*10,0],fB:[-14-Math.sin(pu*7)*10,0]}),t,2);
  g+=toonC('jh',Jx,Y,s1,1,act(u,.15,A,B,{ant:.08}),t,1);
  // the ruler slides in under the strip
  const rk=seg(pu,1.05,1.5,E.o), rx=lerp(1300,Jx+s1*84+40,rk), ry=Y-s1*178+52;
  g+=`<g transform="translate(${N(rx)} ${N(ry)}) rotate(-1)">${polish(RULER(300),'prop')}</g>`+impact(Jx+s1*84+40,ry,seg(pu,1.45,1.7,E.lin),.5);
  return fin(cam(c,g,830)+tag('¾ INCH',560,372,76,'#fff3c4',INK,{k:seg(pu,1.4,1.62,E.back),rot:-3}),t,{grade:['#ffd89a',.08]}); }

/* ---------- 2 THE SAN ---------- */
function sh2(t){ const u=t-S(2), P=part(2,u); return [sh2a,sh2b,sh2c,sh2d,sh2e][P.i](P.pu,u,t); }
function sh2a(pu,u,t){ const c={x:540+10*pu,y:960,z:1.02}; lit0({ly:-1.4,rim:'#fff1cc'});
  paint(ctx=>{ ctx.save(); camCtx(ctx,c); paintSan(ctx,t); ctx.restore(); });
  const w=strut(pu,60,690,.15,2.9,1.12,86,.5);
  let g='';
  [[110,830,.55,1],[985,850,.55,-1],[900,790,.45,-1]].forEach(([x,y,s,d],i)=>{ g+=toonC(['pat1','pat2','nurse'][i],x,y+60,s,d,full({lean:Math.sin(t*.8+i)*2,hF:[30,-120],hB:[-8,-116],expr:'happy',...(i===1?{hF:[44,-170+Math.sin(t*3)*10],handF:'open'}:{})}),t,10+i,{}); });
  g+=toonC('jh',w.x,GY+30,1.12,1,full({...w.p,expr:'happy'}),t,1);
  return fin(cam(c,g)+tag('BATTLE CREEK, MICHIGAN',540,362,50,'#fff3c4',INK,{k:seg(pu,.1,.35,E.back),rot:-2}),t,{grade:['#fff0c0',.08]}); }
/* 2b: Will runs the place: papers slide in from the right and he signs them without looking up */
function sh2b(pu,u,t){ const c={x:540,y:960,z:1+.03*pu}; lit0({lx:1,ly:-1,rim:'#ffe2b0'});
  paint(ctx=>paintRoom(ctx,t,{key:'office',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',win:[640,300,260,340,'#cfe2ea','#fff0c8'],lamp:[250,560,520],warm:.6}));
  const stack=Math.floor(pu*3.2), desk=`<g><rect x="60" y="800" width="900" height="34" rx="6" ${st('#9a6a3c',6)}/><rect x="90" y="834" width="840" height="300" ${st('#7a4a28',6)}/><rect x="130" y="870" width="260" height="110" rx="6" fill="none" stroke="#4a2a14" stroke-width="5"/></g>`;
  let g=desk+polish(fileStack(800,800,Math.min(8,3+stack),1.1,3,.8),'prop')+polish(fileStack(250,800,Math.max(1,8-stack),.9,5,.5),'prop');
  const sc=Math.sin(pu*22)*8, hand=[78+sc,-122+Math.abs(sc)*.6];
  const sheetK=(pu*3.2)%1; g+=`<g transform="translate(${N(lerp(900,540,E.o(sat(sheetK*1.6))))} 792) rotate(${N(-4*(1-sheetK))})"><rect x="-70" y="-6" width="140" height="10" fill="#fbf6ea" stroke="${INK}" stroke-width="3"/></g>`;
  g+=toonC('will',470,1000,1.15,1,full({hy:46,fF:[88,0],fB:[64,0],lean:6,tilt:5,hF:hand,hB:[56,-108],handF:'hold',holdF:{svg:PENCIL,rot:70},expr:'bored',look:[6,5]}),t,2);
  g+=`<g opacity=".95">${paperStorm(pu,[560,420,500,200],4,2,300)}</g>`;
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }
/* 2c: tracking shot: John pedals, Will jogs beside him taking notes; the world scrolls behind them */
function sh2c(pu,u,t){ const sp=520, scroll=pu*sp, c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>{ drawBaked(ctx,baked('sanroll',x=>{ PNT.sky(x,{top:'#86b4da',mid:'#cfe2ea',bot:'#fbf0d4',midAt:.6,y1:760,sun:[820,240,60,'#fff6dc'],halo:.6}); const g=x.createLinearGradient(0,760,0,1960); g.addColorStop(0,'#86b45f'); g.addColorStop(1,'#4f7f3a'); x.fillStyle=g; x.fillRect(-20,760,1120,1300); x.fillStyle='#d9cba4'; x.fillRect(-20,990,1120,150); }));
    const tree=(X,Y,s)=>{ ctx.fillStyle='#5a3a22'; ctx.fillRect(X-10*s,Y-120*s,20*s,120*s); ctx.fillStyle='#4f8a3a'; ctx.beginPath(); ctx.arc(X,Y-170*s,90*s,0,7); ctx.arc(X-60*s,Y-130*s,60*s,0,7); ctx.arc(X+60*s,Y-130*s,60*s,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(X-24*s,Y-196*s,40*s,0,7); ctx.fill(); };
    for(let i=-1;i<5;i++){ const X=((i*330-scroll*.25)%1650+1650)%1650-200; tree(X,780,.7); }                        // far trees, slow
    ctx.fillStyle='#e8e0cc'; for(let i=0;i<20;i++){ const X=((i*130-scroll*.6)%2600+2600)%2600-200; ctx.fillRect(X,900,10,70); } ctx.fillRect(-20,918,1120,10);   // fence
    for(let i=-1;i<5;i++){ const X=((i*420-scroll)%2100+2100)%2100-250; tree(X,1130,1.1); }                               // near trees, fast
    for(let i=0;i<14;i++){ const X=((i*170-scroll*1.3)%2380+2380)%2380-200; ctx.fillStyle='rgba(60,90,40,.35)'; ctx.fillRect(X,1100+rnd(i)*50,90,6); } });
  const ph=pu*16, pw=Math.sin(pu*3)*3;
  let g=bike(560,900+Math.sin(pu*30)*1.5,1.02,ph*1.3,{});
  g+=toonC('jh',560+25*1.0,900+22*1.02,.98,1,full({lean:22,tilt:-4,hF:[96,-128],hB:[88,-132],handF:'fist',handB:'fist',fF:[10+Math.cos(ph*1.3)*24,-26+Math.sin(ph*1.3)*24],fB:[10-Math.cos(ph*1.3)*24,-26-Math.sin(ph*1.3)*24],hy:0,expr:'happy',look:[6,0]}),t,1);
  // Will runs on the ground beside the bike, notebook in one hand, pencil racing in the other
  const rp=pu*11, wb=Math.abs(Math.sin(rp))*8, sc=Math.sin(pu*40)*5;
  g+=toonC('will',330,1030,1.1,1,full({lean:14,tilt:6,hy:-wb*.6,hF:[66+sc,-160+Math.abs(sc)],hB:[48,-140],handF:'hold',handB:'hold',holdB:{svg:NOTEBOOK,rot:-20},holdF:{svg:PENCIL,rot:30},fF:[24+Math.sin(rp)*20,-Math.max(0,Math.cos(rp))*30],fB:[-14-Math.sin(rp)*20,-Math.max(0,-Math.cos(rp))*30],expr:'determined',look:[4,4]}),t,2);
  g+=polish(paperStorm(pu,[100,380,500,500],7,4,260),'prop')+shadowE(430,1040,280,.18);
  return fin(g,t,{grade:['#fff0c0',.08]}); }
/* 2d: close on Will, pencil racing, sweat flying, still running */
function sh2d(pu,u,t){ const c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>{ drawBaked(ctx,baked('sanroll',()=>{})); ctx.fillStyle='#86b4da'; ctx.fillRect(0,0,1080,1920); const g=ctx.createLinearGradient(0,0,0,1920); g.addColorStop(0,'#9cc4e4'); g.addColorStop(.5,'#d8e8cc'); g.addColorStop(1,'#8ab464'); ctx.fillStyle=g; ctx.fillRect(0,0,1080,1920); });
  let g=''; for(let i=0;i<9;i++){ const x=((i*260-pu*1900)%2340+2340)%2340-400, y=320+i*86; g+=`<path d="M${N(x)} ${y}h${150+(i%3)*80}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>`; }
  const rp=pu*12, bob=Math.sin(rp*2)*10, sc=Math.sin(pu*46)*9;
  g+=toonC('will',470,1560,2.3,1,full({lean:10,tilt:6,hy:bob*.3,hF:[74+sc,-188],hB:[52,-166],handF:'hold',handB:'hold',holdB:{svg:NOTEBOOK,rot:-10},holdF:{svg:PENCIL,rot:20},expr:'determined',look:[5,4],fF:[24,0],fB:[-14,0],noShadow:true}),t,2);
  g+=sweatDrops(720,640,pu,4,1.8)+`<g transform="translate(790 880) scale(1.6)">${paperSheet(0,0,pu*260,.6)}</g>`+paperSheet(900,500+Math.sin(pu*9)*20,-pu*200,.7);
  return fin(g,t,{grade:['#fff0c0',.06]}); }
/* 2e (TAG): Will flops onto a bench, notebook on his face; John rings his bell off-screen right */
function sh2e(pu,u,t){ const c={x:540-12*pu,y:960,z:1+.06*pu}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>{ ctx.save(); camCtx(ctx,c); paintSan(ctx,t,{h:640,lawnY:760}); ctx.restore(); });
  const flop=seg(pu,.35,.9,E.o), sit=full({hy:56,fF:[90,0],fB:[70,0],lean:0,hF:[68,-112],hB:[54,-110],expr:'tired',look:[4,3],handF:'open'});
  const WX=470, WY=960, ws=1.2;
  const nbT=reachW(WX,WY+4,ws,1,[WX-12,WY-300*ws*.95]);
  const flopP=full({hy:60,fF:[96,0],fB:[76,0],lean:-30,tilt:-26,hF:[8,-196],hB:[-20,-150],handF:'flat',handB:'open',holdF:{svg:NOTEBOOK,rot:-90},expr:'tired',look:[0,-2]});
  let g=bench(470,1010,1.25)+toonC('will',WX,WY+16,ws,1,act(u,.35,sit,flopP,{ant:.14,antAmt:.1}),t,2);
  g=polish(bench(470,1010,1.25),'prop')+toonC('will',WX,WY+16,ws,1,act(u,.35,sit,flopP,{ant:.14,antAmt:.1}),t,2);
  const bk=seg(pu,.95,1.2,E.back), ring=Math.sin(Math.PI*seg(pu,1.0,1.9,E.lin));
  g+=puff(WX,1010,pu,.5,1.3)+`<g transform="translate(1080 880)">${bike(0,0,1.15,0.3,{bell:ring})}</g>`;
  g+=`<g transform="translate(${N(980+Math.sin(pu*40)*4)} 700)" opacity="${N(ring)}"><path d="M-30 -10Q0 -40 30 -10L26 20H-26Z" ${st('#d8c25a',4)}/><circle cy="26" r="7" fill="${INK}"/></g>`;
  return fin(cam(c,g),t,{grade:['#fff0c0',.08]}); }

/* ---------- 3 THE FLAKES ---------- */
function sh3(t){ const u=t-S(3), P=part(3,u); return [sh3a,sh3b,sh3c][P.i](P.pu,u,t); }
function kTable(){ return `<rect x="150" y="860" width="780" height="30" rx="6" ${st('#9a6a3c',6)}/><rect x="190" y="890" width="700" height="260" ${st('#7a4a28',6)}/>`; }
function sh3a(pu,u,t){ const c={x:540,y:960,z:1+.03*pu}; lit0({lx:1,ly:-1,rim:'#a8c0ff',wall:[10,14,.35]});
  const k=sat(pu/3);
  paint(ctx=>paintKitchen(ctx,t,{dawn:E.io(k)*.9}));
  let g=polish(kTable(),'prop');
  g+=`<g transform="translate(540 858)"><rect x="-130" y="-34" width="260" height="34" rx="8" ${st('#8a929c',5)}/><path d="M-110 -34Q-70 -78 0 -74Q70 -78 110 -34Z" fill="#e8d8a8" stroke="${INK}" stroke-width="5"/></g>`;
  g+=wallClock(800,480,k,1.15);
  g+=toonC('will',250,1000,1.1,1,full({lean:3,tilt:4,hF:[40,-120],hB:[-8,-116],expr:'tired',look:[6,2]}),t,2);
  g+=toonC('jh',860,1000,1,-1,full({lean:-2+Math.sin(pu*3)*2,hF:[44,-170],hB:[-8,-116],expr:'confused',look:[-6,3]}),t,1);
  return fin(cam(c,g),t,{grade:['#9ab0ff',.1]})+tag('1894',540,350,66,'#fff3c4',INK,{k:seg(pu,.1,.35,E.back),rot:-3}); }
function sh3b(pu,u,t){ const c={x:540,y:900,z:1}; lit0({lx:-1,ly:-1.2,rim:'#ffe2a8'});
  paint(ctx=>paintKitchen(ctx,t,{dawn:.9}));
  const a=pu*540;
  let g=`<g transform="translate(540 690) scale(.85)">${polish(rollers(0,0,a),'prop')}</g>`;
  // dough drops in, flakes burst from the bin
  const dk=seg(pu,.05,.55,E.i); g+=`<ellipse cx="540" cy="${N(380+dk*180)}" rx="${N(54-dk*14)}" ry="${N(34+dk*8)}" fill="#e8d8a8" stroke="${INK}" stroke-width="5" opacity="${N(1-seg(pu,.5,.6,E.lin))}"/>`;
  for(let i=0;i<22;i++){ const k=pu-.6-i*.03; if(k<0||k>1.1) continue; const an=-Math.PI*(.15+.7*rnd(i+1)), v=330+220*rnd(i+5); g+=flake(540+Math.cos(an)*v*k,940+Math.sin(an)*v*k+620*k*k,k*500*(rnd(i+9)-.5),1.4+rnd(i)*.5); }
  const lean=seg(pu,.5,1.1,E.o), A=full({lean:0,hF:[40,-120],hB:[-8,-116],expr:'neutral'}), B=full({lean:14,tilt:6,hF:[80,-150],hB:[66,-130],handF:'open',handB:'open',expr:'awe',look:[8,0]});
  g+=toonC('jh',210,1000,1.05,1,act(u,.5+0,A,B,{ant:.1,antAmt:.1}),t,1)+toonC('will',870,1000,1.12,-1,act(u,.6,A,B,{ant:.1,antAmt:.1}),t,2);
  return fin(cam(c,g,900),t,{grade:['#ffe6b0',.08]}); }
function sh3c(pu,u,t){ const c={x:540,y:960,z:1+.06*pu}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintRoom(ctx,t,{key:'lab',wall:'#b9c4b3',stripe:'#a9b4a3',wains:'#4a5a4a',floor:'#4a3220',lamp:[540,420,700]}));
  const sl=seg(pu,.15,.3,E.i), bang=seg(pu,.3,.9,E.o);
  const dy=lerp(-500,640,sl);
  let g=polish(patentDoc(540,dy,-3*(1-sl),.78,{stamp:seg(pu,.55,.8,E.back)}),'prop')+impact(540,880,seg(pu,.3,.55,E.lin),1.6)+puff(540,900,pu,.3,1.6);
  g+=toonC('jh',230,1010,1.05,1,full({lean:3,hF:[56,-150],hB:[40,-140],handF:'fist',expr:'proud'}),t,1);
  const turn=seg(pu,1.0,1.7,E.io);
  g+=toonC('will',850,1010,1.12,-1,full({lean:0,tilt:2,hF:[40,-120],hB:[-8,-116],expr:turn>.4?'smug':'bored',look:[lerp(-8,0,turn),0]}),t,2);
  return fin(jolt(shakeV(pu,.3,18,.4),cam(c,g)),t,{grade:['#ffe6b0',.06]}); }

/* ---------- 4 SUGAR AND THE SPLIT ---------- */
function sh4(t){ const u=t-S(4), P=part(4,u); return [sh4a,sh4a2,sh4b,sh4c,sh4d][P.i](P.pu,u,t); }
function sh4a(pu,u,t){ const c={x:540,y:900,z:1+.04*pu}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintKitchen(ctx,t,{dawn:.9}));
  let g=`<g transform="translate(540 700) scale(.85)">${polish(rollers(0,0,pu*620),'prop')}</g>`;
  for(let i=0;i<6;i++){ const k=pu*1.6-i*.22; if(k<0||k>1) continue; g+=cob(520+(i%3-1)*60,220+k*330,k*240+i*40,1.3); }
  for(let i=0;i<14;i++){ const k=pu-.5-i*.05; if(k<0||k>1.0) continue; const an=-Math.PI*(.2+.6*rnd(i+3)); g+=flake(540+Math.cos(an)*300*k,940+Math.sin(an)*300*k+560*k*k,k*400,1.4); }
  g+=toonC('will',190,1000,1.1,1,full({lean:6,hF:[70,-150],hB:[56,-130],handF:'open',expr:'happy'}),t,2)+toonC('jh',890,1000,1,-1,full({lean:-4,hF:[60,-150],hB:[40,-140],handF:'open',expr:'joy'}),t,1);
  return fin(cam(c,g,900),t,{grade:['#ffe6b0',.08]}); }
function sh4a2(pu,u,t){ const c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintKitchen(ctx,t,{dawn:.9}));
  const hoist=seg(pu,.05,.55,E.o), pour=seg(pu,.5,.9,E.io);
  let g=polish(kTable(),'prop')+polish(bowl(700,880,1.3,{heap:1}),'prop');
  const sk={svg:sackSvg('SUGAR',1.1),rot:lerp(0,-70,pour),over:true};
  g+=toonC('will',400,1010,1.15,1,act(u,.05,full({lean:0,hF:[30,-100],hB:[-8,-116],expr:'neutral'}),full({lean:-4,hF:[96,-250],hB:[70,-230],handF:'hold',handB:'hold',holdF:sk,expr:'sneaky',look:[8,-4]}),{ant:.1}),t,2);
  for(let i=0;i<16;i++){ const k=((pu*2.4+i*.17)%1)*seg(pu,.5,.7,E.lin); g+=`<circle cx="${N(660+rnd(i)*30)}" cy="${N(640+k*230)}" r="4" fill="#fff" stroke="${INK}" stroke-width="1.5" opacity="${N(k>0&&k<1?1:0)}"/>`; }
  g+=toonC('jh',900,1010,.95,-1,full({lean:-2,hF:[44,-150],hB:[-8,-116],expr:'neutral',look:[-8,0]}),t,1);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }
function sh4b(pu,u,t){ const c={x:540,y:960,z:1+.06*pu}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintKitchen(ctx,t,{dawn:1}));
  const A=full({lean:0,hF:[40,-120],hB:[-8,-116],expr:'neutral'}), B=full({lean:-22,tilt:-10,hF:[70,-250],hB:[60,-240],handF:'open',handB:'open',expr:'shock',fF:[36,0],fB:[-24,0]});
  let g=polish(kTable(),'prop')+polish(bowl(540,880,1.2,{heap:1}),'prop');
  g+=toonC('jh',210,1010,1.15,1,act(u,.05,A,B,{ant:.08,antAmt:.14}),t,1);
  g+=toonC('will',860,1010,1.12,-1,full({lean:4,hF:[60,-210],hB:[-8,-116],handF:'hold',holdF:{svg:`<g transform="scale(-1 1)">${sackSvg('SUGAR',1.1)}</g>`,rot:-70,over:true},expr:'shock',look:[-8,0]}),t,2);
  g+=sweatDrops(220,640,pu,3,1.2);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]})+tag('NO SUGAR!',300,380,56,'#fff3c4',INK,{k:seg(pu,.3,.5,E.back),rot:-5}); }
function sh4c(pu,u,t){ const c={x:540,y:960,z:1}; lit0({lx:1,ly:-1,rim:'#ffe2b0'});
  paint(ctx=>paintRoom(ctx,t,{key:'office',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',win:[640,300,260,340,'#cfe2ea','#fff0c8'],lamp:[250,560,520],warm:.6}));
  let g=`<rect x="-20" y="930" width="1120" height="40" ${st('#3a3a3a',5)}/>`+[...Array(14)].map((_,i)=>`<path d="M${N(((i*90-pu*400)%1260+1260)%1260-90)} 934v32" stroke="#6a6a6a" stroke-width="5"/>`).join('');
  for(let i=0;i<5;i++){ const x=((i*270+pu*400)%1350)-135; g+=polish(cerealBox(x,930,150,210,{maker:'KELLOGG CO.',tiny:12}),'prop'); }
  g+=toonC('will',540,1010,1.0,-1,full({lean:4,hF:[56,-150],hB:[40,-140],handF:'fist',expr:'proud'}),t,2);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]})+tag('1906',540,360,66,'#fff3c4',INK,{k:seg(pu,.1,.35,E.back),rot:-3}); }
function sh4d(pu,u,t){ const c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintRoom(ctx,t,{key:'office',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',win:[640,300,260,340,'#cfe2ea','#fff0c8'],lamp:[250,560,520],warm:.6}));
  const n=Math.floor(pu*8), bk=seg(pu,.05,.35,E.back);
  let g=polish(cerealBox(540,1000,330,460,{sig:true,maker:'KELLOGG TOASTED CORN FLAKE CO.',tiny:11}),'prop');
  for(let i=0;i<Math.min(6,n);i++) g+=polish(cerealBox(130+(i%3)*12,1000-i*58,150,56,{name:false}),'prop');
  g+=`<g transform="translate(${N(660+Math.sin(pu*30)*10)} ${N(930+Math.abs(Math.sin(pu*30))*6)}) rotate(20)">${PENCIL}</g>`;
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }

/* ---------- 5 THE NAME WAR ---------- */
function sh5(t){ const u=t-S(5), P=part(5,u); return [sh5a,sh5b,sh5c][P.i](P.pu,u,t); }
function sh5a(pu,u,t){ const c={x:540,y:960,z:1+.03*pu}; lit0({lx:1,ly:-1});
  paint(ctx=>paintGrocery(ctx,t));
  let g=`<rect x="60" y="900" width="960" height="40" rx="6" ${st('#9a6a3c',6)}/><rect x="90" y="940" width="900" height="260" ${st('#7a4a28',6)}/>`;
  g+=polish(cerealBox(260,900,200,280,{sig:true,maker:'KELLOGG TOASTED CORN FLAKE CO.',tiny:9}),'prop')+polish(cerealBox(820,900,200,280,{maker:'KELLOGG FOOD CO.',tiny:12}),'prop');
  const lk=Math.sin(pu*3.4);
  g+=toonC('shop',540,1010,1.05,1,full({lean:0,hF:[44,-150],hB:[-8,-116],expr:'confused',look:[lk*9,-2],tilt:lk*5}),t,5);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]})+tag('KELLOGG FOOD CO.',830,360,40,'#fff3c4',INK,{k:seg(pu,.5,.8,E.back),rot:3}); }
function sh5b(pu,u,t){ const c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintCourt(ctx,t));
  let g=`<rect x="60" y="860" width="420" height="30" rx="6" ${st('#8a5630',6)}/><rect x="80" y="890" width="380" height="260" ${st('#6a3e1e',6)}/><rect x="600" y="860" width="420" height="30" rx="6" ${st('#8a5630',6)}/><rect x="620" y="890" width="380" height="260" ${st('#6a3e1e',6)}/>`;
  const pt=Math.sin(pu*9);
  g+=toonC('jh',270,1010,1.1,1,full({lean:6+pt*3,hF:[96,-250+pt*12],hB:[40,-130],handF:'point',expr:'angry',look:[6,0]}),t,1);
  g+=toonC('will',810,1010,1.18,-1,full({lean:6-pt*3,hF:[96,-262-pt*12],hB:[40,-130],handF:'point',expr:'angry',look:[-6,0]}),t,2);
  g+=paperStorm(pu,[100,320,880,480],8,3,500);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }
function sh5c(pu,u,t){ const c={x:540,y:960,z:1+.04*pu}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintCourt(ctx,t));
  const lean=seg(pu,.1,.9,E.io);
  let g=toonC('judge',540,860,1.15,1,full({expr:'stern',look:[0,3],tilt:lean*8,lean:lean*8,hF:[40,-190],hB:[-30,-180]}),t,9);
  g+=`<rect x="140" y="860" width="800" height="40" rx="6" ${st('#8a5630',6)}/><rect x="160" y="900" width="760" height="300" ${st('#6a3e1e',6)}/><rect x="300" y="940" width="480" height="200" rx="6" fill="none" stroke="#4a2a14" stroke-width="5"/>`;
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]})+tag('MICHIGAN SUPREME COURT',540,372,46,'#fff3c4',INK,{k:seg(pu,.05,.3,E.back),rot:-2}); }

/* ---------- 6 THE VERDICT ---------- */
function sh6(t){ const u=t-S(6), P=part(6,u); return [sh6a,sh6b,sh6c,sh6d][P.i](P.pu,u,t); }
function sh6a(pu,u,t){ const bang=seg(pu,.25,.33,E.i)*(1-seg(pu,.35,.6,E.o)), c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintCourt(ctx,t));
  const jb=seg(pu,.2,.3,E.i)*(1-seg(pu,.33,.55,E.o));
  let g=toonC('judge',360,860,1.05,1,full({expr:jb>.3?'angry':'stern',tilt:jb*8,lean:jb*6,hF:mix([40,-190],[80,-130],jb),handF:'hold',hB:[-30,-180],holdF:{svg:`<g transform="rotate(${N(-60+jb*70)})"><rect x="-5" y="-70" width="10" height="80" rx="4" ${st('#8a5a32',3)}/><rect x="-26" y="-92" width="52" height="30" rx="8" ${st('#6a3e1e',4)}/></g>`,over:true}}),t,9);
  g+=`<rect x="60" y="860" width="640" height="40" rx="6" ${st('#8a5630',6)}/><rect x="80" y="900" width="600" height="300" ${st('#6a3e1e',6)}/>`+impact(500,860,seg(pu,.28,.55,E.lin),1.5);
  // the giant letters slide over to Will
  const sl=seg(pu,.8,2.0,E.io); let L=''; 'KELLOGG'.split('').forEach((ch,i)=>L+=bigLetter(ch,lerp(-300,300,sl)+i*88+200,1010,80,170,{rot:Math.sin(pu*4+i)*2}));
  g+=polish(L,'prop')+toonC('will',960,1010,1.1,-1,full({lean:0,hF:[44,-150],hB:[-8,-116],expr:'smug',cos:{grey:.2}}),t,2);
  return fin(jolt(shakeV(pu,.27,16,.4),cam(c,g)),t,{grade:['#ffe6b0',.08]})+tag('1920',540,372,66,'#fff3c4',INK,{k:seg(pu,.1,.4,E.back),rot:-3}); }
function sh6b(pu,u,t){ const c={x:540,y:960,z:1+.03*pu}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintRoom(ctx,t,{key:'office',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',lamp:[250,560,520],warm:.6}));
  const k=seg(pu,.05,.5,E.o);
  let g=polish(cerealBox(lerp(1300,540,k),1000,380,520,{name:false,maker:'KELLOGG FOOD CO.',tiny:15}),'prop');
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }
function sh6c(pu,u,t){ const z=lerp(1,1.5,seg(pu,0,1.8,E.io)), c={x:540,y:960,z}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintRoom(ctx,t,{key:'office',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',lamp:[250,560,520],warm:.6}));
  let g=polish(cerealBox(540,1000,380,520,{name:false,maker:'KELLOGG FOOD CO.',tiny:15}),'prop');
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }
function sh6d(pu,u,t){ const c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintRoom(ctx,t,{key:'office',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',lamp:[250,560,520],warm:.6}));
  const rk=seg(pu,.1,.4,E.o);
  let g=polish(cerealBox(540,1000,380,520,{name:false,maker:'KELLOGG FOOD CO.',tiny:15}),'prop');
  g+=`<g transform="translate(${N(540)} ${N(lerp(300,1030,rk))})">${polish(RULER(300),'prop')}</g>`+impact(540,1030,seg(pu,.38,.6,E.lin),.6);
  g+=toonC('jh',150,1010,1.05,1,full({lean:4,hF:[96,-190],handF:'hold',holdF:{svg:magnifier(1),rot:-10},expr:'confused',cos:{grey:.7},look:[8,2]}),t,1);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]})+tag('¾ INCH',540,372,76,'#fff3c4',INK,{k:seg(pu,.35,.6,E.back),rot:-3}); }

/* ---------- 7 THE LETTER ---------- */
function sh7(t){ const u=t-S(7), P=part(7,u); return [sh7a,sh7b,sh7c][P.i](P.pu,u,t); }
function sh7a(pu,u,t){ const c={x:540,y:960,z:1+.12*pu}; lit0({lx:1,ly:-1,rim:'#ffd89a'});
  paint(ctx=>paintRoom(ctx,t,{key:'night',wall:'#7a6a50',stripe:'#6a5a42',wains:'#3a2a1e',floor:'#2a1e16',lamp:[270,640,600],warm:.8,dark:.35}));
  let g=`<rect x="80" y="880" width="900" height="30" rx="6" ${st('#7a4a28',6)}/><rect x="110" y="910" width="840" height="290" ${st('#5a3a1e',6)}/>`+lampSvg(250,880,t,1.3)+letterPaper(520,880,-4,.6,{lines:5});
  const sc=Math.sin(pu*9)*6;
  g+=toonC('jh',640,1010,1.15,-1,full({hy:46,fF:[88,0],fB:[64,0],lean:6,tilt:6,hF:[88+sc,-108+Math.abs(sc)*.5],hB:[60,-100],handF:'hold',holdF:{svg:PENCIL,rot:110},expr:'tired',cos:{grey:1},look:[-6,6]}),t,1);
  return fin(cam(c,g),t,{grade:['#ffcf8a',.14]}); }
function sh7b(pu,u,t){ const c={x:540+14*pu,y:960,z:1+.07*pu}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintRoom(ctx,t,{key:'office2',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',win:[640,300,260,340,'#cfe2ea','#fff0c8']}));
  const frown=seg(pu,.9,1.5,E.io);
  let g=polish(letterPaper(540+Math.sin(pu*2.6)*10,620+Math.sin(pu*3.4)*6,Math.sin(pu*2.2)*3,1.1,{lines:6}),'prop');
  g+=toonC('sec',380,1010,1.15,1,full({lean:3+Math.sin(pu*2.4)*3,tilt:frown*7+Math.sin(pu*3)*2,hF:[70,-170+Math.sin(pu*2.6)*8],hB:[56,-160],handF:'hold',expr:frown>.3?'confused':'neutral',look:[8,-4+Math.sin(pu*5)*5]}),t,3);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }
function sh7c(pu,u,t){ const c={x:540,y:960,z:1}; lit0({lx:-1,ly:-1.2});
  paint(ctx=>paintRoom(ctx,t,{key:'office2',wall:'#c8b690',stripe:'#b8a47c',wains:'#5a3a24',floor:'#4a3220',win:[640,300,260,340,'#cfe2ea','#fff0c8']}));
  const fold=seg(pu,0,.5,E.io), op=seg(pu,.5,.8,E.o)*(1-seg(pu,.95,1.15,E.i));
  let g=filingCabinet(700,1010,1.9,op)+(pu<.8?polish(letterPaper(lerp(540,700,seg(pu,.3,.8,E.io)),lerp(640,640,0),0,.8*lerp(1,.8,fold),{lines:5,fold}),'prop'):'');
  g+=toonC('sec',360,1010,1.15,1,full({lean:4,hF:[80,-150],hB:[40,-130],expr:'neutral',look:[8,0]}),t,3)+impact(620,780,seg(pu,.95,1.15,E.lin),.5);
  return fin(cam(c,g),t,{grade:['#ffe6b0',.08]}); }

/* ---------- 8 AFTER: 8a Will reads, 8b the portrait and its ribbon, 8d the letter, 8e the last hold (3 s, slow pull-back) ---------- */
function sh8(t){ const u=t-S(8), P=part(8,u); return [sh8a,sh8b,sh8d,sh8e][P.i](P.pu,u,t); }
const QUIET=(ctx,t,o)=>paintRoom(ctx,t,{key:'quiet',wall:'#8a8a84',stripe:'#7a7a74',wains:'#3a3430',floor:'#2a2420',win:[620,300,260,340,'#9aa8c0','#c8d0e8'],dark:.15,...(o||{})});
function sh8a(pu,u,t){ const c={x:540,y:960,z:1+.12*pu}; lit0({lx:-1,ly:-1,rim:'#c8d0e8'});
  paint(ctx=>QUIET(ctx,t));
  let g=toonC('will',540,1010,1.55,1,full({lean:4,tilt:4,hF:[60,-150],hB:[44,-140],handF:'hold',holdF:{svg:letterPaper(0,0,0,.4,{lines:5}),rot:-5},expr:'sad',cos:{grey:.8},look:[4,6]}),t,2);
  return fin(cam(c,g),t,{grade:['#9aa8c0',.12]}); }
function sh8b(pu,u,t){ const c={x:540,y:960,z:1+.1*pu}; lit0({lx:-1,ly:-1,rim:'#c8d0e8'});
  paint(ctx=>QUIET(ctx,t));
  let g=portrait(540,640,1.9,{ribbon:seg(pu,.25,.9,E.o)});
  return fin(cam(c,g),t,{grade:['#9aa8c0',.12]}); }
function sh8c(pu,u,t){ const c={x:540-10*pu,y:960,z:1.1-.04*pu}; lit0({lx:-1,ly:-1,rim:'#c8d0e8'});
  paint(ctx=>QUIET(ctx,t));
  let g=portrait(300,640,1.2,{ribbon:1});
  g+=toonC('will',720,1010,1.2,-1,full({lean:2,hF:[44,-130],hB:[-8,-116],expr:'sad',cos:{grey:.8},look:[-8,-3+Math.sin(pu*2)*2],tilt:Math.sin(pu*1.6)*3}),t,2);
  return fin(cam(c,g),t,{grade:['#9aa8c0',.12]}); }
function sh8d(pu,u,t){ const c={x:540,y:960,z:1+.05*pu}; lit0({lx:-1,ly:-1,rim:'#c8d0e8'});
  paint(ctx=>QUIET(ctx,t));
  let g=polish(letterPaper(540+Math.sin(pu*2.4)*6,620,Math.sin(pu*1.8)*2.5,1.7,{lines:7}),'prop');
  return fin(cam(c,g),t,{grade:['#9aa8c0',.12]}); }
/* 8e: the last hold. Will sits at the desk, the letter lies under his hand, the portrait with its ribbon on the wall; slow pull-back, the window light dims once */
function sh8e(pu,u,t){ const c={x:540,y:960,z:1.12-.12*seg(pu,0,3.2,E.io)}; lit0({lx:-1,ly:-1,rim:'#c8d0e8'});
  const dim=seg(pu,.4,3.2,E.io);
  paint(ctx=>QUIET(ctx,t,{dark:.15+dim*.3}));
  let g=portrait(250,560,1.05,{ribbon:1})+`<rect x="330" y="900" width="720" height="30" rx="6" ${st('#5a3a1e',6)}/><rect x="360" y="930" width="660" height="270" ${st('#3a2412',6)}/>`+polish(letterPaper(640,896,-6,.55,{lines:5}),'prop');
  const bow=seg(pu,.3,2.6,E.io);
  g+=toonC('will',820,1010,1.15,-1,full({hy:46,fF:[88,0],fB:[64,0],lean:4+bow*8,tilt:bow*10,hF:[56,-100],hB:[44,-96],handF:'flat',expr:'sad',cos:{grey:.8},look:[-6,4+bow*4]}),t,2);
  return fin(cam(c,g),t,{grade:['#9aa8c0',.12+dim*.04]}); }

const CUT_EP={1:[['sued',-.1],['loser',-.1]], 2:[['little',-.25],['jogging',-.3],['bicycle',0],['cardio',-.1]],
 3:[['rollers',-.1],['patent',-.1]], 4:[['sugar',.3],['horrified',-.05],['nineteen',-.1],['signed',-.1]],
 5:[['brother',-.12],['supreme',-.1]], 6:[['john',-.1],['bottom',-.1],['three',-.13]],
 7:[['peace',-.12],['held',-.1]], 8:[['died',-.1],['name',-.3],['too',-.15]]};
const HOLD_OK_EP=[];
const SEQ=[1,2,3,4,5,6,7,8].map(n=>({from:n,r:[sh1,sh2,sh3,sh4,sh5,sh6,sh7,sh8][n-1],out:'cut'}));
SEQ.forEach((q,i)=>{ q.start=S(q.from); q.end=i+1<SEQ.length?S(SEQ[i+1].from):TOTAL; });
function overlays(t){ return mySubs(t); }
