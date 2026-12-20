import {browser,start} from '../tests/885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start();
 await run('window.fixture=structuredClone(state.entries[0])');
 for(const layout of ['normal','grid']){
  await run(`state.entries=Array.from({length:601},(_,i)=>({...structuredClone(fixture),id:'a'+i,title:'T'+i,body:'test '.repeat(1+i%40)}));
  Object.assign(state.settings,{virtualMode100:'prefer',cardView:'${layout}',gridHeightTrial01:'waterfall',recentEnabled37:false});applyTheme();go('home');scrollTo(0,0)`);
  await wait(500);
  await run(`multi32=true;chosen32.clear();window.keyA=virtualActive98.list.querySelector('.entry[data-open]').dataset.open;chosen32.add(keyA);paintRecordSelection57()`);
  for(const y of [6500,13500,0]){
   await run('scrollTo({top:'+y+',behavior:"instant"})');await wait(400);
   const result=await run(`const p=virtualActive98,cards=[...p.list.querySelectorAll('.entry[data-open]')];
    return [p.masonry||false,cards.length>0,cards.some(n=>n.dataset.open===keyA),cards.every(n=>n.getAttribute('aria-pressed')===String(n.dataset.open===keyA)&&n.classList.contains('selected57')===(n.dataset.open===keyA))]`);
   console.log(layout,y,result);assert.deepEqual(result,[layout==='grid',true,y===0,true]);
  }
  await run('multi32=false;chosen32.clear();paintRecordSelection57()');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}