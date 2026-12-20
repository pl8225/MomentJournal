import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,wait,errors}=await start();
 const id=await run("newDialog();return current().id");
 await wait(250);
 const created=await run(`window.testId=current().id;
  state.settings.history32=true;
  updateField('body','**Alpha** 𠮷');
  return flushWrite58()`);
 assert.ok(id&&created);
 await wait(400);
 const result=await run(`
 const before=snapshot32(current());
 updateField('body','**Bravo** 𠮷');
 const history=historyChanged885(before,current())&&before.body.includes('Alpha');
 returnFromCardB10();
 const e=state.entries.find(x=>x.id===testId);
 state.groups.push('TestGroup');e.group='TestGroup';e.favorite=true;
 const stored=saveCardFavorite99(e);
 query='bravo';groupFilter='g:TestGroup';filter='favorite';
 const matches=visibleEntries().map(x=>x.id);
 const raw=JSON.parse(MJStore253.getItem('momentJournal.v1'));
 const back=raw.entries.find(x=>x.id===testId);
 return {history,stored,found:matches.length===1&&matches[0]===testId,
 readback:back.favorite&&back.group==='TestGroup'&&back.body.includes('Bravo')&&back.body.includes('𠮷')}`);
 console.log(result);assert.ok(Object.values(result).every(Boolean));
 const settings=await run(`const s=state.settings;
 s.glass41=!s.glass41;applyTheme();go('settings');
 const ok=save()&&flushWrite58();
 const raw=JSON.parse(MJStore253.getItem('momentJournal.v1'));
 return ok&&raw.settings.glass41===s.glass41&&document.documentElement.dataset.glass41===(s.glass41?'on':'off')`);
 assert.ok(settings);assert.deepEqual(errors,[]);console.log('PASS new, edit, Unicode, snapshot isolation, search, favorite, group and theme persistence');
}finally{await browser.close()}