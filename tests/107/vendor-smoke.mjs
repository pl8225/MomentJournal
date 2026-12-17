// CI only: actual vendor bundle, no substitute. Real Chrome, mock native bridge.
import {chromium} from 'playwright-core';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const b=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try{const p=await b.newPage({viewport:{width:361,height:754},isMobile:true,hasTouch:true});let errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.setContent(read('www/index.html').replace(/<script src="js\/[^\"]+"><\/script>/g,'').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,''));
 await p.addScriptTag({content:read('tests/alpha3-browser.py').split("mock='''")[1].split("'''")[0]});
 await p.addScriptTag({content:read('www/js/cq107/fastdom.js')});await p.addScriptTag({content:read('www/js/cq107/motion.js')});await p.addScriptTag({content:read('www/js/app-alpha1.js')});await p.waitForTimeout(250);
 assert.equal(await p.evaluate(()=>MJCQ107.status().motionAvailable),true);assert.equal(await p.evaluate(()=>MJCQ107.status().fastdomAvailable),true);
 await p.evaluate(()=>MJCQ107.setMode(true,true));
 const order=await p.evaluate(()=>new Promise(resolve=>{let order=[];cqPaint107(()=>{order.push('r1');return 1},v=>order.push('w'+v),()=>order.push('fallback'));cqPaint107(()=>{order.push('r2');return 2},v=>{order.push('w'+v);resolve(order)},()=>resolve(['fallback']))}));assert.deepEqual(order,['r1','r2','w1','w2']);
 await p.evaluate(()=>{state.settings.animations=true;state.settings.motion62=true;applyTheme();const n=document.createElement('div');n.id='cq107-test';document.body.append(n);cqFadeNav107(n,100)});await p.waitForTimeout(400);
 const result=await p.evaluate(()=>({status:MJCQ107.status(),opacity:document.querySelector('#cq107-test').style.opacity,computed:getComputedStyle(document.querySelector('#cq107-test')).opacity}));assert.equal(result.status.motionRuns,1);assert.equal(result.status.motionFailed,false);assert.equal(result.opacity,'');assert.equal(result.computed,'1');assert.deepEqual(errors,[]);console.log('PASS actual FastDOM + Motion browser integration; adapter smoke, not device performance.');
}finally{await b.close()}
