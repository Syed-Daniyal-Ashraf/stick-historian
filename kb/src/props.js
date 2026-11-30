/* ============================== props: The Kellogg Brothers (kb/) - costumes, props, painted sets (Stage C)
   First episode in the POLISHED LOOK (POLISH_EP in meta.js). Sets are painted (canvas under the SVG), figures and props are SVG.
   IP: no real Kellogg's logo, rooster or box design. Boxes are our own generic period design; the name is plain text (Rozha / Anton)
   and the signature is Kalam. */
Object.assign(TC,{
  // John Harvey: always white, white goatee + moustache (beard follows the ageing hair), glasses, short and round. grey only ever increases per shot.
  jh:  {skin:'#efc6a0',hair:'#a29e95',grey:.35,suit:true,top:'#f7f4ec',topDk:'#d9d4c4',shirt:'#fffdf6',tie:'#f7f4ec',pants:'#f7f4ec',shoe:'#f1ede2',beard:true,mus:'thick',glasses:true,headS:1.2,build:1},
  // Will Keith: dark suit, clean-shaven, round dark-rimmed glasses, taller and thinner, deadpan.
  will:{skin:'#ecbf98',hair:'#2a2018',grey:0,suit:true,top:'#2b2e38',topDk:'#1f222b',shirt:'#f4efe2',tie:'#15151a',pants:'#2b2e38',shoe:'#120c08',glasses:true,headS:1.1,build:0},
  sec: {skin:'#efc9a8',hair:'#5a3a28',dress:true,top:'#d6dfd0',topDk:'#b9c4b3',skirt:'#3e4a5e',belt:'#2a3244',shoe:'#2a1e16',updo:true,fem:true,glasses:true,headS:1.15,build:0},
  shop:{skin:'#f0c9a4',hair:'#3a2a1e',dress:true,top:'#f1e4c8',topDk:'#d6c8a8',skirt:'#6a2a3a',belt:'#4a1a22',shoe:'#2a1e16',updo:true,fem:true,headS:1.16,build:.1},
  pat1:{skin:'#e8bd98',hair:'#8a8a86',grey:.8,suit:true,top:'#e9e4d6',topDk:'#c9c3b2',shirt:'#fffaf0',tie:'#9a9a9a',pants:'#d6d0c0',shoe:'#6a5a4a',mus:'thick',headS:1.14,build:.5},
  pat2:{skin:'#efc6a0',hair:'#6a4428',dress:true,top:'#f3ecdc',topDk:'#d9d0bc',skirt:'#8a9ab0',belt:'#5a6a80',shoe:'#2a1e16',updo:true,fem:true,headS:1.16,build:0},
  nurse:{skin:'#efc9a8',hair:'#3a2a1e',dress:true,top:'#fbf8f0',topDk:'#ddd8cc',skirt:'#fbf8f0',belt:'#8a9a9a',shoe:'#e8e4d8',updo:true,fem:true,cap:'pillbox',capC:'#fbf8f0',band:'#c8372d',headS:1.15,build:0},
});

/* ---------- small helpers ---------- */
function baked(key,fn,sc=.5){ const d=Math.min(window.devicePixelRatio||1,2);
  return cached('kb:'+key+':'+d,()=>{ const c=document.createElement('canvas'); c.width=Math.round(1080*sc); c.height=Math.round(1920*sc); const x=c.getContext('2d'); x.scale(sc,sc); fn(x); return c; }); }
const drawBaked=(ctx,c)=>ctx.drawImage(c,0,0,1080,1920);
const fin=(g,t,o)=>finish(g,t,{boil:2.2,paper:.22,vig:.6,...(o||{})});
const GY=1010;                                           // ground line for figures on a 1-scale stage
const shadowE=(x,y,rx,o=.26)=>`<ellipse cx="${N(x)}" cy="${N(y+6)}" rx="${N(rx)}" ry="${N(rx*.13)}" fill="#000" opacity="${o}"/>`;
/* dust puff: grows and fades over .7 s after t0 */
function puff(x,y,u,t0,s=1,col='#efe3c8'){ const k=u-t0; if(k<0||k>.7) return ''; const a=1-k/.7;
  return `<ellipse cx="${N(x)}" cy="${N(y-k*46)}" rx="${N((18+74*k)*s)}" ry="${N((10+30*k)*s)}" fill="${col}" opacity="${N(a*.7*100)/100}"/>`; }
/* bits of wood / paper flying from a point: n pieces, deterministic */
function bits(x,y,u,t0,{n=10,col='#c28a4a',sp=380,life=.8,sz=9,grav=900,seed=1}={}){ const k=u-t0; if(k<0||k>life) return ''; let g='';
  for(let i=0;i<n;i++){ const a=-Math.PI*(.1+.8*rnd(i*3+seed)), v=sp*(.4+.8*rnd(i*5+seed)); g+=`<g transform="translate(${N(x+Math.cos(a)*v*k)} ${N(y+Math.sin(a)*v*k+grav*k*k*.5)}) rotate(${N(k*500*(rnd(i+seed)-.5))})" opacity="${N(1-k/life)}"><path d="M0 0L${N(sz*(.6+rnd(i+2)))} ${N(sz*.3)}L${N(sz*.3)} ${N(sz*(.8+rnd(i+4)))}Z" fill="${col}" stroke="${INK}" stroke-width="2"/></g>`; }
  return g; }
