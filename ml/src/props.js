/* ml: The Theft of the Mona Lisa (1911). Sets, props and costumes for the stick-rig build.
   World = screen at camera z=1. Figures stand on GY. gc(x,z) is a camera that keeps the ground line at GY whatever the zoom. */
const AN="Anton, sans-serif", GY=1110, INKC='#141016', PAPERC='#f3ede0';
const PAL={wall:'#e6d3a1',wallD:'#d2b97f',dado:'#b98d57',dadoD:'#8f6838',floorA:'#cfa56a',floorB:'#b98a52',gold:'#dcae3e',goldD:'#8b6a20',frame:'#5e3b1f',
  smock:'#f8f5ec',paper:'#f4ecd6',red:'#c8372d',teal:'#2a7f78'};
const gc=(x,z=1)=>({x,y:GY-150/z,z});
const hexN=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hexMix=(a,b,k)=>{ const A=hexN(a),B=hexN(b); return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],k)).toString(16).padStart(2,'0')).join(''); };
const ln=(a,b,w=6,c=INKC,cap='round')=>`<path d="M${N(a[0])} ${N(a[1])}L${N(b[0])} ${N(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" fill="none"/>`;
const rr=(x,y,w,h,fill,{r=0,stroke=INKC,sw=5,op=1}={})=>`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" rx="${r}" fill="${fill}" ${sw?`stroke="${stroke}" stroke-width="${sw}"`:''} opacity="${op}"/>`;
const circ=(x,y,r,fill,{stroke=INKC,sw=5}={})=>`<circle cx="${N(x)}" cy="${N(y)}" r="${N(r)}" fill="${fill}" ${sw?`stroke="${stroke}" stroke-width="${sw}"`:''}/>`;
const cap=(txt,k,{y=1166,size=170,fill='#f4ecd8',rot=0}={})=>ttl(txt,540,y,size,fill,{k,fam:AN,wt:400,sw:.13,rot,ls:3});
/* a label: dark plate, cream text, pops in (k 0..1) */
const lab=(txt,x,y,k=1,{size=46,bg='#1d1a20',fg='#f6ecd2',rot=0}={})=>tag(txt,x,y,size,bg,fg,{k,rot,fam:AN,wt:400});

/* ---- joint lookup for props that sit on a figure (same projection as stick()) */
function jts(pose,{x=540,y=1100,s=260,dir='right',z=0,heads=5.2,persp=.06}={}){
  if(typeof pose==='string') pose=SKEL.POSES[pose];
  const YAW={right:-Math.PI/2,left:Math.PI/2,front:Math.PI,back:0,qr:-Math.PI*.75,ql:Math.PI*.75};
  const J=SKEL.skel(pose,{heads}), R=SKEL.Rz(typeof dir==='number'?dir:YAW[dir]), y0=J.ank0;
  const pj=p=>{ const q=SKEL.mv(R,p), k=1/(1+q[1]*persp); return [x+q[0]*s*k, y-(q[2]-y0+z)*s*k]; };
  const hand=sd=>{ const w=J.wr[sd], e=J.el[sd]; return pj([w[0]+(w[0]-e[0])*.22,w[1]+(w[1]-e[1])*.22,w[2]+(w[2]-e[2])*.22]); };
  return {L:hand('L'),R:hand('R'),head:pj(J.head),pj,J};
}
/* a white workman's smock, drawn BEHIND the stick figure so its limbs show over it */
function smock(pose,o,{col=PAL.smock}={}){
  const j=jts(pose,o), J=j.J, pj=j.pj, s=o.s, c=pj(J.chest), nk=pj(J.neck);
  const sl=pj(J.sh.L), sr=pj(J.sh.R), kl=pj(J.kn.L), kr=pj(J.kn.R), hl=pj(J.hip.L), hr=pj(J.hip.R);
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2], w=Math.max(Math.abs(sr[0]-sl[0]),s*.34)/2+s*.07;
  const top=mid(sl,sr), hem=mid(kl,kr), hy=Math.max(kl[1],kr[1])+s*.02, dx=hem[0]-top[0];
  const P=[[top[0]-w,top[1]+s*.02],[top[0]+w,top[1]+s*.02],[hem[0]+w*1.55,hy],[hem[0]-w*1.55,hy]];
  const d=`M${N(P[0][0])} ${N(P[0][1])}Q${N(top[0])} ${N(top[1]-s*.05)} ${N(P[1][0])} ${N(P[1][1])}L${N(P[2][0])} ${N(P[2][1])}Q${N(hem[0])} ${N(hy+s*.06)} ${N(P[3][0])} ${N(P[3][1])}Z`;
  return `<path d="${d}" fill="${col}" stroke="${INKC}" stroke-width="${N(Math.max(3.5,s*.014))}" stroke-linejoin="round"/>`
    +ln([top[0]+dx*.1,top[1]+s*.05],[hem[0]+dx*.05,hy-s*.1],Math.max(2.5,s*.009),'#b9b2a0')
    +`<path d="M${N(top[0]-w*.45)} ${N(top[1]+s*.01)}L${N(top[0])} ${N(top[1]+s*.12)}L${N(top[0]+w*.45)} ${N(top[1]+s*.01)}" stroke="${INKC}" stroke-width="${N(Math.max(2.5,s*.01))}" fill="none" stroke-linejoin="round"/>`;
}

