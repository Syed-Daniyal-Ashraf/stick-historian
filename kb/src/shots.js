/* ============================== shots: The Kellogg Brothers (kb/) - STAGE C, the POLISHED LOOK (x4/brief.md)
   Picture sits in y 290-1040, big captions below (letters y 1050-1175). Every narrated shot is split by CUT_EP (end of file) into
   sub-shots (part(n,u) -> {i,pu}); each sub-shot is its own function. Backgrounds are gouache plates (kb/plates/*.jpg, guides in props.js),
   placed in world units by bgPlate(); figures use skelToon()/SKEL poses and act(); FX.* only where the story calls for it.
   Poses never snap: act()/tween()/continuous mix. Narration timings: kb/vo/timing.json. */
const COVER_T=1.5;
const LIGHT0={lx:-1,ly:-1.2,rim:'#ffe2a8',wall:[34,7,.2]};
const lite=o=>setLight({...LIGHT0,...(o||{})});
/* hand target for toon(x,y,s,dir) at world point w, kept within reach of the shoulder (local units) */
function grab(x,y,s,dir,w,sh=[0,-222],mx=90){ const h=reachW(x,y,s,dir,w), v=[h[0]-sh[0],h[1]-sh[1]], L=Math.hypot(v[0],v[1]); return L>mx?[sh[0]+v[0]/L*mx,sh[1]+v[1]/L*mx]:h; }
const tame=(p,k=.82)=>({...p,hF:[p.hF[0]*k,-222+(p.hF[1]+222)*k],hB:[p.hB[0]*k,-222+(p.hB[1]+222)*k]});
const shadowE=(x,y,rx,a=.26)=>`<ellipse cx="${N(x)}" cy="${N(y+6)}" rx="${N(rx)}" ry="${N(rx*.13)}" fill="#000" opacity="${a}"/>`;
const dustPuffs=(x,y,u,dir,seed,n=3,per=1.2,size=70)=>{ let g=''; for(let k=0;k<n;k++){ const a=(((u-k*per/n)%per)+per)%per; g+=FX.smoke(x,y,a,size,{seed:seed+k,life:.9,pal:FX.DUST,drift:-dir*120,rise:.5}); } return g; };
const chips=(x,y,age,seed,n=6)=>{ if(age<=0) return ''; let g=''; for(let i=0;i<n;i++){ const r=rnd(seed+i*3), q=rnd(seed+i*7), vx=(q-.5)*520, vy=-300-r*320, px=x+vx*age, py=y+vy*age+900*age*age;
  g+=`<g transform="translate(${N(px)} ${N(py)}) rotate(${N(age*(300+r*500)*(i%2?1:-1))})" opacity="${op(1.6-age*1.6)}"><path d="M-8 -6L10 -9L7 7L-9 6Z" ${st(WOOD,3)}/></g>`; } return g; };
const label=(txt,x,y)=>'';                                           // (no debug labels in a real episode)

/* ---------- 1 HOOK ---------- */
function sh1(t){ const u=t-S(1), P=part(1,u); return [sh1a,sh1b,sh1c][P.i](P.pu,u,t); }
/* 1a FIRST FRAME (reads without sound): a tug-of-war over the giant wooden letters K-E-L-L-O-G-G, John (white) one end, Will (dark) the other */
function sh1a(pu,u,t){ const g_=E.o(seg(pu,0,2.7)), gap=50+50*g_, dx=14*g_, c={x:540,y:960,z:.86}; lite({lx:-1,ly:-1.1,rim:'#ffd9a0'});
  let g=bgPlate('street',c); const row=letterRow(540,GYW,gap,{dxL:-dx,dxR:dx,jit:u*14,rotL:Math.sin(u*11)*1.6,rotR:Math.sin(u*11+2)*1.6});
  const sJ=1.1, sW=1.16, jx=row.lx-76, wx=row.rx+80, strain=Math.sin(u*12)*3;
  const jp=full({lean:-22+strain,tilt:-3,hy:6,fF:[8,0],fB:[-36,0],hF:grab(jx,GYW,sJ,1,[row.lx+6,GYW-96]),hB:grab(jx,GYW,sJ,1,[row.lx+6,GYW-58]),handF:'fist',handB:'fist',expr:'angry',look:[6,0]});
  const wp=full({lean:-22-strain,tilt:-3,hy:6,fF:[8,0],fB:[-36,0],hF:grab(wx,GYW,sW,-1,[row.rx-6,GYW-96]),hB:grab(wx,GYW,sW,-1,[row.rx-6,GYW-58]),handF:'fist',handB:'fist',expr:'angry',look:[6,0]});
  g+=shadowE(jx,GYW,70)+shadowE(wx,GYW,76)+polish(row.svg,'prop');
  g+=toon('jh',jx,GYW,sJ,1,jp,t,2)+toon('wk',wx,GYW,sW,-1,wp,t,3)+dustPuffs(jx-20,GYW-8,u,1,11)+dustPuffs(wx+20,GYW-8,u+.3,-1,21);
  return fin(cam(c,g),t)+tag('BROTHER vs BROTHER',540,350,68,MARI,INK,{k:1,rot:-2}); }
