// Optional, never run against user content. Pause only owned effects at fixed progress.
import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import path from 'node:path';
const [, ,out,root='.']=process.argv;
fs.mkdirSync(out,{recursive:true});
try{
 const {page,run,wait,errors}=await start(root);
 await run(`Object.assign(state.settings,{motion62:true,animations:true,animationSpeed:240,glass41:true,themePreset:'classic',pageAnim32:true,uiZoom:100,recentEnabled37:false});
 const e=state.entries[0];e.title='Morning walk';e.body='A quiet path\\nSunlight through the trees\\nBack by eight';applyTheme();go('home')`);
 await wait(450);
 for(const action of ['entry','return']){
  const names=await run((action==='entry'?'openEntry(state.entries[0].id)':'returnFromCardB10()')+`;
  window.target118=app.querySelector(':scope>.shell,:scope>.editor-shell');
  window.fx118=document.getAnimations().filter(a=>a.effect.target===target118||a.id==='metadata118'||a.id==='exitChrome121');
  fx118.forEach(a=>{a.pause();a.currentTime=0});return fx118.map(a=>a.id||a.animationName)`);
  if(!names.length)throw Error('No entrance');
  console.log(action,names);
  for(const f of [0,.35,1]){
   await run('for(const a of fx118)a.currentTime=a.effect.getTiming().duration*'+f);
   await wait(55);
   await page.screenshot({path:path.join(out,action+'-'+Math.round(f*100)+'.png'),scale:'css'});
  }
  await run('fx118.forEach(a=>a.finish())');await wait(60);
 }
 if(errors.length)throw Error(errors.join());
}finally{await browser.close()}