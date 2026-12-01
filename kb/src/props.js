/* ============================== props: The Kellogg Brothers (kb/) - STAGE C
   Costumes, six plate guides (flat colours -> engine/tools/gouache.py -> kb/plates/*.jpg), and the props the shots use.
   Props are in FIGURE UNITS (a figure is ~340 units tall at scale 1); shots wrap them in polish(svg,'prop'). */
Object.assign(TC,{
  // John Harvey: always white (suit, shirt, shoes), goatee + moustache, glasses, short and round. grey is raised per era with cos:{grey}
  jh:  {skin:'#f1c9a6',hair:'#f4f1ea',grey:.35,suit:true,top:'#f8f5ee',topDk:'#ddd7c6',shirt:'#fffdf7',tie:'#efe9da',pants:'#f4f0e6',shoe:'#fbf8f0',beard:true,mus:'thin',glasses:true,headS:1.2,build:1},
  // Will Keith: dark suit, clean-shaven, round dark glasses, taller and thinner, deadpan
  wk:  {skin:'#efc4a0',hair:'#3a2a1e',grey:0,suit:true,top:'#2b2e3c',topDk:'#1e212c',shirt:'#f4efe2',tie:'#7a2a30',pants:'#2b2e3c',shoe:'#120c08',glasses:true,headS:1.08,build:0},
  sec: {skin:'#f0cdaa',hair:'#4a3020',dress:true,top:'#d6dbe6',topDk:'#b6bccb',skirt:'#3a3a4c',belt:'#2a2a38',shoe:'#2a1e16',updo:true,fem:true,glasses:true,headS:1.16,build:.1},
  shop:{skin:'#e9bf9c',hair:'#6a4428',dress:true,top:'#d68a8a',topDk:'#b46a6a',skirt:'#6a3a4a',belt:'#4a2230',shoe:'#2a1e16',updo:true,fem:true,headS:1.16,build:.1},
  pt1: {skin:'#efc6a0',hair:'#8a5a2e',top:'#eef2f6',topDk:'#cfd6de',pants:'#eef2f6',shoe:'#e0e0dc',headS:1.14,build:.3},
  pt2: {skin:'#d9a37a',hair:'#2a1e16',dress:true,top:'#eef2f6',topDk:'#cfd6de',skirt:'#e4e9ef',belt:'#c8d0da',shoe:'#e0e0dc',updo:true,fem:true,headS:1.14,build:0},
});
const GYW=1010;                                   // ground line (world y) for figures in front of a plate
const fin=(g,t,o)=>finish(g,t,{boil:2.2,paper:.22,vig:.6,...(o||{})});
const GR=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const GP=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const GREQ=()=>(typeof window!=='undefined'&&window.GUIDE_REQ)||null;
const hasPlate=n=>typeof PLATE_SRC!=='undefined'&&!!PLATE_SRC[n];

/* ---------- plate guides: FLAT colours only (gouache.py supplies the brushwork); no readable lettering; ground line at y 1000 */
function shopfront(x,w,top,wall,trim,a1,a2){ let g=GR(x,top,w,1010-top,wall)+GR(x-8,top-26,w+16,34,trim); const n=Math.max(2,Math.floor(w/120));
  for(let i=0;i<n;i++){ const ww=(w-40)/n-24, wx=x+20+i*(w-40)/n; g+=GR(wx,top+60,ww,150,'#2d3b4a')+GR(wx-6,top+54,ww+12,10,trim); }
  const ay=top+290; g+=GP(`M${x} ${ay}H${x+w}L${x+w+14} ${ay+70}H${x-14}Z`,a1); for(let i=0;i<8;i+=2) g+=GP(`M${x+i*w/8} ${ay}h${w/8}l${i%4?-8:8} 70h${-w/8}Z`,a2);
  return g+GR(x+24,ay+92,w*.42,300,'#f1dfae')+GR(x+w*.56,ay+92,w*.28,340,'#4a3020'); }
