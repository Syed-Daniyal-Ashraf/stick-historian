// usage: node engine/tools/export.js <episode>            final: 1080x1920, 30 fps -> <episode>/out/video.mp4
//        DRAFT=1 node engine/tools/export.js <episode>    draft: 540x960, 15 fps  -> <episode>/out/draft.mp4
// Frames are captured as JPEG (4x faster than PNG here) by WORKERS parallel browsers (default 2), then joined.
// MBLUR=auto: adaptive motion blur from out/motion_map.json (written by motion.js on the draft): no blur where the picture is calm,
// 3 samples where it moves (MB_LO, default 30), 6 where it moves fast (MB_HI, default 70). Frames at a cut are never blurred.
// Captions and overlays are always drawn at the frame time, so text never smears.
// MBLUR=n (e.g. 6): motion blur on every frame. Each output frame is the average of n renders spread over a 180-degree shutter (half a frame) centred
// on the frame time; sample times are clamped to the current shot so a blur never blends across a cut. Costs n x render time.
const {episode,open}=require('./common'); const {spawn,spawnSync}=require('child_process'); const fs=require('fs'); const path=require('path');
const ep=episode(process.argv[2]); const OUTDIR=path.join(ep.dir,'out'); fs.mkdirSync(OUTDIR,{recursive:true});
const DRAFT=!!process.env.DRAFT, FPS=+(process.env.FPS||(DRAFT?15:30)), W=+(process.env.W||(DRAFT?540:1080)), WORKERS=+(process.env.WORKERS||2);
const OUT=path.join(OUTDIR,process.env.OUT||(DRAFT?'draft.mp4':'video.mp4'));
async function renderRange(a,b_,file){ const {b,p,errs}=await open(ep.html);
  const AUTO=process.env.MBLUR==='auto', MB=AUTO?6:Math.max(1,+(process.env.MBLUR||1)), SHUT=+(process.env.SHUTTER||.5);
  const cuts=MB>1?await p.evaluate(()=>[0,...window.film.CUTS,window.film.TOTAL].sort((x,y)=>x-y)):null;
  let mmap=null; if(AUTO){ const f=path.join(OUTDIR,'motion_map.json'); if(!fs.existsSync(f)){ console.error('MBLUR=auto needs '+f+': run DRAFT=1 export.js + motion.js first'); process.exit(4); }
    mmap=JSON.parse(fs.readFileSync(f,'utf8')); if(fs.statSync(f).mtimeMs<fs.statSync(ep.html).mtimeMs) console.log('WARNING: motion_map.json is older than the build; re-run the draft + motion.js'); }
  const LO=+(process.env.MB_LO||30), HI=+(process.env.MB_HI||70), MF=mmap?mmap.fps:15;
  const samplesAt=tc=>{ if(!mmap) return MB; const i=Math.floor(tc*MF);
    const ok=k=>k>=1&&k<mmap.top.length&&!cuts.some(c=>c>(k-1)/MF-1e-6&&c<=k/MF+1e-6);   // change from draft frame k-1 to k, unless a cut lies between
    const m=Math.max(ok(i)?mmap.top[i]:0,ok(i+1)?mmap.top[i+1]:0); return m>=HI?6:m>=LO?3:1; };
  let nTotal=0;
  const vf=[...(MB>1?[`tmix=frames=${MB}`,`select=not(mod(n+1\\,${MB}))`,`setpts=N/(${FPS}*TB)`]:[]),...(W<1080?[`scale=${W}:-2`]:[])];
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS*MB),'-c:v','mjpeg','-i','-',...(vf.length?['-vf',vf.join(',')]:[]),'-c:v','libx264','-preset',DRAFT?'veryfast':'slow','-crf',DRAFT?'24':'14','-tune','animation','-profile:v','high','-pix_fmt','yuv420p','-r',String(FPS),'-an',file]);
  ff.stderr.on('data',d=>process.stderr.write(d)); const t0=Date.now(), times=[];
  for(let i=a;i<b_;i++){ const f0=Date.now(), tc=i/FPS;
    let lo=0, hi=Infinity; if(cuts){ for(const c of cuts){ if(c<=tc+1e-6) lo=c; else { hi=c; break; } } }
    const n=samplesAt(tc); nTotal+=n;
    for(let j=0;j<MB;j++){ const jj=Math.floor(j*n/MB), t=n>1?Math.min(hi-1e-3,Math.max(lo,tc+((jj+.5)/n-.5)*SHUT/FPS)):tc;   // n distinct samples, each repeated MB/n times
      if(j===0||Math.floor((j-1)*n/MB)!==jj) await p.evaluate(([t,c])=>window.film.renderAt(t,c),[t,tc]);
      if(j===0||Math.floor((j-1)*n/MB)!==jj) var buf=await p.screenshot({type:'jpeg',quality:96,clip:{x:0,y:0,width:1080,height:1920}});
      if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); }
    times.push([i,Date.now()-f0]);
    if((i-a)%300===0) console.log(`[${path.basename(file)}] frame ${i-a}/${b_-a} ${((Date.now()-t0)/1000).toFixed(0)}s`); }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close(); fs.writeFileSync(file+'.times.json',JSON.stringify(times)); if(MB>1) console.log(`[${path.basename(file)}] motion blur: ${nTotal} renders for ${b_-a} frames (${(nTotal/(b_-a)).toFixed(2)} per frame)`); if(errs.length){ console.error('page errors',JSON.stringify(errs.slice(0,5))); process.exit(3); } }
