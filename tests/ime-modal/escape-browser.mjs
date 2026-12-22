/* Global shortcuts and the actual DOM event chain; Chromium with a synthetic Android bridge. */
import assert from 'node:assert/strict';import {readFileSync as read} from 'node:fs';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)(process.env.MJ_PLAYWRIGHT||'playwright-core');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox','--disable-gpu']});
const err=[],baseline=process.argv.includes('--baseline'),fail=[];
try{const p=await b.newPage({viewport:{width:360,height:754},isMobile:true,hasTouch:true});const run=c=>p.evaluate('(()=>{'+c+'})()');const wait=()=>run("return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
p.on('pageerror',e=>err.push(e.message));await p.setContent(read('www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));await p.addScriptTag({content:read('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0]});await p.addScriptTag({content:read('www/js/app-alpha1.js','utf8')});await p.waitForTimeout(150);await run("go('home');newDialog();state.settings.uiSize=15;applyTheme();");
const present=()=>run("return !!overlay.querySelector('.modal')");
for(const mode of ['normal','legacy','ordinary'])for(const kind of ['measure','usage']){
 await p.setViewportSize({width:360,height:754});await wait();await run("closeModal();");
 if(kind==='measure')await run("vitalDialog({id:'qa-esc',at:localNow(),line:0,hrLow:82,hrHigh:90,note:''});overlay.querySelector('details').open=true");
 else await run("usageDialog(null)");
 const field=p.locator(kind==='measure'?'#vNote':'#usageName');await field.focus();await p.setViewportSize({width:360,height:462});await wait();await field.fill('qa');await wait();
 const m=await run("const f=document.activeElement,b=overlay.querySelector('.modalback');window.qaEscObserver?.disconnect();window.qaEscBack=b;window.qaEscClosed=0; const t=window.qaEscObserver=new MutationObserver(()=>{if(!b.isConnected){qaEscClosed++;t.disconnect()}});t.observe(overlay,{childList:true});return {view,id:current().id,managed:b.hasAttribute('data-ime129')}");
 const dispatched=await field.evaluate((f,mode)=>{const e=new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,composed:true,cancelable:true,isComposing:mode==='normal',keyCode:mode==='legacy'?229:27});const result=f.dispatchEvent(e);return {defaultPrevented:e.defaultPrevented,result}},mode);
 if(mode==='ordinary'){await p.waitForFunction(()=>!window.qaEscBack.isConnected,null,{timeout:8000}); await wait()}else{await p.waitForTimeout(320);await wait()}const after=await present(),viewOk=await run('return view==='+JSON.stringify(m.view)+'&&current()?.id==='+JSON.stringify(m.id)),closed=await run('return qaEscClosed');
 const expected=mode!=='ordinary';const ok=expected?(after&&closed===0&&!dispatched.defaultPrevented):(!after&&closed===1&&viewOk);
 console.log(JSON.stringify({kind,mode,after,closed,viewOk,managed:m.managed,defaultPrevented:dispatched.defaultPrevented,ok}));if(!ok)fail.push(kind+'/'+mode);
}
assert.deepEqual(err,[]);if(baseline)assert.ok(fail.length>0,'expected the single-capture fix to miss real fields');else assert.deepEqual(fail,[]);console.log('failures='+JSON.stringify(fail));
}finally{await b.close()}
