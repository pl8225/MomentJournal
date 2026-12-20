from pathlib import Path
import os
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 def record(case,detail=None):
  results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))

 for mode in ['rich','markdown']:
  for n in [10,30,60,100,300,500,1000]:
   r=ev("""async ([mode,n])=>{if(view==='editor')returnFromCardB10();const e=state.entries[0];e.body=Array.from({length:n},(_,i)=>'Synthetic row '+i+' '+('text '.repeat(i%8))).join('\\n');e.vitals=[];e.usages=[];state.settings.defaultEditorMode=mode;const start=performance.now();openEntry(e.id);const sync=performance.now()-start;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {mode,n,syncMs:Math.round(sync*10)/10,twoRafMs:Math.round((performance.now()-start)*10)/10,mounted:app.querySelectorAll('.journal-line').length,modelLines:current().body.split('\\n').length}}""",[mode,n]);assert r['mounted']==n and r['modelLines']==n,r;record('editor baseline '+mode+' '+str(n),r)
 # Preserve all untouched lines when editing one real textarea and returning.
 before=ev('current().body.split("\\n")');p.locator('.line-input[data-index="0"]').fill('Synthetic edit');wait(250);assert ev('current().body.split("\\n")[0]')=='Synthetic edit';assert ev('current().body.split("\\n").slice(1)')==before[1:];ev('returnFromCardB10()');wait(300);assert ev('state.entries[0].body.split("\\n").slice(1)')==before[1:];record('1000-line markdown edit preserves other 999 lines')
 # Scroll diagnostic accounting: synchronous events followed by a frame drain.
 ev('mode885="deep";diagClear57();diagSet57(true)');ev("()=>{for(let i=0;i<20;i++)document.dispatchEvent(new Event('scroll'));}");wait(500);r=ev('diagReport57().lifecycle96.scrollSampling101');assert r['rawEvents']>=20 and r['positionReads']<r['rawEvents'],r;record('synthetic coalesced scroll accounting',r);assert not errors,errors;b.close()
