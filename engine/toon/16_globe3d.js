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
