/* ============================== pd: Play-Doh started out as wallpaper cleaner - STAGE C build, stick rig, ml's look.
   Picture sits in y 290-1040, big captions below (letters y 1050-1175). Narrated shots are split by CUT_EP (end of file) into sub-shots
   (part(n,u) -> {i,pu}); each sub-shot is its own function (pu = seconds into the sub-shot, u = into the shot, t = absolute).
   Poses never snap: SKEL.seq / SKEL.mix / continuous maths. Timings: pd/vo/timing.json. Brief: pd/brief.md section 5. */
const COVER_T=1.2;     // 1a: the soot wall, the half-cleaned stripe, the ball, the tin and the tag (no caption on the cover)
const fin=(g,t,o)=>finish(g,t,{boil:0,paper:.16,vig:.7,...(o||{})});
const figS=(pose,o)=>fshade(o.x,o.y,o.s)+stick(pose,o);
/* a clothed figure: coat/apron behind the stick, costume options (hat, acc) in cos */
const cfig=(pose,o,cos,{col=null,hem=1,wid=.66,expr='neutral',look=[.6,0],blink=0}={})=>fshade(o.x,o.y,o.s)+(col?smock(pose,o,{col,hem,wid}):'')+stick(pose,{...o,expr,look,blink,...cos});
const partial=(pts,k)=>{ const n=pts.length-1, f=clamp(k,0,1)*n, i=Math.min(n-1,Math.floor(f)), r=f-i, out=pts.slice(0,i+1); out.push([lerp(pts[i][0],pts[i+1][0],r),lerp(pts[i][1],pts[i+1][1],r)]); return out; };
const inkArm=(sx,sy,hx,hy,{w=26,col=INKC,bend=.12}={})=>{ const mx=(sx+hx)/2-(hy-sy)*bend, my=(sy+hy)/2+(hx-sx)*bend;
  return `<path d="M${N(sx)} ${N(sy)}Q${N(mx)} ${N(my)} ${N(hx)} ${N(hy)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`+circ(hx,hy,w*.78,col,{sw:0}); };
const bgRect=(col)=>rr(-1400,-400,4000,2800,col,{sw:0});
const YAWQR=-Math.PI*.75, YAWFR=-Math.PI;        // turning a figure from three-quarter to the camera: a continuous yaw, never a snap
const HWX=wx(300,.62,SC);                          // where the housewife ends her last stroke in 3c (4a starts there: same set, same place)
const WIPES=[[425,515],[520,610],[615,705]];       // the three clean stripes of 3c / 4a

/* ---------- 1 HOOK ---------- */
function sh1(t){ const u=t-S(1), P=part(1,u); return [sh1a,sh1b][P.i](P.pu,u,t); }
function sh1a(pu,u,t){ const z=1.12+.05*pu/1.9, c=gc(560,z), s=SC, k=E.io(sat(pu/1.9));
  const by=lerp(745,870,k), bx=548+34*Math.sin(pu*4.2);
  const base=SKEL.P('stand',{wst:[8+8*k,0,0],hed:[6*k,0,0],hL:[.08,.18,-.25]}), o={x:380,y:GY,s,dir:'right'};
  const pose=id(aim(base,o,'R',bx-50,by+4,{out:.1}),pu,.2,3), B=heldAt(pose,o,'R',46,1.0);
  let g=parlour({stripes:[[440,660,B[1]]],t,stoveX:1000})+stool(770,GY+12,210,100)+tin(770,GY-88,2.0);
  g+=cfig(pose,o,HW,{col:COAT.hw,expr:'determined',look:[.9,.15]})+ball(B[0],B[1],46,{soot:.48,rot:20+pu*30});
  g=cam(c,g)+lab('BEFORE IT WAS PLAY-DOH',540,335,1,{size:46});          // k=1 at t=0: the premise is on frame 0
  return fin(g,t); }
function sh1b(pu,u,t){ const c={x:500,y:650,z:1.6+.03*pu}, s=SC, k=E.io(sat(pu/.62)), peel=seg(pu,.62,1.0), turn=seg(pu,1.0,1.4);
  const A=[600,640], M=[500,700], B=[590,770], bq=q=>[(1-q)*(1-q)*A[0]+2*q*(1-q)*M[0]+q*q*B[0],(1-q)*(1-q)*A[1]+2*q*(1-q)*M[1]+q*q*B[1]];
  const pts=Array.from({length:16},(_,i)=>bq(i/15)), cur=bq(k), part_=partial(pts,k);
  const base=SKEL.P('stand',{wst:[8,0,0]}), o={x:440,y:GY,s,dir:lerp(YAWQR,-Math.PI*.86,turn)};
  const hold=[lerp(cur[0]-40,520,E.io(peel)),lerp(cur[1],720,E.io(peel))];
  const pose=id(aim(base,o,'R',hold[0],hold[1],{out:.1}),pu,.15,3), H=heldAt(pose,o,'R',46,1.0);
  let g=parlour({stripes:[[440,660,600]],t,stoveX:null})+`<path d="M${part_.map(p=>N(p[0])+' '+N(p[1])).join('L')}" fill="none" stroke="url(#roses)" stroke-width="124" stroke-linecap="round" stroke-linejoin="round"/>`;
  g+=cfig(pose,o,HW,{col:COAT.hw,expr:pu<1.0?'determined':'smug',look:pu<1.0?[.9,.2]:[.2,0]})+ball(H[0],H[1],46,{soot:lerp(.48,.8,peel),rot:20+pu*60});
  g=cam(c,g,800);
  return fin(g,t); }
/* ---------- 2 THE BLUFF ---------- */
function sh2(t){ const u=t-S(2), P=part(2,u); return [sh2a,sh2b,sh2c][P.i](P.pu,u,t); }
function sh2a(pu,u,t){ const k=sat(pu/2.27), z=lerp(1.0,1.12,k), c={x:lerp(500,650,E.io(k)),y:GY-150/z,z}, s=230, ux=1.1*k;
  let g=factoryExt(t)+figS(SKEL.walk(ux),{x:wx(-60,ux,s,'right'),y:GY,s,dir:'right',expr:'neutral',look:[.8,0],hat:{kind:'cap',col:'#6a5a3c',band:'#3a3020'}});
  g=cam(c,g)+lab('CINCINNATI, 1933',330,335,sat((pu-.15)/.2),{size:46});
  return fin(g,t); }
