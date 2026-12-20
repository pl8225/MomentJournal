import {browser,start} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [base,out]=process.argv.slice(2), results=[];
try{
for(const [i,root] of [base,'.','.',base,base,'.'].entries()){
 const {cdp,run,page,wait,errors}=await start(root);
 await cdp.send('Performance.enable');
 const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
 let trace=[];
 cdp.on('Tracing.dataCollected',x=>{for(const e of x.value)if(['Layout','UpdateLayoutTree','Paint','RasterTask','CompositeLayers','Layerize','PrePaint'].includes(e.name)&&e.dur)
  trace.push([e.name,e.dur,e.args?.beginData?.stackTrace?.slice(0,4).map(s=>s.functionName)])});
 async function sample(kind,action){
  trace=[];await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline.stack',transferMode:'ReportEvents'});
  const before=await metrics(),r=await run(action);await wait(90);const after=await metrics();
  const done=new Promise(ok=>cdp.once('Tracing.tracingComplete',ok));await cdp.send('Tracing.end');await done;
  const diff={};for(const k of ['ScriptDuration','LayoutDuration','LayoutCount','RecalcStyleDuration','JSHeapUsedSize','JSEventListeners'])diff[k]=after[k]-before[k];
  const row={i,version:root===base?Number(process.argv[4]||115):Number(process.argv[5]||116),kind,r,diff,trace};
  results.push(row);fs.writeFileSync(out,JSON.stringify(results));
  console.log(i,kind,Math.round(diff.LayoutDuration*1000),r.legacy??r.fieldListeners??'',r.sync?.toFixed(1)??'');
  return r;
 }
 await run(`window.seed116=structuredClone(state.entries[0]);window.grid116=0;
 const f=layoutGridTrial01;layoutGridTrial01=function(){grid116++;return f.apply(this,arguments)};
 window.instrument116=0;
 const add=EventTarget.prototype.addEventListener;
 EventTarget.prototype.addEventListener=function(...args){if(this.matches?.('.line-input,.line-editor'))instrument116++;return add.apply(this,args)}`);
 for(const glass of i%2?[false,true]:[true,false]){
  await run(`state.entries=Array.from({length:1000},(_,i)=>({...structuredClone(seed116),id:'g'+i,pinned32:i<4,title:'Synthetic '+i,body:'abc '.repeat(1+i%40),updated:Date.now()-i*5000,date:day(new Date(Date.now()-i*86400000))}));
  Object.assign(state.settings,{virtualMode100:'prefer',cardView:'grid',gridHeightTrial01:'waterfall',glass41:${glass},recentEnabled37:false});applyTheme();go('home');scrollTo(0,0)`);
  await wait(480);
  const r=await sample('grid-'+glass,`grid116=0;return new Promise(ok=>{let j=0,prior,frames=[];
  function tick(t){if(prior)frames.push(t-prior);prior=t;scrollTo(0,Math.min(j,36-j)*122);
  if(++j<=36)requestAnimationFrame(tick);else ok({frames,legacy:grid116,masonry:virtualActive98?.masonry,grid:app.querySelectorAll('.grid-section-trial01').length})}requestAnimationFrame(tick)})`);
  assert.ok(r.masonry&&r.grid>=2);
 }
 await sample('navigation',`return (async()=>{for(const k of ['calendar','settings','home']){go(k);await new Promise(ok=>setTimeout(ok,90))}modal('Preview','Synthetic');await new Promise(ok=>setTimeout(ok,80));requestDismiss65();return {view}})()`);
 await wait(380);
 for(const mode of ['rich','markdown']){
  await run(`state.settings.glass41=true;state.settings.defaultEditorMode='${mode}';applyTheme();state.entries=[{...structuredClone(seed116),body:Array.from({length:1000},(_,n)=>'Test '+n+' '+('text '.repeat(n%8))).join('\\n'),vitals:[],usages:[]}];go('home')`);await wait(300);
  const r=await sample(mode,`instrument116=0;const t=performance.now();openEntry(state.entries[0].id);const sync=performance.now()-t;
  return new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok({sync,two:performance.now()-t,fieldListeners:instrument116,rows:app.querySelectorAll('.journal-line').length}))))`);
  assert.equal(r.rows,1000);
  if(mode==='markdown'&&root==='.')assert.ok(r.fieldListeners<100);
  await run("returnFromCardB10()");await wait(280);
 }
 assert.deepEqual(errors,[]);await page.close();
}
}finally{await browser.close()}