function treeBlob(x,y,r,c1,c2){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c1}"/><circle cx="${x-r*.35}" cy="${y-r*.25}" r="${r*.62}" fill="${c2}"/><circle cx="${x+r*.4}" cy="${y+r*.1}" r="${r*.55}" fill="${c2}"/>`; }
const GUIDES={
  street:()=>{ let g=GR(-60,-60,1200,2040,'#c4e2f0')+GR(-60,330,1200,230,'#f2e6c8')+GR(-60,520,1200,120,'#fbe9c8')+GP('M-60 700Q80 600 200 660T460 640T700 650T940 620T1140 650V1010H-60Z','#6f9a5a');
    g+=shopfront(-30,400,470,'#a8553a','#7a3a28','#c8372d','#f3e6c8')+shopfront(430,330,380,'#d9c9a0','#a89868','#2f6f5a','#f3e6c8')+shopfront(760,360,500,'#8c4a38','#5e2c20','#c8372d','#f3e6c8');
    g+=GR(-60,990,1200,70,'#cdbb98')+GR(-60,1050,1200,16,'#8a7650')+GR(-60,1066,1200,900,'#b9996a');
    for(let i=0;i<9;i++) g+=GP(`M${i*140-30} 1090q70 -12 140 0l20 ${60+i%3*20}h-180z`,i%2?'#a98a5c':'#c3a475');   // ruts and cobbles in the road
    return g+GR(1010,610,14,400,'#2a2a30')+`<circle cx="1017" cy="600" r="30" fill="#f6e8b8"/>`; },
  san:()=>{ let g=GR(-60,-60,1200,2040,'#bcdcef')+GR(-60,300,1200,240,'#f6ecd0')+GP('M-60 640Q120 540 300 600T600 560T900 600T1140 560V1000H-60Z','#6a9a58');
    g+=GR(120,560,300,420,'#a8553a')+GR(660,560,300,420,'#a8553a')+GR(360,470,360,520,'#f1ead9')+GP('M340 470L540 360L740 470Z','#d9d1bd')+GR(340,466,400,24,'#cfc6ae');
    for(let r=0;r<3;r++) for(let c=0;c<4;c++){ g+=GR(150+c*68,600+r*110,38,70,'#2d3b4a')+GR(690+c*68,600+r*110,38,70,'#2d3b4a'); }
    for(let c=0;c<4;c++) g+=GR(400+c*68,500,42,480,'#fbf6ea'); g+=GR(440,820,200,160,'#4a3020');
    g+=GR(-60,990,1200,900,'#7fae5a')+GP('M470 990H610L900 1920H180Z','#e3d3a8')+treeBlob(70,820,150,'#4f7f3f','#6a9a4e')+treeBlob(1010,800,160,'#4f7f3f','#6a9a4e')+GR(56,840,28,150,'#5a3a22')+GR(996,820,28,170,'#5a3a22');
    for(let i=0;i<7;i++) g+=GR(i*160-30,1010,16,70,'#f3ead6')+GR(-60,1030,1200,10,'#f3ead6'); return g; },
  kitchen:()=>{ let g=GR(-60,-60,1200,2040,'#3c4458')+GR(-60,640,1200,340,'#7d8fa0');
    for(let i=0;i<14;i++) g+=GR(i*90-30,640,3,340,'#5f7183'); for(let j=0;j<4;j++) g+=GR(-60,640+j*85,1200,3,'#5f7183');
    g+=GR(70,180,300,400,'#2a1e16')+GR(90,200,260,360,'#16224a')+`<circle cx="270" cy="300" r="38" fill="#f4efd2"/>`+GR(218,200,12,360,'#2a1e16')+GR(90,372,260,12,'#2a1e16');
    g+=GR(640,300,380,16,'#5a3a22')+GR(640,480,380,16,'#5a3a22'); for(let i=0;i<6;i++) g+=GR(660+i*58,246,38,54,i%2?'#c8a24a':'#a86a3a')+GR(660+i*58,426,38,54,i%2?'#8aa89a':'#c8a24a');
    for(let i=0;i<4;i++) g+=`<circle cx="${700+i*90}" cy="${590+i%2*14}" r="${34-i*3}" fill="#9a9aa4"/>`;
    return g+GR(-60,980,1200,900,'#5a4030')+GR(-60,975,1200,12,'#3a2a1c')+[...Array(10)].map((_,i)=>GR(i*120-30,990,3,900,'#4a3424')).join(''); },
  office:()=>{ let g=GR(-60,-60,1200,2040,'#cbb68c')+GR(-60,760,1200,230,'#8a6a48')+GR(-60,752,1200,14,'#5e432a');
    g+=GR(640,210,340,400,'#5e432a')+GR(656,226,308,368,'#c4e2f0')+GR(796,226,12,368,'#5e432a')+GR(656,396,308,10,'#5e432a');
    for(let r=0;r<3;r++) for(let c=0;c<3;c++) g+=GR(60+c*190,520+r*70-r*0,170,66,r%2?'#d9c9a0':'#c8372d')+GR(60+c*190+12,520+r*70+12,146,18,'#f3e6c8');
    g+=GR(40,500,600,12,'#5e432a')+GR(40,360,200,260,'#b79a6a')+GR(60,380,160,200,'#f3e6c8');
    return g+GR(-60,990,1200,900,'#8a5a32')+[...Array(9)].map((_,i)=>GR(i*130-30,1000,3,900,'#6e4626')).join('')+GP('M180 1280H900L960 1700H120Z','#7a2e3a'); },
  court:()=>{ let g=GR(-60,-60,1200,2040,'#7a5434'); for(let i=0;i<10;i++) g+=GR(i*115-30,0,6,980,'#5e3e24')+GR(i*115-20,300,95,600,'#85603c');
    g+=GR(80,180,200,420,'#d8e4ee')+GR(800,180,200,420,'#d8e4ee')+GR(176,180,8,420,'#5e3e24')+GR(896,180,8,420,'#5e3e24');
    g+=GR(300,520,480,500,'#4a2f1c')+GR(280,500,520,40,'#5a3a22')+GR(330,560,420,380,'#3a2414')+GP('M360 330H720V500H360Z','#2c3e6a')+GR(360,330,360,20,'#d8b24a');
    return g+GR(-60,1010,1200,900,'#8a6a48')+GR(-60,1000,1200,14,'#4a2f1c')+GP('M240 1300H840L900 1760H180Z','#6a2a30')+GR(60,950,160,80,'#5a3a22')+GR(860,950,160,80,'#5a3a22'); },
  study:()=>{ let g=GR(-60,-60,1200,2040,'#7a5a4a'); for(let i=0;i<14;i++) g+=GR(i*86-30,0,24,960,'#6d4f40');
    g+=GR(30,260,380,720,'#5a3a24'); for(let r=0;r<5;r++){ g+=GR(46,290+r*135,348,10,'#3a2414'); for(let b=0;b<11;b++) g+=GR(52+b*31,200+r*135+80,24,72-(b%3)*8,['#8a2a30','#2c5e8a','#c8a24a','#3a6a4a','#6a4a8a'][(b+r)%5]); }
    g+=GR(600,200,340,460,'#3a2414')+GR(618,218,304,424,'#14213a')+`<circle cx="840" cy="330" r="30" fill="#f4efd2"/>`+GR(758,218,8,424,'#3a2414')+GP('M560 180H620V700H560Z','#6a2a30')+GP('M920 180H980V700H920Z','#6a2a30');
    return g+GR(-60,980,1200,900,'#4a3224')+GR(-60,972,1200,12,'#2a1c12')+GP('M200 1260H880L940 1720H140Z','#7a2e3a'); },
};
/* the plate, placed in WORLD units at 1.2x so it zooms and slides with the SVG; a missing plate falls back to its flat guide */
function bgPlate(name,c){ const k=1.2, x=540-540*k, y=960-960*k;
  if(hasPlate(name)){ paint(ctx=>{ ctx.save(); camCtx(ctx,c); PNT.plate(ctx,name,{x,y,w:1080*k,h:1920*k}); ctx.restore(); }); return ''; }
  return `<g transform="translate(${N(x)} ${N(y)}) scale(${k})">${GUIDES[name]()}</g>`; }

