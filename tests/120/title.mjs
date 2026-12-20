import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const [out,base]=process.argv.slice(2),data=[];
try{
 for(const [trial,root] of (base?[base,'.','.',base,base,'.']:['.']).entries()){
  const {run,wait,errors,page}=await start(root);
  await run(`Object.assign(state.settings,{glass41:true,glassRenderB9:'prism',homeHeader56:'compact'});applyTheme();
   const title=titleRoot78;window.calls120=[];titleRoot78=function(){
    const sh=app.querySelector(':scope>.shell');if(!sh)return title();
    const observer=new MutationObserver(()=>{});observer.observe(sh,{childList:true,subtree:true,attributes:true,attributeFilter:['data-root-title78']});
    const t=performance.now(),ret=title(),ms=performance.now()-t;
    const writes=observer.takeRecords().filter(r=>r.attributeName==='data-root-title78'||r.target.matches?.('.header-date56')).length;
    observer.disconnect();calls120.push({ms,writes});return ret
   }`);
  for(const dest of ['settings','calendar','settings']){
   await wait(420);
   const record=await run(`calls120.length=0;const t=performance.now();go('${dest}');const sync=performance.now()-t;
    return new Promise(ok=>requestAnimationFrame(()=>{const first=performance.now()-t;requestAnimationFrame(()=>ok({sync,first,two:performance.now()-t,calls:calls120.slice()}))}))`);
   await wait(280);
   const control=await run(`const sh=app.querySelector(':scope>.shell'),date=sh.querySelector('.header-date56');
    if(!date)throw Error('date missing');const node=date.firstChild;
    titleRoot78();const identical=node===date.firstChild,writes=calls120.at(-1).writes;
    date.textContent='stale';titleRoot78();const repaired=date.textContent===displayDay(day(),'home');
    state.settings.homeHeader56='classic';titleRoot78();const classic=!!sh.querySelector('.top .brand .eyebrow')&&!sh.querySelector('.header-date56');
    state.settings.homeHeader56='compact';titleRoot78();
    return {identical,writes,repaired,classic}`);
   data.push({trial,v:root===base?119:120,dest,record,control});fs.writeFileSync(out,JSON.stringify(data));
   console.log(trial,dest,JSON.stringify(record),control);
   assert.ok(control.repaired&&control.classic);
   if(!base)assert.ok(control.identical&&!control.writes);
  }
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