/* 1b the strain: camera pans from John's face to Will's; the letter beside the rope cracks on "name" */
function sh1b(pu,u,t){ const k=E.io(seg(pu,.4,.95)), c={x:lerp(230,850,k),y:868,z:1.55}, tc=cu(1,'name')-part(1,u).p0, ck=sat((pu-(tc-.35))/.35), after=pu-tc; lite({lx:-1,ly:-1.1,rim:'#ffd9a0'});
  const gap=100+50*sat(pu/1.8), dx=14;
  let g=bgPlate('street',c); const row=letterRow(540,GYW,gap,{dxL:-dx,dxR:dx,jit:u*16,rotL:Math.sin(u*13)*2,rotR:Math.sin(u*13+2)*2+wobble(after,6,9,7),crackR:ck});
  const sJ=1.1, sW=1.16, jx=row.lx-76, wx=row.rx+80, strain=Math.sin(u*13)*4;
  const jp=full({lean:-24+strain,tilt:-4,hy:8,fF:[8,0],fB:[-38,0],hF:grab(jx,GYW,sJ,1,[row.lx+6,GYW-96]),hB:grab(jx,GYW,sJ,1,[row.lx+6,GYW-58]),handF:'fist',handB:'fist',expr:'angry',look:[6,0]});
  const wp=full({lean:-24-strain,tilt:-4,hy:8,fF:[8,0],fB:[-38,0],hF:grab(wx,GYW,sW,-1,[row.rx-6,GYW-96]),hB:grab(wx,GYW,sW,-1,[row.rx-6,GYW-58]),handF:'fist',handB:'fist',expr:after>0?'shock':'angry',look:[6,0]});
  g+=shadowE(jx,GYW,70)+shadowE(wx,GYW,76)+polish(row.svg,'prop');
  g+=toon('jh',jx,GYW,sJ,1,jp,t,2)+toon('wk',wx,GYW,sW,-1,wp,t,3)+dustPuffs(jx-20,GYW-8,u,1,11)+dustPuffs(wx+20,GYW-8,u+.3,-1,21);
  g+=chips(row.rx-3*81+8,GYW-150,after,31)+impact(row.rx-3*81+40,GYW-120,seg(after,0,.2,E.lin),.8);
  return fin(jolt(shakeV(after,0,10,.3),cam(c,g)),t); }
/* 1c snap reveal: Will hugs the letters, John is left holding a tiny strip with "Kellogg" on it; a ruler slides in under it */
function sh1c(pu,u,t){ const c={x:610,y:880,z:1.08}; lite({lx:-1,ly:-1.1,rim:'#ffd9a0'});
  const tr=cu(1,'three')-part(1,u).p0, rk=E.o(seg(pu,tr-.35,tr)), look=seg(pu,tr,tr+.35,E.io);
  let g=bgPlate('street',c);
  const jx=250, sJ=1.3, wx=860, sW=1.16, strip={svg:`<g transform="rotate(-6)"><rect x="-6" y="-8" width="64" height="16" rx="2" ${st('#f3ecd6',3)}/><text x="26" y="4" text-anchor="middle" font-family="Anton" font-size="9" fill="${INK}">Kellogg</text></g>`,rot:0};
  const A=full({lean:-6,tilt:3,hF:[86,-232],hB:[-6,-120],handF:'hold',holdF:strip,expr:'determined',look:[6,-2]}), B=full({...A,lean:-12,tilt:-8,hF:[92,-236],expr:'shock',look:[8,3]}), C=full({...B,expr:'sad',lean:-8,tilt:-5,look:[8,5]});
  const jpose=act(pu,tr+.5,act(pu,tr-.1,A,B),C);
  const rowx=640; let lrs=letterRow(rowx,GYW,4,{}).svg;
  g+=toon('wk',wx,GYW-10,sW,-1,act(pu,.1,full({lean:4,tilt:-3,hF:[40,-190],hB:[26,-168],handF:'flat',handB:'flat',expr:'smug',look:[-6,0]}),full({lean:2,tilt:-6,hF:[44,-186],hB:[30,-164],handF:'flat',handB:'flat',expr:'smug',look:[-6,0]})),t,3);
  g+=shadowE(rowx-30,GYW,330,.22)+polish(lrs,'prop')+shadowE(jx,GYW,80)+toon('jh',jx,GYW,sJ,1,jpose,t,2);
  const sx=jx+86*sJ*.9+10, sy=GYW-232*sJ;
  g+=shadowE(sx+50,sy+60,90,.0)+ruler(lerp(-260,sx+30,rk),sy+34,300,-1,rk);
  return fin(cam(c,g),t)+tag('¾ INCH',330,500,76,MARI,INK,{k:seg(pu,tr+.1,tr+.4,E.back),rot:-3}); }

/* ---------- 2 THE SAN ---------- */
function sh2(t){ const u=t-S(2), P=part(2,u); return [sh2a,sh2b,sh2c,sh2d,sh2e][P.i](P.pu,u,t); }
function sh2a(pu,u,t){ const c={x:540,y:960,z:1+.04*pu}; lite({lx:-1,ly:-1.2,rim:'#fff0c8'});
  let g=bgPlate('san',c); paint(ctx=>PNT.haze(ctx,900,1100,'#fff4d6',.25));
  const w=strut(pu,-90,720,.1,2.95,1.3,100,.15);
  [[170,1062,.46,1],[330,1088,.44,-1],[860,1070,.46,-1],[960,1095,.42,1]].forEach(([x,y,s,d],i)=>g+=toon(i%2?'pt1':'pt2',x,y,s,d,full({...(i===1?SKEL.toToon('contra'):{}),expr:'neutral'}),t,10+i));
  g+=shadowE(w.x,GYW+20,90)+toon('jh',w.x,GYW+20,1.3,1,tame(full({...w.p,expr:'proud',look:[4,-2]})),t,2);
  return fin(cam(c,g),t)+tag('BATTLE CREEK, MICHIGAN',540,350,58,'#fff3c4',INK,{k:seg(pu,.1,.4,E.back),rot:-2}); }
