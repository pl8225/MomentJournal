import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../../native/heart-draft-130.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../../native/web-final.html',import.meta.url),'utf8');
const java=readFileSync(new URL('../../native/MomentDataPlugin.java',import.meta.url),'utf8');
const core=html.slice(html.indexOf('let hrSession19=null,'),html.indexOf('function refreshRecording19()'));
const key='momentJournal.heartDraft130',journal='momentJournal.v1';
function boot(disk=new Map()){
 const state=JSON.parse(disk.get(journal)||'{"entries":[],"hrRecords":[]}');
 let clock=10000,fail=false,lost=false,readFail=false,flush=true,notices=0;
 const char={},rows=[];
 const c={UI_STRINGS:{},JA20:{},finishUnlock252(){},startupLocked39:false,state,loadError:false,mj25Conflict:false,mj25Disk:disk.get(journal)??null,
  flushWrite58:()=>flush,invalidateRouteDataT7B2(){},markSaved58(){},scheduleAutomaticT7B5(){},
  MJStore253:{getItem:k=>{if(readFail)throw Error('read unavailable');return disk.get(k)??null}},atomicWrite68(batch){
   rows.push(JSON.parse(JSON.stringify(batch)));
   if(fail||batch.some(r=>(disk.get(r.key)??null)!==r.expected))throw Error('CAS');
   for(const r of batch){if(r.next===null)disk.delete(r.key);else disk.set(r.key,r.next)}
   if(lost)throw Error('lost receipt');
  },toast(){notices++},tr:x=>x,onHeart17(){},bleFresh:()=>true,ble17:{char,at:clock,value:80,device:{name:'synthetic'}},pref18:{},
  view:'home',current:()=>null,id:()=>'session',cleanText:(x,n)=>x.slice(0,n),refreshRecording19(){},Date:{now:()=>clock}
 };
 vm.createContext(c);vm.runInContext(source+'\n'+core,c);
 const run=s=>vm.runInContext(s,c);
 return {disk,state,rows,run,set fail(v){fail=v},set lost(v){lost=v},set readFail(v){readFail=v},set flush(v){flush=v},get notices(){return notices},
  start(){run('startHr19()')},sample(value=81){clock+=1000;c.ble17.at=clock;c.ble17.value=value;run('onHeart17({target:ble17.char})')},
  stop(){run('stopHr19()')},recover(){run('recoverHeart130()')}};
}
test('start and each accepted point checkpoint only the independent native row; abrupt restart archives exact samples once',()=>{
 const a=boot();a.start();a.sample();a.sample(82);
 assert.equal(a.disk.has(journal),false);
 assert.equal(JSON.parse(a.disk.get(key)).points.length,3);
 assert.ok(a.rows.every(r=>r.length===1&&r[0].key===key));
 const b=boot(a.disk);b.recover();
 assert.equal(b.state.hrRecords.length,1);const r=b.state.hrRecords[0];
 assert.deepEqual(Array.from(r.points,p=>p.v),[80,81,82]);assert.equal(r.end,12000);assert.equal(r.interrupted130,true);
 assert.equal(b.disk.has(key),false);assert.equal(b.run('hrSession19'),null);
 const c=boot(a.disk);c.recover();assert.equal(c.state.hrRecords.length,1);
});
test('stop archives full session and deletes draft atomically; previous records untouched',()=>{
 const a=boot(new Map([[journal,JSON.stringify({entries:[{id:'keep'}],hrRecords:[{id:'old',points:[]}]})]]));
 a.start();a.sample();a.stop();
 assert.equal(a.run('hrSession19'),null);assert.equal(a.disk.has(key),false);
 const r=JSON.parse(a.disk.get(journal));assert.equal(r.entries[0].id,'keep');assert.equal(r.hrRecords.length,2);assert.equal(r.hrRecords[1].interrupted130,undefined);
 assert.equal(a.rows.at(-1).length,2);
});
test('failed write at start cannot advertise active recording; sample failures retry without dropping memory',()=>{
 const a=boot();a.fail=true;a.start();assert.equal(a.run('hrSession19'),null);assert.equal(a.disk.has(key),false);
 a.fail=false;a.start();a.fail=true;a.sample();assert.equal(a.run('hrSession19.points.length'),2);assert.equal(JSON.parse(a.disk.get(key)).points.length,1);
 a.fail=false;a.sample();assert.equal(JSON.parse(a.disk.get(key)).points.length,3);
});
test('failed finalize or pending diary write keeps draft, record and retry path intact',()=>{
 const a=boot();a.start();a.sample();a.flush=false;a.stop();assert.equal(a.run('hrSession19.points.length'),2);
 a.flush=true;a.fail=true;a.stop();assert.equal(a.state.hrRecords.length,0);assert.ok(a.disk.has(key));
 a.fail=false;a.stop();assert.equal(a.state.hrRecords.length,1);assert.ok(!a.disk.has(key));
});
test('discard failure retains recoverable draft; successful discard cannot resurrect on restart',()=>{
 const a=boot();a.start();a.sample();a.fail=true;assert.equal(a.run('discardHeart130()'),false);assert.ok(a.disk.has(key));
 a.fail=false;assert.equal(a.run('discardHeart130()'),true);const b=boot(a.disk);b.recover();assert.equal(b.state.hrRecords.length,0);
});
test('corrupt draft and conflicting archived ID are preserved, never overwritten',()=>{
 const a=boot(new Map([[key,'{"bad":true}']]));a.recover();assert.equal(a.run('hrDraftBlocked130'),true);assert.ok(a.disk.has(key));
 const b=boot();b.start();b.disk.set(journal,JSON.stringify({entries:[],hrRecords:[{id:'session',device:'other',points:[]}]}));
 const c=boot(b.disk);c.recover();assert.equal(c.run('hrDraftBlocked130'),true);assert.ok(c.disk.has(key));assert.equal(c.state.hrRecords[0].device,'other');
});
test('lost commit receipt exact readback acknowledges the transaction without duplicates',()=>{
 const a=boot();a.lost=true;a.start();assert.ok(a.run('hrSession19'));a.sample();a.stop();assert.equal(a.run('hrSession19'),null);
 const b=boot(a.disk);b.recover();assert.equal(b.state.hrRecords.length,1);
});
test('native schema confines CAS deletion to heart draft; same encryption store and explicit restore guard',()=>{
 assert.match(java,/HEART_DRAFT_130="momentJournal\.heartDraft130"/);
 assert.match(java,/r\.isNull\("next"\)&&!HEART_DRAFT_130\.equals\(k\)/);
 assert.match(java,/db\.delete\("kv","k=\?",new String\[\]\{k\}\)/);
 assert.match(html,/hrSession19\|\|hrDraftBlocked130\|\|loadError/);
 assert.match(html,/r\.interrupted130===true\?\{interrupted130:true\}/);
});

