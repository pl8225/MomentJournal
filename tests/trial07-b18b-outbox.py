"""Real unified scheduler and V1 encryption, synthetic OS transport only."""
from pathlib import Path
prefix=Path('tests/trial07-v705-auth.py').read_text('utf8').split(' # Model a session',1)[0]
scenario="""
 ev('''async()=>{
  window.period72=false;
  window.MJPeriodic72={status:async()=>({enabled:period72,remaining:3,state:'scheduled'}),
   enable:async q=>{if(q.treeToken==='a'.repeat(64)&&!q.password)period72=true},
   disable:async()=>{period72=false}};
  window.sent72=[];window.plain72=0;window.armed72=false;
  window.MJPortable72={
   status:async()=>({enabled:armed72,state:'idle'}),
   configure:async q=>{window.armed72=q.enabled},
   stage:async q=>{sent72.push(q)}
  };
  ND260.backupFolderInfo=async()=>({available:true,treeToken:'a'.repeat(64),name:'synthetic'});
  ND260.writeFolderBackup=async()=>{plain72++;throw Error('unexpected fallback')};
  Object.assign(state.settings,{backupUnifiedA7:true,backupAutoA7:true,folderModeA2:'external',folderFreqA2:60,backupOnlyChangedA7:false});
  save();flushWrite58();openSettings55('data','backup');await refreshFolderA2();
 }''')
 wait(250)
 check('opt-in default off', '''(()=>{const x=document.querySelector('#backupUnifiedStatusA7 input[type=checkbox]');return !!x&&!x.disabled&&!x.checked})()''')
 ev("document.querySelector('#periodicConsent72 button').click()");wait(150)
 check('independent explicit consent','period72')
 ev("state.settings.backupUnifiedA7=false;paintBackupA7()")
 check('can still revoke after unified off',"document.querySelector('#periodicConsent72 button').getClientRects().length>0")
 ev("document.querySelector('#periodicConsent72 button').click()");wait(150)
 check('revocation','!period72')
 ev("state.settings.backupUnifiedA7=true;paintBackupA7();document.querySelector('#backupUnifiedStatusA7 input[type=checkbox]').click()")
 check('explicit preference only','armed72')
 ev("mj24ClearSession();backupLastTryA7=0;folderLastA2=0;runBackupA7(false)")
 check('locked key cannot fall through to plaintext','!sent72.length&&!plain72')
 ev('''async()=>{
  mj24Session={identity:mj24Identity(security21),material:await mj24Material(pw63)};
  backupLastTryA7=0;folderLastA2=0;await runBackupA7(false)
 }''')
 check('portable queue receives actual encrypted V1 + current revision', '''async()=>{
   if(sent72.length!==1||plain72!==0)return false;
   const q=sent72[0],data=await decrypt21(JSON.parse(q.content),pw63);
   return q.treeToken===folderInfoA2.treeToken&&q.revision===await mj22Digest(mj25Disk,'SHA-256')&&
    q.security===await mj22Digest(mj24SecRaw(),'SHA-256')&&(await mj22Decode(JSON.parse(data))).full
 }''')
 assert not errors,errors
 b.close()
"""
exec(compile(prefix+scenario,'outbox','exec'))
