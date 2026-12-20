// Runs on the Actions runner in Chrome against generated JS and a mock native store.
import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start();
 await run(`const seed=state.entries[0];state.entries=Array.from({length:572},(_,i)=>({...structuredClone(seed),id:'row-'+i,title:'Test '+i,pinned32:false,body:'Sample '.repeat(i%12+1),date:day(new Date(Date.now()-i*86400000)),updated:Date.now()-i*1000}));
 Object.assign(state.settings,{virtualMode100:'prefer',recentEnabled37:false,animations:false,cardView:'normal',gridHeightTrial01:'row',uiZoom:100});applyTheme();go('home');`);
 for(const layout of ['normal','compact','large','grid']){
  await run("state.settings.cardView='"+layout+"';applyTheme();renderHome();window.scrollTo(0,0)");
  await wait(400);
  await run("window.scrollTo({top:document.scrollingElement.scrollHeight*.61,behavior:'instant'})");
  await wait(650);
  const before=await run(`const items=Array.from(recordList95().querySelectorAll('.entry[data-open]'));
   const card=items.find(e=>{const r=e.getBoundingClientRect();return r.bottom>160&&r.top<innerHeight-120});
   if(!card||!virtualActive98||virtualActive98.start<=0)return null;
   const result={id:card.dataset.open,top:card.getBoundingClientRect().top};
   openEntry(result.id,card);return result;`);
  assert.ok(before,'missing deep card in '+layout);
  await wait(250);assert.equal(await run('return view'),'editor');
  const instant=await run('returnFromCardB10();return virtualActive98?.returnIndex114??-1');
  assert.ok(instant>0,'missing initial anchor '+layout);
  await wait(650);
  const delta=await run(`const card=Array.from(recordList95().querySelectorAll('.entry[data-open]')).find(e=>e.dataset.open===${JSON.stringify(before.id)});return card?Math.abs(card.getBoundingClientRect().top-(${before.top})):null`);
  assert.ok(delta!==null&&delta<=6,layout+' card displacement '+delta);
  assert.deepEqual(errors,[]);console.log('PASS',layout,'anchor error px',delta);
 }
}finally{await browser.close()}
