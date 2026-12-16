"""Synthetic browser regression for B20; never uses a real device or real user records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(200);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)
 ev("state.settings.groupDefault75='g:widget';state.groups=['widget'];state.settings.groupTemplates75=[['widget','blank']];window.before75=state.entries.length;widgetAt75=Date.now();startupLocked39=true;checkWidget75()")
 ck('locked defers',"!overlay.children.length&&!!widgetAt75")
 ev("startupLocked39=false;checkWidget75()")
 ck('only chooser even with default template',"!!overlay.querySelector('[data-create]')&&state.entries.length===before75&&widgetAt75===0")
 ev("closeModal();checkWidget75();widgetAt75=Date.now()-61000;checkWidget75()")
 ck('no replay or stale launch',"!overlay.children.length")
 ev("modal('busy','x');widgetAt75=Date.now();checkWidget75()")
 ck('no overlay override',"!overlay.querySelector('[data-create]')&&overlay.textContent.includes('busy')")
 assert not errors,errors
 b.close()