/* ---- the real painting (2026-12-02, Farrukh): Leonardo's Mona Lisa is public domain, and so is a faithful photo of it (US; EU DSM directive art. 14).
   ml/plates/monalisa.jpg is embedded by build_episode.py as PLATE_SRC.monalisa; it goes ONCE into the page's <defs> as #mlArt and every panel
   <use>s it, so frames stay small, and its load joins window.__fontsReady so no tool screenshots it half-decoded. Without the file: the drawn stick-lady. */
const ML_ART=(()=>{ if(typeof PLATE_SRC==='undefined'||!PLATE_SRC.monalisa||typeof document==='undefined') return false;
  const NS='http://www.w3.org/2000/svg', host=document.querySelector('#sv defs'); if(!host) return false;
  const im=document.createElementNS(NS,'image'); im.setAttribute('id','mlArt'); im.setAttribute('width','159'); im.setAttribute('height','231');
  im.setAttribute('preserveAspectRatio','xMidYMid slice');
  const ok=new Promise(r=>{ im.addEventListener('load',r); im.addEventListener('error',r); }); im.setAttribute('href',PLATE_SRC.monalisa); host.appendChild(im);
  window.__fontsReady=Promise.all([window.__fontsReady,ok]); return true; })();
/* ---- the little painting. k = scale (1 = 159 x 231 at the wall, the real panel's 77 x 53 cm proportion) */
function panel(x,y,k=1,{frame=true}={}){
  const W=159*k, H=231*k;
  let g=`<g transform="translate(${N(x)} ${N(y)})">`;
  if(frame) g+=rr(-W/2-7*k,-H/2-7*k,W+14*k,H+14*k,'#4a2f18',{r:5*k,sw:Math.max(3,4*k)});
  if(ML_ART) return g+`<use href="#mlArt" transform="translate(${N(-W/2)} ${N(-H/2)}) scale(${N(k*1000)/1000})"/>`+rr(-W/2,-H/2,W,H,'none',{r:2*k,sw:Math.max(2,3*k)})+`</g>`;
  g+=rr(-W/2,-H/2,W,H,'#8a7a46',{r:3*k,sw:0});
  g+=`<path d="M${N(-W/2)} ${N(H*.05)}Q${N(-W*.15)} ${N(-H*.04)} 0 ${N(H*.02)}T${N(W/2)} ${N(-H*.02)}L${N(W/2)} ${N(H*.5)}L${N(-W/2)} ${N(H*.5)}Z" fill="#6b6a3a" opacity=".8"/>`;
  g+=`<path d="M${N(-W*.5)} ${N(H*.5)}L${N(-W*.38)} ${N(H*.14)}Q0 ${N(H*.06)} ${N(W*.38)} ${N(H*.14)}L${N(W*.5)} ${N(H*.5)}Z" fill="#2c2418" stroke="${INKC}" stroke-width="${N(3*k)}"/>`;   // dress
  g+=`<path d="M${N(-W*.18)} ${N(H*.12)}Q0 ${N(H*.22)} ${N(W*.18)} ${N(H*.12)}" fill="none" stroke="#d9a35c" stroke-width="${N(5*k)}" stroke-linecap="round"/>`;
  g+=`<path d="M${N(-W*.34)} ${N(-H*.2)}Q${N(-W*.4)} ${N(H*.1)} ${N(-W*.3)} ${N(H*.12)}L${N(W*.3)} ${N(H*.12)}Q${N(W*.4)} ${N(H*.1)} ${N(W*.34)} ${N(-H*.2)}Q0 ${N(-H*.42)} ${N(-W*.34)} ${N(-H*.2)}Z" fill="#1b140e"/>`;   // hair
  g+=`<ellipse cx="0" cy="${N(-H*.14)}" rx="${N(W*.22)}" ry="${N(H*.17)}" fill="#e2b98a" stroke="${INKC}" stroke-width="${N(3*k)}"/>`;
  g+=`<circle cx="${N(-W*.09)}" cy="${N(-H*.18)}" r="${N(3*k)}" fill="${INKC}"/><circle cx="${N(W*.09)}" cy="${N(-H*.18)}" r="${N(3*k)}" fill="${INKC}"/>`;
  g+=`<path d="M${N(-W*.09)} ${N(-H*.08)}Q0 ${N(-H*.05)} ${N(W*.09)} ${N(-H*.09)}" fill="none" stroke="${INKC}" stroke-width="${N(3*k)}" stroke-linecap="round"/>`;   // the faint smile
  g+=`<path d="M${N(-W*.2)} ${N(H*.3)}Q0 ${N(H*.24)} ${N(W*.2)} ${N(H*.3)}" fill="#e2b98a" stroke="${INKC}" stroke-width="${N(3*k)}"/>`;   // folded hands
  return g+`</g>`;
}
/* four iron pegs where the painting hangs (cx,cy = centre of the painting). */
function pegs(cx,cy,k=1){ let g=''; for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ const x=cx+sx*84*k, y=cy+sy*118*k;
  g+=circ(x+3*k,y+5*k,9*k,'#00000030',{sw:0})+circ(x,y,8*k,'#4b4852',{sw:Math.max(2.5,3*k)})+circ(x-2*k,y-2*k,3*k,'#c9c6d2',{sw:0}); } return g; }
