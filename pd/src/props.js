/* pd: Play-Doh started out as wallpaper cleaner (1933-2018). Sets, props and costumes for the stick-rig build.
   Helpers (ln, rr, circ, lab, jts, smock, aim) are copied from ml/src (copy, don't import). World = screen at camera z=1; figures stand on GY.
   gc(x,z) is a camera that keeps the ground line at screen y 1110 whatever the zoom. Brief: pd/brief.md. */
const AN="Anton, sans-serif", GY=1110, INKC='#141016', PAPERC='#f3ede0';
const PAL={cream:'#f4ead0',soot:'#3b3633',sootD:'#2b2622',dough:'#efe6cf',doughD:'#cdbf9e',card:'#c9a46a',cardD:'#a58348',metal:'#b9bdc6',metalD:'#7e828c',
  red:'#c8372d',teal:'#2a7f78',blue:'#2f5f9a',yellow:'#e0b030',apron:'#cfe0ea',gold:'#dcae3e',goldD:'#8b6a20',wood:'#a77a4a',woodD:'#7e5630',
  floor:'#b58a58',floorD:'#8d6a3f',brick:'#b5654a',brickD:'#8e4a36',paper:'#f4ecd6',green:'#2e8b4e'};
const gc=(x,z=1)=>({x,y:GY-150/z,z});
const hexN=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hexMix=(a,b,k)=>{ const A=hexN(a),B=hexN(b); return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],k)).toString(16).padStart(2,'0')).join(''); };
const ln=(a,b,w=6,c=INKC,cap='round')=>`<path d="M${N(a[0])} ${N(a[1])}L${N(b[0])} ${N(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" fill="none"/>`;
const rr=(x,y,w,h,fill,{r=0,stroke=INKC,sw=5,op=1}={})=>`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" rx="${r}" fill="${fill}" ${sw?`stroke="${stroke}" stroke-width="${sw}"`:''} opacity="${op}"/>`;
const circ=(x,y,r,fill,{stroke=INKC,sw=5}={})=>`<circle cx="${N(x)}" cy="${N(y)}" r="${N(r)}" fill="${fill}" ${sw?`stroke="${stroke}" stroke-width="${sw}"`:''}/>`;
const lab=(txt,x,y,k=1,{size=46,bg='#1d1a20',fg='#f6ecd2',rot=0}={})=>tag(txt,x,y,size,bg,fg,{k,rot,fam:AN,wt:400});
const AT=(txt,x,y,size,fill=INKC,o={})=>ttl(txt,x,y,size,fill,{fam:AN,wt:400,sw:0,shadow:false,...o});   // plain Anton text, no outline

