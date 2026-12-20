import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [base,out]=process.argv.slice(2),results=[];
try{
 for(const [round,root] of [base,'.','.',base,base,'.'].entries()){
  const {run,wait,page,errors,cdp}=await start(root);
  await cdp.send('Performance.enable');
  const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  await run(`const t=Date.now(),seed=state.entries[0];
   state.entries=Array.from({length:1000},(_,i)=>({...structuredClone(seed),id:'s'+i,title:'entry '+i,date:day(new Date(t-i*86400000)),body:'demo '+i,updated:t-i*1000}));
   state.hrRecords=state.entries.map((e,i)=>({id:'h'+i,entryId:e.id,start:t-i,end:t-i+100,points:[]}));
   state.trash=state.entries.map((e,i)=>({entry:{...e,id:'d'+i},deleted:t-i}));
   Object.assign(state.settings,{motion62:true,animations:true,glass41:true,virtualMode100:'prefer'});applyTheme();go('home');
   window.tasks=[];new PerformanceObserver(l=>tasks.push(...l.getEntries().map(x=>[x.startTime,x.duration]))).observe({type:'longtask'})`);
  async function sample(kind,action){
   await wait(340);const b=await metrics();
   const r=await run(`const t=performance.now();${action};const sync=performance.now()-t;
    return new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok({t,sync,two:performance.now()-t}))))`);
   await wait(120);const a=await metrics();
   const diff={};for(const k of ['ScriptDuration','LayoutDuration','LayoutCount','RecalcStyleDuration','JSHeapUsedSize'])diff[k]=a[k]-b[k];
   const tasks=await run('return window.tasks.filter(x=>x[0]+x[1]>'+r.t+')');
   results.push({round,v:root===base?118:119,kind,...r,diff,tasks});fs.writeFileSync(out,JSON.stringify(results));
   console.log(round,kind,r.sync.toFixed(1),r.two.toFixed(1));
  }
  for(const fn of ['trashDialog19','hrArchive19']){
   await sample(fn,fn+'()');await run("toggleModalSelection87(selectionModal87().querySelector('[data-select-item87]'))");
   await sample(fn+'81',`const c=selectionModal87().querySelectorAll('[data-select-item87]');for(let i=1;i<=81;i++)toggleModalSelection87(c[i])`);
   await run('finishModalSelection87();closeModal()');
  }
  await run('go("calendar")');await sample('calendar5','for(let i=0;i<5;i++)renderCalendar()');
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
