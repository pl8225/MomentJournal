import {start,browser} from './885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const output=[];
try{
for(const root of [process.argv[2],'.']){
 const {run,wait,page,cdp,errors}=await start(root);
 const trace=[];
 cdp.on('Tracing.dataCollected',e=>trace.push(...e.value.filter(x=>['Layout','UpdateLayoutTree','Paint','RasterTask'].includes(x.name)&&x.dur).map(x=>[x.name,x.dur,x.args?.beginData?.stackTrace?.[0]?.functionName])));
 await run(`window.ct={};for(const k of ['floatingViewport20','layoutFloatingControls20','syncBottomViewport329']){
 const orig=eval(k);window['probe'+k]=function(...a){ct[k]=(ct[k]||0)+1;return orig(...a)};eval(k+'=window.probe'+k)}
 state.settings.hrCap41=true;hrSession19={start:Date.now(),points:[],entryId:state.entries[0].id};refreshCapsule41()`);
 await wait(450);
 await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline.stack',transferMode:'ReportEvents'});
 const result=[];
 for(const glass of [true,false]){
 await run('state.settings.glass41='+glass+';applyTheme();renderHome()');await wait(400);
 for(let i=0;i<3;i++){
 const counts=await run(`ct={};return new Promise(done=>{let n=0;function burst(){if(n++===8){done({...ct});return}for(let i=0;i<5;i++){scheduleBottom329();scheduleFloatingLayout20()}requestAnimationFrame(burst)}burst()})`);
 if(root==='.')assert.ok(counts.floatingViewport20<=9);
 await run("go('calendar');go('settings');go('home')");await wait(400);
 assert.ok(await run("return app.querySelectorAll('#activeHrCapsule41').length===1&&app.querySelectorAll(':scope>.nav').length===1"));
 result.push({glass,counts});
 }
 }
 const stop=new Promise(ok=>cdp.once('Tracing.tracingComplete',ok));await cdp.send('Tracing.end');await stop;
 assert.deepEqual(errors,[]);console.log(root==='.'?'candidate':'base',result.map(x=>x.counts.floatingViewport20),trace.length);
 output.push({result,trace});await page.close();
}
fs.writeFileSync('evidenceAstra/chrome.json',JSON.stringify(output));
}finally{await browser.close()}