/* ---- joint lookup for props that sit on a figure (same projection as stick()) */
function jts(pose,{x=540,y=1100,s=260,dir='right',z=0,heads=5.2,persp=.06}={}){
  if(typeof pose==='string') pose=SKEL.POSES[pose];
  const YAW={right:-Math.PI/2,left:Math.PI/2,front:Math.PI,back:0,qr:-Math.PI*.75,ql:Math.PI*.75};
  const J=SKEL.skel(pose,{heads}), R=SKEL.Rz(typeof dir==='number'?dir:YAW[dir]), y0=J.ank0;
  const pj=p=>{ const q=SKEL.mv(R,p), k=1/(1+q[1]*persp); return [x+q[0]*s*k, y-(q[2]-y0+z)*s*k]; };
  const hand=sd=>{ const w=J.wr[sd], e=J.el[sd]; return pj([w[0]+(w[0]-e[0])*.22,w[1]+(w[1]-e[1])*.22,w[2]+(w[2]-e[2])*.22]); };
  return {L:hand('L'),R:hand('R'),head:pj(J.head),pj,J};
}
/* a coat / smock / apron drawn BEHIND the stick figure so its limbs show over it (copied from ml; col sets the cloth, hem 0..1 shortens it) */
function smock(pose,o,{col='#f8f5ec',hem=1,wid=1}={}){
  const j=jts(pose,o), J=j.J, pj=j.pj, s=o.s, nk=pj(J.neck);
  const sl=pj(J.sh.L), sr=pj(J.sh.R), kl=pj(J.kn.L), kr=pj(J.kn.R);
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2], w=(Math.max(Math.abs(sr[0]-sl[0]),s*.34)/2+s*.07)*wid;
  const top=mid(sl,sr), hem0=mid(kl,kr), hy0=Math.max(kl[1],kr[1])+s*.02;
  const hy=lerp(top[1]+s*.3,hy0,hem), hemx=lerp(top[0],hem0[0],hem), dx=hemx-top[0];
  const P=[[top[0]-w,top[1]+s*.02],[top[0]+w,top[1]+s*.02],[hemx+w*1.55,hy],[hemx-w*1.55,hy]];
  const d=`M${N(P[0][0])} ${N(P[0][1])}Q${N(top[0])} ${N(top[1]-s*.05)} ${N(P[1][0])} ${N(P[1][1])}L${N(P[2][0])} ${N(P[2][1])}Q${N(hemx)} ${N(hy+s*.06)} ${N(P[3][0])} ${N(P[3][1])}Z`;
  return `<path d="${d}" fill="${col}" stroke="${INKC}" stroke-width="${N(Math.max(3.5,s*.014))}" stroke-linejoin="round"/>`
    +ln([top[0]+dx*.1,top[1]+s*.05],[hemx+dx*.05,hy-s*.1],Math.max(2.5,s*.009),hexMix(col,'#000000',.18))
    +`<path d="M${N(top[0]-w*.45)} ${N(top[1]+s*.01)}L${N(top[0])} ${N(top[1]+s*.12)}L${N(top[0]+w*.45)} ${N(top[1]+s*.01)}" stroke="${INKC}" stroke-width="${N(Math.max(2.5,s*.01))}" fill="none" stroke-linejoin="round"/>`;
}
const fshade=(x,y,s,a=.22)=>`<ellipse cx="${N(x)}" cy="${N(y+5)}" rx="${N(s*.44)}" ry="${N(s*.07)}" fill="#2a1608" opacity="${a}"/>`;
/* solve a hand target on screen (tx,ty) for a prop held in the hand: returns the pose with hR/hL set (out fixed) (copied from ml) */
function aim(base,o,sd,tx,ty,{out=.12,it=8}={}){ const key='h'+sd; let f=.5,u=.3;
  const ev=(f,u)=>{ const j=jts({...base,[key]:[out,f,u]},o); return sd==='R'?j.R:j.L; };
  for(let i=0;i<it;i++){ const a=ev(f,u), d=.03, a1=ev(f+d,u), a2=ev(f,u+d), A=(a1[0]-a[0])/d, B=(a2[0]-a[0])/d, C=(a1[1]-a[1])/d, D=(a2[1]-a[1])/d;
    const ex=tx-a[0], ey=ty-a[1], det=A*D-B*C; if(Math.abs(det)<1e-3) break;
    f+=clamp((D*ex-B*ey)/det,-.4,.4); u+=clamp((-C*ex+A*ey)/det,-.4,.4); }
  return {...base,[key]:[out,f,u]}; }
/* where a held prop sits: the solved hand (not the aim target), pushed k*r along the forearm so the hand grips its edge (Stage D: props were drawn at unreachable targets) */
function heldAt(pose,o,sd='R',r=0,k=.55){ const j=jts(pose,o), w=j.pj(j.J.wr[sd]), e=j.pj(j.J.el[sd]), h=sd==='R'?j.R:j.L, L=Math.hypot(w[0]-e[0],w[1]-e[1])||1;
  return [h[0]+(w[0]-e[0])/L*r*k, h[1]+(w[1]-e[1])/L*r*k]; }
const wx=(x0,ux,s,dir='right')=>x0+(dir==='left'?-1:1)*STICK.walkX(ux)*s;     // planted-foot walk: strides ux
const dropSweat=(x,y,k)=>k<=0?'':`<path d="M${N(x)} ${N(y-18*k)}Q${N(x+11*k)} ${N(y+4*k)} ${N(x)} ${N(y+10*k)}Q${N(x-11*k)} ${N(y+4*k)} ${N(x)} ${N(y-18*k)}Z" fill="#8fd0f0" stroke="${INKC}" stroke-width="3"/>`;
const STAR=(x,y,r,fill=PAL.dough,rot=0,sw=4)=>{ let d=''; for(let i=0;i<10;i++){ const a=rot+i*Math.PI/5-Math.PI/2, rr2=i%2?r*.45:r; d+=(i?'L':'M')+N(x+Math.cos(a)*rr2)+' '+N(y+Math.sin(a)*rr2); }
  return `<path d="${d}Z" fill="${fill}" stroke="${INKC}" stroke-width="${sw}" stroke-linejoin="round"/>`; };
