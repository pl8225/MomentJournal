import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../native/'+file,import.meta.url),'utf8');
const folder=read('folder-ui.js');
const code=folder.slice(folder.indexOf('function folderMigrateA2()'),folder.indexOf('// End folderMigrateA2'));
for(const failure of ['background','dismiss','permission','quota','readback','legacy','duplicate','resumed','wrong-resume']){
 test('SAF synthetic / '+failure,async()=>{
  const source=JSON.stringify({format:'MomentJournal',data:'fixture'});
  let epoch=0,open=true,submit,finalize=0,writes=0;
  const button={},root={get isConnected(){return open}};
  const ctx=vm.createContext({
   security21:{},document:{hidden:false,getElementById:()=>button},overlay:{querySelector:()=>root},
   context63:r=>{const original=epoch;return ()=>{if(epoch!==original||!r.isConnected)throw Error('cancelled')}},
   mj24Policy:()=>true,mj24SecRaw:()=>'fixed',mj24Epoch:1,foreground63:0,
   mj23Password:(t,d,fn)=>{submit=fn},folderBusyA2:false,startupLocked39:false,
   modal(){},toast(){},paintFolderA2(){},folderListA2(){},mj24Material:async()=>({}),
   mj22Decode:async()=>({full:true}),mj24Encrypt:async()=>'{"cipher":"mock"}',mj24Decrypt:async()=>failure==='wrong-resume'?'wrong':source,
   finishMigration68:async()=>{finalize++},
   ND260:{
    listFolderBackups:async()=>({rows:[{id:'src'}]}),
    readFolderBackup:async({id})=>{
      if(failure==='permission')throw Error('permission');
      if(id==='src')return {content:failure==='legacy'?'{"format":"MomentJournalEncrypted"}':source};
      if(failure==='background'){epoch++;ctx.foreground63++}
      if(failure==='dismiss')open=false;
      return {content:failure==='readback'?'{}':failure.includes('resume')?'{"cipher":"prior"}':'{"cipher":"mock"}'};
    },
    stageMigration72:async args=>{assert.equal(args.sourceId,'src');writes++;if(failure==='quota')throw Error('quota');return {id:'dst',resumed:failure.includes('resume')}}
   }
  });
  vm.runInContext(code+';folderMigrateA2()',ctx);button.onclick();
  if(failure==='duplicate')await Promise.all([submit('test'),submit('test')]);else await submit('test');
  assert.equal(finalize,['duplicate','resumed'].includes(failure)?1:0);
  assert.ok(writes<=1);
  assert.equal(ctx.folderBusyA2,false);
 });
}
