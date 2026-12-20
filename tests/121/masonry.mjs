import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start(process.argv[2]);
 await run(`const seed=state.entries[0];state.entries=Array.from({length:1000},(_,i)=>({...structuredClone(seed),id:'s'+i,title:'Item '+i,body:'Test '.repeat(i%40+1)}));
 Object.assign(state.settings,{glass41:true,glassRenderB9:'prism',cardView:'grid',gridHeightTrial01:'waterfall',virtualMode100:'prefer'});
 applyTheme();go('home')`);await wait(620);
 const rec=await run(`const p=virtualActive98,q=p.section102;
 let stable=0,writes=0;
 const orig=Element.prototype.matches,before=q.insertBefore;
 Element.prototype.matches=function(s){if(s==='.swipe57,.swipe-paint64')stable++;return orig.call(this,s)};
 virtualUpdate98();Element.prototype.matches=orig;
 q.insertBefore=function(...args){writes++;return before.apply(this,args)};
 let parses=0;
 const html=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
 Object.defineProperty(HTMLTemplateElement.prototype,'innerHTML',{configurable:true,set(v){if(v.includes('data-virtual-row98'))parses++;html.set.call(this,v)}});
 const start=p.created;
 scrollTo({top:16000,behavior:'instant'});virtualUpdate98();
 delete q.insertBefore;
 delete HTMLTemplateElement.prototype.innerHTML;return {stable,writes,parses,added:p.created-start}`);
 console.log(rec);assert.equal(rec.parses,rec.writes);
 assert.deepEqual(await run(`let reads=0;const p={rows:Array.from({length:1000},(_,i)=>({get height(){reads++;return i+1}}))};
 virtualPrefix98(p);reads=0;p.rows[990]={height:1};virtualPrefix98(p,990);return [reads,p.prefix.at(-1)]`),[9,499510]);await wait(420);
 assert.ok(await run(`const p=virtualActive98;let last=-1;for(const n of p.section102.children){
 const i=+n.dataset.virtualRow98;if(i<=last||p.nodes.get(i)?.[0]!==n||n.dataset.open!==p.rows[i].entry.id||Math.abs(parseFloat(n.style.getPropertyValue('--grid-top-trial01'))-p.rows[i].top102)>.1)return false;last=i}
 return p.nodes.size>3&&p.nodes.size===p.section102.childElementCount`));
 assert.deepEqual(errors,[]);assert.ok(!rec.stable&&rec.writes>0&&rec.writes<rec.added);
}finally{await browser.close()}