const BELL=(x,y,r,fill=PAL.dough)=>`<path d="M${N(x-r)} ${N(y+r*.7)}Q${N(x-r)} ${N(y-r)} ${N(x)} ${N(y-r)}Q${N(x+r)} ${N(y-r)} ${N(x+r)} ${N(y+r*.7)}Z" fill="${fill}" stroke="${INKC}" stroke-width="4" stroke-linejoin="round"/>`+circ(x,y+r*.85,r*.2,INKC,{sw:0});
const cloud=(x,y,w,h,k=1,tail=true)=>{ if(k<=0) return ''; const c=(dx,dy,r)=>`<ellipse cx="${N(x+dx*w)}" cy="${N(y+dy*h)}" rx="${N(r*w*k)}" ry="${N(r*h*k*1.05)}"/>`;
  return `<g fill="#fffdf4" stroke="${INKC}" stroke-width="5">${c(-.3,.05,.34)}${c(.1,-.18,.38)}${c(.34,.1,.3)}${c(0,.15,.4)}</g>`+(tail?`<g fill="#fffdf4" stroke="${INKC}" stroke-width="4"><circle cx="${N(x-w*.42)}" cy="${N(y+h*.6)}" r="${N(12*k)}"/><circle cx="${N(x-w*.5)}" cy="${N(y+h*.8)}" r="${N(7*k)}"/></g>`:''); };

/* ---- the dough ball. soot 0..1 = how much of the lower side is black (the side that touched the wall); rot turns the black side */
function ball(x,y,r,{soot=0,rot=0,sw=4}={}){
  let g=circ(x,y,r,PAL.dough,{sw:0});
  if(soot>0){ const d=1-2*sat(soot), c=Math.sqrt(Math.max(0,1-d*d)), ex=r*c, ey=r*d;
    g+=`<g transform="rotate(${N(rot)} ${N(x)} ${N(y)})"><path d="M${N(x-ex)} ${N(y+ey)}A${N(r)} ${N(r)} 0 ${d<0?1:0} 0 ${N(x+ex)} ${N(y+ey)}Z" fill="${PAL.sootD}"/><path d="M${N(x-ex)} ${N(y+ey)}Q${N(x-ex*.4)} ${N(y+ey-r*.18)} ${N(x)} ${N(y+ey)}T${N(x+ex)} ${N(y+ey)}" fill="${PAL.sootD}" stroke="none"/></g>`; }
  g+=circ(x,y,r,'none',{sw})+`<path d="M${N(x-r*.55)} ${N(y-r*.35)}Q${N(x-r*.3)} ${N(y-r*.7)} ${N(x+r*.1)} ${N(y-r*.68)}" stroke="#fffaf0" stroke-width="${N(Math.max(3,r*.1))}" fill="none" stroke-linecap="round" opacity=".8"/>`;
  return g; }

/* ---- our own tin and can: a plain cardboard cylinder with a metal lid, the label in Anton (no real logo, no real colours: brief section 1) */
function tin(x,y,k=1,{label=true}={}){ const w=96*k, h=118*k;
  let g=`<ellipse cx="${N(x)}" cy="${N(y+3*k)}" rx="${N(w*.56)}" ry="${N(8*k)}" fill="#2a1608" opacity=".25"/>`
   +rr(x-w/2,y-h,w,h,PAL.card,{r:6*k,sw:4*k})+rr(x-w/2-4*k,y-h-12*k,w+8*k,16*k,PAL.metal,{r:5*k,sw:4*k})+rr(x-w/2+8*k,y-h+10*k,10*k,h-20*k,'#ffffff',{sw:0,op:.16});
  if(label) g+=rr(x-w/2+5*k,y-h*.82,w-10*k,h*.56,PAL.cream,{r:3*k,sw:3*k})+AT('WALLPAPER',x,y-h*.58,15.5*k)+AT('CLEANER',x,y-h*.4,15.5*k)+ln([x-w*.3,y-h*.34],[x+w*.3,y-h*.34],2*k,'#a58348');
  return g; }
