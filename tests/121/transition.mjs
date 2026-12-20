import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const [out,root='.']=process.argv.slice(2),rows=[];
try{
 const {run,wait,errors}=await start(root);
 await run(`Object.assign(state.settings,{motion62:true,animations:true,pageAnim32:true,animationSpeed:240,glass41:true,glassRenderB9:'prism',respectReducedMotion:true});
 applyTheme();go("home");window.read121=()=>{const el=app.querySelector('.editor-shell,.shell'),a=flights116.get(app)?.a;
 return [performance.now(),view,+getComputedStyle(el).opacity,a?.currentTime,el.getBoundingClientRect().top,scrollY,!!document.querySelector('[data-exit121]'),getComputedStyle(el).transform]}`);
 await wait(470);
 for(const ms of [100,260,240,600])for(const back of [false,true]){
  const data=await run(`state.settings.animationSpeed=${ms};const t=performance.now();${back?'returnFromCardB10()':'openEntry(state.entries[0].id)'};
   const samples=[read121()];return new Promise(ok=>requestAnimationFrame(function track(){
    samples.push(read121());if(performance.now()-t<${ms*1.4+180})requestAnimationFrame(track);else ok({t,samples})}))`);
  rows.push({back,ms,...data});fs.writeFileSync(out,JSON.stringify(rows));
 }
 await run("Object.assign(state.settings,{animationSpeed:260,setNav43:'cards',settingsMode56:'hybrid',settingsMotion56:true});applyTheme();go('settings');");
 for(let i=0;i<10;i++){
  assert.ok(await run(`const [a,b]=nav55.querySelectorAll('button');slideNav56(a,b);const old=navAnim56;
   slideNav56(b,a);old.dispatchEvent(new Event('finish'));
   return navAnim56!==old&&nav55.querySelectorAll('.nav-indicator56').length===1`));
  await wait(450);
  assert.ok(await run("return !navAnim56&&!nav55.querySelector('.nav-indicator56')&&!nav55.classList.contains('moving65')"));
 }
 assert.deepEqual(errors,[]);
 for(const {back,samples:s} of rows){
  assert.ok(s[0][2]<=.4&&s.at(-1)[2]===1&&s.every(x=>x[7]==='none'));
  assert.equal(s[0][6],back);assert.ok(!s.at(-1)[6]);
  assert.ok(s.some(x=>x[2]>.41&&x[2]<.98));
  assert.ok(s.every((x,i)=>!i||x[2]+.001>=s[i-1][2]),'opacity reversal');
 }
 console.log('PASS eight transitions and ten reversals');
}finally{await browser.close()}