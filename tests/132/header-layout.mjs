import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';

const {chromium}=createRequire(import.meta.url)(process.env.MJ_PLAYWRIGHT||'playwright-core');
const root=resolve(process.argv[2]||'.'), baseline=process.argv.includes('--baseline');
const text=path=>readFileSync(resolve(root,path),'utf8');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
const errors=[];
const matrix=[
 [320,100,'zh-CN','float','smart',true,'top'],[360,100,'zh-CN','float','smart',true,'top'],
 [393,100,'en','full','top',true,'top'],[412,100,'ja','none','smart',true,'top'],
 [360,85,'zh-TW','float','smart',true,'top'],[360,120,'en','float','smart',true,'top'],
 [320,120,'en','float','smart',true,'top'],[320,140,'ja','full','smart',true,'top'],[393,100,'zh-CN','float','top',false,'top'],
 [393,100,'zh-CN','float','smart',true,'toolbar'],[720,100,'en','float','smart',true,'top']
];
const near=(a,b,what)=>assert.ok(Math.abs(a-b)<=0.55,`${what}: ${a} → ${b}`);
const cleanShift=(a,b,tag)=>{
 near(a.head.h,b.head.h,tag+' header height');
 near(a.dock.y,b.dock.y,tag+' toolbar top');
 near(a.body.y,b.body.y,tag+' editor top');
 near(a.scroll,b.scroll,tag+' scrollY');
 near(a.viewport.h,b.viewport.h,tag+' viewport');
 assert.equal(a.focus,b.focus,tag+' body focus');
 assert.deepEqual(a.controls.map(c=>c.a),b.controls.map(c=>c.a));
 for(let i=0;i<a.controls.length;i++)for(const k of ['x','y','w','h'])near(a.controls[i][k],b.controls[i][k],tag+' control '+a.controls[i].a+' '+k);
};
const boxScript=`(()=>{
 const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}};
 const h=document.querySelector('.editbar'),d=document.querySelector('.dock46'),body=document.querySelector('.line-editor'),s=h.querySelector('#saved'),field=body.querySelector('.line-input,.rich-edit28');
 const controls=[...h.querySelectorAll('button:not(.matches75 button)')].filter(e=>!e.hidden).map(e=>({a:e.dataset.act||(e.classList.contains('live-hr')?'hr':'find'),...rect(e)}));
 return{head:rect(h),dock:rect(d),body:rect(body),s:{text:s.textContent,visible:!!s.getClientRects().length,position:getComputedStyle(s).position,pointer:getComputedStyle(s).pointerEvents,...rect(s)},controls,scroll:scrollY,focus:document.activeElement===field,viewport:{h:visualViewport.height},search:!!h.querySelector('.matches75')};
})()`;
try{
 const page=await browser.newPage({viewport:{width:360,height:780},deviceScaleFactor:2.5,isMobile:true,hasTouch:true,locale:'zh-CN'});
 page.on('pageerror',e=>errors.push(String(e)));
 await page.setContent(text('www/index.html').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));
 await page.addScriptTag({content:text('tests/alpha3-browser.py').split("mock='''")[1].split("'''")[0]});
 await page.addScriptTag({content:text('www/js/app-alpha1.js')});
 await page.waitForTimeout(200);
 const evaluate=code=>page.evaluate(`(()=>{${code}})()`);
 const snap=()=>page.evaluate(boxScript);
 const pulse=hz=>evaluate(`ble17.value=${hz};ble17.at=Date.now();bleRefresh();`);
 const auto=txt=>evaluate(`updateField('body',${JSON.stringify(txt)});return ${boxScript};`);
 const fps=()=>evaluate('return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));');
 const field=page.locator('.line-editor :is(.line-input,.rich-edit28)').first();
 await evaluate("go('home');newDialog();const seed=current();document.body.dataset.test132=seed.id;");
 let baselineJumps=0;
 for(const [width,zoom,lang,shell,dock,hr,history] of matrix){
  const id=[width,zoom,lang,shell,dock,hr,history].join('/');
  await page.setViewportSize({width,height:780});
  await evaluate(`flushWrite58();go('home');state.settings.animations=false;state.settings.language='${lang}';state.settings.uiZoom=${zoom};state.settings.editorShell44.style='${shell}';state.settings.toolbarPosition='sticky-${dock}';state.settings.historyPosition128='${history}';state.settings.defaultEditorMode='markdown';const e=state.entries.find(e=>e.id===document.body.dataset.test132);e.body='时记测试';showLive17=${hr};ble17.status='已连接';ble17.value=98;ble17.at=Date.now();applyTheme();openEntry(e.id);`);
  await field.focus();await fps();
  const clean=await snap();assert.equal(clean.focus,true,id+' focus initial');
  const pending=await auto('时记输入');assert.ok(pending.s.visible,id+' pending must be visible');
  await fps();const dirty=await snap();await pulse(104);await fps();const digits=await snap();
  await evaluate('flushWrite58()');await fps();const saved=await snap();
  if(baseline){
   const diff=Math.max(pending.head.h,dirty.head.h,digits.head.h)-clean.head.h;
   if(diff>5){baselineJumps++;console.log('BASELINE WRAPS',id,'header',clean.head.h,'→',Math.max(pending.head.h,dirty.head.h,digits.head.h),'dock',clean.dock.y,'→',digits.dock.y)}
   continue;
  }
  for(const [name,phase] of [['pending',pending],['pending-raf',dirty],['104 bpm',digits],['saved',saved]])cleanShift(clean,phase,id+' '+name);
  assert.equal(pending.s.position,'absolute');assert.equal(pending.s.pointer,'none');
  assert.equal(clean.search,false);assert.equal(saved.search,false);
  assert.ok(clean.controls.every(b=>b.w>=24&&b.x>=clean.head.x-1&&b.x+b.w<=clean.head.x+clean.head.w+1),id+' control must remain inside header with usable width: '+JSON.stringify(clean));
  assert.ok(clean.controls.every(b=>Math.abs((b.y+b.h/2)-(clean.controls[0].y+clean.controls[0].h/2))<=1.3),id+' a single visual row');
  // The write mechanism is untouched. Swap only the writer in this synthetic browser to force a failed receipt.
  await evaluate('globalThis.testWrite132=writeState58;writeState58=()=>false');
  await auto('写入失败用例');await evaluate('flushWrite58()');await fps();
  const failure=await snap();
  assert.ok(failure.s.visible&&failure.s.text!==pending.s.text,id+' distinct failure message');
  cleanShift(clean,failure,id+' failed write');
  await evaluate('writeState58=globalThis.testWrite132;flushWrite58();delete globalThis.testWrite132');
  // Real search button is preserved; expanded search is the only intentional extra row.
  await page.locator('.find-trigger75').click();await fps();const search=await snap();
  assert.ok(search.search&&search.head.h>clean.head.h+10,id+' dedicated search row');
  for(let i=0;i<clean.controls.length;i++)for(const k of ['x','y','w','h'])near(clean.controls[i][k],search.controls[i][k],id+' search control '+clean.controls[i].a+' '+k);
  assert.ok(await page.locator('.matches75 input').evaluate(e=>document.activeElement===e),id+' search focus');
  await page.locator('.matches75 input').press('Escape');await fps();const close=await snap();
  assert.equal(close.search,false);near(clean.head.h,close.head.h,id+' search collapse');
  console.log('PASS',id,'header',clean.head.h,'narrowest action',Math.min(...clean.controls.map(b=>b.w)).toFixed(1));
 }
 if(baseline){assert.ok(baselineJumps>0);console.log('Baseline replicated in',baselineJumps,'of',matrix.length,'configurations');}
 else{
  // Chromium composition events and actual Backspace target the textarea. A
  // viewport resize here represents a browser observation, not Android IME.
  await page.setViewportSize({width:360,height:510});await field.focus();await fps();
  const before=await snap();const cdp=await page.context().newCDPSession(page);
  await cdp.send('Input.imeSetComposition',{text:'shiji',selectionStart:5,selectionEnd:5});await fps();
  cleanShift(before,await snap(),'intermediate composition');
  await cdp.send('Input.insertText',{text:'时记'});await fps();
  cleanShift(before,await snap(),'committed composition');
  await field.press('Backspace');await fps();cleanShift(before,await snap(),'backspace');
  await evaluate('flushWrite58()');await fps();cleanShift(before,await snap(),'after save');
  await page.setViewportSize({width:360,height:780});await fps();
  assert.equal((await snap()).focus,true);
  console.log('PASS composition/commit/backspace preserves focus and row geometry after resize');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