function can(x,y,k=1,{stripe=null,label='PLAY-DOH',lid=1,dough=null}={}){ const w=104*k, h=118*k;
  let g=`<ellipse cx="${N(x)}" cy="${N(y+3*k)}" rx="${N(w*.56)}" ry="${N(8*k)}" fill="#2a1608" opacity=".25"/>`+rr(x-w/2,y-h,w,h,PAL.card,{r:6*k,sw:4*k});
  if(dough) g+=`<ellipse cx="${N(x)}" cy="${N(y-h-6*k)}" rx="${N(w*.46)}" ry="${N(13*k)}" fill="${dough}" stroke="${INKC}" stroke-width="${N(4*k)}"/>`;
  else if(lid) g+=rr(x-w/2-4*k,y-h-12*k,w+8*k,16*k,PAL.metal,{r:5*k,sw:4*k});
  g+=rr(x-w/2+4*k,y-h*.84,w-8*k,h*.58,PAL.cream,{r:3*k,sw:3*k})+AT(label,x,y-h*.5,(label.length>8?17:21)*k);
  if(stripe) g+=rr(x-w/2+4*k,y-h*.3,w-8*k,h*.12,stripe,{r:2*k,sw:2.5*k});
  return g; }

/* ---- 1930s parlour (shots 1, 3c, 4a): roses wallpaper under soot, clean stripes, coal stove or gas radiator. stripes = [[x0,x1,yEnd]] cleaned from the top */
const WALLY=1010;
function stoveCoal(x,k=1,t=0){ const y=WALLY+30, fl=.6+.4*Math.sin(t*9)*Math.sin(t*5.3);
  let g=rr(x+58,-400,40,y-190+400,'#2e2a30',{sw:4})+rr(x+52,y-246,52,20,'#3a353d',{r:3,sw:4})                       // pipe
   +rr(x,y-200,160,160,'#2b272d',{r:10,sw:5})+rr(x-8,y-214,176,22,'#3a353d',{r:6,sw:5})
   +rr(x+22,y-150,116,70,'#14101a',{r:8,sw:4})+rr(x+30,y-142,100,54,'#ff9a2e',{r:6,sw:0,op:.55+.3*fl})+rr(x+38,y-134,84,38,'#ffd35a',{r:5,sw:0,op:.4+.3*fl})
   +ln([x+14,y-40],[x+10,y+4],10)+ln([x+146,y-40],[x+150,y+4],10)+ln([x+30,y-176],[x+130,y-176],4,'#5a5460');
  g+=`<path d="M${N(x-84)} ${N(y-70)}L${N(x-34)} ${N(y-70)}L${N(x-44)} ${N(y+4)}L${N(x-74)} ${N(y+4)}Z" fill="#3a353d" stroke="${INKC}" stroke-width="4" stroke-linejoin="round"/>`
   +[0,1,2,3].map(i=>circ(x-72+i*13,y-76-((i*7)%9),9,'#1b171d',{sw:2.5})).join('');                                   // coal scuttle
  return g; }
function radiator(x){ const y=WALLY+30; let g=ln([x+30,y-30],[x+30,y+10],10,'#9a948a')+ln([x+170,y-30],[x+170,y+10],10,'#9a948a')+rr(x,y-170,200,150,'#e8e2d0',{r:12,sw:5});
  for(let i=0;i<7;i++) g+=rr(x+14+i*25,y-158,14,128,'#cfc8b4',{r:6,sw:3});
  g+=rr(x-8,y-182,216,18,'#f4efe0',{r:6,sw:4})+circ(x+206,y-80,10,PAL.gold,{sw:3}); return g; }
