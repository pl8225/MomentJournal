"""Synthetic browser regression for B21; never uses a real device or real user records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, json, sys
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
 ev("state.entries[0].body='**Test**';query='';groupFilter='all';homeMenu56()")
 ck('filter actions',"!!overlay.querySelector('[data-act=filters75]')")
 ev("closeModal();query='abc';adv32.from='2025-01-01';showPresets75(false);document.querySelector('#preset75 input').value='saved';document.querySelector('#preset75').requestSubmit();query='';document.querySelector('#saved75 button').click()")
 ck('filter restore',"query==='abc'&&adv32.from==='2025-01-01'")
 ev("query='';adv32.from='';stats75()")
 ck('stats',"overlay.textContent.includes('测量')")
 ev("closeModal();openEntry(state.entries[0].id);read75()")
 ck('reader',"!!document.querySelector('#next75')&&!overlay.querySelector('[contenteditable]')")
 ev("window.origin75=current();window.original75=current().body;window.target75=state.entries[1];document.querySelector('#next75').click();closeModal();toggleRow34(0);app.querySelector('[data-act=copyRows75]').click();document.querySelector('#targets75 button').click();overlay.querySelector('[data-confirm68=yes]').click()");wait(120)
 ck('append isolated',"target75.body.endsWith('**Test**')&&origin75.body===original75")
 ev("clearRowSelect34();fontProbe75()")
 ck('font diagnostics',"overlay.textContent.includes('Canvas 400 / 700')")
 ev("closeModal();go('settings');openSettings55('about','config');app.querySelector('[data-act=views75]').click();document.querySelector('#preset75 input').value='view';document.querySelector('#preset75').requestSubmit()")
 ck('visual allowlist',"state.settings.views75.length===1&&!Object.keys(state.settings.views75[0].data).some(k=>/backup|lock|sec|group|name|password|crypt/i.test(k))")
 ev("window.theme75=state.settings.themePreset;state.settings.themePreset='forest';state.settings.views75[0].data.backupUnifiedA7=true;state.settings.backupUnifiedA7=false;document.querySelector('#saved75 button').click();overlay.querySelector('[data-confirm68=yes]').click()")
 wait(300)
 ck('blocked policy injection',"state.settings.themePreset===theme75&&!state.settings.backupUnifiedA7")
 assert not errors,errors
 b.close()
