// Run from prepared app root. Only ephemeral synthetic entries and a mock bridge are used.
// The browser lays out the real app; the viewport/keyboard timeline is synthetic.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(process.env.MJ_PLAYWRIGHT||'playwright-core');
const read=p=>readFileSync(p,'utf8'),baseline=process.argv.includes('--baseline');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-gpu']});
const failures=[];let expected=0,count=0;
try{
for(const [kind,width,zoom,lang,mode] of [
 ['measure',360,100,'zh-CN','layout'],['usage',360,100,'zh-CN','layout'],['measure',320,120,'en','visual'],
 ['usage',412,110,'ja','pan'],['measure',393,100,'zh-TW','double'],['mood',393,100,'zh-CN','layout'],
 ['plain',360,100,'en','pan'],['measure',720,100,'en','sheet']]){
const page=await browser.newPage({viewport:{width,height:754},isMobile:true,hasTouch:true,deviceScaleFactor:2});
const errors=[];page.on('pageerror',e=>errors.push(e.message));const run=s=>page.evaluate('(()=>{'+s+'})()');
const settle=()=>run('return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))');
const detail=kind+'/'+width+'/'+zoom+'/'+lang+'/'+mode;
try{
 await page.setContent(read('www/index.html').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));
 await page.addScriptTag({content:read('tests/alpha3-browser.py').split("mock='''")[1].split("'''")[0]});
 let js=read('www/js/app-alpha1.js');if(process.env.MJ_BASE_SOURCE){const old=read(process.env.MJ_BASE_SOURCE).trim(),now=read('native/modal-ime-129.js').trim();assert.ok(js.includes(now));js=js.replace(now,()=>old);}
 await page.addScriptTag({content:js});await page.waitForTimeout(150);
 await run("go('home');newDialog();state.settings.animations=false;state.settings.uiZoom="+zoom+";state.settings.language="+JSON.stringify(lang)+";applyTheme();");
 // Settable VP properties are only used on visual-only/pan/transient duplicate-inset test cases.
 const setV=async(raw,offset=0,scale=1)=>{await page.evaluate(([h,y,s])=>{for(const [k,v] of [['height',h],['offsetTop',y],['scale',s]])Object.defineProperty(visualViewport,k,{configurable:true,get:()=>v});visualViewport.dispatchEvent(new Event('resize'));},[raw,offset,scale]);await settle()};
 const fit=async(h)=>{await page.setViewportSize({width,height:h});await settle()};
 const open=async()=>{
 if(kind==='measure')await run("vitalDialog({id:'qa-synthetic',at:localNow(),line:0,hrLow:82,hrHigh:92,note:''});overlay.querySelector('details').open=true;");
 if(kind==='usage')await run("usageDialog(null)");
 if(kind==='mood')await run("moodUI128('quick');const sh=overlay.querySelector('#mhost128').shadowRoot;sh.querySelector('details').open=true");
 if(kind==='plain')await run("modal('Synthetic settings form','<label>Test <input id=plain></label><div style=height:220px></div><button data-act=close>Done</button>')");
 if(mode==='sheet')await run("overlay.querySelector('.modalback').classList.remove('modal-center54');overlay.querySelector('.modalback').classList.add('modal-sheet54')");
 };
 const sel=kind==='measure'?'#vNote':kind==='usage'?'#usageName':kind==='mood'?'#note':'#plain';
 const field=page.locator(sel),snap=()=>page.evaluate(({sel,kind})=>{const b=document.querySelector('#overlay .modalback'),m=b.querySelector('.modal'),s=m.querySelector('#mhost128')?.shadowRoot;
 const f=(s||m).querySelector(sel),body=m.querySelector('.measure-body-b2,.mj16-usage')||m,foot=m.querySelector('.measure-footer-b2,.usage-footer-trial02'),a=e=>{let r=e?.getBoundingClientRect();return r?[r.top,r.bottom,r.height]:null};
 return {cap:getComputedStyle(m).maxHeight,managed:b.hasAttribute('data-ime129'),modal:a(m),body:a(body),footer:a(foot),field:a(f),focused:(s||document).activeElement===f,scroll:body.scrollTop};
 },{sel,kind});
 await open();await settle();await field.focus();await settle();const pre=await snap();
 const pct=['usage','measure'].includes(kind);if(pct)assert.ok(pre.cap.endsWith('%'),detail+' percentage expected, got '+pre.cap);
 // Model Android opening then settling. 754⇒462; optional compositor pan/temporary second shrink.
 for(let cycle=0;cycle<2;cycle++){
 if(cycle)await field.focus();
 if(mode==='visual'||mode==='pan'){await setV(622,mode==='pan'?60:0);await setV(462,mode==='pan'?120:0)}
 else if(mode==='double'){await fit(462);await setV(170);await setV(462)}
 else{await fit(635);await fit(462)}
 const s=await snap();if(cycle===0)console.log(detail,JSON.stringify({before:pre,after:s}));
 assert.ok(s.managed&&s.focused,detail+' managed and focused');
 if(baseline&&pct){assert.ok(s.modal[2]<140&&s.body[2]<95,detail+' verify baseline collapse');expected++;break}
 assert.ok(s.modal[2]>180,detail+' dialog collapsed '+s.modal);
 assert.ok(s.body[2]>80,detail+' zero scroll region '+s.body);
 const tol=3;
 if(s.footer){assert.ok(s.footer[0]>=s.modal[0]-tol&&s.footer[1]<=s.modal[1]+tol,detail+' clipped footer');}
 assert.ok(s.field[1]<=s.body[1]+tol&&s.field[0]>=s.body[0]-tol,detail+' obscured focus '+JSON.stringify(s));
 assert.ok(s.modal[0]>=(mode==='pan'?120:0)-tol&&s.modal[1]<=(mode==='pan'?582:462)+tol,detail+' modal outside viewport');
 if(kind==='measure'){const num=page.locator('#vTemp');await num.focus();await settle();await field.focus();await settle();assert.ok((await snap()).focused)}
 if(mode==='pan'||mode==='visual'||mode==='double')await setV(754);
 await fit(754);await settle();const end=await snap();assert.equal(end.managed,false,detail+' stale avoidance after closing');assert.ok(Math.abs(end.modal[2]-pre.modal[2])<=2,detail+' did not restore '+end.modal);
 }
 assert.deepEqual(errors,[],detail+' browser script errors');
 count++;
}catch(e){failures.push(detail+': '+e.message);console.error('FAIL',failures.at(-1))}finally{await page.close()}
}
}finally{await browser.close()}
console.log(JSON.stringify({count,expectedBaselineReproductions:expected,failures}));if(failures.length)process.exitCode=1;
