// usage: node engine/tools/still.js <episode> <t> out.png [scale]   one clean frame (no labels), e.g. a guide for engine/tools/gouache.py
const {episode,open}=require('./common');
(async()=>{ const [epArg,t,out,sc]=process.argv.slice(2); const ep=episode(epArg); const {b,p,errs}=await open(ep.html,{scale:+(sc||1)});
  await p.evaluate(t=>window.film.renderAt(+t),t); await p.screenshot({path:out,clip:{x:0,y:0,width:1080,height:1920}}); await b.close();
  console.log(out,'errors',JSON.stringify(errs.slice(0,3))); })();
