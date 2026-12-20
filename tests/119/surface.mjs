import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors,cdp}=await start(process.argv[2]||'.');
 await run(`window.checkSpace=()=>{
  const shell=app.querySelector(':scope>:is(.editor-shell,.calendar-records32,.settings-shell)');
  const top=app.querySelector(':scope>.scrolltop35');
  const after=getComputedStyle(shell,'::after');
  const gap=after.content!=='none'&&after.height==='54px';
  if(!!top!==!!state.settings.scrollTopEnabled37||!!top!==gap)throw Error([view,'space',!!top,gap,after.content,after.height]);
 };
 state.settings.scrollTopEnabled37=true;
 for(const k of ['calendar','settings','home','calendar','settings','home']){
  go(k);if(k==='home')continue;
  checkSpace();
  for(const v of [false,true]){state.settings.scrollTopEnabled37=v;mountScrollTop37();checkSpace()}
 }
 state.settings.defaultEditorMode='markdown';state.entries[0].body=Array(300).fill('synthetic').join('\\n');
 openEntry(state.entries[0].id);checkSpace();scrollTo(0,1100)`);
 await wait(700);
 const trace=[];
 cdp.on('Tracing.dataCollected',({value})=>{for(const e of value)if(e.name==='UpdateLayoutTree')trace.push(e.args?.elementCount||0)});
 await cdp.send('Tracing.start',{categories:'devtools.timeline',transferMode:'ReportEvents'});
 const result=await run(`const chars=document.getElementById('chars'),saved=document.getElementById('saved');
 const n=chars.firstChild,s=saved.firstChild;
 const b=app.querySelector('.line-input');b.focus({preventScroll:true});b.setSelectionRange(0,0);
 document.execCommand('insertText',false,'Z');
 const typed=current().body.startsWith('Zsynthetic')&&chars.textContent===counts33(current());
 const pending=writePending58&&saved.textContent===tr('保存中…');
 const flushed=flushWrite58()&&!saved58Dirty&&saved.textContent===tr('已保存');
 // A descendant child-list change must not invalidate all rows.
 app.offsetHeight;const temp=document.createTextNode('test');saved.append(temp);app.offsetHeight;temp.remove();app.offsetHeight;
 return {typed,pending,flushed,stable:s===saved.firstChild&&n===chars.firstChild}`);
 const done=new Promise(ok=>cdp.once('Tracing.tracingComplete',ok));await cdp.send('Tracing.end');await done;
 console.log(result,trace);
 const selected=await run(`rowMode34=true;rowSelected34.add(1);paintRowSelect34();
 const b=app.querySelector('.editor-shell.selecting34 ~ .scrolltop35');
 const hidden=b&&getComputedStyle(b).pointerEvents==='none';clearRowSelect34();checkSpace();
 return hidden&&!app.querySelector('.editor-shell.selecting34')`);
 assert.ok(selected);assert.deepEqual(errors,[]);
 assert.deepEqual(result,{typed:true,pending:true,flushed:true,stable:true});
 assert.ok(trace.some(x=>x>0)&&Math.max(...trace)<300,'unexpected whole-editor style invalidation');
}finally{await browser.close()}