/* the pale rectangle where the painting used to hang (cleaner, unfaded wall) */
const patch=(cx,cy,k=1)=>rr(cx-95*k,cy-132*k,190*k,264*k,'#fffaea',{r:3,sw:0,op:1})+rr(cx-95*k,cy-132*k,190*k,264*k,'none',{r:3,stroke:'#bfa468',sw:Math.max(3,4*k),op:.85});

/* a small brass name plate (our own design, no museum lettering or logo) */
const plaque=(x,y,txt='MONA LISA')=>rr(x-150,y-30,300,62,'#e2c069',{r:6,stroke:PAL.goldD,sw:5})+ttl(txt,x,y+18,48,'#2a1c10',{fam:AN,wt:400,sw:0,shadow:false,ls:2});
/* ---- gallery (the Salon Carre): wall, dado, parquet, framed pictures. patch=true leaves the empty spot at (540,690). */
function frameArt(cx,cy,w,h,kind){
  let g=rr(cx-w/2-16,cy-h/2-16,w+32,h+32,PAL.gold,{r:4,stroke:PAL.goldD,sw:5})+rr(cx-w/2-3,cy-h/2-3,w+6,h+6,'#6b4a1c',{r:2,sw:0});
  const a=cx-w/2, b=cy-h/2;
  if(kind==='land'){ g+=rr(a,b,w,h,'#a9cde0',{sw:0})+circ(a+w*.75,b+h*.25,h*.12,'#fbe9a8',{sw:0})+`<path d="M${a} ${b+h}L${a} ${b+h*.62}Q${a+w*.3} ${b+h*.42} ${a+w*.55} ${b+h*.66}T${a+w} ${b+h*.58}L${a+w} ${b+h}Z" fill="#6f9a4e"/>`+`<path d="M${a+w*.4} ${b+h}Q${a+w*.5} ${b+h*.8} ${a+w*.62} ${b+h*.66}" stroke="#e1c98a" stroke-width="${h*.08}" fill="none"/>`; }
  else if(kind==='sea'){ g+=rr(a,b,w,h,'#c9dde8',{sw:0})+rr(a,b+h*.55,w,h*.45,'#4b86a8',{sw:0})+`<path d="M${a+w*.4} ${b+h*.56}L${a+w*.62} ${b+h*.56}L${a+w*.5} ${b+h*.28}Z" fill="#f6f1e2" stroke="${INKC}" stroke-width="3"/>`; }
  else if(kind==='port'){ g+=rr(a,b,w,h,'#3d2f22',{sw:0})+`<path d="M${a+w*.1} ${b+h}Q${a+w*.5} ${b+h*.62} ${a+w*.9} ${b+h}Z" fill="#6a2f33"/>`+`<ellipse cx="${a+w*.5}" cy="${b+h*.4}" rx="${w*.2}" ry="${h*.2}" fill="#e0b88e"/>`+`<path d="M${a+w*.28} ${b+h*.36}Q${a+w*.5} ${b+h*.1} ${a+w*.72} ${b+h*.36}Q${a+w*.7} ${b+h*.2} ${a+w*.5} ${b+h*.18}T${a+w*.3} ${b+h*.3}Z" fill="#241a12"/>`; }
  else { g+=rr(a,b,w,h,'#7c5b3b',{sw:0})+rr(a,b+h*.62,w,h*.38,'#a5784a',{sw:0})+circ(a+w*.32,b+h*.55,h*.12,'#c9453a',{sw:2})+circ(a+w*.52,b+h*.5,h*.14,'#e6a53a',{sw:2})+circ(a+w*.7,b+h*.56,h*.1,'#6f9a4e',{sw:2}); }
  return g;
}
const ART=[[300,690,130,190,'port'],[100,640,170,130,'land'],[-130,690,140,200,'port'],[-380,650,200,150,'sea'],[-640,660,150,210,'port'],
  [775,690,140,200,'port'],[975,640,170,130,'sea'],[1210,690,130,190,'port'],[1450,650,200,150,'land'],[1700,670,150,200,'port'],
  [200,440,200,130,'still'],[540,440,230,100,'sea'],[-100,440,170,120,'land'],[1020,440,160,120,'still'],[1300,450,200,120,'sea']];
