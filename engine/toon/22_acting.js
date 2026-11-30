/* ---------- Acting helpers (Stage B benchmark 2026-11-30) ----------
   Pure functions of time (renderAt stays random-access and deterministic). Nothing here runs unless a shot calls it.
   act(u,t0,A,B,o)   pose change with OVERLAPPING ACTION: the body leads, the head follows, the arms follow later and overshoot,
                     everything settles on a damped spring. A short anticipation (a small move the other way) comes before t0.
                     Use instead of tween() when a character really does something. A and B are full() poses.
   spring(tau,z,f)   damped step 0 -> 1 (z damping, f Hz): overshoots when z < 1. tau < 0 gives 0.
   wobble(tau,a,f,d) decaying oscillation after an event (a amplitude, f Hz, d decay per s): impacts, landings, settles.
   squash(svg,x,y,a) squash (a>0) or stretch (a<0) around a foot point x,y, keeping volume roughly constant.
   reachW(x,y,s,dir,[wx,wy]) world point -> local hand/foot target for toon(who,x,y,s,dir,...): grab props where they are.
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
function lit(svg,{lx=1,ly=-1,rim='#ffe2a8',core='#1b130d',w=5,a=.9,ca=.28,ink=0}={}){ const id='lit'+(++UID), L=Math.hypot(lx,ly)||1, dx=lx/L*w, dy=ly/L*w;
  return `<defs><filter id="${id}" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">`
    +`<feOffset in="SourceAlpha" dx="${N(-dx)}" dy="${N(-dy)}" result="a"/><feComposite in="SourceAlpha" in2="a" operator="out" result="e1"/>`
    +`<feOffset in="SourceAlpha" dx="${N(dx*2.2)}" dy="${N(dy*2.2)}" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="e2"/>`
    +`<feGaussianBlur in="e2" stdDeviation="${N(w*.9)}" result="e2b"/><feComposite in="e2b" in2="SourceAlpha" operator="in" result="e2c"/>`
    +`<feFlood flood-color="${core}" flood-opacity="${ca}"/><feComposite in2="e2c" operator="in" result="sh"/>`
    +`<feFlood flood-color="${rim}" flood-opacity="${a}"/><feComposite in2="e1" operator="in" result="rl"/>`
    +(ink>0?`<feOffset in="SourceAlpha" dx="${N(-lx/L*ink)}" dy="${N(-ly/L*ink)}" result="io"/><feFlood flood-color="${INK}"/><feComposite in2="io" operator="in" result="ik"/>`:'')
    +`<feMerge>${ink>0?'<feMergeNode in="ik"/>':''}<feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="rl"/></feMerge></filter></defs><g filter="url(#${id})">${svg}</g>`; }
