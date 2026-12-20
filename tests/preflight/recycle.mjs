import {start,browser} from '../885/browser.mjs';
import assert from 'node:assert/strict';
try{
 const {run,errors}=await start(process.argv[2]||'.');
 const out=await run(`
 const real=save, target=state.entries[0], id=target.id;
 const removed={entry:{...structuredClone(target),body:'older',updated:123,group:'recovered'},deleted:456};
 const other={entry:{...removed.entry,id:'second'},deleted:457};
 const tests={};
 try{
  state.trash=[removed,other];
  const before=()=>JSON.stringify([state.entries,state.groups,state.trash]);
  const check=(name,fn)=>{const old=before();fn();tests[name]=before()===old};
  let writes=0;save=()=>{writes++;return true};
  check('live ID collision',()=>extraActions('restore19:'+id));
  state.trash=[removed,other];check('restore all collision',()=>extraActions('restoreall19'));
  state.trash=[removed,other];check('undo collision',()=>rollbackTrash58([id]));
  state.entries=state.entries.filter(e=>e.id!==id);
  state.trash=[removed,structuredClone(removed)];check('ambiguous single restore',()=>restoreTrash19(id));
  check('ambiguous purge',()=>extraActions('purgeyes19:'+id));
  tests.noConflictWrites=writes===0;
  state.entries=state.entries.filter(e=>e.id!==id);state.trash=[removed,other];save=()=>false;
  removed.entry.updated=123;check('failed save preserves original timestamp',()=>restoreTrash19(id));
  save=real;restoreTrash19(id);
  tests.recovered=state.entries.filter(e=>e.id===id&&e.body==='older').length===1&&state.groups.includes('recovered')&&state.trash.length===1&&state.trash[0]===other;
  const persisted=JSON.parse(MJStore253.getItem('momentJournal.v1'));
  tests.persisted=persisted.entries.some(e=>e.id===id&&e.body==='older')&&persisted.trash.length===1;
  trashEntry19(id);tests.deleted=state.trash.some(t=>t.entry.id===id)&&!state.entries.some(e=>e.id===id);
  rollbackTrash58([id]);tests.undo=state.entries.some(e=>e.id===id)&&state.trash.length===1;
  restoreTrash19();tests.all=state.entries.some(e=>e.id==='second')&&state.trash.length===0;
 }finally{save=real}
 return tests`);
 console.log(out);assert.deepEqual(errors,[]);assert.ok(Object.values(out).every(Boolean));
}finally{await browser.close()}