const contract=(x,y,k=1,rot=0)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(1 .8)">${rr(-120*k,-80*k,240*k,160*k,'#fbf6e6',{r:3,sw:4})}${AT('15,000',0,-6*k,54*k)}${AT('CASES',0,46*k,46*k,PAL.red)}${ln([-90*k,-56*k],[90*k,-56*k],3,'#8a826e')}</g>`;
function sh2b(pu,u,t){ const s=SC, push=E.io(seg(pu,.05,.7)), sign=seg(pu,.7,1.2), shake=seg(pu,1.25,1.9), hx=540, hy=770;
  const pap=[lerp(700,525,push),838];
  const penT=[515+16*Math.sin(pu*34)*sign*(1-seg(pu,1.15,1.25)),pap[1]-14];
  const pc=SKEL.P('stand',{gR:'hold'}), pb=SKEL.P('stand',{gL:'hold'});
  const co={x:370,y:GY,s,dir:'right'}, bo={x:730,y:GY,s,dir:'left'};
  const hsh=seg(pu,1.2,1.5), pump=Math.sin(pu*16)*16*seg(pu,1.45,1.55);
  const cT=pu<.7?[470,760]:pu<1.2?penT:[lerp(penT[0],hx-18,hsh),lerp(penT[1],hy+pump,hsh)];
  const bT=pu<.7?[lerp(760,pap[0]+60,push),pap[1]-30]:[lerp(pap[0]+60,hx+18,hsh),lerp(pap[1]-30,hy+pump,hsh)];
  const cp=id(aim(pc,co,'R',cT[0],cT[1],{out:.1}),pu,.2,2), bp=id(aim(pb,bo,'R',bT[0],bT[1],{out:.1}),pu,.2,5);
  let g=officeBG(1,t);
  g+=cfig(cp,co,CLEO,{expr:pu<.7?'neutral':'happy',look:[.8,.3]})+cfig(bp,bo,BUYER,{expr:'neutral',look:[-.7,.2]});
  const jb=jts(bp,bo).L; g+=rr(jb[0]-18,jb[1]-26,44,58,'#3a2a1a',{r:3,sw:4})+rr(jb[0]-18,jb[1]-26,10,58,PAL.gold,{sw:0});   // the ledger under his other arm (behind the desk)
  g+=deskF(290,840,500,170)+contract(pap[0],838,1,-3);
  g+=`<path d="M${N(cT[0]-6)} ${N(cT[1]+4)}l-14 -20" stroke="${INKC}" stroke-width="4" opacity="${N(sign*(1-seg(pu,1.15,1.25)))}"/>`;
  g=cam(gc(540,1.0),g)+lab('KROGER (GROCERY CHAIN)',540,335,sat((pu-.85)/.2),{size:40,bg:'#2e6a4e'});
  return fin(jolt(shakeV(pu,1.5,3,.3),g),t); }
function sh2c(pu,u,t){ const s=SC, turn=seg(pu,0,.35), frz=sat((pu-.4)/.1), shr=seg(pu,.5,1.1);
  const co={x:340,y:GY,s,dir:lerp(YAWFR,YAWQR+(-Math.PI*2),turn)};
  const cpose=id(SKEL.mix(SKEL.P('stand',{hR:[.25,.35,.55],gR:'fist'}),ST,seg(pu,.1,.5)),pu,.2,3), npose=id(SKEL.mix(ST,SHRUG,E.io(shr)),pu,.2,5);
  let g=wallBG('#b9ab8c','#6a5238')+shelfWall(80,560,420)+shelfWall(80,760,420)+cobweb(86,566,1.1);
  g+=`<g opacity=".4">${[0,1,2].map(i=>`<ellipse cx="${150+i*120}" cy="556" rx="42" ry="9" fill="none" stroke="#6a5a3c" stroke-width="3"/>`).join('')}</g>`;
  g+=rr(100,392,380,60,'#f1ead8',{r:4,sw:5})+AT('WALLPAPER CLEANER',290,438,40)+rr(520,830,520,26,'#8a6234',{r:4,sw:5})+rr(540,856,24,150,'#6a4a2a',{sw:0})+rr(1000,856,24,150,'#6a4a2a',{sw:0});
  g+=cfig(npose,{x:820,y:GY,s,dir:'ql'},NOAH,{col:COAT.noah,expr:'neutral',look:[-.7,.2]});
  g+=cfig(cpose,{...co,dir:YAWQR},CLEO,{expr:frz>.5?'shock':'happy',look:[.8,.1]});
  g+=dropSweat(430,GY-1.95*s,sat((pu-.62)/.2));
  g=cam(gc(540,1.0+.04*pu/1.5),g);
  return fin(jolt(shakeV(pu,.42,4,.2),g),t); }

/* ---------- 3 THE RECIPE ---------- */
function sh3(t){ const u=t-S(3), P=part(3,u); return [sh3a,sh3b,sh3c][P.i](P.pu,u,t); }
function tableTop(){ let g=bgRect('#b98a52'); for(let x=-1400;x<2600;x+=150) g+=ln([x,-400],[x,2400],4,'#8d6a3f')+ln([x+70,-400],[x+70,2400],2,'#a37845');
  return g+`<ellipse cx="560" cy="700" rx="330" ry="300" fill="#00000030"/>`; }
const bowlTop=(cx,cy,fill,fr)=>circ(cx,cy,300,'#e9e4d6',{sw:7})+circ(cx,cy,262,'#a89f86',{sw:4})+(fr>0?circ(cx,cy,fr,fill,{sw:4}):'');
const sack=(x,y,rot=0,k=1)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${k})"><path d="M-90 -110L90 -110L110 60Q0 100 -110 60Z" fill="#cfae7a" stroke="${INKC}" stroke-width="6" stroke-linejoin="round"/><path d="M-90 -110Q0 -150 90 -110" fill="#bfa06c" stroke="${INKC}" stroke-width="6"/>${rr(-60,-58,120,70,'#f4ead0',{r:3,sw:4})}${AT('FLOUR',0,-6,44)}</g>`;
const jug=(x,y,rot=0,k=1)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${k})"><path d="M-60 -90Q-60 -120 -30 -120L30 -120Q60 -120 60 -90L70 70Q70 100 40 100L-40 100Q-70 100 -70 70Z" fill="#cfe8f0" stroke="${INKC}" stroke-width="6" stroke-linejoin="round"/><path d="M-50 0L50 0L56 60Q56 84 36 84L-36 84Q-56 84 -56 60Z" fill="#6fb2e0" opacity=".85"/><path d="M60 -80Q110 -80 110 -30Q110 10 66 10" fill="none" stroke="${INKC}" stroke-width="9"/></g>`;
const shaker=(x,y,rot=0,k=1)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${k})"><path d="M-34 -44L34 -44L42 60L-42 60Z" fill="#e8f0f4" stroke="${INKC}" stroke-width="5.5" stroke-linejoin="round"/>${rr(-38,-72,76,32,'#b9bdc6',{r:8,sw:5})}${[-16,0,16].map(i=>circ(i,-56,3.5,INKC,{sw:0})).join('')}${AT('SALT',0,24,26)}</g>`;
function sh3a(pu,u,t){ const flour=sat((pu-1.55)/.7), salt=sat((pu-2.15)/.3), c={x:560,y:700,z:1.0+.03*pu};
  const sx=lerp(-260,260,E.o(seg(pu,.1,.95))), sy=lerp(340,450,E.o(seg(pu,.1,.95))), srot=lerp(0,52,E.io(seg(pu,1.2,1.6))), pour=seg(pu,1.45,1.6)*(1-seg(pu,2.0,2.3));
  const shx=lerp(1400,860,E.o(seg(pu,.4,1.5))), shy=lerp(420,470,seg(pu,.4,1.5)), tap=Math.sin(pu*30)*10*seg(pu,2.1,2.4);
  let g=tableTop()+bowlTop(560,700,'#fbf8ee',flour*170);
  if(pour>0) g+=`<path d="M${N(sx+70)} ${N(sy+40)}Q${N(sx+190)} ${N(sy+110)} ${N(540+flour*10)} ${N(640)}L${N(580)} ${N(650)}Q${N(sx+210)} ${N(sy+120)} ${N(sx+96)} ${N(sy+66)}Z" fill="#fbf8ee" opacity="${N(pour)}"/>`;
  if(flour>0&&flour<1) g+=FX.smoke(560,650,flour*1.2,150,{seed:4,life:1.3,rise:.5,pal:FX.LIGHT});
  g+=sack(sx,sy,srot,1.1)+inkArm(sx-170,sy-120,sx-70,sy-40,{w:30})+shaker(shx,shy+tap,-18,1.1)+inkArm(1300,300,shx+30,shy-40,{w:30});
  for(let i=0;i<9;i++){ const f=sat(salt*1.4-i*.08); if(f>0) g+=circ(shx-70+(i%3)*30-(i*5)%18,shy+70+f*220,3.5,'#fff',{sw:1.5}); }
  g=cam(c,g,700)+lab('FLOUR',200,620,sat((pu-1.5)/.2),{size:46})+lab('SALT',900,640,sat((pu-2.12)/.2),{size:46,bg:'#3a5a8a'});
  return fin(g,t); }