/* 2b "his little brother Will ran everything else": things keep landing in Will's arms until he buckles */
function sh2b(pu,u,t){ const c={x:540,y:960,z:1+.05*pu}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('office',c); const T=[.35,.8,1.25,1.7], X=540, Y=GYW+10, s=1.4, n=T.filter(a=>pu>a+.15).length, buck=n*7+wobble(pu-(T.filter(a=>pu>a).slice(-1)[0]??-9),5,6,9);
  const items=[{w:150,h:34,c:'#6a2a30'},{w:130,h:26,c:'#2c5e8a'},{w:110,h:60,c:'#c8a24a'},{w:140,h:22,c:'#3a6a4a'}];
  let stack=''; items.forEach((it,i)=>{ const a=T[i]; if(pu<a-.4) return;
    const top=Y-(172+ i*30)*s+buck*s*.4, yy2=pu<a?lerp(-700,top,E.i(sat((pu-(a-.38))/.38))):top; stack+=`<g transform="translate(${N(X+70*s)} ${N(yy2)})"><rect x="${-it.w/2}" y="${-it.h}" width="${it.w}" height="${it.h}" rx="4" ${st(it.c,5)}/><path d="M${-it.w/2+10} ${-it.h/2}h${it.w-20}" stroke="#f3e6c8" stroke-width="3"/></g>`; });
  const base=full({lean:2,hF:[80,-168],hB:[66,-150],handF:'flat',handB:'flat',expr:'neutral',look:[4,0]}), done=full({lean:-3,hy:n*5,hF:[84,-160+n*2],hB:[70,-142],handF:'flat',handB:'flat',expr:n>=4?'tired':'neutral',look:[5,0],fF:[22+n*2,0],fB:[-18-n*2,0]});
  g+=shadowE(X,Y,100)+toon('wk',X,Y,s,1,act(pu,.2,base,done),t,3)+stack;
  return fin(cam(c,squash(g,X,Y,buck*.004)),t); }
/* 2c/2d/2e the bicycle: John pedals in white, Will SPRINTS beside him taking notes */
const JOG={v:560,s:1.1,rate:1.27};
function jogScene(pu,u,t,close){ const x0=-120, bx=x0+JOG.v*pu, wx=bx-230, c=close?{x:bx-120,y:830,z:1.5}:{x:bx-60,y:925,z:1.12}; lite({lx:-1,ly:-1.2,rim:'#fff0c8'});
  paint(ctx=>PNT.plate(ctx,'san',{c:{x:540,y:960,z:1},par:0})); let g='';
  for(let i=-3;i<8;i++){ const px=Math.floor(c.x/300)*300+i*300; g+=`<rect x="${px}" y="${GYW-70}" width="16" height="74" fill="#f3ead6" stroke="${INK}" stroke-width="4"/>`; }
  g+=`<rect x="${c.x-900}" y="${GYW+4}" width="1800" height="900" fill="#7fae5a" opacity=".35"/>`;
  const th=u*1.5*Math.PI*2, [pf,pb]=bikePedals(th), sj=1.15, jy=GYW+8;
  g+=shadowE(bx,jy,170)+polish(bicycle(bx,jy,pu,sj,1,th,JOG.v),'prop');
  g+=toon('jh',bx,jy,sj,1,full({lean:14,tilt:2,hx:-34,hy:-20,hF:[72,-168],hB:[72,-168],fF:pf,fB:pb,handF:'fist',handB:'fist',expr:'happy',look:[6,-2]}),t,2);
  const wy=GYW+70, k=pu*JOG.rate*1.55; g+=flyingSheets(wx-30,wy-250,pu,7,330);
  g+=shadowE(wx,wy,90)+toon('wk',wx,wy,JOG.s*1.12,1,skelToon(SKEL.sprint(k),{expr:'tired',holdF:notebook,holdB:pencilP,look:[4,2]}),t,3)+sweat(wx+34,wy-330,1,u,1.1);
  return fin(cam(c,g),t); }
function sh2c(pu,u,t){ return jogScene(pu,u,t,false); }
function sh2d(pu,u,t){ return jogScene(pu+1.6,u,t,true); }
function bench(x,y,s=1){ return `<g transform="translate(${N(x)} ${N(y)}) scale(${s})"><rect x="-150" y="-92" width="300" height="22" rx="5" ${st('#8a5a32',6)}/><rect x="-146" y="-190" width="292" height="70" rx="5" ${st('#9a6a3a',6)}/><rect x="-130" y="-70" width="18" height="70" ${st('#4a3a2e',5)}/><rect x="112" y="-70" width="18" height="70" ${st('#4a3a2e',5)}/></g>`; }
function sh2e(pu,u,t){ const c={x:620,y:930,z:1.12}; lite({lx:-1,ly:-1.2,rim:'#fff0c8'});
  paint(ctx=>PNT.plate(ctx,'san',{c:{x:540,y:960,z:1},par:0})); let g='';
  const fl=seg(pu,.75,1.15,E.io), bx=540, s=1.35, w=strut(pu,120,430,0,.75,s,100,.3);
  g+=bench(bx+120,GYW+16,1.3)+shadowE(bx+120,GYW+16,200);
  const walkP=tame(full({...w.p,expr:'tired',lean:12,hF:[30,-100],hB:[0,-96]})), SIT=full({lean:-10,tilt:-14,hy:52,hF:[20,-96],hB:[8,-90],fF:[70,0],fB:[52,0],expr:'tired',look:[0,-4]});
  const wxx=lerp(w.x,bx+90,fl), wyy=GYW+16;
  g+=toon('wk',wxx,wyy,s,1,tween(pu,.75,walkP,SIT,.4),t,3);
  const nb=seg(pu,.95,1.2,E.o); g+=`<g transform="translate(${N(wxx+34*s)} ${N(wyy-300*s+52*s*.5-nb*0)}) rotate(-24)" opacity="${op(nb*4)}"><rect x="-26" y="-34" width="62" height="74" rx="4" ${st('#f3ecd6',4)}/><rect x="-28" y="-34" width="10" height="74" rx="3" fill="#6a2a30" stroke="${INK}" stroke-width="3"/></g>`;
  g+=FX.smoke(bx+60,GYW+10,pu-.85,90,{seed:41,pal:FX.DUST,drift:-140,rise:.4});
  const bk=E.o(seg(pu,1.05,1.45)); if(bk>0) g+=polish(bicycle(1210-bk*190,GYW+8,pu,1.15,-1,pu*8,0),'prop')+toon('jh',1210-bk*190,GYW+8,1.15,-1,full({lean:12,hx:-34,hy:-20,hF:[72,-168],hB:[72,-168],fF:bikePedals(0)[0],fB:bikePedals(0)[1],handF:'fist',handB:'fist',expr:'happy'}),t,2);
  const ring=seg(pu,1.45,1.9,E.lin); if(ring>0&&ring<1) g+=[0,1,2].map(i=>`<path d="M${N(930-i*16)} ${N(GYW-196-i*8)}q${-14-i*6} -20 0 -40" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity="${op(1-ring+.2)}"/>`).join('');
  return fin(cam(c,g),t); }

