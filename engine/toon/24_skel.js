/* ---------- 3-D skeleton, pose library and cycles, driving the toon rig (Stage B 2026-12-01) ----------
   Ported from op/fig_pose.py in github.com/ChetasLua/don-film (used with the author's permission; see THIRD_PARTY.md).
   A posed 3-D skeleton (metres; x = character's right, y = forward, z = up) with two-bone IK, about 40 action key poses,
   walk / sprint cycles, held-and-eased sequences and idle breathing. skelToon() reads the skeleton from the side and turns it into
   the toon rig's own pose fields (lean, tilt, hx, hy, hF, hB, fF, fB, handF, handB), so faces, costumes, brush ink and act() all still apply.

   toon('cop',x,y,s,1, skelToon('punch_hit',{expr:'angry'}), t)          a library pose (names: SKEL.names())
   toon(..., skelToon(SKEL.sprint(u*1.6)), t)                             a sprint cycle, u in strides (1 stride = two steps)
   toon(..., skelToon(SKEL.walk(u)), t)   SKEL.seq(u,[[0,'guard'],[.4,'punch_wind','snap'],[.6,'punch_hit','out'],[1,'punch_follow']])
   skelToon(SKEL.idle('guard',t))  breath and weight on a held pose.   SKEL.P('kneel',{hed:[30,0,0]}) a variant of a library pose.
   SKEL.mix(a,b,k) joint-space in-between (hands travel on arcs round the shoulder), SKEL.add(p,{root:[0,0,.05]}), SKEL.mirror(p).
   Feed the result to act()/tween() like any full() pose. Pure functions of their inputs: deterministic, renderAt stays random-access.
   Mapping: the rig's limbs are longer than a person's, so each limb is scaled about its own root (arms about the shoulder, legs about
   the ground under the hip); the character's RIGHT side is the rig's front (F) side when it faces +x. Reach is checked by verify.js as usual. */
