import {browser,start} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 for(const root of process.argv.slice(2).concat('.')){
  const {page,run,wait,errors}=await start(root);
  await run(`const get=document.getElementById.bind(document);
    window.bleReads=0;document.getElementById=id=>{if(/^ble/.test(id))bleReads++;return get(id)}`);
  const reads=[];
  for(let i=0;i<3;i++){
   await run('bleReads=0');await wait(1050);reads.push(await run('return bleReads'));
  }
  console.log(root==='.'?'candidate':'baseline',reads);
  if(root==='.')assert.ok(reads.every(n=>n<=2));
  const active=await run(`const el=document.createElement('span');el.id='bleValueModal';document.body.append(el);
   Object.assign(ble17,{status:'已连接',value:75,at:Date.now()});bleRefresh();
   ble17.at-=11000;return el.textContent==='75'`);
  assert.equal(active,true);await wait(1200);
  assert.equal(await run("return document.getElementById('bleValueModal').textContent"),'—');
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('PASS synthetic stale reading expires');
}finally{await browser.close()}