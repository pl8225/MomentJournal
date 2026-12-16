from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os
root=Path.cwd()
out=Path(sys.argv[1])
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace("animations:true,", "animations:true,nav32:'d',menuStyle54:'sheet',glassOpacity41:56,glassBlur41:15,glassHighlight54:20,glassShadow54:12,").replace("'performance'","'prism'")
errors=[]
import json
def measure(b,path,glass,zoom):
 p=b.new_page(viewport={'width':390,'height':810},is_mobile=True,has_touch=True,locale='zh-CN')
 p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(path/'index.html').read_text(),flags=re.I)
 p.set_content(re.sub(r'<script src="js/[^\"]+"></script>','',html))
 p.add_script_tag(content=mock)
 p.add_script_tag(content=(path/'js/app-alpha1.js').read_text())
 ev=p.evaluate
 wait=p.wait_for_timeout
 wait(160)
 ev(fixture.replace("120:10","300:10").replace('glass41:true','glass41:'+glass).replace('uiZoom:100','uiZoom:'+str(zoom)))
 wait(400)
 ev("openEntry('r0',app.querySelector('[data-open=r0]'))")
 wait(550)
 def sample():
  return ev("""()=>{let rows=[...app.querySelectorAll('.line-editor>.journal-line')];const rect=n=>{let r=n.getBoundingClientRect();return [r.y,r.x,r.width,r.height].map(Math.round)};
  return [scrollY,document.documentElement.scrollHeight,rows.length,rect(app.querySelector('.editbar')),rect(app.querySelector('.dock46')),rect(rows[0]),rect(rows[135]),rect(rows.at(-1)),!!app.querySelector('.body-shield-b7:not([hidden])')]}""")
 result=[sample()]
 ev("window.scrollTo({top:5300,behavior:'instant'})")
 wait(300)
 result.append(sample())
 p.close()
 return result
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM_PATH'])
 for glass,zoom in [('true',100),('false',115)]:
  a,c=[measure(b,Path(x),glass,zoom) for x in sys.argv[2:4]]
  print('glass',glass,'zoom',zoom,'V62',json.dumps(a),'V63',json.dumps(c))
  assert a==c and a[0][2]==300 and a[1][0]>0
 assert not errors,errors
 print('PASS exact rounded geometry in sampled rows and toolbar. Synthetic Chromium.')
 b.close()
