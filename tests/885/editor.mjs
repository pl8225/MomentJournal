import {browser,start} from './browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start();
 await run("mode885='deep';diagSet57(true);state.settings.history32=true");
 for(const rich of [true,false]){
 const v=await run(`const e=state.entries[0];state.settings.defaultEditorMode='${rich?'rich':'source'}';
 e.body=Array(120).fill('**A** 𠮷').join('\\n');const orig=snapshot32(e);
 const same=!historyChanged885(orig,e);openEntry(e.id);
 const count=app.querySelectorAll('${rich?'.rich-edit28':'.line-input'}').length;
 updateField('body',e.body+' last');const changed=historyChanged885(orig,e);
 return {same,changed,count,original:!orig.body.endsWith('last')}`);
 assert.deepEqual(v,{same:true,changed:true,count:120,original:true});
 await wait(450);
 assert.ok(await run("returnFromCardB10();return !writePending58&&!saved58Dirty&&state.entries[0].body.endsWith(' last')"));
 await wait(400);
 }
 assert.deepEqual(errors,[]);console.log('PASS 120 rows rich + source, Unicode immutable snapshot, last change and barrier');
}finally{await browser.close()}