/* ---------- giant wooden letters (KEL LOG G): x,y = bottom centre */
const WOOD='#dca25a', WOOD_D='#a8722e';
function woodLetter(ch,x,y,w,h,rot=0,cr=0){ const sz=h*.86;
  let g=`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})"><rect x="${N(-w/2)}" y="${N(-h)}" width="${N(w)}" height="${N(h)}" rx="9" ${st(WOOD,6)}/>`;
  for(let i=0;i<4;i++) g+=`<path d="M${N(-w/2+8)} ${N(-h+h*(.2+i*.2))}q${N(w*.3)} -7 ${N(w-16)} 0" stroke="${WOOD_D}" stroke-width="3" fill="none" opacity=".55"/>`;
  g+=`<text x="0" y="${N(-h*.2)}" text-anchor="middle" font-family="Anton" font-size="${N(sz)}" fill="#fff4dc" stroke="${INK}" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${ch}</text>`;
  if(cr>0) g+=`<path d="M${N(w*.08)} ${N(-h-2)}l-9 ${N(h*.28)}l15 ${N(h*.24)}l-12 ${N(h*.3)}" stroke="${INK}" stroke-width="${N(4+cr*3)}" fill="none" stroke-linejoin="round"/>`;
  return g+'</g>'; }
/* the row: KELL on the left, OGG on the right, gap between, joined by a rope that thins as it stretches. cx = centre, y = ground. Returns {svg, lx (left end), rx (right end)} */
function letterRow(cx,y,gap,o={}){ const w=76,h=150,sp=5, K=['K','E','L','L'], G=['O','G','G'], jit=o.jit||0;
  const l0=cx-gap/2-4*(w+sp)+sp, r0=cx+gap/2; let g='';
  g+=`<path d="M${N(cx-gap/2)} ${N(y-h*.45)}Q${N(cx)} ${N(y-h*.45+Math.max(0,60-gap*.3))} ${N(cx+gap/2)} ${N(y-h*.45)}" stroke="${INK}" stroke-width="${N(Math.max(3,12-gap*.04)+5)}" fill="none"/><path d="M${N(cx-gap/2)} ${N(y-h*.45)}Q${N(cx)} ${N(y-h*.45+Math.max(0,60-gap*.3))} ${N(cx+gap/2)} ${N(y-h*.45)}" stroke="#d9c08a" stroke-width="${N(Math.max(3,12-gap*.04))}" fill="none"/>`;
  K.forEach((ch,i)=>g+=woodLetter(ch,l0+i*(w+sp)+w/2+(o.dxL||0),y-(o.lift||0),w,h,(o.rotL||0)*(i%2?-1:1)+Math.sin(i*2+jit)*1.2,(o.crack||0)*(i===3?1:0)));
  G.forEach((ch,i)=>g+=woodLetter(ch,r0+i*(w+sp)+w/2+(o.dxR||0),y-(o.lift||0),w,h,(o.rotR||0)*(i%2?1:-1)+Math.sin(i*2.6+jit)*1.2,(o.crackR||0)*(i===0?1:0)));
  return {svg:g,lx:l0+(o.dxL||0),rx:r0+3*(w+sp)-sp+(o.dxR||0)}; }

