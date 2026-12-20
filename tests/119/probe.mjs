import assert from 'node:assert/strict';
import {start,browser} from '../885/browser.mjs';
try{const {run,wait,errors}=await start('.');
for(const [uiZoom,font,rowLineA4] of [[100,16,160],[90,16,160],[115,18,150],[100,22,220],[100,12,110],[100,18,160],[100,20,140]]){
 const check=await run(`Object.assign(state.settings,{defaultEditorMode:'markdown',uiZoom:${uiZoom},font:${font},rowLineA4:${rowLineA4}});applyTheme();state.entries[0].body=Array.from({length:170},(_,i)=>['','x','これは日本語','**abc**','🐯','abc 中文🙂😃 '.repeat(i%21),'|'.repeat(i*2),'中文'.repeat(i),'é𝄞🔥👨‍👧‍👧'.repeat(i%19),' '.repeat(i)][i%10]).join('\\n');openEntry(state.entries[0].id);
const fields=Array.from(app.querySelectorAll('textarea.line-input'));const f=fields[0];
function stats(){return fields.map(el=>[el.getBoundingClientRect().height,el.scrollHeight,el.clientWidth])}
const orig=stats(),cs=getComputedStyle(f);
if(fields.length!==170)throw Error('row count');
for(const el of fields){el.style.height='0px';el.style.fieldSizing='fixed'}
const heights=fields.map(x=>Math.max(30,x.scrollHeight+2)); fields.forEach((x,i)=>x.style.height=heights[i]+'px');const after=stats();
const deltas=orig.map((x,i)=>[i,x,after[i]]).filter(([i,a,b])=>Math.abs(a[0]-b[0])>.04||a[2]!==b[2]);
return {natural:!!f.closest('[data-natural119]'),supported:CSS.supports('field-sizing','content')&&CSS.supports('height','calc-size(auto, max(30px, round(nearest, size, 1px) + 2px))'),deltas:deltas.slice(0,2)}`);
console.log(uiZoom,font,rowLineA4,check);
assert.equal(check.natural,check.supported&&rowLineA4>=150);
assert.deepEqual(check.deltas,[]);assert.deepEqual(errors,[]);
await run('returnFromCardB10()');await wait(280)
}
}finally{await browser.close()}