function parlour({stripes=[],stoveX=900,radX=null,t=0,sootA=.74}={}){
  let g=rr(-1400,-400,4000,1410,'url(#roses)',{sw:0})+rr(-1400,-400,4000,1410,PAL.soot,{sw:0,op:sootA});
  for(let i=0;i<16;i++){ const x=-300+i*140+((i*37)%50); g+=`<rect x="${x}" y="-400" width="${10+(i%3)*9}" height="${1000+((i*61)%380)}" fill="#1a1618" opacity=".16"/>`; }
  for(const [x0,x1,y1] of stripes) g+=rr(x0,-400,x1-x0,y1+400,'url(#roses)',{sw:0})+ln([x0,-400],[x0,y1],3.5,'#6a5a4a')+ln([x1,-400],[x1,y1],3.5,'#6a5a4a')+circ((x0+x1)/2,y1,(x1-x0)/2,'url(#roses)',{sw:0})+`<path d="M${x0} ${y1}A${(x1-x0)/2} ${(x1-x0)/2} 0 0 0 ${x1} ${y1}" fill="none" stroke="#6a5a4a" stroke-width="3.5"/>`;
  g+=rr(-1400,WALLY-26,4000,56,'#6a4a2a',{sw:0})+rr(-1400,WALLY-30,4000,10,'#8a6a40',{sw:0})
   +rr(-1400,WALLY+30,4000,1100,'#9a6e42',{sw:0});
  for(let i=0;i<9;i++) g+=ln([-1400,WALLY+60+i*i*10+i*26],[2600,WALLY+60+i*i*10+i*26],3,'#00000033');
  for(let i=-8;i<=8;i++) g+=ln([540+i*90,WALLY+30],[540+i*400,1900],3,'#00000022');
  g+=rr(-1400,WALLY+30,4000,22,'#00000026',{sw:0});
  if(stoveX!==null&&stoveX<1500) g+=stoveCoal(stoveX,1,t);
  if(radX!==null&&radX<1500) g+=radiator(radX);
  return g; }

/* ---- Kutol's factory from the street (2a) */
function factoryExt(t){
  let g=rr(-1400,-600,4000,1750,'#cfe6ef',{sw:0})+rr(-1400,300,4000,500,'#eaf2e6',{sw:0,op:.6});
  g+=rr(-1400,1010,4000,1200,'#8f8470',{sw:0})+rr(-1400,1010,4000,26,'#b2a78f',{sw:0})+[0,1,2,3].map(i=>ln([-1400,1070+i*i*14+i*26],[2600,1070+i*i*14+i*26],3,'#00000022')).join('');
  const bx=240, by0=600, bw=760;
  g+=rr(bx+500,330,90,300,PAL.brickD,{sw:5})+rr(bx+490,318,110,26,'#6e3a2a',{sw:5});                                  // chimney
  g+=rr(bx,by0,bw,410,PAL.brick,{sw:6});
  for(let i=0;i<14;i++) g+=ln([bx,by0+14+i*28],[bx+bw,by0+14+i*28],2.5,'#00000028');
  for(let r=0;r<14;r++) for(let c=0;c<10;c++){ const x=bx+((r%2)*38)+c*76; if(x<bx+bw-4) g+=ln([x,by0+14+r*28-28+28],[x,by0+14+r*28],2.5,'#00000020'); }
  g+=rr(bx-16,by0-30,bw+32,34,'#7a3e2e',{sw:5});
  g+=rr(bx+170,by0+58,420,92,'#1d1a20',{r:6,sw:6})+AT('KUTOL SOAP',bx+380,by0+128,68,'#f6ecd2');                       // sign
  for(const wx0 of [bx+40,bx+560]) g+=rr(wx0,by0+190,130,130,'#ffe9a8',{r:4,sw:6})+ln([wx0+65,by0+190],[wx0+65,by0+320],5)+ln([wx0,by0+255],[wx0+130,by0+255],5);
  g+=rr(bx+300,by0+200,160,210,'#5e3b1f',{r:6,sw:6})+circ(bx+436,by0+312,9,PAL.gold,{sw:3});
  for(let i=0;i<3;i++){ const age=((t*.55+i/3)%1)*2.4; g+=FX.smoke(bx+545+age*10,318,age,150,{seed:3+i,life:2.4,rise:1.7,drift:.35}); }
  return g; }

/* ---- offices and rooms */
function wallBG(c1,c2,{floorY=WALLY}={}){ let g=rr(-1400,-400,4000,1400,c1,{sw:0});
  for(let x=-1400;x<2600;x+=120) g+=`<rect x="${x}" y="-400" width="60" height="1400" fill="#000" opacity=".035"/>`;
  g+=rr(-1400,floorY-250,4000,250,hexMix(c1,'#5a3a22',.45),{sw:0})+rr(-1400,floorY-254,4000,10,hexMix(c1,'#5a3a22',.7),{sw:0});
  g+=rr(-1400,floorY,4000,1200,c2,{sw:0});
  for(let i=0;i<9;i++) g+=ln([-1400,floorY+30+i*i*10+i*24],[2600,floorY+30+i*i*10+i*24],3,'#00000030');
  for(let i=-8;i<=8;i++) g+=ln([540+i*80,floorY],[540+i*360,1900],3,'#00000022');
  return g+rr(-1400,floorY,4000,20,'#00000020',{sw:0}); }