/* ---------- bicycle: figure units, origin = the ground under the saddle, faces +x (draw with scale(s) and dir like toon) */
const BK={R:58,wb:230,bb:[-4,-50],seat:[-34,-134],head:[84,-128],grip:[72,-168],crank:36};
const bikePedals=th=>{ const [bx,by]=BK.bb; return [[bx+BK.crank*Math.cos(th),by+BK.crank*Math.sin(th)],[bx-BK.crank*Math.cos(th),by-BK.crank*Math.sin(th)]]; };
function bicycle(x,y,u,s=1,dir=1,th=0,spd=700){ const R=BK.R, a=(u*spd/R)*57.296%360, rh=-BK.wb/2, fh=BK.wb/2, bb=BK.bb, sd=BK.seat, hd=BK.head;
  const wheel=cx=>`<g transform="translate(${cx} ${-R}) rotate(${N(a)})"><circle r="${R}" fill="none" stroke="${INK}" stroke-width="10"/><circle r="${R}" fill="none" stroke="#efe6cf" stroke-width="4"/>`+[...Array(10)].map((_,i)=>`<path d="M0 0L${N(Math.cos(i*Math.PI/5)*R)} ${N(Math.sin(i*Math.PI/5)*R)}" stroke="${INK}" stroke-width="2.4"/>`).join('')+`<circle r="7" ${st('#b8b8c0',3)}/></g>`;
  const tube=(p,q,w=8)=>`<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="${INK}" stroke-width="${w+5}" stroke-linecap="round"/><path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="#b8362e" stroke-width="${w}" stroke-linecap="round"/>`;
  const [pf,pb]=bikePedals(th);
  let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${N(s*dir*100)/100} ${s})">`+wheel(rh)+wheel(fh)
   +tube([rh,-R],bb)+tube(bb,sd)+tube(sd,hd)+tube(bb,hd)+tube([rh,-R],sd)+tube([fh,-R],hd,7)
   +`<path d="M${hd[0]} ${hd[1]}L${BK.grip[0]-6} ${BK.grip[1]+6}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M${BK.grip[0]-18} ${BK.grip[1]}h34" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`
   +`<path d="M${sd[0]-22} ${sd[1]-4}h40" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${sd[0]-22} ${sd[1]-4}h40" stroke="#3a2418" stroke-width="8" stroke-linecap="round"/>`
   +`<circle cx="${bb[0]}" cy="${bb[1]}" r="12" ${st('#c8c8d0',3)}/><path d="M${bb[0]} ${bb[1]}L${rh} ${-R}" stroke="${INK}" stroke-width="3" opacity=".8"/>`
   +`<path d="M${bb[0]} ${bb[1]}L${pb[0]} ${pb[1]}" stroke="${INK}" stroke-width="6"/><path d="M${bb[0]} ${bb[1]}L${pf[0]} ${pf[1]}" stroke="${INK}" stroke-width="6"/>`
   +`<rect x="${N(pb[0]-10)}" y="${N(pb[1]-3)}" width="20" height="7" rx="2" fill="${INK}"/><rect x="${N(pf[0]-10)}" y="${N(pf[1]-3)}" width="20" height="7" rx="2" fill="${INK}"/>`;
  return g+`</g>`; }
