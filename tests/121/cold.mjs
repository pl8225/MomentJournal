import {start,browser} from '../885/browser.mjs';
try{
 const {run,cdp,wait}=await start(process.argv[2]);
 let all=[];
 cdp.on('Tracing.dataCollected',q=>{for(const e of q.value)if(e.dur>12000)all.push([e.name,Math.round(e.dur/1000),e.args?.data?.functionName,e.args?.data?.lineNumber])});
 await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline',transferMode:'ReportEvents'});
 await run(`Object.assign(state.settings,{motion62:true,animations:true,pageAnim32:true,animationSpeed:100,glass41:true,glassRenderB9:'prism',respectReducedMotion:true});applyTheme();go("home")`);
 await wait(470);
 console.log(await run(`const t=performance.now();openEntry(state.entries[0].id);const a=[];
 return new Promise(ok=>requestAnimationFrame(function sample(){a.push([Math.round(performance.now()-t),+getComputedStyle(app.querySelector('.editor-shell')).opacity]);if(a.at(-1)[0]<320)requestAnimationFrame(sample);else ok(a)}))`));
 const done=new Promise(ok=>cdp.once('Tracing.tracingComplete',ok));await cdp.send('Tracing.end');await done;console.log(all.slice(0,20));
}finally{await browser.close()}