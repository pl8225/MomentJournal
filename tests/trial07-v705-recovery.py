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

 import subprocess,json
 out.mkdir(parents=True,exist_ok=True)
 source=ev("async()=>JSON.stringify(await mj22Envelope('full-backup',mj22Snapshot()))")
 (out/'sample.json').write_text(source,'utf8')
 run=subprocess.run(['node','tests/portable705.mjs',str(out/'sample.json')],capture_output=True,text=True)
 print(run.stdout,run.stderr);run.check_returncode()
 ciphertext=Path(run.stdout.strip().splitlines()[-1]).read_text('utf8')
 assert ev('''async ([cipher,src])=>{
 const plain=await decrypt21(JSON.parse(cipher),'test-only-705');
 const info=await mj22Decode(JSON.parse(plain));
 return plain===src&&info.full&&info.verified&&JSON.stringify(mj22Merge(info,'replace'))===JSON.stringify(info.state)
 }''',[ciphertext,source])
 print('PASS V1 reader, checksum and replace candidate in synthetic memory')
 assert not errors,errors
 b.close()
