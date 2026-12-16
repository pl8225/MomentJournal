from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os
root=Path.cwd()
out=Path(sys.argv[1])
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace("animations:true,", "animations:true,nav32:'d',menuStyle54:'sheet',glassOpacity41:56,glassBlur41:15,glassHighlight54:20,glassShadow54:12,").replace("'performance'","'prism'")
errors=[]
import json,statistics,hashlib
runs=[]
artifacts={}
def test(browser,path,count,cycle):
 p=browser.new_page(viewport={'width':390,'height':810},is_mobile=True,has_touch=True,locale='zh-CN')
 p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(path/'index.html').read_text(),flags=re.I)
 html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
 p.set_content(html);p.add_script_tag(content=mock)
 js=(path/'js/app-alpha1.js').read_text(encoding='utf8')
 ver='V63' if 'settingsIndex63' in js else 'V62'
 artifacts[ver]=hashlib.sha256(js.encode()).hexdigest()
 p.add_script_tag(content=js)
 ev=p.evaluate
 p.wait_for_timeout(180)
 ev(fixture.replace('length:55','length:'+str(count)).replace('120:10',('300:10' if count>55 else '120:10')))
 p.wait_for_timeout(380)
 def measure(label,action):
  r=ev("""async action=>{const start=performance.now();(0,eval)(action);const sync=performance.now()-start;await new Promise(requestAnimationFrame);const raf=performance.now()-start;await new Promise(requestAnimationFrame);return {sync,raf,second:performance.now()-start,nodes:app.getElementsByTagName('*').length,scroll:document.documentElement.scrollHeight}}""",action)
  runs.append(dict(version='V63' if 'settingsIndex63' in js else 'V62',records=count,cycle=cycle,task=label,**r))
  p.wait_for_timeout(310)
 measure('settings',"go('settings')")
 measure('glass',"openSettings55('appearance','glass')")
 measure('theme',"openSettings55('appearance','theme')")
 measure('backup',"openSettings55('data','backup')")
 measure('legacy-security',"openSettings55('security','security')")
 measure('home',"go('home')")
 measure('editor',"openEntry('r0',app.querySelector('[data-open=r0]'))")
 assert ev("app.querySelectorAll('.line-editor>.journal-line').length")== (300 if count>55 else 120)
 assert ev("state.entries.length")==count
 measure('return',"returnFromCardB10()")
 p.close()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM_PATH'])
 paths=[Path(sys.argv[2]),Path(sys.argv[3])]
 for i,count in enumerate([55]*6+[360]*4):
  for path in (paths if i%2==0 else paths[::-1]):
   test(b,path,count,i)
   out.write_text(json.dumps(dict(userAgent=b.version,sha256Text=artifacts,errors=errors,runs=runs),indent=2))
 b.close()
assert not errors,errors

