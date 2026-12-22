import assert from 'node:assert/strict';
import {start,browser} from '../885/browser.mjs';
try{
 const {page,run,errors}=await start('.',1);
 page.setDefaultTimeout(9000);
 await page.setViewportSize({width:360,height:780});
 await run("state.settings.animations=false;applyTheme();go('home')");
 const sheet=s=>page.locator('#mhost128 '+s);
 const a=(action)=>sheet('[data-a="'+action+'"]').first();
 const ca=s=>page.locator('#mcalpanel129 '+s).first();
 const dayact=s=>page.locator('[data-a="'+s+'"]').first();
 const snapshot=()=>run("return readJournal85(mj22Snapshot().state).moods128");
 await page.locator('[data-quick128]').tap();
 await sheet('#range').tap();
 assert.equal(await sheet('#score').textContent(),'5 分 ×');
 await sheet('#other').fill('synthetic-感受<&>');
 await a('custom').tap();
 assert.equal(await sheet('#other').evaluate(e=>e.getRootNode().activeElement===e),true);
 await a('save').tap();
 let rs=await snapshot();assert.equal(rs.length,1);assert.equal(rs[0].score,5);assert.deepEqual(rs[0].tags,['synthetic-感受<&>']);
 await run("state.settings.calendarMood128=true;go('calendar')");
 await dayact('edit').tap();await a('clear').tap();await a('save').tap();
 rs=await snapshot();assert.equal(rs.length,1);assert.equal(rs[0].score,null);assert.equal(rs[0].tags[0],'synthetic-感受<&>');
 await dayact('edit').tap();await sheet('#range').press('Home');await a('save').tap();
 rs=await snapshot();assert.equal(rs.length,1);assert.equal(rs[0].score,0);
 await dayact('daily').tap();await sheet('#range').tap();await a('save').tap();rs=await snapshot();assert.equal(rs.length,2);assert.equal(rs.find(r=>r.daily).score,5);
 await ca('[data-a=options]').tap();await sheet('[data-mode=heat]').tap();assert.equal(await ca('.calcell.sel .score').textContent(),'5');
 await dayact('edit').tap();await a('delete').tap();await a('cancelDelete').tap();assert.equal((await snapshot()).length,2);await a('delete').tap();await a('yes').tap();
 rs=await snapshot();assert.equal(rs.length,1);assert.equal(rs[0].daily,true);assert.equal(rs[0].score,5);
 console.log('PASS: midpoint → custom tag and focus → save → calendar edit null → 0 → summary precedence 5 → cancel/confirm deletion; persistence checked.');
 for(const [loc,ch,empty] of [['zh-CN','日期下的表情表示当天评分。','这一天还没有心情记录'],['en','A face under the date shows the day’s score.','No moods logged for this day.'],['zh-TW','日期下顯示當天評分對應的表情。','這一天還沒有心情記錄'],['ja','日付の下の表情でその日のスコアを示します。','この日の気分はまだ記録されていません']]){
  await run("closeModal();go('home');state.settings.language="+JSON.stringify(loc)+";state.settings.calendarMood128=true;go('calendar')");
  let label=await ca('.calcell.today').getAttribute('aria-label');
  const pretty=await page.evaluate(l=>new Intl.DateTimeFormat(l,{month:'long',day:'numeric'}).format(new Date()),loc);
  assert.ok(label.startsWith(pretty),loc+': '+label);
  await ca('[data-a=options]').tap();assert.equal(await sheet('[data-mode=heat]').getAttribute('aria-pressed'),'true');assert.equal(await sheet('[data-mode=face]').getAttribute('aria-pressed'),'false');assert.ok((await sheet('[data-mode=face]').textContent()).includes(ch));
  const pref=sheet('[data-a=pref]').first(),prior=await pref.getAttribute('aria-pressed');await pref.focus();await pref.press('Enter');assert.notEqual(await pref.getAttribute('aria-pressed'),prior);assert.equal(await pref.evaluate(e=>e.getRootNode().activeElement===e),true);
  await a('close').tap();
  // Pick the first previous day, or switch to the preceding month when today is the first.
  const previous=await run("const now=new Date();now.setDate(now.getDate()-1);return day(now)");
  if(!(await ca('[data-key="'+previous+'"]').count()))await ca('[data-a=prev]').tap();
  await ca('[data-key="'+previous+'"]').tap();assert.ok((await page.locator('#mcal128 #detail').textContent({timeout:3000})).includes(empty));
  console.log('PASS: '+loc+' month/day, empty day, translated summary precedence, pressed state, keyboard toggle and retained focus.');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
