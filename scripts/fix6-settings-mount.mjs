// Fix 6（B 续）：设置分区一次性挂载，减少逐节点 append 引起的重复布局
import {readFileSync, writeFileSync} from 'node:fs';
const f = 'native/alpha4-ui.js';
let s = readFileSync(f, 'utf8');

const old = 'let anchor=sh55.querySelector(\':scope>.settings-section\');for(let el of next.values())sh55.append(el);';
const neu = 'let anchor=sh55.querySelector(\':scope>.settings-section\');{let frag=document.createDocumentFragment();for(let el of next.values())frag.append(el);sh55.append(frag);}/* Fix 6: 分区一次性挂载 */';
if (!s.includes('Fix 6: 分区一次性挂载')) {
  if (!s.includes(old)) throw new Error('section append anchor missing');
  s = s.split(old).join(neu);
}

// 预览渲染延后到首帧之后（用户看到界面后再算预览），避免把开销压在进入设置的同一帧
const oldShow = "const showBeforeA7=showSettings55;showSettings55=function(){let r=showBeforeA7();paintBackupA7();return r};";
if (!s.includes('Fix 6: 预览延后到空闲')) {
  if (!s.includes(oldShow)) throw new Error('showSettings55 anchor missing');
  const neuShow = oldShow + `
/* Fix 6: 设置首帧只做布局；预览在空闲帧补算，避免与首开渲染抢同一帧（不把成本转移到启动） */
let fix6PreviewTask=0;
function fix6SchedulePreviews(){
  if(fix6PreviewTask)cancelAnimationFrame(fix6PreviewTask);
  fix6PreviewTask=requestAnimationFrame(()=>{fix6PreviewTask=requestAnimationFrame(()=>{
    fix6PreviewTask=0;try{if(view==='settings'&&typeof updatePreviewsA6==='function')updatePreviewsA6()}catch(e){}
  })});
}
const fix6Show=showSettings55;showSettings55=function(){let r=fix6Show();fix6SchedulePreviews();return r};`;
  s = s.split(oldShow).join(neuShow);
}
writeFileSync(f, s, 'utf8');
console.log('fragment mount + deferred previews');
