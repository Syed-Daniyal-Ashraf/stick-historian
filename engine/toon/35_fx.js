/* ---------- Drawn effects: lightning, ink burst, smoke (Stage B 2026-12-01) ----------
   Ported from op/bolt.py, op/fx_ink.py and op/fx_break.py in github.com/ChetasLua/don-film (used with the author's permission;
   see THIRD_PARTY.md). Each function returns SVG for the world or screen; pure functions of their inputs (seeded hashes only).

   FX.strike(x,y,age,{seed,w,from,rim,glow})  a bolt from the top of the frame (or from:[x,y]) to x,y. age = seconds since it landed
                                              (draw from age -0.05: it grows in 2 frames, burns ~0.25 s, then breaks into shards).
   FX.flash(age,{a})                          the sky lighting up: a full-frame rect whose opacity peaks at a (default .45) and decays.
                                              ONE per strike, strikes >= 0.4 s apart: CLAUDE.md keeps full-frame light swings < 3 a second.
   FX.bolt(p0,p1,{seed,w,jag,n,kids,depth,t,frag,rim,core,glow})  the drawing itself; t 0..1 grows it, frag 0..1 breaks it up.
   FX.inkBurst(x,y,r,t,{seed,col,n,drops})    thrown ink: body, bulbed rays, satellites and dry scratches. t 0..1 (snaps out by ~.45).
                                              r ~1500 at t=1 covers the frame: a transition into black or into a paper card.
   FX.smoke(x,y,age,size,{seed,life,rise,drift,pal,lw})   one drawn billow (cauliflower lobes, ink silhouette, lit side, shadow side)
                                              that swells, rolls outward and thins over `life` seconds. pal: FX.SMOKE | FX.DUST | FX.LIGHT.
   FX.puff(x,y,r,seed,rot)                    one scalloped lobe polygon (points), for your own clouds and dust. */
