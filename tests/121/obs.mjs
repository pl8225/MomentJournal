import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const [out,root='.']=process.argv.slice(2),rows=[];
try{
 const {run,wait,errors}=await start(root);
 await run(`window.baseScroll121=window.scrollTo;window.pending121=0;window.peak121=0;
 window.MJSecurityNative={safeInsets:async()=>{pending121++;peak121=Math.max(peak121,pending121);await new Promise(ok=>setTimeout(ok,75));pending121--;return {parentBottomPx:120,webScrollPx:50,unsafe:'secret'}}};
 Object.assign(state.settings,{motion62:true,pageAnim32:true,animationSpeed:240,editorLocateA2:'off',animations:true});
 state.entries[0].body=Array(49).fill('synthetic XYZ 演示').join('\\n');applyTheme();go('home')`);
 await wait(500);
 for(const mode of ['off','standard','target','deep','deep','target','standard','off','target','standard','off','deep']){
  const r=await run(`const mode="${mode}";diagSet57(false);mode885=mode==='off'?'standard':mode;scopesOn885=new Set(['editor','layout','routes']);diagClear57();if(mode!=='off')diagSet57(true);
   const hooked=window.scrollTo!==baseScroll121;const t=performance.now();openEntry(state.entries[0].id);
   const sync=performance.now()-t;const samples=[];
   return new Promise(ok=>requestAnimationFrame(function frame(){
    samples.push(performance.now()-t);if(samples.at(-1)<440)requestAnimationFrame(frame);else ok({sync,samples,hooked})}))`);
  assert.equal(r.hooked,['deep','target'].includes(mode));
  const meta=await run(`peak121=0;const fields=app.querySelectorAll('.rich-edit28,.line-input');
   fields[0].focus({preventScroll:true});const start=performance.now();
   for(let i=0;i<30;i++){window.dispatchEvent(new Event('resize'));window.scrollTo(0,scrollY)}
   return {probeMs:performance.now()-start}`);
  await wait(245);
  const info=await run(`const report=diagReport57(),d=report.details||[];
   const focus=report.focus125?.find(x=>x.stage==='focus'&&x.name==='ime118');
   const spans=d.filter(x=>x.name==='ime118'&&x.stage==='insets-sample');
   const stat={focusMode:focus?.mode125,hasNative:d.some(x=>x.name==='ime118'&&Number.isFinite(x.bridgeMs)),peak:peak121,reads:spans.length,detail:d.length,routeSamples:d.filter(x=>x.name==='route-motion121').length,
    safe:!JSON.stringify(d).includes("secret")&&!JSON.stringify(d).includes("synthetic XYZ")};
   diagSet57(false);stat.clean=window.scrollTo===baseScroll121&&!stopIme118;
   document.activeElement?.blur();returnFromCardB10();return stat`);
  rows.push({mode,...r,...meta,...info});fs.writeFileSync(out,JSON.stringify(rows));
  if(root==='.'&&r.hooked)assert.ok(info.hasNative&&info.focusMode==='off',JSON.stringify(info));
  assert.ok(info.safe&&info.clean&&info.reads<=12);await wait(400);
 }
 assert.deepEqual(errors,[]);
 assert.ok(rows.every(x=>!x.hooked||x.routeSamples>0&&x.peak<=1));
 console.log('PASS diagnostic modes, scope, teardown and single in-flight IME sampling');
}finally{await browser.close()}