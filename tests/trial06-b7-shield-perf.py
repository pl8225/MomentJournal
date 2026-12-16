"""Small desktop rAF and clip-update cost proxy; not a phone FPS test."""
import json,sys,statistics,os,re,math
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base,new,out=map(Path,sys.argv[1:4]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial06-b7-shield.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 pages={}
 for label,w in [('phase2',base),('b7',new)]:
  p=browser.new_page(viewport={'width':393,'height':852},device_scale_factor=1,is_mobile=True,has_touch=True,locale='zh-CN');h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(w/'index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(w/'js/app-alpha1.js').read_text());p.wait_for_timeout(100);pages[label]=p
 for rows in [25,300]:
  for repeat in range(3):
   for label in (['phase2','b7'] if repeat%2==0 else ['b7','phase2']):
    p=pages[label];p.bring_to_front();p.evaluate(fixture,dict(glass=False,cap=True,context=True,zoom=100,layout='independent',toolbar='sticky-smart',mode='rich',rows=rows));p.wait_for_timeout(70)
    r=p.evaluate('''async()=>{const old=paintEditorClip,ms=[],frames=[];paintEditorClip=function(){const t=performance.now();try{return old.apply(this,arguments)}finally{ms.push(performance.now()-t)}};await new Promise(resolve=>{let i=0,last=0;function tick(t){if(last)frames.push(t-last);last=t;scrollTo(0,700+(i%12)*90);if(++i<40)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)});paintEditorClip=old;scrollTo(0,0);return {ms,frames}}''');results.append({'version':label,'rows':rows,'repeat':repeat,'clip_median_ms':statistics.median(r['ms']) if r['ms'] else None,'raf_median_ms':statistics.median(r['frames']),'raf_p95_ms':sorted(r['frames'])[math.ceil(.95*len(r['frames']))-1],'raw':r})
 browser.close()
(out/'perf-proxy.json').write_text(json.dumps(results,indent=2));print(json.dumps([{k:v for k,v in r.items() if k!='raw'} for r in results],indent=2))