/* ---------- shared bits for 3-8 ---------- */
Object.assign(TC,{ judge:{skin:'#f0cdaa',hair:'#e6e2da',grey:.9,dress:true,top:'#4a4a5c',topDk:'#33333f',skirt:'#4a4a5c',belt:'#33333f',shoe:'#1a1410',glasses:true,headS:1.14,build:.6} });
const deskP=(x,top,w,col='#8a5a32')=>`<g><rect x="${N(x-w/2+14)}" y="${top+10}" width="${w}" height="${GYW+30-top}" fill="#000" opacity=".2"/><rect x="${N(x-w/2)}" y="${top}" width="${w}" height="${GYW+24-top}" ${st(col,6)}/><rect x="${N(x-w/2-10)}" y="${top-14}" width="${w+20}" height="26" rx="5" ${st('#a87444',6)}/></g>`;
const cob=(x,y,rot)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})"><path d="M-3 -52Q-30 -70 -22 -34" fill="#6aa04a" stroke="${INK}" stroke-width="4"/><ellipse rx="17" ry="46" ${st('#f2c94c',5)}/>${[-26,-10,6,22].map(v=>`<path d="M-10 ${v}h20" stroke="#c89a2a" stroke-width="3"/>`).join('')}</g>`;
const sackSvg=(rot=0)=>{ const a=rot*Math.PI/180, mx=104*Math.sin(a), my=-104*Math.cos(a); return `<path d="M-46 0Q-52 -60 -34 -104L34 -104Q52 -60 46 0Z" ${st('#d9c9a0',5)}/><path d="M-34 -104Q0 -88 34 -104" fill="none" stroke="${INK}" stroke-width="4"/><text x="0" y="-44" text-anchor="middle" transform="scale(-1 1)" font-family="Anton" font-size="22" fill="#7a1e18" letter-spacing="1">SUGAR</text>`; };
const pourStream=(mx,my,k)=>k<=0?'':`<g><path d="M${N(mx)} ${N(my)}q4 ${N(60*k)} 0 ${N(130*k)}" stroke="#fffaf0" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/><path d="M${N(mx)} ${N(my)}q4 ${N(60*k)} 0 ${N(130*k)}" stroke="${INK}" stroke-width="2.4" fill="none" opacity=".25"/></g>`;
const dimLayer=(a,col='#0a1030')=>`<rect x="-400" y="-600" width="1900" height="3000" fill="${col}" opacity="${N(a*100)/100}"/>`;
function glow(x,y,r,col,a){ return `<defs><radialGradient id="gl${x|0}_${y|0}"><stop offset="0" stop-color="${col}" stop-opacity="${a}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gl${x|0}_${y|0})"/>`; }

/* ---------- 3 THE FLAKES ---------- */
function sh3(t){ const u=t-S(3), P=part(3,u); return [sh3a,sh3b,sh3c][P.i](P.pu,u,t); }
function sh3a(pu,u,t){ const c={x:540,y:960,z:1+.05*pu}; lite({lx:-1,ly:-1,rim:'#9ab4ff',wall:[10,14,.5]});
  let g=bgPlate('kitchen',c); const tab=GYW-100;
  g+=wallClock(790,560,pu*540,60)+deskP(330,tab,380,'#7a5636')+doughTray(330,tab-14,pu*.9);
  const wk=E.i(seg(pu,.2,1.9)), jx=lerp(640,1260,wk);
  g+=shadowE(jx,GYW,80)+toon('jh',jx,GYW,1.25,1,skelToon(SKEL.walk(pu*.75),{expr:'tired',look:[8,0]}),t,2);
  g+=dimLayer(.14+.12*Math.sin(pu*2.6));
  return fin(cam(c,g),t)+tag('1894',540,350,84,MARI,INK,{k:seg(pu,.1,.4,E.back),rot:-2}); }
function sh3b(pu,u,t){ const c={x:540,y:930,z:1.05}; lite({lx:-1,ly:-1,rim:'#ffd28a',wall:[14,14,.35]});
  const p0=part(3,u).p0, tr=cu(3,'rollers')-p0, tf=cu(3,'flakes')-p0-.12, RX=540, RS=1.3;
  let g=bgPlate('kitchen',c); g+=shadowE(RX,GYW,200,.3);
  const drop=E.i(seg(pu,tr-.55,tr)), dy=lerp(-760,-355*RS,drop), runK=seg(pu,tr-.1,tr+.3,E.lin);
  g+=`<g transform="translate(${RX} ${GYW}) scale(${RS}) translate(${-RX} ${-GYW})">${polish(rollers(RX,GYW,Math.max(0,pu-tr+.1),runK),'prop')}</g>`;
  if(pu<tr+.15) g+=`<g transform="translate(${RX} ${N(GYW+dy*(pu<tr+.15?1:0))}) rotate(${N(pu*160)})"><ellipse rx="52" ry="38" ${st('#f3e2b4',6)}/><path d="M-26 -8q14 -12 28 -2M4 10q14 -8 24 2" stroke="#d6bf86" stroke-width="4" fill="none"/></g>`.replace(`translate(${RX} ${N(GYW+dy*(pu<tr+.15?1:0))})`,`translate(${RX} ${N(dy+(dy<-355*RS?0:0)+ (0))})`);
  g+=flakePile(RX,GYW+24,seg(pu,tf+.2,tf+1.4,E.o))+flakeBurst(RX,GYW-172,pu-tf,34,7,520);
  const A=full({lean:0,tilt:0,hF:[20,-110],hB:[-6,-110],expr:'neutral',look:[8,-2]}), aw=k=>full({lean:k*.6,tilt:-4,hy:-4,hF:[56,-170],hB:[26,-146],handF:'splay',handB:'splay',expr:'awe',look:[8,-2],fF:[22,0],fB:[-18,0]});
  g+=shadowE(250,GYW,70)+toon('jh',250,GYW,1.25,1,act(pu,tf+.05,A,aw(16)),t,2)+shadowE(840,GYW,70)+toon('wk',840,GYW,1.35,-1,act(pu,tf+.2,A,aw(14)),t,3);
  return fin(jolt(shakeV(pu-tf,0,6,.3),cam(c,g)),t); }