function sweatDrops(x,y,u,n=3,s=1){ let g=''; for(let i=0;i<n;i++){ const k=((u*1.6+i*.33)%1); g+=`<g transform="translate(${N(x+(i-1)*34*s+k*30*(i%2?1:-1))} ${N(y-20*s+k*70*s)}) scale(${N(s*(.5+.5*Math.sin(Math.PI*k))*100)/100})" opacity="${N(1-k*.8)}"><path d="M0 -22Q13 -2 0 10Q-13 -2 0 -22Z" fill="#bfe6ff" stroke="${INK}" stroke-width="4"/></g>`; } return g; }
function paperSheet(x,y,rot,s=1,{lines=4,col='#fbf6ea'}={}){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${N(s*100)/100})"><rect x="-38" y="-50" width="76" height="100" rx="3" ${st(col,4)}/>`+[...Array(lines)].map((_,i)=>`<path d="M-26 ${-30+i*18}h${48-(i%2)*14}" stroke="#9a8e78" stroke-width="4" stroke-linecap="round"/>`).join('')+`</g>`; }
/* sheets flying across the frame (paper storm): n sheets looping through a box */
function paperStorm(u,box,n=8,seed=1,spd=420){ let g=''; for(let i=0;i<n;i++){ const ph=((u*spd/box[2]*.5+rnd(i+seed))%1), x=box[0]+ph*box[2], y=box[1]+rnd(i*7+seed)*box[3]+Math.sin(u*5+i*2)*40; g+=paperSheet(x,y,u*180*(rnd(i+9)-.5)*2+i*40,.55+.3*rnd(i+3)); } return g; }
const RULER=(len=380)=>`<rect x="${-len/2}" y="-15" width="${len}" height="30" rx="4" ${st('#e8c46a',4)}/>${[...Array(Math.round(len/20)+1)].map((_,i)=>`<path d="M${-len/2+i*20} -15v${i%4===0?18:i%2?8:12}" stroke="${INK}" stroke-width="2.4"/>`).join('')}`;
const NOTEBOOK=`<g><rect x="-26" y="-34" width="52" height="68" rx="4" ${st('#7a4a2a',4)}/><rect x="-20" y="-28" width="40" height="56" rx="2" fill="#fbf6ea"/>${[...Array(5)].map((_,i)=>`<path d="M-14 ${-18+i*10}h28" stroke="#9aa6c8" stroke-width="2"/>`).join('')}</g>`;
const PENCIL=`<g><path d="M0 0L60 -8" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M0 0L60 -8" stroke="#e8b84a" stroke-width="5" stroke-linecap="round"/><path d="M-6 1L-14 2" stroke="#2a2a2a" stroke-width="4" stroke-linecap="round"/></g>`;
const cane=`<g><path d="M0 0L-6 150" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0L-6 150" stroke="#6a4424" stroke-width="7" stroke-linecap="round"/><path d="M0 0Q0 -22 16 -22Q30 -20 28 -6" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0Q0 -22 16 -22Q30 -20 28 -6" fill="none" stroke="#6a4424" stroke-width="7" stroke-linecap="round"/></g>`;

/* ---------- giant wooden letter (x,y = bottom centre). crack 0..1 splits it along a jagged diagonal ---------- */
function bigLetter(ch,x,y,w,h,{rot=0,sq=0,crack=0,tint='#c28a4a'}={}){
  const body=`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="7" ${st(tint,6)}/><rect x="${-w/2+8}" y="${-h+8}" width="${w-16}" height="${h-16}" rx="4" fill="#e6bb7a" opacity=".55"/>`
    +`<path d="M${-w/2+10} ${-h*.7}q${w*.4} -8 ${w-20} 4M${-w/2+10} ${-h*.35}q${w*.4} 8 ${w-20} -3" stroke="#a06a34" stroke-width="3" fill="none" opacity=".7"/>`
    +`<text y="${-h*.2}" text-anchor="middle" font-family="Rozha, serif" font-size="${N(h*.74)}" fill="#fbefd0" stroke="${INK}" stroke-width="5" paint-order="stroke fill">${ch}</text>`;
  if(crack<=0.001) return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${N((1+sq*.5)*1000)/1000} ${N((1-sq)*1000)/1000})">${body}</g>`;
  const a='lk'+(++UID), b='lk'+(++UID), k=crack;
  const poly=`${-w} ${-h-20},${N(w*.12)} ${-h-20},${N(-w*.14)} ${N(-h*.62)},${N(w*.18)} ${N(-h*.38)},${N(-w*.1)} ${N(-h*.14)},${N(w*.08)} 20,${-w} 20`;
  const polyR=`${w} ${-h-20},${N(w*.12)} ${-h-20},${N(-w*.14)} ${N(-h*.62)},${N(w*.18)} ${N(-h*.38)},${N(-w*.1)} ${N(-h*.14)},${N(w*.08)} 20,${w} 20`;
  return `<defs><clipPath id="${a}"><polygon points="${poly}"/></clipPath><clipPath id="${b}"><polygon points="${polyR}"/></clipPath></defs>`
    +`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})"><g transform="translate(${N(-k*12)} ${N(k*5)}) rotate(${N(-k*5)})"><g clip-path="url(#${a})">${body}</g></g><g transform="translate(${N(k*12)} ${N(-k*3)}) rotate(${N(k*8)})"><g clip-path="url(#${b})">${body}</g></g></g>`; }