function sh3b(pu,u,t){ const c={x:560,y:700,z:1.04+.04*pu}, rise=E.o(seg(pu,.25,1.0)), kn=Math.sin(pu*14)*.5+.5, water=seg(pu,.1,.35)*(1-seg(pu,.5,.8));
  let g=tableTop()+bowlTop(560,700,'#f1e9d2',lerp(160,190,rise))+ball(560,700,lerp(96,168,rise),{soot:0,sw:5});
  g+=inkArm(-60,1000,500+kn*30,650+kn*20,{w:30,bend:-.1})+inkArm(1200,1000,630-kn*30,690-kn*20,{w:30,bend:.1});
  g+=jug(lerp(1000,880,E.o(seg(pu,0,.2))),440,lerp(0,-62,E.io(seg(pu,.05,.25)))*(1-seg(pu,.6,.9)),1.1)+inkArm(1300,260,950,350,{w:30});
  if(water>0) g+=`<path d="M780 540Q700 600 590 640" stroke="#6fb2e0" stroke-width="${N(18*water)}" fill="none" stroke-linecap="round" opacity=".9"/>`;
  g=cam(c,g,700)+lab('FLOUR + SALT + WATER',540,335,sat((pu-.3)/.2),{size:42,bg:'#2f5f9a'});
  return fin(g,t); }
function sh3c(pu,u,t){ const s=SC, c=gc(540,1.0), seg3=i=>seg(pu,.12+i*.4,.12+i*.4+.38,E.io);
  const ux=.62*seg(pu,.1,1.3), x=wx(300,ux,s), cur=[0,1,2].find(i=>seg3(i)<1)??2, ki=seg3(cur);
  const st=WIPES.map(([a,b],i)=>[a,b,lerp(470,780,seg3(i))]), cx=(WIPES[cur][0]+WIPES[cur][1])/2, by=lerp(470,780,ki);
  const hold=seg(pu,1.28,1.65), tx=lerp(cx-50,x+100,E.io(hold)), ty=lerp(by,560,E.io(hold));
  const pose={...SKEL.walk(ux),wst:[8,0,0]}, o={x,y:GY,s,dir:'right'};
  const pz=id(aim({...SKEL.mix(pose,SKEL.P('stand',{wst:[2,0,0]}),seg(pu,1.2,1.5))},o,'R',tx,ty,{out:.1}),pu,.1,3);
  let g=parlour({stripes:st,t}), bx=lerp(cx,x+150,E.io(hold));
  const Bh=heldAt(pz,o,'R',46,1.0); g+=cfig(pz,o,HW,{col:COAT.hw,expr:hold>.5?'smug':'determined',look:[.9,.1]})+ball(Bh[0],Bh[1],46,{soot:lerp(.5,.95,sat(pu/1.3)),rot:20+pu*70});
  for(let i=0;i<3;i++){ const age=((t*.7+i/3)%1)*1.4; g+=FX.smoke(965+age*8,745,age,85,{seed:11+i,life:1.4,rise:1.4,drift:-.4,pal:FX.SMOKE}); }
  const ar=sat((pu-1.15)/.2); g=cam(c,g)+lab('COAL SOOT',540,335,ar,{size:46})+(ar>.5?ln([540,380],[560,470],6,'#f6ecd2')+`<path d="M560 490L540 458L586 458Z" fill="#f6ecd2" stroke="#1d1a20" stroke-width="4" stroke-linejoin="round"/>`:'');
  return fin(g,t); }

/* ---------- 4 THE CRASH ---------- */
function sh4(t){ const u=t-S(4), P=part(4,u); return [sh4a,sh4b][P.i](P.pu,u,t); }
function sh4a(pu,u,t){ const s=SC, c=gc(540,1.0), out=E.io(seg(pu,.45,1.05)), inn=E.o(seg(pu,.85,1.4)), lower=seg(pu,1.0,1.7);
  const o={x:HWX,y:GY,s,dir:'right'}, base=SKEL.mix(SKEL.P('stand',{wst:[2,0,0]}),SKEL.P('stand',{hed:[10,0,0]}),lower);
  const pz=id(aim(base,o,'R',lerp(HWX+120,HWX+70,lower),lerp(690,820,E.io(lower)),{out:.1}),pu,.15,3), Bh=heldAt(pz,o,'R',46,1.0);
  let g=parlour({stripes:WIPES.map(([a,b])=>[a,b,780]),t,stoveX:900+out*520,radX:900+(1-inn)*520});
  g+=cfig(pz,o,HW,{col:COAT.hw,expr:pu<.9?'smug':'tired',look:[.9,.2]})+ball(Bh[0],Bh[1],46,{soot:.95,rot:20});
  g=cam(c,g)+lab('OIL & GAS HEAT',540,335,sat((pu-.55)/.2),{size:46});
  return fin(g,t); }
function sh4b(pu,u,t){ const s=SC, slump=E.io(seg(pu,.5,1.2)), k=.45+.55*E.i(seg(pu,.3,.85)), tilt=9*E.o(seg(pu,.6,1.0));
  const pts=partial([[0,.45],[.2,.2],[.4,.12],[.58,.2],[.72,.4],[.86,.85],[1.0,1.5]],k);
  const sl=SKEL.mix(ST,SKEL.P('stand',{wst:[18,0,0],hed:[26,0,0],hR:[.02,0,-.55],hL:[.02,0,-.55],gR:'relax',gL:'relax'}),slump);
  let g=officeBG(1-seg(pu,.7,1.1),t)+chart(330,440,420,280,pts,{tilt})+cfig(id(sl,pu,.12,4),{x:900,y:GY,s,dir:'ql'},JOE,{col:COAT.joe,expr:slump>.5?'sad':'neutral',look:[-.6,.5]})+briefcase(790,GY+4,1);
  g=cam(gc(540,1.0),g)+lab('1950s',540,335,sat((pu-.45)/.2),{size:46});
  return fin(jolt(shakeV(pu,.66,5,.3),g),t); }

