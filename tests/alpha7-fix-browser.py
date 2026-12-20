"""Full generated UI with mocked native inset events; not Android window testing."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,re
root=Path(__file__).resolve().parent.parent;p=root/'www'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]+'''
window.insetCallsFix=0;window.paintCallsFix=0;window.insetListenerFix=null;
window.MJSecurityNative.addListener=async (name,cb)=>{if(name==='safeInsets')window.insetListenerFix=cb;return {}};
window.MJSecurityNative.safeInsets=()=>{window.insetCallsFix++;return new Promise(resolve=>window.initialInsetFix=resolve)};
window.MJSecurityNative.appearance=async()=>{window.paintCallsFix++};
'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,device_scale_factor=2,locale='zh-CN');page.set_default_timeout(8000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(p/'index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_function('typeof initialInsetFix==="function"')
 page.evaluate('insetListenerFix({top:24,bottom:16});initialInsetFix({top:0,bottom:0})');page.wait_for_timeout(150)
 assert page.evaluate('insetA2.top===24 && insetA2.bottom===16 && insetCallsFix===1')
 for v in ['home','settings','calendar']:
  page.evaluate(f"go('{v}')");page.wait_for_timeout(180)
  geometry="()=>{let a=document.querySelector('#app'),n=document.querySelector('.nav:not(.nav-preview41)');return [a.getBoundingClientRect().top,n?.getBoundingClientRect().bottom,getComputedStyle(a).paddingTop]}"
  before=page.evaluate(geometry)
  page.evaluate('for(let i=0;i<30;i++){insetListenerFix({top:24,bottom:16});window.dispatchEvent(new Event("resize"));window.visualViewport?.dispatchEvent(new Event("resize"));window.dispatchEvent(new Event("focus"))}')
  page.wait_for_timeout(400);assert page.evaluate(geometry)==before,(v,before,page.evaluate(geometry));assert page.evaluate('insetCallsFix===1')
 # Genuine geometry changes (native sends residual safe area; zero when already outside WebView).
 page.evaluate('insetListenerFix({top:0,bottom:0})');page.set_viewport_size({'width':320,'height':600});page.wait_for_timeout(200);assert page.evaluate('insetA2.top===0 && insetA2.bottom===0 && insetCallsFix===1')
 page.set_viewport_size({'width':393,'height':852});page.evaluate('insetListenerFix({top:24,bottom:16})');page.wait_for_timeout(180);assert page.evaluate('insetA2.top===24 && insetA2.bottom===16')
 # UI scale remains separate from physical residual inset.
 page.evaluate('state.settings.uiZoom=140;applyTheme()');assert abs(page.evaluate("parseFloat(document.documentElement.style.getPropertyValue('--safeTopA2'))")-24/1.4)<0.01
 page.evaluate('state.settings.uiZoom=100;applyTheme();go("home");create();document.activeElement.blur()');page.wait_for_timeout(180)
 page.evaluate('insetListenerFix({top:24,bottom:0})');page.set_viewport_size({'width':393,'height':500});page.wait_for_timeout(180);assert page.evaluate('insetA2.bottom===0 && insetCallsFix===1')
 page.set_viewport_size({'width':393,'height':852});page.evaluate('insetListenerFix({top:24,bottom:16})');page.wait_for_timeout(180);assert page.evaluate('insetA2.bottom===16 && insetCallsFix===1')
 assert not errors,errors
 print('PASS: generated UI boot, stale reply, stable home/settings/calendar, viewport changes, zoom, editor IME-like viewport changes (mock native, no real Android).')
 b.close()
