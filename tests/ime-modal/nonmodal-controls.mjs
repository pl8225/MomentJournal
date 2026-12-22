import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)(process.env.MJ_PLAYWRIGHT||'playwright-core');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-gpu']});
try{
const page=await browser.newPage({viewport:{width:360,height:754},isMobile:true,hasTouch:true});const run=s=>page.evaluate('(()=>{'+s+'})()');const wait=()=>run('return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
await page.setContent(read('www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,''));
await page.addScriptTag({content:read('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0]});
await page.addScriptTag({content:read('www/js/app-alpha1.js','utf8')});await page.waitForTimeout(180);
await run("go('home');newDialog();state.settings.animations=false;applyTheme();");
for(const [name,action,selector] of [['editor text',"editor()",'.line-input,.rich-edit28'],['in-record find',"openFind75()",'.matches75 input'],['settings search',"go('settings')",'#settingsSearch38']]){
 await run(action);await page.locator(selector).first().focus();
 await page.setViewportSize({width:360,height:462});await wait();assert.equal(await run("return !!overlay.querySelector('[data-ime129]')"),false,name+' must not start modal owner');
 assert.equal(await page.locator(selector).first().evaluate(e=>e===document.activeElement),true,name+' kept focus');
 await page.setViewportSize({width:360,height:754});await wait();console.log('PASS nonmodal owner exclusion:',name);
}
}finally{await browser.close()}