function sh3c(pu,u,t){ const p0=part(3,u).p0, tj=cu(3,'john')-p0-.05, dur=Math.max(1.6,S(4)-S(3)-p0), c={x:lerp(540,600,E.io(sat(pu/dur))),y:920,z:lerp(1,1.22,E.io(sat(pu/dur)))}; lite({lx:-1,ly:-1.1,rim:'#ffd28a'});
  let g=bgPlate('kitchen',c); const k=seg(pu,.05,.4,E.lin);
  g+=patentDoc(470,640,k,-4);
  const wp=pu<tj?full({lean:3,hF:[40,-150],hB:[26,-130],expr:'neutral',look:[-8,0]}):act(pu,tj,full({lean:3,hF:[40,-150],hB:[26,-130],expr:'confused',look:[-8,0]}),full({lean:-2,tilt:-6,hF:[40,-150],hB:[26,-130],expr:'stern',look:[0,3]}));
  g+=shadowE(830,GYW,80)+toon('wk',830,GYW,1.35,-1,{...wp,expr:pu<tj?'neutral':pu<tj+.55?'confused':'stern'},t,3);
  g+=impact(470,640,seg(pu-.12,0,.25,E.lin),1.3);
  return fin(jolt(shakeV(pu-.1,0,14,.35),cam(c,g)),t); }

/* ---------- 4 SUGAR AND THE SPLIT ---------- */
function sh4(t){ const u=t-S(4), P=part(4,u); return [sh4a,sh4b,sh4c,sh4d][P.i](P.pu,u,t); }
function sh4a(pu,u,t){ const c={x:560,y:940,z:1.04}; lite({lx:-1,ly:-1,rim:'#ffd28a',wall:[14,14,.35]});
  let g=bgPlate('kitchen',c); const RX=330, RS=1.2; g+=shadowE(RX,GYW,190,.3);
  g+=`<g transform="translate(${RX} ${GYW}) scale(${RS}) translate(${-RX} ${-GYW})">${polish(rollers(RX,GYW,pu,1),'prop')}</g>`;
  for(let i=0;i<5;i++){ const d=((pu*1.1+i*.2)%1), yy=lerp(300,GYW-380*RS,d); g+=cob(RX+(i-2)*14*(1-d)+Math.sin(i*3)*10,yy,i*40+d*200); }
  g+=flakeBurst(RX,GYW-150,((pu*1.1)%.9)+.01,22,3,420);
  const sk=E.io(seg(pu,.2,1.2)), rot=-lerp(0,52,seg(pu,1.2,1.9,E.io)), pour=seg(pu,1.4,1.9,E.o);
  const wp=full({lean:lerp(0,-6,sk),hF:[lerp(70,56,sk),lerp(-150,-318,sk)],hB:[lerp(40,26,sk),lerp(-130,-296,sk)],handF:'hold',handB:'fist',holdF:{svg:sackSvg(rot),rot},expr:'smug',look:[-6,-2]});
  g+=shadowE(800,GYW,80)+toon('wk',800,GYW,1.3,-1,wp,t,3);
  g+=`<g transform="translate(560 ${GYW-40})"><path d="M-130 0Q-110 60 0 62Q110 60 130 0Z" ${st('#c8b890',6)}/><path d="M-130 0H130" stroke="${INK}" stroke-width="6"/></g>`;
  g+=pourStream(676,GYW-310,pour)+(pour>0?flake(560,GYW-48,15,20,3):'');
  return fin(cam(c,g),t); }
function sh4b(pu,u,t){ const c={x:540,y:930,z:1.2}; lite({lx:-1,ly:-1,rim:'#ffd28a',wall:[14,14,.35]});
  let g=bgPlate('kitchen',c);
  const jp=SKEL.seq(pu,[[0,'stand'],[.1,'stagger','snap'],[.35,'palm','out'],[1.6,'palm']]);
  const cry=Math.sin(pu*38)*3*sat(1-pu);
  g+=shadowE(260,GYW,80)+toon('jh',260,GYW,1.4,1,skelToon(SKEL.idle(jp,pu,.5),{expr:'shock',handF:'splay',handB:'splay'}),t,2);
  const rot=-52, wp=full({lean:-6,hF:[56,-318],hB:[26,-296],handF:'hold',handB:'fist',holdF:{svg:sackSvg(rot),rot},expr:'shock',look:[-8,2]});
  g+=shadowE(830,GYW,80)+toon('wk',830,GYW,1.3,-1,wp,t,3)+pourStream(846,GYW-310,.8)+sweat(790,GYW-470,seg(pu,.2,.5),pu,1.1);
  g+=impact(300,GYW-380,seg(pu,0,.2,E.lin),.9);
  return fin(jolt(shakeV(pu,.05,16,.35),cam(c,g)),t); }
function sh4c(pu,u,t){ const c={x:540+60*pu*.4,y:940,z:1.0}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('office',c); const by=GYW-96;
  g+=`<rect x="-300" y="${by}" width="1900" height="30" ${st('#4a3a2e',6)}/><rect x="-300" y="${by+30}" width="1900" height="60" fill="#2c2e36" stroke="${INK}" stroke-width="6"/>`;
  for(let i=0;i<14;i++){ g+=`<circle cx="${((i*140+pu*-160)%1900)-200}" cy="${by+60}" r="14" fill="#6a6e7a" stroke="${INK}" stroke-width="4"/>`; }
  for(let i=-1;i<8;i++){ const bx=((i*220+pu*-220)%1760+1760)%1760-200; g+=cerealBox(bx,by,150,205,{}); }
  g+=shadowE(880,GYW,80)+toon('wk',880,GYW,1.3,-1,full({lean:-2,hF:[46,-170],hB:[10,-160],handF:'fist',handB:'fist',expr:'smug',look:[-8,0]}),t,3);
  return fin(cam(c,g),t)+tag('1906',540,350,84,MARI,INK,{k:seg(pu,.1,.4,E.back),rot:-2}); }
