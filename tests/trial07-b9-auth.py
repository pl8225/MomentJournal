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
    calls63.push(q.purpose);
    if(!q.sensitive||q.weak||q.enroll||mode63==='cancel')throw Error('cancel');
    if(mode63==='invalid')throw {code:'KEY_UNAVAILABLE'};
    if(mode63==='wait')await new Promise(r=>window.resolve63=r);
    return {sensitive:true,verified:true,purpose:mode63==='wrong'?'DISABLE_LOCK':q.purpose,
      token:mode63==='missing'?undefined:'a'.repeat(96)};
   };
   MJSecurityNative.consumeApproval=async()=>({consumed:mode63!=='replay'});
   window.press63=async()=>document.querySelector('.approval63').onclick();
   window.password63=async p=>{document.querySelector('#pass21').value=p;await document.querySelector('#passGo21').onclick()};
   window.transfer63=()=>mj23Transfer(true,async h=>{window.spent63=h;await mj23WriteJSON('test.json','{"test":63}',h,true)});
   go('settings');openSettings55('security','security');
 }""")
 check('experimental control off','!enabledOps63() && !document.querySelector("#bioOps63").checked && !document.querySelector("#bioOps63").disabled')
 ev("transfer63()")
 check('default password only',"!!document.querySelector('#pass21')&&!document.querySelector('.approval63')")
 ev("closeModal();document.querySelector('#bioOps63').click()")
 ev("password63(other63)")
 check('wrong password cannot opt in',"!enabledOps63() && !!document.querySelector('#passError21').textContent")
 ev("password63(pw63)")
 check('password established nonextractable session',"enabledOps63() && !mj24Session.material.extractable && !mj24SecRaw().includes(pw63)")
 ev("transfer63()")
 for mode in ['cancel','wrong','missing','replay','invalid','unsupported']:
  ev("mode63='"+mode+"';press63()")
  check(mode+' denied, password available',"!files63.length && !!document.querySelector('#passError21').textContent && !document.querySelector('#passGo21').disabled")
 ev("mode63='ok';press63()")
 check('encrypted V1 export readable by original password',"""async()=>files63.length===1 && await decrypt21(JSON.parse(files63[0].content),pw63)==='{"test":63}' && !grants63.has(spent63)""")
 check('spent handle rejected',"""async()=>{try{await encryptTransfer63('x',spent63,'EXPORT_ENCRYPTED');return false}catch{return true}}""")
 ev("""async()=>{
  const obj=await mj22Envelope('full-backup',mj22Snapshot());
  window.raw63=JSON.parse(await encrypt21(JSON.stringify(obj),pw63));
  window.old63=JSON.parse(await encrypt21(JSON.stringify(obj),other63));
  obj.checksum='bad';window.corrupt63=JSON.parse(await encrypt21(JSON.stringify(obj),pw63));
  window.before63=JSON.stringify(state.entries);
 }""")
 ev('mj22Receive(corrupt63);press63()')
 check('reject authenticated file with invalid checksum',"!!document.querySelector('#passError21').textContent&&JSON.stringify(state.entries)===before63")
 ev('closeModal();mj22Receive(old63);press63()')
 check('other backup key denied',"!!document.querySelector('#passError21').textContent && JSON.stringify(state.entries)===before63")
 ev('password63(other63)')
 check('original password restores preview only',"mj22Pending?.info?.verified&&mj22Pending.wasEncrypted&&JSON.stringify(state.entries)===before63")
 ev("closeModal();mj22Receive(raw63,'current.json');press63()")
 check('matching key restore preview only',"mj22Pending.name==='current.json' && mj22Pending.info.verified && JSON.stringify(state.entries)===before63")
 ev("closeModal();window.oldRow63=JSON.stringify({at:1,data:JSON.stringify(old63)});MJStore253.setItem(MJ22_AUTO,oldRow63);actions('b13LocalNow');press63()")
 check('do not overwrite backup encrypted with another password',"MJStore253.getItem(MJ22_AUTO)===oldRow63 && !!document.querySelector('#passError21').textContent")
 ev("closeModal();MJStore253.setItem(MJ22_AUTO,JSON.stringify({at:2,data:JSON.stringify(raw63)}));actions('b13LocalNow');press63()")
 check('new local snapshot decrypts and validates, prior copy archived',"""async()=>{let row=mj24ReadLocal(MJ22_AUTO);return row.obj.at>2 && row.encrypted && (await mj22Decode(JSON.parse(await decrypt21(row.payload,pw63)))).verified && mj25History().some(x=>x.obj.at===2)}""")
 ev("closeModal();mode63='wait';transfer63();void press63()")
 ev("closeModal();transfer63();resolve63()")
 check('replaced dialog rejects late approval','files63.length===1')
 ev("void press63()")
 ev("suspendApproval63();resolve63()")
 check('background invalidation','files63.length===1')
 ev("closeModal();mode63='ok';security21.bioWeakA2=true;transfer63()")
 check('no weak biometric downgrade',"!document.querySelector('.approval63')")
 ev("closeModal();security21.bioWeakA2=false;state.settings.skipClear48=true;actions('clear')")
 check('destructive confirmation cannot be skipped',"""!!document.querySelector('[data-act=clearyes]')""")
 ev("actions('clearyes')")
 check('clear password only',"!!document.querySelector('#pass21')&&!document.querySelector('.approval63') && JSON.stringify(state.entries)===before63")
 ev("closeModal();mj24ClearSession();transfer63()")
 check('session revoked on lock',"!enabledOps63()&&!document.querySelector('.approval63')")
 ev("closeModal();mj23Toggle('appLock39',{checked:false});press63()")
 check('identity-only lock disable',"!security21.appLock39 && !security21.bio252 && security21.encrypted && calls63.at(-1)==='DISABLE_LOCK'")
 assert not errors,errors
 print('No page errors. Synthetic JS bridge only. No device or database touched.')
 b.close()