/* ---------- 5 THE TEACHER ---------- */
function sh5(t){ const u=t-S(5), P=part(5,u); return [sh5a,sh5b,sh5c,sh5d,sh5e][P.i](P.pu,u,t); }
function sh5a(pu,u,t){ const s=SC, turn=E.io(seg(pu,1.0,1.9)), x=730, chalk=SKEL.P('stand',{hR:[.2,.3,.95],gR:'hold'}), wr=Math.sin(pu*12)*.05*(1-turn);
  const pose=id(SKEL.mix({...chalk,hR:[.2+wr,.3,.95]},SKEL.P('stand',{hR:[.15,.2,.1]}),turn),pu,.15,2);
  let g=classroom(t)+cfig(pose,{x,y:GY,s,dir:lerp(0,Math.PI,turn)},KAY,{col:null,expr:turn>.5?'happy':'neutral',look:[0,0]});
  g=cam(gc(560,1.0+.07*pu/2.87),g)+lab('NURSERY SCHOOL TEACHER, NEW JERSEY',540,335,sat((pu-.5)/.2),{size:34,bg:'#3a5a8a'})+lab('KAY ZUFALL',330,560,sat((pu-2.15)/.2),{size:46,bg:PAL.red});
  return fin(g,t); }
function sh5b(pu,u,t){ const s=SC, rd=seg(pu,.9,1.2), up=E.io(seg(pu,.9,1.25)), o={x:430,y:GY,s,dir:'qr'};
  const base=SKEL.mix(SKEL.P('stand',{hed:[24,0,0],hR:[.3,.45,-.38],hL:[.3,.45,-.38],gR:'hold',gL:'hold',wst:[6,0,0]}),SKEL.P('stand',{hed:[-6,0,0],hR:[.3,.45,-.3],hL:[.3,.45,-.3],gR:'hold',gL:'hold'}),up);
  let g=classroom(t)+rr(250,860,520,180,'#8a6234',{r:6,sw:6})+rr(236,834,548,34,'#a47a46',{r:6,sw:6});
  g+=cfig(id(base,pu,.1,2),o,KAY,{expr:rd>.5?'shock':'neutral',look:[0,.7]});
  const J=jts(base,o), lp=J.L, rp=J.R, mid=[(lp[0]+rp[0])/2,(lp[1]+rp[1])/2];
  g+=`<g transform="translate(${N(mid[0]+30)} ${N(mid[1]-10)}) rotate(-8)">${rr(-78,-70,156,120,'#f4efe0',{r:2,sw:4})}${[0,1,2,3,4].map(i=>ln([-60,-48+i*20],[(i%2?30:58),-48+i*20],3,'#8a826e')).join('')}${rr(-60,-52,50,34,'#cfc8b4',{sw:2.5})}</g>`;
  const ck=E.back(sat((pu-.8)/.35)), cx=745, cy=540;
  if(ck>0){ g+=`<g transform="translate(${cx} ${cy}) scale(${N(ck)}) translate(${-cx} ${-cy})">`+cloud(cx,cy,380,280)+tin(cx-105,cy+72,1.0)+ln([cx-40,cy-4],[cx+22,cy-4],8)+`<path d="M${cx+38} ${cy-4}L${cx+12} ${cy-24}L${cx+12} ${cy+16}Z" fill="${INKC}"/>`+STAR(cx+108,cy-4,58,PAL.dough,.2,5)+`</g>`; }
  g=cam(gc(560,1.1),g);
  return fin(g,t); }
function sh5c(pu,u,t){ const ks=SC*.55, press=i=>Math.max(0,Math.sin((pu-.15)*9+i*1.9))*14, orn=sat(pu/1.3);
  let g=classroom(t,{tree:0})+xmasTree(830,GY+14,1.0,orn)+lowTable(490,GY,700,125)+rr(230,GY-147,520,22,PAL.dough,{r:6,sw:4});
  const X=[290,490,690];
  X.forEach((x,i)=>{ const lick=i===1?seg(pu,.5,.8)*(1-seg(pu,1.1,1.3)):0, hop=i===1?0:.05*Math.max(0,Math.sin((pu-.45)*14+i))*seg(pu,.4,.55)*(1-seg(pu,.95,1.15));
    const tx=x+36, ty=GY-140+press(i);
    const base=SKEL.mix(SKEL.P('stand',{wst:[10,0,0],hed:[14,0,0]}),SKEL.P('stand',{wst:[4,0,0],hR:[.1,.35,.9],gR:'relax'}),lick), o={x,y:GY+22,s:ks,dir:'qr',z:hop};
    g+=cfig(id(lick>.1?base:aim(base,o,'R',tx,ty,{out:.1}),pu,.2,i+2),o,KIDS[i],{expr:lick>.4?'sad':'happy',look:[.6,.5]}); });
  X.forEach((x,i)=>{ const k=sat((pu-.2-i*.25)/.2); if(k>0) g+=(i%2?BELL(x+90,GY-152,22*k):STAR(x+90,GY-152,26*k,PAL.dough,.3,4)); });
  g=cam(gc(560,1.38),g);
  return fin(g,t); }
const DOORX=1400;
function doorFrame(){ return rr(DOORX-130,360,260,750,'#fff3c4',{sw:0})+rr(DOORX-150,340,300,780,'none',{r:4,sw:14,stroke:'#6a4a2a'})+rr(DOORX-150,330,300,24,'#8a6234',{sw:5}); }
function sh5d(pu,u,t){ const s=SC, go=E.io(seg(pu,.05,1.95)), ux=1.6*go, x=wx(260,ux,s), pan=E.io(seg(pu,1.2,2.05)), c={x:lerp(560,1300,pan),y:GY-150,z:1.0};
  const pose={...SKEL.walk(ux),hR:[.25,.35,.88],gR:'hold'}, o={x,y:GY,s,dir:'right'}, J=jts(pose,o);
  let g=classroom(t,{tree:1})+xmasTree(1000,GY+14,1.15,1)+doorFrame();
  g+=cfig(pose,o,KAY,{expr:'determined',look:[.9,0]})+STAR(J.R[0],J.R[1]-26,34,PAL.dough,.15,4.5);
  g=cam(c,g);
  return fin(g,t); }
