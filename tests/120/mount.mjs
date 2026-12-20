import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start(process.argv[2]||'.');
 await run(`window.primed120=[];const original=headerWrites43;
 headerWrites43=function(...args){
  const body=app.querySelector('.editor-shell>.line-editor');
  if(body&&openingEditorB2)primed120.push([body.style.display,body.contains(document.activeElement)]);
  return original.apply(this,args)
 }`);
 for(const [mode,n,glass,line] of [['rich',21,true,160],['markdown',21,false,160],['markdown',21,true,110],['rich',49,false,160],['markdown',10,true,160],['rich',1000,true,160]]){
  const check=await run(`const e=state.entries[0];
   Object.assign(state.settings,{glass41:${glass},bodySticky47:${glass},animations:${glass},defaultEditorMode:'${mode}',rowLineA4:${line}});
   applyTheme();primed120.length=0;e.body=Array.from({length:${n}},(_,i)=>'**Row** '+i+' 中🙂 '+('x '.repeat(i%7))).join('\\n');
   openEntry(e.id);const b=app.querySelector('.editor-shell>.line-editor'),fields=b.querySelectorAll('.line-input,.rich-edit28');
   return {count:fields.length,visible:!b.style.display&&fields[0].getBoundingClientRect().height>0,prime:primed120[0],natural:b.hasAttribute('data-natural119')}`);
  console.log(mode,n,check);
  assert.equal(check.count,n);assert.ok(check.visible);
  if(n>=21)assert.deepEqual(check.prime,['none',false]);
  if(line<150)assert.equal(check.natural,false);
  await wait(320);
  const input=await run(`const e=current(),before=e.body.split('\\n'),f=app.querySelector('.line-input,.rich-edit28');f.focus({preventScroll:true});
   if(f.tagName==='TEXTAREA')f.setSelectionRange(0,0);else getSelection().collapse(f.firstChild,0);
   document.execCommand('insertText',false,'Z');const after=e.body.split('\\n');
   return [after[0].includes('Z'),after.slice(1).join('\\n')===before.slice(1).join('\\n'),document.activeElement===f]`);
  assert.deepEqual(input,[true,true,true]);await run('returnFromCardB10()');await wait(350);
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
