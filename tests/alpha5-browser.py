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
 # Test actual navigation and cached page identity, all four presentation modes.
 page.evaluate("state.settings.settingsMode56='overview';state.settings.rememberSettings42=true;go('settings');rootSettings56()")
 page.wait_for_timeout(250)
 page.evaluate("window.__shellA5=sh55;window.__t0=performance.now();go('home');go('settings');window.__elapsedA5=performance.now()-window.__t0")
 page.wait_for_timeout(250)
 print('cache root',page.evaluate("[sh55===window.__shellA5,overviewRoot56,detail55,window.__elapsedA5]"),flush=True)
 assert page.evaluate('sh55===window.__shellA5 && overviewRoot56'),page.evaluate('[sh55===window.__shellA5,overviewRoot56,detail55]')
 page.evaluate("openSettings55('editor','');window.__shellA5=sh55;go('home');go('settings')")
 page.wait_for_timeout(250);assert page.evaluate("sh55===window.__shellA5 && !overviewRoot56 && settingsAnchor==='editor' && detail55===''"),page.evaluate('[overviewRoot56,settingsAnchor,detail55]')
 for mode in ['hybrid','overview','directory','classic']:
  page.evaluate(f"state.settings.settingsMode56='{mode}';renderSettings();openSettings55('editor','capsuleDetailA4');window.scrollTo(0,600)")
  page.wait_for_timeout(250)
  y=page.evaluate('window.scrollY');page.evaluate("window.__shellA5=sh55;go('home');go('settings')");page.wait_for_timeout(250)
  actual=page.evaluate('[sh55===window.__shellA5,settingsAnchor,detail55,window.scrollY]');print(mode,y,actual,flush=True)
  assert actual[:3]==[True,'editor','capsuleDetailA4'] and abs(actual[3]-y)<=3,(mode,y,actual)
 # Deliberate cache invalidation: changed state must not reuse a stale controls closure.
 page.evaluate("window.__shellA5=sh55;go('home');state.settings.gripA3='9';save();go('settings')");page.wait_for_timeout(250);assert page.evaluate('sh55!==window.__shellA5');assert page.locator('[data-pref49=gripA3]').input_value()=='9'
 page.evaluate("captureSettings42();go('home');settingsCacheA5=null;position42=JSON.parse(MJStore253.getItem(settingsPositionKey42));go('settings')");page.wait_for_timeout(300)
 assert page.evaluate("settingsAnchor==='editor' && detail55==='capsuleDetailA4'")
 page.evaluate("state.settings.rememberSettings42=false;go('home');go('settings')");page.wait_for_timeout(300);assert page.evaluate('window.scrollY===0');page.evaluate('state.settings.rememberSettings42=true')
 print('PASS settings cache, four modes, category root/detail and scroll, persisted reload path, memory off, invalidation',flush=True)
 page.evaluate("state.settings.settingsMode56='overview';renderSettings();rootSettings56()")
 page.locator('.a5-filter-button').click();assert page.locator('.a5-filter-chip').is_visible();assert page.evaluate('modified58');page.locator('.a5-filter-chip').click();assert not page.evaluate('modified58')
 page.evaluate("openSettings55('editor','rowlayoutA3');markPrefs49()")
 dot=page.locator('.pref32:has([data-pref49=gripA3]) .a3-dot');assert dot.is_visible();a=dot.bounding_box();t=page.locator('.pref32:has([data-pref49=gripA3]) .a5-titlewords').bounding_box();assert abs(a['y']+a['height']/2-t['y']-t['height']/2)<1.5,(a,t)
 print('PASS modified filter and dot geometry',flush=True)
 page.evaluate("go('home');state.settings.fab20=true;state.settings.topNew20=true;applyTheme();renderHome();window.__fab=app.querySelector('.home-fab20');renderHome()")
 assert page.evaluate("window.__fab===app.querySelector('.home-fab20') && getComputedStyle(window.__fab).animationName==='none'")
 page.evaluate("create();go('home');window.__fab=app.querySelector('.home-fab20')")
 page.locator('[data-fav]').first.click();assert page.evaluate("state.entries[0].favorite && window.__fab===app.querySelector('.home-fab20') && getComputedStyle(window.__fab).animationName==='none'")
 page.locator('[data-fav]').first.click();assert page.evaluate("!state.entries[0].favorite && window.__fab===app.querySelector('.home-fab20')")
 print('PASS FAB retained on homepage re-render and actual favorite/unfavorite clicks',flush=True)
 page.evaluate("state.settings.ctxStartA5=true;state.settings.bodyAlignA5='justify';state.settings.vitalButtonA5='header';state.settings.rowPaddingA3=12;state.settings.defaultEditorMode='rich';state.settings.lineVitalButton=true;applyTheme();create();let e=current();e.body='的'.repeat(68);editor();document.activeElement.blur()")
 assert page.locator('.row-head32 .line-add').count()>0;assert page.evaluate('contextOpen');assert page.locator('.context-detail').count()>0
 r=page.evaluate('''()=>{let e=app.querySelector('.rich-edit28'),r=e.getBoundingClientRect(),row=e.closest('.journal-line').getBoundingClientRect();return {align:getComputedStyle(e).textAlign,left:r.left-row.left,right:row.right-r.right,w:r.width}}''');print('body geometry',r,flush=True);assert r['align']=='justify' and abs(r['left']-r['right'])<2,r
 # Verify actual per-character geometry of non-final CJK row, where Chromium supplies CJK fonts.
 r=page.evaluate('''()=>{let el=app.querySelector('.rich-edit28'),walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n=walker.nextNode(),lines={};while(n){for(let i=0;i<n.length;i++){let range=document.createRange();range.setStart(n,i);range.setEnd(n,i+1);let b=range.getBoundingClientRect(),k=Math.round(b.top);if(!lines[k])lines[k]=[b.left,b.right,0];lines[k][1]=b.right;lines[k][2]++}n=walker.nextNode()}let rect=el.getBoundingClientRect();return {lines:Object.values(lines),left:rect.left,right:rect.right}}''');print('CJK ranges',r,flush=True);assert len(r['lines'])>=2;assert abs(r['lines'][0][0]-r['left'])<3 and abs(r['lines'][0][1]-r['right'])<3,r
 print('PASS equal editor boundaries and actual justified CJK character ranges',flush=True)
 page.evaluate("state.settings.pickerStyleA5='wheel';state.settings.pickerRowsA5='3';applyTheme();document.activeElement.blur()")
 page.locator('.a4-date-button').click();page.locator('.a4-date-trigger').click();assert page.locator('.a5-wheel').count()==3
 year=page.locator('[data-part-a4=year]');year.fill('2024');page.locator('[data-part-a4=month]').fill('2');page.locator('[data-part-a4=day]').fill('28');page.locator('.a5-date-preview').click();dayInput=page.locator('[data-part-a4=day]');assert dayInput.input_value()=='28'
 # Mouse wheel and actual touch drag are separate input paths.
 wheel=page.locator('.a5-wheel').nth(2);r=wheel.bounding_box();page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.wheel(0,80);page.wait_for_timeout(100);assert dayInput.input_value()=='29',dayInput.input_value()
 cdp=page.context.new_cdp_session(page);x=r['x']+r['width']/2;y=r['y']+r['height']/2;cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});
 for dy in [7,15,25,36]:cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y+dy}]});page.wait_for_timeout(40)
 page.wait_for_timeout(130);cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});page.wait_for_timeout(300);assert dayInput.input_value()=='28',dayInput.input_value()
 page.locator('[data-a4-date-ok]').click();assert page.locator('#editDate').input_value()=='2024-02-28';page.locator('[data-act=savedate]').click();assert page.evaluate('current().date')=='2024-02-28'
 print('PASS wheel direct edit, leap day, mouse wheel and touch drag',flush=True)
 assert not errs,errs
 b.close()
