import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [out,base]=process.argv.slice(2),data=[];
try{
 for(const [trial,root] of (base?[base,'.','.',base,base,'.']:['.']).entries()){
  const {page,run,wait,cdp,errors}=await start(root);
  await run(`const seed=state.entries[0],t=Date.now();
   state.entries=Array.from({length:59},(_,i)=>({...structuredClone(seed),id:'r'+i,updated:t-i*5000,date:day(new Date(t-i*86400000)),title:'Row '+i,body:'text '.repeat(22)}));
   Object.assign(state.settings,{glass41:true,glassRenderB9:'prism',cardView:'normal',uiZoom:100,virtualMode100:'prefer',motion62:true,animations:true});
   applyTheme();go('home');window.tasks=[];new PerformanceObserver(l=>tasks.push(...l.getEntries().map(e=>[e.startTime,e.duration]))).observe({type:'longtask'});
   window.counts120={};
   for(const key of ['visibleEntries','renderHome','virtualBind98','routeResetScrollT7B6','finishEditorMountB2','headerWrites43','syncHeader43','measureDockTop63','settingsStickyDetailB4']){
    if(eval('typeof '+key)!=='function')continue;const f=eval(key);
    window['wrap'+key]=function(...args){const start=performance.now();try{return f.apply(this,args)}finally{(counts120[key]??=[]).push(performance.now()-start)}};
    eval(key+'=wrap'+key)
   }`);
  let trace=[];
  cdp.on('Tracing.dataCollected',q=>{for(const e of q.value)if(e.dur&&['UpdateLayoutTree','Layout','Paint','Layerize'].includes(e.name))trace.push([e.name,e.dur,e.args?.elementCount,e.args?.beginData?.stackTrace?.slice(0,6).map(s=>s.functionName)])});
  async function sample(kind,action){
   await wait(400);trace=[];
   await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline.stack',transferMode:'ReportEvents'});
   const r=await run(`counts120={};tasks.length=0;const t=performance.now();${action};const sync=performance.now()-t;
    return new Promise(ok=>requestAnimationFrame(()=>{const first=performance.now()-t;
     requestAnimationFrame(()=>ok({sync,first,two:performance.now()-t,route:view,mounted:virtualActive98?.nodes.size,counts:counts120}))}))`);
   await wait(120);const done=new Promise(ok=>cdp.once('Tracing.tracingComplete',ok));await cdp.send('Tracing.end');await done;
   data.push({v:root===base?119:120,trial,kind,...r,trace,tasks:await run('return tasks')});
   fs.writeFileSync(out,JSON.stringify(data));console.log(trial,kind,r.sync.toFixed(1),r.two.toFixed(1));
  }
  for(const k of ['calendar','home','settings','home'])await sample(k,"go('"+k+"')");
  for(const [mode,n] of [['rich',21],['markdown',21],['rich',49]]){
   await run(`state.settings.defaultEditorMode='${mode}';state.entries[0].body=Array.from({length:${n}},(_,i)=>i+' **中文** text 🙂 '+('abc '.repeat(i%8))).join('\\n');go('home')`);
   await sample(mode+n,"const card=recordList95().querySelector('[data-open=r0]');openEntry('r0',card)");
   assert.equal(await run("return app.querySelectorAll('.journal-line').length"),n);
   await sample('back'+mode+n,'returnFromCardB10()');
   assert.ok(await run("return view==='home'&&!!recordList95().querySelector('[data-open=r0]')"));
  }
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
