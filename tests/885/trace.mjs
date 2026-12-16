import {start,browser} from './browser.mjs';
import fs from 'node:fs';
try{
 const {cdp,run,wait,errors}=await start(process.argv[2]);
 await run("state.settings.nav32='d';applyTheme();state.entries[0].body=Array(120).fill('**sample** 0123').join('\\n');renderHome();go('calendar');go('home')");
 await wait(500);
 const events=[];
 cdp.on('Tracing.dataCollected',x=>events.push(...x.value.filter(e=>['Layout','UpdateLayoutTree'].includes(e.name)&&e.dur)));
 await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline.stack',transferMode:'ReportEvents'});
 await run("openEntry(state.entries[0].id,app.querySelector('#entries .entry'))");await wait(1200);
 await run("updateField('title','Edit');returnFromCardB10()");await wait(700);
 const done=new Promise(resolve=>cdp.once('Tracing.tracingComplete',resolve));await cdp.send('Tracing.end');await done;
 const stacks=events.map(e=>({name:e.name,ms:e.dur/1000,stack:e.args?.beginData?.stackTrace?.map(x=>x.functionName+':'+x.lineNumber)}));
 fs.writeFileSync(process.argv[3],JSON.stringify(stacks));console.log(errors,stacks.filter(e=>e.ms>2&&e.stack?.length).map(x=>[Math.round(x.ms),x.stack.slice(0,3)]));
}finally{await browser.close()}