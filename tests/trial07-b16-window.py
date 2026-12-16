"""Synthetic native bridge tests; no real device, no personal records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,re,sys
root=Path.cwd();out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(150);ev(fixture);wait(220)
 ev("window.reads70=0;MJSecurityNative.safeInsets=async()=>{reads70++;return {top:24,webY:0,decorY:0,barsTop:24,privateField:'ignore'}};diagSet57(true)")
 for i in range(20):
  ev("go('settings')")
  p.wait_for_function('()=>!diagActive57',timeout=3000)
  wait(90)
  ev("go('home')")
  p.wait_for_function('()=>!diagActive57',timeout=3000)
  wait(90)
 samples=ev("diagReport57().operations.filter(r=>r.to==='settings'&&r.window70).map(r=>r.window70)")
 print('settings samples',len(samples),'native mock reads',ev("reads70"))
 print(samples[:1])
 (out/'window.json').write_text(json.dumps(samples,indent=2))
 assert len(samples)>=20 and len({s['paddingCss'] for s in samples})==1 and all(s.get('top')==24 and 'privateField' not in s for s in samples)
 ev('diagSet57(false);window.previous70=reads70;go("calendar")')
 wait(250)
 assert ev('previous70===reads70') and not errors,errors
 print('PASS synthetic static inset, diagnostic off and numeric allowlist')
 b.close()