(async()=>{ const i=process.argv.indexOf('--range');
  if(i>0){ await renderRange(+process.argv[i+1],+process.argv[i+2],process.argv[i+3]); return; }
  const {b,p}=await open(ep.html); const T=await p.evaluate(()=>window.film.TOTAL); await b.close(); const N=Math.round(T*FPS), t0=Date.now();
  const n=Math.max(1,Math.min(WORKERS,Math.ceil(N/60))), segs=[]; const jobs=[];
  for(let k=0;k<n;k++){ const a=Math.round(N*k/n), e=Math.round(N*(k+1)/n), f=path.join(OUTDIR,`seg${k}.mp4`); segs.push(f);
    jobs.push(new Promise((res,rej)=>{ const c=spawn(process.execPath,[__filename,ep.dir,'--range',a,e,f],{stdio:'inherit',env:process.env}); c.on('close',code=>code?rej(new Error('worker '+k+' failed')):res()); })); }
  await Promise.all(jobs);
  const list=path.join(OUTDIR,'segs.txt'); fs.writeFileSync(list,segs.map(f=>`file '${f.replace(/'/g,"'\\''")}'`).join('\n'));
  const r=spawnSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',list,'-c','copy',OUT],{stdio:'inherit'}); if(r.status) process.exit(r.status);
  const times=segs.flatMap(f=>JSON.parse(fs.readFileSync(f+'.times.json','utf8'))); segs.forEach(f=>{ fs.unlinkSync(f); fs.unlinkSync(f+'.times.json'); }); fs.unlinkSync(list);
  /* render_time.json: wall time, seconds per frame per worker (wall x workers / frames, i.e. renderAt + screenshot + encode),
     and the slowest frames by capture time (renderAt + screenshot) so expensive shots are easy to find. */
  const wall=(Date.now()-t0)/1000, cap=times.map(x=>x[1]).sort((u,v)=>u-v), q=k=>cap[Math.min(cap.length-1,Math.floor(cap.length*k))];
  const rt={episode:path.basename(ep.dir),date:new Date().toISOString().slice(0,10),frames:N,fps:FPS,width:W,workers:n,cpus:require('os').cpus().length,
    wallSeconds:+wall.toFixed(1),secPerFramePerWorker:+(wall*n/N).toFixed(3),captureMs:{median:q(.5),p95:q(.95)},
    slowest:[...times].sort((u,v)=>v[1]-u[1]).slice(0,10).map(([i,ms])=>({t:+(i/FPS).toFixed(3),ms}))};
  fs.writeFileSync(path.join(OUTDIR,DRAFT?'render_time_draft.json':'render_time.json'),JSON.stringify(rt,null,1));
  console.log('video done',N,'frames',FPS+'fps',W+'px',wall.toFixed(0)+'s ->',OUT);
  console.log(`render time: ${rt.secPerFramePerWorker} s/frame/worker (${n} workers, ${rt.cpus} cpus), capture median ${rt.captureMs.median} ms, p95 ${rt.captureMs.p95} ms`); })();
