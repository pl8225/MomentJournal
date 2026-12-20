import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start(process.argv[2]);
 const res=await run(`Object.assign(state.settings,{settingsMode56:'overview',virtualMode100:'prefer',cardView:'normal'});
 const seed=state.entries[0];state.entries=Array.from({length:300},(_,i)=>({...structuredClone(seed),id:'r'+i}));
 applyTheme();go('home');const p=virtualActive98;
 let checks=0,reads=0;const orig=Element.prototype.matches;
 Element.prototype.matches=function(k){if(k==='.swipe57,.swipe-paint64')checks++;return orig.call(this,k)};
 virtualUpdate98();checks=0;virtualUpdate98();Element.prototype.matches=orig;
 go('calendar');go('settings');const nav=nav55;
 const get=window.getComputedStyle;
 window.getComputedStyle=function(e,...a){if(e===nav)reads++;return get.call(this,e,...a)};
 syncSettingsDetailB4();window.getComputedStyle=get;
 return {checks,reads,hidden:get(nav).display==='none',rows:p.nodes.size}`);
 console.log(res);
 await run("go('home')");await wait(480);
 assert.ok(await run('return virtualActive98.list.isConnected&&virtualActive98.nodes.size>3'));
 assert.deepEqual(errors,[]);assert.ok(res.hidden&&res.checks===0&&res.reads===0&&res.rows>0);
}finally{await browser.close()}