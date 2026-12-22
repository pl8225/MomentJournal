import assert from 'node:assert/strict';
import {start,browser} from '../885/browser.mjs';

const runCase = async (name, f) => {
  if(process.env.MJ_MOOD_ONLY&&!name.includes(process.env.MJ_MOOD_ONLY))return;
  const t0=performance.now();
  try {await f(); console.log('PASS '+name+' ('+Math.round(performance.now()-t0)+' ms)');}
  catch(e){process.exitCode=1;console.error('FAIL '+name+': '+e.stack);}
};
const scale=Number(process.env.MJ_MOOD_TEST_DPR||1);
let page,run,wait,errors,act,cdp;
const inspect = () => run(`
 const host=document.querySelector('#mhost128'),s=host.shadowRoot,box=host.closest('.modal');
 const other=s.querySelector('#other'),note=s.querySelector('#note'),details=s.querySelector('details');
 return {scroll:box.scrollTop,top:other.getBoundingClientRect().top,open:details.open,
   active:s.activeElement===other,input:s.querySelector('#other')===window.motionRefs?.other,
   note:note===window.motionRefs?.note,other:other.value,score:s.querySelector('#score').textContent,
   count:[...s.querySelectorAll('[data-a=word]')].filter(b=>b.dataset.value==='合成<&感受-长标签').length};
`);
async function quick(){
 await run("closeModal();go('home');app.querySelector('[data-quick128]').click()");
}
async function calendar(){
 await run("closeModal();go('home');state.settings.calendarMood128=true;go('calendar')");
}
try {
 ({page,run,wait,errors,cdp}=await start(process.env.MJ_MOOD_TEST_ROOT||'.',scale));
 page.setDefaultTimeout(20000);
 const [width,height]=String(process.env.MJ_MOOD_TEST_VIEWPORT||'360x420').split('x').map(Number);
 await page.setViewportSize({width,height});
 await run("state.settings.animations="+(process.env.MJ_MOOD_MOTION_OFF!=='1')+";state.settings.uiZoom="+Number(process.env.MJ_MOOD_TEST_ZOOM||100)+";applyTheme();go('home')");
 await page.emulateMedia({reducedMotion:process.env.MJ_MOOD_MOTION_OFF==='1'?'reduce':'no-preference'});
 act = a => page.locator('#mhost128 [data-a="'+a+'"]').first();
 await runCase('custom add preserves dialog scroll anchor, focused input and expanded details',async()=>{
  await quick();
  await page.locator('#mhost128 [data-a=rate][data-n="2"]').evaluate(b=>b.click());
  await page.locator('#mhost128 summary').evaluate(b=>b.click());
  const other=page.locator('#mhost128 #other');
  await other.fill('合成<&感受-长标签');
  await wait(210);
  // Center in the scrollable dialog; scrollIntoViewIfNeeded can leave the
  // raw CDP center at the very edge of a short viewport with CSS zoom.
  await act('custom').evaluate(b=>b.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
  await run("let s=document.querySelector('#mhost128').shadowRoot;window.motionRefs={other:s.querySelector('#other'),note:s.querySelector('#note')}");
  const before=await inspect(); assert.ok(before.scroll>25,'fixture must be scrolled before tap'); assert.ok(before.open&&before.active);
  const tap=await act('custom').evaluate(b=>{
   const r=b.getBoundingClientRect(),v=visualViewport,s=b.getRootNode();
   const x=r.x+r.width/2,y=r.y+r.height/2,hit=s.elementFromPoint(x,y);
   return {x,y,visible:x>=v.offsetLeft&&x<v.offsetLeft+v.width&&y>=v.offsetTop&&y<v.offsetTop+v.height,
     hit:hit===b||b.contains(hit),scroll:b.getRootNode().host.closest('.modal').scrollTop}
  });
  assert.ok(tap.visible&&tap.hit,'fixture must aim at the visible Add button: '+JSON.stringify(tap));
  await page.touchscreen.tap(tap.x,tap.y);
  const immediate=await inspect(); await wait(140); const after=await inspect();
  console.log('GEOMETRY',JSON.stringify({viewport:[width,height],before,immediate,after}));
  for(const v of [immediate,after]){
   assert.equal(v.count,1,'custom value round-trips without creating markup');
   assert.equal(v.input,true,'input DOM identity');
   assert.equal(v.note,true,'note DOM identity');
   assert.equal(v.open,true,'manually expanded empty details preserved');
   assert.equal(v.active,true,'custom field retains touch focus');
   assert.equal(v.other,'','cleared only after valid add');assert.equal(v.score,before.score,'tag edit must not change chosen score');
   assert.ok(Math.abs(v.top-before.top)<=2.5,'expected anchor to remain within 2.5 CSS px: '+JSON.stringify({before,v}));
  }
 });
 await runCase('composition does not commit partial custom text or close the sheet on Escape',async()=>{
  await quick();
  const other=page.locator('#mhost128 #other'); await other.focus();
  const select=await run(`
   const host=document.querySelector('#mhost128'),s=host.shadowRoot,o=s.querySelector('#other');
   o.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true,composed:true}));
   o.value='未提交-测试';
   s.querySelector('[data-a=custom]').click();
   const partial=!!s.querySelector('[data-a=word][data-value="未提交-测试"]');
   o.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',isComposing:true,bubbles:true,composed:true}));
   const closing=host.closest('.modalback')?.hasAttribute('data-close64')??false;
   const kept=document.contains(host)&&s.querySelector('#other')===o;
   if(!partial&&kept){
    o.value='已提交-测试';o.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,composed:true}));
    s.querySelector('[data-a=custom]').click();
   }
   return {partial,kept,closing,final:!!s.querySelector('[data-a=word][data-value="已提交-测试"]')};
  `);
  assert.deepEqual(select,{partial:false,kept:true,closing:false,final:true});
  assert.equal(await run("return document.documentElement.dataset.motion"),process.env.MJ_MOOD_MOTION_OFF==='1'?'off':'on');
  await wait(220);
  assert.equal(await run("return !!document.querySelector('#mhost128')"),true,'composition Escape did not start a delayed dismissal');
 });
 await runCase('cancel delete restores the prior form reading position and explicit details state',async()=>{
  await quick(); await act('rate').evaluate(b=>b.click()); await act('save').evaluate(b=>b.click());
  await calendar(); await page.locator('#mcal128 [data-a=edit]').first().evaluate(b=>b.click());
  await page.locator('#mhost128 summary').evaluate(b=>b.click()); await act('delete').scrollIntoViewIfNeeded();
  const pos=()=>run("const h=document.querySelector('#mhost128');return {scroll:h.closest('.modal').scrollTop,expanded:h.shadowRoot.querySelector('details')?.open}");
  await wait(200); const before=await pos(); assert.ok(before.scroll>25&&before.expanded);
  await act('delete').evaluate(b=>b.click()); await act('cancelDelete').evaluate(b=>b.click()); const after=await pos();
  assert.ok(after.expanded,'empty details stays open');
  assert.ok(Math.abs(after.scroll-before.scroll)<=2.5,'should restore form scroll: '+JSON.stringify({before,after}));
 });
 await runCase('in-place options toggles retain focus, button identity and scroll',async()=>{
  await calendar(); await page.locator('#mcalpanel129 [data-a=options]').evaluate(b=>b.click());
  const history=page.locator('#mhost128 [data-a=hist][data-key=toolbar]');
  await history.scrollIntoViewIfNeeded(); await history.focus(); await wait(180);
  const before=await run("const h=document.querySelector('#mhost128');window.mHist=h.shadowRoot.activeElement;return h.closest('.modal').scrollTop");
  assert.ok(before>10,'fixture must scroll before option click');
  await history.press('Enter');
  const after=await run("const h=document.querySelector('#mhost128');return {scroll:h.closest('.modal').scrollTop,same:h.shadowRoot.activeElement===window.mHist,choice:state.settings.historyPosition128}");
  assert.equal(after.choice,'toolbar');assert.ok(after.same,'actual activated focus kept');
  assert.ok(Math.abs(after.scroll-before)<=1,'option scroll remains unchanged');
 });
 await runCase('horizontal month swipe cannot suppress an intentionally initiated new click',async()=>{
  await calendar();
  const result=await run(`
   const p=document.querySelector('#mcalpanel129');
   const before=selectedDate;
   let old=p.querySelector('.calendar button[data-key="'+before+'"]')||p.querySelector('.calendar button[data-a=day]');
   const dispatch=(target,type,{x=0,y=0,ident=4}={})=>{
    const e=new Event(type,{bubbles:true,cancelable:true});
    Object.defineProperties(e,{touches:{value:type==='touchstart'?[{identifier:ident,clientX:x,clientY:y}]:[]},
      changedTouches:{value:type==='touchend'?[{identifier:ident,clientX:x,clientY:y}]:[]}});
    target.dispatchEvent(e);
   };
   dispatch(old,'touchstart',{x:260,y:140});dispatch(old,'touchend',{x:160,y:145});
   const afterSwipe=selectedDate;
   let fresh=[...p.querySelectorAll('.calendar button[data-a=day]')].find(b=>b.dataset.key!==afterSwipe);
   const intended=fresh.dataset.key;
   // A synthetic trailing tap without a new contact must not select a date.
   fresh.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}));
   const afterGhost=selectedDate;
   fresh=[...p.querySelectorAll('.calendar button[data-a=day]')].find(b=>b.dataset.key===intended);
   dispatch(fresh,'touchstart',{x:200,y:145});dispatch(fresh,'touchend',{x:200,y:145});fresh.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}));
   return {before,afterSwipe,afterGhost,intended,actual:selectedDate};
  `);
  assert.notEqual(result.before.slice(0,7),result.afterSwipe.slice(0,7),'one swipe advances a month');
  assert.equal(result.afterGhost,result.afterSwipe,'trailing synthetic click discarded');
  assert.equal(result.actual,result.intended,'new post-swipe touch is never discarded');
 });
 await runCase('cancelled and vertical real touches do not shift month; an actual horizontal contact does',async()=>{
  await calendar();
  const grid=page.locator('#mcalpanel129 .calendar');
  await grid.scrollIntoViewIfNeeded();
  const r=await grid.boundingBox(),y=r.y+Math.min(r.height/3,65),x=r.x+r.width*.78;
  const moment=(type,point)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:point?[{x:point[0],y:point[1],id:42}]:[]});
  const base=await run('return selectedDate');
  await moment('touchStart',[x,y]); await moment('touchMove',[x-72,y]); await moment('touchCancel');
  assert.equal(await run('return selectedDate'),base);
  const rr=await grid.boundingBox(),yy=rr.y+Math.min(rr.height/3,65);
  await moment('touchStart',[x,yy]); await moment('touchMove',[x-4,yy+65]); await moment('touchEnd');
  assert.equal(await run('return selectedDate'),base);
  await grid.scrollIntoViewIfNeeded();
  const rrr=await grid.boundingBox(),yyy=rrr.y+Math.min(rrr.height/3,65);
  await moment('touchStart',[x,yyy]);
  for(let i=1;i<=5;i++)await moment('touchMove',[x-i*20,yyy+i]);
  await moment('touchEnd');
  const after=await run('return selectedDate');
  assert.notEqual(after.slice(0,7),base.slice(0,7));
 });
 await runCase('repeated open/back cancels only the current draft; plain Escape still closes',async()=>{
  await quick();
  for(const close of ['native','escape','native']){
   const input=page.locator('#mhost128 #other');
   assert.equal(await input.inputValue(),'');
   await input.fill('尝试但不保存');
   if(close==='native')assert.equal(await run('return window.androidBack()'),true);
   else await input.press('Escape');
   await page.locator('#mhost128').waitFor({state:'detached',timeout:3000});
   // Reopen from the existing home trigger without rebuilding the whole route.
   await run("app.querySelector('[data-quick128]').click()");
  }
  assert.equal(await page.locator('#mhost128 #other').inputValue(),'');
  assert.equal(await run("return (state.moods128||[]).some(x=>x.tags.includes('尝试但不保存'))"),false);
  await run('closeModal()');
 });
 await runCase('no page errors',async()=>assert.deepEqual(errors,[]));
} finally {await browser.close();}
