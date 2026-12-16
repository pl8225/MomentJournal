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
 ev("state.settings.language='zh-CN';state.settings.settingsMode56='classic';applyTheme();go('settings')")
 wait(350)
 data=ev("""()=>{
 const d=defaults().settings,s=sanitize(defaults()).settings;
 const groups=groups55.map(g=>({id:g.id,sec:g.sec,title:g.title,panel:groups55.filter(h=>h.p===g.p).map(x=>x.id),advanced:g.adv.length,
 rows:g.nodes.flatMap(n=>[n,...n.querySelectorAll('input,select,textarea,button[data-act]')].filter(x=>x.matches('input,select,textarea,button[data-act]')&&!x.closest('.a6-preview-body,.workspace-preview49,.a5-preview,.select-pop')).map(x=>{
 const r=x.closest('.pref32,.setting,.field,.menuitem,.tool-setting')||n;
 const key=x.dataset.shell44?shellKey49(x):prefKey49(x);
 return {key,member:x.dataset.shell44||'',label:(r.dataset.fullLabelA6||r.querySelector(':scope>span,:scope>label,:scope>div>strong')?.textContent||x.getAttribute('aria-label')||x.textContent||r.textContent).trim().slice(0,60),action:x.dataset.act,advanced:g.adv.includes(n),hidden:!!x.closest('[hidden],.a7-backup-hidden'),kind:x.type}
 }))}));
 return {code:MJ_BUILD_CODE,groups,defaults:d,allow:cfgAllowedKeys('all'),theme:cfgAllowedKeys('theme'),reload:s,registered:settingsIndex63.map(x=>x[1])}
 }""")
 assert not errors,errors
 base=Path('evidence/b21');base.mkdir(exist_ok=True,parents=True)
 sources=[p for p in Path('native').glob('*') if p.suffix in ['.html','.js','.mjs']]
 fields={k:[] for k in data['defaults']}
 for f in sources:
  for i,line in enumerate(f.read_text('utf8').splitlines(),1):
   for key in set(re.findall(r'[a-zA-Z_$][\w$]*',line)) & fields.keys():
    fields[key].append(f.name+':'+str(i))
 data['refs']=fields
 (base/('settings-'+str(data['code'])+'.json')).write_text(json.dumps(data,ensure_ascii=False,indent=1),encoding='utf8')
 print('groups,controls,defaults',len(data['groups']),sum(len(g['rows']) for g in data['groups']),len(fields))
 print('shared',sorted({tuple(g['panel']) for g in data['groups'] if len(g['panel'])>1}))
 print('missing',set(data['registered'])-{g['id'] for g in data['groups']})
 print(' '.join(g['id']+'='+g['title'] for g in data['groups']))
 b.close()