function sh5e(pu,u,t){ const s=SC, c={x:1290,y:GY-150,z:1.0}, look=seg(pu,.5,1.0), grin=seg(pu,1.0,1.6), ko={x:1115,y:GY,s,dir:'right'};
  const kp=SKEL.mix(SKEL.P('stand',{hR:[.3,.35,.88],gR:'hold'}),SKEL.P('stand',{hR:[.3,.55,.05],gR:'hold'}),E.io(seg(pu,0,.45))), J=jts(kp,ko);
  const jp=SKEL.mix(SKEL.P('stand',{hL:[.05,.05,-.55],gL:'hold'}),SKEL.P('stand',{hL:[.05,.05,-.55],gL:'hold',hed:[-6,0,0],wst:[-3,0,0]}),E.io(grin)), jo={x:1370,y:GY,s,dir:'ql'}, jj=jts(jp,jo);
  let g=classroom(t,{tree:1})+xmasTree(1000,GY+14,1.15,1)+doorFrame();
  g+=cfig(id(kp,pu,.1,2),ko,KAY,{expr:'happy',look:[.9,0]})+STAR(J.R[0]+8,J.R[1]-26,34,PAL.dough,.15,4.5);
  g+=cfig(id(jp,pu,.1,4),jo,JOE,{col:COAT.joe,expr:pu<.45?'neutral':pu<1.15?'shock':'smug',look:[lerp(-.35,-.95,look),lerp(-.05,.15,look)]})+briefcase(jj.L[0],jj.L[1]+78,.9,-4);
  g=cam(c,g)+lab('HER BROTHER-IN-LAW, RAN KUTOL',540,318,sat((pu-.1)/.2),{size:32,bg:'#3a5a8a'})+lab('JOE McVICKER',540,392,sat((pu-.85)/.2),{size:46,bg:'#1d2a5a'});
  return fin(g,t); }

/* ---------- 6 THE NAME (payoff) ---------- */
function sh6(t){ const u=t-S(6), P=part(6,u); return [sh6a,sh6b,sh6c,sh6d][P.i](P.pu,u,t); }
function factoryIn(t,belt=0){ let g=wallBG('#a9b3a6','#6a6258');
  g+=rr(30,390,260,420,'#7e8a8c',{r:14,sw:7})+rr(54,350,212,52,'#6a7678',{r:10,sw:6})+ln([160,350],[160,250],14,'#6a7678')+rr(60,520,200,60,'#9aa6a8',{r:8,sw:4})+AT('VAT',160,562,40,'#3a4446')+ln([260,640],[360,700],14,'#6a7678');
  g+=rr(790,420,300,330,'#6e7a7c',{r:10,sw:7})+rr(820,460,100,70,'#cfd8d4',{r:6,sw:5})+circ(980,500,30,'#cfd8d4',{sw:5})+ln([980,500],[1000,480],5)+rr(820,600,230,40,'#505a5c',{r:6,sw:4});
  return g; }
function beltFront(t,off){ let g=rr(-60,840,1220,150,'#3a3d44',{r:8,sw:6})+rr(-60,830,1220,26,'#585c66',{sw:5});
  for(let i=-1;i<12;i++){ const x=((i*110+off)%1320)-110; g+=circ(x,925,30,'#6a6e78',{sw:5})+ln([x,925],[x+16,908],4); }
  return g; }
function sh6a(pu,u,t){ const s=SC, tx=lerp(130,900,seg(pu,.05,1.6,E.lin)), peel=seg(pu,.6,.95), fly=seg(pu,.7,1.4,E.o);
  const watch=SKEL.P('stand',{wst:[4,0,0],hed:[6,0,0]});
  let g=factoryIn(t)+cfig(id(watch,pu,.15,2),{x:420,y:GY,s,dir:'right'},NOAH,{col:COAT.noah,expr:'neutral',look:[.8,.3]})+cfig(id(SKEL.mix(ST,SKEL.P('stand',{hR:[.25,.5,.05],gR:'hold'}),seg(pu,.9,1.4)),pu,.15,4),{x:800,y:GY,s,dir:'ql'},JOE,{col:COAT.joe,expr:peel>.5?'happy':'neutral',look:[-.8,.4]});
  g+=beltFront(t,-pu*180);
  g+=tin(tx,845,1.0,{label:peel<1});
  const lx=tx-30-fly*90, ly=845-70-fly*330;
  if(peel>0&&peel<1.01) g+=`<g transform="translate(${N(lx)} ${N(ly)}) rotate(${N(fly*160)}) scale(1.9)">${rr(-46,-28,92,56,PAL.cream,{r:3,sw:3})}${AT('WALLPAPER',0,-4,14)}${AT('CLEANER',0,16,14)}</g>`;
  g+=`<g transform="translate(${N(tx+10)} 640) rotate(${N(-30*peel)} 0 0)">${rr(-16,-120,32,200,'#6a6e78',{r:8,sw:5})}</g>`;
  g=cam(gc(540,1.0+.05*pu/1.7),g);
  return fin(g,t); }
function sh6b(pu,u,t){ const s=SC, un=E.io(seg(pu,.1,1.1)), wrap=seg(pu,1.05,1.5), fall=E.o(seg(pu,1.45,2.3));
  const nod=Math.sin(pu*7)*7*seg(pu,1.3,1.7)*(1-seg(pu,2.2,2.45));
  const jo={x:205,y:GY,s,dir:'qr'}, jp=id(aim(SKEL.P('stand',{gR:'hold',hed:[-4,0,0]}),jo,'R',305,665,{out:.1}),pu,.15,3), H=heldAt(jp,jo,'R',0);
  const no={x:930,y:GY,s,dir:'ql'}, np=SKEL.P('stand',{hed:[8+nod,0,0]});
  const CX=760, CY=850, CK=1.2, cw=104*CK, ch=118*CK, x0=H[0]+10, x1=CX-cw/2, yT=H[1]-64, bh=128;
  let g=wallBG('#a9b3a6','#6a6258');
  g+=cfig(jp,jo,JOE,{col:COAT.joe,expr:fall>.3?'smug':'happy',look:[.8,.1]})+cfig(id(np,pu,.15,6),no,NOAH,{col:COAT.noah,expr:fall>.4?'shock':'happy',look:[-.7,.15]});
  g+=rr(CX-130,CY,260,170,'#8a6234',{r:6,sw:6})+can(CX,CY,CK,{label:''});
  // the tail: off the can's right side, over the desk corner, down to the floor and along it, out of the frame
  if(fall>0){ const d=`M${N(CX+cw/2-4)} ${N(CY-ch*.25)}Q${N(CX+cw/2+70)} ${N(CY-30)} ${N(CX+150)} ${N(CY+40)}Q${N(CX+175)} ${N(CY+150)} ${N(CX+150)} 1035Q${N(CX+120)} 1085 ${N(CX+230)} 1075L${N(CX+420)} 1062`;
    g+=`<path d="${d}" pathLength="1" stroke="${INKC}" stroke-width="44" fill="none" stroke-linecap="round" stroke-dasharray="${N(fall)} 2"/><path d="${d}" pathLength="1" stroke="${PAL.cream}" stroke-width="35" fill="none" stroke-linecap="round" stroke-dasharray="${N(fall)} 2"/>`; }
  // two turns round the can (front half of each turn), drawn as it wraps
  for(let i=0;i<2;i++){ const k=sat(wrap*2-i); if(k<=0) continue; const ya=CY-ch*(.78-i*.34), xa=CX-cw/2, xb=lerp(xa,CX+cw/2,k);
    g+=`<path d="M${N(xa)} ${N(ya)}L${N(xb)} ${N(ya+26*k)}L${N(xb)} ${N(ya+26*k+30)}L${N(xa)} ${N(ya+30)}Z" fill="${PAL.cream}" stroke="${INKC}" stroke-width="4" stroke-linejoin="round"/>`+ln([xa,ya+15],[xb,ya+15+26*k],3,PAL.red); }
  // the banner from the roll in Joe's hand to the can's left edge, unrolling left to right
  const bw=(x1-x0)*un;
  if(bw>2) g+=`<clipPath id="rbclip"><rect x="${N(x0)}" y="${N(yT-10)}" width="${N(bw)}" height="${bh+20}"/></clipPath><g clip-path="url(#rbclip)">${rr(x0,yT,x1-x0,bh,PAL.cream,{r:3,sw:6})}${rr(x0,yT,x1-x0,10,PAL.red,{sw:0})}${rr(x0,yT+bh-10,x1-x0,10,PAL.blue,{sw:0})}${AT("KUTOL'S RAINBOW",(x0+x1)/2,yT+60,42)}${AT('MODELING COMPOUND',(x0+x1)/2,yT+109,36)}</g>`
    +`<path d="M${N(x0+bw)} ${N(yT)}Q${N(x0+bw+22)} ${N(yT+bh/2)} ${N(x0+bw)} ${N(yT+bh)}" stroke="${INKC}" stroke-width="4" fill="${PAL.cream}"/>`;
  g+=rr(x0-18,yT-8,30,bh+16,PAL.cream,{r:12,sw:5})+ln([x0-3,yT-8],[x0-3,yT+bh+8],3,'#cdbf9e');                 // the roll
  g=cam(gc(560,1.0+.1*E.io(sat(pu/2.45))),g);                   // slow push while the label unrolls and spills
  return fin(g,t); }