const SKEL=(()=>{
  const D2R=Math.PI/180;
  const v3=(x,y,z)=>[x,y,z], add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
    mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], len=a=>Math.hypot(a[0],a[1],a[2]),
    unit=a=>{ const n=len(a)+1e-12; return [a[0]/n,a[1]/n,a[2]/n]; }, cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const mm=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])), mv=(A,v)=>A.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
  const Rx=a=>{ const c=Math.cos(a),s=Math.sin(a); return [[1,0,0],[0,c,-s],[0,s,c]]; }, Ry=a=>{ const c=Math.cos(a),s=Math.sin(a); return [[c,0,s],[0,1,0],[-s,0,c]]; },
    Rz=a=>{ const c=Math.cos(a),s=Math.sin(a); return [[c,-s,0],[s,c,0],[0,0,1]]; };
  const euler=p=>mm(mm(Rz(p[2]*D2R),Rx(-p[0]*D2R)),Ry(p[1]*D2R));            // (pitch fwd+, roll right+, yaw left+) degrees
  const BODY={H:1.73,heads:7.1,sw:.098,hw:.045,arm:.168,fore:.147,hand:.112,hipz:.525,kneez:.285,ankz:.043,waistz:.612,chestz:.695,neckz:.828,shz:.787,headz:.868,leg:1,arml:1};
  const STAND={root:[0,0,0],pel:[0,0,0],wst:[0,0,0],cst:[0,0,0],nck:[4,0,0],hed:[-2,0,0],cL:[0,0],cR:[0,0],
    hL:[.13,.08,-.975],hR:[.13,.08,-.975],eL:[.3,-1,-.1],eR:[.3,-1,-.1],wL:[0,8,0],wR:[0,8,0],gL:'relax',gR:'relax',
    fL:[.055,0,.043],fR:[.055,0,.043],kL:[.12,1,0],kR:[.12,1,0],tL:[12,0,0],tR:[12,0,0],sL:1,sR:1,lead:'chest'};
  const POSES={};
  const P=(base,kw)=>{ if(base&&typeof base==='object'&&!kw){ kw=base; base=null; } return {...(base==null?STAND:(typeof base==='string'?POSES[base]:base)),...(kw||{})}; };
  const g=(p,k)=>p[k]!==undefined?p[k]:STAND[k];
  function mirror(p){ const q={...p};
    for(const k of Object.keys(p)) if((k.endsWith('L')||k.endsWith('R'))&&'hewgfktsc'.includes(k.slice(0,-1))&&k.length===2) q[k[0]+(k[1]==='L'?'R':'L')]=p[k];
    for(const k of ['pel','wst','cst','nck','hed']){ const a=g(p,k); q[k]=[a[0],-a[1],-a[2]]; }
    const r=g(p,'root'); q.root=[-r[0],r[1],r[2]]; return q; }
  function toRoot(p){ if(g(p,'lead')==='root') return p; const Rc=mm(mm(euler(g(p,'pel')),euler(g(p,'wst'))),euler(g(p,'cst'))), q={...p,lead:'root'};
    for(const [s,sg] of [['L',-1],['R',1]]) for(const k of ['h','e']){ const v=g(p,k+s), m=[sg*v[0],v[1],v[2]], w=mv(Rc,m); q[k+s]=[sg*w[0],w[1],w[2]]; }
    return q; }
  function mixPose(a,b,t){ if(t<=0) return a; if(t>=1) return b;
    if(g(a,'lead')!==g(b,'lead')){ a=toRoot(a); b=toRoot(b); } const o={};
    for(const k of Object.keys(STAND)){ const va=g(a,k), vb=g(b,k);
      if(typeof STAND[k]==='string'){ o[k]=t<.5?va:vb; continue; }
      if(typeof STAND[k]==='number'){ o[k]=va+(vb-va)*t; continue; }
      if(k==='hL'||k==='hR'){ const la=len(va), lb=len(vb), u=mul(va,1/(la+1e-9)), w=mul(vb,1/(lb+1e-9)), om=Math.acos(Math.max(-1,Math.min(1,dot(u,w))));
        let d; if(om>1e-3&&om<Math.PI-.05) d=add(mul(u,Math.sin((1-t)*om)/Math.sin(om)),mul(w,Math.sin(t*om)/Math.sin(om))); else d=add(mul(u,1-t),mul(w,t));
        o[k]=mul(d,la*(1-t)+lb*t); }
      else if(k==='eL'||k==='eR'||k==='kL'||k==='kR') o[k]=unit(add(mul(unit(va),1-t),mul(unit(vb),t)));
      else o[k]=va.map((x,i)=>x+(vb[i]-x)*t); }
    return o; }
  function addPose(a,d){ const o={...a}; for(const k of Object.keys(d)){ const v=g(a,k); o[k]=Array.isArray(v)?v.map((x,i)=>x+d[k][i]):v+d[k]; } return o; }
  function twoBone(a,t,pole,l1,l2){ let d=sub(t,a), D=len(d); const m=l1+l2;
    if(D>m*.998){ d=mul(d,m*.998/D); D=m*.998; } D=Math.max(D,Math.abs(l1-l2)*1.02+1e-4); d=unit(d);
    const x=(l1*l1-l2*l2+D*D)/(2*D), h=Math.sqrt(Math.max(l1*l1-x*x,0)); let p=sub(pole,mul(d,dot(pole,d)));
    if(len(p)<1e-4) p=cross(d,[.3,.9,.1]); p=unit(p); return [add(add(a,mul(d,x)),mul(p,h)),add(a,mul(d,D))]; }
  /* joint positions for one pose (heading 0, feet frame at the origin) */
  function skel(pose,body){ const b={...BODY,...(body||{})}, H=b.H, r=g(pose,'root'), J={};
    const pel=[r[0]*H,r[1]*H,(b.hipz+.02+r[2])*H]; J.pel=pel;
    const Rp=euler(g(pose,'pel')), Rw=mm(Rp,euler(g(pose,'wst'))), Rc=mm(Rw,euler(g(pose,'cst'))), Rn=mm(Rc,euler(g(pose,'nck'))), Rh=mm(Rn,euler(g(pose,'hed')));
    const z0=b.hipz+.02; J.waist=add(pel,mv(Rp,[0,0,(b.waistz-z0)*H])); J.chest=add(J.waist,mv(Rw,[0,.004*H,(b.chestz-b.waistz)*H]));
    J.neck=add(J.chest,mv(Rc,[0,-.012*H,(b.neckz-b.chestz)*H])); J.headb=add(J.neck,mv(Rn,[0,.010*H,(b.headz-b.neckz)*H]));
    J.Rh=Rh; J.Rc=Rc; J.sh={}; J.el={}; J.wr={}; J.hip={}; J.kn={}; J.an={}; J.grip={};
    for(const [s,sg] of [['L',-1],['R',1]]){ const out=v=>[sg*v[0],v[1],v[2]];
      const la=b.arm*H*b.arml, lf=b.fore*H*b.arml, st=+(pose['s'+s]??1), A=la+lf, Rs=g(pose,'lead')==='chest'?Rc:[[1,0,0],[0,1,0],[0,0,1]];
      const tgt=mul(out(g(pose,'h'+s)),A); let base=add(J.chest,mv(Rc,[sg*b.sw*H,-.006*H,(b.shz-b.chestz)*H]));
      const RcT=[[Rc[0][0],Rc[1][0],Rc[2][0]],[Rc[0][1],Rc[1][1],Rc[2][1]],[Rc[0][2],Rc[1][2],Rc[2][2]]];
      const dc=unit(mv(RcT,mv(Rs,tgt))), up=Math.max(0,dc[2]+.25), fw=dc[1], ac=-dc[0]*sg, c=g(pose,'c'+s);
      base=add(base,mv(Rc,[-sg*(.020*up+.016*Math.max(0,ac)+.010*Math.max(0,fw))*H,(.026*Math.max(fw,-.5)+.012*Math.max(0,ac))*H+c[1]*.01,(.036*up-.006*Math.max(0,-dc[2]-.8))*H+c[0]*.01]));
      J.sh[s]=base; const [el,wr]=twoBone(base,add(base,mul(mv(Rs,tgt),st)),mv(Rs,out(g(pose,'e'+s))),la*st,lf*st); J.el[s]=el; J.wr[s]=wr; J.grip[s]=g(pose,'g'+s);
      const lt=(b.hipz-b.kneez)*H*b.leg, ls=(b.kneez-b.ankz)*H*b.leg, hip=add(pel,mv(Rp,[sg*b.hw*H,0,-.02*H])); J.hip[s]=hip;
      const [kn,an]=twoBone(hip,mul(out(g(pose,'f'+s)),H),out(g(pose,'k'+s)),lt,ls); J.kn[s]=kn; J.an[s]=an; }
    const hh=H/b.heads; J.head=add(J.headb,mv(Rh,[0,.012*H,(1-hh/H/2-b.headz)*H])); J.Rp=Rp; J.toe={};
    for(const [s,sg] of [['L',-1],['R',1]]){ const tt=g(pose,'t'+s), Rt=mm(Rz(-sg*tt[0]*D2R),Rx(tt[1]*D2R)); J.toe[s]=add(J.an[s],mv(Rt,[0,.16,-.03])); }
    J.H=H; J.ank0=b.ankz*H; return J; }
  /* ---- side view -> toon rig fields */
  const HAND={fist:'fist',flat:'flat',hold:'hold',two:'point',splay:'open',claw:'open',relax:'open',soft:'open'};
  const KL=122/((BODY.hipz+.02-BODY.ankz)*BODY.H), KA=112/((BODY.arm+BODY.fore)*BODY.H);   // rig units per metre: legs, arms
  function toToon(pose,extra){ if(typeof pose==='string') pose=POSES[pose]; const J=skel(pose), y0=J.ank0;
    const S2=p=>[p[1],-(p[2]-y0)];                                   // side view: forward -> +x, up -> -y, ground at 0
    const hip=S2(J.pel).map(v=>v*KL), tv=sub(J.neck,J.pel), lean=Math.atan2(tv[1],tv[2])/D2R;
    const hu=[J.Rh[0][2],J.Rh[1][2],J.Rh[2][2]], tilt=Math.atan2(hu[1],hu[2])/D2R-lean;
    const U=[Math.sin(lean*D2R),-Math.cos(lean*D2R)], Nn=[-U[1],U[0]], sh=[hip[0]+U[0]*100+Nn[0]*2,hip[1]+U[1]*100+Nn[1]*2];
    const hand=s=>{ const d=sub(J.wr[s],J.sh[s]); return [N(sh[0]+d[1]*KA),N(sh[1]-d[2]*KA)]; };
    const foot=s=>[N(J.an[s][1]*KL),N(Math.min(0,-(J.an[s][2]-y0)*KL))];
    return full({lean:N(lean),tilt:N(Math.max(-40,Math.min(40,tilt))),hx:N(hip[0]),hy:N(hip[1]+122),hF:hand('R'),hB:hand('L'),fF:foot('R'),fB:foot('L'),
      handF:HAND[J.grip.R]||'open',handB:HAND[J.grip.L]||'open',...(extra||{})}); }
  /* ---- cycles and sequences */
  const cycle=(keys,u)=>{ const n=keys.length, x=((u%1)+1)%1*n, i=Math.floor(x); return mixPose(keys[i%n],keys[(i+1)%n],x-i); };
  const walk=u=>{ const a=POSES.walk_contact, b=POSES.walk_pass; return cycle([a,b,mirror(a),mirror(b)],u); };
  const RUN=['run_contact','run_down','run_push','run_fly'];
  const sprint=u=>{ const k=RUN.map(n=>POSES[n]); return cycle(k.concat(k.map(mirror)),u); };
  const EZ={lin:t=>t,io:t=>t*t*(3-2*t),out:t=>1-Math.pow(1-t,2.4),snap:t=>1-Math.pow(1-t,4),in:t=>Math.pow(t,2.4)};
  function seq(u,keys){ const G=p=>typeof p==='string'?POSES[p]:p; if(u<=keys[0][0]) return G(keys[0][1]);
    for(let i=0;i<keys.length-1;i++){ const [a,pa,ea]=keys[i], [b,pb]=keys[i+1];
      if(u<b){ const e=ea||'io', t=(u-a)/(b-a); if(e==='hold') return G(pa); return mixPose(G(pa),G(pb),EZ[e](t)); } }
    return G(keys[keys.length-1][1]); }
  function idle(p,t,amt=1,seed=0){ p=typeof p==='string'?POSES[p]:p; const s=Math.sin(t*2*Math.PI/2.9+seed)*amt, w=Math.sin(t*2*Math.PI/5.3+1.7*seed)*amt;
    return addPose(p,{cst:[-1.3*s,.3*w,0],wst:[-.5*s,0,.3*w],cL:[.45*s,0],cR:[.45*s,0],hed:[.8*s,.4*w,.5*w],root:[.002*w,0,.0012*s]}); }
  /* ---- the key poses (figure frame; side values written OUTWARD and mirrored) */
  const K=(n,o,base)=>{ POSES[n]=P(base||null,o); };
  K('stand',{});
  K('contra',{root:[.018,0,-.004],pel:[2,5,-6],wst:[0,-5,4],cst:[-2,-4,8],nck:[4,2,-4],hed:[0,3,-6],hL:[.16,.10,-.96],hR:[.18,.02,-.96],fL:[.075,.03,.043],fR:[.055,-.015,.043],tL:[22,0,0],tR:[10,0,0],kL:[.25,1,0]});
  K('pockets',{root:[-.012,0,-.004],pel:[-3,-5,5],wst:[6,4,-3],cst:[6,3,-5],nck:[8,-2,4],hed:[2,-3,4],cL:[1.5,1],cR:[1,1],hL:[.15,.10,-.80],hR:[.14,.12,-.80],eL:[1,-.6,0],eR:[1,-.6,0],wL:[-20,10,0],wR:[-20,10,0],fL:[.05,-.01,.043],fR:[.085,.035,.043],tR:[24,0,0],kR:[.3,1,0]});
  K('headhands',{root:[.012,0,-.004],pel:[-4,4,4],wst:[-4,-3,0],cst:[-5,-2,-2],nck:[2,0,0],hed:[-8,5,6],hL:[.18,-.18,.46],hR:[.18,-.18,.46],eL:[1,.25,.2],eR:[1,.25,.2],gL:'soft',gR:'soft',wL:[40,-10,0],wR:[40,-10,0],fL:[.055,.05,.043],fR:[.06,-.03,.043]});
  K('guard',{root:[0,-.01,-.085],pel:[10,0,-32],wst:[8,0,-6],cst:[10,0,-4],nck:[6,0,18],hed:[-6,0,18],cL:[2,3],cR:[2,2],hL:[.02,.64,.10],hR:[.10,.34,.04],eL:[.75,-.1,-1],eR:[1,-.2,-.8],gL:'fist',gR:'fist',wL:[-10,-6,0],wR:[10,-6,0],fL:[.085,.20,.043],fR:[.13,-.17,.052],kL:[.35,1,0],kR:[.75,.7,0],tL:[8,0,0],tR:[50,-8,0]});
  K('punch_wind',{lead:'root',root:[.02,-.085,-.125],pel:[8,10,-58],wst:[8,8,-20],cst:[6,10,-24],nck:[4,-4,48],hed:[-4,-4,34],cR:[3,-3],cL:[2,3],hL:[-.10,.72,.10],hR:[.10,-.66,.12],eL:[.9,-.2,-.5],eR:[1,-.5,.9],gL:'flat',gR:'fist',wL:[-30,0,0],wR:[-40,-18,0],fL:[.06,.24,.043],fR:[.15,-.20,.050],kL:[.1,1,0],kR:[.9,.5,0],tL:[0,6,0],tR:[68,0,0]});
  K('punch_hit',{lead:'root',root:[-.03,.13,-.150],pel:[20,-6,38],wst:[10,-6,18],cst:[12,-8,20],nck:[-6,4,-38],hed:[-8,4,-34],cR:[4,7],cL:[2,-2],hR:[-.06,1.0,.06],hL:[.34,-.42,-.10],eR:[1,0,-.3],eL:[.5,-1,.2],gR:'fist',gL:'fist',wR:[-80,-4,0],fL:[.11,.30,.043],fR:[.06,-.34,.075],kL:[.15,1,0],kR:[-.1,1,-.3],tL:[6,0,0],tR:[26,-38,38]});
  K('punch_follow',{lead:'root',root:[-.05,.18,-.185],pel:[26,-14,58],wst:[14,-8,24],cst:[16,-10,26],nck:[-6,6,-46],hed:[-6,6,-38],cR:[3,8],hR:[-.66,.66,-.16],hL:[.50,-.62,.10],eR:[.9,.5,.2],eL:[.4,-1,.5],gR:'fist',gL:'fist',wR:[-70,-6,0],fL:[.12,.30,.043],fR:[.05,-.36,.080],kL:[.2,1,0],kR:[0,1,-.3],tL:[6,0,0],tR:[30,-44,42]});
  K('uppercut',{lead:'root',root:[-.01,.07,.01],pel:[-6,-8,30],wst:[-8,-8,12],cst:[-10,-10,14],nck:[-4,4,-24],hed:[-14,4,-16],cR:[8,3],hR:[0,.52,.62],hL:[.40,-.40,-.42],eR:[.8,.6,-1],eL:[.5,-1,-.1],gR:'fist',gL:'fist',wR:[60,-10,0],fL:[.06,.10,.060],fR:[.10,-.20,.090],kL:[.1,1,0],kR:[.2,1,0],tL:[4,-14,16],tR:[16,-52,46]});
  K('kick_wind',{root:[-.03,0,-.03],pel:[-4,-10,20],wst:[6,-4,6],cst:[8,-4,8],nck:[0,2,-14],hed:[-2,2,-12],hL:[.10,.50,.14],hR:[.30,.28,-.10],eL:[.8,0,-1],eR:[1,-.3,-.6],gL:'fist',gR:'fist',fL:[.02,.02,.043],fR:[.22,.08,.30],kL:[.4,1,0],kR:[.8,1,.4],tL:[40,0,0],tR:[20,-50,0]});
  K('kick',{root:[-.055,-.035,-.010],pel:[-18,-46,62],wst:[4,6,-10],cst:[10,12,-22],nck:[4,16,-18],hed:[0,12,-16],cL:[2,2],cR:[1,-3],hL:[.05,.48,.10],hR:[.72,-.42,-.36],eL:[.6,-.2,-1],eR:[.4,-1,.2],gL:'fist',gR:'fist',fL:[.02,-.02,.043],fR:[.06,.50,.685],kL:[.55,1,0],kR:[.9,.2,.3],tL:[70,0,0],tR:[-60,-64,-10]});
  K('leap',{root:[0,0,.20],pel:[16,-6,18],wst:[-6,-4,8],cst:[-14,-6,18],nck:[-10,2,-20],hed:[-12,2,-16],cR:[6,-4],cL:[2,4],hR:[.34,-.46,.52],hL:[.30,.72,.12],eR:[1,-.5,.4],eL:[.6,-.2,-1],gR:'fist',gL:'claw',wR:[10,-16,0],fL:[.07,.20,.40],fR:[.06,-.36,.30],kL:[.2,1,.25],kR:[.12,1,-.5],tL:[4,10,0],tR:[4,-70,-20]});
  K('land',{root:[.015,-.02,-.300],pel:[34,4,-14],wst:[20,2,-6],cst:[16,2,-8],nck:[-24,0,14],hed:[-26,0,14],cL:[2,5],cR:[3,-2],hL:[.10,.74,-.60],hR:[.72,-.34,.26],eL:[.8,-.1,.6],eR:[.5,-1,.2],gL:'claw',gR:'fist',wL:[-60,-30,0],fL:[.10,.13,.043],fR:[.22,-.16,.062],kL:[.5,1,0],kR:[.9,.8,0],tL:[16,0,0],tR:[50,-18,22]});
  K('slide',{root:[.03,-.10,-.330],pel:[-12,12,30],wst:[18,-4,-8],cst:[16,-6,-14],nck:[-4,0,-6],hed:[-4,0,-6],cL:[2,2],hL:[.66,.48,-.08],hR:[.56,-.66,-.40],eL:[.4,-.6,-1],eR:[.5,-1,.4],gL:'splay',gR:'claw',wR:[-30,-40,0],fL:[.12,.36,.043],fR:[.05,.06,.060],kL:[.2,1,0],kR:[1,.4,.1],tL:[6,14,0],tR:[64,-20,10]});
  K('kneel',{root:[0,-.04,-.265],pel:[8,0,0],wst:[16,0,0],cst:[20,0,2],nck:[26,0,0],hed:[18,0,0],hL:[.16,.20,-.84],hR:[.10,.36,-.72],eL:[.6,-1,0],eR:[.8,-.8,0],gL:'relax',gR:'fist',fL:[.085,.18,.043],fR:[.065,-.235,.090],kL:[.25,1,0],kR:[.10,1,-.6],tL:[8,0,0],tR:[0,-72,44]});
  K('knees',{root:[0,-.05,-.380],pel:[2,0,0],wst:[20,0,0],cst:[24,3,2],nck:[30,2,0],hed:[18,3,0],cL:[-1,2],cR:[-1,2],hL:[.18,.20,-.93],hR:[.16,.14,-.96],eL:[.6,-1,0],eR:[.6,-1,0],fL:[.11,-.155,.050],fR:[.10,-.17,.050],kL:[.45,1,-.1],kR:[.35,1,-.1],tL:[4,-84,6],tR:[4,-84,6]});
  K('sit',{root:[0,0,-.085],pel:[-14,0,0],wst:[14,0,0],cst:[16,0,0],nck:[10,0,0],hed:[0,0,0],cL:[2,0],cR:[2,0],hL:[.24,-.10,-.82],hR:[.24,-.10,-.82],eL:[.7,-1,.1],eR:[.7,-1,.1],gL:'hold',gR:'hold',wL:[-50,40,0],wR:[-50,40,0],fL:[.07,.22,.20],fR:[.07,.19,.19],kL:[.2,1,.2],kR:[.2,1,.2],tL:[6,-18,0],tR:[6,-18,0]});
  K('stagger',{root:[.03,-.04,-.075],pel:[-12,8,14],wst:[14,6,10],cst:[24,8,14],nck:[24,6,-4],hed:[14,8,-6],cL:[-1,3],cR:[2,1],hL:[.22,.34,-.82],hR:[-.12,.34,-.46],eL:[.5,-1,0],eR:[1,-.2,-.2],gL:'relax',gR:'claw',fL:[.12,.10,.043],fR:[.075,-.17,.060],kL:[-.2,1,0],kR:[.4,1,0],tL:[-8,0,0],tR:[34,-20,24]});
  K('thrown',{root:[0,-.06,.06],pel:[-34,-10,-8],wst:[20,-6,-8],cst:[26,-8,-10],nck:[22,-10,-4],hed:[16,-12,-4],hL:[.26,.86,.10],hR:[.44,.74,.22],eL:[.8,0,-.6],eR:[.8,0,-.4],gL:'splay',gR:'claw',fL:[.12,.40,.20],fR:[.06,.30,.08],kL:[.4,1,.6],kR:[.3,1,.4],tL:[10,-30,0],tR:[10,-40,0]});
  K('cast',{root:[0,0,-.02],pel:[0,0,8],wst:[2,0,4],cst:[-2,0,4],nck:[4,0,-6],hed:[2,0,-6],hR:[.36,.34,.34],hL:[.18,.06,-.94],eR:[.7,.1,-1],gR:'two',wR:[150,0,0],fL:[.09,.02,.043],fR:[.085,-.03,.043]});
  K('float',{root:[0,0,0],pel:[8,0,0],wst:[-2,0,0],cst:[-8,0,0],nck:[4,0,0],hed:[6,0,0],hL:[.64,.20,-.42],hR:[.64,.20,-.42],eL:[.6,-1,0],eR:[.6,-1,0],gL:'splay',gR:'splay',fL:[.05,-.02,.03],fR:[.05,-.05,.05],kL:[.2,1,0],kR:[.2,1,0],tL:[8,-46,-10],tR:[8,-50,-10]});
  K('hammer_up',{root:[0,0,-.055],pel:[6,-6,-26],wst:[-4,-6,-12],cst:[-8,-8,-22],nck:[0,4,34],hed:[-4,6,22],cR:[6,-2],hR:[.34,-.22,.72],hL:[.16,.70,-.06],eR:[1,.2,.3],eL:[.7,0,-1],gR:'hold',gL:'splay',wR:[10,0,20],fL:[.10,.16,.043],fR:[.16,-.14,.050],kL:[.3,1,0],kR:[.8,.7,0],tL:[8,0,0],tR:[46,-8,0]});
  K('clap',{root:[0,0,-.045],pel:[4,0,0],wst:[-4,0,0],cst:[-8,0,0],nck:[0,0,0],hed:[-8,0,0],cL:[2,4],cR:[2,4],hL:[-.30,.62,.02],hR:[-.30,.62,.02],eL:[1,-.1,-.1],eR:[1,-.1,-.1],gL:'flat',gR:'flat',wL:[-80,0,0],wR:[-80,0,0],fL:[.14,.02,.043],fR:[.14,-.02,.043],kL:[.5,1,0],kR:[.5,1,0],tL:[26,0,0],tR:[26,0,0]});
  K('hulk',{root:[0,-.02,-.06],pel:[24,0,0],wst:[16,0,0],cst:[14,0,0],nck:[-10,0,0],hed:[-10,0,0],cL:[2,4],cR:[2,4],hL:[.34,.40,-.80],hR:[.34,.40,-.80],eL:[1,-.4,.2],eR:[1,-.4,.2],gL:'claw',gR:'claw',fL:[.12,.03,.043],fR:[.12,-.05,.043],kL:[.5,1,0],kR:[.5,1,0],tL:[24,0,0],tR:[24,0,0]});
  K('run_contact',{root:[0,0,-.040],pel:[24,-2,-14],wst:[6,2,10],cst:[4,2,18],nck:[-12,0,-8],hed:[-12,0,-6],cL:[1,5],cR:[3,-4],hL:[-.02,.62,-.02],hR:[.28,-.60,-.18],eL:[.5,-.3,-1],eR:[.35,-1,.45],gL:'fist',gR:'fist',fR:[.035,.30,.050],fL:[.05,-.38,.30],kR:[.05,1,0],kL:[.1,1,-.6],tR:[4,14,0],tL:[4,-86,0]});
  K('run_down',{root:[0,0,-.072],pel:[28,-4,-6],wst:[8,3,6],cst:[6,3,8],nck:[-14,0,-4],hed:[-12,0,-4],cL:[1,2],cR:[2,-1],hL:[.06,.38,-.40],hR:[.24,-.30,-.50],eL:[.5,-.7,-.7],eR:[.4,-1,.1],gL:'fist',gR:'fist',fR:[.03,.12,.043],fL:[.05,-.24,.22],kR:[.05,1,0],kL:[.1,1,-.2],tR:[4,0,0],tL:[4,-76,0]});
  K('run_push',{root:[0,0,0],pel:[26,3,16],wst:[4,-2,-12],cst:[0,-2,-20],nck:[-10,0,8],hed:[-12,0,8],cL:[3,-4],cR:[1,5],hL:[.28,-.56,-.16],hR:[-.02,.64,.04],eL:[.35,-1,.4],eR:[.5,-.3,-1],gL:'fist',gR:'fist',fR:[.03,-.36,.105],fL:[.045,.26,.33],kR:[.08,1,-.2],kL:[.1,1,.35],tR:[6,-56,46],tL:[4,6,0]});
  K('run_fly',{root:[0,0,.030],pel:[22,1,18],wst:[4,0,-12],cst:[0,0,-22],nck:[-10,0,8],hed:[-10,0,8],cL:[3,-5],cR:[1,6],hL:[.32,-.62,-.06],hR:[-.04,.66,.12],eL:[.35,-1,.5],eR:[.5,-.2,-1],gL:'fist',gR:'fist',fR:[.05,-.46,.26],fL:[.045,.34,.22],kR:[.1,1,-.5],kL:[.1,1,.3],tR:[4,-78,0],tL:[4,10,0]});
  K('walk_contact',{root:[0,0,-.012],pel:[2,-1,-7],wst:[0,1,4],cst:[-2,1,8],nck:[4,0,-3],hed:[0,0,-2],hL:[.12,.34,-.91],hR:[.16,-.22,-.95],fR:[.035,.155,.050],fL:[.035,-.165,.075],kR:[.08,1,0],kL:[.08,1,0],tR:[8,16,0],tL:[8,-34,30]});
  K('walk_pass',{root:[.010,0,.008],pel:[2,3,0],wst:[0,-2,0],cst:[-2,-2,0],nck:[4,0,0],hed:[0,0,0],hL:[.14,.08,-.97],hR:[.14,.04,-.97],fR:[.025,0,.043],fL:[.035,.035,.105],kR:[.08,1,0],kL:[.10,1,.1],tR:[8,0,0],tL:[8,-28,0]});
  K('dive_punch',{lead:'root',root:[0,.06,.22],pel:[40,-10,34],wst:[10,-6,18],cst:[8,-8,22],nck:[-18,4,-38],hed:[-14,4,-30],cR:[5,8],cL:[3,-2],hR:[-.04,.95,-.26],hL:[.50,-.62,.42],eR:[1,0,.5],eL:[.6,-.6,1],gR:'fist',gL:'fist',wR:[-80,-4,0],fL:[.10,.26,.46],fR:[.05,-.46,.40],kL:[.5,1,.5],kR:[.2,1,-.6],tL:[10,-24,0],tR:[6,-80,-12]});
  K('block_back',{lead:'root',root:[.02,-.13,-.165],pel:[-10,8,-30],wst:[8,8,-14],cst:[10,8,-16],nck:[2,-4,34],hed:[4,-6,24],cL:[8,5],cR:[2,-3],hL:[-.02,.56,.40],hR:[.52,-.42,-.46],eL:[.8,.3,-1],eR:[.5,-1,.3],gL:'fist',gR:'claw',wL:[-60,-8,0],wR:[-20,-20,0],fL:[.06,.26,.050],fR:[.16,-.26,.050],kL:[.2,1,.1],kR:[1,.55,0],tL:[0,12,0],tR:[66,0,0]});
  K('duck',{root:[0,.02,-.235],pel:[38,6,-20],wst:[18,4,-8],cst:[16,4,-8],nck:[-20,0,14],hed:[-22,0,12],cL:[3,4],cR:[3,2],hL:[.08,.52,.16],hR:[.20,.20,-.24],eL:[.8,0,-1],eR:[1,-.6,-.4],gL:'fist',gR:'fist',fL:[.10,.20,.043],fR:[.14,-.22,.056],kL:[.4,1,0],kR:[.8,.7,0],tL:[10,0,0],tR:[50,-14,16]});
  K('palm',{lead:'root',root:[-.02,.12,-.12],pel:[14,-4,30],wst:[8,-4,14],cst:[8,-4,16],nck:[-4,2,-32],hed:[-4,2,-26],cR:[2,8],hR:[-.04,.98,0],hL:[.30,-.30,-.34],eR:[.7,0,-.8],eL:[.6,-1,0],gR:'splay',gL:'claw',wR:[-85,-62,0],fL:[.10,.28,.043],fR:[.08,-.30,.065],kL:[.2,1,0],kR:[.2,1,-.2],tL:[8,0,0],tR:[34,-26,28]});
  K('lunge_low',{lead:'root',root:[0,.10,-.215],pel:[46,0,-24],wst:[10,0,-8],cst:[6,0,-12],nck:[-26,0,20],hed:[-26,0,16],hL:[.22,.56,-.52],hR:[.40,-.70,.30],eL:[1,0,.2],eR:[.5,-.6,1],gL:'claw',gR:'fist',fL:[.09,.24,.043],fR:[.07,-.46,.09],kL:[.35,1,0],kR:[.2,1,-.5],tL:[8,0,0],tR:[20,-52,40]});
  K('vault',{lead:'root',root:[.04,0,.14],pel:[34,44,-24],wst:[6,6,-8],cst:[4,4,-12],nck:[-18,-16,20],hed:[-14,-14,18],cL:[2,5],cR:[8,-3],hL:[.30,.34,-.86],hR:[.66,-.34,.52],eL:[.8,.3,.3],eR:[.4,-.8,.6],gL:'splay',gR:'claw',wL:[-80,50,0],fL:[.24,.06,.58],fR:[.40,-.16,.62],kL:[.5,1,.6],kR:[.9,.6,.5],tL:[10,-30,0],tR:[20,-40,0]});
  K('push_off',{lead:'root',root:[0,.05,.06],pel:[26,4,-10],wst:[-4,2,-8],cst:[-12,2,-14],nck:[-12,0,12],hed:[-14,0,10],cR:[8,2],cL:[4,2],hR:[.20,.52,.76],hL:[.36,-.60,-.20],eR:[.9,.2,-.2],eL:[.5,-1,.3],gL:'fist',gR:'fist',fR:[.05,-.34,.10],fL:[.06,.30,.42],kR:[.1,1,-.4],kL:[.2,1,.5],tR:[6,-58,44],tL:[6,-10,0]});
  K('guard_high',{lead:'root',root:[0,-.05,-.10],pel:[6,0,20],wst:[10,0,8],cst:[12,0,8],nck:[6,0,-20],hed:[0,0,-14],cL:[8,5],cR:[8,5],hL:[-.06,.46,.52],hR:[-.16,.40,.40],eL:[.8,.2,-1],eR:[.8,.2,-1],gL:'fist',gR:'fist',wL:[-60,0,0],wR:[-60,0,0],fL:[.13,-.15,.050],fR:[.10,.20,.043],kL:[.8,.7,0],kR:[.35,1,0],tL:[44,-8,0],tR:[10,0,0]});
  K('backfist',{lead:'root',root:[0,.06,-.14],pel:[16,-8,70],wst:[6,-6,26],cst:[6,-8,34],nck:[-4,4,-60],hed:[-4,4,-40],cR:[3,4],hR:[.50,.86,.08],hL:[.36,-.44,-.30],eR:[.6,-.6,-.4],eL:[.6,-1,.1],gR:'fist',gL:'fist',wR:[60,0,0],fL:[.16,.20,.043],fR:[.10,-.26,.06],kL:[.4,1,0],kR:[.4,1,0],tL:[20,0,0],tR:[34,-20,20]});
  return {P,POSES,STAND,BODY,mirror,mix:mixPose,add:addPose,skel,toToon,mm,mv,Rz,cycle,walk,sprint,seq,idle,names:()=>Object.keys(POSES)};
})();
function skelToon(pose,extra){ return SKEL.toToon(pose,extra); }
