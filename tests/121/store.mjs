import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const [out,root='.']=process.argv.slice(2),results=[];
try{
 const {run,wait,errors}=await start(root);
 await run(`ND260.saveJournalAsync68=()=>{throw Error('async')};go('settings');mode885='deep';diagClear57();diagSet57(true);
 window.barrierCount=0;window.reject121=false;window.themeCount=0;
 const realTheme=applyTheme;applyTheme=function(...a){themeCount++;return realTheme.apply(this,a)};
 const commit=db253.commitJournal68;
 db253.commitJournal68=function(...args){barrierCount++;return reject121?JSON.stringify({ok:false}):commit.apply(this,args)};
 db253.profileJournal121=function(...args){const reply=JSON.parse(db253.commitJournal68(...args));return JSON.stringify({...reply,us121:[1,2,3,4,5,6,7,8,9],forbidden:'private'})};
 window.x121=row54(app,['editorLocateA2','test',[['smart','smart'],['off','off'],['center','center']]]).querySelector('select');
 window.step121=async value=>{
 const before=barrierCount;themeCount=0;const t=performance.now();
 x121.value=value;x121.dispatchEvent(new Event('input'));x121.dispatchEvent(new Event('change'));
 const sync=performance.now()-t;
 const first=await new Promise(ok=>requestAnimationFrame(()=>ok(performance.now()-t)));
 const disk=JSON.parse(MJStore253.getItem('momentJournal.v1')).settings.editorLocateA2;
 const sample=sample885.details.data.filter(x=>x.name==='sync-bridge').at(-1);
 return {disk,themeCount,sync,first,sample,commits:barrierCount-before}
 }`);
 await wait(490);
 for(const n of [6,300]){
  await run(`state.entries=Array.from({length:${n}},(_,i)=>({...structuredClone(state.entries[0]),id:'row'+i,body:'文'.repeat(500)}));`);
  for(const mode of ['off','center','smart','center','off','smart']){
   const s=await run('return step121("'+mode+'")');results.push({n,...s});
   assert.equal(s.disk,mode);assert.equal(s.commits,1);
  }
 }
 fs.writeFileSync(out,JSON.stringify(results));
 assert.ok(await run(`reject121=true;return step121("center").then(r=>r.disk==='smart'&&saved58Dirty&&writePending58)`));
 assert.ok(await run(`reject121=false;flushWrite58();return JSON.parse(MJStore253.getItem("momentJournal.v1")).settings.editorLocateA2==='center'`));
 assert.deepEqual(errors,[]);
 assert.ok(results.every(x=>!x.themeCount&&x.sample?.us121?.length===9&&!JSON.stringify(x.sample).includes('private')));
 console.log('PASS preference CAS, negative receipt, retry and diagnostic allowlist');
}finally{await browser.close()}