const officeBG=(sm=1,t=0)=>{ let g=wallBG('#d4c19a','#7a5a3a');
  g+=rr(110,420,250,300,'#cfe8f0',{r:4,sw:7})+rr(110,420,250,150,'#e9f4e8',{sw:0})+ln([235,420],[235,720],6)+ln([110,570],[360,570],6)
   +rr(250,620,60,100,PAL.brickD,{sw:3})+rr(246,604,68,18,'#6e3a2a',{sw:3});                                                          // the chimney outside the window
  if(sm>0) for(let i=0;i<2;i++){ const age=((t*.5+i/2)%1)*2; g+=`<g opacity="${N(sm)}">${FX.smoke(282+age*6,600,age,60,{seed:7+i,life:2,rise:1.2,drift:.3})}</g>`; }
  return g; };
const deskF=(x,y,w=420,h=170)=>rr(x,y,w,h,'#7a5430',{r:6,sw:6})+rr(x-14,y-26,w+28,34,'#9a7040',{r:5,sw:6})+rr(x+24,y+26,w-48,h-60,'#6a4626',{r:4,sw:3,op:.7})+circ(x+w/2,y+h*.45,8,PAL.gold,{sw:3});
const shelfWall=(x,y,w)=>rr(x,y,w,16,'#6a4a2a',{r:3,sw:5})+rr(x+6,y+16,16,34,'#6a4a2a',{sw:0})+rr(x+w-22,y+16,16,34,'#6a4a2a',{sw:0});
function cobweb(x,y,k=1){ let g=''; for(let i=0;i<5;i++){ const a=i*Math.PI/8; g+=ln([x,y],[x+Math.cos(a)*92*k,y+Math.sin(a)*92*k],2,'#7a7466'); }
  for(const r of [26,50,74]){ let d=''; for(let i=0;i<5;i++){ const a=i*Math.PI/8, m=i&&i<4?.86:1; d+=(i?'L':'M')+N(x+Math.cos(a)*r*k*m)+' '+N(y+Math.sin(a)*r*k*m); } g+=`<path d="${d}" fill="none" stroke="#7a7466" stroke-width="2"/>`; }
  return g; }
/* sales chart: pts = [[fx,fy]] with fy 0 = top of the board; the line is NOT clipped, so it can leave the board */
function chart(x,y,w,h,pts,{tilt=0,k=1}={}){ const P=pts.map(p=>[x+p[0]*w,y+p[1]*h]);
  let g=`<g transform="rotate(${N(tilt)} ${N(x+w/2)} ${N(y+h)})">`+rr(x-18,y-18,w+36,h+36,'#6a4a2a',{r:8,sw:6})+rr(x,y,w,h,'#f7f1de',{sw:4});
  for(let i=1;i<5;i++) g+=ln([x,y+h*i/5],[x+w,y+h*i/5],2,'#c9bfa0')+ln([x+w*i/5,y],[x+w*i/5,y+h],2,'#c9bfa0');
  g+=ln([x,y],[x,y+h],5)+ln([x,y+h],[x+w,y+h],5);
  g+=`<path d="M${P.map(p=>N(p[0])+' '+N(p[1])).join('L')}" fill="none" stroke="${PAL.red}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`+circ(P[P.length-1][0],P[P.length-1][1],12,PAL.red,{sw:4});
  return g+`</g>`; }
const briefcase=(x,y,k=1,rot=0)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${k})">`+rr(-56,-76,112,76,'#6a4630',{r:7,sw:5})+rr(-22,-90,44,16,'none',{r:6,sw:5})+rr(-50,-52,100,6,'#4a2e1e',{sw:0})+AT('KUTOL',0,-26,22,'#f4e3b8')+rr(-10,-48,20,12,PAL.gold,{r:2,sw:3})+`</g>`;
const stool=(x,y,w=130,h=96)=>rr(x-w/2,y-h,w,18,'#8a6234',{r:4,sw:5})+ln([x-w*.4,y-h+16],[x-w*.46,y],9,'#6a4a2a')+ln([x+w*.4,y-h+16],[x+w*.46,y],9,'#6a4a2a');
const paperSheet=(x,y,w,h,rot=0,lines=4)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})">${rr(-w/2,-h/2,w,h,'#fbf6e6',{r:2,sw:3.5})}${Array.from({length:lines},(_,i)=>ln([-w*.36,-h*.3+i*h*.2],[w*.36-(i%2)*w*.2,-h*.3+i*h*.2],2.5,'#8a826e')).join('')}</g>`;