const notebook={svg:`<g transform="rotate(-8)"><rect x="-4" y="-34" width="46" height="60" rx="4" ${st('#f3ecd6',4)}/><path d="M6 -22h28M6 -12h28M6 -2h22M6 8h26" stroke="#6a7a9a" stroke-width="2.4"/><rect x="-6" y="-34" width="9" height="60" rx="3" fill="#6a2a30" stroke="${INK}" stroke-width="3"/></g>`,rot:0};
const pencilP={svg:`<path d="M0 0L-26 -8" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M0 0L-26 -8" stroke="#e8b83a" stroke-width="5" stroke-linecap="round"/><path d="M-26 -8l-8 -3" stroke="${INK}" stroke-width="5"/>`,rot:0};
function sheet(x,y,rot,w=34,h=44){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="2" ${st('#f8f2e0',3)}/><path d="M${-w/2+6} ${-h/2+10}h${w-12}M${-w/2+6} ${-h/2+19}h${w-12}M${-w/2+6} ${-h/2+28}h${w-20}" stroke="#7a86a6" stroke-width="2"/></g>`; }
const flyingSheets=(x0,y0,u,n=7,v=260)=>[...Array(n)].map((_,i)=>{ const d=(u*.9+i*.37)%1.6, r=rnd(i*5+3); return sheet(x0-d*v*(.8+r*.5),y0-40-r*160+Math.sin(d*7+i)*26+d*60,d*260*(i%2?1:-1)); }).join('');

/* ---------- the roller mill (side view, figure units) and the flakes */
function rollers(x,y,u,run=1,o={}){ const sp=u*run*140, r=44;
  const roll=(cx,sg)=>`<g transform="translate(${cx} ${-176}) rotate(${N(sp*sg)})"><circle r="${r}" ${st('#a7adb8',6)}/><circle r="${r-12}" fill="none" stroke="#d4d9e2" stroke-width="5"/>`+[0,1,2,3,4,5].map(i=>`<path d="M0 0L${N(Math.cos(i*Math.PI/3)*r*.92)} ${N(Math.sin(i*Math.PI/3)*r*.92)}" stroke="${INK}" stroke-width="3" opacity=".5"/>`).join('')+`<circle r="8" fill="${INK}"/></g>`;
  let g=`<g transform="translate(${N(x)} ${N(y)})">`
   +`<rect x="-120" y="-60" width="240" height="60" rx="8" ${st('#6a4a2e',6)}/><rect x="-100" y="-250" width="30" height="196" ${st('#7a5636',6)}/><rect x="70" y="-250" width="30" height="196" ${st('#7a5636',6)}/><rect x="-112" y="-262" width="224" height="22" rx="6" ${st('#7a5636',6)}/>`
   +roll(-r+2,1)+roll(r-2,-1)
   +`<path d="M-86 -330L86 -330L40 -250H-40Z" ${st('#8a6a44',6)}/><path d="M-72 -330Q0 -352 72 -330" stroke="${INK}" stroke-width="4" fill="#f1dfae"/>`
   +`<g transform="translate(150 -176) rotate(${N(sp*.6)})"><circle r="58" fill="none" stroke="${INK}" stroke-width="12"/><circle r="58" fill="none" stroke="#9a6a3a" stroke-width="6"/>`+[0,1,2,3,4,5].map(i=>`<path d="M0 0L${N(Math.cos(i*Math.PI/3)*58)} ${N(Math.sin(i*Math.PI/3)*58)}" stroke="${INK}" stroke-width="6"/>`).join('')+`<circle r="10" ${st('#c8c8d0',3)}/></g>`
   +`<path d="M-30 -126L-52 -64M30 -126L52 -64" stroke="${INK}" stroke-width="5" opacity=".6"/></g>`;
  return g; }
function flake(x,y,r,rot,seed,a=1){ const p=[...Array(6)].map((_,i)=>{ const q=i/6*Math.PI*2, k=.7+rnd(seed*7+i)*.5; return `${N(Math.cos(q)*r*k)} ${N(Math.sin(q)*r*k*.78)}`; }).join('L');
  return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})" opacity="${N(a*100)/100}"><path d="M${p}Z" fill="#f4d98e" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${N(-r*.3)} ${N(-r*.1)}l${N(r*.5)} ${N(r*.15)}" stroke="#c89a42" stroke-width="2.4"/></g>`; }
