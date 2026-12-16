"""Compare synthetic desktop timings; not Android or FPS measurements."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,statistics,os,json
root=Path.cwd();mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 result={}
 for path in sys.argv[1:]:
  www=Path(path);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
  p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(200);p.evaluate(fixture);p.wait_for_timeout(200)
  p.evaluate("state.entries.find(e=>e.id==='r0').body=Array.from({length:180},(_,i)=>'Row '+i+' **test**').join('\\n')")
  rows={}
  for name,setup,act in [('open_180',"go('home')","openEntry('r0',app.querySelector('[data-open=r0]'))"),('return_180',"go('home');openEntry('r0',app.querySelector('[data-open=r0]'))","returnFromCardB10()"),('settings',"go('home')","go('settings')"),('reader_180',"go('home');openEntry('r0',app.querySelector('[data-open=r0]'))","read75()")]:
   samples=[]
   for i in range(5):
    p.evaluate('closeModal();'+setup);p.wait_for_timeout(350)
    samples.append(p.evaluate("""async a=>{const t=performance.now();(0,eval)(a);const sync=performance.now()-t;await new Promise(requestAnimationFrame);return {sync,raf:performance.now()-t}}""",act))
   rows[name]={k:round(statistics.median(x[k] for x in samples),1) for k in ['sync','raf']}
  assert not errors,errors
  result[str(path)]=rows;p.close()
 print(json.dumps(result,indent=2));b.close()