/* ---- classroom (shot 5): snowy window, blackboard, low tables, a small tree */
function classroom(t,{tree=0}={}){ let g=wallBG('#bcd0b4','#9a7a52');
  g+=rr(60,330,300,300,'url(#gSnowSky)',{r:4,sw:7})+ln([210,330],[210,630],6)+ln([60,480],[360,480],6)+rr(48,628,324,20,'#8a6a40',{r:3,sw:5});
  for(let i=0;i<34;i++){ const sx=70+((i*83)%285), sy=330+((t*70+i*97)%300), r=3+(i%3); g+=circ(sx+Math.sin(t*2+i)*8,sy,r,'#ffffff',{sw:0}); }
  g+=rr(450,300,560,300,'#2f4a3a',{r:5,sw:9})+rr(450,596,560,18,'#8a6a40',{r:3,sw:4});
  g+=`<path d="M490 380Q540 350 590 390T700 380M490 470Q560 440 640 480" fill="none" stroke="#e8efe6" stroke-width="5" stroke-linecap="round" opacity=".6"/>`+AT('ABC',830,480,70,'#e8efe6',{op:.8})+STAR(940,545,30,'#e8efe6',0,3);
  if(tree>0) g+=xmasTree(1000,WALLY+34,1,tree);
  return g; }
function xmasTree(x,y,k=1,orn=0){ let g=rr(x-14*k,y-50*k,28*k,50*k,'#6a4a2a',{sw:4});
  for(let i=0;i<3;i++){ const w=(150-i*34)*k, yy=y-50*k-i*74*k; g+=`<path d="M${N(x-w/2)} ${N(yy)}L${N(x)} ${N(yy-110*k)}L${N(x+w/2)} ${N(yy)}Z" fill="#3f7a4a" stroke="${INKC}" stroke-width="5" stroke-linejoin="round"/>`; }
  const O=[[0,-250,0],[-34,-150,1],[30,-170,2],[-12,-100,3],[40,-96,0]]; O.forEach(([dx,dy,j],i)=>{ const kk=sat(orn*5-i); if(kk>0) g+=j%2?STAR(x+dx*k,y+dy*k,18*k*kk,PAL.dough,0,3.5):BELL(x+dx*k,y+dy*k,14*k*kk); });
  return g; }
const lowTable=(x,y,w=560,h=96)=>rr(x-w/2,y-h,w,26,'#c79a5e',{r:5,sw:5})+ln([x-w*.45,y-h+22],[x-w*.47,y],10,'#8a6234')+ln([x+w*.45,y-h+22],[x+w*.47,y],10,'#8a6234');

/* ---- night kitchen (6d), store counter (7a), TV room (7b), boardroom (7d), living room (8) */
function kitchenNight(t){ let g=wallBG('#58608f','#6e5a48',{floorY:WALLY});
  g+=rr(740,300,260,300,'#10183c',{r:4,sw:7})+ln([870,300],[870,600],6)+ln([740,450],[1000,450],6)+circ(930,380,26,'#f1f0e0',{sw:3})+circ(940,372,22,'#10183c',{sw:0});
  for(const [sx,sy] of [[780,350],[830,520],[960,520],[790,570]]) g+=circ(sx,sy,3,'#ffffff',{sw:0});
  g+=`<ellipse cx="450" cy="620" rx="560" ry="520" fill="url(#gLamp)"/>`;
  return g; }
function counterStore(){ let g=wallBG('#e9d9b0','#8a6a44');
  g+=rr(80,300,880,26,'#8a6a40',{r:3,sw:5})+rr(80,330,880,10,'#00000018',{sw:0});
  g+=rr(-60,760,1200,350,'#7a5430',{r:6,sw:6})+rr(-80,730,1240,44,'#a47a46',{r:6,sw:6})+rr(-20,800,1120,260,'#8a6234',{r:4,sw:4,op:.6});
  return g; }