/* ---------- cereal box (OUR generic period design). maker: the maker line; sig: Will's signature; blank: leave the name panel empty ---------- */
function cerealBox(x,y,w,h,{maker='',sig=false,name=true,tiny=0,rot=0,side=.14}={}){
  const d=w*side, f=w/260;  // everything designed for w=260,h=360 and scaled by f
  let g=`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})">`;
  g+=`<path d="M${w/2} ${-h}L${w/2+d} ${N(-h-d*.55)}L${w/2+d} ${N(-d*.55)}L${w/2} 0Z" fill="#b0452e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  g+=`<path d="M${-w/2} ${-h}L${N(-w/2+d)} ${N(-h-d*.55)}L${N(w/2+d)} ${N(-h-d*.55)}L${w/2} ${-h}Z" fill="#e8d6a8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  g+=`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" ${st('#f4e6c0',6)}/>`;
  g+=`<rect x="${-w/2}" y="${-h}" width="${w}" height="${N(h*.2)}" ${st('#b0452e',6)}/><rect x="${N(-w/2+10*f)}" y="${N(-h+10*f)}" width="${N(w-20*f)}" height="${N(Math.max(0,h*.2-20*f))}" fill="none" stroke="#f4e6c0" stroke-width="${N(3*f)}"/>`;
  if(name) g+=`<text y="${N(-h+h*.2*.66)}" text-anchor="middle" font-family="Rozha, serif" font-size="${N(46*f)}" fill="#fbefd0" stroke="${INK}" stroke-width="${N(3*f)}" paint-order="stroke fill" letter-spacing="1">KELLOGG'S</text>`;
  g+=`<text y="${N(-h*.69)}" text-anchor="middle" font-family="Anton, Baloo, sans-serif" font-size="${N(30*f)}" fill="${INK}" letter-spacing="2">TOASTED</text><text y="${N(-h*.69+34*f)}" text-anchor="middle" font-family="Anton, Baloo, sans-serif" font-size="${N(30*f)}" fill="${INK}" letter-spacing="2">CORN FLAKES</text>`;
  g+=`<ellipse cx="0" cy="${N(-h*.38)}" rx="${N(70*f)}" ry="${N(36*f)}" ${st('#f7f3e6',5)}/><path d="M${N(-64*f)} ${N(-h*.38-4*f)}Q0 ${N(-h*.38-50*f)} ${N(64*f)} ${N(-h*.38-4*f)}" fill="#e8b44a" stroke="${INK}" stroke-width="4"/>`+[...Array(7)].map((_,i)=>`<ellipse cx="${N((-48+i*16)*f)}" cy="${N(-h*.38-14*f-(i%2)*6*f)}" rx="${N(9*f)}" ry="${N(6*f)}" fill="#f2c860" stroke="${INK}" stroke-width="2.5" transform="rotate(${i*24-72} ${N((-48+i*16)*f)} ${N(-h*.38-14*f)})"/>`).join('');
  if(sig){ g+=`<rect x="${N(-w/2+14*f)}" y="${N(-h*.2-6*f)}" width="${N(w-28*f)}" height="${N(54*f)}" rx="${N(6*f)}" fill="#fbf6e6" stroke="${INK}" stroke-width="3"/><text y="${N(-h*.2+10*f)}" text-anchor="middle" font-family="Baloo, sans-serif" font-weight="800" font-size="${N(12.5*f)}" fill="#b0452e" letter-spacing=".5">NONE GENUINE WITHOUT THIS SIGNATURE</text><text y="${N(-h*.2+40*f)}" text-anchor="middle" font-family="Kalam, cursive" font-weight="700" font-size="${N(30*f)}" fill="#1c2a5a" transform="rotate(-3 0 ${N(-h*.2+30*f)})">W. K. Kellogg</text>`; }
  if(maker) g+=`<text y="${N(-14*f-6)}" text-anchor="middle" font-family="Anton, Baloo, sans-serif" font-size="${N(tiny||22*f)}" fill="${INK}" letter-spacing="1">${maker}</text>`;
  return g+`</g>`; }

