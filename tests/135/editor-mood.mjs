/* Synthetic data only; Chromium CDP composition, not a real Android keyboard. */
import assert from 'node:assert/strict';
import {start,browser} from '../885/browser.mjs';
try {
 for(const rich of [false,true]){
  const {page,run,wait,cdp,errors}=await start('.',1);
  page.setDefaultTimeout(12000);
  await run(`go('home');const e=state.entries[0];e.body='第一行\\n末行';e.moods128=[];e.vitals=[];e.usages=[];Object.assign(state.settings,{editorLocateA2:'smart'});openEntry(e.id);preview=${rich};editor();`);
  const rows=page.locator('.journal-line [data-index]'), add=page.locator('.line-editor>button.add-line');
  const sheet=s=>page.locator('#mhost128 '+s).first(),act=a=>sheet('[data-a="'+a+'"]');
  const read=()=>run('return {id:entryId,lines:lineText(current()),moods:current().moods128.map(m=>({id:m.id,line:m.line,tags:m.tags,score:m.score}))}');
  await rows.nth(1).tap();await page.keyboard.press('End');
  await cdp.send('Input.imeSetComposition',{text:'候选',selectionStart:2,selectionEnd:2});
  await add.tap();assert.equal(await run('return document.activeElement.dataset.index'),'2');
  await page.keyboard.insertText('新');assert.deepEqual((await read()).lines,['第一行','末行候选','新']);
  await page.locator('.toolbar [data-act=mood128]').tap();
  await sheet('#range').tap();assert.equal(await sheet('#score').textContent(),'5 分 ×');
  await sheet('#other').tap();await cdp.send('Input.imeSetComposition',{text:'ce',selectionStart:2,selectionEnd:2});await cdp.send('Input.insertText',{text:'合成感受'});await act('custom').tap();await act('save').tap();
  let saved=await read();assert.equal(saved.moods.length,1);assert.equal(saved.moods[0].line,2);assert.equal(saved.moods[0].score,5);assert.deepEqual(saved.moods[0].tags,['合成感受']);
  await page.locator('.journal-line[data-line="2"] [data-medit128]').tap();
  await act('delete').tap();await act('cancelDelete').tap();assert.equal(await sheet('#score').textContent(),'5 分 ×');
  await act('save').tap();assert.deepEqual(await read(),saved);assert.equal(await rows.count(),3);
  await run('flushWrite58();go("home");');await wait(100);await run('openEntry('+JSON.stringify(saved.id)+')');
  assert.deepEqual(await read(),saved);assert.equal(await page.locator('.journal-line[data-line="2"] [data-medit128]').count(),1);
  assert.equal(await page.locator('.journal-line:not([data-line="2"]) [data-medit128]').count(),0);
  const stored=await run('return readJournal85(mj22Snapshot().state).entries.find(x=>x.id===entryId)');assert.equal(stored.body,'第一行\n末行候选\n新');assert.equal(stored.moods128[0].line,2);
  await page.locator('#title').tap();await add.tap();assert.equal(await rows.count(),4);assert.equal(await run('return document.activeElement.dataset.index??null'),null);
  assert.deepEqual(errors,[]);console.log('PASS '+(rich?'rich':'markdown')+' candidate composition→append→type→score 5+custom→cancel deletion→save→reopen, row ownership & persisted body, no extra row during modal interaction, unrelated focus preserved.');
  await page.close();
 }
} finally {await browser.close()}
