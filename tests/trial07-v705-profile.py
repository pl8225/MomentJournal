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
 from collections import Counter
 fix=fixture.replace('length:55','length:500').replace('120:10','300:10').replace("cardView:'normal'","cardView:'grid'").replace("glassRenderB9:'performance'","glassRenderB9:'prism',motion62:true")
 ev(fix);wait(620)
 print(ev("""()=>[state.settings.gridHeightTrial01,getComputedStyle(document.body).backgroundImage,getComputedStyle(document.body).backgroundAttachment,document.querySelector('.grid-section-trial01')?.dataset.heightTrial01]"""))
 c=p.context.new_cdp_session(p)
 c.send("Profiler.enable");c.send("Profiler.setSamplingInterval",{"interval":250})
 ev("""()=>{window.writes={};for(let [C,m] of [[CSSStyleDeclaration,'setProperty'],[Element,'setAttribute'],[Element,'getBoundingClientRect'],[Element,'querySelectorAll']]){let fn=C.prototype[m];C.prototype[m]=function(...a){let k=m+' '+(m==='getBoundingClientRect'?this.className:a[0]);writes[k]=(writes[k]||0)+1;return fn.apply(this,a)}}}""")
 for name,seq in [('scroll',['scroll']),('select',["toggleRecord57('r0',{swipe:true});toggleRecord57('r15');exitRecordSelection57();paintRecordSelection57()"]),('settings',["go('settings')","openSettings55('appearance','iconsA4')","go('home')"]),('editor',["openEntry('r0',app.querySelector('[data-open=r0]'))","scroll","updateField('title','Synthetic edit');returnFromCardB10()"])]:
  ev("window.writes={};true");c.send("Profiler.start")
  for op in seq:
   if op=='scroll':ev("""async()=>{for(let i=0;i<30;i++){await new Promise(requestAnimationFrame);scrollTo(0,Math.min(i,30-i)*78)}}""")
   else:ev(op);wait(380)
  nodes=c.send('Profiler.stop')['profile']['nodes'];counts=Counter()
  for n in nodes:counts[n['callFrame']['functionName']]+=n['hitCount']
  print(name,counts.most_common(12),Counter(ev('writes')).most_common(7),flush=True)
 assert not errors,errors
 b.close()
