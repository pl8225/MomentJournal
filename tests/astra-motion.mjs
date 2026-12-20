import {browser,start} from './885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,errors}=await start();
 const result=await run(`const xs=[60,90,120].map(hz=>{const m={v:1.18,x:0,max98:3000};
 for(let i=0;i<hz;i++)advanceRailAstra(m,1000/hz);return m.x});
 const node=document.createElement('div');app.append(node);
 const a=settle62(node,'X',72,-.25);a.pause();const diffs=[];
 for(const fraction of [.05,.2,.48,.7,.92]){
 a.currentTime=a.effect.getTiming().duration*fraction;
 const g={};resumeSwipeAstra(a,g);
 diffs.push(Math.abs(new DOMMatrixReadOnly(getComputedStyle(node).transform).m41-g.from));
 }
 a.cancel();node.remove();return {xs,diffs}`);
 assert.ok(Math.max(...result.xs)-Math.min(...result.xs)<1e-5);
 assert.ok(Math.max(...result.diffs)<.01);console.log('PASS time integration and interrupted position',JSON.stringify(result));
 await run("openEntry(state.entries[0].id)");
 assert.ok(await run(`const bar=app.querySelector('.v12-toolbar'),button=bar.querySelector('.tool'),next=button.nextSibling;
 const original=JSON.stringify(state.settings.toolOrder);
 gesture17={mode:'reorder',button,bar,originalNext:next,pid:999};bar.append(button);stopGesture17(true);
 return button.nextSibling===next&&JSON.stringify(state.settings.toolOrder)===original&&!gesture17`));
 assert.deepEqual(errors,[]);console.log('PASS reorder cancellation');
}finally{await browser.close()}