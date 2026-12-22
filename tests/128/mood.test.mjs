import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const core=readFileSync(new URL('../../native/mood-core128.js',import.meta.url),'utf8');
const context=vm.createContext({});
vm.runInContext(core,context);
const clean=(r,l=false)=>JSON.parse(JSON.stringify(context.cleanMoods128(r,l)));
const sample={id:'a',date:'2024-02-29',time:'08:13',tags:[],score:0,line:2};
test('V128 distinguishes unset, zero, invalid dates and tags only',()=>{
 assert.equal(clean([sample])[0].score,0);
 assert.equal(clean([{...sample,score:null}]).length,0);
 assert.equal(clean([{...sample,score:null,tags:[' 平静 ','平静']}])[0].tags.length,1);
 for(const data of [{date:'2023-02-29'},{time:'24:70'},{id:'" onclick="'},{score:11}])assert.equal(clean([{...sample,...data}]).length,0);
});
test('V128 independent log, linked row, one daily summary per day and last-write merge',()=>{
 const rows=[sample,{...sample,id:'b',daily:true,updated:5},{...sample,id:'c',daily:true,updated:4}];
 const result=clean(rows);
 assert.equal(result.length,2);assert.equal(result[1].id,'b');assert.equal(result[0].line,null);
 assert.deepEqual(clean(result),result);
 assert.equal(clean([sample],true)[0].line,2);
 assert.equal(clean([{...sample,line:null,orphan:true}],true)[0].orphan,true);
});
test('V128 old settings migrate without discarding order or duplicating mood',()=>{
 const base={settings:{toolOrder:['format27','addvital','stamp']}};
 context.loadMoods128(base,{},{});context.moodTools128(base.settings);
 assert.deepEqual(base.settings.toolOrder,['format27','addvital','mood128','stamp']);
 assert.equal(base.settings.calendarMood128,false);assert.equal(base.settings.historyPosition128,'top');
 assert.equal(base.moods128.length,0)
});
