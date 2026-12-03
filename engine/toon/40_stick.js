/* ---------- STICK RIG (2026-12-01): ink stick figures drawn straight from the 3-D skeleton (24_skel.js) ----------
   The look of the Roy Sullivan teaser: brush-tapered ink limbs, a solid ink head with a face that acts, hats and small props
   for identity. No rubber hose, no line boil: limbs keep their length, so motion stays smooth. Opt-in; nothing else changes.

   stick(pose,{x,y,s,dir,...})   -> SVG.  pose = a SKEL pose or library name (SKEL.walk(u), SKEL.seq(...), 'punch_hit' ...)
     x,y    screen/world point of the ground under the pelvis        s   px per metre (260 = figure ~450 px tall)
     dir    'right' 'left' 'front' 'back' 'qr' 'ql' (three-quarter right / left), or a yaw in radians
     expr   neutral happy shock angry sad smug tired determined scream      look [x,y] pupils (-1..1)    blink 0..1
     hat    null | 'campaign' 'top' 'bowler' 'boater' 'crown' 'cap'  (or {kind,col,band})
     acc    {tie:'#c33', bowtie:'#c33', skirt:'#2c3e6a', glasses:1, beard:'#ddd', mus:'#ddd', bun:1, scarf:'#c33'}
     ink, paper ('#f3ede0', the colour of eyes/brows/mouth), w (line weight x), halo {col,a,r} (back-light rim for dark plates)
     heads (body height in head-heights, default 5.2: the big-headed stick proportion; 7 = realistic)
   Locomotion with planted feet: x = x0 + STICK.walkX(u)*s for SKEL.walk(u), STICK.runX(u)*s for SKEL.sprint(u) (metres, measured).
   Draw order is by depth (far limbs first), so turns read correctly. Deterministic: no random, no time. */