function gallery({patchOn=true,pegsOn=true,dx=0}={}){
  let g=rr(-1400,-300,4000,1320,PAL.wall,{sw:0});
  for(let x=-1400;x<2600;x+=120) g+=`<rect x="${x}" y="-300" width="60" height="1320" fill="${PAL.wallD}" opacity=".22"/>`;
  g+=rr(-1400,60,4000,34,PAL.wallD,{sw:0})+rr(-1400,90,4000,10,PAL.gold,{sw:0})+rr(-1400,868,4000,10,PAL.goldD,{sw:0});
  g+=rr(-1400,878,4000,122,PAL.dado,{sw:0});
  for(let x=-1400;x<2600;x+=190) g+=rr(x+14,892,160,92,PAL.dadoD,{r:4,sw:0,op:.5});
  g+=rr(-1400,990,4000,18,PAL.dadoD,{sw:0});
  // parquet floor
  g+=rr(-1400,1000,4000,1100,PAL.floorA,{sw:0});
  for(let k=-24;k<=24;k++){ const xa=540+k*70, xb=540+k*70*3.2; g+=`<path d="M${xa} 1000L${xb} 2100" stroke="${PAL.floorB}" stroke-width="3" opacity=".7"/>`; }
  let y=1000, st=24; while(y<2100){ g+=`<path d="M-1400 ${N(y)}L2600 ${N(y)}" stroke="${PAL.floorB}" stroke-width="3" opacity=".6"/>`; y+=st; st*=1.18; }
  g+=`<rect x="-1400" y="1000" width="4000" height="60" fill="#00000012"/>`;
  g+=`<path d="M-1400 1090L2600 1090L2600 1330L-1400 1330Z" fill="#8e2f35"/><path d="M-1400 1090L2600 1090" stroke="${PAL.gold}" stroke-width="8"/><path d="M-1400 1330L2600 1330" stroke="${PAL.gold}" stroke-width="10"/><path d="M-1400 1122L2600 1122M-1400 1300L2600 1300" stroke="${PAL.gold}" stroke-width="3" opacity=".7"/>`;
  for(const [x,y,w,h,k] of ART) g+=frameArt(x,y,w,h,k);
  if(patchOn) g+=patch(540,690);
  if(pegsOn) g+=pegs(540,690);
  g+=plaque(540,856);     // Stage D: the name plate under the spot, so the hook reads without sound (an empty patch alone is just a pale rectangle)
  return g;
}
/* wall clock: hours = time of day (0..24) */
function clockAt(x,y,hours,r=46){ const am=(hours%1)*Math.PI*2, ah=(hours/12)*Math.PI*2; let g=circ(x,y,r+8,PAL.goldD,{sw:0})+circ(x,y,r,'#fbf6e6',{sw:5});
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; g+=ln([x+Math.sin(a)*r*.82,y-Math.cos(a)*r*.82],[x+Math.sin(a)*r*.94,y-Math.cos(a)*r*.94],3); }
  g+=ln([x,y],[x+Math.sin(ah)*r*.5,y-Math.cos(ah)*r*.5],6)+ln([x,y],[x+Math.sin(am)*r*.78,y-Math.cos(am)*r*.78],4)+circ(x,y,4,INKC,{sw:0});
  return g; }
