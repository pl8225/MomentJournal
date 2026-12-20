import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [root,out]=process.argv.slice(2),results=[];
try{
 const {run,cdp,wait,errors}=await start(root);
 await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});
 await run(`window.seed=structuredClone(state.entries[0]);
 const t=Date.now();
 state.entries=Array.from({length:1000},(_,i)=>({...structuredClone(seed),id:'s'+i,title:'test '+i,updated:t-i*1000,body:'Demo '+i,date:day(new Date(t-i*86400000))}));
 state.hrRecords=state.entries.map((e,i)=>({id:'hr'+i,entryId:e.id,start:t-i,end:t-i+200,device:'synthetic',points:[]}));
 state.trash=state.entries.map((e,i)=>({entry:{...e,id:'trash'+i},deleted:t-i}));
 Object.assign(state.settings,{motion62:true,animations:true,glass41:true,virtualMode100:'prefer'});applyTheme();go('home')`);
 async function profile(name,expr){
 await wait(350);await cdp.send('Profiler.start');
 const ms=await run('const t=performance.now();'+expr+';return performance.now()-t');
 const {profile:p}=await cdp.send('Profiler.stop');
 const nodes=new Map(p.nodes.map(n=>[n.id,n])),hits={};
 for(const n of p.nodes)for(const i of n.children||[])nodes.get(i).parent=n;
 for(const i of p.samples){let n=nodes.get(i);const path=[];while(n&&path.length<4){if(n.callFrame.functionName)path.push(n.callFrame.functionName);n=n.parent}const key=path.join('/');hits[key]=(hits[key]||0)+1}
 const by=Object.entries(hits).sort((a,b)=>b[1]-a[1]);
 results.push({name,ms,by});console.log(name,ms.toFixed(1),by.slice(0,5).map(([k,v])=>k.slice(0,52)+':'+v).join(' '));
 fs.writeFileSync(out,JSON.stringify(results));
 }
 for(const fn of ['trashDialog19','hrArchive19']){
 await profile(fn,fn+'()');
 await profile(fn+' toggles',`const m=selectionModal87(),c=m.querySelectorAll('[data-select-item87]');toggleModalSelection87(c[0]);for(let i=1;i<41;i++)toggleModalSelection87(c[i])`);
 await run('finishModalSelection87();closeModal()');
 }
 await profile('calendar','go("calendar");for(let i=0;i<4;i++)renderCalendar()');
 for(const mode of ['markdown','rich']){
 await run(`go("home");state.settings.defaultEditorMode='${mode}';state.entries[0].body=Array.from({length:1000},(_,i)=>"**文本** 🙂 "+("text ".repeat(i%12))).join("\\n")`);
 await profile(mode,'openEntry(state.entries[0].id)');
 await profile(mode+' scroll','for(let j=0;j<20;j++){scrollTo(0,j*85);syncDock46Now()}');
 await run('returnFromCardB10()');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}