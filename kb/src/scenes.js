/* ============================== toon kit: base (palette, finish, camera, type, stamps, subtitles) - shared by every toon episode */
const CAM0={x:540,y:960,z:1};
const MARI='#ffb627', SAFF='#f08a24', TEAL='#1f8f7a', CRIM='#c8372d', IVORY='#f7ebd4', NAVY='#16223A', LEAF='#5f9a3a';
const BAL='Baloo, sans-serif';
window.__fontsReady=Promise.all(['800 40px Baloo','700 40px Baloo','700 40px Kalam','400 40px Rozha'].map(f=>document.fonts.load(f))).then(()=>document.fonts.ready);
const cv=document.createElement('canvas').getContext('2d');
const tW=(txt,size,fam=BAL,wt=800)=>{ cv.font=`${wt} ${size}px ${fam}`; return cv.measureText(txt).width; };
const op=k=>N(sat(k)*100)/100;
/* hand-drawn feel: subtle line boil (10 fps) applied to the drawn world, plus paper grain */
function finish(svg,t,{boil=2.6,paper=.28,grade=null,vig=.9}={}){ const sd=1+Math.floor(t*10)%5; UID=0; if(typeof LIGHT!=='undefined') LIGHT=null;
  let g=boil>0?`<filter id="boil${sd}" x="-2%" y="-2%" width="104%" height="104%" filterUnits="objectBoundingBox"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="${sd*13}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${boil}" xChannelSelector="R" yChannelSelector="G"/></filter><g filter="url(#boil${sd})">${svg}</g>`:svg;
  if(grade) g+=`<rect width="1080" height="1920" fill="${grade[0]}" opacity="${grade[1]}" style="mix-blend-mode:${grade[2]||'multiply'}"/>`;
  if(paper>0) g+=`<rect width="1080" height="1920" fill="url(#paper)" opacity="${paper}" style="mix-blend-mode:multiply"/>`;
  if(vig>0) g+=`<rect width="1080" height="1920" fill="url(#gVig2)" opacity="${vig}"/>`;
  return g; }
/* camera: world point (c.x,c.y) lands at screen (540, oy). oy defaults to c.oy, then to the frame centre (960). */
const cam=(c,svg,oy)=>`<g transform="translate(540 ${N(oy!=null?oy:(c.oy!=null?c.oy:960))}) scale(${N(c.z*1000)/1000}) translate(${N(-c.x)} ${N(-c.y)})">${svg}</g>`;
/* damped spring: 0 -> settles, used for wobble after an impact */
const wob=(u,t0,amp=1,f=18,d=6)=>u<t0?0:amp*Math.exp(-(u-t0)*d)*Math.sin((u-t0)*f);
const shakeV=(u,t0,amp=18,dur=.4)=>{ const k=(u-t0)/dur; if(k<0||k>1) return [0,0]; const a=amp*(1-k)*(1-k); return [Math.sin(u*91)*a,Math.cos(u*73)*a*.7]; };
const addV=(...v)=>v.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]);
const jolt=(v,svg)=>`<g transform="translate(${N(v[0])} ${N(v[1])})">${svg}</g>`;
/* type: chunky Baloo with ink outline and a hard offset shadow */
function ttl(txt,x,y,size,fill='#fffaf0',{rot=0,k=1,stroke=INK,sw=.16,shadow=true,anchor='middle',wt=800,fam=BAL,ls=1}={}){ if(k<=0) return '';
  const sc=k<1?lerp(.5,1,E.back(sat(k))):1, at=`text-anchor="${anchor}" font-family="${fam}" font-weight="${wt}" font-size="${size}" letter-spacing="${ls}" stroke-linejoin="round"`;
  return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot+(1-sat(k))*-6)}) scale(${N(sc*100)/100})" opacity="${op(k*2)}">${shadow?`<text ${at} x="5" y="${N(size*.09)}" fill="${INK}" stroke="${INK}" stroke-width="${N(size*sw*1.1)}">${txt}</text>`:''}<text ${at} x="0" y="0" fill="${fill}" stroke="${stroke}" stroke-width="${N(size*sw)}" paint-order="stroke fill">${txt}</text></g>`; }
function tag(txt,x,y,size,bg,fg='#fffaf0',{rot=-2,k=1,fam=BAL,wt=800}={}){ if(k<=0) return ''; const w=tW(txt,size,fam,wt)+size*.9, h=size*1.45, sc=k<1?lerp(.4,1,E.back(sat(k))):1;
  return `<g transform="translate(${N(x)} ${N(y)}) rotate(${rot}) scale(${N(sc*100)/100})" opacity="${op(k*2)}"><rect x="${N(-w/2+6)}" y="${N(-h/2+8)}" width="${N(w)}" height="${N(h)}" rx="${N(size*.3)}" fill="${INK}"/><rect x="${N(-w/2)}" y="${N(-h/2)}" width="${N(w)}" height="${N(h)}" rx="${N(size*.3)}" fill="${bg}" stroke="${INK}" stroke-width="6"/><text y="${N(size*.34)}" text-anchor="middle" font-family="${fam}" font-weight="${wt}" font-size="${size}" fill="${fg}">${txt}</text></g>`; }
/* rubber stamp impression */
function stampMark(x,y,lines,col,k,rot=-12,size=70){ if(k<=0) return ''; const sc=lerp(1.8,1,E.o(sat(k))), w=Math.max(...lines.map(l=>tW(l,size)))+60, h=lines.length*size*1.05+34;
  let g=`<rect x="${N(-w/2)}" y="${N(-h/2)}" width="${N(w)}" height="${N(h)}" rx="10" fill="none" stroke="${col}" stroke-width="9"/><rect x="${N(-w/2+10)}" y="${N(-h/2+10)}" width="${N(w-20)}" height="${N(h-20)}" rx="6" fill="none" stroke="${col}" stroke-width="3"/>`;
  lines.forEach((l,i)=>g+=`<text y="${N(-h/2+34+size*.78+i*size*1.02-8)}" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="${size}" fill="${col}" letter-spacing="2">${l}</text>`);
  return `<g transform="translate(${N(x)} ${N(y)}) rotate(${rot}) scale(${N(sc*100)/100})" opacity="${op(k*3)*.92}" filter="url(#inky)">${g}</g>`; }
/* ============================== subtitles (episode style): Baloo, word pop, numbers shown as figures */
/* MERGE: spoken number words shown as figures. Each episode sets MERGE_EP in its src/meta.js. */
const MERGE=typeof MERGE_EP!=='undefined'?MERGE_EP:[];
const SUBW=SHOTS.map(s=>s.lines.map(l=>{ const out=[]; const w=l.words; for(let i=0;i<w.length;i++){ let hit=null;
  for(const [seq,rep] of MERGE){ if(seq.every((x,j)=>w[i+j]&&normW(w[i+j].w)===x)){ hit=[seq.length,rep]; break; } }
  if(hit){ const last=w[i+hit[0]-1].w, punc=(last.match(/[,.…?!]+$/)||[''])[0]; out.push({w:hit[1]+punc,t:w[i].t,hl:true}); i+=hit[0]-1; } else out.push({w:w[i].w,t:w[i].t,hl:w[i].hl}); } return out; }));
const MYSUBS=[]; SHOTS.forEach((s,si)=>s.lines.forEach((l,li)=>{ const ws=SUBW[si][li]; const ch=[]; let c=[];
  ws.forEach(w=>{ c.push(w); const len=c.map(x=>x.w).join(' ').length; if(/[,.?!…]$/.test(w.w)||len>15){ ch.push(c); c=[]; } }); if(c.length) ch.push(c);
  const nl=s.lines[li+1], end=Math.min(l.v0+l.vd+.4, nl?nl.v0-.04:SE(s.n)-.03);
  ch.forEach((c,ci)=>MYSUBS.push({shot:s.n,t0:c[0].t-.06,t1:ch[ci+1]?ch[ci+1][0].t-.06:end,words:c})); }));
const MYSUB_MAXW=typeof SUB_MAXW_EP!=='undefined'?SUB_MAXW_EP:900;   // widest subtitle line (px); episodes may narrow it in src/meta.js
function mySubs(t){ if(CAP_MODE==='big') return bigSubs(t); const c=MYSUBS.find(c=>t>=c.t0&&t<c.t1); if(!c) return ''; const sy=SHOT_META[c.shot-1].subY, pos=typeof sy==='function'?sy(t-S(c.shot)):(sy||1440);
  let size=88; const words=c.words.map(w=>({s:w.w.toUpperCase().replace(/[“”]/g,'"'),hl:w.hl,t:w.t}));
  const sp=size*.28; let tot=words.reduce((a,w)=>a+tW(w.s,size)+sp,-sp); if(tot>MYSUB_MAXW){ size*=MYSUB_MAXW/tot; tot=MYSUB_MAXW; }
  let x=540-tot/2, g='';
  for(const w of words){ const ww=tW(w.s,size), k=sat((t-Math.max(c.t0,w.t-.07))/.15), cx=x+ww/2;
    if(k>0){ const sc=k<1?lerp(.6,1,E.back(k)):1;
      g+=`<g transform="translate(${N(cx)} ${pos}) scale(${N(sc*100)/100}) rotate(${N((1-k)*-4)})" opacity="${op(k*2)}"><text x="4" y="7" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="${N(size)}" fill="${INK}" stroke="${INK}" stroke-width="${N(size*.2)}" stroke-linejoin="round">${esc(w.s)}</text><text class="cap" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="${N(size)}" fill="${w.hl?MARI:'#fffaf0'}" stroke="${INK}" stroke-width="${N(size*.16)}" stroke-linejoin="round" paint-order="stroke fill">${esc(w.s)}</text></g>`; }
    x+=ww+sp; }
  return g; }
/* ============================== big chunk captions (B1, opt-in: CAP_MODE_EP='big' in src/meta.js)
   One or two words at a time, 150 px, centred at x 540, baseline SHOT_META[n].capY (default 1166: the text box,
   which runs ~79 px below the baseline at 150 px, then ends at ~1245, inside verify's y 1250 limit; the letters themselves sit in ~y 1050-1175). Same SUBW words as mySubs,
   so MERGE_EP numbers and *highlights* still work. Rules, in order:
   1. A highlighted word stands alone (short words in front of it may join it: "THE RAILROADS").
   2. Otherwise words pair up; a chunk ends at punctuation.
   3. A short word (CAP_SHORT) doesn't stand alone: it takes the next word, so a chunk is 3 words only when its first two are short ("WITH A CLOCK").
   4. Length limits so chunks stay big: a pair <= 12 characters, a chunk led by short words <= 14. If short words can't take the next word
      within that, they stand as their own chunk ("FROM THE" | "PHILIPPINES,").
   5. A chunk under 0.25 s merges forward (if the previous chunk ends a phrase) or backward, when the result still follows 3 and 4;
      otherwise it stays and verify.js warns. */
const CAP_MODE=typeof CAP_MODE_EP!=='undefined'?CAP_MODE_EP:'line';
const CAP_SHORT=new Set(['a','an','the','of','to','in','on','at','and','but','so','by','for','it','is','was','from','with','as','or','if','he','she','we','they','his','her','its']);
const BIGCAP={size:150,min:104,maxw:900,y:1166,minDur:.25,pairChars:12,maxChars:14};
const capEnds=w=>/[,.?!…:;]$/.test(w.w), capShort=w=>CAP_SHORT.has(normW(w.w))&&!capEnds(w);
const capOk=c=>c.length<=2||(c.length===3&&capShort(c[0])&&capShort(c[1]));
const capChars=c=>c.map(w=>w.w).join(' ').length, capFits=c=>capOk(c)&&(c.length<2||capChars(c)<=(c.length===2&&!capShort(c[0])?BIGCAP.pairChars:BIGCAP.maxChars));
function capSplit(ws){ const out=[]; let i=0;
  while(i<ws.length){ const c=[ws[i++]];
    while(capShort(c[c.length-1])&&c.every(capShort)&&i<ws.length&&c.length<3&&capFits([...c,ws[i]])) c.push(ws[i++]);    // leading short words take the next word (if it fits)
    const last=c[c.length-1];
    if(c.length<2&&!capEnds(last)&&!last.hl&&i<ws.length&&!ws[i].hl&&(!capShort(ws[i])||i+1>=ws.length)
       &&capFits([last,ws[i]])) c.push(ws[i++]);   // pair only if it fits big (character count, so it doesn't depend on font loading)
    out.push(c); }
  return out; }
const BIGCAPS=[]; if(CAP_MODE==='big') SHOTS.forEach((s,si)=>s.lines.forEach((l,li)=>{ const ch=capSplit(SUBW[si][li]);
  const nl=s.lines[li+1], end=Math.min(l.v0+l.vd+.4, nl?nl.v0-.04:SE(s.n)-.03), rows=[];
  ch.forEach((c,ci)=>rows.push({shot:s.n,t0:c[0].t-.05,t1:ch[ci+1]?ch[ci+1][0].t-.05:end,words:c}));
  const fits=capFits;
  for(let k=0;k<rows.length;k++){ const r=rows[k]; if(r.t1-r.t0>=BIGCAP.minDur||rows.length<2) continue;   // merge chunks too short to read:
    const pv=rows[k-1], nx=rows[k+1], back=pv&&[...pv.words,...r.words], fwd=nx&&[...r.words,...nx.words];   // forward if the previous chunk
    const pvEnds=pv&&capEnds(pv.words[pv.words.length-1]);                                                 // ends a phrase, else backward
    if(nx&&(pvEnds||!pv||!fits(back))&&!capEnds(r.words[r.words.length-1])&&fits(fwd)){ nx.words=fwd; nx.t0=r.t0; rows.splice(k--,1); }
    else if(pv&&!pvEnds&&fits(back)){ pv.words=back; pv.t1=r.t1; rows.splice(k--,1); } }
  BIGCAPS.push(...rows); }));
/* fitted size of a chunk: shrink to BIGCAP.maxw, never below BIGCAP.min (fit:false means the words don't fit: change the script) */
function bigCapFit(c){ const words=c.words.map(w=>({s:w.w.toUpperCase().replace(/[“”]/g,'"'),hl:w.hl}));
  let size=BIGCAP.size; const sp=()=>size*.34, tot=()=>words.reduce((a,w)=>a+tW(w.s,size)+sp(),-sp());
  let w=tot(); if(w>BIGCAP.maxw){ size=Math.max(BIGCAP.min,size*BIGCAP.maxw/w); w=tot(); }
  return {words,size,w,fit:w<=BIGCAP.maxw+.5}; }
function bigSubs(t){ const c=BIGCAPS.find(c=>t>=c.t0&&t<c.t1); if(!c) return '';
  const m=SHOT_META[c.shot-1]||{}, y=m.capY!=null?(typeof m.capY==='function'?m.capY(t-S(c.shot)):m.capY):BIGCAP.y;
  const {words,size,w}=bigCapFit(c), k=sat((t-c.t0)/.12), sc=lerp(.7,1,E.o(k)), sp=size*.34;   // pop without overshoot: the box never exceeds its fitted width
  const at=`text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="${N(size)}" stroke-linejoin="round"`; let x=-w/2, g='';
  for(const wd of words){ const ww=tW(wd.s,size), cx=x+ww/2;
    g+=`<text ${at} x="${N(cx+6)}" y="9" fill="${INK}" stroke="${INK}" stroke-width="${N(size*.2)}">${esc(wd.s)}</text><text class="cap" ${at} x="${N(cx)}" y="0" fill="${wd.hl?MARI:'#fffaf0'}" stroke="${INK}" stroke-width="${N(size*.16)}" paint-order="stroke fill">${esc(wd.s)}</text>`;
    x+=ww+sp; }
  return `<g transform="translate(540 ${N(y)}) scale(${N(sc*1000)/1000})">${g}</g>`; }
/* ============================== in-shot cuts (B2, opt-in: CUT_EP in src/shots.js)
   CUT_EP={3:['nineteen',['own',-.1],2.4]}: per narrated shot, cut points as a word prefix (cu), [word, offset] or seconds into the shot.
   part(n,u) -> {i, pu, p0, p1}: which sub-shot of shot n the time u falls in, time into it, and its bounds (seconds into the shot).
   The template collects SEQ starts + these points into film.CUTS, which verify.js checks for cadence. */
