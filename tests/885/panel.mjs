import {browser,start} from './browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
try{
 const {run,wait,errors,page}=await start();
 const tap=key=>page.locator('[data-p885="'+key+'"]').tap();
 await run("go('settings');rootSettings56();openSettings55('about','perfT7B3')");
 await wait(400);
 assert.ok(await page.locator('[data-p885="standard"]').isVisible());
 await page.locator('[data-perf-toggle=monitor]').tap();
 assert.ok(await run("return diagFloat57&&!diagOn57"));await page.locator('[data-perf-toggle=monitor]').tap();
 await tap('target');for(const k of ['touch','layout','cache','save','editor','heart','frames'])await tap(k);
 await page.locator('[data-perf-toggle=sampling]').tap();
 assert.ok(await run("return diagOn57&&!diagObserver57&&mode885==='target'&&scopesOn885.size===1"));
 await page.locator('[data-perf-toggle=sampling]').tap();
 await tap('deep');await page.locator('.perf-advanced89 summary').tap();await tap('A');
 await run("diagClear57();diagSet57(true)");
 for(const k of ['A','A','B']){
  await tap(k);
  await run("const op=diagStartOp57('nav:home','programmatic');op.r.firstRaf=op.r.start+10;diagFinish57(op,'complete')");
 }
 await run("diagSet57(false);diagRefreshUI57()");
 await tap('compare');assert.ok(await page.locator('.analysis885').innerText().then(x=>x.includes('P50')));
 await run("closeModal()");await wait(300);await tap('analysis');assert.ok(await page.locator('.analysis885 details').count()>0);
 await run("closeModal()");await wait(300);
 const r=await run("return diagReport57()");
 assert.equal(r.analysis.comparisons.find(x=>x.axis==='label').deltaP50,0);
 assert.ok(r.analysis.comparisons.every(x=>x.insufficient));
 const stat=await run("return stats885([null,4,3,2,1,undefined])");
 assert.deepEqual(stat,{n:4,missing:2,p50:2.5,p95:4,max:4,insufficient:true});
 assert.equal(await run("return frames885([24,25]).slowRatio"),.5);
 await run("diagClear57();diagSet57(true);go('home')");await wait(500);
 await run("for(let i=0;i<580;i++)diagPoint88('card-swipe-release');diagSet57(false)");
 assert.equal(await run("return diagReport57().buffers.events.dropped"),0);
 for(const locale of ['zh-CN','zh-TW','en','ja']){
 const v=await run("state.settings.language='"+locale+"';state.settings.uiZoom=115;applyTheme();go('settings');openSettings55('about','perfT7B3');return app.querySelector('[data-p885=analysis] span')?.textContent");
 console.log(locale,v);assert.equal(v,{'zh-CN':'性能分析总览','zh-TW':'效能分析總覽',en:'Analysis',ja:'分析'}[locale]);
 }
 assert.deepEqual(errors,[]);console.log('PASS mode and scope selection, monitor, compare and overview, missing statistics and 580 events');
}finally{await browser.close()}