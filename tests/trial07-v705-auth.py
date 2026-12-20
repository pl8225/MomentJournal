from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os
root=Path.cwd()
out=Path(sys.argv[1])
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',((root/'www')/'index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace("animations:true,", "animations:true,nav32:'d',menuStyle54:'sheet',glassOpacity41:56,glassBlur41:15,glassHighlight54:20,glassShadow54:12,").replace("'performance'","'prism'")
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM_PATH'])
 p=b.new_page(viewport={'width':390,'height':810},is_mobile=True,has_touch=True,locale='zh-CN')
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://localhost/**',lambda r:r.fulfill(content_type='text/html',body=html))
 p.goto('https://localhost/')
 p.add_script_tag(content=mock)
 p.add_script_tag(content=((root/'www')/'js/app-alpha1.js').read_text())
 ev=p.evaluate
 wait=p.wait_for_timeout
 wait(150)
 ev(fixture)
 wait(350)
 def check(label,expression):
  assert ev(expression),label
  print('PASS',label,flush=True)
 check('secure origin','window.isSecureContext && !!crypto.subtle')
 ev("""async()=>{
   window.pw63='synthetic-current-63';window.other63='synthetic-previous-63';
   const salt=random21(16);
   saveSec21({...security21,salt:b6421(salt),verifier:await derive21(pw63,salt,'verify'),
    appLock39:true,bio252:true,bioSensitiveA6:true,bioWeakA2:false,bioPreferA6:false,encrypted:true});
   window.mode63='ok';window.calls63=[];window.files63=[];
   MJDataNative.exportFile=async args=>{files63.push(args);return {cancelled:false}};
   MJSecurityNative.available=async q=>({available:q.weak===false&&mode63!=='unsupported'});
   MJSecurityNative.authenticate=async q=>{
    if(!/^[a-f0-9]{64}$/.test(q.binding))throw Error('unbound');window.scope705=q.binding;calls63.push(q.purpose);
    if(!q.sensitive||q.weak||q.enroll||mode63==='cancel')throw Error('cancel');
    if(mode63==='invalid')throw {code:'KEY_UNAVAILABLE'};
    if(mode63==='wait')await new Promise(r=>window.resolve63=r);
    return {sensitive:true,verified:true,purpose:mode63==='wrong'?'DISABLE_LOCK':q.purpose,
      token:mode63==='missing'?undefined:'a'.repeat(96)};
   };
   MJSecurityNative.consumeApproval=async q=>({consumed:q.binding===scope705&&q.purpose===calls63.at(-1)&&mode63!=='replay'});
   window.press63=async()=>document.querySelector('.approval63').onclick();
   window.password63=async p=>{document.querySelector('#pass21').value=p;await document.querySelector('#passGo21').onclick()};
   window.transfer63=()=>mj23Transfer(true,async h=>{window.spent63=h;await mj23WriteJSON('test.json','{"test":63}',h,true)});
   go('settings');openSettings55('security','security');
 }""")
 # Model a session unlocked with biometrics but no password-derived key.
 ev("""async()=>{
 const env=await mj22Envelope('full-backup',mj22Snapshot());
 window.plain705=JSON.stringify(env);window.cipher705=await encrypt21(plain705,pw63);
 window.other705=await encrypt21(plain705,other63);
 window.setRow705=text=>MJStore253.setItem(MJ22_AUTO,JSON.stringify({at:1780000000000,data:text}));
 window.open705=async(op,text)=>{
   closeModal();setRow705(text);modal('test','<p>test</p>');
   let job=copyBackup65('local',op,'auto');
   if(op==='decrypt'){await new Promise(r=>setTimeout(r,0));document.querySelector('#confirmCopy66').click()}
   await job;
 };
 window.full705=()=>{closeModal();mj22BackupDialog();document.querySelector('#mj22BackupGo').click()};
 window.six705=async()=>{
   const results=[];
   const status=()=>{results.push([!!document.querySelector('#pass21'),!!document.querySelector('.approval63')]);closeModal()};
   mj22Receive(JSON.parse(cipher705));status();
   for(const op of ['encrypt','decrypt','preview']){await open705(op,op==='encrypt'?plain705:cipher705);status()}
   mj23Toggle('encrypted',{checked:false});status();full705();status();
   return results;
 };
 }""")
 cold=ev('six705()');print('password, fingerprint without key',cold,flush=True);assert cold==[[True,False]]*6
 ev("mj22Receive(JSON.parse(other705));password63(other63)")
 check('old password cannot establish session','!enabledOps63() && mj22Pending.info.verified')
 ev('closeModal();mj22Receive(JSON.parse(cipher705));password63(pw63)')
 check('valid current backup preview','mj22Pending.info.verified')
 warm=ev('six705()');print('password, fingerprint after valid preview',warm,flush=True);assert warm==[[True,True]]*6
 check('preview grant cannot unlock automated writes','!mj24SessionReady()')
 ev("full705();revision68++;press63()")
 check('session revision change blocks full export',"files63.length===0&&!!document.querySelector('#passError21').textContent")
 ev("full705()")
 p.locator('.approval63').tap(timeout=3000)
 p.wait_for_function("()=>files63.length===1",timeout=6000)
 check('touch approval uses distinct full backup purpose',"calls63.at(-1)==='FULL_BACKUP_ENCRYPTED'")
 check('V1 full export round trip',"""async()=>files63.length===1&&(await mj22Decode(JSON.parse(await decrypt21(JSON.parse(files63[0].content),pw63)))).full""")
 ev("async()=>{await open705('encrypt',plain705);await press63()}")
 check('encrypt copy original and round trip',"""async()=>mj24ReadLocal(MJ22_AUTO).obj.data===plain705&&await decrypt21(JSON.parse(files63.at(-1).content),pw63)===plain705""")
 ev("async()=>{await open705('decrypt',cipher705);await press63()}")
 check('decrypt copy keeps encrypted original',"mj24ReadLocal(MJ22_AUTO).encrypted&&files63.at(-1).content===plain705")
 ev("async()=>{await open705('preview',cipher705);await press63()}")
 check('authorized summary',"!document.querySelector('#pass21')&&calls63.at(-1)==='BACKUP_PREVIEW'")
 ev("async()=>{await open705('preview',cipher705);setRow705(other705);await press63()}")
 check('source replaced blocks preview',"!!document.querySelector('#passError21').textContent")
 ev("closeModal();setRow705(cipher705);mj25LocalAction('mj25local:restore:auto');setRow705(other705);press63()")
 check('source replaced blocks restore preview',"!!document.querySelector('#passError21').textContent")
 ev("closeModal();setRow705(cipher705);mj25LocalAction('mj25local:restore:auto');press63()")
 check('restore preview authorized',"calls63.at(-1)==='RESTORE_PREVIEW'&&mj22Pending.info.verified")
 ev("window.entries705=JSON.stringify(state.entries);window.failure705='';window.compare705=db253.compareAndSetBatch68;window.clash705=true;db253.compareAndSetBatch68=s=>{const rows=JSON.parse(s);if(clash705&&rows.some(r=>r.key===MJ22_KEYS.recent)){clash705=false;MJStore253.setItem(MJ22_KEYS.recent,'[]')}window.mismatch705=rows.map(r=>[r.key,r.expected===MJStore253.getItem(r.key),typeof r.expected]);return compare705(s)};true")
 ev("mj22CommitPrompt(mj22Pending,'replace');mode63='wrong';press63()")
 check('wrong purpose blocks restore',"!!document.querySelector('#passError21').textContent")
 ev("mode63='ok';press63()")
 check('concurrent change blocks the entire data transaction',"!!mj22Pending&&!clash705&&JSON.stringify(state.entries)===entries705&&MJStore253.getItem(MJ22_KEYS.recent)==='[]'")
 ev("closeModal();mj25LocalAction('mj25local:restore:auto');press63()")
 ev("mj22CommitPrompt(mj22Pending,'replace');press63()")
 print(ev('[mismatch705,failure705,!!mj22Pending,!!mj24ReadLocal(MJ22_SAFE),calls63.at(-1)]'))
 check('every restored preference supplied its exact CAS predecessor',"mismatch705.length>1&&mismatch705.every(r=>r[1]&&r[2]!=='undefined')")
 check('separately approved restore commit',"calls63.at(-1)==='RESTORE_COMMIT'&&!mj22Pending&&!!mj24ReadLocal(MJ22_SAFE)?.encrypted")
 ev("closeModal();mj23Password('test','test',()=>{});password63(pw63)")
 ev("mj23Toggle('encrypted',{checked:false});press63()")
 check('JSON policy change retains ciphertext',"!security21.encrypted&&mj24ReadLocal(MJ22_AUTO).encrypted")
 ev("mj25LocalAction('mj25local:decrypt:auto');press63()")
 check('distinct in-place permission and readback',"calls63.at(-1)==='BACKUP_DECRYPT_LOCAL'&&mj24ReadLocal(MJ22_AUTO).obj.data===plain705")
 ev("closeModal();full705();press63()")
 check('plaintext protected backup purpose',"calls63.at(-1)==='FULL_BACKUP'&&JSON.parse(files63.at(-1).content).exportType==='full-backup'")
 ev("mj24ClearSession();closeModal();mj22Receive(JSON.parse(cipher705))")
 check('lock revokes all material',"!document.querySelector('.approval63')&&!enabledOps63()")
 assert not errors,errors
 b.close()