const STICK=(()=>{
  const INKC='#141016', PAPERC='#f3ede0';
  const YAW={right:-Math.PI/2,left:Math.PI/2,front:Math.PI,back:0,qr:-Math.PI*.75,ql:Math.PI*.75};
  const EXS={neutral:{b:[0,0],m:'line'},happy:{b:[.12,-.05],m:'smile',arc:1},shock:{b:[.55,.3],m:'o',k:1.25,p:.55},angry:{b:[-.4,.3],m:'frown'},
    sad:{b:[.45,-.25],m:'frown'},smug:{b:[.25,-.1],m:'smirk',lid:.45},tired:{b:[0,-.1],m:'line',lid:.55},determined:{b:[-.25,.15],m:'line',lid:.2},
    scream:{b:[.6,.35],m:'O',k:1.3,p:.45}};
  const HATS={campaign:{brim:1.75,b0:.86,t0:.52,h:1.42,dent:.22,col:'#b9925a',band:'#4a3322'},top:{brim:1.35,b0:.78,t0:.82,h:1.75,dent:0,col:'#1d1a20',band:'#6a1f2a'},
    bowler:{brim:1.3,b0:.86,t0:.55,h:1.15,dent:0,dome:1,col:'#2a2420',band:'#141016'},boater:{brim:1.6,b0:.85,t0:.85,h:.75,dent:0,col:'#e3c27a',band:'#2c3e6a'},
    crown:{brim:0,b0:.8,t0:.95,h:.9,dent:0,spikes:1,col:'#e3b23c',band:'#b4161c'},cap:{brim:0,b0:.98,t0:.6,h:.75,dent:0,dome:1,visor:1,col:'#4a5a3a',band:'#2a3220'}};
  const n1=v=>Math.round(v*10)/10;
  const pathOf=Q=>'M'+Q.map(p=>n1(p[0])+' '+n1(p[1])).join('L')+'Z';
  /* Catmull-Rom through screen points, k samples per segment */
  function cr(P,k=7){ if(P.length<3) return P; const out=[];
    for(let i=0;i<P.length-1;i++){ const p0=P[Math.max(0,i-1)], p1=P[i], p2=P[i+1], p3=P[Math.min(P.length-1,i+2)];
      for(let j=0;j<k;j++){ const t=j/k, t2=t*t, t3=t2*t; out.push([0,1].map(c=>.5*((2*p1[c])+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3))); } }
    out.push(P[P.length-1]); return out; }
  /* brush ribbon: width w px, tapers a/b (fraction of length) at the ends, a little swell mid-stroke */
  function ribbon(P,w,a=.08,b=.3,tmin=.18){ P=cr(P); const n=P.length; if(n<2) return '';
    const L=[0]; for(let i=1;i<n;i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])); const T=L[n-1]||1, A=[], B=[];
    for(let i=0;i<n;i++){ const t=L[i]/T, i0=Math.max(0,i-1), i1=Math.min(n-1,i+1); let dx=P[i1][0]-P[i0][0], dy=P[i1][1]-P[i0][1]; const d=Math.hypot(dx,dy)||1; dx/=d; dy/=d;
      let k=1; if(a>0) k*=tmin+(1-tmin)*Math.pow(Math.min(1,t/a),.7); if(b>0) k*=tmin+(1-tmin)*Math.pow(Math.min(1,(1-t)/b),.7); k*=1+.08*Math.sin(Math.PI*t);
      const h=w*k/2; A.push([P[i][0]-dy*h,P[i][1]+dx*h]); B.push([P[i][0]+dy*h,P[i][1]-dx*h]); }
    return pathOf(A.concat(B.reverse())); }
  const disc=(c,r,ry)=>`M${n1(c[0]-r)} ${n1(c[1])}a${n1(r)} ${n1(ry??r)} 0 1 0 ${n1(2*r)} 0a${n1(r)} ${n1(ry??r)} 0 1 0 ${n1(-2*r)} 0Z`;
  const hull=pts=>{ const P=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]); const cr2=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]); const lo=[], up=[];
    for(const p of P){ while(lo.length>=2&&cr2(lo[lo.length-2],lo[lo.length-1],p)<=0) lo.pop(); lo.push(p); }
    for(const p of P.slice().reverse()){ while(up.length>=2&&cr2(up[up.length-2],up[up.length-1],p)<=0) up.pop(); up.push(p); }
    return lo.slice(0,-1).concat(up.slice(0,-1)); };
  const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
    mix:(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k],col:(M,i)=>[M[0][i],M[1][i],M[2][i]]};

  function draw(pose,{x=540,y=1100,s=260,dir='right',z=0,heads=5.2,expr='neutral',look=[0,0],blink=0,hat=null,acc={},ink=INKC,paper=PAPERC,w=1,halo=null,persp=.06}={}){
    if(typeof pose==='string') pose=SKEL.POSES[pose]; const J=SKEL.skel(pose,{heads}), yaw=typeof dir==='number'?dir:YAW[dir]??YAW.right, R=SKEL.Rz(yaw), y0=J.ank0;
    const rot=p=>SKEL.mv(R,p), pj=p=>{ const q=rot(p), k=1/(1+q[1]*persp); return [x+q[0]*s*k, y-(q[2]-y0+z)*s*k]; }, dep=p=>rot(p)[1];
    const lw=Math.max(2.2,.05*s*w), parts=[];                       // [depth, svg]
    const Rh=J.Rh, up=V.col(Rh,2), side=V.col(Rh,0), fwd=V.col(Rh,1);
    const shc=V.mix(J.chest,J.neck,.55), pelc=J.pel;
    for(const sd of ['L','R']){
      const sp=V.mix(shc,J.sh[sd],.3), hp=V.mix(pelc,J.hip[sd],.45);
      const hand=V.add(J.wr[sd],V.mul(V.sub(J.wr[sd],J.el[sd]),.22));
      const fist=J.grip[sd]==='fist';
      let arm=`<path d="${ribbon([pj(sp),pj(J.el[sd]),pj(hand)],lw*.92,.05,fist?.05:.32)}" fill="${ink}"/>`;
      if(fist) arm+=`<path d="${disc(pj(hand),lw*.75)}" fill="${ink}"/>`;
      parts.push([(dep(sp)+dep(J.el[sd])+dep(hand))/3,arm]);
      const leg=`<path d="${ribbon([pj(hp),pj(J.kn[sd]),pj(J.an[sd])],lw,.05,.04)}" fill="${ink}"/><path d="${ribbon([pj(J.an[sd]),pj(J.toe[sd])],lw*.95,0,.5)}" fill="${ink}"/>`;
      parts.push([(dep(hp)+dep(J.kn[sd])+dep(J.an[sd]))/3,leg]); }
    // spine with joint caps, accessories that sit on the body
    let body=`<path d="${ribbon([pj(J.pel),pj(J.waist),pj(J.chest),pj(V.add(J.neck,V.mul(up,.02)))],lw*1.08,.06,.06)}" fill="${ink}"/>`
      +`<path d="${disc(pj(J.pel),lw*.52)}${disc(pj(shc),lw*.5)}" fill="${ink}"/>`;
    if(acc.skirt){ const a=pj(V.add(J.waist,V.mul(V.col(J.Rp,0),.07))), b=pj(V.add(J.waist,V.mul(V.col(J.Rp,0),-.07))), kL=pj(V.mix(J.hip.L,J.kn.L,.85)), kR=pj(V.mix(J.hip.R,J.kn.R,.85));
      const out=Math.max(18,.13*s), Q=hull([a,b,[kL[0]-out*.6,kL[1]],[kL[0]+out*.6,kL[1]],[kR[0]-out*.6,kR[1]],[kR[0]+out*.6,kR[1]]]);
      body+=`<path d="${pathOf(Q)}" fill="${acc.skirt}" stroke="${ink}" stroke-width="${n1(lw*.45)}" stroke-linejoin="round"/>`; }
    if(acc.scarf){ const c=pj(V.add(J.neck,V.mul(up,-.02))); body+=`<path d="${disc(c,lw*1.25,lw*.8)}" fill="${acc.scarf}" stroke="${ink}" stroke-width="${n1(lw*.3)}"/>`
      +`<path d="${ribbon([c,pj(V.add(V.add(J.neck,V.mul(up,-.05)),V.mul(V.col(J.Rp,1),-.18))),pj(V.add(V.add(J.chest,V.mul(V.col(J.Rp,1),-.28)),[0,0,-.05]))],lw*1.1,.1,.4)}" fill="${acc.scarf}"/>`; }
    if(acc.tie){ const a=pj(V.add(J.neck,V.mul(up,-.015))), b=pj(V.mix(J.neck,J.chest,.9)), d=[b[0]-a[0],b[1]-a[1]], L=Math.hypot(d[0],d[1])||1, nx=-d[1]/L, ny=d[0]/L, hw=lw*.6;
      body+=`<path d="M${n1(a[0])} ${n1(a[1])}L${n1(a[0]+nx*hw*.6)} ${n1(a[1]+ny*hw*.6)}L${n1(b[0]+nx*hw)} ${n1(b[1]+ny*hw)}L${n1(b[0]+d[0]/L*hw*1.4)} ${n1(b[1]+d[1]/L*hw*1.4)}L${n1(b[0]-nx*hw)} ${n1(b[1]-ny*hw)}L${n1(a[0]-nx*hw*.6)} ${n1(a[1]-ny*hw*.6)}Z" fill="${acc.tie}"/>`; }
    if(acc.bowtie){ const c=pj(V.add(J.neck,V.mul(up,-.02))), r=lw*.9; body+=`<path d="M${n1(c[0])} ${n1(c[1])}l${n1(-r*1.6)} ${n1(-r)}v${n1(2*r)}ZM${n1(c[0])} ${n1(c[1])}l${n1(r*1.6)} ${n1(-r)}v${n1(2*r)}Z" fill="${acc.bowtie}" stroke="${ink}" stroke-width="${n1(lw*.25)}" stroke-linejoin="round"/>`; }
    parts.push([dep(J.chest),body]);
    // head, face, hat
    const hc=V.add(J.head,V.mul(up,.02)), HR=Math.min(.17,.48*J.H/heads), c2=pj(hc), rp=HR*s/(1+dep(hc)*persp);
    let head='';
    if(acc.bun){ const bp=pj(V.add(V.add(hc,V.mul(fwd,-HR*.85)),V.mul(up,HR*.35))); head+=`<path d="${disc(bp,rp*.42)}" fill="${ink}"/>`; }
    head+=`<path d="${disc(c2,rp*.96,rp*1.04)}" fill="${ink}"/>`;
    const face=-rot(fwd)[1], E=EXS[expr]||EXS.neutral;
    /* a face feature shows when its own surface normal points at the camera, so a profile keeps its near eye, brow and mouth */
    const seen=p=>{ const n=V.sub(p,hc), l=Math.hypot(n[0],n[1],n[2])||1; return Math.max(0,Math.min(1,(-rot(n)[1]/l+.12)/.3)); };
    if(face>-.45){ const lid=Math.max(E.lid||0,blink), K=E.k||1, sw=Math.max(1.3,rp*.07);
      for(const e of [-1,1]){ const ep=V.add(V.add(V.add(hc,V.mul(fwd,HR*.8)),V.mul(side,e*.052)),V.mul(up,.018)), vis=seen(ep); if(vis<=0) continue;
        const q=pj(ep), er=rp*.17*K, rx=er*.8*(.55+.45*Math.max(0,face)), ry=er*1.15;
        if(lid>=.92) head+=`<path d="M${n1(q[0]-rx*1.1)} ${n1(q[1]+ry*.2)}Q${n1(q[0])} ${n1(q[1]+ry*.55)} ${n1(q[0]+rx*1.1)} ${n1(q[1]+ry*.2)}" stroke="${paper}" stroke-width="${n1(sw)}" fill="none" stroke-linecap="round" opacity="${vis}"/>`;
        else if(E.arc) head+=`<path d="M${n1(q[0]-rx*1.1)} ${n1(q[1]+ry*.3)}Q${n1(q[0])} ${n1(q[1]-ry*.9)} ${n1(q[0]+rx*1.1)} ${n1(q[1]+ry*.3)}" stroke="${paper}" stroke-width="${n1(sw*1.3)}" fill="none" stroke-linecap="round" opacity="${vis}"/>`;
        else { const ryl=ry*(1-lid*.85), cy=q[1]+ry*lid*.85; const pr=rx*(E.p??.6), px=q[0]+look[0]*rx*.4, py=cy+look[1]*ryl*.35;
          head+=`<g opacity="${n1(vis*100)/100}"><path d="${disc([q[0],cy],rx,ryl)}" fill="${paper}"/><path d="${disc([px,py],pr,Math.min(pr*1.3,ryl*.9))}" fill="${ink}"/></g>`; }
        if(acc.glasses) head+=`<path d="${disc(q,er*1.25,er*1.3)}" fill="none" stroke="${paper}" stroke-width="${n1(sw*.8)}" opacity="${vis}"/>`;
        // brow: inner end toward the face centre, raised by E.b[0], outer by E.b[1]
        const bi=V.add(V.add(ep,V.mul(side,-e*.022)),V.mul(up,.055+.03*E.b[0])), bo=V.add(V.add(ep,V.mul(side,e*.03)),V.mul(up,.05+.03*E.b[1]));
        head+=`<path d="M${n1(pj(bi)[0])} ${n1(pj(bi)[1])}L${n1(pj(bo)[0])} ${n1(pj(bo)[1])}" stroke="${paper}" stroke-width="${n1(sw*1.15)}" stroke-linecap="round" opacity="${vis}"/>`; }
      const mc=V.add(V.add(hc,V.mul(fwd,HR*.86)),V.mul(up,-.058)), m=pj(mc), vis=seen(mc), mw=rp*.24*(.4+.6*Math.max(0,face)), mo=`stroke="${paper}" stroke-width="${n1(sw*1.1)}" fill="none" stroke-linecap="round" opacity="${vis}"`;
      if(acc.beard) head+=`<path d="${disc(pj(V.add(V.add(hc,V.mul(fwd,HR*.55)),V.mul(up,-.075))),rp*.62,rp*.42)}" fill="${acc.beard}" opacity="${vis}"/>`;
      if(acc.mus) head+=`<path d="M${n1(m[0]-mw*1.2)} ${n1(m[1]-rp*.02)}Q${n1(m[0])} ${n1(m[1]-rp*.2)} ${n1(m[0]+mw*1.2)} ${n1(m[1]-rp*.02)}" stroke="${acc.mus}" stroke-width="${n1(sw*2.2)}" fill="none" stroke-linecap="round" opacity="${vis}"/>`;
      if(E.m==='smile') head+=`<path d="M${n1(m[0]-mw)} ${n1(m[1]-rp*.03)}Q${n1(m[0])} ${n1(m[1]+rp*.12)} ${n1(m[0]+mw)} ${n1(m[1]-rp*.03)}" ${mo}/>`;
      else if(E.m==='frown') head+=`<path d="M${n1(m[0]-mw)} ${n1(m[1]+rp*.05)}Q${n1(m[0])} ${n1(m[1]-rp*.08)} ${n1(m[0]+mw)} ${n1(m[1]+rp*.05)}" ${mo}/>`;
      else if(E.m==='smirk') head+=`<path d="M${n1(m[0]-mw*.8)} ${n1(m[1])}Q${n1(m[0]+mw*.4)} ${n1(m[1]+rp*.04)} ${n1(m[0]+mw)} ${n1(m[1]-rp*.07)}" ${mo}/>`;
      else if(E.m==='o'||E.m==='O') head+=`<path d="${disc([m[0],m[1]+rp*.02],mw*(E.m==='O'?.55:.36),rp*(E.m==='O'?.16:.09))}" fill="${paper}" opacity="${vis}"/>`;
      else if(!acc.mus) head+=`<path d="M${n1(m[0]-mw*.7)} ${n1(m[1])}L${n1(m[0]+mw*.7)} ${n1(m[1])}" ${mo}/>`; }
    if(hat) head+=hatSvg(typeof hat==='string'?{kind:hat}:hat,hc,Rh,HR,pj,lw,ink);
    parts.push([dep(hc)-.05,head]);
    parts.sort((a,b)=>b[0]-a[0]);
    const g=parts.map(p=>p[1]).join('');
    if(!halo) return `<g>${g}</g>`;
    const id='shalo'+(++UID);
    return `<defs><filter id="${id}" x="-20%" y="-10%" width="140%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="${halo.r??3}" result="d"/>`
      +`<feGaussianBlur in="d" stdDeviation="${n1((halo.r??3)*1.2)}" result="b"/><feFlood flood-color="${halo.col||'#f6cf93'}" flood-opacity="${halo.a??.75}"/>`
      +`<feComposite in2="b" operator="in" result="h"/><feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${id})">${g}</g>`; }

  function hatSvg(o,hc,Rh,HR,pj,lw,ink){ const H={...(HATS[o.kind]||HATS.campaign),...o}, up=V.col(Rh,2), side=V.col(Rh,0), fwd=V.col(Rh,1), N=40, out=[];
    const ring=(r,h,dent=0,sp=0)=>{ const Q=[]; for(let i=0;i<N;i++){ const a=i/N*2*Math.PI, k=(1-dent*Math.pow(Math.abs(Math.cos(2*a)),3))*(sp?1+.25*Math.max(0,Math.cos(a*5)):1);
      Q.push(pj(V.add(V.add(hc,V.mul(up,h)),V.mul(V.add(V.mul(side,Math.cos(a)),V.mul(fwd,Math.sin(a))),r*k)))); } return Q; };
    const hw=Math.max(1.6,lw*.35); let s='';
    if(H.brim>0){ const B=ring(HR*H.brim,HR*.55); s+=`<path d="${pathOf(B)}" fill="${H.col}" stroke="${ink}" stroke-width="${n1(hw)}" stroke-linejoin="round"/>`; }
    if(H.visor){ const V2=[]; for(let i=0;i<=12;i++){ const a=-Math.PI/2+i/12*Math.PI; V2.push(pj(V.add(V.add(hc,V.mul(up,HR*.5)),V.add(V.mul(fwd,HR*(1+.5*Math.cos(a)) ),V.mul(side,HR*.75*Math.sin(a)))))); }
      s+=`<path d="${pathOf(V2)}" fill="${H.band}" stroke="${ink}" stroke-width="${n1(hw)}"/>`; }
    const base=ring(HR*H.b0,HR*.55), top=H.dome?ring(HR*H.t0,HR*(.55+H.h*.75)).concat(ring(HR*H.t0*.4,HR*(.55+H.h))):ring(HR*H.t0,HR*(.55+H.h),H.dent,H.spikes);
    const C=H.spikes?ring(HR*H.b0,HR*.55).concat(ring(HR*H.t0,HR*(.55+H.h),0,1)):hull(base.concat(top));
    s+=`<path d="${pathOf(H.spikes?hull(C):C)}" fill="${H.col}" stroke="${ink}" stroke-width="${n1(hw)}" stroke-linejoin="round"/>`;
    const band=hull(ring(HR*H.b0*1.01,HR*.58).concat(ring(HR*H.b0*1.0,HR*(.58+.22))));
    s+=`<path d="${pathOf(band)}" fill="${H.band}"/>`;
    return s; }

  /* metres travelled per stride (u=1) for planted feet; measured by tools in x6/brief.md */
  const st={walk:1.07,run:2.49};
  return {draw,EXS,HATS,YAW,ribbon,stride:st,walkX:u=>u*st.walk,runX:u=>u*st.run};
})();
function stick(pose,o){ DBG.sticks=(DBG.sticks||0)+1; return STICK.draw(pose,o); }
