import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,page,wait,errors}=await start();
 await run(`Object.assign(state.settings,{animations:true,motion62:true,animationSpeed:220,pageAnim32:true,respectReducedMotion:true,glass41:true,editorLocateA2:'off',recentEnabled37:false,defaultEditorMode:'rich'});
 applyTheme();go('home');window.first118=()=>recordList95().querySelector('.entry[data-open]');
 window.clean118=()=>!flights116.has(app)&&![...effects116].some(a=>a.id==='metadata118'||a.id==='route116');
 window.active118=()=>app.querySelector(':scope>.editor-shell,:scope>.shell');
 window.open118=()=>{const item=first118();openEntry(item.dataset.open,item)};
 window.route118=()=>flights116.get(app)?.a;`);
 const step=await run(`const stats=[];for(const hz of [60,90,120]){
 const path=arrive118(0,160,1.1,275),sample=[];
 for(let t=0;t<275;t+=1000/hz)sample.push(sample62(path,t,275)[0]);
 sample.push(sample62(path,275,275)[0]);stats.push({hz,last:sample.at(-1),reversal:sample.some((v,i)=>i&&v<sample[i-1])});
 }return stats`);
 assert.ok(step.every(s=>s.last===160&&!s.reversal));console.log('step simulation',step);
 await wait(360);
 // Fixed time samples distinguish ownership and trajectory from route success.
 const trajectory=await run(`open118();const root=active118(),title=root.querySelector('.titleinput'),body=root.querySelector('.line-editor');
 const a=route118(),meta=root.getAnimations({subtree:true}).filter(x=>x.id==='metadata118');
 if(meta.length!==3)throw Error('wrong header count '+meta.length);
 const samples=[];
 for(const fraction of [0,.15,.4,.65,.95]){
 for(const fx of [a,...meta]){fx.pause();fx.currentTime=fraction*fx.effect.getTiming().duration}
 samples.push({fraction,body:body.getBoundingClientRect().top,title:title.getBoundingClientRect().top,opacity:+getComputedStyle(root).opacity,transform:getComputedStyle(root).transform});
 }
 a.cancel();return samples`);
 console.log('editor',trajectory);
 assert.ok(trajectory.every((q,i)=>q.transform==='none'&&q.body===trajectory[0].body&&(!i||q.opacity>trajectory[i-1].opacity&&q.title<=trajectory[i-1].title)));
 assert.ok(trajectory[0].title-trajectory.at(-1).title>3.8);
 await wait(60);
 assert.ok(await run('return clean118()&&getComputedStyle(active118()).opacity==="1"'));
 const cycles=await run(`const old=[];
 for(let i=0;i<6;i++){
  returnFromCardB10();old.push(route118());
  open118();old.push(route118());
 }
 returnFromCardB10();return old.every(a=>a.playState==='idle')&&route118().effect.target===active118()`);
 assert.ok(cycles);await wait(380);
 assert.ok(await run('return clean118()&&view==="home"&&scrollY===0&&getComputedStyle(active118()).transform==="none"'));
 await run(`open118();state.settings.pageAnim32=false;applyTheme()`);await wait(55);
 assert.ok(await run('return clean118()'));
 await run('returnFromCardB10();state.settings.pageAnim32=true;newDialog()');
 assert.ok(await run('return view==="editor"&&route118()?.effect.target===active118()'));
 await run('returnFromCardB10();state.settings.animations=false;applyTheme();open118()');
 assert.ok(await run('return active118().getAnimations().length===0'));
 await run(`returnFromCardB10();state.settings.animations=true;applyTheme();const e=state.entries.find(x=>x.id===first118().dataset.open);
 e.body=Array(1000).fill('synthetic').join('\\n');open118();window.longRoot=active118();`);
 assert.ok(await run('return longRoot.querySelectorAll(".journal-line").length===1000&&getComputedStyle(longRoot).transform==="none"'));
 await run(`const f=longRoot.querySelector('.journal-line [contenteditable],.journal-line textarea');f.focus({preventScroll:true});
 window.vh118=450;Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>vh118});visualViewport.dispatchEvent(new Event('resize'));
 returnFromCardB10();vh118=754;visualViewport.dispatchEvent(new Event('resize'));scrollTo({top:310,behavior:'instant'});window.dispatchEvent(new WheelEvent('wheel'))`);
 await wait(460);assert.ok(await run('return view==="home"&&clean118()&&Math.abs(scrollY-310)<2'));
 await run("open118();read75()");
 assert.ok(await run("return !!overlay.querySelector('.reader76')"));
 await run("overlay.querySelector('#readerClose76').click()");await wait(360);
 assert.ok(await run("return !overlay.firstElementChild&&view==='editor'"));
 await run('returnFromCardB10();go("calendar");go("home");go("settings");go("home");window.dispatchEvent(new Event("pagehide"))');
 await wait(60);assert.ok(await run('return clean118()&&!effects116.size'));
 await page.emulateMedia({reducedMotion:'reduce'});await wait(65);
 assert.ok(await run('open118();return !active118().getAnimations({subtree:true}).some(a=>a.id==="metadata118"||a.id==="route116")'));
 assert.deepEqual(errors,[]);console.log('PASS immediate reentry, cancellation, new, long, viewport, manual scroll, reader, hide and reduced motion');
}finally{await browser.close()}