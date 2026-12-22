/* Real browser, synthetic app/native bridge. Start after npm run prepare:web.
   CHROMIUM_PATH=/path/to/chromium node tests/132/mood-score-gesture.mjs */
import assert from 'node:assert/strict';
import {start,browser} from '../885/browser.mjs';
try {
 const {page,run,errors,cdp}=await start('.',1);
 const get=code=>run('return '+code);
 await run("state.settings.animations=false;applyTheme();renderHome()");
 const open=async()=>{await page.locator('[data-quick128]').tap();await page.locator('#range').waitFor()};
 const act=a=>page.locator('#mhost128 [data-a="'+a+'"]').first().tap();
 const saved=()=>get("readJournal85(mj22Snapshot().state).moods128.map(x=>x.score)");
 await open();
 const range=page.locator('#range'),score=page.locator('#score'),save=page.locator('#save');
 await range.scrollIntoViewIfNeeded();
 assert.equal(await score.innerText(),'未评分');
 assert.equal(await save.isDisabled(),true);
 assert.equal(await range.inputValue(),'5');
 const box=await range.boundingBox(), x=box.x+box.width/2, y=box.y+box.height/2;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
 assert.equal(await save.isDisabled(),true,'canceled midpoint touch cannot rate');
 await range.focus();
 assert.equal(await save.isDisabled(),true,'keyboard focus alone cannot rate');
 await range.evaluate(e=>{window.moodGestureTrace=[];for(const t of ['pointerdown','pointerup','touchstart','touchend','input','change','click','pointercancel'])e.addEventListener(t,()=>window.moodGestureTrace.push(t))});
 await range.tap();await page.waitForTimeout(450);
 console.log('center:',JSON.stringify(await page.evaluate(()=>window.moodGestureTrace)),await score.innerText());
 assert.equal(await score.innerText(),'5 分 ×','intentional exact midpoint tap should accept 5 even without input/change');
 assert.equal(await save.isDisabled(),false);
 await act('save');assert.deepEqual(await saved(),[5]);
 await open();await act('word');await act('save');assert.deepEqual(await saved(),[5,null]);
 await open();await range.press('Home');assert.equal(await score.innerText(),'0 分 ×');await act('save');
 await open();await range.press('End');assert.equal(await score.innerText(),'10 分 ×');await act('save');
 await open();await range.click();assert.equal(await score.innerText(),'5 分 ×','mouse also activates midpoint');
 await range.press('ArrowLeft');assert.equal(await score.innerText(),'4.5 分 ×');
 await act('clear');assert.equal(await score.innerText(),'未评分');assert.equal(await save.isDisabled(),true);
 await act('word');await act('save');assert.deepEqual(await saved(),[5,null,0,10,null]);
 assert.deepEqual(errors,[]);console.log('PASS focus, exact-center touch, unscored vs 5, half-step, 0/10, clear, native-bridge mock snapshot.');
}finally{await browser.close()}
