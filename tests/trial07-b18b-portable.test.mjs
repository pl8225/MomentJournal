import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const src=readFileSync('native/folder-ui.js','utf8');
const fn=src.slice(src.indexOf('async function stagePortable72'),src.indexOf('async function portableControl72'));
for(const scenario of ['pass','plaintext','changed-security','other-tree','dirty','newer','locked','lost-permission','disabled']){
 test('outbox '+scenario,async()=>{
  let requests=[];
  const context=vm.createContext({
   mj24Policy:()=>scenario!=='disabled',security21:{},
   mj23IsEncrypted:x=>JSON.parse(x).format==='MomentJournalEncrypted',
   mj22Digest:async t=>createHash('sha256').update(t).digest('hex'),
   mj25Disk:scenario==='newer'?'later':'revision',
   writePending58:scenario==='dirty',mj24SecRaw:()=>scenario==='changed-security'?'other':'security',
   folderInfoA2:{treeToken:scenario==='other-tree'?'other':'tree'},
   window:{MJPortable72:{stage:async q=>{if(scenario==='lost-permission')throw Error('permission');requests.push(q)}}}
  });
  const run=vm.runInContext(fn+';stagePortable72',context);
  const action=run(scenario==='plaintext'?'{}':'{"format":"MomentJournalEncrypted"}','security','revision','tree',
    ()=>{if(scenario==='locked')throw Error('locked')},'synthetic');
  if(scenario==='pass'){
   await action;assert.equal(requests.length,1);
   for(const key of ['revision','security','snapshot'])assert.match(requests[0][key],/^[0-9a-f]{64}$/);
  }else{await assert.rejects(action);assert.equal(requests.length,0)}
 });
}