/* ---------- bicycle (safety bicycle, side view, faces right). Origin = bottom bracket, wheels radius 78, ground at y +70. ---------- */
function bike(x,y,s,ph,{bell=0}={}){ const wheel=(cx)=>`<g transform="translate(${cx} -8)"><circle r="78" fill="none" stroke="${INK}" stroke-width="12"/><circle r="78" fill="none" stroke="#9a9a9a" stroke-width="5"/>`+[0,1,2,3,4,5].map(i=>`<path d="M0 -74V74" stroke="${INK}" stroke-width="3" transform="rotate(${N(ph*57.3+i*30)})"/>`).join('')+`<circle r="9" ${st('#5a5a5a',3)}/></g>`;
  const cr=[Math.cos(ph),Math.sin(ph)];
  let g=`<g transform="translate(${N(x)} ${N(y)}) scale(${s})">`+wheel(-108)+wheel(108)
   +`<path d="M-108 -8L-28 -96L58 -90L108 -8M-28 -96L0 0L-108 -8M58 -90L0 0" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M-108 -8L-28 -96L58 -90L108 -8M-28 -96L0 0L-108 -8M58 -90L0 0" fill="none" stroke="#7a1f1a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
   +`<path d="M58 -90L78 -118M78 -118L62 -124M78 -118L104 -112" stroke="${INK}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M58 -90L78 -118M78 -118L104 -112" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round" fill="none"/>`
   +`<path d="M-44 -104Q-26 -112 -6 -104L-10 -96L-40 -96Z" ${st('#3a2a1e',4)}/>`
   +`<circle r="14" ${st('#6a6a6a',3)}/><path d="M0 0L${N(cr[0]*28)} ${N(cr[1]*28)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 0L${N(-cr[0]*28)} ${N(-cr[1]*28)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`
   +`<circle cx="${N(88)}" cy="-128" r="10" ${st('#d8c25a',3)}/>`+(bell>0?`<g opacity="${N(sat(bell)*100)/100}">${[0,1,2].map(i=>`<path d="M${N(110+i*16)} ${N(-150-i*10)}Q${N(124+i*16)} ${N(-132)} ${N(110+i*16)} ${N(-112+i*10)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity="${N(1-i*.25)}"/>`).join('')}</g>`:'')
   +`</g>`; return g; }

/* ---------- painted sets ---------- */
/* Battle Creek street, early morning (shot 1a): brick storefronts, sidewalk, cobbles */
function paintStreet(ctx,t,{h=790}={}){
  drawBaked(ctx,baked('street',x=>{
    PNT.sky(x,{top:'#8fb9d8',mid:'#f0dcb8',bot:'#fbe9c4',midAt:.62,y1:h+60,sun:[820,h-110,70,'#fff3d0'],halo:.8});
    const cols=['#a65a3e','#b8694a','#8e4a34','#c98a5a','#9a5238'];
    for(let i=0;i<8;i++){ const X=i*150-40+(i%2)*10, W=130+rnd(i)*30, H=210+rnd(i+4)*170, c=cols[i%5];
      x.fillStyle=c; x.fillRect(X,h-H-60,W,H+60); x.fillStyle='rgba(0,0,0,.18)'; x.fillRect(X+W-18,h-H-60,18,H+60); x.fillStyle=shade(c,.78); x.fillRect(X-4,h-H-72,W+8,16);
      for(let r=0;r<Math.floor(H/78);r++) for(let q=0;q<2;q++){ x.fillStyle='#2a2430'; x.fillRect(X+22+q*58,h-H-26+r*78,32,48); x.fillStyle='rgba(255,226,160,.55)'; x.fillRect(X+25+q*58,h-H-23+r*78,12,20); } }
    PNT.haze(x,h-260,h+30,'#fbe9c4',.5);
    // sidewalk and road
    x.fillStyle='#cdbf9e'; x.fillRect(-20,h,1120,90); x.fillStyle='rgba(0,0,0,.25)'; x.fillRect(-20,h+86,1120,6);
    for(let i=0;i<9;i++){ x.fillStyle='rgba(0,0,0,.12)'; x.fillRect(i*140,h,4,90); }
    const g=x.createLinearGradient(0,h+92,0,1960); g.addColorStop(0,'#a8906a'); g.addColorStop(1,'#7a6648'); x.fillStyle=g; x.fillRect(-20,h+92,1120,1200);
    for(let i=0;i<190;i++){ const X=rnd(i)*1100, Y=h+110+Math.pow(rnd(i+7),1.3)*1000, r=6+(Y-h)/70; x.fillStyle=i%3?'rgba(60,40,24,.28)':'rgba(240,226,190,.22)'; x.beginPath(); x.ellipse(X,Y,r*1.5,r*.7,0,0,7); x.fill(); }
    PNT.vignette(x,.4); })); }
/* the Sanitarium and its lawn. cx = camera x for parallax of the layers. */
function paintSan(ctx,t,{cx=0,h=700,lawnY=800}={}){
  drawBaked(ctx,baked('san',x=>{
    PNT.sky(x,{top:'#86b4da',mid:'#cfe2ea',bot:'#fbf0d4',midAt:.6,y1:h+80,sun:[200,200,60,'#fff6dc'],halo:.55});
    PNT.clouds(x,null,0,{alt:260,h:200,alpha:.7,drift:0,scale:1.4});
    x.fillStyle='#5f8a5a'; x.beginPath(); x.moveTo(-20,h+40); for(let X=-20;X<=1100;X+=36) x.lineTo(X,h-30-26*Math.sin(X*.02)-12*rnd(X)); x.lineTo(1100,h+60); x.lineTo(-20,h+60); x.fill();   // tree line
    PNT.haze(x,h-80,h+40,'#dfeee0',.5);
    // the building: brick wings, a white pavilion with columns and a pediment
    const by=lawnY-30; x.fillStyle='#b4694a'; x.fillRect(-20,by-250,1120,250); x.fillStyle='rgba(0,0,0,.14)'; for(let r=0;r<10;r++) x.fillRect(-20,by-250+r*25,1120,3);
    for(let r=0;r<3;r++) for(let q=0;q<13;q++){ const X=q*86-8; if(X>350&&X<720) continue; x.fillStyle='#f4efe0'; x.fillRect(X,by-226+r*76,46,56); x.fillStyle='#2c3a50'; x.fillRect(X+5,by-221+r*76,36,46); x.fillStyle='rgba(255,255,255,.18)'; x.fillRect(X+5,by-221+r*76,14,46); }
    x.fillStyle='#f6f1e4'; x.fillRect(340,by-340,400,340); x.fillStyle='rgba(0,0,0,.1)'; x.fillRect(700,by-340,40,340);
    x.fillStyle='#ece6d4'; x.beginPath(); x.moveTo(320,by-340); x.lineTo(540,by-440); x.lineTo(760,by-340); x.closePath(); x.fill(); x.strokeStyle='rgba(40,28,20,.5)'; x.lineWidth=6; x.stroke();
    for(let i=0;i<6;i++){ x.fillStyle='#fbf8ee'; x.fillRect(372+i*66,by-330,26,330); x.fillStyle='rgba(0,0,0,.14)'; x.fillRect(372+i*66+18,by-330,8,330); }
    x.fillStyle='#4a3a30'; x.fillRect(500,by-120,80,120);
    x.fillStyle='#8a2a2a'; x.fillRect(536,by-520,6,90); x.fillStyle='#c8372d'; x.fillRect(542,by-520,46,28);   // flag
    // lawn
    const g=x.createLinearGradient(0,lawnY-30,0,1960); g.addColorStop(0,'#7fae5a'); g.addColorStop(1,'#4f7f3a'); x.fillStyle=g; x.fillRect(-20,lawnY-30,1120,1300);
    x.fillStyle='#d9cba4'; x.beginPath(); x.moveTo(470,lawnY-30); x.lineTo(610,lawnY-30); x.lineTo(900,1300); x.lineTo(160,1300); x.closePath(); x.fill();   // gravel path
    for(let i=0;i<150;i++){ const X=rnd(i)*1100, Y=lawnY+Math.pow(rnd(i+3),1.2)*900; x.fillStyle=i%2?'rgba(40,80,30,.25)':'rgba(190,220,120,.2)'; x.fillRect(X,Y,3,10+(Y-lawnY)/40); }
    PNT.vignette(x,.35); })); }
/* a room: wallpaper, wainscot, floor boards, optional window; lamp glow is added per frame. o.key makes the bake unique */
function paintRoom(ctx,t,{key='room',wall='#c9a878',stripe='#b8956a',wains='#6a4a30',floor='#5a3a22',floorY=1010,win=null,lamp=null,warm=.5,dark=0,vig=.55}={}){
  drawBaked(ctx,baked('room:'+key,x=>{
    x.fillStyle=wall; x.fillRect(-20,-20,1120,floorY+40);
    x.fillStyle=stripe; for(let i=0;i<22;i++) x.fillRect(i*52-8,-20,18,floorY+40);
    x.fillStyle='rgba(0,0,0,.08)'; x.fillRect(-20,-20,1120,160);
    x.fillStyle=wains; x.fillRect(-20,floorY-300,1120,340); x.fillStyle=shade(wains,1.3); x.fillRect(-20,floorY-308,1120,14);
    x.fillStyle='rgba(0,0,0,.2)'; for(let i=0;i<9;i++) x.fillRect(i*140+10,floorY-290,6,300);
    PNT.wood(x,[-20,floorY,1120,1000],{tone:floor,light:.1,scale:.7});
    x.fillStyle='rgba(0,0,0,.28)'; x.fillRect(-20,floorY,1120,14);
    if(win){ const [wx,wy,ww,wh,sky]=win; x.fillStyle=sky; x.fillRect(wx,wy,ww,wh); x.strokeStyle='#e8dcc0'; x.lineWidth=14; x.strokeRect(wx,wy,ww,wh); x.beginPath(); x.moveTo(wx+ww/2,wy); x.lineTo(wx+ww/2,wy+wh); x.moveTo(wx,wy+wh*.5); x.lineTo(wx+ww,wy+wh*.5); x.stroke(); }
    PNT.vignette(x,vig); }));
  if(win&&win[5]) PNT.glow(ctx,win[0]+win[2]/2,win[1]+win[3]/2,win[2]*1.2,win[5],.2);
  if(lamp){ const fl=.93+.07*Math.sin(t*8.3)*Math.sin(t*3.1); PNT.glow(ctx,lamp[0],lamp[1],lamp[2]||620,warm>.5?'#ffcf7a':'#a8c0ff',.34*fl); PNT.glow(ctx,lamp[0],lamp[1],170,'#fff2c0',.5*fl); }
  if(dark>0){ ctx.fillStyle=`rgba(14,20,48,${N(dark*100)/100})`; ctx.fillRect(0,0,1080,1920); } }
/* courtroom wall: dark oak panelling, tall windows, flag; bench and figures are SVG */
function paintCourt(ctx,t,{bench=1000}={}){
  drawBaked(ctx,baked('court',x=>{
    x.fillStyle='#8a5a32'; x.fillRect(-20,-20,1120,2000);
    PNT.wood(x,[-20,-20,1120,1100],{tone:'#7a4a28',light:.15,scale:.8,rot:90});
    x.fillStyle='rgba(0,0,0,.28)'; for(let i=0;i<5;i++){ x.fillRect(40+i*230,160,150,640); }
    x.fillStyle='rgba(250,222,160,.14)'; for(let i=0;i<5;i++) x.fillRect(48+i*230,168,134,624);
    x.fillStyle='#d9c08a'; x.fillRect(-20,820,1120,16);
    // two tall windows with warm daylight
    for(const wx of [90,780]){ x.fillStyle='#f6e6b8'; x.fillRect(wx,170,210,520); x.fillStyle='rgba(255,255,255,.35)'; x.fillRect(wx+10,180,190,500); x.strokeStyle='#4a2e18'; x.lineWidth=14; x.strokeRect(wx,170,210,520); x.beginPath(); x.moveTo(wx+105,170); x.lineTo(wx+105,690); x.moveTo(wx,340); x.lineTo(wx+210,340); x.stroke(); }
    PNT.wood(x,[-20,1060,1120,900],{tone:'#4a2e1a',light:.05,scale:.8});
    PNT.vignette(x,.5); }));
  PNT.shafts(ctx,{x:190,y:170,angle:-18,spread:6,n:3,len:1200,width:120,alpha:.16,motes:40,t,seed:2}); PNT.shafts(ctx,{x:880,y:170,angle:18,spread:6,n:3,len:1200,width:120,alpha:.14,motes:30,t,seed:6}); }
/* grocery shelf wall: four shelves of unlabeled period goods (cans, jars, plain boxes), warm window light */
function paintGrocery(ctx,t){
  drawBaked(ctx,baked('grocery',x=>{
    x.fillStyle='#c9a068'; x.fillRect(-20,-20,1120,1960); PNT.wood(x,[-20,-20,1120,1000],{tone:'#a8783c',light:.2,scale:.9,rot:90});
    const cols=['#c8372d','#2c6e8a','#e8b44a','#5f8a3a','#f1e4c8','#8a5a32','#d8572e'];
    for(let s=0;s<4;s++){ const y=300+s*210; x.fillStyle='#6a4424'; x.fillRect(-20,y,1120,20); x.fillStyle='rgba(0,0,0,.3)'; x.fillRect(-20,y+20,1120,22);
      let X=10; let i=s*13; while(X<1080){ const k=rnd(i++), W=54+k*40, H=70+rnd(i+3)*90, c=cols[(i*3+s)%7], r=Math.floor(rnd(i+9)*3);
        x.fillStyle=c; if(r===0){ x.fillRect(X,y-H,W,H); x.fillStyle='rgba(255,255,255,.35)'; x.fillRect(X+6,y-H+14,W-12,H*.35); } else if(r===1){ x.beginPath(); x.roundRect(X,y-H,W,H,10); x.fill(); x.fillStyle='rgba(255,255,255,.3)'; x.fillRect(X+8,y-H+10,W*.3,H-30); } else { x.fillRect(X+W*.1,y-H*.7,W*.8,H*.7); x.fillStyle='#d9c8a0'; x.fillRect(X+W*.3,y-H,W*.4,H*.3); }
        x.strokeStyle='rgba(30,16,8,.85)'; x.lineWidth=4; x.strokeRect(X,y-H,W,H); X+=W+6+rnd(i+5)*14; } }
    PNT.wood(x,[-20,1200,1120,800],{tone:'#5a3a22',light:.05,scale:.8}); x.fillStyle='rgba(0,0,0,.3)'; x.fillRect(-20,1200,1120,14);
    PNT.vignette(x,.5); })); PNT.glow(ctx,900,260,520,'#ffe2a0',.2); }
/* the night kitchen at the Sanitarium: dark teal wall, window to the moon, table, stove. dawn 0..1 moves the window from night to first light */
function paintKitchen(ctx,t,{dawn=0}={}){
  drawBaked(ctx,baked('kitchen',x=>{
    x.fillStyle='#2e4a4a'; x.fillRect(-20,-20,1120,2000); x.fillStyle='rgba(255,255,255,.07)'; for(let r=0;r<14;r++) for(let q=0;q<10;q++) x.fillRect(q*110+(r%2)*55,r*70,104,64);   // wall tiles
    x.fillStyle='rgba(0,0,0,.22)'; x.fillRect(-20,-20,1120,200);
    PNT.wood(x,[-20,1010,1120,1000],{tone:'#4a3220',light:.05,scale:.8});
    PNT.vignette(x,.55); }));
  // window: night sky to dawn
  const wx=70, wy=250, ww=330, wh=420; ctx.save(); const g=ctx.createLinearGradient(0,wy,0,wy+wh); g.addColorStop(0,mixHex('#0e1a3a','#6a90c8',dawn)); g.addColorStop(1,mixHex('#1d3a6a','#f6c88a',dawn)); ctx.fillStyle=g; ctx.fillRect(wx,wy,ww,wh);
  PNT.stars(ctx,{n:60,alpha:1-dawn,y1:wy+wh*.7,t:0,seed:3}); ctx.restore();
  ctx.fillStyle=mixHex('#5a6a8a','#f0dca0',dawn); ctx.beginPath(); ctx.arc(wx+ww*.72,wy+90+dawn*160,34,0,7); ctx.fill();
  ctx.strokeStyle='#d6c8a8'; ctx.lineWidth=16; ctx.strokeRect(wx,wy,ww,wh); ctx.beginPath(); ctx.moveTo(wx+ww/2,wy); ctx.lineTo(wx+ww/2,wy+wh); ctx.moveTo(wx,wy+wh/2); ctx.lineTo(wx+ww,wy+wh/2); ctx.stroke();
  PNT.glow(ctx,wx+ww/2,wy+wh/2,520,mixHex('#7aa0ff','#ffc87a',dawn),.2+.12*dawn); }

/* ---------- props ---------- */
function bench2(x,y,s=1){ return bench(x,y,s); }
function lampSvg(x,y,t,s=1,{on=1}={}){ const fl=.92+.08*Math.sin(t*8.3); return `<g transform="translate(${N(x)} ${N(y)}) scale(${s})"><rect x="-8" y="-80" width="16" height="80" ${st('#5a4a3a',4)}/><ellipse cx="0" cy="2" rx="40" ry="10" ${st('#4a3a2a',4)}/><path d="M-46 -76L-26 -150H26L46 -76Z" ${st('#2c6e5a',5)}/><path d="M-40 -80L40 -80" stroke="#ffe29a" stroke-width="8" opacity="${N(on*fl*100)/100}" stroke-linecap="round"/></g>`; }
/* clock face for the kitchen time-lapse (hands spin smoothly, no flashes) */
function wallClock(x,y,k,s=1){ const mA=k*360*6, hA=k*360*.5+200; return `<g transform="translate(${N(x)} ${N(y)}) scale(${s})"><circle r="70" ${st('#fbf6ea',6)}/><circle r="70" fill="none" stroke="#5a3a22" stroke-width="10"/>${[...Array(12)].map((_,i)=>`<path d="M0 -56V-46" stroke="${INK}" stroke-width="4" transform="rotate(${i*30})"/>`).join('')}<path d="M0 0V-34" stroke="${INK}" stroke-width="8" stroke-linecap="round" transform="rotate(${N(hA)})"/><path d="M0 0V-52" stroke="${INK}" stroke-width="5" stroke-linecap="round" transform="rotate(${N(mA)})"/><circle r="7" fill="${INK}"/></g>`; }
/* flake: a thin pale-gold irregular wafer */
function flake(x,y,r,s=1,col='#f2c860'){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(r)}) scale(${s})"><path d="M-14 -4L-4 -10L12 -6L16 4L4 10L-12 8Z" fill="${col}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-6 -2L6 0" stroke="#c89a3a" stroke-width="2"/></g>`; }
/* a bowl of flakes (the product, our own drawing) */
function bowl(x,y,s=1,{heap=1}={}){ return `<g transform="translate(${N(x)} ${N(y)}) scale(${s})"><path d="M-90 -40Q-86 30 0 34Q86 30 90 -40Z" ${st('#f4efe2',6)}/><path d="M-84 -20H84" stroke="#2c6e8a" stroke-width="7"/>`+(heap>0?`<path d="M-86 -40Q-60 ${N(-40-60*heap)} 0 ${N(-40-72*heap)}Q60 ${N(-40-60*heap)} 86 -40Z" fill="#f0c25a" stroke="${INK}" stroke-width="5"/>`+[...Array(9)].map((_,i)=>flake(-60+i*15,-52-(i%3)*14*heap,i*37,.9)).join(''):'')+`</g>`; }
/* the steel rollers (side view): two counter-rotating drums in a cast frame with a hopper and a bin. a = roll angle. */
function rollers(x,y,a,{hopper=1}={}){ const drum=(cy,dir)=>`<g transform="translate(0 ${cy}) rotate(${N(a*dir)})"><circle r="78" ${st('#aab2bc',7)}/><circle r="62" fill="none" stroke="#7a828c" stroke-width="5"/>`+[0,1,2,3,4,5].map(i=>`<path d="M0 -62V62" stroke="#6a727c" stroke-width="5" transform="rotate(${i*30})"/>`).join('')+`<circle r="14" ${st('#5a626c',4)}/><path d="M-6 -68h12" stroke="${INK}" stroke-width="5"/></g>`;
  return `<g transform="translate(${N(x)} ${N(y)})"><path d="M-200 130L-160 -120H160L200 130Z" ${st('#3a4048',7)}/><rect x="-230" y="120" width="460" height="46" rx="8" ${st('#2a3038',7)}/>`
   +(hopper?`<path d="M-150 -130L-60 -300H60L150 -130Z" ${st('#5a626c',7)}/><path d="M-120 -140L-50 -280" stroke="#8a929c" stroke-width="6"/>`:'')
   +drum(-60,1)+drum(86,-1)+`<rect x="-120" y="200" width="240" height="90" rx="10" ${st('#8a5a32',7)}/></g>`; }
