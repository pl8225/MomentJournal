/* Real CSSOM coverage: percentage, length, calc/min/max, none.
   Visual-only resize keeps the layout viewport fixed, as on modern WebViews. */
import assert from 'node:assert/strict';import {readFileSync as read} from 'node:fs';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)(process.env.MJ_PLAYWRIGHT||'playwright-core');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox','--disable-gpu']});
try{const page=await b.newPage({viewport:{width:360,height:754},isMobile:true});const run=c=>page.evaluate('(()=>{'+c+'})()');const settle=()=>run('return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
await page.setContent(read('www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));await page.addScriptTag({content:read('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0]});await page.addScriptTag({content:read('www/js/app-alpha1.js','utf8')});await page.waitForTimeout(150);
await run("state.settings.animations=false;applyTheme();"); const vv=async h=>{await page.evaluate(h=>{Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>h});visualViewport.dispatchEvent(new Event('resize'))},h);await settle()};
for(const [expr,short] of [['160px',true],['85%',false],['49vh',false],['calc(88% - 12px)',false],['min(76%, 380px)',false],['max(55%, 290px)',false],['none',true]]){
await run("modal('CSS sizes','<input id=sample><div style=height:"+(short?15:1100)+"px></div>');overlay.querySelector('.modal').style.maxHeight="+JSON.stringify(expr)+";");await settle();
const pre=await run("return overlay.querySelector('.modal').getBoundingClientRect().height");await page.locator('#sample').focus();await settle();
for(const h of [620,462,560,462]){
 await vv(h);
 const g=await run(`const m=overlay.querySelector('.modal'),b=m.parentElement,probe=document.createElement('div'),value=m.style.maxHeight;
 // Resolve the author's rule natively in the same containing block. Compare the smaller of that and the independent IME ceiling.
 Object.assign(probe.style,{height:'5000px',width:'0',minWidth:'0',flex:'none',maxHeight:value,visibility:'hidden'});b.append(probe);
 const limit=probe.getBoundingClientRect().height;probe.remove();return {actual:m.getBoundingClientRect().height,native:limit,managed:b.hasAttribute('data-ime129'),css:getComputedStyle(m).maxHeight};`);
 assert.ok(g.managed,expr+' keyboard engaged');
 // Intrinsic short dialogs need not fill the cap; height must never exceed the layout cap or keyboard ceiling.
 assert.ok(g.actual<=Math.min(g.native,h-24)+2,JSON.stringify({expr,h,g}));if(short)assert.ok(Math.abs(g.actual-pre)<=2,expr+' short dialog grew');else assert.ok(g.actual>175,expr+' collapsed');
}
await vv(754);const post=await run("const m=overlay.querySelector('.modal');return {h:m.getBoundingClientRect().height,managed:m.parentElement.hasAttribute('data-ime129'),s:m.style.maxHeight}");assert.ok(!post.managed&&Math.abs(post.h-pre)<2&&post.s===expr,JSON.stringify({expr,post,pre}));console.log('PASS CSS cap',expr,short?'short':'tall','reverse animation & close restored');await run('closeModal()');}
}finally{await b.close()}