const CUT_PTS={};
function cutPts(n){ if(CUT_PTS[n]) return CUT_PTS[n]; const L=(typeof CUT_EP!=='undefined'&&CUT_EP[n])||[];
  return CUT_PTS[n]=L.map(c=>typeof c==='number'?c:Array.isArray(c)?cu(n,c[0])+c[1]:cu(n,c)).sort((a,b)=>a-b); }
function part(n,u){ const p=cutPts(n), len=SE(n)-S(n); let i=0; while(i<p.length&&u>=p[i]) i++;
  const p0=i?p[i-1]:0, p1=i<p.length?p[i]:len; return {i,pu:u-p0,p0,p1}; }
/* ============================== toon kit: painted layer (textures + painters) for paint() in engine/template.html
   Everything here is drawn by code: no image files, no assets, no randomness that isn't seeded. A painter's output depends
   only on its arguments (t, camera, options), so any frame renders the same in any order and in any export worker.
   Textures are baked on first use (episodes that never paint pay nothing) and are a pure function of their seed.
   The painter namespace is PNT, not P: shots use P=part(n,u) as a local name, which would hide a global P. */

/* ---- seeded noise ---- */
function hash2(x,y,s){ let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1442695041))|0;
  h=Math.imul(h^(h>>>13),1274126177); h^=h>>>16; return (h>>>0)/4294967296; }
function rng(seed){ let a=seed>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; }
/* value noise; px/py > 0 make it tile with that many lattice cells */
function vnoise(x,y,s=0,px=0,py=0){ const xi=Math.floor(x), yi=Math.floor(y), fx=x-xi, fy=y-yi, u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy);
  const wx=a=>px?((a%px)+px)%px:a, wy=a=>py?((a%py)+py)%py:a, X0=wx(xi),X1=wx(xi+1),Y0=wy(yi),Y1=wy(yi+1);
  const a=hash2(X0,Y0,s),b=hash2(X1,Y0,s),c=hash2(X0,Y1,s),d=hash2(X1,Y1,s); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; }
function fbm(x,y,{oct=4,s=0,px=0,py=0,gain=.5}={}){ let f=1,a=1,sum=0,n=0;
  for(let o=0;o<oct;o++){ sum+=a*vnoise(x*f,y*f,s+o*31,px*f,py*f); n+=a; a*=gain; f*=2; } return sum/n; }
const smoothstep=(a,b,x)=>{ const k=sat((x-a)/(b-a)); return k*k*(3-2*k); };

/* ---- textures: tileable 512 px greyscale (or white + alpha), tinted when drawn ---- */
function bakeTex(w,h,fn){ const c=document.createElement('canvas'); c.width=w; c.height=h; const x=c.getContext('2d'), im=x.createImageData(w,h), d=im.data;
  for(let j=0;j<h;j++) for(let i=0;i<w;i++){ const v=fn(i,j), k=(j*w+i)*4;
    if(typeof v==='number'){ const g=Math.round(sat(v)*255); d[k]=d[k+1]=d[k+2]=g; d[k+3]=255; } else { d[k]=v[0]; d[k+1]=v[1]; d[k+2]=v[2]; d[k+3]=v[3]; } }
  x.putImageData(im,0,0); return c; }
const TEX={}; const TEXMS={};
const TEXDEF={
  /* horizontal planks, 8 per tile (64 px), grain along x, dark seams, a few knots */
  wood:()=>bakeTex(512,512,(x,y)=>{ const pl=Math.floor(y/64), yy=y%64, sd=pl*7+3;
    const base=.56+(hash2(pl,0,91)-.5)*.16, warp=fbm(x/128,y/16,{oct:3,s:sd,px:4,py:32})*26;
    const grain=.5+.5*Math.sin((y+warp)*1.15+hash2(pl,1,92)*6), fine=fbm(x/8,y/2,{oct:2,s:sd+5,px:64,py:256});
    let v=base+.10*(grain-.5)+.08*(fine-.5);
    for(let k=0;k<2;k++){ const kx=hash2(pl,k+2,93)*512, ky=pl*64+14+hash2(pl,k+4,94)*36, dx=Math.min(Math.abs(x-kx),512-Math.abs(x-kx))/1.8, dy=y-ky, r=Math.hypot(dx,dy);
      if(r<26) v-= .14*(1-r/26)*(.6+.4*Math.sin(r*1.3)); }
    if(yy<2) v-=.28; else if(yy<4) v-=.1; else if(yy>61) v+=.06;
    if(x%256<2&&((pl%2)?x>=256:x<256)) v-=.22;                            // staggered butt joints
    return v; }),
  /* water ripples: stretched along x, two scales */
  water:()=>bakeTex(512,512,(x,y)=>{ const a=fbm(x/64,y/16,{oct:4,s:11,px:8,py:32}), b=fbm(x*24/512,y*85/512,{oct:2,s:12,px:24,py:85});
    return .5+.9*(a-.5)+.35*(b-.5); }),
  /* sharp highlights for sun glint, white with alpha */
  glint:()=>bakeTex(512,512,(x,y)=>{ const a=fbm(x*13/512,y*57/512,{oct:3,s:21,px:13,py:57}); const v=Math.pow(sat((a-.52)/.3),2.2); return [255,250,235,Math.round(v*255)]; }),
  /* soft cumulus band, white with alpha (tiles in x) */
  cloud:()=>bakeTex(512,256,(x,y)=>{ const n=fbm(x/128,y/64,{oct:5,s:31,px:4,py:4}), fall=Math.sin(Math.PI*y/256);
    const a=smoothstep(.48,.72,n*(.55+.6*fall)); const sh=1-.18*smoothstep(.4,1,y/256); return [Math.round(255*sh),Math.round(252*sh),Math.round(248*sh),Math.round(a*255)]; }),
  /* film grain, mid grey */
  grain:()=>bakeTex(256,256,(x,y)=>.5+(hash2(x,y,41)-.5)*.5)
};
function tex(name){ if(!TEX[name]){ const t0=performance.now(); TEX[name]=TEXDEF[name](); TEXMS[name]=Math.round(performance.now()-t0); } return TEX[name]; }
/* bake every texture now (verify.js calls this to report bake time; painters bake lazily otherwise) */
function bakeAll(){ for(const k of Object.keys(TEXDEF)) tex(k); return {...TEXMS}; }
const patCache=new Map();
function pat(ctx,name){ const k=name; let p=patCache.get(k); if(!p||p.ctx!==ctx){ p={ctx,p:ctx.createPattern(tex(name),'repeat')}; patCache.set(k,p); } return p.p; }
/* keyed caches for static planes: the key is the full input, never "the last frame", so the result can't depend on render order */
const PCACHE=new Map();
function cached(key,make){ let v=PCACHE.get(key); if(!v){ if(PCACHE.size>24) PCACHE.delete(PCACHE.keys().next().value); v=make(); PCACHE.set(key,v); } return v; }
/* the deck's plank layer (greyscale, multiplied over the deck colour), rows growing towards the viewer; baked at the frame's pixel density */
function deckPlanks(y0,y1,rows,grow,ox,x0,x1){ const d=Math.min(window.devicePixelRatio||1,2);
  return cached(['deck',y0,y1,rows,grow,ox,x0,x1,d].join(','),()=>{ const W=tex('wood'), c=document.createElement('canvas'), w=x1-x0, hh=y1-y0;
    c.width=Math.round(w*d); c.height=Math.round(hh*d); const x=c.getContext('2d'); x.scale(d,d); x.fillStyle='#fff'; x.fillRect(0,0,w,hh);
    const tot=(grow+1)/2*rows; let y=0;
    for(let i=0;i<rows;i++){ const h=hh*lerp(1,grow,i/(rows-1))/tot, sc=h/64, tw=512*sc*1.6, row=((i*5+3)%8)*64; let xx=-(((ox*sc)%tw)+tw)%tw;
      while(xx<w){ x.drawImage(W,0,row,512,64,xx,y,tw,h+.5); xx+=tw; } y+=h; }
    return c; }); }
const rgba=(hex,a)=>{ const n=parseInt(hex.slice(1),16); return `rgba(${n>>16},${n>>8&255},${n&255},${a})`; };

/* ---- painters: screen space unless they take a camera; options are plain numbers and colours ---- */
const PNT={
  /* sky: vertical gradient over the whole frame, optional sun [x,y,r,col] with a soft halo */
  sky(ctx,{top='#2f6fb3',mid='#8fc4e8',bot='#f4efe0',midAt=.55,y0=0,y1=1920,sun=null,halo=.55}={}){
    const g=ctx.createLinearGradient(0,y0,0,y1); g.addColorStop(0,top); g.addColorStop(midAt,mid); g.addColorStop(1,bot);
    ctx.fillStyle=g; ctx.fillRect(-20,-20,1120,Math.min(1960,y1+100));   // only down to just below y1: what's under it is usually sea or set
    if(sun){ const [x,y,r,col]=sun; ctx.save(); ctx.globalCompositeOperation='screen';
      const h=ctx.createRadialGradient(x,y,r*.6,x,y,r*7); h.addColorStop(0,rgba(col,halo)); h.addColorStop(.35,rgba(col,halo*.32)); h.addColorStop(1,rgba(col,0));
      ctx.fillStyle=h; ctx.fillRect(x-r*7,y-r*7,r*14,r*14); ctx.restore();
      ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); } },
  /* night stars, twinkling; alpha 0 skips the work */
  stars(ctx,{n=160,alpha=1,y1=900,t=0,seed=7}={}){ if(alpha<=.01) return; const r=rng(seed); ctx.save(); ctx.fillStyle='#fffbe8';
    for(let i=0;i<n;i++){ const x=r()*1080, y=r()*y1, s=.8+r()*2.2, ph=r()*6.28, tw=.55+.45*Math.sin(t*(2+r()*3)+ph);
      ctx.globalAlpha=alpha*tw*(1-y/y1*.6); ctx.fillRect(x,y,s,s); } ctx.restore(); },
  /* clouds: a band of the cloud texture at height alt, drifting; par = how much it follows the camera's x */
  clouds(ctx,c,t,{alt=520,h=300,drift=14,alpha=.7,scale=1.7,par=.12,seed=0,tint=null}={}){
    const p=pat(ctx,'cloud'), off=-(c?c.x*par:0)+drift*t+seed*197;
    ctx.save(); ctx.globalAlpha=alpha; p.setTransform(new DOMMatrix([scale,0,0,scale*h/256*.9,off%(512*scale),alt-h/2]));
    ctx.fillStyle=p; ctx.fillRect(-20,alt-h/2,1120,h);
    if(tint){ ctx.globalCompositeOperation='source-atop'; ctx.globalAlpha=tint[1]; ctx.fillStyle=tint[0]; ctx.fillRect(-20,alt-h/2,1120,h); }
    ctx.restore(); },
  /* sea from the horizon line down: base gradient, ~120 perspective strips of two scrolling water copies, sun glint column.
     swell: wave size (0 = glassy). glint: [x, strength]. */
  sea(ctx,c,t,{horizon=1000,bottom=1940,deep='#0c3f63',shallow='#5f9fc0',haze='#dfe9ea',glint=null,swell=1,speed=1,strips=72,par=.25}={}){
    const H=bottom-horizon; if(H<=0) return; const g=ctx.createLinearGradient(0,horizon,0,horizon+Math.max(H,600));
    g.addColorStop(0,haze); g.addColorStop(.06,shallow); g.addColorStop(1,deep); ctx.fillStyle=g; ctx.fillRect(-20,horizon,1120,H+20);
    const PW=pat(ctx,'water'), PG=glint?pat(ctx,'glint'):null, camx=c?c.x*par:0, M=new DOMMatrix(), span=Math.max(H,600);
    ctx.save(); let yPrev=horizon;
    for(let i=1;i<=strips;i++){ const y=Math.min(bottom,horizon+span*Math.pow(i/strips,1.7)), sh=y-yPrev; if(sh<.5) continue;
      const near=(y-horizon)/span, sc=.18+2.6*near, depth=1/(near+.03);                 // texture scale and depth for this strip
      const v=depth*22+t*12*speed+Math.sin(t*.9+depth*.4)*6*swell, amp=(.10+.5*swell)*(.35+.65*near);
      ctx.globalCompositeOperation='overlay'; ctx.globalAlpha=Math.min(1,amp*1.4);
      for(const [dir,ph] of near>.12?[[1,0],[-1,173]]:[[1,0]]){                          // two copies drifting in opposite directions (one near the horizon, where they'd blur together)
        M.a=sc; M.b=0; M.c=0; M.d=sc; M.e=-(camx+dir*t*9*speed+ph); M.f=yPrev-(v+ph)*sc; PW.setTransform(M); ctx.fillStyle=PW; ctx.fillRect(-20,yPrev,1120,sh+.6); }
      if(PG){ const [gx,gs]=glint, half=60+520*near, a=gs*(.25+.75*near);
        if(a>.01){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=Math.min(1,a); M.e=-(camx+t*14); M.f=yPrev-v*1.3*sc; PG.setTransform(M); ctx.fillStyle=PG; ctx.fillRect(gx-half,yPrev,half*2,sh+.6); } }
      yPrev=y; if(y>=bottom) break; }
    ctx.restore();
    const hz=ctx.createLinearGradient(0,horizon,0,horizon+span*.18); hz.addColorStop(0,rgba(haze,.85)); hz.addColorStop(1,rgba(haze,0));
    ctx.fillStyle=hz; ctx.fillRect(-20,horizon-1,1120,Math.min(H,span*.18)+1); },
  /* wood: fill rect [x,y,w,h] (in the current transform, e.g. after camCtx) with planks of colour tone.
     light: -1..1 top-to-bottom light ramp; scale: plank size; rot: degrees (90 = vertical planks, e.g. a mast) */
  wood(ctx,[x,y,w,h],{tone='#8a5a32',light=.25,scale=1,rot=0,ox=0,oy=0,grain=.95}={}){
    ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip(); ctx.fillStyle=tone; ctx.fillRect(x,y,w,h);
    const p=pat(ctx,'wood'), m=new DOMMatrix().translate(x+ox,y+oy).rotate(rot).scale(scale);
    p.setTransform(m); ctx.globalCompositeOperation='multiply'; ctx.globalAlpha=grain; ctx.fillStyle=p; ctx.fillRect(x,y,w,h);
    ctx.globalCompositeOperation='overlay'; ctx.globalAlpha=.35; ctx.fillRect(x,y,w,h);
    if(light){ const g=ctx.createLinearGradient(0,y,0,y+h), a=Math.abs(light);
      g.addColorStop(0,light>0?`rgba(255,240,210,${a})`:`rgba(0,0,0,${a})`); g.addColorStop(1,light>0?`rgba(0,0,0,${a*.6})`:`rgba(255,240,210,${a*.4})`);
      ctx.globalCompositeOperation='soft-light'; ctx.globalAlpha=1; ctx.fillStyle=g; ctx.fillRect(x,y,w,h); }
    ctx.restore(); },
  /* floor seen at an angle: planks from TEX.wood, one plank per row, rows getting taller towards the viewer (y0 -> y1).
     rows: number of planks; grow: how much taller the nearest plank is than the farthest; ox: scroll along the planks */
  deck(ctx,y0,y1,{tone='#a8743f',rows=12,grow=3,ox=0,light=.25,shade=.35,x0=-200,x1=1280}={}){
    ctx.save(); ctx.fillStyle=tone; ctx.fillRect(x0,y0,x1-x0,y1-y0);
    ctx.globalCompositeOperation='multiply'; ctx.drawImage(deckPlanks(y0,y1,rows,grow,ox,x0,x1),x0,y0,x1-x0,y1-y0);
    ctx.globalCompositeOperation='source-over';                                      // shade under the bulwark, then warm light towards the viewer
    const g=ctx.createLinearGradient(0,y0,0,y0+(y1-y0)*.3); g.addColorStop(0,`rgba(0,0,0,${shade})`); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(x0,y0,x1-x0,(y1-y0)*.3);
    if(light>0){ const l=ctx.createLinearGradient(0,y0+(y1-y0)*.3,0,y1); l.addColorStop(0,'rgba(255,236,200,0)'); l.addColorStop(1,`rgba(255,236,200,${light*.5})`);
      ctx.globalCompositeOperation='screen'; ctx.fillStyle=l; ctx.fillRect(x0,y0+(y1-y0)*.3,x1-x0,(y1-y0)*.7); }
    ctx.restore(); },
  /* light shafts from (x,y) at angle (degrees from straight down), additive, with seeded dust motes */
  shafts(ctx,{x=540,y=0,angle=12,spread=10,n=4,len=1500,width=90,alpha=.22,col='#fff2c8',motes=60,t=0,seed=3}={}){
    const r=rng(seed); ctx.save(); ctx.globalCompositeOperation='lighter';
    for(let i=0;i<n;i++){ const a=(angle+(i-(n-1)/2)*spread/Math.max(1,n-1)+(r()-.5)*3)*Math.PI/180, wd=width*(.6+r()*.8), fl=.75+.25*Math.sin(t*.7+i*2.1);
      const dx=Math.sin(a), dy=Math.cos(a), ex=x+dx*len, ey=y+dy*len, nx=dy, ny=-dx;
      const g=ctx.createLinearGradient(x,y,ex,ey); g.addColorStop(0,rgba(col,alpha*fl)); g.addColorStop(.6,rgba(col,alpha*fl*.45)); g.addColorStop(1,rgba(col,0));
      ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(x-nx*wd*.3,y-ny*wd*.3); ctx.lineTo(x+nx*wd*.3,y+ny*wd*.3); ctx.lineTo(ex+nx*wd,ey+ny*wd); ctx.lineTo(ex-nx*wd,ey-ny*wd); ctx.closePath(); ctx.fill(); }
    for(let i=0;i<motes;i++){ const bi=Math.floor(r()*n), a=(angle+(bi-(n-1)/2)*spread/Math.max(1,n-1))*Math.PI/180, d=r()*len*.8, side=(r()-.5)*width*.8,
        ph=r()*6.28, sp=6+r()*10, mx=x+Math.sin(a)*d+Math.cos(a)*side+Math.sin(t*.6+ph)*14, my=y+Math.cos(a)*d+((t*sp+ph*40)%120)-60, s=1.2+r()*2.4;
      ctx.globalAlpha=(.35+.4*Math.sin(t*1.7+ph))*(1-d/len); ctx.fillStyle=col; ctx.beginPath(); ctx.arc(mx,my,s,0,6.283); ctx.fill(); }
    ctx.restore(); },
  glow(ctx,x,y,r,col='#ffd98a',a=.5,mode='screen'){ ctx.save(); ctx.globalCompositeOperation=mode;
    const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,rgba(col,a)); g.addColorStop(.4,rgba(col,a*.4)); g.addColorStop(1,rgba(col,0));
    ctx.fillStyle=g; ctx.fillRect(x-r,y-r,r*2,r*2); ctx.restore(); },
  /* depth haze: colour col fading in from y0 (alpha 0) to y1 (alpha a); swap y0/y1 to fade the other way */
  haze(ctx,y0,y1,col='#e8e2d0',a=.4){ const g=ctx.createLinearGradient(0,y0,0,y1); g.addColorStop(0,rgba(col,0)); g.addColorStop(1,rgba(col,a));
    ctx.fillStyle=g; ctx.fillRect(-20,Math.min(y0,y1),1120,Math.abs(y1-y0)); },
  /* heat shimmer band: re-draws a strip of the canvas shifted sideways in thin rows (cheap, deterministic) */
  shimmer(ctx,y0,y1,t,amp=3){ const cv=ctx.canvas, d=ctx.getTransform().a;
    for(let y=y0;y<y1;y+=6){ const dx=Math.sin(y*.09+t*7)*amp*(1-(y-y0)/(y1-y0)); ctx.drawImage(cv,0,y*d,cv.width,6*d,dx,y,1080,6); } },
  /* (the SVG finish() already draws a vignette over both layers; use this only for a painted-only darkening) */
  vignette(ctx,a=.5,col='#000'){ const g=ctx.createRadialGradient(540,900,420,540,900,1250); g.addColorStop(0,rgba(col,0)); g.addColorStop(1,rgba(col,a));
    ctx.fillStyle=g; ctx.fillRect(-20,-20,1120,1960); },
  /* film grain over the painted layer (the SVG paper grain covers the figures) */
  grain(ctx,a=.06,t=0){ const p=pat(ctx,'grain'); p.setTransform(new DOMMatrix([2,0,0,2,(Math.floor(t*10)*137)%256,(Math.floor(t*10)*71)%256]));
    ctx.save(); ctx.globalCompositeOperation='overlay'; ctx.globalAlpha=a; ctx.fillStyle=p; ctx.fillRect(-20,-20,1120,1960); ctx.restore(); }
};
/* ---------- 3D globe (Stage B experiment 2026-11-30) ----------
   A real sphere rendered with three.js (engine/vendor/three.min.js, MIT, r159) and drawn into the painted layer, with Natural Earth
   1:110m coastlines (engine/vendor/ne110_land.js, public domain) painted into an equirectangular texture in the toon palette:
   ink coastlines, flat land colour, graticule, a gold dashed equator. Opt-in: an episode lists "vendor":["three","ne110"] in
   episode.json (engine/make.sh prepends them); without them globe3d() returns null and draws nothing.
     const G=globe3d(ctx,{cx,cy,r,lon,lat,light});   // inside paint(); lon/lat = the point facing the viewer
     G.at(lon,lat) -> [x,y,front]   screen position (frame units) of a place, front=true if it faces the viewer
   Use G.at() in the SVG layer for labels, route dots and markers (call globe3dAt(...) outside paint(), same args).
   Rendering is deterministic for the same inputs (software WebGL in headless Chromium: llvmpipe); verify.js checks it. */