/* the patent document (only John's name, as on the real patent) */
function patentDoc(x,y,rot,s,{stamp=0}={}){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${N(s*100)/100})"><rect x="-190" y="-250" width="380" height="500" rx="6" ${st('#f3ead2',7)}/><rect x="-170" y="-230" width="340" height="460" fill="none" stroke="#b8a878" stroke-width="3"/>`
  +`<text y="-170" text-anchor="middle" font-family="Fell, serif" font-size="44" fill="${INK}">PATENT</text><text y="-122" text-anchor="middle" font-family="Anton, Baloo, sans-serif" font-size="46" fill="${INK}" letter-spacing="2">No. 558,393</text>`
  +[0,1,2,3,4].map(i=>`<path d="M-140 ${-70+i*30}h${280-(i%3)*40}" stroke="#9a8e78" stroke-width="6" stroke-linecap="round"/>`).join('')
  +`<text y="130" text-anchor="middle" font-family="Kalam, cursive" font-weight="700" font-size="44" fill="#1c2a5a">J. H. KELLOGG</text><path d="M-120 146h240" stroke="#1c2a5a" stroke-width="3"/>`
  +`<circle cx="-120" cy="196" r="26" fill="#b0252a" stroke="${INK}" stroke-width="4"/>`+(stamp>0?stampMark(40,-10,['PATENT','GRANTED'],CRIM,stamp,-12,54):'')+`</g>`; }
