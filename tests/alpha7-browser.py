"""Chromium tests; native storage, SAF and WorkManager are mocks."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import re,os
root=Path(__file__).resolve().parent.parent;p=root/'www'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]+'''
window.writesA7=[];window.failA7=false;window.MJDataNative.writeFolderBackup=async v=>{if(window.failA7)throw Error('mock SAF write failure');window.writesA7.push(v);return {id:'test',name:'test'}};
window.MJDataNative.recoveryInfoA7=async()=>({enabled:false,minutes:60,retain:5,status:'disabled'});window.MJDataNative.configureRecoveryA7=async v=>{window.recoveryRequest=v;return {}};window.MJEncryptedStore253.listRecoveryA7=()=>ok([]);
'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');page.set_default_timeout(10000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));html=(p/'index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^"]+"></script>','',html)
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_timeout(250);assert not errors,errors
 assert page.evaluate('state.settings.backupUnifiedA7===false && state.settings.backupAutoA7===false')
 page.evaluate("go('settings');openSettings55('data','backup')");page.locator('.b13-advanced summary').click();assert page.locator('[data-pref49=backupUnifiedA7]').is_visible();page.evaluate("state.settings.backupUnifiedA7=true;state.settings.backupAutoA7=false;state.settings.folderModeA2='both';save();paintBackupA7();go('home');create();document.activeElement.blur();closeModal()")
 assert page.evaluate('runBackupA7(true)'),page.evaluate('backupResultA7')
 assert page.evaluate("mj24ReadLocal(MJ22_AUTO).obj.data===window.writesA7.at(-1).content && !window.writesA7.at(-1).managedAutoA7")
 assert page.evaluate("(async()=> (await mj22Decode(JSON.parse(window.writesA7.at(-1).content))).full)()")
 print('PASS opt-in defaults; dual destinations share identical verified plaintext snapshot',flush=True)
 page.evaluate('window.failA7=true');assert not page.evaluate('runBackupA7(true)');assert page.evaluate("backupResultA7.internal.includes('已创建') && backupResultA7.external.includes('失败')")
 page.evaluate('window.failA7=false');print('PASS independent destination status on external write failure',flush=True)
 # Manual backup copies must not be rotated. Simulate four due automatic cycles.
 page.evaluate("state.settings.backupAutoA7=true;state.settings.backupRetainA7=2;state.settings.backupOnlyChangedA7=false;save()")
 for i in range(4):
  page.evaluate("(()=>{backupLastTryA7=0;folderLastA2=0;let q=mj24ReadLocal(MJ22_AUTO);MJStore253.setItem(MJ22_AUTO,JSON.stringify({...q.obj,at:Date.now()-7200000}))})()")
  assert page.evaluate('runBackupA7(false)'),page.evaluate('backupResultA7')
 assert page.evaluate("mj25History().filter(x=>x.obj?.managedA7).length===1 && mj25History().some(x=>!x.obj?.managedA7) && window.writesA7.at(-1).managedAutoA7===true")
 page.evaluate("state.settings.backupAutoA7=false;save()")
 print('PASS automatic local retention; manual history retained; external rotation flag (native deletion not exercised)',flush=True)
 page.evaluate("saveSec21({...security21,encrypted:true});mj24ClearSession()")
 n=page.evaluate('window.writesA7.length');assert not page.evaluate('runBackupA7(true)');assert page.evaluate('window.writesA7.length')==n
 print('PASS protected backup refuses to run without verified password session; actual WebCrypto unavailable in test origin',flush=True)
 page.evaluate("closeModal();nativeRecoverySettingsA7()");page.locator('#recoveryEnabledA7').check();page.evaluate("document.querySelector('#recoveryMinutesA7').value='360';document.querySelector('#recoveryRetainA7').value='7'");page.locator('#recoveryApplyA7').click();page.wait_for_function('!!window.recoveryRequest');assert page.evaluate('window.recoveryRequest.enabled && window.recoveryRequest.minutes===360 && window.recoveryRequest.retain===7');page.evaluate('closeModal();listRecoveryA7()');assert '暂无本地备份' in page.locator('.modal').inner_text();print('PASS native recovery settings/empty list using mocked bridge (not actual WorkManager)',flush=True)
 assert not errors,errors;b.close()