/* sky badge: one day in a small window. k 0..1 = a whole day; sun then moon cross it. */
function skyBadge(x,y,k,w=190,h=96){
  const night=(1-Math.cos(k*Math.PI*2))/2, top=hexMix('#7fc4ee','#10183c',night), bot=hexMix('#d9eef8','#2b3470',night);
  const kk=(k*2)%1, isSun=k<.5, px=x-w*.34+w*.68*kk, py=y+h*.3-Math.sin(kk*Math.PI)*h*.62;
  return `<g><rect x="${N(x-w/2)}" y="${N(y-h/2)}" width="${w}" height="${h}" rx="14" fill="url(#bdg)" stroke="${INKC}" stroke-width="6"/><defs><linearGradient id="bdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><clipPath id="bdc"><rect x="${N(x-w/2)}" y="${N(y-h/2)}" width="${w}" height="${h}" rx="14"/></clipPath></defs>`
   +`<g clip-path="url(#bdc)">${circ(px,py,isSun?17:14,isSun?'#ffd85a':'#f1f0e0',{stroke:INKC,sw:3})}${isSun?'':circ(px+6,py-3,12,hexMix('#10183c',bot,.1),{sw:0})}${rr(x-w/2,y+h*.32,w,h*.2,'#5b5648',{sw:0})}</g></g>`; }
