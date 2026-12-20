import assert from 'node:assert/strict';
import fs from 'node:fs';
import {browser,start} from './885/browser.mjs';
const data=[];
try{
 for(const root of [process.argv[2],'.','.',process.argv[2]]){
 const {run,wait,errors,page}=await start(root);
 const rows=await run(`const e=state.entries[0];
 const lines=['12:23 sample','【09:08】 **test**','**10:00** hello','## 2025-03-01 11:12:13 title','12:**23** hi','x: y','literal <script>','- 00:11 row','> 13:24 text','plain',''];
 e.body=Array.from({length:220},(_,i)=>lines[i%lines.length]).join('\\n');
 state.settings.defaultEditorMode='rich';openEntry(e.id);
 window.sameA=()=>Array.from(app.querySelectorAll('.rich-edit28'),(el,i)=>{const tmp=document.createElement('div');tmp.innerHTML=richHtml28(lineText(current())[i]);return tmp.innerHTML===el.innerHTML});
 return sameA()`);
 assert.equal(rows.length,220);assert.ok(rows.every(Boolean));await wait(600);
 const stats=await run(`const e=current(),lines=lineText(e),s=performance.now();let reads=0;
 const desc=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
 Object.defineProperty(Element.prototype,'innerHTML',{...desc,set(v){reads++;desc.set.call(this,v)}});
 try{
 for(let i=0;i<3;i++)editorMount885('<section class="line-editor">'+editorRows705(e,lines)+'</section>');
 return {elapsed:performance.now()-s,writes:reads};
 }finally{Object.defineProperty(Element.prototype,'innerHTML',desc)}`);
 assert.ok(await run('return sameA().every(Boolean)'));assert.deepEqual(errors,[]);
 data.push({candidate:root==='.',...stats});console.log(data.at(-1));await page.close();
 }
 fs.writeFileSync('evidenceAstra/editor.json',JSON.stringify(data));
}finally{await browser.close()}