function sackSvg(txt='SUGAR',s=1){ return `<g transform="scale(${s})"><path d="M-60 0Q-74 -90 -34 -130H34Q76 -90 60 0Q0 12 -60 0Z" ${st('#d8c48e',6)}/><path d="M-34 -130Q0 -170 34 -130" fill="#c9b074" stroke="${INK}" stroke-width="5"/><path d="M-26 -126Q0 -112 26 -126" fill="none" stroke="${INK}" stroke-width="5"/><text y="-52" text-anchor="middle" font-family="Anton, Baloo, sans-serif" font-size="30" fill="#8a2a2a" letter-spacing="2">${txt}</text></g>`; }
function cob(x,y,r,s=1){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(r)}) scale(${s})"><path d="M-14 0Q-34 -34 -6 -70Q22 -74 30 -30Q34 10 6 24Q-6 26 -14 0Z" fill="#6a9a3a" stroke="${INK}" stroke-width="4"/><ellipse cx="2" cy="-30" rx="17" ry="42" ${st('#f0c040',4)}/>`+[0,1,2,3,4].map(i=>`<path d="M-12 ${-60+i*16}h28" stroke="#c8962a" stroke-width="2.5"/>`).join('')+`</g>`; }
function magnifier(s=1,zoomSvg=''){ return `<g transform="scale(${s})"><path d="M0 0L-30 60" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M0 0L-30 60" stroke="#6a4424" stroke-width="9" stroke-linecap="round"/><circle cx="14" cy="-30" r="52" fill="#e8f6ff" fill-opacity=".45" stroke="${INK}" stroke-width="12"/><circle cx="14" cy="-30" r="52" fill="none" stroke="#c9a24a" stroke-width="6"/><path d="M-12 -54Q4 -70 28 -66" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>${zoomSvg}</g>`; }
function letterPaper(x,y,rot,s,{lines=5,fold=0,ink=1}={}){ const hh=lerp(1,.5,fold);
  return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${N(s*100)/100} ${N(s*hh*100)/100})"><rect x="-90" y="-120" width="180" height="240" rx="3" ${st('#f8f1dc',5)}/>`+(fold>.05?`<path d="M-90 0H90" stroke="#c9bc98" stroke-width="3"/>`:'')+[...Array(lines)].map((_,i)=>`<path d="M-70 ${-80+i*28}h${130-(i%3)*24}" stroke="#2a3a6a" stroke-width="${3.4*ink}" stroke-linecap="round" opacity=".8"/>`).join('')+`</g>`; }
