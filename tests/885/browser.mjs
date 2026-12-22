import fs from 'node:fs';
import {chromium} from 'playwright-core';
export const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
export async function start(root='.',scale=3.5){
 const page=await browser.newPage({viewport:{width:361,height:754},deviceScaleFactor:scale,isMobile:true,hasTouch:true,locale:'zh-CN'});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 const run=code=>page.evaluate('(()=>{'+code+'})()'),wait=n=>page.waitForTimeout(n);
 await page.setContent(fs.readFileSync(root+'/www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));
 await page.addScriptTag({content:fs.readFileSync('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0]});
 await page.addScriptTag({content:fs.readFileSync(root+'/www/js/app-alpha1.js','utf8')});
 await wait(250);
 await run(`go('home');newDialog();const seed=JSON.parse(JSON.stringify(current()));go('home');
 state.entries=Array.from({length:57},(_,i)=>({...structuredClone(seed),id:'private-id-'+i,title:'private-text-'+i,date:day(new Date(Date.now()-i*86400000)),updated:Date.now()-i*1000}));
 query='';filter='all';groupFilter='all';state.settings.homeSwipe57=true;state.settings.archiveSwipeStyle71='sweep';applyTheme();renderHome();`);
 await wait(400);
 const cdp=await page.context().newCDPSession(page);
 async function swipe(dx=93,cancel=false,selector='#entries .entry[data-open]'){
 const c=page.locator(selector).first();await c.scrollIntoViewIfNeeded();
 const r=await c.boundingBox(),touch=(type,i)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:i==null?[]:[{x:r.x+r.width*.41+dx*i/6,y:r.y+r.height*.5,id:1}]});
 await touch('touchStart',0);for(let i=1;i<=6;i++)await touch('touchMove',i);await touch(cancel?'touchCancel':'touchEnd');
 }
 return {page,run,wait,cdp,errors,swipe};
}