function sh4d(pu,u,t){ const zk=E.io(seg(pu,.15,1.35)), c={x:lerp(520,600,zk),y:lerp(900,900,zk),z:lerp(1.0,1.4,zk)}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('office',c); const BX=640, BY=900, sg=seg(pu,.1,1.1,E.io);
  g+=deskP(560,BY-12,760,'#7a5636');
  let stack=''; for(let i=0;i<7;i++){ const a=.15+i*.17; if(pu>a) stack+=cerealBox(930,BY-14-i*34,130,34,{}); }
  g+=stack+shadowE(BX,BY,200,.22)+cerealBox(BX,BY-14,360,480,{sign:sg,maker:''});
  g+=`<text x="${BX}" y="${BY-14-480*.2}" text-anchor="middle" font-family="Anton" font-size="17" fill="${INK}" letter-spacing="1">NONE GENUINE WITHOUT</text><text x="${BX}" y="${BY-14-480*.2+20}" text-anchor="middle" font-family="Anton" font-size="17" fill="${INK}" letter-spacing="1">THIS SIGNATURE</text>`;
  const sx=BX-120+240*sg, wp=full({lean:14,tilt:6,hy:4,hF:grab(250,GYW,1.3,1,[sx,BY-60]),hB:[20,-120],handF:'hold',holdF:pencilP,handB:'flat',expr:'determined',look:[8,4]});
  g+=shadowE(250,GYW,70)+toon('wk',250,GYW,1.3,1,wp,t,3);
  return fin(cam(c,g),t); }

/* ---------- 5 THE NAME WAR ---------- */
function sh5(t){ const u=t-S(5), P=part(5,u); return [sh5a,sh5b,sh5c][P.i](P.pu,u,t); }
function sh5a(pu,u,t){ const c={x:540,y:900,z:1.0+.04*pu}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('study',c); const SY=760;
  g+=`<rect x="-100" y="${SY}" width="1280" height="30" ${st('#8a5a32',6)}/><rect x="-100" y="${SY-4}" width="1280" height="8" fill="#000" opacity=".15"/>`;
  g+=cerealBox(250,SY,240,330,{sign:1})+cerealBox(830,SY,240,330,{maker:'KELLOGG FOOD CO.',lw:1.6});
  const look=Math.sin(pu*3.4)*9, sw=Math.sin(pu*3.4);
  g+=shadowE(540,GYW,80)+toon('shop',540,GYW,1.25,1,full({lean:2,tilt:sw*-5,hF:[40,-150],hB:[22,-130],handF:'flat',handB:'flat',expr:'confused',look:[look,-1]}),t,5);
  const q=ttl('?',540+look*14+90,GYW-460,70,'#fffaf0',{rot:-8,k:seg(pu,.3,.6,E.back)});
  return fin(cam(c,g),t)+tag('KELLOGG FOOD CO.',770,330,48,'#fff3c4',INK,{k:seg(pu,.6,.95,E.back),rot:2}); }
function courtFigs(g,pu,t,pose){ return g; }
function sh5b(pu,u,t){ const c={x:540,y:930,z:1.0+.05*pu}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('court',c); const s1=Math.sin(pu*9)*18, s2=Math.sin(pu*9+2)*18;
  const jp=full({lean:10,tilt:-3,hF:[100,-252+s1],hB:[70,-170+s2*.5],handF:'point',handB:'fist',expr:'angry',look:[8,0],fF:[16,0],fB:[-16,0]}), wp=full({lean:10,tilt:-3,hF:[100,-252+s2],hB:[70,-170+s1*.5],handF:'point',handB:'fist',expr:'angry',look:[8,0],fF:[16,0],fB:[-16,0]});
  g+=shadowE(250,GYW,70)+toon('jh',250,GYW,1.25,1,jp,t,2)+shadowE(830,GYW,70)+toon('wk',830,GYW,1.35,-1,wp,t,3);
  g+=deskP(250,GYW-70,300,'#6a4222')+deskP(830,GYW-70,300,'#6a4222');
  g+=flyingSheets(700,GYW-420,pu,9,520);
  return fin(jolt(shakeV(Math.sin(pu*5)*.2+pu,0,3,9),cam(c,g)),t); }
function sh5c(pu,u,t){ const c={x:540,y:900,z:lerp(.95,1.15,E.io(sat(pu/1.4)))}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('court',c);
  const lean=lerp(0,16,E.io(seg(pu,.3,1.1)));
  g+=shadowE(500,GYW-80,90)+toon('judge',500,GYW-80,1.5,1,full({lean,tilt:-4,hF:[50,-130],hB:[30,-120],handF:'flat',handB:'flat',expr:'stern',look:[0,3],headK:1+.06*lean/16}),t,6);
  g+=deskP(500,GYW-190,580,'#4a2e18');
  g+=`<g transform="translate(300 ${GYW-208}) rotate(-8)">${gavelP.svg}</g>`;
  [[150,GYW-40,.62,1],[900,GYW-40,.62,-1]].forEach(([x,y,s,d],i)=>g+=toon(i?'wk':'jh',x,y,s,d,full({lean:4,expr:'stern',look:[4,0]}),t,7+i));
  return fin(cam(c,g),t)+tag('MICHIGAN SUPREME COURT',540,350,50,'#fff3c4',INK,{k:seg(pu,.05,.35,E.back),rot:-1.5}); }