/* a burst of flakes thrown out of (x,y); age in seconds since the burst; deterministic */
function flakeBurst(x,y,age,n=26,seed=1,v=420){ if(age<=0) return ''; let g='';
  for(let i=0;i<n;i++){ const r=rnd(seed*31+i), q=rnd(seed*17+i*3), ang=-Math.PI/2+(q-.5)*2.4, sp=v*(.35+r*.8), d=age-i*.012; if(d<=0) continue;
    const px=x+Math.cos(ang)*sp*d*.9, py=y+Math.sin(ang)*sp*d+560*d*d, fall=sat((py-(y+120))/400); g+=flake(px,py,9+r*9,d*(140+r*320)*(i%2?1:-1),i+seed*9,1-fall*.0); }
  return g; }
function flakePile(x,y,k,seed=3){ if(k<=0) return ''; const n=Math.floor(46*k); let g=`<ellipse cx="${x}" cy="${y-4}" rx="${N(110*Math.min(1,k*1.3))}" ry="${N(16*k+6)}" fill="#d9bf7a" stroke="${INK}" stroke-width="4"/>`;
  for(let i=0;i<n;i++){ const r=rnd(seed*13+i), q=rnd(seed*5+i*3); g+=flake(x+(q-.5)*190*Math.min(1,k*1.3),y-4-r*54*k-6+Math.abs(q-.5)*22,10+r*5,r*360,i+seed); } return g; }
function doughTray(x,y,rise=0){ let g=`<g transform="translate(${N(x)} ${N(y)})"><path d="M-130 -30H130L108 14H-108Z" ${st('#8a5a32',6)}/>`
  +`<path d="M-112 -30Q-90 ${-70-rise*10} -50 ${-58-rise*8}Q-10 ${-96-rise*14} 36 ${-70-rise*10}Q84 ${-86-rise*8} 112 -30Z" ${st('#f3e2b4',6)}/>`
  +`<path d="M-60 -52q10 -10 22 -4M10 -70q12 -8 22 0M60 -50q8 -10 20 -4" stroke="#d6bf86" stroke-width="3.5" fill="none"/></g>`; return g; }
function wallClock(x,y,ang,r=54){ let g=`<g transform="translate(${N(x)} ${N(y)})"><circle r="${r}" ${st('#f4ecd6',7)}/>`;
  for(let i=0;i<12;i++){ const q=i/12*Math.PI*2; g+=`<path d="M${N(Math.cos(q)*r*.82)} ${N(Math.sin(q)*r*.82)}L${N(Math.cos(q)*r*.94)} ${N(Math.sin(q)*r*.94)}" stroke="${INK}" stroke-width="${i%3?2.5:4.5}"/>`; }
  const h=ang*Math.PI/180; return g+`<path d="M0 0L${N(Math.sin(h/12)*r*.5)} ${N(-Math.cos(h/12)*r*.5)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M0 0L${N(Math.sin(h)*r*.78)} ${N(-Math.cos(h)*r*.78)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="${INK}"/></g>`; }

