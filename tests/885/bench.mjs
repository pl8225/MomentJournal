import {browser,start} from './browser.mjs';
import fs from 'node:fs';
const root=process.argv[2]||'.',out=process.argv[3]||'results885/candidate',rounds=Number(process.argv[4]||3);
try{
 const {run,wait,cdp,errors}=await start(root);
 const log=[],events=[];cdp.on('Tracing.dataCollected',x=>events.push(...x.value.filter(e=>['Layout','UpdateLayoutTree'].includes(e.name)&&e.dur)));
 await run("state.settings.settingsMode56='overview';state.settings.nav32='d';applyTheme();state.settings.recentEnabled37=true;state.settings.hrCap41=true;renderHome();if(typeof mode885!=='undefined')mode885='deep';diagSet57(true)");
 async function step(kind,code){
 const v=await run('const t=performance.now();'+code+';return {ms:performance.now()-t,view,writePending58,dirty:saved58Dirty}');
 await wait(280);await run("return new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))");
 const x=await run("const r=diagRows57.at(-1);return {kind:r?.kind,hit:r?.cache.some(x=>x.result==='mounted'),caps:app.querySelectorAll('#activeHrCapsule41').length,nav:!!app.querySelector('.nav-slide43'),editorLines:app.querySelectorAll('.journal-line').length,body:current()?.body?.length,first:r?.startToFirstRafMs}");
 log.push({kind,...v,...x,scenario:kind});
 if(errors.length)throw Error(errors.join(';'));
 if((kind.startsWith('home-')||kind.startsWith('back'))&&!x.nav)throw Error('missing nav');
 if(kind.startsWith('home-on')&&x.caps!==1)throw Error('capsule '+JSON.stringify(x));
 if(kind.startsWith('back')&&(v.writePending58||v.dirty||v.view!=='home'))throw Error(JSON.stringify(v));
 }
 await step('warm',"go('calendar')");await step('warm',"go('home')");
 await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline.stack',transferMode:'ReportEvents'});
 for(let i=0;i<Number(process.argv[5]||rounds);i++){
 for(let on of (i%2?[true,false]:[false,true])){
 await run("hrSession19="+(on?"{id:'synthetic',entryId:state.entries[0].id,start:Date.now(),points:[{t:Date.now(),v:72}]}":"null")+";refreshCapsule41()");await wait(220);
 await step('calendar',"go('calendar')");await step('home-'+(on?'on':'off'),"go('home')");
 }
 if(i===0){
 const done=new Promise(resolve=>cdp.once('Tracing.tracingComplete',resolve));await cdp.send('Tracing.end');await done;
 const stacks=events.map(e=>({name:e.name,ms:e.dur/1000,stack:e.args?.beginData?.stackTrace?.map(x=>x.functionName)}));
 fs.writeFileSync(out+'-trace.json',JSON.stringify(stacks));console.log('trace',stacks.length,stacks.filter(x=>x.stack?.some(n=>/rail|syncBottom44/i.test(n))).length);
 }
 }
 await run("hrSession19=null;refreshCapsule41()");
 for(let n of [20,80,300]){
 await run("state.entries[0].body=Array("+n+").fill('**sample** abcdefg 0123456789').join('\\n');archiveReturn=null;renderHome()");await wait(300);
 for(let i=0;i<rounds*2;i++){
 await step('open-'+n,"const e=state.entries[0];openEntry(e.id,app.querySelector('#entries .entry'))");
 if(i%2)await run("updateField('title','Updated "+n+"-'+performance.now())");
 await step('back-'+(i%2?'edit':'read')+'-'+n,"returnFromCardB10()");
 if(i%2&&!await run("return app.querySelector('#entries .entry').textContent.includes(state.entries[0].title)&&app.querySelector('.recent-card35')?.textContent.includes(state.entries[0].title)"))throw Error('stale card');
 }
 }
 const report=await run('diagSet57(false);return diagReport57()');
 if(log.length!==report.operations.length)throw Error('unaligned operations '+log.length+'/'+report.operations.length);
 fs.writeFileSync(out+'.json',JSON.stringify({log,report,errors}));console.log(log.map(x=>x.scenario+':'+Math.round(x.ms)+(x.hit?'*':'')).join(' '));
}finally{await browser.close()}