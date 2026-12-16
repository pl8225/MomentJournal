// Same page, isolated synthetic data, counterbalanced order. External observer stays on in every cell.
import {start,browser} from './browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors,cdp}=await start();
 await run(`state.settings.nav32='d';applyTheme();renderHome();go('calendar');go('home');
 window.times885=[];window.obs885=new PerformanceObserver(xs=>times885.push(...xs.getEntries().map(x=>[x.startTime,x.duration])));
 obs885.observe({type:'longtask'})`);await wait(500);
 const cells=['off','standard','deep','target'].flatMap(m=>[false,true].map(mon=>({m,mon})));
 const heap=async()=>{const x=await cdp.send('Runtime.getHeapUsage');return x.usedSize};
 const log=[];
 for(let pass=0;pass<6;pass++){
 const order=cells.map((_,i)=>cells[(i+2*Math.floor(pass/2))%cells.length]);if(pass%2)order.reverse();
 for(const {m,mon} of order){
 await run(`if(diagOn57)diagSet57(false);diagFloat57=false;diagMonitorStop57();diagClear57();mode885='${m==='off'?'standard':m}';scopesOn885=new Set(['routes','cache','layout','frames']);
 diagFloat57=${mon};if(diagFloat57)diagMonitorStart57();if(${m!=='off'})diagSet57(true);go('calendar')`);
 await wait(330);
 const before=await heap();
 const x=await run(`const t=performance.now();go('home');const sync=performance.now()-t;
 return new Promise(ok=>requestAnimationFrame(()=>{const first=performance.now();requestAnimationFrame(()=>ok({t,sync,raf:first-t,gap:performance.now()-first,end:performance.now()}))}))`);
 await wait(270);
 const after=await heap();
 const counts=await run(`const lt=times885.filter(([t,d])=>t<${x.end}&&t+d>${x.t}).length;
 const r=diagReport57();return {lt,operations:r.operations.length,spans:r.operations.flatMap(o=>o.spans).length,events:r.buffers.events.kept,detail:r.details.length,frames:r.frames.length,cuts:r.analysis.cuts,monitor:!!diagMonitorFrame57}`);
 assert.equal(counts.monitor,mon);if(m==='off')assert.equal(counts.operations+counts.detail+counts.frames+counts.events,0);
 log.push({pass,m,mon,...x,...counts,heapBefore:before,heapAfter:after});
 }
 fs.writeFileSync('results885/overhead.json',JSON.stringify(log));
 }
 assert.deepEqual(errors,[]);console.log('PASS',log.length,'mode x monitor trials',log.reduce((n,x)=>n+x.cuts,0),'drops');
}finally{await browser.close()}