const FX=(()=>{
  const h1=(...k)=>{ let n=2166136261>>>0; for(const q of k){ n=Math.imul((n^((q|0)>>>0))>>>0,16777619)>>>0; }
    n^=n>>>15; n=Math.imul(n,2246822519)>>>0; n^=n>>>13; n=Math.imul(n,3266489917)>>>0; n^=n>>>16; return (n&0xffffff)/16777216; };
  const rnd=(...k)=>{ let s=Math.floor(h1(...k)*4294967296)>>>0; return ()=>{ s=(s+0x6D2B79F5)>>>0; let t=s; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; };
  const bms=(u,big=.18,med=.34)=>u<big?.85+.3*(u/big):u<big+med?.45+.25*(u-big)/med:.16+.2*(u-big-med)/(1-big-med);
  const pathOf=(Q,close=true)=>Q.length?'M'+Q.map(p=>N(p[0])+' '+N(p[1])).join('L')+(close?'Z':''):'';
  /* ---- lightning */
  function zig(p0,p1,seed,jag,n,sub){ const r=rnd(seed,5), d=[p1[0]-p0[0],p1[1]-p0[1]], L=Math.hypot(d[0],d[1])+1e-6, nr=[-d[1]/L,d[0]/L];
    let us=[]; for(let i=1;i<n;i++) us.push(Math.min(.97,Math.max(.03,(i+(r()*.72-.36))/n))); us.sort((a,b)=>a-b);
    let P=[p0]; us.forEach((a,i)=>{ const sg=(i%2?1:-1)*[1,1,1,-.4][Math.floor(r()*4)], m=L*jag*sg*(.25+.75*r())*(1-.25*Math.abs(2*a-1)); P.push([p0[0]+d[0]*a+nr[0]*m,p0[1]+d[1]*a+nr[1]*m]); }); P.push(p1);
    for(let s=0;s<sub-1;s++){ const Q=[P[0]]; for(let i=0;i<P.length-1;i++){ const a=P[i], b=P[i+1], e=[b[0]-a[0],b[1]-a[1]], l=Math.hypot(e[0],e[1])+1e-6, k=.3+.4*r(), o=(r()+r()+r()-1.5)*.26*l;
        Q.push([a[0]+e[0]*k-e[1]/l*o,a[1]+e[1]*k+e[0]/l*o],b); } P=Q; }
    return P; }
  function make(p0,p1,w,seed,jag,n,kids,depth,sub,spread){ const r=rnd(seed,9), P=zig(p0,p1,seed,jag,n,sub), m=P.length;
    const Wd=P.map((_,i)=>{ const t=i/(m-1); return i===m-1?0:w*(.55+.65*r())*Math.min(1,.25+t*5)*(1-.62*t); }); let out=[[P,Wd]];
    if(depth>0){ const th=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]), L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);
      for(let i=0;i<kids;i++){ const k=1+Math.floor(r()*Math.max(1,m-3)), a=th+(r()<.5?-1:1)*(.35+.65*r())*spread, l=L*(.14+.28*r())*(1-.5*k/(m-1));
        out=out.concat(make(P[k],[P[k][0]+l*Math.cos(a),P[k][1]+l*Math.sin(a)],Math.max(1,Wd[k]*.62),seed*13+i+1,jag*1.15,Math.max(3,Math.floor(n*.6)),Math.max(1,kids>>1),depth-1,sub,spread)); } }
    return out; }
  function cut(segs,t,frag,seed){ const out=[];
    segs.forEach(([P,Wd],q)=>{ if(t<1){ const d=[0]; for(let i=1;i<P.length;i++) d.push(d[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
        const s=d[d.length-1]*(q===0?t:Math.max(0,t*1.5-.5)); if(s<4) return; let k=d.findIndex(v=>v>=s); if(k<1) k=1;
        const f=(s-d[k-1])/Math.max(1e-6,d[k]-d[k-1]), e=[P[k-1][0]+(P[k][0]-P[k-1][0])*f,P[k-1][1]+(P[k][1]-P[k-1][1])*f]; P=P.slice(0,k).concat([e]); Wd=Wd.slice(0,k).concat([0]); }
      if(frag<=0){ out.push([P,Wd]); return; }
      for(let i=0;i<P.length-1;){ const e=Math.min(P.length-1,i+1+Math.floor(2*h1(seed,q,i)));
        if(h1(seed,q,i,3)>frag){ const w=Wd.slice(i,e+1).map(v=>v*(1-.5*frag)); w[0]*=.2; w[w.length-1]=0; out.push([P.slice(i,e+1),w]); } i=e; } });
    return out; }
  function poly([P,Wd],grow){ const n=P.length; if(n<2) return [];
    const T=[]; for(let i=0;i<n-1;i++){ const dx=P[i+1][0]-P[i][0], dy=P[i+1][1]-P[i][1], l=Math.hypot(dx,dy)+1e-9; T.push([dx/l,dy/l]); }
    const Nn=T.map(t=>[-t[1],t[0]]), A=[], a=[], b=[];
    for(let i=0;i<n;i++){ let v=i===0?Nn[0]:i===n-1?Nn[n-2]:[Nn[i-1][0]+Nn[i][0],Nn[i-1][1]+Nn[i][1]]; const l=Math.hypot(v[0],v[1])+1e-6; v=[v[0]/l,v[1]/l];
      const c=(i>0&&i<n-1)?1/Math.min(1,Math.max(.42,v[0]*Nn[i][0]+v[1]*Nn[i][1])):1, hw=(Wd[i]*.5+grow*(Wd[i]>0?1:.15))*c;
      a.push([P[i][0]+v[0]*hw,P[i][1]+v[1]*hw]); b.push([P[i][0]-v[0]*hw,P[i][1]-v[1]*hw]); }
    return [[P[0][0]-T[0][0]*grow*1.5,P[0][1]-T[0][1]*grow*1.5],...a,[P[n-1][0]+T[n-2][0]*grow*2.2,P[n-1][1]+T[n-2][1]*grow*2.2],...b.reverse()]; }
  function bolt(p0,p1,{seed=0,w=14,jag=.17,n=8,kids=6,depth=2,sub=2,spread=.75,t=1,frag=0,rim='#a99cff',core='#ffffff',glow=1}={}){
    const segs=cut(make(p0,p1,w,seed,jag,n,kids,depth,sub,spread),t,frag,seed); if(!segs.length) return '';
    const id='bglow'+(++UID); let rimD='', coreD='';
    for(const s of segs){ const mx=Math.max(...s[1]); rimD+=pathOf(poly(s,3.6*Math.min(1,mx/8))); coreD+=pathOf(poly([s[0],s[1].map(v=>v*.85)],0)); }
    return (glow>0?`<defs><filter id="${id}" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="${N(w*1.6)}"/></filter></defs>`
      +`<path d="${rimD}" fill="${rim}" opacity="${N(.85*glow*100)/100}" filter="url(#${id})"/>`:'')+`<path d="${rimD}" fill="${rim}"/><path d="${coreD}" fill="${core}"/>`; }
  function strike(x,y,age,{seed=1,w=15,from=null,rim='#a99cff',glow=1,life=.28}={}){
    if(age<-.07||age>life+.25) return ''; const p0=from||[x+(h1(seed,2)-.5)*360,-80];
    const t=Math.min(1,(age+.07)/.07), fr=Math.max(0,Math.min(.85,(age-life)/.25));
    return bolt(p0,[x,y],{seed,w:w*(age<.04?1.2:.85),t,frag:fr,rim,glow:glow*(1-fr)}); }
  const flash=(age,{a=.45,col='#eef0ff'}={})=>age<0||age>.6?'':`<rect x="-200" y="-200" width="1480" height="2320" fill="${col}" opacity="${N(a*Math.exp(-age/.12)*100)/100}"/>`;
  /* ---- ink burst */
  const nz=(x,y,seed)=>{ const xi=Math.floor(x), yi=Math.floor(y), fx=x-xi, fy=y-yi, s=v=>v*v*(3-2*v), h=(a,b)=>h1(seed,a+977,b+311)*2-1;
    const a=h(xi,yi), b=h(xi+1,yi), c=h(xi,yi+1), d=h(xi+1,yi+1), u=s(fx), v=s(fy); return (a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v; };
  function inkBurst(x,y,r,t,{seed=0,col='#0c0a0d',n=26,drops=40,core=.34}={}){ const e=1-Math.pow(1-Math.min(1,t*2.2),3); let d='';
    const body=[]; for(let i=0;i<90;i++){ const a=i/90*2*Math.PI, rr=r*core*(.5+.5*e)*(.72+.16*nz(Math.cos(a)*1.8+5,Math.sin(a)*1.8+5,seed)+.10*nz(Math.cos(a)*6+9,Math.sin(a)*6+9,seed+1)); body.push([x+Math.cos(a)*rr,y+Math.sin(a)*rr]); } d+=pathOf(body);
    for(let i=0;i<n;i++){ const a=(i+.8*(h1(seed,i,1)-.5))/n*2*Math.PI, z=bms(h1(seed,i,2),.2,.3), l=r*(core+(1-core)*z*e), w=r*(.030+.045*h1(seed,i,3)), dv=[Math.cos(a),Math.sin(a)], m=[-dv[1],dv[0]], q=r*core*.45, bow=r*.05*(h1(seed,i,7)-.5);
      const L=[], R=[]; let tip;
      for(let k=0;k<16;k++){ const v=k/15, hw=w*Math.pow(1-v,1.6)+w*.10, cx=dv[0]*(q+(l-q)*v)+m[0]*bow*v*v, cy=dv[1]*(q+(l-q)*v)+m[1]*bow*v*v; L.push([x+cx+m[0]*hw,y+cy+m[1]*hw]); R.push([x+cx-m[0]*hw,y+cy-m[1]*hw]); tip=[x+cx,y+cy]; }
      d+=pathOf(L.concat(R.reverse())); const bl=w*(.16+.42*h1(seed,i,5)), st=1+.9*h1(seed,i,6), Q=[];
      for(let k=0;k<14;k++){ const th=k/14*2*Math.PI; Q.push([tip[0]+dv[0]*Math.cos(th)*bl*st+m[0]*Math.sin(th)*bl*(1+.12*Math.sin(th*3+i)),tip[1]+dv[1]*Math.cos(th)*bl*st+m[1]*Math.sin(th)*bl*(1+.12*Math.sin(th*3+i))]); } d+=pathOf(Q); }
    for(let i=0;i<drops;i++){ const a=h1(seed,i,21)*2*Math.PI, dd=r*(.5+1.1*Math.pow(h1(seed,i,22),.7))*e, s=r*.05*Math.pow(h1(seed,i,23),3)+1, st=1+1.8*h1(seed,i,24), c=Math.cos(a), q=Math.sin(a), Q=[];
      for(let k=0;k<10;k++){ const th=k/10*2*Math.PI, px=Math.cos(th)*s*st*(1+.2*Math.sin(th*3+i)), py=Math.sin(th)*s; Q.push([px*c-py*q+x+c*dd,px*q+py*c+y+q*dd]); } d+=pathOf(Q); }
    let g=`<path d="${d}" fill="${col}"/>`;
    for(let i=0;i<18;i++){ const a=h1(seed,i,31)*2*Math.PI, d0=r*(.4+.4*h1(seed,i,32)), d1=d0+r*(.2+.6*h1(seed,i,33))*e, c=Math.cos(a), q=Math.sin(a);
      g+=`<path d="M${N(x+c*d0)} ${N(y+q*d0)}L${N(x+c*d1)} ${N(y+q*d1)}" stroke="${col}" stroke-width="${N(r*.006+.8)}" stroke-linecap="round" opacity=".9"/>`; }
    return g; }
  /* ---- smoke */
  const SMOKE={lit:'#c4bccb',mid:'#8d849a',dark:'#544c60',ink:'#1a1520'}, DUST={lit:'#e6dccd',mid:'#b7a692',dark:'#7c6a62',ink:'#3a2e30'}, LIGHT={lit:'#ffffff',mid:'#e3e0ea',dark:'#b7b2c4',ink:'#4a4458'};
  function puff(x,y,r,seed,rot=0,bumps=7,amp=.12,n=34){ const ph=h1(seed,1)*2*Math.PI, Q=[];
    for(let i=0;i<n;i++){ const a=i/n*2*Math.PI, q=Math.pow(Math.abs(Math.sin((a+rot)*bumps*.5+ph)),.65), rad=r*(1-amp*.7+amp*q*1.25+.06*Math.sin(a*2+rot+ph*2)+.03*Math.sin(a*3-rot)); Q.push([x+Math.cos(a)*rad,y+Math.sin(a)*rad]); }
    return Q; }
  function billow(t,x,y,size,{seed=0,n=9,rise=.9,spread=1,life=2,roll=1.2,drift=0,sub=5}={}){ if(t<0||t>life) return [];
    const g=1-Math.exp(-4.2*t/life*1.2), q=t/life, cx=x+drift*t, cy=y-rise*size*(1-Math.exp(-1.6*q))*1.2, shr=1-.55*Math.pow(Math.max(0,(q-.45)/.55),1.3), out=[];
    for(let i=0;i<n;i++){ const a=i*2.399+h1(seed,i,1), z=bms(h1(seed,i,2),.26,.34), ro=size*(.12+.58*g*(.45+.7*h1(seed,i,3))*(1.15-.45*z))*spread, sg=Math.cos(a)>0?1:-1, a2=a+sg*roll*q*(1-.3*z);
      const px=cx+Math.cos(a2)*ro*1.15, py=cy+Math.sin(a2)*ro*.72-size*.10*q*z, rr=size*(.12+.50*z)*(.35+.65*g)*shr;
      out.push([px,py,rr,seed*91+i,sg*roll*2.2*q+i,Math.max(0,(q-.35)/.65)]);
      const ns=z>.7?sub:(z>.4&&h1(seed,i,12)<.6?sub>>1:0);
      for(let j=0;j<ns;j++){ const b=a2+(j-sub/2)*.55+sg*roll*q*1.5, s2=rr*(.12+.42*Math.pow(h1(seed,i,j,5),1.6)); out.push([px+Math.cos(b)*rr*.88,py+Math.sin(b)*rr*.88,s2*shr,seed*91+i*13+j+7,sg*roll*3*q+j,Math.max(0,(q-.3)/.7)]); } }
    return out.sort((A,B)=>(A[1]-A[2]*.4+40*h1(A[3]|0,9))-(B[1]-B[2]*.4+40*h1(B[3]|0,9))); }
  function smoke(x,y,age,size,{seed=0,life=1.8,rise=1.2,drift=0,pal=SMOKE,lw=2.4,light=[-.55,-.83]}={}){
    const L=billow(age,x,y,size,{seed,life,rise,drift}).filter(p=>p[2]>=2.5); if(!L.length) return '';
    const fade=1-Math.max(0,(age/life-.6)/.4); let ink='', mid='', lit='', dark='';
    for(const [px,py,r,s,rot,er] of L){ const k=1-.35*er, Q=puff(px,py,r*k,s,rot);
      ink+=pathOf(Q); mid+=pathOf(Q);
      lit+=pathOf(puff(px+light[0]*r*.34,py+light[1]*r*.34,r*k*.6,s+1,rot));
      dark+=pathOf(puff(px-light[0]*r*.42,py-light[1]*r*.42,r*k*.7,s+2,rot)); }
    const cid='smk'+(++UID);
    return `<g opacity="${N(fade*100)/100}"><path d="${ink}" fill="${pal.ink}" stroke="${pal.ink}" stroke-width="${N(lw*2)}" stroke-linejoin="round"/>`
      +`<clipPath id="${cid}"><path d="${mid}"/></clipPath><path d="${mid}" fill="${pal.mid}"/><g clip-path="url(#${cid})"><path d="${lit}" fill="${pal.lit}"/><path d="${dark}" fill="${pal.dark}" opacity=".85"/></g></g>`; }
  return {h1,bolt,strike,flash,inkBurst,puff,billow,smoke,SMOKE,DUST,LIGHT};
})();
