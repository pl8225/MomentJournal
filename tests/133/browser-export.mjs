import fs from 'node:fs';import {createRequire}from'node:module';import assert from 'node:assert/strict';
const require=createRequire(import.meta.url),{chromium}=require(process.env.MJ_PLAYWRIGHT_MODULE||'playwright-core');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});let n=0;
try {for(const status of ['ok','cancel','fail']){
 const page=await browser.newPage({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'zh-CN'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const html=fs.readFileSync('www/index.html','utf8').replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi,'').replace(/<script src="js\/[^"]+"><\/script>/g,'');await page.setContent(html);
 const bridge=fs.readFileSync('tests/alpha3-browser.py','utf8').split("mock='''")[1].split("'''")[0];await page.addScriptTag({content:bridge});
 await page.evaluate(()=>{window.MJDataNative.exportFile=args=>{window.asked=(window.asked||0)+1;window.sent=args;return new Promise((r,j)=>{window.ack=r;window.nack=j})}});await page.addScriptTag({content:fs.readFileSync('www/js/app-alpha1.js','utf8')});
 await page.evaluate(()=>{window.events=[];const old=toast;toast=(...args)=>{events.push(args[0]);return old(...args)};mj22BackupDialog();document.querySelector('#mj22BackupGo').click();document.querySelector('#mj22BackupGo').click()});
 await page.waitForFunction(()=>window.asked===1);assert.equal(await page.locator('#mj22BackupGo').isDisabled(),true);assert.deepEqual(await page.evaluate(()=>events),[]);assert.equal(await page.evaluate(()=>JSON.parse(sent.content).exportType),'full-backup');
 await page.evaluate(s=>{if(s==='fail')nack(Error('synthetic provider refusal'));else ack({cancelled:s==='cancel'})},status);
 await page.waitForFunction(()=>!document.querySelector('#mj22BackupGo')||!document.querySelector('#mj22BackupGo').disabled);const expected=await page.evaluate(s=>s==='ok'?[tr('已创建备份')]:s==='fail'?[tr('操作失败，原有数据未更改。')]:[],status);assert.deepEqual(await page.evaluate(()=>events),expected);
 assert.equal(await page.locator('#mj22BackupGo').count(),Number(status!=='ok'));assert.equal(await page.evaluate(()=>asked),1);assert.deepEqual(errors,[]);await page.close();console.log('PASS actual browser dialog + synthetic Android bridge: '+status);n++;
} }finally{await browser.close()}assert.equal(n,3);