function sh6c(pu,u,t){ const z=2.0+.12*pu/.85, blink=Math.max(0,1-Math.abs(pu-.55)/.07);
  const kp=SKEL.P('stand',{hR:[.2,.28,.82],gR:'hold'}), o={x:540,y:GY,s:SC,dir:'front'}, J=jts(kp,o);
  let g=wallBG('#bcd0b4','#9a7a52')+cfig(id(kp,pu,.08,2),o,KAY,{expr:'smug',look:[0,0],blink});
  g+=STAR(J.R[0]+4,J.R[1]-30,46,'none',.1,7)+STAR(J.R[0]+4,J.R[1]-30,38,'#d4d8de',.1,3);
  g=cam({x:540,y:GY-1.8*SC,z},g,640);
  return fin(g,t); }
function sh6d(pu,u,t){ const s=SC, rip=seg(pu,1.45,1.75), slap=E.back(sat((pu-1.76)/.22)), z=lerp(1.0,1.22,E.io(seg(pu,1.0,2.7)));
  const cx=540, cy=830, ck=1.45, LY=cy-118*ck*.55;
  const bo={x:285,y:GY,s,dir:'qr'}, bp=id(aim(SKEL.P('stand',{wst:[20,0,0],hed:[16,0,0],gR:'hold'}),bo,'R',352+14*Math.sin(pu*20),800,{out:.1}),pu,.1,3);
  const ko={x:680,y:GY,s,dir:'ql'}, kT=keys(pu,[[0,[610,820],E.io],[.9,[600,760],E.io],[1.45,[600,760],E.io],[1.75,[760,600],E.io],[1.78,[760,600],E.io],[1.98,[595,LY+10]]]);
  const kp=id(aim(SKEL.P('stand',{wst:[10,0,0],gR:'hold'}),ko,'R',kT[0],kT[1],{out:.1}),pu,.1,4), KH=heldAt(kp,ko,'R',0);
  let g=kitchenNight(t);
  g+=cfig(bp,bo,BOB,{expr:'determined',look:[.7,.6]})+cfig(kp,ko,KAY,{expr:slap>.4?'happy':'smug',look:[-.8,.3]});
  g+=rr(120,840,830,190,'#8a6234',{r:8,sw:6})+rr(100,820,870,34,'#a47a46',{r:6,sw:6});
  g+=rr(170,800,60,22,'#e8c46a',{r:3,sw:4})+ln([200,800],[200,730],7,'#3a2a1a')+`<path d="M160 730L240 730L222 690L178 690Z" fill="#e8c46a" stroke="${INKC}" stroke-width="5"/>`;
  g+=paperSheet(352,818,140,36,2,0)+[[300,800],[430,806],[720,804]].map(([x,y],i)=>circ(x,y,17-i*2,'#fbf6e6',{sw:3.5})).join('');
  g+=can(cx,cy,ck,{label:'',lid:1});
  if(rip<=0){ const w=104*ck-8*ck; g+=rr(cx-w/2,cy-118*ck*.84,w,118*ck*.58,PAL.cream,{r:3,sw:3*ck})+AT("KUTOL'S RAINBOW",cx,cy-118*ck*.62,13*ck)+AT('MODELING COMPOUND',cx,cy-118*ck*.45,11*ck)+rr(cx-w/2,cy-118*ck*.84,w,8,PAL.red,{sw:0})+rr(cx-w/2,cy-118*ck*.28,w,8,PAL.blue,{sw:0}); }
  if(rip>0&&pu<1.9){ const a=sat(1-seg(pu,1.76,1.9)), d=`M${N(cx-40)} ${N(cy-110)}Q${N(lerp(cx+40,KH[0]-60,rip))} ${N(lerp(cy-120,KH[1]+80,rip))} ${N(KH[0])} ${N(KH[1])}`;
    g+=`<g opacity="${N(a)}"><path d="${d}" stroke="${INKC}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${PAL.cream}" stroke-width="30" fill="none" stroke-linecap="round"/></g>`; }
  if(slap>0.05){ const w=104*ck-8*ck, sc=lerp(1.6,1,sat(slap)); g+=`<g transform="translate(${cx} ${N(LY)}) scale(${N(sc)}) translate(${-cx} ${N(-LY)})">`+rr(cx-w/2-6,cy-118*ck*.84,w+12,118*ck*.58,PAL.cream,{r:3,sw:4})+AT('PLAY-DOH',cx,cy-118*ck*.45,36*ck,PAL.red)+`</g>`; }
  g=cam(gc(540,z),g)+lab('KAY & BOB ZUFALL',540,335,sat((pu-.1)/.2),{size:46,bg:'#6a1f2a'});
  return fin(jolt(shakeV(pu,1.78,9,.3),g),t); }
/* ---------- 7 TAKE-OFF ---------- */
function sh7(t){ const u=t-S(7), P=part(7,u); return [sh7a,sh7b,sh7c_,sh7c,sh7d][P.i](P.pu,u,t); }
function sh7a(pu,u,t){ const s=SC, take=seg(pu,.7,1.35), k=.92;
  const rows=[[428,730],[540,730],[652,730],[484,624],[596,624],[540,518]]; let g=counterStore();
  const pick=3.5;  // the shopper takes the lower-right can (index 2) at the end
  const o={x:880,y:GY,s,dir:'ql'}, reach=seg(pu,.2,.8), base=SKEL.mix(ST,SKEL.P('stand',{wst:[6,0,0]}),reach);
  const hT=[lerp(700,725,E.io(take)),lerp(640,700,E.io(take))+0], pz=id(aim(base,o,'R',hT[0]-18,hT[1]+10,{out:.1}),pu,.2,3);
  g+=cfig(pz,o,SHOPPER,{expr:take>.5?'happy':'neutral',look:[-.8,.1]});
  rows.forEach(([x,y],i)=>{ if(i===2&&take>0){ g+=can(lerp(x,hT[0],E.io(take)),lerp(y,hT[1]+90,E.io(take)),k,{}); } else g+=can(x,y+8*(i===2?0:0),k,{}); });
  g=cam(gc(540,1.0),g)+lab('1956',250,335,sat((pu-.2)/.2),{size:46});
  return fin(g,t); }
