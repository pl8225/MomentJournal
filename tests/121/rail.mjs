import {start,browser} from '../885/browser.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [out,base,alone]=process.argv.slice(2),data=[];
try{
 for(const [trial,root] of (alone?[alone]:base?[base,'.','.',base,base,'.']:['.']).entries()){
  const {page,run,cdp,wait,errors}=await start(root);
  await run(`Object.assign(state.settings,{glass41:true,glassRenderB9:'prism',cardView:'normal',motion62:true,animations:true});
   applyTheme();state.entries[0].body=Array(120).fill('Test 中文 **A** 🙂').join('\\n');openEntry(state.entries[0].id);
   mode885='deep';diagClear57();diagSet57(true);
   window.rail=app.querySelector('.v12-toolbar');window.io=[];window.marks=[];new MutationObserver(rs=>{for(const q of rs)marks.push(q.target===rail?'rail':q.target.classList.contains('dock46')?'dock':'other')}).observe(app,{attributes:true,subtree:true,attributeFilter:['data-mj-drag']});window.gaps=[];
   for(const k of ['scrollLeft','scrollWidth','clientWidth']){
    const desc=Object.getOwnPropertyDescriptor(Element.prototype,k);
    Object.defineProperty(rail,k,{configurable:true,get(){
     const t=performance.now(),value=desc.get.call(this);
     io.push([k,t,performance.now()-t,this.classList.contains('nav-grabbing'),value,document.body.classList.contains('mj-gesture'),this.hasAttribute('data-mj-drag')]);return value;
    },set:desc.set?function(value){
     const t=performance.now();desc.set.call(this,value);
     io.push(['write',t,performance.now()-t,this.classList.contains('nav-grabbing'),value,document.body.classList.contains('mj-gesture'),this.hasAttribute('data-mj-drag')]);
    }:undefined})
   }
   window.loop120=t=>{if(window.prior120)gaps.push(t-prior120);window.prior120=t;requestAnimationFrame(loop120)};
   requestAnimationFrame(loop120);
   const distances=[60,90,120].map(hz=>{const m={v:1.4,x:0,max98:4000};for(let i=0;i<hz;i++)advanceRailAstra(m,1000/hz);return m.x});
   window.distances=distances`);
  await wait(550);
  const box=await page.locator('.v12-toolbar').first().boundingBox(),x=box.x+Math.min(box.width-25,270),y=box.y+box.height/2;
  const touch=(type,dx=0)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:['touchEnd','touchCancel'].includes(type)?[]:[{x:x-dx,y,id:1}]});
  for(let j=0;j<(base?12:4);j++){
   const requestedHz=[60,90,120][Math.floor(j/4)];
   await run('stopRail86();rail.scrollLeft=0');await wait(220);
   await run('marks.length=io.length=gaps.length=0');
   await touch('touchStart');
   for(let k=1;k<=(j%2?10:3);k++){await touch('touchMove',k*(j%2?22:15));await wait(base?1000/requestedHz:14)}
   await touch('touchEnd');await wait(64);
   if(j===2){
    await touch('touchStart');assert.ok(await run('return !railMomentum86&&Math.abs(gesture17.scroll-rail.scrollLeft)<=1'));
    await touch('touchMove',-32);await touch('touchMove',-56);await touch('touchCancel');
    assert.ok(await run('return !railMomentum86&&!gesture17'));
   }
   await wait(420);
   const r=await run(`const commands=diagReport57().lifecycle96.rows.filter(x=>x.kind==='toolbar-command99');
    return {marks,io,gaps,distances,command:commands.at(${j===2?-2:-1})}`);
   assert.ok(r.command?.writes>0);assert.ok(Math.max(...r.distances)-Math.min(...r.distances)<1);
   const first=r.io.findIndex(a=>a[0]==='write');assert.ok(first>=0);
   const before=r.io.slice(0,first+1);
   r.afterStyle=before.some(a=>a[3]&&['scrollWidth','clientWidth','write'].includes(a[0]));
   data.push({trial,requestedHz:base?requestedHz:null,v:root===base?124:125,j,...r});fs.writeFileSync(out,JSON.stringify(data));
   console.log(trial,j,r.command.firstMoveToWriteMs,r.command.queueMax100,r.afterStyle,JSON.stringify(before.slice(-4)));
   if(!base||root==='.'){
    assert.ok(r.marks.includes('rail')&&!r.marks.includes('dock'));
    assert.ok(!r.afterStyle,'first write must precede grabbing style invalidation');
    assert.equal(before.find(row=>row[0]==='scrollWidth')?.[6],false,'measure before marking drag');
    assert.deepEqual(r.io[first].slice(5),[false,true],'scope drag styles to toolbar');
    assert.ok(await run("return !document.body.classList.contains('mj-gesture')&&!rail.hasAttribute('data-mj-drag')"));
   }
  }
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
