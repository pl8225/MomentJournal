import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start(process.argv[2]);
 const results=[];
 for(const mode of ['off','smart','center']){
  await run(`Object.assign(state.settings,{toolbarPosition:'sticky-bottom',editorLocateA2:'${mode}',uiZoom:100});applyTheme();openEntry(state.entries[0].id);
   window.f=app.querySelector('.line-input,.rich-edit28');f.focus({preventScroll:true});
   window.v121=(a,b)=>{Object.defineProperty(window,'innerHeight',{value:a,configurable:true});Object.defineProperty(visualViewport,'height',{value:b,configurable:true});visualViewport.dispatchEvent(new Event("resize"));
   measureDock46();return app.querySelector('.editor-shell').style.getPropertyValue('--dock-keyboard46')}`);
  await wait(125);
  const seq=await run("return [v121(462,170),v121(462,462),v121(754,462),v121(754,754),v121(462,170)]");
  await wait(340);
  seq.push(await run("return app.querySelector('.editor-shell').style.getPropertyValue('--dock-keyboard46')"));
  console.log(mode,seq);results.push(seq);
  await run("v121(754,754);f.blur();returnFromCardB10()");await wait(320);
 }
 assert.deepEqual(errors,[]);for(const a of results)assert.deepEqual(a,['0px','0px','292px','0px','0px','292px']);
}finally{await browser.close()}