function sh7b(pu,u,t){ const kb=(i)=>Math.sin(pu*11+i*2)*10, squeeze=.5+.5*Math.sin(pu*15);
  let g=wallBG('#d9c6a0','#7a3a3a')+rr(300,720,480,290,'#7a5430',{r:6,sw:6})+rr(280,700,520,30,'#a47a46',{r:5,sw:6})+tvSet(540,700,1.0);
  g+=`<clipPath id="tvclip"><rect x="${N(540-420*.42)}" y="${N(700-360*.9)}" width="${N(420*.62)}" height="${N(360*.78)}" rx="36"/></clipPath><g clip-path="url(#tvclip)">`+rr(300,340,300,300,'#dfe6dc',{sw:0})+rr(300,560,300,100,'#b9c6b8',{sw:0})
   +figS(SKEL.mix(ST,SKEL.P('stand',{hR:[.3,.45,.5],hL:[.3,.45,.5],gR:'hold',gL:'hold'}),.7),{x:440,y:645,s:135,dir:'front',expr:'happy',look:[0,.2],...HOST})
   +`<ellipse cx="440" cy="${N(548+squeeze*6)}" rx="${N(34+squeeze*10)}" ry="${N(26-squeeze*6)}" fill="${PAL.dough}" stroke="${INKC}" stroke-width="4"/></g>`;
  [[420,0],[660,1]].forEach(([x,i])=>{ g+=figS(id(SKEL.P('stand',{hR:[.3,.4,.72+Math.sin(pu*8+i)*.05],gR:'flat'}),pu,.2,i+3),{x,y:GY+40,s:SC*.55,dir:'back',...KIDS[i]}); });
  g=cam({x:500,y:620,z:1.38+.06*pu/1.3},g,640)+lab("KIDS' TV",185,600,sat((pu-.1)/.2),{size:44,bg:'#3a5a8a'});
  return fin(g,t); }
function sh7c_(pu,u,t){ const s=SC, k=sat(pu/.5), pts=partial([[0,.9],[.2,.85],[.4,.7],[.6,.45],[.78,.1],[.9,-.5],[1,-1.5]],k);
  let g=officeBG(1,t)+chart(340,420,400,290,pts,{tilt:-2*Math.sin(pu*30)*seg(pu,.3,.6)})+cfig(id(SKEL.mix(ST,SKEL.P('stand',{hR:[.35,.3,.95],hL:[.35,.3,.95],gR:'hold',gL:'hold'}),seg(pu,.2,.55)),pu,.1,4),{x:900,y:GY,s,dir:'ql'},JOE,{col:COAT.joe,expr:'happy',look:[-.7,-.4]})+briefcase(780,GY+4,1);
  g=cam(gc(540,1.0),g);
  return fin(g,t); }
const yearLeaf=(x,y,yr,k=1)=>`<g transform="translate(${N(x)} ${N(y)}) scale(${k})">${rr(-150,-165,300,330,'#fbf6e6',{r:8,sw:6})}${rr(-150,-165,300,70,PAL.red,{r:8,sw:6})}${circ(-90,-165,9,'#d9d2c2',{sw:3})}${circ(90,-165,9,'#d9d2c2',{sw:3})}${AT(String(yr),0,45,130)}${[0,1,2].map(r=>[0,1,2,3,4,5].map(c=>rr(-100+c*36,82+r*24,24,12,'#c9bfa8',{sw:0})).join('')).join('')}</g>`;
function sh7c(pu,u,t){ const f=.14, n=clamp(Math.floor((pu-.12)/f),0,9), local=((pu-.12)/f)-n, fl=pu>.12&&n<9?E.i(sat(local*1.2)):0, yr=1956+n;
  const cans=[[360,null],[480,PAL.red],[600,PAL.yellow],[720,PAL.blue]], tms=[0,.35,.65,.95];
  let g=wallBG('#dccfae','#8a6a44');
  g+=yearLeaf(540,590,Math.min(1965,yr+1),1.15)+(pu>.12&&n<9?`<g transform="translate(${N(540-fl*900)} ${N(590-fl*500)}) rotate(${N(-fl*70)}) translate(-540 -590)">${yearLeaf(540,590,yr,1.15)}</g>`:'');
  g+=shelfBoard(180,940,720);
  cans.forEach(([x,col],i)=>{ const k=i===0?1:E.back(sat((pu-tms[i]-.1)/.22)); if(k>0) g+=can(x,936,.72*k,{stripe:col}); });
  g=cam(gc(540,1.0),g)+lab('1956 - 1965',540,335,sat((pu-.1)/.2),{size:42,bg:'#6a1f2a'});
  return fin(g,t); }
function sh7d(pu,u,t){ const s=SC, push=E.io(seg(pu,.35,.85)), back=E.io(seg(pu,.9,1.45)), open=E.o(seg(pu,1.45,1.75));
  const jo={x:290,y:GY,s,dir:'qr'}, bo={x:830,y:GY,s,dir:'ql'};
  const jp=SKEL.mix(ST,SKEL.P('stand',{hR:[.2,.45,.28],gR:'hold',wst:[8,0,0]}),seg(pu,.2,.6)), bp=SKEL.mix(ST,SKEL.P('stand',{hL:[.2,.45,.28],gL:'hold',wst:[6,0,0]}),seg(pu,.8,1.2));
  let g=boardroom()+cfig(id(jp,pu,.12,2),jo,JOE,{col:COAT.joe,expr:'happy',look:[.8,.1]})+cfig(id(bp,pu,.12,5),bo,GMB,{col:'#4a4a52',expr:'smug',look:[-.8,.1]});
  g+=rr(-60,800,1200,310,'#5e3b1f',{r:10,sw:6})+rr(-80,772,1240,40,'#8a5a30',{r:8,sw:6});
  g+=can(lerp(380,560,push),808,.95,{});
  const bx=lerp(1000,720,back), by=792, sig=open;
  g+=paperSheet(bx,by,170,96,-4,4)+(sig>0?`<path d="M${N(bx-60)} ${N(by+30)}q14 -22 26 0t26 0t26 -4" pathLength="1" stroke-dasharray="${N(sig)} 2" stroke="${PAL.red}" stroke-width="5" fill="none" stroke-linecap="round"/>`:'');
  g=cam(gc(540,1.0),g)+lab('GENERAL MILLS, 1965',540,325,sat((pu-.3)/.2),{size:44,bg:'#6a6a70'})+ttl('$3,000,000',548,462,92,'#7fd27a',{k:sat((pu-1.6)/.2),fam:AN,wt:400,sw:.14});
  return fin(g,t); }

