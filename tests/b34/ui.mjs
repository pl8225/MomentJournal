/* V88 / B34 real-touch regression. Default: headed for observation.
   Set MJ_PERF=1 only for the separate normal-speed timing run. */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd(), out=process.env.MJ_UI_OUT||path.join(root,'evidence','b35');fs.mkdirSync(out,{recursive:true});
const perf=process.env.MJ_PERF==='1';
const mock=fs.readFileSync('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0];
let html=fs.readFileSync('www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,'');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:perf||process.env.MJ_HEADLESS==='1',slowMo:perf?0:140,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'zh-CN'});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));const passed=[];const e=fn=>typeof fn==='string'&&fn.trim().startsWith('()=>')?page.evaluate('('+fn+')()'):page.evaluate(fn);const wait=ms=>page.waitForTimeout(ms);
function ck(name,ok){if(!ok)throw Error(name);passed.push(name);console.log('PASS',name)}
await page.setContent(html);await page.evaluate(()=>{window.__dropClicks=0;window.addEventListener('click',e=>{if(window.__dropClicks>0){window.__dropClicks--;e.preventDefault();e.stopImmediatePropagation()}},true);window.__dropClickHooked=true});await page.addScriptTag({content:mock});await page.addScriptTag({content:fs.readFileSync('www/js/app-alpha1.js','utf8')});await wait(300);
// Reuse the same synthetic-record path as tests/b33/ui.py.
await e("()=>{go('home');newDialog();window.seedB34=JSON.parse(JSON.stringify(current()));go('home');state.entries=Array.from({length:6},(_,i)=>({...JSON.parse(JSON.stringify(seedB34)),id:'b34-home-'+i,title:'Synthetic B34 '+i,date:day(new Date(Date.now()-i*86400000)),updated:Date.now()-i*1000}));query='';filter='all';groupFilter='all';state.settings.settingsMode56='hybrid';state.settings.homeSwipe57=true;state.settings.archiveSwipeStyle71='sweep';state.settings.calendarSwipeStyle71='sweep';applyTheme();renderHome();}");
await wait(150);
const cdp=await page.context().newCDPSession(page);
async function touch(type,x,y){await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'||type==='touchCancel'?[]:[{x,y,id:1}]})}
async function box(sel){const l=page.locator(sel).first();await l.evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));return await l.boundingBox()}
async function point(sel,dx=0){await box(sel);return await page.evaluate(({sel,dx})=>{const el=document.querySelector(sel),r=el.getBoundingClientRect();for(const fy of [.35,.5,.25,.65,.8])for(const fx of [.5,.35,.65]){const x=r.left+r.width*fx,y=r.top+r.height*fy,t=document.elementFromPoint(x,y);if(x+dx<4||x+dx>innerWidth-4||!el.contains(t)||t.closest('button,[data-act],a,.star,summary,[data-scope44],input:not(.line-input)')&&!el.matches('button'))continue;return{x,y}}throw Error('No unobstructed hit point: '+sel)},{sel,dx})} 
async function swipe(sel,dx,sample=false){const {x,y}=await point(sel,dx);await touch('touchStart',x,y);for(let i=1;i<=6;i++){await touch('touchMove',x+dx*i/6,y);await wait(18)}let visual=null;if(sample)visual=await page.evaluate(sel=>{const c=document.querySelector(sel),t=c?.querySelector(':scope>.swipe-track70'),i=t?.firstElementChild;return {track:!!t,position:t&&getComputedStyle(t).position,transform:i?.style.transform||''}},sel);await touch('touchEnd');return visual}
async function tap(sel){const {x,y}=await point(sel);await touch('touchStart',x,y);await touch('touchEnd')}
async function dropNextClick(){
 await page.evaluate(()=>{
  window.__dropClicks=1;
  if(!window.__dropClickHooked){
   window.__dropClickHooked=true;
   window.addEventListener('click',e=>{
    if(window.__dropClicks>0){window.__dropClicks--;e.preventDefault();e.stopImmediatePropagation()}
   },true);
  }
 });
}
async function rootSettingsUI(){
 for(let i=0;i<4;i++){
  if(await page.locator('#settingsSearch38').isVisible().catch(()=>false))return;
  const back=page.locator('.settings-detail55 button.iconbtn').first();
  if(await back.isVisible().catch(()=>false)){await back.click();await wait(120);continue}
  const rootBack=page.locator('.settings-back56');
  if(await rootBack.isVisible().catch(()=>false)){await rootBack.click();await wait(120);continue}
  break;
 }
}
const modeLabels={hybrid:'顶部导航式',classic:'单页长列表',overview:'分级总览式',directory:'紧凑目录式'};
async function chooseModeOption(mode){
 const trigger=page.locator('.settings-mode56[data-in-nav66] .select-trigger');
 // The real custom menu has a short inert exit animation. Blur the test's
 // search input, then use only a live option; a closed popover may be reopened
 // at most twice, without writing the setting directly.
 await page.evaluate(()=>document.activeElement?.blur());await wait(250);
 for(let i=0;i<3;i++){
  if(await e('()=>state.settings.settingsMode56')===mode)return true;
  if(await e('()=>!!popup')){await e('()=>closeSelect()');await wait(200)}
  await trigger.click();
  const opt=page.locator('.select-pop:not([inert]) [role=option]').filter({hasText:modeLabels[mode]});
  try{await opt.click({timeout:1300});await wait(250)}catch(err){console.log('settings menu retry',mode,i+1,String(err).split('\n')[0]);await wait(250)}
 }
 return await e('()=>state.settings.settingsMode56')===mode;
}

async function switchModeViaUI(mode){
 if(await e("()=>view")!=='settings'){await page.locator('.nav [data-act="settings"]').first().click();await wait(220)}
 await rootSettingsUI();const search=page.locator('#settingsSearch38');
 if(!await search.isVisible().catch(()=>false))return false;
 await search.fill('设置显示方式');await wait(180);
 const hits=page.locator('.settings-results38 .settings-hit38');const hit=hits.first();
 if(!await hit.count())return false;
 await hit.click();await wait(160);await e("()=>closeSelect()");
 const trigger=page.locator('.settings-mode56[data-in-nav66] .select-trigger');
 if(!await trigger.isVisible().catch(()=>false))return false;
 return chooseModeOption(mode);
}
// Settings: reuse real list/navigation and search, not direct render calls.
await e("()=>go('settings')");await wait(200);
await page.locator('[data-section-nav="motion"]').click();await wait(180);
const listBtn=page.locator('.settings-list55 button').filter({hasText:'勾选控件'});ck('B34-01 hybrid list entry exists',await listBtn.count()===1);await listBtn.click();await wait(180);
ck('B34-01 global selection panel is real and visible',await page.locator('[data-preview-select87]').first().isVisible()&&await e("()=>[...app.querySelector('[data-pref49=selectStyle87]').options].map(o=>o.value).join('')==='ABEFG'"));
ck('B34-01 preview exists without duplicate DOM',await page.locator('[data-preview-select87]').count()===2);
for(const query of ['勾选','多选','复选框','选中样式']){
 await e("()=>{if(view!=='settings')go('settings');}");await wait(150);await rootSettingsUI();await page.locator('#settingsSearch38').fill(query);await wait(200);
 const txt=await page.locator('.settings-results38').innerText();ck('B34-01 search '+query,txt.includes('勾选控件'));
 await page.locator('#settingsSearch38').fill('');await wait(120);
}
// Classic mode through its actual control, then normal search and open.
await e("()=>{if(view!=='settings')go('settings');}");await wait(150);await rootSettingsUI();await page.locator('[data-section-nav="appearance"]').click();await wait(120);await page.locator('.settings-list55 button').filter({hasText:'设置导航栏'}).first().click();await wait(150);
await chooseModeOption('classic');
ck('mode switched to classic',await e("()=>state.settings.settingsMode56==='classic'"));
await page.locator('#settingsSearch38').fill('勾选');await wait(200);const classicHits=await page.locator('.settings-results38 .settings-hit38').filter({hasText:'勾选控件'}).count();ck('B34-01 classic search finds entry',classicHits>0);
if(classicHits){await page.locator('.settings-results38 .settings-hit38').filter({hasText:'勾选控件'}).first().click();await wait(200);ck('B34-01 classic entry opens and is visible',await page.locator('[data-preview-select87]').first().isVisible())}
await e("()=>{closeSelect();go('home');exitRecordSelection57();}");await wait(150);
if(process.env.MJ_SAMPLE885)await e("()=>{mode885='deep';diagSet57(true)}");
// Home real-touch swipe, immediate independent taps, reverse/cancel, last-item exit.
let visual=await swipe('[data-open="b34-home-0"]',95,true);await wait(20);
ck('B34-06 home sweep uses existing feedback',visual.track&&visual.position==='absolute'&&/translate3d/.test(visual.transform));
ck('B34-04 first swipe enters selection',await e("()=>multi32&&chosen32.has('b34-home-0')"));
await tap('[data-open="b34-home-1"]');await wait(40);ck('B34-05 immediate tap on another card is the first effective tap',await e("()=>chosen32.has('b34-home-1')&&!chosen32.has('b34-home-0')?false:chosen32.has('b34-home-1')"));
ck('B34-05 no double toggle',await e("()=>chosen32.size===2"));
await swipe('[data-open="b34-home-0"]',-95);await wait(20);ck('B34-04 reverse swipe cancels same card immediately',await e("()=>!chosen32.has('b34-home-0')"));
await tap('[data-open="b34-home-0"]');await wait(40);ck('B34-05 tap after reverse is first effective tap',await e("()=>chosen32.has('b34-home-0')&&chosen32.size===2"));
await swipe('[data-open="b34-home-0"]',-95);await wait(15);await swipe('[data-open="b34-home-1"]',-95);await wait(25);ck('B34-05 last-item cancel exits selection',await e("()=>!multi32&&chosen32.size===0"));
await tap('[data-open="b34-home-2"]');await wait(140);ck('B34-05 next independent tap opens the card after cancel',await e("()=>view==='editor'"));
// Modal recycle list: real touch swipe, immediate tap, shared feedback and no full repaint.
await e("()=>{go('home');const seed=JSON.parse(JSON.stringify(seedB34));state.trash=[0,1,2].map(i=>({entry:{...seed,id:'b34-trash-'+i,title:'Synthetic trash '+i},deleted:Date.now()-i}));state.hrRecords=[];trashDialog19();}");await wait(180);
visual=await swipe('[data-id87="b34-trash-0"]',95,true);await wait(20);ck('B34-06 modal swipe gets the same tracked sweep',visual.track&&visual.position==='absolute'&&/translate3d/.test(visual.transform));
ck('B34-06 modal first swipe selects',await e("()=>modalSelection87.get(selectionModal87()).ids.has('b34-trash-0')"));
await tap('[data-id87="b34-trash-1"]');await wait(40);ck('B34-05 modal immediate tap works without a second tap',await e("()=>{const s=modalSelection87.get(selectionModal87());return s.ids.has('b34-trash-0')&&s.ids.has('b34-trash-1')&&s.ids.size===2}"));
await swipe('[data-id87="b34-trash-0"]',-95);await wait(20);ck('B34-06 modal reverse swipe cancels',await e("()=>{const s=modalSelection87.get(selectionModal87());return !s.ids.has('b34-trash-0')&&s.ids.size===1}"));
ck('B34-05 no duplicate selection from click fallback',await e("()=>modalSelection87.get(selectionModal87()).ids.size===1"));
await e("()=>{closeModal();if(overlay.children.length)closeModal();}");await wait(100);
// Simulate the one compatibility click WebView can omit after a horizontal
// gesture. Cancel-last exits selection mode, so this exercises the ordinary
// record/row compensation rather than the established-selection branches.
await e("()=>{go('home');exitRecordSelection57();clearRowSelect34();}");await wait(120);
await swipe('[data-open="b34-home-3"]',95);await wait(15);
ck('B34-05B home swipe selection starts before dropped-click case',await e("()=>multi32&&chosen32.has('b34-home-3')"));
await swipe('[data-open="b34-home-3"]',-95);await wait(20);ck('B34-05B cancel-last exits archive selection',await e("()=>!multi32&&chosen32.size===0"));
await dropNextClick();await tap('[data-open="b34-home-4"]');await wait(100);await e('()=>window.__dropClicks=0');
ck('B34-05B first tap opens archive card even when WebView omits click',await e("()=>view==='editor'"));
await e("()=>{const e0=state.entries.find(x=>x.id==='b34-home-0');e0.body='Alpha\\nBeta\\nGamma';state.settings.defaultEditorMode='markdown';go('home');openEntry(e0.id);}");await wait(160);
ck('B34-05B synthetic editor has three rows',await page.locator('.journal-line').count()>=3);
await swipe('.journal-line[data-line="0"] .line-input',95);await wait(15);
ck('B34-05B editor row swipe selects',await e("()=>rowMode34&&rowSelected34.has(0)"));
await swipe('.journal-line[data-line="0"] .line-input',-95);await wait(20);ck('B34-05B editor cancel-last exits row selection',await e("()=>!rowMode34&&rowSelected34.size===0"));
await dropNextClick();await tap('.journal-line[data-line="1"] .line-input');await wait(100);await e('()=>window.__dropClicks=0');
ck('B34-05B first editor tap focuses the row even when WebView omits click',await e("()=>{const f=app.querySelector('.journal-line[data-line=\"1\"] .line-input');return !!f&&document.activeElement===f&&app.querySelector('.journal-line[data-line=\"1\"]').classList.contains('selected')}"));
await e("()=>{go('home');state.settings.defaultEditorMode='rich';openEntry('b34-home-0');}");await wait(160);
await swipe('.journal-line[data-line="0"] .rich-edit28',95);await wait(15);ck('B35 rich row swipe selects',await e("()=>rowMode34&&rowSelected34.has(0)"));
await swipe('.journal-line[data-line="0"] .rich-edit28',-95);await wait(20);ck('B35 rich row cancel-last',await e("()=>!rowMode34&&rowSelected34.size===0"));
await dropNextClick();await tap('.journal-line[data-line="1"] .rich-edit28');await wait(100);await e('()=>window.__dropClicks=0');ck('B35 rich first tap restores focus with click omitted',await e("()=>document.activeElement===app.querySelector('.journal-line[data-line=\"1\"] .rich-edit28')"));
await e("()=>{go('home');}");await wait(100);
// The remaining two display modes genuinely render that mode, then use the
// normal settings search hit to open the selection panel.
for(const mode of ['overview','directory']){
 await e("()=>{closeSelect();}");ck('B34-01 switch to '+mode+' through settings control',await switchModeViaUI(mode));
 await e("()=>{go('home');go('settings');}");await wait(220);await rootSettingsUI();
 await page.locator('#settingsSearch38').fill('勾选');await wait(200);
 const hit=page.locator('.settings-results38 .settings-hit38').filter({hasText:'勾选控件'}).first();
 ck('B34-01 '+mode+' search finds entry',await hit.count()===1);await hit.click();await wait(180);
 ck('B34-01 '+mode+' entry opens and is visible',await page.locator('[data-preview-select87]').first().isVisible());
 await e("()=>{closeSelect();}");await wait(80);
}
await e("()=>{state.settings.settingsMode56='hybrid';save();go('home');}");await wait(120);
ck('B34-02 approved icon mapping uses shared SVG renderer',await e("()=>{const a=['motion','rowbarA3','rowDragB5'].map(id=>({id,key:quickIcon57({id}),svg:icon(quickIcon57({id}))}));return a[0].key==='sparkles88'&&a[1].key==='listDots88'&&a[2].key==='grip9_88'&&a[0].svg.includes('M9.5 3.5')&&a[1].svg.includes('<circle')&&(a[2].svg.match(/<circle/g)||[]).length===9}"));
// B34-03: real bottom-navigation round trip with an active synthetic session.
await e("()=>{go('home');exitRecordSelection57();hrSession19={id:'b34-live',entryId:'b34-home-0',start:Date.now(),points:[{t:Date.now(),v:72}]};refreshCapsule41();window.capB34=app.querySelector('#activeHrCapsule41');}");
await wait(120);ck('B34-03 active capsule exists on archive',await e("()=>!!capB34&&capB34.isConnected"));
await page.locator('.nav [data-act="settings"]').click();await wait(180);
await page.locator('.nav [data-act="home"]').click();await wait(200);
ck('B34-03 archive return reuses the same capsule node',await e("()=>capB34===app.querySelector('#activeHrCapsule41')&&capB34.isConnected"));
ck('B34-03 recording session and points survive navigation',await e("()=>hrSession19?.id==='b34-live'&&hrSession19.points.length===1&&app.querySelectorAll('#activeHrCapsule41').length===1"));
// B34-06 heart-rate archive shares the same gesture and keeps the live session out of deletion.
await e("()=>{const t=Date.now();const base=JSON.parse(JSON.stringify(seedB34));hrSession19={id:'b34-hr-active',entryId:base.id,start:t,end:t,device:'Synthetic',points:[{t,v:72}]};state.hrRecords=[hrSession19,...[1,2].map(i=>({id:'b34-hr-'+i,entryId:base.id,start:t-i*60000,end:t-i*60000+20000,device:'Synthetic',points:[{t:t-i*60000,v:74+i}]}))];hrArchive19();}");
await wait(150);ck('B34-06 active heart-rate session is not selectable',await page.locator('[data-id87="b34-hr-active"]').count()===0);
visual=await swipe('[data-id87="b34-hr-1"]',95,true);await wait(20);ck('B34-06 heart-rate archive uses the same tracked sweep',visual.track&&visual.position==='absolute');
await tap('[data-id87="b34-hr-2"]');await wait(40);ck('B34-06 heart-rate archive immediate tap works',await e("()=>{const s=modalSelection87.get(selectionModal87());return s.ids.size===2&&s.ids.has('b34-hr-1')&&s.ids.has('b34-hr-2')}"));
await page.locator('[data-batch87=delete]').click();await wait(100);ck('B34-06 batch delete asks before mutating',await e("()=>!!confirmActive68&&state.hrRecords.length===3"));
await page.locator('[data-confirm68=yes]').click();await wait(180);ck('B34-06 selected heart-rate records removed, live session retained',await e("()=>state.hrRecords.length===1&&state.hrRecords[0].id==='b34-hr-active'&&hrSession19?.id==='b34-hr-active'"));
await e("()=>{for(let i=0;i<5&&overlay.children.length;i++)closeModal();go('home');exitRecordSelection57();paintRecordSelection57();diagSet57(true);}");await wait(100);
await swipe('.entry[data-open="b34-home-0"]',95);await wait(30);ck('B35 diagnostic swipe really selects',await e("()=>multi32&&chosen32.has('b34-home-0')"));await tap('.entry[data-open="b34-home-1"]');await wait(30);
await e("()=>{exitRecordSelection57();paintRecordSelection57();go('settings');go('home');}");await wait(120);
if(process.env.MJ_SAMPLE885){
 const sample=await e("()=>diagReport57()");
 fs.writeFileSync(path.join(out,'gesture885.json'),JSON.stringify(sample));
 for(const target of ['trash','heart-archive','record','row'])ck('gesture association '+target,sample.gestures.some(g=>g.target===target&&g.commit!=null));
 ck('no key event drops or raw identifiers',sample.buffers.events.dropped===0&&!/b34-home-|b34-hr-|b34-trash-|clientX|clientY/.test(JSON.stringify(sample)));
}
console.log('B35 diagnostic evidence',JSON.stringify(await e("()=>({on:diagOn57,view,multi32,report:diagReport57().specializedV88})")));
ck('B35 opt-in diagnostic includes gestures and metrics',await e("()=>{const d=diagReport57().specializedV88;return d.events.some(x=>x.event==='card-swipe-release')&&d.events.some(x=>x.event==='fresh-selection-tap')&&Object.keys(d.metrics).some(k=>k.includes('capsule-refresh'))&&!JSON.stringify(d).includes('b34-home')}"));
ck('B35 diagnostic bounded and default-off after stop',await e("()=>{diagSet57(false);const n=diagReport57().specializedV88.events.length;diagPoint88('test-disabled');return n<=384&&diagReport57().specializedV88.events.length===n&&!diagOn57}"));
ck('B35 diagnostic clears on reset',await e("()=>{diagClear57();const d=diagReport57().specializedV88;return !d.events.length&&!Object.keys(d.metrics).length}"));
console.log('errors',errors);ck('no page errors',errors.length===0);
fs.writeFileSync(path.join(out,'ui.json'),JSON.stringify({headed:!perf&&process.env.MJ_HEADLESS!=='1',passed,errors},null,2));
console.log('TOTAL',passed.length);await browser.close();
