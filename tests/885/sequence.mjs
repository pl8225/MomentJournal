import {start,browser} from './browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
try{
 const {run,wait,errors,swipe}=await start();
 await run("selectedDate=day();go('calendar');mode885='target';scopesOn885=new Set(['touch','frames','layout']);diagSet57(true)");await wait(500);
 const startTime=Date.now();
 for(const route of ['calendar','home']){
 if(route==='home'){await run("exitRecordSelection57();go('home')");await wait(600)}
 const selector=route==='calendar'?'.calendar-records32 .entry[data-open]':'#entries .entry[data-open]';
 assert.ok(await run("return !!app.querySelector('"+selector+"')"),route+' card');
 await swipe(84,true,selector);await wait(300);
 let i=0;
 do{
  await swipe(i%2?-88:88,false,selector);await wait(i%4===0?390:90);
  i++;
 }while(i<6||(route==='home'&&Date.now()-startTime<Number(process.argv[2]||83000)));
 }
 await wait(1000);
 const r=await run('diagSet57(false);return diagReport57()');
 fs.writeFileSync(process.argv[3]||'results885/sequence.json',JSON.stringify(r));
 console.log('gestures',r.gestures.length,'events',r.buffers.events,'frames',r.buffers.frames,'duration',r.sessionDurationMs);
 for(const route of ['home','calendar']){
 const g=r.gestures.filter(x=>x.route===route);
 console.log(route,g.length,g.filter(x=>x.commit).length,g.filter(x=>x.cancelled).length);
 assert.ok(g.some(x=>x.cancelled)&&g.some(x=>x.commit&&x.returnRaf));}
 assert.ok(r.analysis.comparisons.some(x=>x.axis==='route'));
 assert.equal(r.buffers.events.dropped,0);
 assert.doesNotMatch(JSON.stringify(r),/private-|clientX|clientY/);assert.deepEqual(errors,[]);
 console.log('PASS trusted swipe comparison, cancellation, bounded capture');
}finally{await browser.close()}