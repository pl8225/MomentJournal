"""Playwright mobile Chromium regression; no Android SDK/device required. Native calls are mocks."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import re, os, json
root=Path(__file__).resolve().parent.parent
p=root/'www'
# Reuse known native bridge stub; add explicit aliases / security calls.
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]+'''\nwindow.testIcon='original';window.MJSecurityNative.launcherIcon=async()=>({icon:window.testIcon});window.MJSecurityNative.setLauncherIcon=async({icon})=>({icon:window.testIcon=icon});window.MJSecurityNative.protectRecents=async v=>{window.testPrivacy=v};'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,device_scale_factor=2,locale='zh-CN');page.set_default_timeout(8000)
 errs=[];page.on('pageerror',lambda e:errs.append(str(e)));html=(p/'index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^"]+"></script>','',html)
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_timeout(300);assert not errs,errs
 print('BOOT secure',page.evaluate('isSecureContext'))
 # Native response mock supports separate sensitive-key result; this test uses an insecure origin.
 page.evaluate("()=>{window.testSensitiveCalls=[];window.testSensitiveAllow=true;window.MJSecurityNative.authenticate=async v=>{window.testSensitiveCalls.push(v);return {verified:window.testSensitiveAllow,sensitive:!!v.sensitive}}}")
 page.evaluate("state.settings.settingsMode56='overview';go('settings');rootSettings56()")
 assert page.locator('.settings-mode56 .a5-filter-button').is_visible(); assert page.locator('.searchbox .a5-filter-button').count()==0
 page.locator('.a5-filter-button').click();assert page.evaluate('modified58');page.locator('.a5-filter-button').click();assert not page.evaluate('modified58')
 page.evaluate("openSettings55('motion','motion');window.__settingsA6=sh55;go('home');settingsCacheA5.time=Date.now()-30*60*1000;go('settings')")
 assert page.evaluate('sh55===window.__settingsA6');print('PASS filter moved and 30-minute simulated cache age (unchanged config)',flush=True)
 page.evaluate("openSettings55('motion','motion');let i=document.querySelector('#damp21');i.value=60;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))")
 assert page.evaluate("state.settings.dragDamping===60 && document.querySelector('#dampRead21').textContent==='60%'")
 print('PASS damping actual input + change + output + saved state',flush=True)
 page.evaluate("openSettings55('editor','rowlayoutA3')");page.wait_for_timeout(100)
 assert page.locator('.a6-preview .grip-dots33').first.locator('i').count()==4
 assert page.evaluate("parseFloat(getComputedStyle(document.querySelector('.a6-preview .grip-dots33 i')).width)===5")
 page.evaluate("let x=document.querySelector('[data-pref49=gripSizeA6]');x.value=6;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))");page.wait_for_timeout(80)
 assert page.evaluate("parseFloat(getComputedStyle(document.querySelector('.a6-preview .grip-dots33 i')).width)===6")
 page.locator('.settings-detail55 h3').click();assert page.evaluate("detail55===''"),page.evaluate('detail55')
 print('PASS grip live preview and title back',flush=True)
 page.evaluate("openSettings55('editor','capsuleDetailA4')");page.locator('.a6-tabs button[data-tab=subinfo]').click();page.wait_for_timeout(100)
 assert page.locator('[data-pref49=subinfoFontA4]').is_visible();assert not page.locator('[data-pref49=vitalFontA4]').is_visible();assert page.locator('.a6-preview .subchips .chip').count()>=2
 page.evaluate("let x=document.querySelector('[data-pref49=subinfoFontA4]');x.value=16;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))");page.wait_for_timeout(100)
 assert page.evaluate("parseFloat(getComputedStyle(document.querySelector('.a6-preview .subchips .chip')).fontSize)===16")
 page.evaluate("field55.value='体征胶囊描边粗细';search55()")
 print('capsule search',page.locator('.settings-results38').inner_text(),flush=True)
 assert page.locator('.settings-hit38').count()>0
 page.locator('.settings-hit38').first.click();page.wait_for_timeout(100);assert page.locator('[data-pref49=vitalBorderA5]').is_visible()
 print('PASS capsule tabs, matching search jump and independent sample sizing',flush=True)
 page.evaluate("openSettings55('editor','rowbarA3')");page.wait_for_timeout(100)
 def setpref(k,v):
  page.evaluate("([k,v])=>{let x=document.querySelector('[data-pref49='+k+']');x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))}",[k,v]);page.wait_for_timeout(70)
 setpref('rowBarLabelA3','icon'); assert page.locator('.a6-preview .selection-actions34 button span').first.is_hidden(); assert page.locator('.a6-preview .selection-actions34 button').count()==7
 setpref('rowBarMarginA3',28);setpref('rowBarXA6',0);setpref('rowBarOffsetA3',12)
 r=page.evaluate("""()=>{let p=document.querySelector('.a6-bar-viewport').getBoundingClientRect(),b=document.querySelector('.a6-preview .selection-bar34').getBoundingClientRect();return {left:b.left-p.left,right:p.right-b.right,bottom:p.bottom-b.bottom}}""");print('preview bar',r,flush=True);assert abs(r['left']-r['right'])<4,r
 setpref('rowBarXA6',10);r2=page.evaluate("""()=>{let p=document.querySelector('.a6-bar-viewport').getBoundingClientRect(),b=document.querySelector('.a6-preview .selection-bar34').getBoundingClientRect();return [b.left-p.left,p.right-b.right]}""");assert r2[0]>r2[1]+10,r2
 page.evaluate("go('home');create();document.activeElement.blur();state.settings.rowBarXA6=0;applyTheme();toggleRow34(0)")
 assert page.locator('.selection-bar34').is_visible();assert page.locator('.selection-actions34 button span').first.is_hidden();assert page.locator('.selection-actions34 .move49').count()==2
 r=page.evaluate("""()=>{let b=app.querySelector('.selection-bar34').getBoundingClientRect();return {left:b.left,right:innerWidth-b.right,width:b.width}}""");print('actual bar',r,flush=True);assert abs(r['left']-r['right'])<4,r
 print('PASS complete toolbar preview, icon mode, actual bar centered, horizontal offset',flush=True)
 page.evaluate("clearRowSelect34();state.settings.ctxHeaderA4='classic';state.settings.ctxDetailA4='light';state.settings.ctxNoteA3='row';applyTheme();editor()")
 assert page.locator('.a4-detail').count()==1;assert page.locator('.symptom-btn32 svg').count()>=2
 assert page.evaluate("getComputedStyle(app.querySelector('.a4-detail')).backgroundColor==='rgba(0, 0, 0, 0)'")
 page.evaluate("state.settings.ctxDetailA4='arrow';applyTheme();editor()");assert page.locator('.a4-detail .disclosure-label>span').is_hidden()
 print('PASS classic detail style and independent note row',flush=True)
 page.evaluate("go('calendar');state.settings.compactCalendar58=false;renderCalendar()")
 normal=page.locator('.panel:has(>.calendar)').bounding_box()['height'];page.evaluate("state.settings.compactCalendar58=true;renderCalendar()");compact=page.locator('.panel:has(>.calendar)').bounding_box()['height'];print('calendar heights',normal,compact,flush=True);assert compact<normal
 page.evaluate("go('settings');openSettings55('appearance','scrolltopA6')");page.wait_for_timeout(120);assert page.locator('.a6-preview .scrolltop35').count()==1
 print('PASS compact calendar height, return-to-top preview',flush=True)
 # Strong biometric UI paths; password and native hardware responses mocked (insecure test origin).
 page.evaluate("""()=>{mj23Verify=async(p,root)=>{if(p!=='synthetic-test-password'||!root?.isConnected)throw Error('password')};security21={...security21,salt:'mock-salt',verifier:'mock-verifier',appLock39:true,bio252:true,bioWeakA2:false,bioSensitiveA6:false};saveSec21(security21);renderSettings();openSettings55('security','security')}""")
 page.locator('#bioSensitiveA6').click();page.locator('#pass21').fill('synthetic-test-password');page.locator('#passGo21').click();page.wait_for_function('security21.bioSensitiveA6===true');assert page.evaluate('window.testSensitiveCalls.at(-1).enroll===true && window.testSensitiveCalls.at(-1).weak===false')
 page.evaluate('window.testSensitiveAllow=false');page.locator('#appLock39').click();page.locator('.modal .bio-button252').click();page.wait_for_timeout(150);assert page.evaluate('security21.appLock39===true');assert page.locator('#pass21').is_visible()
 page.evaluate('window.testSensitiveAllow=true');page.locator('.modal .bio-button252').click();page.wait_for_function('security21.appLock39===false');assert not page.evaluate('security21.bioSensitiveA6')
 print('PASS biometric opt-in requires password; mocked rejection leaves lock intact; success disables lock, no crypto bypass',flush=True)
 assert not errs,errs
 b.close()
