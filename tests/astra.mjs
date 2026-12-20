import {browser,start} from './885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const output=process.argv[3],data=[];
try{
const {run,wait,cdp,errors}=await start(process.argv[2]);
await cdp.send('Performance.enable');
const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
await run(`window.seedA=structuredClone(state.entries[0]);window.mA={};
for(const name of ['paintRecordSelection57','virtualUpdate98','layoutFloatingControls20','virtualMasonryPlace102','virtualCard98','virtualMasonryCard102']){
 const old=eval(name);window['wrap'+name]=function(...args){const t=performance.now();try{return old.apply(this,args)}finally{(mA[name]??=[]).push(performance.now()-t)}};eval(name+'=window.wrap'+name)
}
window.ltA=[];new PerformanceObserver(x=>ltA.push(...x.getEntries().map(e=>[e.startTime,e.duration]))).observe({type:'longtask'})`);
for(const [count,grid,glass] of [[30,false,true],[300,false,true],[1000,true,true],[1000,true,false]]){
await run(`state.entries=Array.from({length:${count}},(_,i)=>({...structuredClone(seedA),id:'test'+i,title:'Test '+i,body:'sample '.repeat(1+i%40),updated:Date.now()-i*5000,date:day(new Date(Date.now()-i*86400000))}));
Object.assign(state.settings,{virtualMode100:'prefer',cardView:'${grid?'grid':'normal'}',gridHeightTrial01:'${grid?'waterfall':'row'}',glass41:${glass},recentEnabled37:false});applyTheme();go('home')`);
await wait(550);
for(let trial=0;trial<3;trial++){
await run("scrollTo(0,0)");await wait(250);
const before=await metrics();
const s=await run(`mA={};ltA=[];return new Promise(ok=>{let last,i=0,frames=[],missing=0;function frame(t){
if(last)frames.push(t-last);last=t;
const p=virtualActive98;if(p&&p.nodes.size===0)missing++;
scrollTo({top:Math.min(i,36-i)*122,behavior:'instant'});
if(++i<=36)requestAnimationFrame(frame);else ok({frames,missing,virtual:!!p,masonry:p?.masonry,visible:p?.nodes.size})}requestAnimationFrame(frame)})`);
await wait(120);const after=await metrics();
Object.assign(s,await run('return {calls:mA,tasks:ltA,meta:diagMeta57()}'),{count,grid,glass,trial,heap:after.JSHeapUsedSize});
for(const key of ['LayoutCount','RecalcStyleCount','LayoutDuration','RecalcStyleDuration','ScriptDuration'])s[key]=after[key]-before[key];
assert.deepEqual(errors,[]);assert.equal(s.missing,0);if(count>=300)assert.ok(s.virtual);if(grid)assert.ok(s.masonry);
data.push(s);fs.writeFileSync(output,JSON.stringify(data));
console.log(count,glass,trial,s.LayoutCount,s.calls.paintRecordSelection57?.length||0,s.calls.virtualUpdate98?.length);
}
}
}finally{await browser.close()}