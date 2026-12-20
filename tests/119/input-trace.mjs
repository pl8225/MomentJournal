import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
const [root,out]=process.argv.slice(2),data=[];
try{
 const {cdp,run,wait}=await start(root);
 let trace=[];
 cdp.on('Tracing.dataCollected',({value})=>{for(const e of value)if(e.dur>=500||e.name==='ScheduleStyleRecalculation')trace.push([e.name,e.dur,e.args?.elementCount||e.args?.beginData?.dirtyObjects,e.args?.beginData?.stackTrace?.slice(0,6).map(s=>s.functionName)||e.args?.data?.stackTrace?.slice(0,5).map(s=>s.functionName)])});
 for(const mode of ['markdown','rich']){
 await run(`state.settings.defaultEditorMode='${mode}';state.entries[0].body=Array.from({length:1000},(_,i)=>'test '+i+' **text** 中文').join('\\n');openEntry(state.entries[0].id)`);
 await wait(800);
 await run(`window.muts=[];window.mo=new MutationObserver(list=>{for(const m of list)if(muts.length<60)muts.push([m.target.id||m.target.className,m.attributeName,m.attributeName==='style'?m.target.style.cssText.slice(-80):null])});mo.observe(document.documentElement,{childList:true,attributes:true,subtree:true})`);
 for(const name of ['type','scroll']){
  trace=[];await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline.stack',transferMode:'ReportEvents'});
  await run('muts.length=0;'+(name==='type'?`const f=app.querySelector('.line-input,.rich-edit28');f.focus({preventScroll:true});document.execCommand('insertText',false,'Z')`:`for(let i=0;i<12;i++){scrollTo(0,1000+i*110);syncDock46Now()}`));
  await wait(250);
  const done=new Promise(ok=>cdp.once('Tracing.tracingComplete',ok));await cdp.send('Tracing.end');await done;
  const mutations=await run('return muts');
  data.push({mode,name,trace,mutations});fs.writeFileSync(out,JSON.stringify(data));
  console.log(mode,name,JSON.stringify(trace.filter(e=>e[1]>4000).slice(0,5)),JSON.stringify(mutations.filter(m=>!m[0]?.includes?.('journal-line')).slice(0,5)).slice(0,220))
 }
 await run('mo.disconnect();returnFromCardB10()');await wait(450)
 }
}finally{await browser.close()}
