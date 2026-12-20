import {browser,start} from '../885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const [base,out,variant]=process.argv.slice(2),data=[];
try{
 for(const [trial,root] of [base,'.','.',base,base,'.'].entries()){
  const {cdp,run,wait,page,errors}=await start(root);
  const trace=[];
  cdp.on('Tracing.dataCollected',packet=>{for(const e of packet.value)if(e.dur&&['UpdateLayoutTree','Layout','Paint','PrePaint','RasterTask','Layerize','FireAnimationFrame'].includes(e.name))trace.push([e.name,e.dur,e.args?.elementCount])});
  for(const glass of variant==='quality'?[true]:trial%2?[true,false]:[false,true]){
   await run(`Object.assign(state.settings,{defaultEditorMode:'markdown',bodySticky47:true,glass41:${glass},uiZoom:100});${variant==='quality'?"state.settings.glassRenderB9='quality';":''}applyTheme();
    state.entries[0].body=Array.from({length:1000},(_,i)=>'Demo 中文 '+i+' **Title** '+('word '.repeat(i%10))).join('\\n');
    openEntry(state.entries[0].id);scrollTo(0,0)`);
   await wait(810);trace.length=0;
   await cdp.send('Tracing.start',{categories:'devtools.timeline',transferMode:'ReportEvents'});
   const r=await run(`return new Promise(ok=>{
    let index=0,frames=[],prior,pinned=0,clip=0,shield=0;const body=app.querySelector('.line-editor');
    function step(t){
     if(prior)frames.push(t-prior);prior=t;
     if(body.hasAttribute('data-body-edge52'))pinned++;
     if(body.style.clipPath)clip++;
     if(body.hasAttribute('data-shield-body-b7'))shield++;
     scrollTo({top:Math.min(index,36-index)*115,behavior:'instant'});
     if(++index<=36)requestAnimationFrame(step);else ok({frames,pinned,clip,shield,variant:state.settings.glassRenderB9,filter:getComputedStyle(app.querySelector('.editbar')).backdropFilter})
    }requestAnimationFrame(step)
   })`);
   await wait(150);
   const done=new Promise(ok=>cdp.once('Tracing.tracingComplete',ok));await cdp.send('Tracing.end');await done;
   assert.ok(r.pinned>0&&(r.clip||r.shield));if(variant==='quality')assert.ok(r.clip>0&&!r.shield);assert.equal(await run('return scrollY'),0);
   data.push({trial,version:root===base?118:119,kind:'sticky-'+glass,r,trace:[...trace]});
   console.log(trial,glass,r.pinned,r.clip,r.shield,Math.max(...r.frames).toFixed(1));
   fs.writeFileSync(out,JSON.stringify(data));
   await run('returnFromCardB10()');await wait(350);
  }
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
