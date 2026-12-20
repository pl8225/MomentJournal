from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os,hashlib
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
 # Restricted test browser cannot navigate even to localhost. Inject only a
 # real SHA-256 digest adapter; this tests JS authorization flow, not WebCrypto or native keys.
 p.set_content(html)
 p.expose_function('testDigest91',lambda data:list(hashlib.sha256(bytes(data)).digest()))
 p.evaluate("Object.defineProperty(crypto,'subtle',{value:{digest:async(alg,data)=>new Uint8Array(await testDigest91(Array.from(new Uint8Array(data)))).buffer}})")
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
 check('test digest adapter only','!!crypto.subtle')
 ev("""async()=>{
   window.pw63='synthetic-current-63';window.other63='synthetic-previous-63';
   const salt=random21(16);
   saveSec21({...security21,salt:b6421(salt),verifier:b6421(new Uint8Array(32).fill(7)),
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
 check('no previous password session','!enabledOps63()')
 ev("window.share91=[];shareNative260=(title,text)=>{share91.push({title,text});return Promise.resolve()};entryMenu19('r0');actions('entryshare19')")
 print("AUTH state",ev("({eligible:eligibleSensitiveA6(),protected:mj22Protected(),verifier:!!security21.verifier,appLock:security21.appLock39,weak:security21.bioWeakA2,modal:overlay.querySelector('.modal')?.getAttribute('aria-label'),btn:!!document.querySelector('.approval63'),pass:!!document.querySelector('#pass21'),share:share91.length,record:state.entries.some(e=>e.id==='r0'),locked:startupLocked39})"),flush=True)
 check('plain record share has cold strong approval',"!!document.querySelector('.approval63')&&!enabledOps63()&&!share91.length")
 for mode in ['cancel','wrong','missing','replay','invalid','unsupported']:
  ev("mode63='"+mode+"';press63()")
  check(mode+' denied',"!share91.length&&!!document.querySelector('#passError21').textContent")
 ev("mode63='ok';press63()")
 check('one scoped share, no session key',"share91.length===1&&calls63.at(-1)==='EXPORT'&&!enabledOps63()")
 ev("entryMenu19('r0');actions('entryshare19');mode63='wait';void press63()")
 wait(100);ev("closeModal();resolve63()");wait(120)
 check('stale approval denied','share91.length===1')
 ev("mode63='ok';entryMenu19('r0');actions('entryshare19');security21.bioWeakA2=true;press63()")
 check('weak mode cannot use existing button','share91.length===1')
 ev("closeModal();security21.bioWeakA2=false;transfer63()")
 check('encrypted export still requires password session',"!!document.querySelector('#pass21')&&!document.querySelector('.approval63')")
 assert not errors,errors
 print('No page errors. Synthetic JS bridge only. No device or database touched.')
 b.close()