function filingCabinet(x,y,s,open=0,{kick=0}={}){ const dr=(i)=>{ const o=i===0?open:0; return `<g transform="translate(${N(-o*36)} ${N(o*10)})"><rect x="-86" y="${-300+i*100}" width="172" height="94" rx="6" ${st('#7a8a7a',6)}/><rect x="-30" y="${-262+i*100}" width="60" height="16" rx="6" ${st('#c9c2a8',4)}/><rect x="-62" y="${-286+i*100}" width="124" height="18" rx="3" fill="#e8e0c8" stroke="${INK}" stroke-width="2"/></g>`; };
  return `<g transform="translate(${N(x)} ${N(y)}) scale(${s}) translate(${N(kick)} 0)"><rect x="-96" y="-310" width="192" height="310" rx="8" ${st('#5a6a5a',7)}/>${dr(2)}${dr(1)}${dr(0)}</g>`; }
function portrait(x,y,s,{ribbon=0}={}){ return `<g transform="translate(${N(x)} ${N(y)}) scale(${s})"><rect x="-110" y="-150" width="220" height="280" rx="8" ${st('#5a3a22',9)}/><rect x="-92" y="-132" width="184" height="244" fill="#cdbf9a" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-20" rx="56" ry="64" ${st('#efc6a0',5)}/><path d="M-56 -30Q-60 -90 0 -92Q60 -90 56 -30Q40 -62 0 -62Q-40 -62 -56 -30Z" fill="#e8e3da" stroke="${INK}" stroke-width="4"/><path d="M-34 24Q0 66 34 24Q18 40 0 40Q-18 40 -34 24Z" fill="#e8e3da" stroke="${INK}" stroke-width="3"/><path d="M-40 8Q0 20 40 8" fill="none" stroke="#e8e3da" stroke-width="9" stroke-linecap="round"/><g fill="#fff" fill-opacity=".14" stroke="${INK}" stroke-width="3"><rect x="-38" y="-34" width="30" height="22" rx="7"/><rect x="8" y="-34" width="30" height="22" rx="7"/></g><path d="M-66 112Q0 80 66 112V128H-66Z" fill="#f7f4ec" stroke="${INK}" stroke-width="4"/>`
  +(ribbon>0?`<g opacity="${N(sat(ribbon)*100)/100}"><path d="M-110 -150L-44 -92L-26 -106L-96 -158Z" fill="#15151a" stroke="${INK}" stroke-width="3"/></g>`:'')+`</g>`; }