/* ---------- 8 PAYOFF / BUTTON ---------- */
function sh8(t){ const u=t-S(8), P=part(8,u); return [sh8a,sh8b,sh8c,sh8d][P.i](P.pu,u,t); }
const CANCOL=[null,PAL.red,PAL.yellow,PAL.blue,PAL.green];
function sh8a(pu,u,t){ const n=16, tilt=E.io(seg(pu,.7,2.14)), c={x:540,y:GY-150-tilt*1250,z:1.0};
  let g=rr(-1400,-3200,4000,4400,'#cfe3ee',{sw:0})+rr(-1400,-1800,4000,1800,'#e6f0f3',{sw:0,op:.7})+rr(-1400,1010,4000,1300,'#a89b86',{sw:0})+rr(-1400,1010,4000,24,'#00000020',{sw:0});
  for(let i=0;i<6;i++) g+=cloud(150+i*230+(i%2)*60,-100-i*210,260,120,1,false);
  for(let i=0;i<n;i++){ const k=E.back(sat((pu-.1-i*.075)/.26)); if(k>0) g+=can(690+Math.sin(i*2.3)*9+(Math.sin(pu*4+i)*i*.7),GY-i*104,.95*Math.min(k,1.08),{stripe:CANCOL[i%5]}); }
  g+=cfig(id(SKEL.P('stand',{hed:[-20,0,0]}),pu,.1,2),{x:400,y:GY,s:SC*.8,dir:'qr'},MKID,{expr:'shock',look:[.6,-.9]});
  g=cam(c,g)+lab('3,000,000,000+ CANS',300,335,sat((pu-.75)/.2),{size:44,bg:'#2f5f9a'});
  return fin(g,t); }
function wisps(x,y,t,k,col='#9fd8b4'){ let g=''; for(let i=0;i<3;i++){ const a=((t*.7+i/3)%1), yy=y-a*220*k, xx=x+(i-1)*34+Math.sin(a*7+i*2)*18;
  g+=`<path d="M${N(xx)} ${N(yy+40)}q${N(18)} -18 0 -36t0 -36t0 -36" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${N(k*(1-a)*.95)}"/>`; } return g; }
function sh8b(pu,u,t){ const s=SC*.6, o={x:420,y:GY,s,dir:'qr'}, sn=seg(pu,.9,1.6), pop=seg(pu,.25,.6), lid=seg(pu,.45,1.0);
  const base=SKEL.mix(SKEL.mix(ST,SKEL.P('stand',{hR:[.22,.42,-.5],hL:[.22,.42,-.5],gR:'hold',gL:'hold'}),seg(pu,0,.3)),SKEL.P('stand',{hR:[.18,.45,-.24],hL:[.18,.45,-.24],gR:'hold',gL:'hold',hed:[10,0,0]}),sn);
  const J=jts(base,o), mid=[(J.L[0]+J.R[0])/2,(J.L[1]+J.R[1])/2];
  let g=livingModern()+shelfBoard(700,540,300)+cfig(id(base,pu,.12,3),o,MKID,{expr:sn>.5?'happy':'neutral',look:[.6,.3],blink:sn>.5?1:0});
  g+=can(mid[0]+24,mid[1]+46,.62,{lid:lid<.1})+(lid>0&&lid<1?`<ellipse cx="${N(mid[0]+24+lid*70)}" cy="${N(mid[1]-60-Math.sin(lid*Math.PI)*120)}" rx="34" ry="8" fill="${PAL.metal}" stroke="${INKC}" stroke-width="4" transform="rotate(${N(lid*400)} ${N(mid[0]+24+lid*70)} ${N(mid[1]-60-Math.sin(lid*Math.PI)*120)})"/>`:'');
  g+=wisps(mid[0]+24,mid[1]-10,t,sn);
  g=cam(gc(470,1.75),g)+lab('2018',540,335,sat((pu-.2)/.2),{size:50});
  return fin(g,t); }
function sh8c(pu,u,t){ const z=2.1+.1*pu/2.25, stamp=sat((pu-1.64)/.14), sl=E.o(stamp), s=SC*.6, o={x:540,y:GY,s,dir:'front'};
  const base=SKEL.P('stand',{hR:[.15,.4,-.32],hL:[.15,.4,-.32],gR:'hold',gL:'hold',hed:[8,0,0]}), J=jts(base,o), mid=[(J.L[0]+J.R[0])/2,(J.L[1]+J.R[1])/2];
  let g=livingModern()+cfig(id(base,pu,.1,3),o,MKID,{expr:'happy',look:[0,.2],blink:1})+can(mid[0],mid[1]+50,.62,{lid:0,dough:PAL.dough})+wisps(mid[0],mid[1]-30,t,1,'#9fd8b4');
  g=cam({x:540,y:GY-1.55*s,z},g,700);
  const sp=lerp(2.2,1,sl), ink=stamp>0?`<g transform="translate(800 560) rotate(-10) scale(${N(sp*.9)})" opacity="${N(sat(stamp*3))}">${circ(0,0,130,'#c8372d33',{stroke:'#c8372d',sw:14})}${AT('R',0,52,160,'#c8372d')}${circ(0,0,150,'none',{stroke:'#c8372d',sw:5})}</g>`:'';
  g+=ink+lab('REGISTERED TRADEMARK',540,335,sat((pu-.95)/.2),{size:42,bg:'#6a1f2a'});
  return fin(jolt(shakeV(pu,1.66,8,.25),g),t); }
function sh8d(pu,u,t){ const s=SC*.6, o={x:690,y:GY,s,dir:'qr'}, rise=E.o(seg(pu,.05,.5)), set=E.io(seg(pu,.45,.95)), SY=860;
  const hT=[lerp(715,750,set),lerp(960,SY-28,rise)];
  const base=SKEL.P('stand',{wst:[4,0,0]}), pz=id(aim(base,o,'R',hT[0],hT[1],{out:.1}),pu,.1,3), H=heldAt(pz,o,'R',30,1.0);
  let g=livingModern()+shelfBoard(660,SY,380)+tin(915,SY,1.5)+cfig(pz,o,MKID,{expr:'happy',look:[.7,-.1]});
  g+=ball(H[0],Math.min(H[1],SY-30),30);
  g=cam(gc(780,1.5+.08*pu/1.23),g);
  return fin(g,t); }
const CUT_EP={1:[1.9],2:[2.27,4.52],3:[2.46,3.66],4:[1.75],5:[2.87,5.62,6.92,9.02],6:[1.71,4.16,5.0],7:[1.63,2.93,3.63,5.63],8:[2.14,4.29,6.54]};
const CUT_HOLD_EP=[];
const HOLD_OK_EP=[];
const SEQ=[1,2,3,4,5,6,7,8].map(n=>({from:n,r:[sh1,sh2,sh3,sh4,sh5,sh6,sh7,sh8][n-1],out:'cut'}));
SEQ.forEach((q,i)=>{ q.start=S(q.from); q.end=i+1<SEQ.length?S(SEQ[i+1].from):TOTAL; });
function overlays(t){ return mySubs(t); }