/* ---------- patent, boxes, ruler, magnifier, gavel, letter, drawer, cane, portrait */
function patentDoc(x,y,k,rot=-4){ if(k<=0) return ''; const s=lerp(1.5,1,E.o(sat(k)));
  return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${N(s*100)/100})" opacity="${op(k*3)}"><rect x="-176" y="-236" width="360" height="486" rx="6" fill="#000" opacity=".25"/><rect x="-190" y="-250" width="360" height="486" rx="6" ${st('#f6efd8',7)}/>`
   +`<rect x="-168" y="-228" width="316" height="52" ${st('#e8dcb4',4)}/><text x="-10" y="-190" text-anchor="middle" font-family="Anton" font-size="40" fill="${INK}" letter-spacing="2">PATENT No. 558,393</text>`
   +`<text x="-10" y="-136" text-anchor="middle" font-family="Fell" font-size="34" fill="${INK}">FLAKED CEREALS</text>`
   +[...Array(6)].map((_,i)=>`<path d="M-150 ${-96+i*30}h${290-(i%3)*34}" stroke="#7a86a6" stroke-width="5" stroke-linecap="round"/>`).join('')
   +`<text x="-10" y="86" text-anchor="middle" font-family="Anton" font-size="44" fill="#1a2a5a" letter-spacing="3">J. H. KELLOGG</text><path d="M-110 100h200" stroke="${INK}" stroke-width="3"/>`
   +`<circle cx="100" cy="176" r="38" fill="#c8372d" stroke="${INK}" stroke-width="5"/><circle cx="100" cy="176" r="24" fill="none" stroke="#f2c8c0" stroke-width="4"/><path d="M80 206l-12 40l32 -14l30 14l-8 -40" fill="#c8372d" stroke="${INK}" stroke-width="4"/></g>`; }
/* generic period cereal box, OUR design (no real logo, rooster or lettering style): maker = '' | tiny maker line; sign = 0..1 draws the W. K. Kellogg signature; blank = John's after the ruling */
function cerealBox(x,y,w,h,o={}){ const {maker='',sign=0,blank=false,top="KELLOGG'S",line='TOASTED CORN FLAKES',lw=1}=o, id='cb'+(++UID);
  let g=`<g transform="translate(${N(x)} ${N(y)})"><rect x="${N(-w/2+10)}" y="${N(-h+8)}" width="${w}" height="${h}" rx="4" fill="#000" opacity=".22"/><rect x="${N(-w/2)}" y="${-h}" width="${w}" height="${h}" rx="4" ${st(blank?'#efe3c3':'#c8372d',6)}/>`;
  if(blank){ g+=`<path d="M${N(-w*.34)} ${N(-h*.62)}q${N(w*.34)} ${N(-h*.18)} ${N(w*.68)} 0v${N(h*.22)}h${N(-w*.68)}Z" fill="#d9c9a0" opacity=".6"/>`; }
  else { g+=`<rect x="${N(-w/2+10)}" y="${N(-h+10)}" width="${N(w-20)}" height="${N(h*.2)}" rx="3" ${st('#f6e9c6',4)}/><text x="0" y="${N(-h+10+h*.15)}" text-anchor="middle" font-family="Rozha" font-size="${N(w*.17)}" fill="#7a1e18">${top}</text>`
    +`<ellipse cx="0" cy="${N(-h*.52)}" rx="${N(w*.3)}" ry="${N(h*.12)}" ${st('#f1dfae',4)}/><path d="M${N(-w*.3)} ${N(-h*.52)}q${N(w*.3)} ${N(h*.2)} ${N(w*.6)} 0" fill="#ece0bd" stroke="${INK}" stroke-width="4"/>`
    +[...Array(7)].map((_,i)=>flake(-w*.2+i*w*.065,-h*.58-(i%3)*5,8,i*50,i+5)).join('')
    +`<rect x="${N(-w/2+10)}" y="${N(-h*.3)}" width="${N(w-20)}" height="${N(h*.12)}" rx="3" ${st('#f6e9c6',4)}/><text x="0" y="${N(-h*.3+h*.085)}" text-anchor="middle" font-family="Anton" font-size="${N(w*.085)}" fill="${INK}" letter-spacing="1">${line}</text>`; }
  if(sign>0){ g+=`<defs><clipPath id="${id}"><rect x="${N(-w*.42)}" y="${N(-h*.17)}" width="${N(w*.84*sat(sign))}" height="${N(h*.17)}"/></clipPath></defs><g clip-path="url(#${id})"><text x="0" y="${N(-h*.06)}" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="${N(w*.15)}" fill="${blank?INK:'#fff4dc'}">W. K. Kellogg</text></g>`; }
  if(maker) g+=`<text x="0" y="${N(-9)}" text-anchor="middle" font-family="Anton" font-size="${N(lw*(blank?7:w*.07))}" fill="${blank?INK:'#fff4dc'}" letter-spacing="${blank?.5:1}">${maker}</text>`;
  return g+'</g>'; }