const dayTone=k=>`<rect x="-100" y="-100" width="1300" height="2200" fill="#1a2760" opacity="${N(.5*(1-Math.cos(k*Math.PI*2))/2*100)/100}" style="mix-blend-mode:multiply"/>`;

/* ---- costumes (stick() options) */
const VIS ={hat:'bowler',acc:{tie:'#7a2a2a'}};
const VIS2={hat:'boater',acc:{bowtie:'#2c3e6a',mus:'#e6dfcf'}};
const PERU={hat:{kind:'cap',col:'#6a5a3c',band:'#3a3020'},acc:{mus:'#e6dfcf'}};       // short, moustache
const WORKER={hat:{kind:'cap',col:'#5a6a82',band:'#2a3040'}};
const GUARD={hat:{kind:'cap',col:'#273a62',band:'#d2a73c'},acc:{mus:'#e6dfcf',tie:'#c9a24a'}};
const PERU_S=.88;       // Peruggia is about 5 ft 3: scale him down to .88 of the others

/* ---- a few shared poses (never switched: always tween/mix between them) */
const ST=SKEL.P('stand'), SHRUG=SKEL.P('stand',{hR:[.55,.12,-.18],hL:[.55,.12,-.18],gR:'splay',gL:'splay'});

const fshade=(x,y,s,a=.22)=>`<ellipse cx="${N(x)}" cy="${N(y+5)}" rx="${N(s*.44)}" ry="${N(s*.07)}" fill="#2a1608" opacity="${a}"/>`;
const flag=(x,y,k=1,ph=0)=>{ const w=70*k, h=48*k, wv=i=>Math.sin(ph*6+i*1.4)*5*k; let g=ln([x,y],[x,y-130*k],5*k,INKC);
  [['#2e8b4e',0],['#f4f1e6',1],['#c8372d',2]].forEach(([c,i])=>{ g+=`<path d="M${N(x+i*w/3)} ${N(y-128*k+wv(i))}L${N(x+(i+1)*w/3)} ${N(y-128*k+wv(i+1))}L${N(x+(i+1)*w/3)} ${N(y-128*k+h+wv(i+1))}L${N(x+i*w/3)} ${N(y-128*k+h+wv(i))}Z" fill="${c}" stroke="${INKC}" stroke-width="${N(2.5*k)}"/>`; }); return g; };
const bicorne=(x,y,k=1,rot=0)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${rot}) scale(${k})"><path d="M-46 8Q-30 -34 0 -28Q30 -34 46 8Q20 -6 0 -4Q-20 -6 -46 8Z" fill="#17131c" stroke="${INKC}" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-12" r="5" fill="#d33"/></g>`;
const cloud=(x,y,w,h,k=1)=>{ if(k<=0) return ''; const c=(dx,dy,r)=>`<ellipse cx="${N(x+dx*w)}" cy="${N(y+dy*h)}" rx="${N(r*w*k)}" ry="${N(r*h*k*1.05)}"/>`;
  return `<g fill="#fffdf4" stroke="${INKC}" stroke-width="5">${c(-.3,.05,.34)}${c(.1,-.18,.38)}${c(.34,.1,.3)}${c(0,.15,.4)}</g><g fill="#fffdf4" stroke="${INKC}" stroke-width="4"><circle cx="${N(x-w*.42)}" cy="${N(y+h*.6)}" r="${N(12*k)}"/><circle cx="${N(x-w*.5)}" cy="${N(y+h*.8)}" r="${N(7*k)}"/></g>`; };
const envelope=(x,y,k=1,rot=0)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${k})"><rect x="-34" y="-22" width="68" height="44" rx="3" fill="#fbf4de" stroke="${INKC}" stroke-width="4"/><path d="M-34 -22L0 6L34 -22" fill="none" stroke="${INKC}" stroke-width="4" stroke-linejoin="round"/></g>`;