test('lost checkpoint receipt and unavailable readback reconcile on next sample without dropping points',()=>{
 const a=boot();a.start();a.lost=true;a.readFail=true;a.sample();
 assert.equal(a.run('hrSession19.points.length'),2);assert.equal(JSON.parse(a.disk.get(key)).points.length,2);
 a.lost=false;a.readFail=false;a.sample(82);
 assert.equal(JSON.parse(a.disk.get(key)).points.length,3);a.stop();
 assert.deepEqual(Array.from(a.state.hrRecords[0].points,p=>p.v),[80,81,82]);assert.equal(a.disk.has(key),false);
});
test('uncertain checkpoint resolves before stop or explicit discard; unrelated draft never replaced',()=>{
 const a=boot();a.start();a.lost=true;a.readFail=true;a.sample();a.lost=false;a.readFail=false;a.stop();
 assert.equal(a.state.hrRecords[0].points.length,2);assert.equal(a.disk.has(key),false);
 const b=boot();b.start();b.lost=true;b.readFail=true;b.sample();b.lost=false;b.readFail=false;
 assert.equal(b.run('discardHeart130()'),true);assert.equal(b.disk.has(key),false);
 const c=boot();c.start();c.lost=true;c.readFail=true;c.sample();c.lost=false;c.readFail=false;
 c.disk.set(key,'{"unrelated":true}');c.sample();c.stop();
 assert.equal(c.disk.get(key),'{"unrelated":true}');assert.equal(c.state.hrRecords.length,0);
});
test('uncertain initial checkpoint cannot start a different session over a possibly committed draft',()=>{
 const a=boot();a.lost=true;a.readFail=true;a.start();assert.equal(a.run('hrSession19'),null);
 a.lost=false;a.readFail=false;a.start();assert.equal(a.run('hrSession19'),null);assert.equal(a.run('hrDraftBlocked130'),true);
 const b=boot(a.disk);b.recover();assert.equal(b.state.hrRecords.length,1);assert.equal(b.state.hrRecords[0].points.length,1);
});

test('uncertain final archive pauses sampling and acknowledges exactly the original atomic commit on retry',()=>{
 const a=boot();a.start();a.sample();a.lost=true;a.readFail=true;a.stop();
 assert.equal(a.run('hrSession19.points.length'),2);assert.equal(a.disk.has(key),false);
 const committed=a.disk.get(journal);a.sample(90);assert.equal(a.run('hrSession19.points.length'),2);
 a.lost=false;a.readFail=false;a.stop();assert.equal(a.run('hrSession19'),null);
 assert.equal(a.disk.get(journal),committed);assert.equal(a.state.hrRecords.length,1);
 const b=boot(a.disk);b.recover();assert.equal(b.state.hrRecords.length,1);
});
test('uncertain discard cannot resurrect content even if stop is clicked instead; retry discard confirms absence',()=>{
 const a=boot();a.start();a.lost=true;a.readFail=true;assert.equal(a.run('discardHeart130()'),false);
 assert.equal(a.disk.has(key),false);a.sample();assert.equal(a.run('hrSession19.points.length'),1);
 a.lost=false;a.readFail=false;a.stop();assert.equal(a.state.hrRecords.length,0);assert.equal(a.disk.has(key),false);
 assert.equal(a.run('discardHeart130()'),true);const b=boot(a.disk);b.recover();assert.equal(b.state.hrRecords.length,0);
});
test('uncertain final transaction confirmed unchanged can retry; unrelated newer journal is not overwritten',()=>{
 const a=boot();a.start();a.fail=true;a.readFail=true;a.stop();assert.ok(a.disk.has(key));
 a.fail=false;a.readFail=false;a.stop();assert.equal(a.state.hrRecords.length,1);
 const b=boot();b.start();b.lost=true;b.readFail=true;b.stop();b.lost=false;b.readFail=false;
 const external=JSON.stringify({entries:[{id:'external'}],hrRecords:[]});b.disk.set(journal,external);
 b.stop();assert.equal(b.disk.get(journal),external);assert.ok(b.run('hrSession19'));assert.equal(b.state.hrRecords.length,0);
});
test('retrying an already committed archive preserves intervening unsaved diary edits',()=>{
 const a=boot();a.start();a.lost=true;a.readFail=true;a.stop();
 a.state.entries.push({id:'unsaved'});a.lost=false;a.readFail=false;a.stop();
 assert.equal(a.state.entries[0].id,'unsaved');assert.equal(a.state.hrRecords.length,1);
 assert.equal(JSON.parse(a.disk.get(journal)).entries.length,0);
});
