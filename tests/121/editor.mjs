import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const [out,base]=process.argv.slice(2),rows=[];
try{
 for(const [trial,root] of (base?[base,'.','.',base,base,'.']:['.']).entries()){
  const {run,page,wait,errors,cdp}=await start(root);
  await cdp.send('Performance.enable');const layouts=async()=> (await cdp.send('Performance.getMetrics')).metrics.find(x=>x.name==='LayoutCount').value;
  await run(`window.stats121={};window.pref121=0;const setter=MJStore253.setItem;
   MJStore253.setItem=function(k,...a){if(k==='momentJournal.positions58')pref121++;return setter.call(this,k,...a)};
   const geom=headerWrites43;headerWrites43=function(){const t=performance.now(),a=geom();stats121.header??=performance.now()-t;return a};
   const mount=finishEditorMountB2;finishEditorMountB2=function(){const t=performance.now();mount();stats121.mount=performance.now()-t};
   const get=Element.prototype.querySelectorAll;Element.prototype.querySelectorAll=function(s){
    if(s==='.line-editor .rich-edit28')stats121.scans++;
    return get.call(this,s)};
   const lines=editorRows705;editorRows705=function(...args){const t=performance.now(),a=lines(...args);stats121.html=performance.now()-t;return a};
   window.p121=()=>new Promise(ok=>requestAnimationFrame(()=>ok(performance.now())));
   window.edit121=async()=>{
    const e=state.entries[0],c=recordList95().querySelector('[data-open]');stats121={scans:0};pref121=0;
    const t=performance.now();openEntry(e.id,c);const sync=performance.now()-t;
    const first=await p121()-t,two=await p121()-t;
    const body=app.querySelector('.line-editor'),fields=body.querySelectorAll('.rich-edit28,.line-input');
    const input=fields[0];input.focus({preventScroll:true});
    const ready=performance.now()-t;
    if(input.tagName==='TEXTAREA')input.setSelectionRange(0,0);else getSelection().collapse(input.firstChild,0);
    document.execCommand('insertText',false,'Z');
    const typed=e.body.startsWith('Z')||e.body.startsWith('**Z');
    input.blur();
    return {...stats121,sync,first,two,ready,typed,count:fields.length,natural:body.hasAttribute('data-natural119')};
   }`);
  const cases=base?[[5,160,100],[21,160,100],[49,150,100],[120,110,90],[1000,160,100]]:[[49,150,100],[120,110,90]];
  for(const [n,line,z] of cases)for(const format of ['rich','markdown']){
   await run(`Object.assign(state.settings,{defaultEditorMode:'${format}',bodySticky47:true,uiZoom:${z},rowLineA4:${line},glass41:true,glassRenderB9:'prism',animations:true,motion62:true,restorePos32:true,recentEnabled37:false});
    const e=state.entries[0];e.body=Array.from({length:${n}},(_,i)=>'文字 🙂 **a** '+i+' abc '.repeat(i%23===12?85:i%6)).join('\\n');
    e.date=day();e.updated=Date.now();applyTheme();go('home')`);
   await wait(350);const a=await layouts(),r=await run('return edit121()');r.layouts=await layouts()-a;
   await wait(350);
   const back=await run(`const t=performance.now();returnFromCardB10();return {exit:performance.now()-t,pref121,route:view}`);
   rows.push({v:root==='.'?125:124,trial,n,format,line,z,...r,...back});fs.writeFileSync(out,JSON.stringify(rows));
   assert.equal(r.count,n);assert.ok(r.typed);assert.equal(back.route,'home');assert.ok(back.pref121<=1);
   await wait(400)
  }
  console.log(trial,root,rows.length);assert.deepEqual(errors,[]);await page.close();
 }
 if(!base)assert.ok(rows.every(x=>x.scans===0));
}finally{await browser.close()}