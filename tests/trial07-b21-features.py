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
 ev("Object.assign(state.settings,{settingsMode56:'overview',language:'zh-CN'});state.groups=['test75'];state.templates.push({id:'t75',name:'test',body:'Sample'});go('settings');openSettings55('editor','basics')")
 wait(260)
 ck('new entry options',"!!app.querySelector('[data-pref49=groupDefault75]')")
 ev("groups55.find(g=>g.id==='basics').nodes.find(n=>n.textContent==='分组默认模板').click();document.querySelector('#groups75 select').value='t75';document.getElementById('applyGroups75').click();state.settings.groupDefault75='g:test75';state.settings.calendarNew75=true;selectedDate='2026-04-11';go('home');window.old75=JSON.stringify(state.entries);newDialog()")
 wait(330)
 ck('group + template + date',"view==='editor'&&current().body.startsWith('Sample')&&current().date==='2026-04-11'&&current().group==='test75'&&old75===JSON.stringify(state.entries.slice(0,-1))")
 ck('UI export omits private groups',"!safeKeys49().includes('groupTemplates75')&&!safeKeys49().includes('groupLast75')&&!safeKeys49().includes('groupDefault75')")
 ck('rename updates routing',"remapGroup75(state.settings,'test75','now').groupTemplates75[0][0]==='now'")
 ck('full reload',"sanitize(JSON.parse(JSON.stringify(state))).settings.groupTemplates75[0][1]==='t75'")
 ev("go('settings');openSettings55('editor','editing')");wait(220)
 ck('open position',"!!app.querySelector('[data-position75]')")
 ev("(()=>{const x=app.querySelector('[data-position75]');x.value='bottom';x.dispatchEvent(new Event('change',{bubbles:true}))})()")
 ck('bottom mapped',"!state.settings.restorePos32&&state.settings.bottomOpen75")
 ev("openSettings55('data','backup')");wait(260)
 ck('health available',"app.querySelector('[data-health75]').getClientRects().length>0")
 ev("ND260.backupFolderInfo=async()=>({available:false});verification75('校验失败，原备份未修改');app.querySelector('[data-health75]').click()")
 wait(150)
 ck('real failure and no Lab controls',"document.getElementById('health75').textContent.includes('校验失败')&&!document.getElementById('health75').textContent.includes('独立周期快照')")
 ev("closeModal();state.settings.defaultFormat75='csv';state.settings.defaultFields75='body';mj22ExportDialog()")
 ck('export defaults',"document.getElementById('mj22Format').value==='csv'&&Array.from(overlay.querySelectorAll('[data-mj22-field]:checked')).map(x=>x.dataset.mj22Field).join()==='body'")
 assert not errors,errors
 b.close()