function tvSet(x,y,k=1,{scr='#cfd8cf'}={}){ const w=420*k,h=360*k; let g=rr(x-w/2,y-h,w,h,'#7a5430',{r:20*k,sw:7*k})+rr(x-w*.42,y-h*.9,w*.62,h*.78,scr,{r:36*k,sw:6*k})+rr(x+w*.26,y-h*.86,w*.16,h*.7,'#5a3a1e',{r:6*k,sw:4*k});
  g+=circ(x+w*.34,y-h*.72,15*k,'#d9c9a0',{sw:3*k})+circ(x+w*.34,y-h*.5,15*k,'#d9c9a0',{sw:3*k})+ln([x-w*.2,y-h],[x-w*.34,y-h-70*k],5*k)+ln([x-w*.2,y-h],[x-w*.04,y-h-70*k],5*k)
   +ln([x-w*.4,y],[x-w*.42,y+34*k],12*k,'#5a3a1e')+ln([x+w*.4,y],[x+w*.42,y+34*k],12*k,'#5a3a1e');
  return g; }
function boardroom(){ let g=wallBG('#c8b690','#6a4630');
  g+=rr(120,330,260,200,'#cfe8f0',{r:4,sw:7})+ln([250,330],[250,530],5);
  g+=rr(-60,800,1200,310,'#5e3b1f',{r:10,sw:6})+rr(-80,772,1240,40,'#8a5a30',{r:8,sw:6});
  return g; }
function livingModern(){ let g=wallBG('#cfd9d2','#a89b86',{floorY:WALLY});
  g+=rr(60,380,230,180,'#cfe8f0',{r:4,sw:6})+ln([175,380],[175,560],5);
  g+=rr(330,420,140,180,'#e8c46a',{r:4,sw:6})+rr(348,440,104,140,'#7fb7d6',{sw:3})+circ(400,500,26,'#f6ecd2',{sw:3});
  g+=rr(-100,800,420,210,'#5a7f8a',{r:26,sw:6})+rr(-100,760,150,250,'#4a6a74',{r:22,sw:6});
  return g; }
const shelfBoard=(x,y,w)=>rr(x,y,w,24,'#8a6a44',{r:3,sw:5})+rr(x+8,y+24,18,40,'#6a4a2a',{sw:0})+rr(x+w-26,y+24,18,40,'#6a4a2a',{sw:0});

/* ---- costumes (stick() options). Silhouettes: housewife = long blue apron + bun; Noah = white lab coat + glasses + moustache; Joe = navy coat + tie + briefcase;
   Kay = red skirt + teal scarf + bun (warmest colours in the film); kids = small, no hats */
const HW={acc:{bun:1}};
const CLEO={acc:{bowtie:'#c8372d'}};
const NOAH={acc:{glasses:1,mus:'#d9d2c2'}};
const BUYER={hat:{kind:'bowler',col:'#3a3a40'},acc:{tie:'#2a5a3a'}};
const JOE={acc:{tie:'#1d2a5a'}};
const KAY={acc:{skirt:PAL.red,scarf:PAL.teal,bun:1}};
const BOB={acc:{glasses:1,tie:'#6a1f2a'}};
const KIDS=[{acc:{bun:1}},{acc:{scarf:'#e6c43a'}},{}];
const HOST={hat:{kind:'cap',col:'#3a5a8a',band:'#1c2a44'}};
const GMB={hat:{kind:'top',col:'#6a6a70',band:'#3a3a40'},acc:{tie:'#3a3a40'}};
const MKID={hat:{kind:'cap',col:'#d0402a',band:'#8a2a1a',visor:0}};
const SHOPPER={hat:{kind:'boater',col:'#e3c27a',band:'#6a3a5a'},acc:{scarf:'#6a3a5a'}};
const COAT={joe:'#2d3a66',noah:'#f8f5ec',hw:PAL.apron};

/* ---- shared poses (never switched: always tween/mix between them) */
const ST=SKEL.P('stand'), SHRUG=SKEL.P('stand',{hR:[.55,.12,-.18],hL:[.55,.12,-.18],gR:'splay',gL:'splay'});
const id=SKEL.idle, SC=345;
