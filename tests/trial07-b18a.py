"""Reuse the shipped six-path scenario. Replace only the hardware provider with
a JVM V1Envelope72 software RSA peer and never seed a password session."""
from pathlib import Path
import os,subprocess
def exchange(receiver,salt):
 peer.stdin.write(receiver+" "+(salt or "")+"\n");peer.stdin.flush()
 return peer.stdout.readline().strip().split()

suite=Path('tests/trial07-v705-auth.py').read_text(encoding='utf8')
prefix=suite.split(' cold=ev(',1)[0]
actions=suite[suite.index(' ev("full705();revision68++'):suite.index(' ev("mj24ClearSession();closeModal()')]
actions=actions.replace(' ev("closeModal();mj23Password(\'test\',\'test\',()=>{});password63(pw63)")',' ev("closeModal()")')
assert 'password63(' not in actions
prefix=prefix.replace(' ev=p.evaluate',' p.expose_function("exchange72",exchange)\\n ev=p.evaluate'.replace('\\n','\n'))
prefix=prefix.replace("   go('settings');", """   window.MJVault72={
    async enroll(q){if(q.salt!==security21.salt||q.owner!==b6421(await crypto.subtle.digest('SHA-256',un6421(security21.verifier))))throw Error('owner');return {id:'12451234-1234-1234-1234-123412341234'}},
    async revoke(){window.request72=null},
    async authenticate(q){
     const raw=['MJ72B',q.purpose,q.targetDigest,q.id,q.salt,q.owner,q.receiver,q.read[0]||'',q.fresh].join('|');
     if(await mj22Digest(raw,'SHA-256')!==q.binding)throw Error('transcript');
     window.request72=q;return MJSecurityNative.authenticate(q)},
    async consumeApproval(q){
     const valid=await MJSecurityNative.consumeApproval(q);
     if(!valid.consumed)return valid;
     const {read,fresh,receiver}=request72;
     window.request72=null;
     const keys=[];
     for(let i=0;i<read.length+fresh;i++){
      const [salt,wrapped]=await exchange72(receiver,read[i]||null);
      keys.push({fresh:i>=read.length,salt:mode63==='swap'?b6421(random21(16)):salt,wrapped});
     }
     return {consumed:true,keys};
    }
   };
   go('settings');""")
registration="""
 check('lab setting reachable','!!document.querySelector("#vaultId72")')
 ev("async()=>{const c=document.querySelector('#vaultId72');c.checked=true;await c.onchange({target:c})}")
 check('registered without password session','!!security21.vaultId72&&!enabledOps63()')
 ev("mj24ClearSession();suspendApproval63();security21=JSON.parse(MJStore253.getItem(secKey21));true")
 assert ev('six705()')==[[True,True]]*6
 print('PASS cold six password + biometric paths (JVM + Chromium, synthetic device)')
 for mode in ('unsupported','invalid','replay','swap','cancel'):
  ev("async()=>{await open705('preview',cipher705);mode63='"+mode+"';await press63()}")
  check('reject '+mode+' and allow password',"!!document.querySelector('#passError21').textContent&&!document.querySelector('#passGo21').disabled&&!enabledOps63()")
 ev("mode63='ok';closeModal();mj22Receive(JSON.parse(other705));press63()")
 check('wrong file key fails closed',"!!document.querySelector('#passError21').textContent")
 ev("password63(other63)")
 check('old password fallback, no key session','mj22Pending.info.verified&&!enabledOps63()')
 ev("closeModal();full705();mode63='wait';window.job72=press63();true")
 p.wait_for_function('()=>!!window.resolve63')
 ev("suspendApproval63();resolve63();job72")
 check('background cancels pending operation','!files63.length&&!enabledOps63()')
 ev("mode63='ok';true")
"""
end="""
 check('no promotion into background keys','!enabledOps63()&&!mj24SessionReady()')
 ev("closeModal();setRow705(plain705);mj23Toggle('encrypted',{checked:true});press63()")
 check('encrypt JSON with native fresh salt and password readback', '''async()=>security21.encrypted&&
   await decrypt21(mj24ReadLocal(MJ22_AUTO).payload,pw63)===plain705&&!enabledOps63()''')
 ev("closeModal();folderInfoA2={available:true,treeToken:'f'.repeat(64)};window.portable72=[];ND260.writeFolderBackup=async q=>{portable72.push(q);return {treeToken:q.expectedTree72}};folderNowA2();press63()")
 check('encrypted folder needs no session', '''async()=>portable72.length===1&&portable72[0].expectedTree72===folderInfoA2.treeToken&&
    (await mj22Decode(JSON.parse(await decrypt21(JSON.parse(portable72[0].content),pw63)))).full&&!enabledOps63()''')
 ev("closeModal();state.settings.folderModeA2='both';manualBackupA7();press63()")
 check('both selected locations share verified V1', "portable72.length===2&&mj24ReadLocal(MJ22_AUTO).obj.data===portable72[1].content&&!enabledOps63()")
 ev("closeModal();folderNowA2();folderInfoA2.treeToken='e'.repeat(64);press63()")
 check('folder substitution blocked','portable72.length===2&&!!document.querySelector("#passError21").textContent')
 ev("closeModal();mj23CommitSecurity({...security21,bioSensitiveA6:false});mj22Receive(JSON.parse(cipher705))")
 check('disable clears enrollment reference and preserves password','!security21.vaultId72&&!document.querySelector(".approval63")&&!!document.querySelector("#pass21")')
 assert not errors,errors
 b.close()
"""
peer=subprocess.Popen(['java','-cp',os.environ['MJ_TEST_CP'],'com.qneruck.momentjournal.Vault72Peer'],
 stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True)
try:
 exec(compile(prefix+registration+actions+end,'synthetic-b18a','exec'))
finally:
 peer.stdin.close()
 assert peer.wait(timeout=10)==0