function ruler(x,y,w,rot=0,k=1){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})" opacity="${op(k*4)}"><rect x="${-w/2}" y="-15" width="${w}" height="30" rx="5" ${st('#e8c46a',5)}/>`+[...Array(Math.floor(w/22)+1)].map((_,i)=>`<path d="M${N(-w/2+10+i*22)} -15v${i%2?12:20}" stroke="${INK}" stroke-width="3"/>`).join('')+`</g>`; }
function magnifier(x,y,r,rot=0){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})"><path d="M${N(r*.7)} ${N(r*.7)}L${N(r*2.1)} ${N(r*2.1)}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${N(r*.7)} ${N(r*.7)}L${N(r*2.1)} ${N(r*2.1)}" stroke="#8a5a2e" stroke-width="12" stroke-linecap="round"/><circle r="${r}" fill="#e4f4fa" fill-opacity=".45" stroke="${INK}" stroke-width="14"/><circle r="${r}" fill="none" stroke="#c8a24a" stroke-width="7"/><path d="M${N(-r*.5)} ${N(-r*.3)}q${N(r*.12)} ${N(-r*.3)} ${N(r*.4)} ${N(-r*.34)}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/></g>`; }
const gavelP={svg:`<path d="M0 0L-6 -62" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M0 0L-6 -62" stroke="#8a5a2e" stroke-width="9" stroke-linecap="round"/><rect x="-30" y="-100" width="52" height="40" rx="8" ${st('#6a4222',5)}/>`,rot:0};
function letterPaper(x,y,rot,k=1,written=1){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${N(k*100)/100})"><rect x="-70" y="-90" width="150" height="190" rx="3" fill="#000" opacity=".2"/><rect x="-78" y="-98" width="150" height="190" rx="3" ${st('#f8f1dc',5)}/>`
  +[...Array(9)].map((_,i)=>i/9<written?`<path d="M-58 ${-70+i*18}q${N(18)} -6 ${N(36)} 0t${N(36)} 0${i%3==2?'':'t24 0'}" stroke="#2a3a6a" stroke-width="3" fill="none" stroke-linecap="round"/>`:'').join('')+`</g>`; }
const caneP={svg:`<path d="M0 0L-4 -170" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0L-4 -170" stroke="#6a4222" stroke-width="7" stroke-linecap="round"/><path d="M-4 -170q-2 -26 22 -26" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-4 -170q-2 -26 22 -26" stroke="#6a4222" stroke-width="7" fill="none" stroke-linecap="round"/>`,rot:0};
function portrait(x,y,s,ribbon=0){ let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${s})"><rect x="-96" y="-130" width="192" height="236" fill="#000" opacity=".2" transform="translate(8 8)"/><rect x="-96" y="-130" width="192" height="236" ${st('#6a4222',8)}/><rect x="-78" y="-112" width="156" height="200" fill="#d8d0b8" stroke="${INK}" stroke-width="4"/>`
  +`<ellipse cx="0" cy="-36" rx="34" ry="40" fill="#f1c9a6" stroke="${INK}" stroke-width="4"/><path d="M-34 -52q34 -44 68 0q-8 -26 -34 -30q-26 4 -34 30Z" fill="#f4f1ea" stroke="${INK}" stroke-width="3"/><path d="M-22 -4q22 30 44 0q-22 16 -44 0Z" fill="#f4f1ea" stroke="${INK}" stroke-width="3"/><path d="M-58 88q4 -80 58 -84q54 4 58 84Z" fill="#f8f5ee" stroke="${INK}" stroke-width="4"/>`;
  if(ribbon>0){ const w=sat(ribbon); g+=`<path d="M${N(96-96*2*w*.9)} -130L96 -130L96 ${N(-130+96*2*w*.9*.55)}Z" fill="#14141a" stroke="${INK}" stroke-width="4"/><path d="M70 -130L96 -104" stroke="#3a3a46" stroke-width="3"/>`; }
  return g+'</g>'; }
