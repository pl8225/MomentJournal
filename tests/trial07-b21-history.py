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
 ev("""()=>{openEntry('r0');const e=current();e.versions32=[];e.body='old';e.title='before';history32(e.id);manualSnapshot75()}""")
 ev("window.e75=current();e75.body='new';e75.title='now';save();viewVersion32(0)")
 ck('diff',"overlay.textContent.includes('old')&&overlay.textContent.includes('new')")
 ev("overlay.querySelector('[data-history75=protect]').click()")
 ck('protected',"e75.versions32[0].protected75&&!overlay.querySelector('[data-history75=delete]')")
 ev("state.settings.versionLimit75='6';for(let i=0;i<10;i++)recordVersion32(e75,{...snapshot32(e75),body:'item '+i},true);save();history32(e75.id);viewVersion32(0)")
 ck('rotation',"e75.versions32.length===6&&e75.versions32[0].data.body==='old'&&sanitize(JSON.parse(MJStore253.getItem('momentJournal.v1'))).entries.find(e=>e.id==='r0').versions32[0].protected75")
 for part in ['body','meta']:
  ev("part=>{viewVersion32(0);overlay.querySelector('[data-history75='+part+']').click()}",part)
  ev("overlay.querySelector('[data-confirm68=yes]').click()");wait(200)
  ck(part+' restored',"e75.body==='old'&&e75.title==="+("'now'" if part=='body' else "'before'"))
 ck('current retained',"e75.versions32.some(v=>v.data.body==='new'&&v.data.title==='now')")
 ev("history32('r0');viewVersion32(1);overlay.querySelector('[data-history75=delete]').click();overlay.querySelector('[data-confirm68=no]').click()");wait(100)
 ck('cancel safe','e75.versions32.length===6')
 ev("overlay.querySelector('[data-history75=delete]').click();overlay.querySelector('[data-confirm68=yes]').click()");wait(150)
 ck('delete + reopen simulated',"e75.versions32.length===5&&sanitize(JSON.parse(MJStore253.getItem('momentJournal.v1'))).entries.find(e=>e.id==='r0').versions32.length===5")
 ev("e75.body='x'.repeat(120001);viewVersion32(0);overlay.querySelector('[data-history75=all]').click();overlay.querySelector('[data-confirm68=yes]').click()");wait(100)
 ck('oversize cannot overwrite',"e75.body.length===120001")
 ev("e75.body='lost?';window.saveOld75=save;save=()=>false;window.trial75=persistHistory75(e75,()=>{e75.body='bad';return true});save=saveOld75")
 ck('save failure rollback',"!trial75&&e75.body==='lost?'")
 assert not errors,errors
 b.close()