const GLOBE3D={ready:false};
function globe3dXYZ(lon,lat){ const p=(lon+180)/180*Math.PI, l=lat*Math.PI/180; return [-Math.cos(p)*Math.cos(l),Math.sin(l),Math.sin(p)*Math.cos(l)]; }
function globe3dRot(lon,lat){ const [x,y,z]=globe3dXYZ(lon,lat), b=Math.atan2(-x,z), zz=-x*Math.sin(b)+z*Math.cos(b); return [Math.atan2(y,zz),b]; }
function globe3dInit(){
  if(GLOBE3D.ready) return GLOBE3D.ready!=='none';
  if(typeof THREE==='undefined'||typeof NE110_LAND==='undefined'){ GLOBE3D.ready='none'; return false; }
  const TW=2048, TH=1024, tc=document.createElement('canvas'); tc.width=TW; tc.height=TH; const x=tc.getContext('2d');
  const gy=x.createLinearGradient(0,0,0,TH); gy.addColorStop(0,'#1f5a8c'); gy.addColorStop(.5,'#3f93c4'); gy.addColorStop(1,'#1f5a8c'); x.fillStyle=gy; x.fillRect(0,0,TW,TH);
  const X=lon=>(lon+180)/360*TW, Y=lat=>(90-lat)/180*TH;
  x.strokeStyle='rgba(255,255,255,.16)'; x.lineWidth=2;
  for(let lo=-180;lo<=180;lo+=30){ x.beginPath(); x.moveTo(X(lo),0); x.lineTo(X(lo),TH); x.stroke(); }
  for(let la=-60;la<=60;la+=30){ if(!la) continue; x.beginPath(); x.moveTo(0,Y(la)); x.lineTo(TW,Y(la)); x.stroke(); }
  const rings=NE110_LAND.map(r=>{ const pts=[]; let off=0, prev=null;
    for(let i=0;i<r.length;i+=2){ let lo=r[i]+off; if(prev!=null){ if(lo-prev>180){ off-=360; lo-=360; } else if(prev-lo>180){ off+=360; lo+=360; } } pts.push([lo,r[i+1]]); prev=lo; }
    const span=Math.abs(pts[pts.length-1][0]-pts[0][0]); if(span>300){ pts.push([pts[pts.length-1][0],-90],[pts[0][0],-90]); }   // Antarctica: close along the pole
    return pts; });
  const ringPath=(pts,dx)=>{ x.beginPath(); pts.forEach(([lo,la],i)=>i?x.lineTo(X(lo+dx),Y(la)):x.moveTo(X(lo+dx),Y(la))); x.closePath(); };
  for(const dx of [-360,0,360]) for(const pts of rings){ ringPath(pts,dx); x.fillStyle='#8db35f'; x.fill(); }
  x.lineJoin='round'; x.strokeStyle='#22160c'; x.lineWidth=4.5;
  for(const dx of [-360,0,360]) for(const pts of rings){ ringPath(pts,dx); x.stroke(); }
  x.save(); x.setLineDash([26,16]); x.lineWidth=7; x.strokeStyle='#22160c'; x.beginPath(); x.moveTo(0,Y(0)); x.lineTo(TW,Y(0)); x.stroke();
  x.lineWidth=4.5; x.strokeStyle='#f2b630'; x.stroke(); x.restore();
  const cv=document.createElement('canvas'), rd=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});
  rd.setPixelRatio(1); rd.outputColorSpace=THREE.SRGBColorSpace;
  const tex=new THREE.CanvasTexture(tc); tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=4;
  const scene=new THREE.Scene(), mesh=new THREE.Mesh(new THREE.SphereGeometry(1,128,96),new THREE.MeshLambertMaterial({map:tex}));
  scene.add(mesh); scene.add(new THREE.HemisphereLight(0xdff2ff,0x1a2a44,1.35));
  const sun=new THREE.DirectionalLight(0xfff2dc,1.9); sun.position.set(-2.2,2.4,3.2); scene.add(sun);
  const FOV=22, D=1/Math.sin(FOV/2*Math.PI/180), cam=new THREE.PerspectiveCamera(FOV,1,.1,50); cam.position.set(0,0,D); cam.lookAt(0,0,0);
  Object.assign(GLOBE3D,{ready:true,rd,cv,scene,mesh,cam,sun}); return true; }
/* screen position of (lon,lat) for a globe drawn at cx,cy,r facing (lon0,lat0): pure maths, same projection as the renderer */
function globe3dAt(o,lon,lat){ const [a,b]=globe3dRot(o.lon,o.lat); let [x,y,z]=globe3dXYZ(lon,lat);
  let x1=x*Math.cos(b)+z*Math.sin(b), z1=-x*Math.sin(b)+z*Math.cos(b); let y2=y*Math.cos(a)-z1*Math.sin(a), z2=y*Math.sin(a)+z1*Math.cos(a);
  const FOV=22, D=1/Math.sin(FOV/2*Math.PI/180), f=1/Math.tan(FOV/2*Math.PI/180), w=D-z2;   // perspective divide, NDC -> frame units
  return [o.cx+x1*f/w*o.r, o.cy-y2*f/w*o.r, z2>0.02]; }
function globe3d(ctx,o){ if(!globe3dInit()) return null;
  const G=GLOBE3D, m=ctx.getTransform(), sc=Math.hypot(m.a,m.b)||1, S=Math.max(64,Math.min(2048,Math.round(2*o.r*sc)));
  if(G.cv.width!==S||G.cv.height!==S) G.rd.setSize(S,S,false);
  const [a,b]=globe3dRot(o.lon,o.lat); G.mesh.rotation.set(a,b,0,'XYZ');
  G.rd.setClearColor(0x000000,0); G.rd.render(G.scene,G.cam);
  ctx.save(); ctx.drawImage(G.cv,o.cx-o.r,o.cy-o.r,2*o.r,2*o.r);
  ctx.lineWidth=Math.max(4,o.r*.022); ctx.strokeStyle='#14100a'; ctx.beginPath(); ctx.arc(o.cx,o.cy,o.r-ctx.lineWidth*.3,0,7); ctx.stroke(); ctx.restore();
  return {at:(lon,lat)=>globe3dAt(o,lon,lat)}; }
/* ============================== TOON RIG (episode-local; the engine's fig() is untouched)
   Rubber-hose limbs through a two-bone IK elbow, mitten hands, big cel-shaded heads.
   Local units: ground y=0, figure faces +x, ~340 units tall. */
const INK='#22160f';
let UID=0;
const TC={
  lal:    {skin:'#c98e5e',hair:'#1c1410',grey:0,top:'#f6f1e4',topDk:'#d8d0bc',pants:'#efe9da',shoe:'#5a3a22',mus:'thick',gamchha:['#c8372d','#f6efe0'],headS:1.18,build:0},
  clerk:  {skin:'#d6a274',hair:'#2a2420',top:'#f2ead6',topDk:'#cfc6ad',vest:'#7a2e3a',pants:'#5a5550',shoe:'#3a2a1e',glasses:true,bald:true,pen:true,headS:1.12,build:.2},
  clerk2: {skin:'#b7804f',hair:'#151010',top:'#e9e2cf',topDk:'#c9c0a8',vest:'#3c5a6e',pants:'#4a4640',shoe:'#2a1e16',glasses:false,mus:'thin',headS:1.1,build:.35},
  uncle:  {skin:'#b9804e',hair:'#2a221c',grey:.35,top:'#f3ecdc',topDk:'#d0c7b0',shawl:'#8a5a2a',pants:'#f3ecdc',shoe:'#4a2e1a',mus:'curl',headS:1.2,build:1,dhoti:true,cap:'pagri',capC:'#8a2a3a'},
  lekh:   {skin:'#c79262',hair:'#2a2420',top:'#efe7d2',topDk:'#cfc5ab',pants:'#efe7d2',shoe:'#3a2a1e',cap:'topi',glasses:true,headS:1.12,build:.1},
  cousin: {skin:'#cf9866',hair:'#18110c',top:'#e8a33a',topDk:'#c08228',pants:'#efe9da',shoe:'#5a3a22',headS:1.16,build:0,young:true},
  cop:    {skin:'#b47a4a',hair:'#14100c',top:'#c2a46a',topDk:'#9c8250',pants:'#b39760',shoe:'#2a1a10',mus:'thick',cap:'police',belt:'#5a3a1e',headS:1.14,build:.55,khaki:true},
  wife:   {skin:'#c58a5a',hair:'#120c08',sari:'#1f8f7a',sariDk:'#166b5b',border:'#f3b544',blouse:'#c8372d',shoe:'#5a3a22',bindi:true,bun:true,headS:1.14,build:.1},
  v1:     {skin:'#c08654',hair:'#1a120c',top:'#7fa7c9',topDk:'#5f87a9',pants:'#efe9da',shoe:'#4a2e1a',mus:'thin',headS:1.14,build:.15},
  v2:     {skin:'#a8723f',hair:'#d8d4cc',top:'#f0e6cc',topDk:'#cfc3a5',pants:'#efe9da',shoe:'#4a2e1a',mus:'thick',cap:'pagri',capC:'#e6a23a',headS:1.14,build:.3},
  v3:     {skin:'#cf9a6a',hair:'#14100c',sari:'#d8572e',sariDk:'#a8401f',border:'#2c5e8a',blouse:'#2c5e8a',shoe:'#5a3a22',bindi:true,bun:true,headS:1.12,build:0},
  v4:     {skin:'#b98050',hair:'#1a120c',top:'#9fbf6a',topDk:'#7f9f4a',pants:'#efe9da',shoe:'#4a2e1a',headS:1.14,build:.2},
};
Object.assign(TC,{
  lizzie: {skin:'#f0c9a4',hair:'#6a4428',dress:true,top:'#fbf6ea',topDk:'#ddd4c0',skirt:'#2c3e6a',belt:'#1d2a4a',shoe:'#2a1e16',updo:true,fem:true,headS:1.18,build:0},
  lizzieOld:{skin:'#ecc4a0',hair:'#6a4428',grey:.85,dress:true,top:'#e8e0cc',topDk:'#ccc3ae',skirt:'#4a3a5a',belt:'#2a2030',shoe:'#2a1e16',updo:true,fem:true,glasses:true,headS:1.18,build:.1},
  darrow: {skin:'#ecbc94',hair:'#3a2a1e',suit:true,top:'#5c6170',topDk:'#474b58',shirt:'#f4efe2',tie:'#8a2a2a',pants:'#4a4e5a',shoe:'#1e1610',cap:'fedora',capC:'#4a3e34',mus:'thin',headS:1.14,build:.1},
  exec:   {skin:'#f0c4a0',hair:'#cfc9bf',suit:true,top:'#1f2a44',topDk:'#162036',shirt:'#f4efe2',tie:'#2c5e8a',pants:'#1f2a44',shoe:'#120c08',bald:true,glasses:true,headS:1.14,build:.7},
  pal:    {skin:'#e2ad84',hair:'#2a1e16',suit:true,top:'#7a5a3a',topDk:'#634830',shirt:'#e8e0cc',tie:'#3a5a3a',pants:'#5a4a3a',shoe:'#2a1e16',cap:'flat',capC:'#6a5a48',headS:1.14,build:.2},
  prof:   {skin:'#eab890',hair:'#6a4a2e',suit:true,top:'#a8743a',topDk:'#8a5e2e',shirt:'#e9dfc6',tie:'#c8572e',pants:'#6a4a2e',shoe:'#3a2a1e',beard:true,glasses:true,headS:1.16,build:.2},
  lawyer: {skin:'#e8bc98',hair:'#2a221c',suit:true,top:'#2e2e34',topDk:'#222228',shirt:'#f4efe2',tie:'#6a1f2a',pants:'#2e2e34',shoe:'#120c08',mus:'thin',headS:1.12,build:.4},
  p1:     {skin:'#efc6a0',hair:'#8a5a2e',suit:true,top:'#6a7a5a',topDk:'#56644a',shirt:'#f4efe2',tie:'#c8a23a',pants:'#5a5048',shoe:'#2a1e16',headS:1.16,build:0,young:true},
  p2:     {skin:'#d9a37a',hair:'#1e1610',dress:true,top:'#f3d9c8',topDk:'#d9bfae',skirt:'#7a2e3a',belt:'#4a1a22',shoe:'#2a1e16',updo:true,fem:true,headS:1.16,build:0},
  p3:     {skin:'#f2cfae',hair:'#c9a46a',suit:true,top:'#3c5a6e',topDk:'#30495a',shirt:'#f4efe2',tie:'#8a2a2a',pants:'#3a3a40',shoe:'#1e1610',cap:'flat',capC:'#5a5a62',headS:1.14,build:.3},
});
const tw=(x,y,s,face,l)=>[x+l[0]*s*face,y+l[1]*s];          // local -> world
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
function hose(a,j,e,w,col){ const c=[2*j[0]-(a[0]+e[0])/2,2*j[1]-(a[1]+e[1])/2];
  const d=`M${N(a[0])} ${N(a[1])}Q${N(c[0])} ${N(c[1])} ${N(e[0])} ${N(e[1])}`;
  if((typeof BRUSH_EP!=='undefined'&&BRUSH_EP)||(typeof POLISH_EP!=='undefined'&&POLISH_EP)) return hoseBrush(a,c,e,w,col,d);
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+10}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; }
/* BRUSH_EP (opt-in, meta.js): the limb's ink is a filled brush stroke instead of a uniform 5 px line: heavier on the side away from
   the light (BRUSH_LIGHT_EP, default upper left), lighter on the lit side, swelling a little mid-limb like a loaded brush. */