/* ---------- 6 THE VERDICT ---------- */
function sh6(t){ const u=t-S(6), P=part(6,u); return [sh6a,sh6b,sh6c,sh6d][P.i](P.pu,u,t); }
function sh6a(pu,u,t){ const p0=part(6,u).p0, tb=cu(6,'won')-p0-.1, c={x:540,y:920,z:1.0}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('court',c); const up=E.io(seg(pu,tb-1.0,tb-.1)), hit=E.i(seg(pu,tb-.1,tb)), hy=lerp(-130,-318,up)*(1-hit)+(-190)*hit*(1)-0;
  const jp=full({lean:2,hF:[56,lerp(-130,-300,up)*(1-hit)+(-160)*hit],hB:[30,-120],handF:'hold',handB:'flat',holdF:gavelP,expr:'stern',look:[0,3]});
  g+=shadowE(420,GYW-120,90)+toon('judge',420,GYW-120,1.15,1,jp,t,6)+deskP(420,GYW-170,440,'#4a2e18');
  const lk=E.io(seg(pu,tb+.05,tb+.85)), lx=lerp(-330,600,lk);
  g+=shadowE(900,GYW,80)+toon('wk',900,GYW,1.2,-1,full({lean:-3,hF:[50,-250],hB:[40,-240],handF:'fist',handB:'fist',expr:pu>tb?'proud':'stern',look:[-6,0]}),t,3);
  g+=`<g transform="translate(0 ${GYW-24})">${polish(letterRow(lx,0,4,{}).svg,'prop')}</g>`;
  g+=impact(330,GYW-190,seg(pu-tb,0,.25,E.lin),1.1);
  return fin(jolt(shakeV(pu-tb,0,22,.4),cam({...c,z:c.z+.03*Math.exp(-6*Math.max(0,pu-tb))*(pu>tb?1:0)},g)),t)+tag('1920',540,350,84,MARI,INK,{k:seg(pu,tb,tb+.3,E.back),rot:-2}); }
const BOT6=880;
/* 6b "John's company name": his box slides in, big and blank (the reveal), camera eases in */
function sh6b(pu,u,t){ const c={x:540,y:lerp(840,860,E.io(sat(pu/2.2))),z:lerp(.98,1.1,E.io(sat(pu/2.2)))}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('office',c); const sl=E.back(seg(pu,.05,.6)), bx=lerp(1100,540,sl), tilt=wobble(pu-.6,3,5,7);
  g+=deskP(540,BOT6,980,'#7a5636')+shadowE(bx,BOT6+4,260,.25)+`<g transform="rotate(${N(tilt)} ${N(bx)} ${BOT6})">${cerealBox(bx,BOT6,460,600,{blank:true,maker:'Kellogg Food Co.',lw:1})}</g>`;
  return fin(jolt(shakeV(pu-.6,0,8,.25),cam(c,g)),t)+tag("JOHN'S BOX",540,350,76,MARI,INK,{k:seg(pu,.6,.9,E.back),rot:-2}); }
/* 6c "at the bottom": push in to the tiny line, the ruler drops beside it */
function sh6c(pu,u,t){ const p0=part(6,u).p0, tr=cu(6,'taller')-p0-.4, push=E.io(seg(pu,0,2.2)), c={x:540,y:lerp(860,BOT6-40,push),z:lerp(1.1,1.9,push)}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('office',c); const lk=E.i(seg(pu,tr,tr+.4)), ry=lerp(BOT6-560,BOT6-46,lk), land=pu-(tr+.4);
  g+=deskP(540,BOT6,980,'#7a5636')+shadowE(540,BOT6+4,260,.25)+cerealBox(540,BOT6,460,600,{blank:true,maker:'Kellogg Food Co.',lw:1});
  g+=ruler(540,ry-(land>0?Math.abs(wobble(land,10,7,9)):0),420,0,seg(pu,tr,tr+.15));
  g+=impact(540,BOT6-46,seg(land,0,.2,E.lin),.9);
  return fin(jolt(shakeV(land,0,12,.35),cam(c,g)),t)+tag('¾ INCH',540,350,84,MARI,INK,{k:seg(pu,tr+.35,tr+.65,E.back),rot:-2}); }
function sh6d(pu,u,t){ const c={x:520,y:820,z:lerp(1.05,1.35,E.io(sat(pu/2.6)))}; lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('office',c); const TOP=GYW-160, LX=480, LY=TOP-14-10;
  const lean=lerp(10,20,E.io(seg(pu,0,1.4))), sq=seg(pu,.4,1.2,E.io);
  g+=shadowE(340,GYW,80)+toon('jh',340,GYW,1.6,1,full({lean,tilt:6,hF:grab(340,GYW,1.6,1,[416,754]),hB:[20,-110],handF:'fist',handB:'flat',expr:sq>.5?'wince':'sad',look:[8,5],cos:{grey:.7}}),t,2);
  g+=deskP(560,TOP,760,'#7a5636')+cerealBox(LX,TOP-14,190,250,{blank:true,maker:'Kellogg Food Co.',lw:1.4});
  const lensR=46, lx=LX, ly=TOP-14-18+Math.sin(pu*3)*3;
  g+=`<g transform="translate(${lx} ${ly}) scale(${N(lerp(1,1,sq)*1)})"><clipPath id="lensclip"><circle r="${lensR-3}"/></clipPath><g clip-path="url(#lensclip)"><rect x="-60" y="-60" width="120" height="120" fill="#f1e7c6" opacity=".9"/><text x="0" y="${N(10+8*0)}" text-anchor="middle" font-family="Anton" font-size="${N(lerp(8.4,14,sq))}" fill="${INK}" letter-spacing=".6">KELLOGG FOOD CO.</text></g></g>`;
  g+=magnifier(lx,ly,lensR,180);
  return fin(cam(c,g),t); }

