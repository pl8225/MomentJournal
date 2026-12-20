"""Synthetic native bridge tests; no real device, no personal records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,re,sys
root=Path.cwd();web=Path(os.getenv('MJ_WEB','www'));out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(150);ev(fixture);wait(220)
 ev("state.settings.settingsMode56='overview';go('settings')")
 wait(300)
 print('index',ev("isIndex63()"))
 for k in ['iconsA4','pickerA5','contextA4','capsuleDetailA4','scrolltopA6','rowlayoutA3','rowbarA3','capsulesA3','logoA3']:
  r=ev("""id=>{let g=groups55.find(x=>x.id===id);openSettings55(g.sec,id);return [isIndex63(),groups55.filter(x=>x.nodes.length).length,app.querySelectorAll('[data-icon-a4]').length]}""",k)
  print(k,r,flush=True)
  wait(220)
  p.wait_for_function("id=>{let f=groups55.find(x=>x.id===id).p.querySelector('.a6-preview-body');return !f||!!f.children.length}",arg=k,timeout=2500)
  results[k]=ev("""id=>{let g=groups55.find(x=>x.id===id);return [g.nodes.length,[...g.p.querySelectorAll('input,select,button')].map(n=>[n.type,n.dataset.setting||n.dataset.iconA4||n.dataset.pref54||n.dataset.resetCard47||'']),!!g.p.querySelector('.a6-preview'),!!g.p.querySelector('.a6-tabs')]}""",k)
  assert r[0] and r[1]<=len(results)+1 and r[2]==18
 ev("hydrateSettings63();true");wait(220)
 for k,expected in results.items():
  ev("id=>openSettings55(groups55.find(x=>x.id===id).sec,id)",k);wait(240)
  p.wait_for_function("id=>{let f=groups55.find(x=>x.id===id).p.querySelector('.a6-preview-body');return !f||!!f.children.length}",arg=k,timeout=2500)
  got=ev("""id=>{let g=groups55.find(x=>x.id===id);return [g.nodes.length,[...g.p.querySelectorAll('input,select,button')].map(n=>[n.type,n.dataset.setting||n.dataset.iconA4||n.dataset.pref54||n.dataset.resetCard47||'']),!!g.p.querySelector('.a6-preview'),!!g.p.querySelector('.a6-tabs')]}""",k)
  print(k,'node counts',expected[0],got[0],'widgets',len(expected[1]),len(got[1]),'previews',expected[2:],got[2:])
  if expected!=got:
   import difflib
   print(list(x for x in difflib.ndiff(list(map(str,expected[1])),list(map(str,got[1]))) if x[0]!=' ')[:8])
  assert expected==got,k
 assert not errors,errors
 b.close()
