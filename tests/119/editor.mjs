import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [base,out]=process.argv.slice(2),results=[];
try{
 for(const [round,root] of [base,'.','.',base,base,'.'].entries()){
  const {run,wait,page,errors}=await start(root);
  await run(`window.tasks=[];new PerformanceObserver(l=>tasks.push(...l.getEntries().map(x=>[x.startTime,x.duration]))).observe({type:'longtask'});
  Object.assign(state.settings,{glass41:true,motion62:true,animations:true});applyTheme()`);
  for(const n of [10,120,1000])for(const mode of ['rich','markdown']){
   const r=await run(`state.settings.defaultEditorMode='${mode}';
    const e=state.entries[0];window.original=Array.from({length:${n}},(_,i)=>i===0?'First':i%47===0?'长行 🌱 '.repeat(150):'L'+i+' **中文** 你好 🙂 '+('text '.repeat(i%9)));
    e.body=original.join('\\n');tasks.length=0;
    const t=performance.now();openEntry(e.id);const sync=performance.now()-t;
    const f=app.querySelector('.line-input,.rich-edit28');if(!f)throw Error('no field');
    return new Promise(ok=>requestAnimationFrame(()=>{
     const rect=f.getBoundingClientRect(),geometry=performance.now()-t;
     requestAnimationFrame(()=>ok({t,sync,geometry,height:rect.height,two:performance.now()-t,natural:!!f.closest('[data-natural119]')}))
    }))`);
   const action=await run(`const f=app.querySelector('.line-input,.rich-edit28'),t=performance.now();
    f.focus({preventScroll:true});
    if(f.tagName==='TEXTAREA')f.setSelectionRange(0,0);else getSelection().collapse(f.firstChild,0);
    const focused=performance.now()-t;
    if(!document.execCommand('insertText',false,'Z'))throw Error('input');
    const typed=performance.now()-t;
    return new Promise(ok=>requestAnimationFrame(()=>ok({focused,typed,echo:performance.now()-t,first:lineText(current())[0]})))`);
   assert.equal(action.first,'ZFirst');
   await wait(140);
   const format=await run(`const f=app.querySelector('.line-input,.rich-edit28');
    if(f.tagName==='TEXTAREA')f.setSelectionRange(0,1);else{
     const text=document.createTreeWalker(f,NodeFilter.SHOW_TEXT).nextNode();getSelection().setBaseAndExtent(text,0,text,1)}
    fmtSession27={id:current().id,i:0,a:0,z:1};
    const t=performance.now();applyFormat27('bold');const duration=performance.now()-t;
    return new Promise(ok=>requestAnimationFrame(()=>ok({duration,frame:performance.now()-t,first:lineText(current())[0]})))`);
   assert.match(format.first,/\*\*Z\*\*/);
   await wait(150);
   const check=await run(`const body=current().body.split('\\n');return {rows:body.length,unchanged:original.slice(1).every((v,i)=>body[i+1]===v),tasks:tasks.slice()}`);
   assert.equal(check.rows,n);assert.ok(check.unchanged);
   results.push({round,v:root===base?118:119,n,mode,...r,action,format,...check});
   fs.writeFileSync(out,JSON.stringify(results));console.log(round,mode,n,r.sync.toFixed(1),r.two.toFixed(1),format.first);
   await run("returnFromCardB10()");await wait(340);
  }
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