/* ---------- 7 THE LETTER ---------- */
function lampP(x,y){ return `<g transform="translate(${x} ${y})"><path d="M-46 0Q-40 -14 0 -14Q40 -14 46 0Z" ${st('#5a3a22',5)}/><rect x="-6" y="-72" width="12" height="60" ${st('#7a5636',4)}/><path d="M-50 -72L-24 -122H24L50 -72Z" ${st('#e8c46a',5)}/></g>`; }
function sh7(t){ const u=t-S(7), P=part(7,u); return [sh7a,sh7b,sh7c][P.i](P.pu,u,t); }
function sh7a(pu,u,t){ const c={x:560,y:900,z:lerp(1.0,1.22,sat(pu/3.5))}; lite({lx:1,ly:-.6,rim:'#ffcf8a',wall:[40,22,.25]});
  let g=bgPlate('study',c); g+=glow(780,640,420,'#ffcf7a',.5);
  const TOP=GYW-120, wr=seg(pu,.3,3.3,E.lin);
  g+=shadowE(330,GYW,90)+toon('jh',330,GYW,1.5,1,{...SKEL.toToon('sit'),lean:18,tilt:8,hF:[84,-104+Math.sin(pu*9)*3],hB:[56,-112],handF:'hold',holdF:pencilP,handB:'flat',expr:'determined',look:[8,6],cos:{grey:1}},t,2);
  g+=deskP(640,TOP,720,'#6a4222')+letterPaper(520,TOP-26,-4,.5,wr)+lampP(840,TOP-12);
  g+=`<g transform="translate(150 ${GYW-30}) rotate(14)">${caneP.svg}</g>`;
  return fin(cam(c,g),t); }
function sh7b(pu,u,t){ return secScene(pu,t,{x:540,y:920,z:1.05}); }
function sh7c(pu,u,t){ return secScene(u-(cu(7,'secretary')-.4),t,{x:640,y:930,z:1.35}); }
function secScene(pu,t,c){ lite({lx:-1,ly:-1.1,rim:'#ffe2a8'});
  let g=bgPlate('office',c); const rd=seg(pu,0,.9), frown=seg(pu,.9,1.4), fold=seg(pu,1.4,1.9,E.io), dr=seg(pu,2.0,2.5,E.io), cl=seg(pu,2.7,3.0,E.o), slide=seg(pu,1.9,2.6,E.io);
  const DX=720, TOP=GYW-160, open=dr*(1-cl);
  const sp=full({lean:6+frown*4,tilt:-8*rd,hF:[lerp(70,34,slide),lerp(-170,-114,slide)],hB:[lerp(40,20,slide),lerp(-160,-116,slide)],handF:'hold',handB:'hold',expr:pu<.9?'neutral':'stern',look:[lerp(-6,9,rd),lerp(6,4,frown)],headK:1});
  const k=lerp(1,.34,fold), vis=1-sat((slide-.7)/.3);
  const lp=vis>0?{svg:letterPaper(30,-20,-6,k*.8*(.4+.6*vis),1.0),rot:0}:{svg:'',rot:0};
  g+=shadowE(330,GYW,70)+toon('sec',330,GYW,1.45,1,{...sp,holdF:lp,holdB:{svg:'',rot:0}},t,8);
  g+=`<g><rect x="${DX-190+14}" y="${TOP+10}" width="380" height="${GYW+30-TOP}" fill="#000" opacity=".2"/><rect x="${DX-190}" y="${TOP}" width="380" height="${GYW+24-TOP}" ${st('#7a5636',6)}/><rect x="${DX-200}" y="${TOP-14}" width="400" height="26" rx="5" ${st('#a87444',6)}/>`
    +`<g transform="translate(${-60*open} 0)"><rect x="${DX-176}" y="${TOP+20}" width="170" height="90" ${st('#8a6444',5)}/><circle cx="${DX-91}" cy="${TOP+65}" r="9" ${st('#d8b24a',3)}/></g></g>`;
  return fin(jolt(shakeV(pu,2.65,8,.2),cam(c,g)),t); }

/* ---------- 8 ---------- */
function sh8(t){ const u=t-S(8), dur=TOTAL-S(8), k=sat(u/dur), c={x:lerp(560,620,E.io(k)),y:lerp(900,880,E.io(k)),z:lerp(1.0,1.2,E.io(k))}; lite({lx:1,ly:-.8,rim:'#ffcf8a',wall:[40,22,.28]});
  let g=bgPlate('study',c); g+=glow(220,640,360,'#ffcf7a',.3);
  g+=portrait(220,620,1.5,seg(u,.2,1.0,E.io));
  g+=`<g transform="translate(700 ${GYW})"><rect x="-120" y="-250" width="30" height="250" ${st('#5a3a22',6)}/><rect x="-130" y="-120" width="250" height="30" ${st('#6a4a32',6)}/></g>`;
  g+=shadowE(720,GYW,100)+toon('wk',720,GYW,1.4,-1,{...SKEL.toToon('sit'),lean:6,tilt:6,hF:[70,-120],hB:[50,-110],handF:'hold',handB:'hold',holdF:{svg:letterPaper(0,-34,-8,.8,1),rot:0},holdB:{svg:'',rot:0},expr:'sad',look:[-6,5],cos:{grey:.8}},t,3);
  g+=dimLayer(.1+.1*k,'#140c08');
  return fin(cam(c,g),t); }

const CUT_EP={1:[['sued',-.1],['loser',-.1]], 2:[['his',-.05],['sometimes',-.1],['taking',-.15],['cardio',-.1]], 3:[['rollers',-.1],['patent',-.1]],
  4:[['john',-.1],['so',-.06],['signed',-.1]], 5:[['brother',-.1],['supreme',-.1]], 6:[['john',-.1],['bottom',-.1],['three',-.1]], 7:[['secretary',-.4],['and',-.1]]};
const CUT_HOLD_EP=[8];
const HOLD_OK_EP=[];
const KB_SHOTS=[sh1,sh2,sh3,sh4,sh5,sh6,sh7,sh8];
const SEQ=[1,2,3,4,5,6,7,8].map(n=>({from:n,r:t=>GREQ()?(GUIDES[GREQ()]?GUIDES[GREQ()]():''):KB_SHOTS[n-1](t),out:'cut'}));
SEQ.forEach((q,i)=>{ q.start=S(q.from); q.end=i+1<SEQ.length?S(SEQ[i+1].from):TOTAL; });
function overlays(t){ return GREQ()?'':mySubs(t); }
