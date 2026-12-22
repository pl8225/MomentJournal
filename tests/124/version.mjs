import assert from 'node:assert/strict';
import {start,browser} from '../885/browser.mjs';

try {
 const {run,errors}=await start();
 for(const lang of ['zh-CN','zh-TW','en','ja']){
  const screen=await run(`state.settings.language=${JSON.stringify(lang)};
   const root=document.createElement('section');
   document.body.appendChild(root);
   try {
    root.innerHTML=mj22About();
    renderChanges81(root);
    ensureChanges81(root.querySelector('.changes78'));
    const first=root.querySelector('.changes78 details');
    const ver=[...root.querySelectorAll('.mj22-brand p')].map(n=>n.innerText.trim()).find(x=>/^V[0-9]/.test(x));
    return {ver,code:MJ_BUILD_CODE,release:first.querySelector('strong').innerText,
     version:first.querySelector('summary small:last-child').innerText,open:first.open,
     text:first.querySelector('li').innerText,expected:changelog81[0][2][uiLocale()][0],
     currentCount:root.querySelectorAll('.current-label79').length};
   } finally {root.remove()}`);
  assert.equal(screen.ver,'V1.28.0');
  assert.equal(screen.code,133);
  assert.equal(screen.release,'V133');
  assert.equal(screen.version,'1.28.0');
  assert.equal(screen.open,true);
  assert.equal(screen.text,screen.expected);
  assert.equal(screen.currentCount,1);
  console.log(lang, screen.ver, screen.release, screen.text);
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