function hoseBrush(a,c,e,w,col,d){ const L=(typeof BRUSH_LIGHT_EP!=='undefined'?BRUSH_LIGHT_EP:[-1,-1.2]), ll=Math.hypot(L[0],L[1]), lx=L[0]/ll, ly=L[1]/ll;
  const n=14, Lp=[], Rp=[], q=s=>[(1-s)*(1-s)*a[0]+2*(1-s)*s*c[0]+s*s*e[0],(1-s)*(1-s)*a[1]+2*(1-s)*s*c[1]+s*s*e[1]];
  let mL0=0,mR0=0,mL1=0,mR1=0;
  for(let i=0;i<=n;i++){ const s=i/n, P=q(s), D=[2*(1-s)*(c[0]-a[0])+2*s*(e[0]-c[0]),2*(1-s)*(c[1]-a[1])+2*s*(e[1]-c[1])], dl=Math.hypot(D[0],D[1])||1;
    const nx=-D[1]/dl, ny=D[0]/dl, prof=.82+.3*Math.sin(Math.PI*s);
    const away=(nx*-lx+ny*-ly);                         // +1: this side faces away from the light
    const mL=5*prof*(1+.75*away), mR=5*prof*(1-.75*away);
    const hl=w/2+Math.max(1.6,mL), hr=w/2+Math.max(1.6,mR);
    Lp.push([P[0]+nx*hl,P[1]+ny*hl]); Rp.push([P[0]-nx*hr,P[1]-ny*hr]);
    if(i===0){ mL0=hl; mR0=hr; } if(i===n){ mL1=hl; mR1=hr; } }
  const f=v=>N(v[0])+' '+N(v[1]), r1=N((mL1+mR1)/2), r0=N((mL0+mR0)/2);
  const ink=`M${f(Lp[0])}`+Lp.slice(1).map(v=>'L'+f(v)).join('')+`A${r1} ${r1} 0 0 1 ${f(Rp[n])}`+Rp.slice(0,n).reverse().map(v=>'L'+f(v)).join('')+`A${r0} ${r0} 0 0 1 ${f(Lp[0])}Z`;
  return `<path d="${ink}" fill="${INK}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; }
/* mitten hands. dir = forearm angle (deg). kinds: open, fist, point, flat (palm out), hold */
function mitt(e,dir,kind,skin,back){ const col=back?shade(skin,.86):skin;
  let g=''; const st=`fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
  switch(kind){
    case 'point': g=`<path d="M0 -10Q14 -12 34 -8Q42 -4 34 0Q22 2 14 6Q6 14 -4 10Q-14 2 -8 -8Z" ${st}/><path d="M6 8Q2 0 8 -4" fill="none" stroke="${INK}" stroke-width="3"/>`; break;
    case 'fist': g=`<path d="M-8 -12Q8 -18 16 -6Q20 8 8 14Q-8 16 -12 4Q-14 -6 -8 -12Z" ${st}/><path d="M6 -10Q12 -4 8 2M2 -12Q8 -4 2 4" fill="none" stroke="${INK}" stroke-width="2.6"/>`; break;
    case 'flat': g=`<path d="M-6 -16Q10 -22 22 -14Q28 -2 22 12Q8 20 -6 14Q-12 0 -6 -16Z" ${st}/><path d="M-4 -14Q-16 -22 -20 -12Q-16 -4 -6 -4" ${st}/>`; break;
    case 'hold': g=`<path d="M-6 -12Q10 -16 16 -4Q18 10 4 14Q-10 14 -12 2Q-12 -8 -6 -12Z" ${st}/><path d="M-2 -10Q-12 -18 -16 -8Q-12 0 -4 -2" ${st}/>`; break;
    default: g=`<path d="M-8 -12Q8 -18 20 -10Q28 0 20 10Q6 18 -8 12Q-14 0 -8 -12Z" ${st}/><path d="M4 -14Q2 -26 -8 -24Q-14 -18 -6 -10" ${st}/><path d="M10 -6Q16 -2 12 4" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  }
  return `<g transform="translate(${N(e[0])} ${N(e[1])}) rotate(${N(dir)})">${g}</g>`; }
/* expressions: lid (0 open..1 shut) per eye, brows [inner,outer] heights, mouth, pupil radius, extras */
const EX={
  neutral:{lid:[.22,.22],br:[-30,-30],m:'flat'},
  hopeful:{lid:[0,0],br:[-38,-34],m:'smile',pr:4.6},
  happy:  {lid:[0,0],br:[-36,-34],m:'grin',cheek:1},
  joy:    {lid:[1,1],arc:1,br:[-40,-38],m:'shout',cheek:1},
  proud:  {lid:[1,1],arc:1,br:[-36,-32],m:'grin',cheek:1},
  shock:  {lid:[0,0],br:[-44,-42],m:'o',pr:2.8,big:1},
  confused:{lid:[.15,0],br:[-30,-42],m:'wavy',pr:4},
  smug:   {lid:[.5,.5],br:[-26,-36],m:'smirk'},
  sneaky: {lid:[.45,.45],br:[-24,-34],m:'smirk',look:[5,0]},
  sad:    {lid:[.35,.35],br:[-40,-26],m:'frown'},
  tired:  {lid:[.55,.55],br:[-30,-28],m:'flat'},
  stern:  {lid:[.35,.35],br:[-24,-32],m:'flat'},
  bored:  {lid:[.6,.6],br:[-30,-30],m:'flat'},
  determined:{lid:[.25,.25],br:[-22,-34],m:'tight'},
  angry:  {lid:[.2,.2],br:[-18,-36],m:'shout'},
  plead:  {lid:[0,0],br:[-42,-30],m:'wavy',pr:5},
  awe:    {lid:[0,0],br:[-42,-40],m:'o',pr:3.4},
  wince:  {lid:[.85,.85],br:[-24,-36],m:'tight'},
};
const EYEP=[[14,-6],[33,-6]];
function face(c,p,t,seed){ const ex=EX[p.expr||'neutral']||EX.neutral, look=p.look||ex.look||[0,0];
  const blinkK=((t*.29+seed*.37)%1), blink=!ex.arc && blinkK<.028 && !p.noBlink;
  let g='';
  EYEP.forEach(([x,y],i)=>{ const rx=ex.big?10:7.6, ry=ex.big?12:9.6, lid=Math.max(blink?1:0,ex.lid[i]+(p.lidAdd||0));
    if(ex.arc){ g+=`<path d="M${x-9} ${y+2}Q${x} ${y-10} ${x+9} ${y+2}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`; return; }
    const pr=(p.pr||ex.pr||4.6), px=x+look[0]*1.3, py=y+look[1]*1.3+1;
    g+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fffdf6" stroke="${INK}" stroke-width="3.6"/>`;
    if(lid<.98){ g+=`<circle cx="${N(px)}" cy="${N(py)}" r="${pr}" fill="${INK}"/><circle cx="${N(px+1.6)}" cy="${N(py-1.8)}" r="1.5" fill="#fff"/>`; }
    if(lid>0){ const ly=y-ry+2*ry*Math.min(1,lid); g+=`<path d="M${x-rx-2} ${y-ry-3}H${x+rx+2}V${N(ly)}Q${x} ${N(ly+3)} ${x-rx-2} ${N(ly)}Z" fill="${c.skin}"/><path d="M${x-rx} ${N(ly)}Q${x} ${N(ly+3)} ${x+rx} ${N(ly)}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`; }
  });
  if(c.fem&&!ex.arc) EYEP.forEach(([x,y])=>{ g+=`<path d="M${x+6} ${y-9}l6 -5M${x+8} ${y-5}l7 -2" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; });
  // brows (thick, expressive)
  const br=p.br||ex.br, bw=c.young?5:6.5;
  g+=`<path d="M${EYEP[0][0]-9} ${N(br[1]+2)}Q${EYEP[0][0]} ${N((br[0]+br[1])/2-3)} ${EYEP[0][0]+8} ${N(br[0])}" fill="none" stroke="${c.grey>.5?'#bdb6ac':c.hair}" stroke-width="${bw}" stroke-linecap="round"/>`;
  g+=`<path d="M${EYEP[1][0]-7} ${N(br[0])}Q${EYEP[1][0]+1} ${N((br[0]+br[1])/2-3)} ${EYEP[1][0]+9} ${N(br[1]+2)}" fill="none" stroke="${c.grey>.5?'#bdb6ac':c.hair}" stroke-width="${bw}" stroke-linecap="round"/>`;
  // mouth
  const mk=p.mouth!=null?p.mouth:1, M=(d,f='none')=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mx=28, my=29;
  switch(p.m||ex.m){
    case 'smile': g+=M(`M${mx-12} ${my-4}Q${mx} ${my+7} ${mx+12} ${my-5}`); break;
    case 'grin': g+=M(`M${mx-13} ${my-5}Q${mx} ${my-4} ${mx+13} ${my-6}Q${mx+8} ${my+12} ${mx-1} ${my+12}Q${mx-10} ${my+10} ${mx-13} ${my-5}Z`,'#6a1f18')+`<path d="M${mx-6} ${my+8}Q${mx} ${my+4} ${mx+6} ${my+8}" fill="#e06a5a"/>`; break;
    case 'shout': g+=M(`M${mx-12} ${my-6}Q${mx} ${my-8} ${mx+12} ${my-6}Q${mx+10} ${my+16} ${mx} ${my+17}Q${mx-11} ${my+15} ${mx-12} ${my-6}Z`,'#6a1f18')+`<path d="M${mx-6} ${my+12}Q${mx} ${my+6} ${mx+6} ${my+12}" fill="#e06a5a"/>`; break;
    case 'o': g+=`<ellipse cx="${mx}" cy="${my+3}" rx="${N(5+3*mk)}" ry="${N(5+6*mk)}" fill="#6a1f18" stroke="${INK}" stroke-width="4"/>`; break;
    case 'frown': g+=M(`M${mx-11} ${my+4}Q${mx} ${my-6} ${mx+11} ${my+4}`); break;
    case 'smirk': g+=M(`M${mx-10} ${my}Q${mx+2} ${my+4} ${mx+12} ${my-6}`); break;
    case 'wavy': g+=M(`M${mx-12} ${my}Q${mx-6} ${my-5} ${mx} ${my}Q${mx+6} ${my+5} ${mx+12} ${my-1}`); break;
    case 'tight': g+=M(`M${mx-9} ${my+1}L${mx+9} ${my-1}`); break;
    default: g+=M(`M${mx-9} ${my}Q${mx} ${my+2} ${mx+9} ${my}`);
  }
  if(ex.cheek) g+=`<ellipse cx="6" cy="14" rx="9" ry="5" fill="#e2725b" opacity=".45"/><ellipse cx="40" cy="15" rx="5" ry="4" fill="#e2725b" opacity=".45"/>`;
  return g; }
function toonHead(c,p,t,seed,uid){ const R=44;
  let g='';
  if(c.bun) g+=`<circle cx="-36" cy="-14" r="20" fill="${c.hair}" stroke="${INK}" stroke-width="5"/>`;
  if(p.veil) g+=`<path d="M-56 46Q-64 -54 0 -58Q44 -58 50 -24L30 -36Q-24 -40 -36 14L-30 70Z" fill="${p.veil}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  g+=`<path d="M-6 30 L-2 62 L22 62 L24 30Z" fill="${c.skin}" stroke="${INK}" stroke-width="5"/>`;          // neck
  g+=`<circle r="${R}" fill="${c.skin}" stroke="${INK}" stroke-width="5.5"/>`;
  g+=`<clipPath id="hc${uid}"><circle r="${R-2.5}"/></clipPath><g clip-path="url(#hc${uid})"><circle cx="13" cy="-11" r="48" fill="none" stroke="${shade(c.skin,.83)}" stroke-width="26"/></g>`;
  // hair
  const hc=c.grey>0?mixHex(c.hair,'#cfc9bf',Math.min(1,c.grey)):c.hair;
  if(c.updo) g+=`<circle cx="-30" cy="-40" r="24" fill="${hc}" stroke="${INK}" stroke-width="4.5"/><path d="M-46 10Q-58 -44 -12 -58Q34 -64 48 -20Q30 -40 6 -40Q-20 -40 -34 -14Q-38 0 -36 12Z" fill="${hc}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-26 -40Q0 -54 28 -40" fill="none" stroke="${shade(hc,1.3)}" stroke-width="4"/>`;
  else if(c.bald) g+=`<path d="M-44 4Q-48 -14 -38 -24Q-34 -6 -30 8Z" fill="${hc}" stroke="${INK}" stroke-width="3.5"/><path d="M-12 -40Q-2 -46 6 -40" fill="none" stroke="${shade(c.skin,.8)}" stroke-width="3"/>`;
  else if(c.young) g+=`<path d="M-44 6Q-52 -40 -10 -48Q30 -52 44 -22Q30 -30 18 -26Q24 -36 10 -36Q2 -26 -16 -30Q-28 -22 -34 6Z" fill="${hc}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  else g+=`<path d="M-44 6Q-50 -38 -8 -47Q30 -52 44 -20Q24 -32 2 -30Q-22 -28 -30 -10Q-34 0 -34 8Z" fill="${hc}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  if(c.grey>0&&!c.bald) g+=`<path d="M-38 -12Q-32 -30 -14 -36" fill="none" stroke="#e8e3da" stroke-width="4" opacity="${N(Math.min(1,c.grey*1.4)*100)/100}" stroke-linecap="round"/>`;
  g+=`<g transform="translate(-14 6)"><ellipse rx="10" ry="13" fill="${c.skin}" stroke="${INK}" stroke-width="4.5"/><path d="M-2 -6Q4 0 -2 6" fill="none" stroke="${INK}" stroke-width="3"/></g>`;   // ear
  g+=face(c,p,t,seed);
  g+=`<path d="M41 2Q56 10 44 20" fill="${c.skin}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;   // nose
  if(c.beard) g+=`<path d="M-8 20Q-6 56 22 62Q50 62 54 30Q46 40 30 38Q14 36 6 18Z" fill="${hc}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M18 22Q32 14 50 22" fill="none" stroke="${hc}" stroke-width="7" stroke-linecap="round"/>`;
  if(c.mus==='thick') g+=`<path d="M18 22Q30 12 50 20Q54 30 44 28Q34 24 22 30Q14 30 18 22Z" fill="${c.grey>.6?'#cfc9bf':c.hair}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
  if(c.mus==='thin') g+=`<path d="M20 22Q32 16 48 22" fill="none" stroke="${c.hair}" stroke-width="6" stroke-linecap="round"/>`;
  if(c.mus==='curl') g+=`<path d="M10 24Q-4 18 0 6Q6 16 18 20Q32 12 50 20Q64 12 66 0Q72 18 54 28Q38 26 28 28Q18 30 10 24Z" fill="${c.grey>.6?'#cfc9bf':c.hair}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
  if(c.glasses||p.glasses) g+=`<g fill="#ffffff" fill-opacity=".14" stroke="${INK}" stroke-width="4"><rect x="2" y="-18" width="24" height="22" rx="7"/><rect x="28" y="-18" width="16" height="22" rx="6"/><path d="M26 -9H28M2 -10L-12 -6" fill="none"/></g>`;
  if(c.bindi) g+=`<circle cx="24" cy="-24" r="3.6" fill="#c8372d"/>`;
  if(c.pen) g+=`<path d="M-24 -18L-2 -30" stroke="#2c5e8a" stroke-width="6" stroke-linecap="round"/>`;
  if(c.cap==='topi') g+=`<path d="M-40 -22Q-38 -48 0 -50Q30 -50 40 -26Q2 -16 -40 -22Z" fill="#fbf8ef" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-30 -38Q0 -44 30 -34" fill="none" stroke="#d8d0bc" stroke-width="3"/>`;
  if(c.cap==='police') g+=`<path d="M-40 -24Q-40 -58 4 -60Q40 -58 44 -28Z" fill="#c2a46a" stroke="${INK}" stroke-width="4.5"/><path d="M-42 -26H46" stroke="#7a2a2a" stroke-width="8"/><path d="M14 -26Q44 -26 60 -16Q34 -14 14 -20Z" fill="#2a1a10" stroke="${INK}" stroke-width="3.5"/><circle cx="18" cy="-40" r="6" fill="#e8c34a" stroke="${INK}" stroke-width="2.5"/>`;
  if(c.cap==='fedora') g+=`<ellipse cx="4" cy="-30" rx="66" ry="14" fill="${c.capC}" stroke="${INK}" stroke-width="4.5"/><path d="M-38 -32Q-40 -78 4 -80Q46 -78 44 -32Z" fill="${c.capC}" stroke="${INK}" stroke-width="4.5"/><path d="M-38 -42Q4 -50 44 -42" stroke="#1e1610" stroke-width="9" fill="none"/><path d="M-4 -78Q4 -66 12 -78" fill="none" stroke="${shade(c.capC,.7)}" stroke-width="3"/>`;
  if(c.cap==='pillbox') g+=`<path d="M-32 -38L-28 -70Q4 -78 36 -68L40 -36Q4 -26 -32 -38Z" fill="${c.capC}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><ellipse cx="4" cy="-71" rx="32" ry="8" fill="${shade(c.capC,1.25)}" stroke="${INK}" stroke-width="4"/><path d="M-31 -42Q4 -32 39 -40" fill="none" stroke="${c.band||'#e8c34a'}" stroke-width="8" stroke-linecap="round"/><circle cx="4" cy="-74" r="4.5" fill="${c.band||'#e8c34a'}" stroke="${INK}" stroke-width="2.5"/>`;
  if(c.cap==='flat') g+=`<path d="M-42 -22Q-44 -58 4 -60Q40 -58 46 -30Q66 -26 70 -18Q40 -14 -42 -22Z" fill="${c.capC}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-30 -44Q6 -52 36 -38" fill="none" stroke="${shade(c.capC,.75)}" stroke-width="3"/>`;
  if(c.cap==='pagri') g+=`<path d="M-44 -14Q-50 -58 0 -62Q44 -60 46 -22Q20 -30 -10 -24Q-30 -20 -44 -14Z" fill="${c.capC}" stroke="${INK}" stroke-width="4.5"/><path d="M-36 -30Q0 -48 40 -32M-38 -44Q0 -58 34 -46" fill="none" stroke="${shade(c.capC,.75)}" stroke-width="4"/>`;
  if(p.headExtra) g+=p.headExtra;
  return g; }
/* the figure. p: lean,tilt,hx,hy,look,expr,hF,hB,handF,handB,fF,fB,sq,sit,holdF,holdB,shoulder */
/* LIFE: idle sway (head and spine drift a little while a pose is held). Episodes switch it on with LIFE_EP=1 in src/meta.js. */
const LIFE=typeof LIFE_EP!=='undefined'?LIFE_EP:0;
/* pose-to-pose: full() gives every animated field a value so two poses can be blended; tween() moves from pose A to pose B
   starting at t0 over d seconds, with a small move the opposite way first (anticipation) and an overshoot at the end. */
const full=p=>({lean:0,tilt:0,hy:0,hx:0,shrug:0,hF:[16,-110],hB:[-10,-112],fF:[20,0],fB:[-16,0],...p});
function tween(u,t0,A,B,d=.32,e=E.back){ const an=.12; if(u<=t0-an) return A; if(u>=t0+d) return B;
  if(u<t0) return mix(A,B,-.07*Math.sin(Math.PI*(u-(t0-an))/an));
  return mix(A,B,e(sat((u-t0)/d))); }
function toon(who,x,y,s,dir,p,t,seed=0){ const c={...TC[who],...(p.cos||{})}, uid=++UID;
  const lean=(p.lean||0)+Math.sin(t*.9+seed*2.1)*.8*LIFE, U=[Math.sin(rad(lean)),-Math.cos(rad(lean))], Nn=[-U[1],U[0]];
  const hipY=-122+(p.hy||0)+(p.breath===false?0:Math.sin(t*2.2+seed)*1.2), hip=[p.hx||0,hipY];
  const at=(f,n)=>[hip[0]+U[0]*f+Nn[0]*n, hip[1]+U[1]*f+Nn[1]*n];
  const neck=at(112,0), sh=at(100-(p.shrug||0),2);
  const ht=lean+(p.tilt||0)+Math.sin(t*1.3+seed)*1.6*LIFE, HU=[Math.sin(rad(ht)),-Math.cos(rad(ht))], hs=(c.headS||1.15)*(p.headK||1);
  const hc=[neck[0]+HU[0]*(48*hs), neck[1]+HU[1]*(48*hs)-(p.shrug||0)*.3];
  const hF=p.hF||[16,-110], hB=p.hB||[-10,-112];
  const aF=ik(sh,hF,58,56,1), aB=ik(sh,hB,58,56,1);
  const lF=ik(hip,p.fF||[20,0],66,62,-1), lB=ik(hip,p.fB||[-16,0],66,62,-1);
  /* reach check for verify.js: a hand or foot target beyond the limb's length stops short of it */
  { DBG.figs=(DBG.figs||0)+1; const er=Math.max(aF.err,aB.err,lF.err,lB.err); if(er>2){ if(er>DBG.maxGrip){ DBG.maxGrip=er; DBG.gripAt=DBG.now; DBG.who=who; } if(DBG.log&&DBG.log.length<5000) DBG.log.push([+(DBG.now||0).toFixed(2),who+(er===aF.err?':front arm':er===aB.err?':back arm':er===lF.err?':front leg':':back leg'),+er.toFixed(1)]); } }
  const sleeve=c.sari?c.blouse:(c.top);
  const belly=c.build||0;
  let g=p.noShadow?'':`<ellipse cx="${N(hip[0]*.5)}" cy="4" rx="${N(80+belly*20)}" ry="13" fill="#000" opacity=".22"/>`;
  const arm=(A,back,kind)=>{ const col=back?shade(sleeve,.82):sleeve, sk=c.skin; const d=ang(A.j,A.e);
    let sl=hose(A.a,A.j,A.e,c.sari?15:19,col);
    if(c.suit||c.dress){ sl=hose(A.a,A.j,A.e,c.dress?17:21,col); if(c.suit){ const q=[lerp(A.j[0],A.e[0],.9),lerp(A.j[1],A.e[1],.9)]; sl+=`<circle cx="${N(q[0])}" cy="${N(q[1])}" r="9" fill="${c.shirt}" stroke="${INK}" stroke-width="3"/>`; } }
    else if(!c.sari&&!c.khaki){ const m=[lerp(A.j[0],A.e[0],.55),lerp(A.j[1],A.e[1],.55)]; sl=hose(A.a,A.j,A.e,15,shade(sk,back?.86:1))+hose(A.a,A.j,m,21,col); }
    if(c.khaki){ const m=[lerp(A.a[0],A.j[0],.8),lerp(A.a[1],A.j[1],.8)]; sl=hose(A.a,A.j,A.e,15,shade(sk,back?.86:1))+`<path d="M${N(A.a[0])} ${N(A.a[1])}L${N(m[0])} ${N(m[1])}" stroke="${INK}" stroke-width="31" stroke-linecap="round"/><path d="M${N(A.a[0])} ${N(A.a[1])}L${N(m[0])} ${N(m[1])}" stroke="${col}" stroke-width="21" stroke-linecap="round"/>`; }
    return sl+mitt(A.e,d,kind||'open',sk,back); };
  const shod=c.suit||c.dress||c.shoes;   // closed shoes (suits, dresses); otherwise sandals over bare feet
  const leg=(L,back)=>{ const col=back?shade(c.pants||'#eee',.84):(c.pants||'#eee'), f=L.e;
    let s2=(c.sari||c.dress)?'':hose(L.a,L.j,L.e,c.dhoti?28:20,col);
    s2+=`<path d="M${N(f[0]-14)} ${N(f[1]-12)}Q${N(f[0]+8)} ${N(f[1]-20)} ${N(f[0]+30)} ${N(f[1]-6)}Q${N(f[0]+34)} ${N(f[1]+2)} ${N(f[0]+24)} ${N(f[1]+3)}L${N(f[0]-14)} ${N(f[1]+3)}Q${N(f[0]-20)} ${N(f[1]-4)} ${N(f[0]-14)} ${N(f[1]-12)}Z" fill="${shod?(back?shade(c.shoe,.8):c.shoe):(back?shade(c.skin,.86):c.skin)}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>${shod?`<path d="M${N(f[0]+4)} ${N(f[1]-13)}Q${N(f[0]+16)} ${N(f[1]-13)} ${N(f[0]+24)} ${N(f[1]-7)}" fill="none" stroke="${shade(c.shoe,2.4)}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`:`<path d="M${N(f[0]-16)} ${N(f[1]+3)}H${N(f[0]+30)}" stroke="${c.shoe}" stroke-width="7" stroke-linecap="round"/>`}`;
    return s2; };
  if(!p.behind) g+=arm(aB,true,p.handB);
  g+=leg(lB,true)+leg(lF,false);
  // torso
  const P=(f,n)=>{ const q=at(f,n); return N(q[0])+' '+N(q[1]); };
  if(c.dress){ const hem=-hipY-6, sw=Math.sin(t*2+seed)*3;
    g+=`<path d="M${P(32,-26)}L${P(-hem*.4,-40)}Q${P(-hem*.8,-56+sw)} ${P(-hem,-66+sw)}Q${P(-hem-4,0)} ${P(-hem,66+sw)}Q${P(-hem*.8,56+sw)} ${P(-hem*.4,42)}L${P(32,28)}Z" fill="${c.skirt}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>`;
    g+=`<path d="M${P(20,-30)}L${P(-hem+10,-60+sw)}L${P(-hem+10,-40+sw)}L${P(20,-14)}Z" fill="${shade(c.skirt,.82)}"/>`;
    g+=`<path d="M${P(110,-22)}Q${P(118,0)} ${P(110,22)}Q${P(84,34)} ${P(60,32)}L${P(30,28)}L${P(30,-28)}L${P(60,-32)}Q${P(84,-34)} ${P(110,-22)}Z" fill="${c.top}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    g+=`<path d="M${P(100,-18)}Q${P(70,-26)} ${P(36,-24)}L${P(36,-12)}Q${P(70,-12)} ${P(100,-6)}Z" fill="${c.topDk}"/><path d="M${P(32,-30)}L${P(32,30)}" stroke="${c.belt}" stroke-width="13"/><path d="M${P(112,10)}L${P(60,14)}" stroke="${shade(c.top,.8)}" stroke-width="3"/>`;
    g+=`<path d="M${P(116,-12)}L${P(124,-12)}L${P(124,16)}L${P(116,16)}Z" fill="${c.top}" stroke="${INK}" stroke-width="3.5"/>`;
  } else if(c.sari){ const hem=-hipY-6;
    g+=`<path d="M${P(108,-18)}Q${P(112,0)} ${P(108,18)}Q${P(88,34)} ${P(60,30)}L${P(-hem*.2,40)}Q${P(-hem*.6,48)} ${P(-hem,58)}L${P(-hem,-54)}Q${P(-hem*.6,-44)} ${P(-hem*.2,-34)}L${P(60,-30)}Q${P(88,-30)} ${P(108,-18)}Z" fill="${c.sari}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>`;
    g+=`<path d="M${P(-hem+12,-52)}L${P(-hem+12,56)}" stroke="${c.border}" stroke-width="12"/><path d="M${P(104,-20)}Q${P(70,0)} ${P(20,36)}L${P(-hem*.9,52)}" fill="none" stroke="${c.border}" stroke-width="10"/>`;
    g+=`<path d="M${P(100,-14)}Q${P(90,-2)} ${P(64,12)}L${P(54,-24)}Q${P(80,-30)} ${P(100,-14)}Z" fill="${c.blouse}" stroke="${INK}" stroke-width="4"/>`;
  } else {
    const w0=26+belly*6, w1=34+belly*26, wh=38+belly*16, hemF=c.khaki?-6:c.suit?-30:-58;
    g+=`<path d="M${P(110,-w0+8)}Q${P(116,0)} ${P(110,w0-6)}Q${P(102,w0+6)} ${P(92,w0+4)}Q${P(52,w1+4)} ${P(10,w1)}L${P(hemF,wh)}Q${P(hemF-4,0)} ${P(hemF,-wh+2)}L${P(20,-w1+6)}Q${P(70,-w0-8)} ${P(110,-w0+8)}Z" fill="${c.top}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>`;
    g+=`<path d="M${P(96,-w0)}Q${P(60,-w0-6)} ${P(20,-w1+8)}L${P(hemF+4,-wh+4)}L${P(hemF+4,-wh+20)}L${P(24,-w1+22)}Q${P(66,-w0+10)} ${P(98,-w0+12)}Z" fill="${c.topDk}"/>`;
    if(c.vest) g+=`<path d="M${P(104,-w0+6)}L${P(104,w0-8)}Q${P(70,w1)} ${P(18,w1-2)}L${P(18,-w1+8)}Q${P(70,-w0)} ${P(104,-w0+6)}Z" fill="${c.vest}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M${P(106,8)}L${P(70,18)}L${P(104,22)}" fill="${c.top}" stroke="${INK}" stroke-width="3"/>`;
    if(c.khaki){ g+=`<path d="M${P(-2,-wh)}L${P(-2,wh)}" stroke="${c.belt}" stroke-width="12"/><rect x="${N(at(-2,wh-14)[0]-7)}" y="${N(at(-2,wh-14)[1]-8)}" width="14" height="16" fill="#e8c34a" stroke="${INK}" stroke-width="2.5"/><path d="M${P(100,12)}L${P(40,14)}" stroke="${shade(c.top,.8)}" stroke-width="3"/>`; }
    else if(c.suit){ g+=`<path d="M${P(112,2)}L${P(72,15)}L${P(112,28)}Z" fill="${c.shirt}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${P(108,15)}L${P(70,15)}" stroke="${c.tie}" stroke-width="9" stroke-linecap="round"/><path d="M${P(112,0)}L${P(64,12)}M${P(112,30)}L${P(64,18)}" stroke="${shade(c.top,.7)}" stroke-width="5"/><circle cx="${N(at(40,15)[0])}" cy="${N(at(40,15)[1])}" r="4" fill="${shade(c.top,.6)}"/>`; }
    else if(!c.vest&&!c.dhoti){ g+=`<path d="M${P(108,14)}L${P(62,16)}" stroke="${shade(c.top,.72)}" stroke-width="3.5"/>`; for(let i=0;i<3;i++) g+=`<circle cx="${N(at(102-i*14,15)[0])}" cy="${N(at(102-i*14,15)[1])}" r="3.2" fill="${shade(c.top,.6)}"/>`; }
    if(c.shawl) g+=`<path d="M${P(112,-w0+2)}Q${P(96,4)} ${P(100,w0+2)}L${P(70,w1+10)}Q${P(40,-6)} ${P(-30,-wh-6)}L${P(-24,-wh-24)}Q${P(60,-w0-16)} ${P(112,-w0+2)}Z" fill="${c.shawl}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M${P(100,-w0)}Q${P(40,-w0-8)} ${P(-14,-wh-10)}" fill="none" stroke="${shade(c.shawl,1.25)}" stroke-width="5" stroke-dasharray="10 10"/>`;
  }
  // gamchha: checked cotton towel over the shoulder, ends swing
  if(c.gamchha&&!p.noGamchha){ const sw=Math.sin(t*2.4+seed)*4-lean*.5+(p.gsw||0), [a1,b1]=c.gamchha, uidg=uid;
    const p1=at(112,-6), p2=at(100,22), e1=at(40+sw*.6,30+sw), e2=at(52,-30+sw*.6);
    g+=`<pattern id="gp${uidg}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${b1}"/><rect width="7" height="14" fill="${a1}" opacity=".85"/><rect width="14" height="7" fill="${a1}" opacity=".55"/></pattern>`;
    g+=`<path d="M${N(p1[0])} ${N(p1[1])}Q${N(p2[0]+6)} ${N(p2[1])} ${N(e1[0]+10)} ${N(e1[1])}L${N(e1[0]-10)} ${N(e1[1]+4)}Q${N(p2[0]-14)} ${N(p2[1])} ${N(p1[0]-8)} ${N(p1[1]+6)}Z" fill="url(#gp${uidg})" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
    g+=`<path d="M${N(p1[0])} ${N(p1[1])}Q${N(at(80,-30)[0])} ${N(at(80,-30)[1])} ${N(e2[0]-6)} ${N(e2[1])}L${N(e2[0]+12)} ${N(e2[1]+4)}Q${N(at(86,-18)[0])} ${N(at(86,-18)[1])} ${N(p1[0]+8)} ${N(p1[1]+4)}Z" fill="url(#gp${uidg})" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`; }
  if(c.sari&&!p.noPallu){ const sw=Math.sin(t*2+seed)*3, a=at(108,-16), b=at(30,-50-sw), cc=at(-40,-44+sw);
    g+=`<path d="M${N(a[0])} ${N(a[1])}Q${N(b[0])} ${N(b[1])} ${N(cc[0])} ${N(cc[1])}L${N(cc[0]+30)} ${N(cc[1]+4)}Q${N(b[0]+24)} ${N(b[1]+4)} ${N(a[0]+20)} ${N(a[1]+6)}Z" fill="${c.sariDk}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`; }
  if(p.garland){ const a=at(112,-30), b=at(54,4), cc=at(112,30); g+=`<path d="M${N(a[0])} ${N(a[1])}Q${N(b[0]-10)} ${N(b[1]+30)} ${N(cc[0])} ${N(cc[1])}" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${N(a[0])} ${N(a[1])}Q${N(b[0]-10)} ${N(b[1]+30)} ${N(cc[0])} ${N(cc[1])}" fill="none" stroke="${SAFF}" stroke-width="22" stroke-linecap="round"/><path d="M${N(a[0])} ${N(a[1])}Q${N(b[0]-10)} ${N(b[1]+30)} ${N(cc[0])} ${N(cc[1])}" fill="none" stroke="${MARI}" stroke-width="12" stroke-dasharray="3 14" stroke-linecap="round"/>`; }
  g+=`<g transform="translate(${N(hc[0])} ${N(hc[1])}) rotate(${N(ht)}) scale(${N(hs*100)/100})">${toonHead(c,{...p,veil:c.sari&&!p.noVeil?c.sariDk:null},t,seed,uid)}</g>`;
  if(p.behind){ g=arm(aB,true,p.handB)+g; }
  if(p.holdB) g+=`<g transform="translate(${N(aB.e[0])} ${N(aB.e[1])}) rotate(${N(p.holdB.rot||0)})">${p.holdB.svg}</g>`;
  g+=arm(aF,false,p.handF);
  if(p.holdF) g+=`<g transform="translate(${N(aF.e[0])} ${N(aF.e[1])}) rotate(${N(p.holdF.rot||0)})">${p.holdF.svg}</g>`;
  if(p.holdF&&p.holdF.over) g+=mitt(aF.e,ang(aF.j,aF.e),p.handF||'hold',c.skin,false);
  const sq=p.sq||0, sx=1+sq*.45, sy=1-sq;
  const out=`<g transform="translate(${N(x)} ${N(y)}) scale(${N(s*dir*sx*1000)/1000} ${N(s*sy*1000)/1000})"${p.op!=null?` opacity="${N(p.op*100)/100}"`:''}>${g}</g>`;
  return (typeof POLISH_EP!=='undefined'&&POLISH_EP&&!p.flat)?polish(out,'fig',s):out;   // POLISH_EP: light, weighted ink, wall shadow (22_acting.js)
}
/* poses (local coords). Hands: [x,y] targets; feet on ground. */
const TP={
  stand:{hF:[22,-112],hB:[-12,-114]},
  hopeful:{hF:[44,-168],hB:[30,-160],handF:'open',handB:'open',expr:'hopeful',tilt:-4},
  namaste:{hF:[58,-196],hB:[52,-192],handF:'flat',handB:'flat',expr:'hopeful',tilt:-6},
  shock:{lean:-10,tilt:-10,hF:[70,-250],hB:[40,-240],handF:'open',handB:'open',expr:'shock'},
  pointSelf:{hF:[40,-196],hB:[-10,-110],handF:'point',expr:'confused',tilt:6},
  shrug:{hF:[90,-200],hB:[-70,-196],handF:'open',handB:'open',expr:'confused',shrug:10},
  proud:{lean:-4,hF:[44,-150],hB:[-30,-150],handF:'fist',handB:'fist',expr:'proud',tilt:-8},
  cheer:{lean:-6,tilt:-10,hF:[60,-330],hB:[-40,-320],handF:'fist',handB:'fist',expr:'joy'},
  sit:{hy:52,fF:[86,0],fB:[66,0],hF:[70,-112],hB:[56,-110],expr:'tired'},
  armsCross:{hF:[54,-178],hB:[44,-172],handF:'fist',handB:'fist',expr:'stern',behind:false},
};
/* ---------- Acting helpers (Stage B benchmark 2026-11-30) ----------
   Pure functions of time (renderAt stays random-access and deterministic). Nothing here runs unless a shot calls it.
   act(u,t0,A,B,o)   pose change with OVERLAPPING ACTION: the body leads, the head follows, the arms follow later and overshoot,
                     everything settles on a damped spring. A short anticipation (a small move the other way) comes before t0.
                     Use instead of tween() when a character really does something. A and B are full() poses.
   spring(tau,z,f)   damped step 0 -> 1 (z damping, f Hz): overshoots when z < 1. tau < 0 gives 0.
   wobble(tau,a,f,d) decaying oscillation after an event (a amplitude, f Hz, d decay per s): impacts, landings, settles.
   squash(svg,x,y,a) squash (a>0) or stretch (a<0) around a foot point x,y, keeping volume roughly constant.
   reachW(x,y,s,dir,[wx,wy]) world point -> local hand/foot target for toon(who,x,y,s,dir,...): grab props where they are.
   polish(svg,kind)  POLISH_EP look on a figure or prop (see below); setLight(o) sets the shot's light.
   lit(svg,o)        rim light on the side facing the light + soft core shadow on the far side (SVG filter on the group).
                     o = {lx,ly (direction TO the light, any length), rim:'#ffe2a8', core:'#1b130d', w (px), a (rim opacity),
                     ink (px): weighted silhouette, an ink copy offset to the shadow side under the figure (brush look)} */
function spring(tau,z=.42,f=2.6){ if(tau<=0) return 0; const w=2*Math.PI*f, wd=w*Math.sqrt(Math.max(1e-6,1-z*z));
  return 1-Math.exp(-z*w*tau)*(Math.cos(wd*tau)+z*w/wd*Math.sin(wd*tau)); }
function wobble(tau,a=1,f=5,d=7){ return tau<0?0:a*Math.exp(-d*tau)*Math.cos(2*Math.PI*f*tau); }
/* per-field timing: [delay s, damping, Hz]. Body first and firm, head a beat later, arms later and looser (they overshoot). */
const ACT_LAG={lean:[0,.62,2.2],hx:[0,.62,2.2],hy:[0,.62,2.2],shrug:[.03,.5,2.6],tilt:[.05,.45,2.4],look:[.02,.6,3],
  hF:[.07,.38,2.5],hB:[.1,.38,2.4],fF:[0,.7,2.6],fB:[.02,.7,2.6]};
function act(u,t0,A,B,{ant=.1,antAmt=.12,scale=1}={}){
  const out={}, keys=new Set([...Object.keys(A),...Object.keys(B)]);
  for(const k of keys){ const [dl,z,f]=ACT_LAG[k]||[.04,.55,2.6], tau=(u-t0)/scale-dl;
    let s;
    if(tau<0){ const a=sat((tau+ant)/ant); s=-antAmt*Math.sin(Math.PI*a); if(typeof A[k]!=='number'&&!Array.isArray(A[k])) s=0; }   // anticipation
    else s=spring(tau,z,f);
    out[k]=(typeof A[k]==='string'||typeof B[k]==='string')?(tau>.06?B[k]:A[k]):mix(A[k],B[k],s); }
  return out; }
function squash(svg,x,y,a){ if(Math.abs(a)<.002) return svg; const sy=1-a, sx=1/Math.sqrt(Math.max(.2,sy));
  return `<g transform="translate(${N(x)} ${N(y)}) scale(${N(sx*1000)/1000} ${N(sy*1000)/1000}) translate(${N(-x)} ${N(-y)})">${svg}</g>`; }
function reachW(x,y,s,dir,[wx,wy]){ return [(wx-x)/s*dir,(wy-y)/s]; }
function lit(svg,{lx=1,ly=-1,rim='#ffe2a8',core='#1b130d',w=5,a=.9,ca=.28,ink=0,weight=0,wall=null}={}){ const id='lit'+(++UID), L=Math.hypot(lx,ly)||1, dx=lx/L*w, dy=ly/L*w;
  return `<defs><filter id="${id}" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">`
    +`<feOffset in="SourceAlpha" dx="${N(-dx)}" dy="${N(-dy)}" result="a"/><feComposite in="SourceAlpha" in2="a" operator="out" result="e1"/>`
    +`<feOffset in="SourceAlpha" dx="${N(dx*2.2)}" dy="${N(dy*2.2)}" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="e2"/>`
    +`<feGaussianBlur in="e2" stdDeviation="${N(w*.9)}" result="e2b"/><feComposite in="e2b" in2="SourceAlpha" operator="in" result="e2c"/>`
    +`<feFlood flood-color="${core}" flood-opacity="${ca}"/><feComposite in2="e2c" operator="in" result="sh"/>`
    +`<feFlood flood-color="${rim}" flood-opacity="${a}"/><feComposite in2="e1" operator="in" result="rl"/>`
    +(ink>0?`<feOffset in="SourceAlpha" dx="${N(-lx/L*ink)}" dy="${N(-ly/L*ink)}" result="io"/><feFlood flood-color="${INK}"/><feComposite in2="io" operator="in" result="ik"/>`:'')
    // weight: every dark line (ink) is copied a little toward the shadow side, ON TOP: interior lines thicken on one side like a brush
    +(weight>0?`<feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.8 -3.54 -.66 0 1.5" result="dk"/><feComposite in="dk" in2="SourceAlpha" operator="in" result="dk2"/>`
      +`<feOffset in="dk2" dx="${N(-lx/L*weight)}" dy="${N(-ly/L*weight)}" result="dko"/><feFlood flood-color="${INK}"/><feComposite in2="dko" operator="in" result="wt"/>`:'')
    // wall: soft drop shadow far away from the light, as if cast on the wall/floor behind
    +(wall?`<feOffset in="SourceAlpha" dx="${N(-lx/L*wall[0])}" dy="${N(-ly/L*wall[0]*.5)}" result="wo"/><feGaussianBlur in="wo" stdDeviation="${N(wall[1])}" result="wb"/><feFlood flood-color="#000" flood-opacity="${wall[2]}"/><feComposite in2="wb" operator="in" result="ws"/>`:'')
    +`<feMerge>${wall?'<feMergeNode in="ws"/>':''}${ink>0?'<feMergeNode in="ik"/>':''}<feMergeNode in="SourceGraphic"/>${weight>0?'<feMergeNode in="wt"/>':''}<feMergeNode in="sh"/><feMergeNode in="rl"/></feMerge></filter></defs><g filter="url(#${id})">${svg}</g>`; }
/* POLISH_EP (meta.js, opt-in): one switch for the polished look. Every toon() figure goes through polish(); props can be wrapped by
   the shot with polish(svg,'prop'). The shot sets the light with setLight({lx,ly,rim,wall}) before drawing; finish() resets it.
   'fig': rim + core shadow + weighted silhouette + weighted interior lines + wall shadow; 'prop': the same without the rim colour. */
let LIGHT=null;
function setLight(o){ LIGHT=o; return ''; }
function polish(svg,kind='prop',s=1){ const L={lx:-1,ly:-1.2,rim:'#ffe2a8',wall:[34,7,.2],...(LIGHT||{})};
  const k=Math.max(.6,Math.min(1.6,s));
  return lit(svg,{lx:L.lx,ly:L.ly,rim:L.rim,w:kind==='fig'?4.5*k:3*k,a:kind==='fig'?.8:.55,ca:kind==='fig'?.26:.2,ink:2.6*k,weight:1.6*k,
    wall:L.wall?[L.wall[0]*k,L.wall[1]*k,L.wall[2]]:null}); }
/* ============================== props */
const st=(f,w=5)=>`fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;
function fan(x,y,t,spd=7,s=1){ const a=t*spd*360; let g=`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-90" width="12" height="70" ${st('#7a6a5a',4)}/>`;
  const bl=[]; for(let i=0;i<3;i++){ const th=rad(a+i*120), cx=Math.cos(th)*110, cy=Math.sin(th)*22; bl.push({cy,d:`<ellipse cx="${N(cx)}" cy="${N(cy+6)}" rx="${N(Math.abs(Math.cos(th))*70+18)}" ry="12" transform="rotate(${N(Math.sin(th)*6)} ${N(cx)} ${N(cy)})" ${st('#9a8a76',4)}/>`}); }
  bl.sort((p,q)=>p.cy-q.cy); g+=bl.filter(b=>b.cy<0).map(b=>b.d).join('')+`<ellipse cx="0" cy="0" rx="34" ry="16" ${st('#5a4a3a',4)}/><ellipse cx="0" cy="10" rx="20" ry="9" ${st('#3a2e24',3)}/>`+bl.filter(b=>b.cy>=0).map(b=>b.d).join('');
  if(spd>3) g+=`<ellipse cx="0" cy="6" rx="150" ry="30" fill="#fff" opacity=".07"/>`;
  return g+`</g>`; }
function calendar(x,y,yr,s=1,flip=0,rot=-2){ let g=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-10 -96L0 -110L10 -96" fill="none" stroke="${INK}" stroke-width="4"/><rect x="-80" y="-96" width="160" height="200" rx="6" ${st('#fbf6ea')}/><rect x="-80" y="-96" width="160" height="46" rx="6" ${st(CRIM)}/><text y="-62" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="30" fill="#fff">कैलेंडर</text><text y="10" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="58" fill="${INK}">${yr}</text>`;
  for(let r=0;r<3;r++) for(let c=0;c<6;c++) g+=`<rect x="${-62+c*21}" y="${32+r*20}" width="13" height="10" fill="#c9bfa8"/>`;
  if(flip>0&&flip<1){ const k=flip; g+=`<path d="M-80 -50L80 -50L${N(80-k*20)} ${N(104-k*240)}L${N(-80+k*10)} ${N(104-k*250)}Z" fill="#f2ead8" stroke="${INK}" stroke-width="4" opacity="${op(1.2-k)}"/>`; }
  return g+`</g>`; }
function clock(x,y,t,s=1,fast=0){ const hA=(t*fast*30+300)%360, mA=(t*fast*360+60)%360; return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="62" ${st('#fbf6ea',6)}/><circle r="62" fill="none" stroke="#8a5a2a" stroke-width="10"/>${[...Array(12)].map((_,i)=>`<path d="M0 -48V-40" stroke="${INK}" stroke-width="4" transform="rotate(${i*30})"/>`).join('')}<path d="M0 0V-28" stroke="${INK}" stroke-width="7" stroke-linecap="round" transform="rotate(${N(hA)})"/><path d="M0 0V-44" stroke="${INK}" stroke-width="5" stroke-linecap="round" transform="rotate(${N(mA)})"/><circle r="6" fill="${INK}"/></g>`; }
/* loan form / generic paper */
const paper=(w=150,h=190,lines=6,col='#fbf6ea')=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="3" ${st(col,4)}/>`+[...Array(lines)].map((_,i)=>`<path d="M${-w/2+18} ${-h/2+30+i*((h-50)/lines)}h${w-36-(i%3)*16}" stroke="#9a8e78" stroke-width="5" stroke-linecap="round"/>`).join('');
function note(x,y,rot=0,s=1,val='100'){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${s})"><rect x="-70" y="-34" width="140" height="68" rx="5" ${st('#c9a06a',4)}/><rect x="-60" y="-24" width="120" height="48" rx="3" fill="none" stroke="#8a6a3a" stroke-width="2.5"/><circle cx="-30" cy="0" r="16" fill="#b08850" stroke="#7a5a2a" stroke-width="2.5"/><text x="26" y="12" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="34" fill="#5a3a1a">₹${val}</text></g>`; }
/* ledger: open register lying on a counter (drawn flat-on, slightly skewed) */
function ledger(x,y,s,{entry=null,page=0,hl=0,finger=null}={}){ let g=`<g transform="translate(${x} ${y}) scale(${s}) skewX(-8)"><path d="M-170 -10L0 0L170 -10L170 -128L0 -118L-170 -128Z" ${st('#7a2e2a',5)}/><path d="M-160 -18L-4 -8V-122L-160 -132Z" ${st('#fbf3df',4)}/><path d="M4 -8L160 -18V-132L4 -122Z" ${st('#f7eed8',4)}/>`;
  for(let i=0;i<7;i++){ g+=`<path d="M-148 ${-34-i*13}L-16 ${-26-i*13}M16 ${-26-i*13}L148 ${-34-i*13}" stroke="#c9bb98" stroke-width="2.4"/>`; }
  for(let i=0;i<6;i++){ g+=`<path d="M-140 ${-38-i*13}l${50+((i*37)%40)} 2M24 ${-30-i*13}l${40+((i*53)%50)} -1" stroke="#5a6a8a" stroke-width="3.2" stroke-linecap="round"/>`; }
  if(entry){ g+=`<rect x="20" y="-66" width="128" height="22" fill="${MARI}" opacity="${N(hl*.55*100)/100}"/><text x="26" y="-49" font-family="Kalam, ${BAL}" font-weight="700" font-size="20" fill="#2a3a6a">${entry}</text>`; }
  if(page>0&&page<1){ const k=page, cx=lerp(160,-160,E.io(k)); g+=`<path d="M4 -8Q${N(cx*.6)} ${N(-30-Math.sin(k*Math.PI)*40)} ${N(cx)} ${N(-18+Math.sin(k*Math.PI)*-16)}V${N(-132+Math.sin(k*Math.PI)*-16)}Q${N(cx*.6)} ${N(-150-Math.sin(k*Math.PI)*40)} 4 -122Z" ${st('#fffaf0',3.5)}/>`; }
  return g+`</g>`; }
/* rubber stamp held in a hand (hand-local, pointing down) */
const stampProp=(col=CRIM)=>`<g><rect x="-14" y="-6" width="28" height="44" rx="12" ${st('#8a4a2a',4)}/><rect x="-26" y="34" width="52" height="16" rx="4" ${st('#5a3a2a',4)}/><rect x="-28" y="48" width="56" height="10" rx="3" fill="${col}" stroke="${INK}" stroke-width="3"/></g>`;
function speedLines(x,y,a,len,n,k,col='#fffaf0'){ if(k<=0) return ''; let g=''; for(let i=0;i<n;i++){ const th=rad(a+(i-n/2)*14), r0=60+((i*37)%30); g+=`<path d="M${N(x+Math.cos(th)*r0)} ${N(y+Math.sin(th)*r0)}L${N(x+Math.cos(th)*(r0+len*k))} ${N(y+Math.sin(th)*(r0+len*k))}" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${op(1.5-k)}"/>`; } return g; }
function impact(x,y,k,s=1,col='#fff3c4'){ if(k<=0||k>=1) return ''; const r=lerp(30,150,E.o(k))*s; let g=''; for(let i=0;i<10;i++){ const th=rad(i*36+18); g+=`<path d="M${N(x+Math.cos(th)*r*.55)} ${N(y+Math.sin(th)*r*.55)}L${N(x+Math.cos(th)*r)} ${N(y+Math.sin(th)*r)}" stroke="${col}" stroke-width="${N(9*s*(1-k))}" stroke-linecap="round"/>`; } return g; }
function dust(n,u,box,seed,col='#fff3d0',sz=1){ let g=''; for(let i=0;i<n;i++){ const x=box[0]+(rnd(i*3+seed)*box[2]+Math.sin(u*.6+i)*30+u*8)%box[2], y=box[1]+(rnd(i*7+seed)*box[3]-u*12*(.4+rnd(i)))%box[3];
  const yy=y<box[1]?y+box[3]:y; g+=`<circle cx="${N(x)}" cy="${N(yy)}" r="${N((2+rnd(i+4)*3.5)*sz)}" fill="${col}" opacity="${N((.25+.5*Math.abs(Math.sin(u*1.3+i)))*100)/100}"/>`; } return g; }
const beam=(pts,op2=.22,col='#ffe6a8')=>`<path d="M${pts.map(p=>p.join(' ')).join('L')}Z" fill="${col}" opacity="${op2}" style="mix-blend-mode:screen"/>`;
function sweat(x,y,k,u,s=1){ if(k<=0) return ''; const b=Math.sin(u*6)*4; return `<g transform="translate(${N(x)} ${N(y+b)}) scale(${N(k*s*100)/100})"><path d="M0 -22Q13 -2 0 10Q-13 -2 0 -22Z" fill="#bfe6ff" stroke="${INK}" stroke-width="4"/></g>`; }
const qmark=(x,y,k,s=1,rot=8)=>k>0?`<g transform="translate(${N(x)} ${N(y)}) rotate(${rot}) scale(${N(E.back(sat(k))*s*100)/100})"><text text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="120" fill="${MARI}" stroke="${INK}" stroke-width="10" paint-order="stroke fill">?</text></g>`:'';

/* ============================== sets */
function bankSet(u,t){ let g=`<rect x="-200" y="-200" width="1480" height="2400" fill="url(#gBankWall)"/>`;
  g+=`<rect x="-200" y="980" width="1480" height="40" fill="#1a6460" opacity=".5"/>`;   // dado line
  for(let i=0;i<6;i++){ g+=`<ellipse cx="${N(80+rnd(i)*900)}" cy="${N(150+rnd(i+9)*700)}" rx="${N(30+rnd(i+3)*50)}" ry="${N(16+rnd(i+5)*20)}" fill="#7ac2b4" opacity=".18"/>`; }
  // window with bars and hot afternoon outside
  g+=`<rect x="40" y="240" width="330" height="470" rx="10" ${st('#ffd98a',7)}/><rect x="40" y="240" width="330" height="470" rx="10" fill="url(#gOutside)"/>`;
  g+=`<path d="M60 640Q140 600 210 640T360 630V700H60Z" fill="#7aa64a" opacity=".85"/><circle cx="300" cy="330" r="38" fill="#fff3c0" opacity=".8"/>`;
  for(let i=1;i<6;i++) g+=`<path d="M${40+i*55} 240V710" stroke="#5a4636" stroke-width="9"/>`;
  g+=`<rect x="40" y="240" width="330" height="470" rx="10" fill="none" stroke="#6a4a30" stroke-width="18"/><rect x="40" y="240" width="330" height="470" rx="10" fill="none" stroke="${INK}" stroke-width="5"/>`;
  g+=calendar(700,560,'1976',.9);
  g+=`<g transform="translate(860 520) rotate(2)"><rect x="-120" y="-44" width="240" height="88" rx="8" ${st('#2a2a2a',5)}/><text y="-4" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="40" fill="${MARI}">ऋण · LOANS</text><text y="30" text-anchor="middle" font-family="${BAL}" font-weight="700" font-size="22" fill="#e8e0cc">WINDOW 3</text></g>`;
  return g; }
function bankBeam(u){ return beam([[60,300],[370,300],[900,1500],[240,1500]],.16)+dust(26,u,[160,400,760,1100],5); }
/* counter seen front-on; returns [behind-the-grille, in-front] layers so the clerk can sit between */
function counter(){ let back=`<path d="M380 1120L1180 1120L1180 1186L380 1186Z" fill="#c99a5e" stroke="${INK}" stroke-width="5"/>`;
  let front=`<rect x="360" y="1180" width="860" height="760" fill="url(#gWood)" stroke="${INK}" stroke-width="6"/><rect x="350" y="1172" width="880" height="30" rx="6" ${st('#d9aa6a',6)}/>`;
  for(let i=0;i<4;i++) front+=`<rect x="${410+i*200}" y="1250" width="160" height="260" rx="10" fill="none" stroke="#5a3a1e" stroke-width="6"/>`;
  front+=`<rect x="540" y="1560" width="200" height="40" rx="5" fill="#d8b45a" stroke="${INK}" stroke-width="4"/>`;
  return {back,front}; }
function grille(){ let g=''; for(let i=0;i<14;i++){ const x=420+i*52; if(x>630&&x<1030) continue; g+=`<path d="M${x} 600V1176" stroke="#3a3a3a" stroke-width="9"/>`; }
  for(let i=0;i<8;i++){ const x=650+i*52; g+=`<path d="M${x} 600V700" stroke="#3a3a3a" stroke-width="9"/>`; }
  g+=`<path d="M630 1176V760Q630 700 690 700H970Q1030 700 1030 760V1176" fill="none" stroke="#5a4a3a" stroke-width="16"/><path d="M630 1176V760Q630 700 690 700H970Q1030 700 1030 760V1176" fill="none" stroke="${INK}" stroke-width="5"/><path d="M400 600H1100" stroke="#3a3a3a" stroke-width="12"/>`;
  return g; }
/* village (flashback + finale) */
function villageSet(u,t,{sun=1,grade='warm'}={}){ let g=`<rect x="-300" y="-300" width="1680" height="2600" fill="url(#gVillSky)"/>`;
  g+=`<circle cx="820" cy="380" r="${N(110)}" fill="#ffe7a0" opacity=".9"/><circle cx="820" cy="380" r="190" fill="#ffe7a0" opacity=".18"/>`;
  g+=`<path d="M-300 900Q200 820 540 880T1380 860V1300H-300Z" fill="#c9a86a" opacity=".55"/>`;
  g+=`<path d="M-300 980Q300 930 700 960T1380 950V2300H-300Z" fill="url(#gField)"/>`;
  for(let i=0;i<9;i++){ g+=`<path d="M-300 ${1040+i*90}Q540 ${1010+i*90} 1380 ${1030+i*92}" fill="none" stroke="#8a9a3a" stroke-width="${6+i*1.5}" opacity=".45"/>`; }
  return g; }
function hut(x,y,s=1){ return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="-190" width="300" height="190" ${st('#c98a5a',6)}/><path d="M-190 -170L0 -300L190 -170Z" ${st('#a8743a',6)}/><path d="M-170 -180L0 -290L170 -180" fill="none" stroke="#7a5228" stroke-width="5" stroke-dasharray="14 12"/><rect x="-40" y="-120" width="80" height="120" rx="6" ${st('#5a3a22',5)}/><rect x="70" y="-140" width="50" height="50" ${st('#3a2a1e',4)}/><path d="M-150 -40H150" stroke="#b07448" stroke-width="5"/></g>`; }
function neem(x,y,s=1,u=0){ const sw=Math.sin(u*1.2)*4; let g=`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0Q-20 -200 -40 -330L30 -330Q12 -200 34 0Z" ${st('#6a4a2e',6)}/><path d="M-10 -260Q-80 -320 -150 -330M10 -280Q80 -330 140 -360" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-10 -260Q-80 -320 -150 -330M10 -280Q80 -330 140 -360" fill="none" stroke="#6a4a2e" stroke-width="12" stroke-linecap="round"/>`;
  const blobs=[[-180,-420,130],[0,-500,160],[170,-430,130],[-90,-560,120],[100,-590,120],[-260,-360,90],[250,-380,90]];
  for(const [bx,by,r] of blobs) g+=`<circle cx="${N(bx+sw)}" cy="${by}" r="${r}" ${st('#4f8a34',6)}/>`;
  for(const [bx,by,r] of blobs) g+=`<circle cx="${N(bx+sw-r*.25)}" cy="${by-r*.25}" r="${N(r*.55)}" fill="#6aa84a"/>`;
  return g+`</g>`; }
function charpai(x,y,s=1){ let g=`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-170 -70L170 -70L190 -40L-150 -40Z" ${st('#e8d4a0',5)}/>`;
  for(let i=0;i<9;i++) g+=`<path d="M${-160+i*40} -68L${-140+i*40} -42" stroke="#b89a60" stroke-width="3"/>`;
  g+=`<path d="M-160 -40V0M180 -40V0M-140 -70V-40" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M-160 -40V0M180 -40V0" stroke="#7a4a24" stroke-width="9" stroke-linecap="round"/>`; return g+`</g>`; }
function officeSet(u,t){ let g=`<rect x="-300" y="-300" width="1680" height="2600" fill="url(#gOffWall)"/>`;
  g+=`<rect x="-300" y="1380" width="1680" height="1000" fill="#8a7454"/><path d="M-300 1380H1380" stroke="${INK}" stroke-width="6"/>`;
  for(let i=0;i<8;i++) g+=`<path d="M${-300+i*240} 1380L${-560+i*320} 2300" stroke="#76603e" stroke-width="5"/>`;
  g+=`<rect x="80" y="260" width="220" height="150" rx="6" ${st('#e9dfc6',5)}/><text x="190" y="330" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="34" fill="#6a2a2a">तहसील</text><text x="190" y="372" text-anchor="middle" font-family="${BAL}" font-weight="700" font-size="22" fill="${INK}">LAND RECORDS</text>`;
  return g; }
function fileStack(x,y,n,s=1,seed=0,tilt=0){ let g=`<g transform="translate(${x} ${y}) scale(${s})">`; for(let i=0;i<n;i++){ const dx=(rnd(i+seed)-.5)*22+tilt*i, c=['#d9c49a','#c9ae7a','#e2d2aa','#bfa47a'][i%4];
  g+=`<rect x="${N(-90+dx)}" y="${-30-i*30}" width="180" height="30" rx="3" ${st(c,4)}/><path d="M${N(-20+dx)} ${-30-i*30}V${-i*30}" stroke="#c8372d" stroke-width="5"/>`; } return g+`</g>`; }
/* ============================== more sets and props */
/* planted-foot walk adapted to the toon rig: x moves, feet plant, arms swing, chest bobs */
function strut(u,x0,x1,u0,u1,s,step=78,swing=1){ const w=walker(u,x0,x1,u0,u1,step,s); const sw=w.moving?clamp((w.p.hF[0]-8)/24,-1,1):0;
  return {x:w.x,moving:w.moving,p:{fF:[w.p.fF[0]+2,w.p.fF[1]],fB:[w.p.fB[0]-2,w.p.fB[1]],hy:w.p.hy*1.4,hF:[22+46*sw*swing,-112+Math.abs(sw)*10],hB:[-12-46*sw*swing,-114+Math.abs(sw)*10],lean:w.moving?5:0}}; }
/* a desk seen from the side-front (office, police station, pension counter) */
function desk(x,y,w=520,col='#8a5a32'){ return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-30" width="${w}" height="34" rx="6" ${st(shade(col,1.25),6)}/><rect x="${-w/2+20}" y="4" width="${w-40}" height="330" ${st(col,6)}/><rect x="${-w/2+50}" y="40" width="${w*.36}" height="110" rx="6" fill="none" stroke="${shade(col,.7)}" stroke-width="5"/><circle cx="${-w/2+50+w*.18}" cy="95" r="8" fill="#d8b45a" stroke="${INK}" stroke-width="3"/></g>`; }
function officeFacade(u){ let g=`<rect x="-300" y="-300" width="1680" height="2600" fill="url(#gVillSky)"/>`;
  g+=`<rect x="-300" y="1500" width="1680" height="900" fill="#c9a86a"/><path d="M-300 1500H1380" stroke="${INK}" stroke-width="6"/>`;
  g+=`<rect x="360" y="420" width="900" height="1080" ${st('#f1dfb4',7)}/><rect x="360" y="420" width="900" height="80" ${st('#c8372d',7)}/>`;
  for(let i=0;i<3;i++) g+=`<rect x="${430+i*260}" y="620" width="150" height="220" rx="75" ${st('#5f8fa8',6)}/><path d="M${505+i*260} 620V840M${430+i*260} 740H${580+i*260}" stroke="${INK}" stroke-width="5"/>`;
  g+=`<path d="M600 1500V1110Q600 960 760 960Q920 960 920 1110V1500Z" ${st('#6a3e1e',7)}/><path d="M760 980V1500" stroke="${INK}" stroke-width="5"/>`;
  g+=`<g transform="translate(810 900)"><rect x="-300" y="-56" width="600" height="112" rx="10" ${st('#1f5a4a',6)}/><text y="-6" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="46" fill="${MARI}">तहसील कार्यालय</text><text y="38" text-anchor="middle" font-family="${BAL}" font-weight="700" font-size="28" fill="#fffaf0">GOVERNMENT OFFICE</text></g>`;
  g+=`<path d="M560 1500h400v24h-400zM530 1524h460v26h-460z" ${st('#d9c49a',5)}/>`;
  return g; }
function bench(x,y,s=1){ return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-230" y="-120" width="460" height="28" rx="6" ${st('#9a6a3c',5)}/><rect x="-230" y="-230" width="460" height="22" rx="6" ${st('#9a6a3c',5)}/><path d="M-200 -92V0M200 -92V0M-200 -208V-120M200 -208V-120" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M-200 -92V0M200 -92V0" stroke="#6a4424" stroke-width="7" stroke-linecap="round"/></g>`; }
function web(x,y,k,s=1){ if(k<=0) return ''; let g=''; const R=90*s*k; for(let i=0;i<7;i++){ const th=rad(90+i*15); g+=`<path d="M${x} ${y}L${N(x+Math.cos(th)*R)} ${N(y+Math.sin(th)*R)}" stroke="#fffaf0" stroke-width="2.5" opacity=".8"/>`; }
  for(let r=1;r<4;r++){ let d=''; for(let i=0;i<7;i++){ const th=rad(90+i*15), rr=R*r/4; d+=(i?'L':'M')+N(x+Math.cos(th)*rr)+' '+N(y+Math.sin(th)*rr); } g+=`<path d="${d}" fill="none" stroke="#fffaf0" stroke-width="2" opacity=".7"/>`; } return g; }
function fileCard(x,y,s,rot,{title='FILE 1976/LB',status='मृत · DEAD',col='#d9c49a'}={}){ return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${s})"><path d="M-170 -200H-40L-20 -230H80L100 -200H170V200H-170Z" ${st(col,6)}/><rect x="-140" y="-160" width="280" height="330" ${st('#fbf6ea',4)}/><text y="-110" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="34" fill="${INK}">${title}</text><text y="-62" text-anchor="middle" font-family="Kalam, ${BAL}" font-weight="700" font-size="34" fill="#2a3a6a">लाल बिहारी</text>${[0,1,2].map(i=>`<path d="M-110 ${-20+i*34}h${200-i*40}" stroke="#9a8e78" stroke-width="5" stroke-linecap="round"/>`).join('')}<text y="130" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="40" fill="${CRIM}">${status}</text></g>`; }
/* top-down desk insert: wood, a document, a big arm coming in from off-screen */
function deskTop(){ let g=`<rect x="-300" y="-300" width="1680" height="2600" fill="#9a6236"/>`; for(let i=0;i<14;i++) g+=`<path d="M-300 ${i*150+40}Q540 ${i*150+(i%2?70:10)} 1380 ${i*150+40}" stroke="#7a4a26" stroke-width="5" fill="none" opacity=".6"/>`; return g; }
function bigArm(sh,hand,skin,sleeve,kind='hold',hold='',w=1){ w*=1.35; const mid=[lerp(sh[0],hand[0],.5)+50,lerp(sh[1],hand[1],.5)-30]; const d=`M${N(sh[0])} ${N(sh[1])}Q${N(mid[0])} ${N(mid[1])} ${N(hand[0])} ${N(hand[1])}`;
  const cuff=[lerp(mid[0],hand[0],.55),lerp(mid[1],hand[1],.55)], ds=`M${N(sh[0])} ${N(sh[1])}Q${N(mid[0])} ${N(mid[1])} ${N(cuff[0])} ${N(cuff[1])}`, a2=ang(mid,hand);
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${N(92*w)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${skin}" stroke-width="${N(74*w)}" stroke-linecap="round"/><path d="M${N(lerp(cuff[0],hand[0],.1))} ${N(lerp(cuff[1],hand[1],.1))}q${N(Math.cos(rad(a2+90))*20*w)} ${N(Math.sin(rad(a2+90))*20*w)} 0 0" stroke="${shade(skin,.8)}" stroke-width="6"/><path d="${ds}" fill="none" stroke="${INK}" stroke-width="${N(118*w)}" stroke-linecap="butt"/><path d="${ds}" fill="none" stroke="${sleeve}" stroke-width="${N(100*w)}" stroke-linecap="butt"/><path d="${ds}" fill="none" stroke="${shade(sleeve,.85)}" stroke-width="${N(30*w)}" stroke-linecap="butt" transform="translate(${N(Math.cos(rad(a2-90))*30*w)} ${N(Math.sin(rad(a2-90))*30*w)})" opacity=".7"/>`+
    `<g transform="translate(${N(hand[0])} ${N(hand[1])}) scale(${N(3.4*w*100)/100})">${hold}${mitt([0,0],ang(mid,hand),kind,skin,false)}</g>`; }
function cinemaSet(u,t){ const fl=.75+.25*Math.sin(t*23)*Math.sin(t*7.3);
  let g=`<rect x="-300" y="-300" width="1680" height="2600" fill="url(#gCinema)"/>`;
  g+=`<rect x="80" y="160" width="920" height="520" rx="10" fill="#e8f0ff" opacity="${N(fl*100)/100}"/><rect x="80" y="160" width="920" height="520" rx="10" fill="none" stroke="#4a2030" stroke-width="16"/>`;
  g+=`<g opacity="${N((.5+.4*fl)*100)/100}"><path d="M200 640Q300 420 420 640Z" fill="#9fb0d0"/><circle cx="700" cy="420" r="90" fill="#c8d2ea"/><path d="M560 640L700 500L860 640Z" fill="#aab8d8"/></g>`;
  g+=`<path d="M540 -100L80 160L1000 160Z" fill="#fff8d8" opacity="${N(fl*.08*100)/100}"/>`;
  g+=`<path d="M-300 520Q540 500 1380 520V2300H-300Z" fill="#000" opacity=".25"/>`;
  return g; }
function seatRow(y,s=1,col='#7a1e2a'){ let g=''; for(let i=-1;i<7;i++){ const x=i*190+40; g+=`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-80" y="-200" width="160" height="210" rx="34" ${st(col,6)}/><rect x="-70" y="-190" width="140" height="70" rx="26" fill="${shade(col,1.25)}"/></g>`; } return g; }
function copSet(u,t){ let g=`<rect x="-300" y="-300" width="1680" height="2600" fill="url(#gCop)"/>`;
  g+=`<rect x="-300" y="1360" width="1680" height="1000" fill="#7a6a4a"/><path d="M-300 1360H1380" stroke="${INK}" stroke-width="6"/>`;
  g+=`<g transform="translate(300 380)"><rect x="-210" y="-70" width="420" height="140" rx="10" ${st('#1d3a6a',6)}/><text y="-8" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="56" fill="#fffaf0">थाना</text><text y="44" text-anchor="middle" font-family="${BAL}" font-weight="700" font-size="34" fill="${MARI}">POLICE STATION</text></g>`;
  g+=`<g transform="translate(850 420) rotate(3)"><rect x="-110" y="-140" width="220" height="280" ${st('#f4ecd8',5)}/><text y="-90" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="40" fill="${CRIM}">WANTED</text><circle cx="0" cy="0" r="50" fill="#c9bfa8"/><path d="M-60 90h120" stroke="#9a8e78" stroke-width="6"/></g>`;
  return g; }
function lathi(len=260){ return `<path d="M0 0L0 ${len}" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M0 0L0 ${len}" stroke="#a8743a" stroke-width="10" stroke-linecap="round"/>`; }
function rickshaw(x,y,s,u){ const wr=u*240; return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(-230 -110) rotate(${N(wr)})"><circle r="110" fill="none" stroke="${INK}" stroke-width="14"/>${[0,45,90,135].map(a=>`<path d="M0 -104V104" stroke="${INK}" stroke-width="4" transform="rotate(${a})"/>`).join('')}</g><g transform="translate(250 -110) rotate(${N(wr)})"><circle r="110" fill="none" stroke="${INK}" stroke-width="14"/>${[0,45,90,135].map(a=>`<path d="M0 -104V104" stroke="${INK}" stroke-width="4" transform="rotate(${a})"/>`).join('')}</g>
  <path d="M-330 -230H330L300 -140H-300Z" ${st('#2c7a5a',6)}/><rect x="-300" y="-560" width="600" height="330" rx="14" ${st('#f7ebd4',6)}/><text y="-480" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="62" fill="${CRIM}">VOTE</text><text y="-390" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="58" fill="${INK}">LAL BIHARI</text><text y="-300" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="64" fill="${TEAL}">'मृतक'</text>
  ${[...Array(9)].map((_,i)=>`<circle cx="${-280+i*70}" cy="${-560+Math.sin(i)*6}" r="22" fill="${i%2?SAFF:MARI}" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`; }
function horn(x,y,s=1,rot=0){ return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -14L120 -60V60L0 14Z" ${st('#c9c9c9',5)}/><ellipse cx="120" cy="0" rx="16" ry="60" ${st('#8a8a8a',5)}/><rect x="-30" y="-16" width="34" height="32" rx="6" ${st('#5a5a5a',4)}/></g>`; }
function petals(n,u,t0,seed,box=[-60,-200,1200,2300]){ let g=''; for(let i=0;i<n;i++){ const st0=t0+rnd(i+seed)*.8, k=u-st0; if(k<0) continue; const x=box[0]+rnd(i*5+seed)*box[2]+Math.sin(k*3+i)*40, y=box[1]+k*(260+rnd(i)*240); if(y>box[1]+box[3]) continue;
  g+=`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(k*200*(rnd(i+7)-.5)+i*40)})"><ellipse rx="${N(14+rnd(i+2)*8)}" ry="9" fill="${i%3?SAFF:MARI}" stroke="${shade(SAFF,.7)}" stroke-width="2.5"/></g>`; } return g; }
function burst(cx,cy,u,col1='#ffd25a',col2='#f6a23a',n=16){ let g=`<rect x="-400" y="-400" width="1880" height="2800" fill="${col2}"/>`; const r0=u*12; for(let i=0;i<n;i++){ const a=rad(i*360/n+r0), b=rad((i+.5)*360/n+r0); g+=`<path d="M${cx} ${cy}L${N(cx+Math.cos(a)*2400)} ${N(cy+Math.sin(a)*2400)}L${N(cx+Math.cos(b)*2400)} ${N(cy+Math.sin(b)*2400)}Z" fill="${col1}"/>`; } return g; }
function placard(txt,sub,col,w=300){ return `<g><path d="M0 0V300" stroke="${INK}" stroke-width="16"/><path d="M0 0V300" stroke="#8a5a2a" stroke-width="8"/><rect x="${-w/2}" y="-150" width="${w}" height="160" rx="10" ${st('#fbf6ea',6)}/><text y="-78" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="46" fill="${col}">${txt}</text><text y="-26" text-anchor="middle" font-family="${BAL}" font-weight="800" font-size="30" fill="${INK}">${sub}</text></g>`; }
function plough(x,y,s=1){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-160 -150L120 -10" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M-160 -150L120 -10" stroke="#8a5a2a" stroke-width="11" stroke-linecap="round"/><path d="M100 -30L150 10L80 6Z" ${st('#7a7a7a',5)}/><path d="M-170 -160L-200 -200" stroke="${INK}" stroke-width="16" stroke-linecap="round"/></g>`; }
/* ---- courtroom + judge (shared by mo/ and yo/). slam = time (episode seconds) of the gavel blow. */
TC.judge={skin:'#e8c0a0',hair:'#d8d4cc',suit:true,top:'#1c1c22',topDk:'#121216',shirt:'#f4efe2',tie:'#1c1c22',pants:'#1c1c22',shoe:'#120c08',bald:true,glasses:true,mus:'thick',grey:.9,headS:1.2,build:.5};
function courtroom(u,t,slam=-9){ let g=`<rect x="-300" y="-300" width="1680" height="2600" fill="#c97a3a"/>`;
  for(let i=0;i<14;i++) g+=`<rect x="${-200+i*100}" y="-200" width="60" height="1600" fill="#b86a30" opacity=".6"/>`;
  g+=`<rect x="-300" y="1380" width="1680" height="1800" fill="#5a3a22"/><path d="M-300 1380H1380" stroke="${INK}" stroke-width="7"/>`;
  const bang=seg(u,slam-.14,slam,E.i)*(1-seg(u,slam+.05,slam+.35,E.o));
  g+=toon('judge',570,1420,1.7,1,{expr:bang>.3?'angry':'stern',look:[0,3],tilt:bang*8,lean:bang*6,hF:mix([40,-304],[80,-238],bang),handF:'hold',hB:[-30,-230],noShadow:true,
    holdF:{svg:`<g transform="rotate(${N(-60+bang*70)})"><rect x="-5" y="-70" width="10" height="80" rx="4" ${st('#8a5a32',3)}/><rect x="-26" y="-92" width="52" height="30" rx="8" ${st('#6a3e1e',4)}/></g>`,over:true}},t,9);
  g+=`<rect x="375" y="1040" width="420" height="36" rx="6" ${st('#8a5630',6)}/><rect x="395" y="1076" width="380" height="330" ${st('#6a3e1e',6)}/><rect x="435" y="1116" width="300" height="200" rx="6" fill="none" stroke="#4a2a14" stroke-width="5"/>`;
  return g; }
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
