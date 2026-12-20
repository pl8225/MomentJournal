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
 page.evaluate("go('settings');openSettings55('security','security')");assert page.locator('#screen252').count()==1;assert page.locator('#bio252').is_enabled()
 # Actual menu click, verify full label measured rather than the hidden select's value.
 for width in [320,393,480]:
  page.set_viewport_size({'width':width,'height':852})
  for zoom in [70,100,140]:
   page.evaluate(f"state.settings.uiZoom={zoom};applyTheme();applyInsetsA2({{top:24,bottom:16}})")
   page.wait_for_timeout(30)
   res=page.evaluate('''()=>[...document.querySelectorAll('#settings-security .select-shell')].filter(e=>e.getClientRects().length).map(e=>{let b=e.querySelector('.select-trigger'),s=b.querySelector('span'),r=b.getBoundingClientRect();return {text:s.textContent,w:s.getBoundingClientRect().width,scroll:s.scrollWidth,client:s.clientWidth,right:r.right,left:r.left,viewport:innerWidth}})''')
   assert len(res)>=2,res
   for r in res:
    assert r['w']>15 and r['scroll']<=r['client']+2 and r['right']<=r['viewport']+2 and r['left']>=-2,(width,zoom,r)
 print('PASS security visible selected labels: 9 width/zoom combinations')
 page.set_viewport_size({'width':393,'height':852});page.evaluate("state.settings.uiZoom=100;applyTheme();openSettings55('editor','rowlayoutA3')")
 trigger=page.locator('.pref32:has([data-pref49=gripA3]) .select-trigger');trigger.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})");page.wait_for_timeout(500);trigger.click();page.wait_for_timeout(250);page.locator('.select-pop [role=option]').filter(has_text='九点').click();assert page.evaluate("state.settings.gripA3")=='9';assert '九点' in trigger.inner_text()
 page.evaluate("openSettings55('security','security')");page.locator('#bio252').click();assert '生物识别需要先开启应用锁' in page.locator('.modal').inner_text();page.evaluate('closeModal()');assert not page.evaluate('security21.appLock39===true')
 page.locator('#screen252').click();assert page.evaluate('window.testPrivacy.screenshots') is True;page.locator('#screen252').click();assert page.evaluate('window.testPrivacy.screenshots') is False
 page.evaluate("openSettings55('appearance','iconsA4')");assert page.locator('.a4-icon-grid button').count()==6;page.locator('[data-icon-a4=lavender]').click();assert page.locator('[data-icon-a4=lavender]').get_attribute('aria-pressed')=='true';assert page.evaluate('window.testIcon')=='lavender'
 assert page.evaluate("groups55.every(g=>g.nodes.every(n=>g.p.contains(n)))")
 assert page.locator('.settings-nav [data-section-nav]').count()==9
 print('PASS actual select click, biometric prerequisite, privacy mock, launcher mock, nine categories')
 # Confirm search reaches migrated categories and every group has a visible list entry.
 page.evaluate("openSettings55('editor','');field55.value='应用图标';search55()")
 page.locator('.settings-hit38').filter(has_text='应用图标').first.click();assert page.locator('.a4-icon-grid').is_visible()
 for mode in ['hybrid','overview','directory','classic']:
  page.evaluate(f"state.settings.settingsMode56='{mode}';renderSettings();rootSettings56()")
  assert not errs,errs
  assert page.locator('.settings-nav [data-section-nav]').count()==9
 print('PASS four settings presentations and search navigation')
 page.evaluate("state.settings.settingsMode56='hybrid';state.settings.ctxHeaderA4='double';state.settings.ctxNoteA3='row';state.settings.rowNumberA4=false;state.settings.usageDotA4=true;state.settings.usageFontA4=16;state.settings.pagePadA4=20;state.settings.dateTapA4=true;save();applyTheme();go('home');create();document.activeElement.blur()")
 assert page.locator('.a4-context-header .a4-group').count()==1;assert page.locator('.a4-context-header .a4-detail').count()==1;assert not page.locator('.row-head32 small').first.is_visible();assert page.locator('.grip-dots33 i').count()==27
 page.locator('.a4-detail').click();assert page.locator('.context-detail').count()==1;page.wait_for_timeout(200);page.locator('.a4-detail').click();page.wait_for_timeout(350);assert page.locator('.context-summary').count()==1
 page.locator('.a4-group').click();assert page.locator('.modal').is_visible();page.evaluate('closeModal()');assert page.locator('.a4-date-button').count()==1
 page.locator('.a4-date-button').click();page.wait_for_timeout(100);page.locator('.a4-date-trigger').click();assert page.locator('.a4-date-layer').count()==1
 page.locator('[data-part-a4=year]').fill('2024');page.locator('[data-part-a4=month]').fill('2');page.locator('[data-part-a4=day]').fill('29');page.locator('[data-a4-date-ok]').click();assert page.locator('#editDate').input_value()=='2024-02-29';assert page.locator('.a4-date-layer').count()==0;assert page.locator('.modal').is_visible();page.locator('[data-act=savedate]').click();assert page.evaluate('current().date')=='2024-02-29'
 assert page.evaluate("sanitize(JSON.parse(JSON.stringify(state))).settings.usageFontA4") == 16
 print('PASS editor actual header/detail/group/date clicks, leap day, persisted DIY')
 page.evaluate("go('home');openTrend18();bleHistory18=Array.from({length:30},(_,i)=>({t:Date.now()-30000+i*1000,v:70+i%5}));chartZoom19='small';frozenChart49=null;chartSelected19=null;updateTrend18()")
 r=page.locator('#bleChart18').bounding_box();assert r and r['width']>0
 for expected in ['large','small']:
  page.touchscreen.tap(r['x']+r['width']/2,r['y']+r['height']/2);page.touchscreen.tap(r['x']+r['width']/2,r['y']+r['height']/2);page.wait_for_timeout(80);assert page.evaluate('chartZoom19')==expected,page.evaluate('chartZoom19')
 page.evaluate("closeModal();state.settings.hrCapDisplay41='both';state.settings.capsuleFitA3='compact';let el=document.createElement('button');el.className='hr-capsule41';configureCap41(el,true);window.capSampleA4=el.textContent")
 assert 'pts' in page.evaluate('window.capSampleA4')
 print('PASS actual touch double taps and compact pts')
 # Four languages on narrow width, real option text geometry.
 for lang in ['zh-CN','zh-TW','en','ja']:
  page.evaluate(f"state.settings.language='{lang}';state.settings.uiZoom=140;applyTheme();go('settings');openSettings55('editor','contextA4')")
  page.wait_for_timeout(100)
  assert not errs,errs
  r=page.locator('.pref32:has([data-pref49=ctxHeaderA4]) .select-trigger span').bounding_box();assert r and r['width']>20,(lang,r)
  assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),lang
 print('PASS four language narrow-width smoke tests')
 page.evaluate("state.settings.language='zh-CN';state.settings.uiZoom=100;applyTheme();go('settings');openSettings55('data','backup')")
 assert page.evaluate('folderWriteA2(true)')
 page.evaluate("folderRowsA2=[{id:'synthetic',index:0}];ND260.readFolderBackup=async()=>({content:window.savedFolder})")
 page.evaluate("checkBackupA4('folderA2:checkA4:0')");assert '完整性校验通过' in page.locator('.toast').inner_text()
 page.evaluate("let bad=JSON.parse(window.savedFolder);bad.checksum='00000000';ND260.readFolderBackup=async()=>({content:JSON.stringify(bad)})")
 page.evaluate("checkBackupA4('folderA2:checkA4:0')");assert '校验失败' in page.locator('.toast').inner_text()
 print('PASS read-only plaintext backup integrity, valid and corrupted checksums')
 assert not errs,errs
 b.close()
