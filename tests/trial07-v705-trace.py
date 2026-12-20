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
import gzip,math
from trace_metrics70 import count_long_tasks
kind=sys.argv[2]
base=Path(sys.argv[3])
def test(p,b,cycle,case):
 n=500 if kind=='archive' else 55
 lines=int(case) if kind=='editor' else 120
 glass='false' if case=='off' else 'true'
 card='grid' if case=='grid' else 'normal'
 fix=fixture.replace('length:55','length:'+str(n)).replace('120:10',str(lines)+':10')
 fix=fix.replace("cardView:'normal'","cardView:'"+card+"'").replace("glass41:true,glassRenderB9:'performance'","glass41:"+glass+",glassRenderB9:'prism',glassOpacity41:56,glassBlur41:15,glassHighlight54:20,glassShadow54:12,motion62:true,theme:'light'")
 ev=p.evaluate
 ev(fix);p.wait_for_timeout(550)
 assert ev("state.entries.length")==n
 c=p.context.new_cdp_session(p)
 trace=[];complete=[]
 c.on('Tracing.dataCollected',lambda x:trace.extend(x['value']))
 c.on('Tracing.tracingComplete',lambda x:complete.append(True))
 c.send("Tracing.start",{"categories":"devtools.timeline,blink.user_timing,toplevel,cc,viz,gpu,disabled-by-default-devtools.timeline.frame","transferMode":"ReportEvents"})
 if kind=='settings':
  ev("go('settings')");p.wait_for_timeout(210);ev("openSettings55('appearance','iconsA4')");p.wait_for_timeout(300)
  assert ev("app.querySelectorAll('[data-icon-a4]').length")==18
 if kind=='editor':
  ev("openEntry('r0',app.querySelector('[data-open=r0]'))");p.wait_for_timeout(350)
  assert ev("app.querySelectorAll('.line-editor>.journal-line').length")==lines
 ev("""async()=>{for(let i=0;i<40;i++){await new Promise(requestAnimationFrame);scrollTo(0,Math.min(i,40-i)*78)}}""")
 if kind=='editor':
  ev("updateField('title','Synthetic edit');returnFromCardB10()")
  assert ev("!writePending58&&JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.find(r=>r.id==='r0').title==='Synthetic edit'")
 elif kind=='archive':
  ev("toggleRecord57('r0',{swipe:true});toggleRecord57('r15');exitRecordSelection57();paintRecordSelection57();go('settings')")
  p.wait_for_timeout(280);ev("go('home')")
 p.wait_for_timeout(350)
 mem=c.send('Runtime.getHeapUsage')['usedSize']
 c.send("Tracing.end")
 for i in range(100):
  if complete:break
  p.wait_for_timeout(60)
 assert complete and trace
 c.detach()
 file=kind+'-'+case+'-'+variant+'-'+str(cycle)+'.json.gz'
 with gzip.open(out/file,'wt',encoding='utf8',compresslevel=3) as f:json.dump({'traceEvents':trace},f,separators=(',',':'))
 # DrawFrame intervals from a single compositor thread. Not presentation times.
 threads={}
 for t in trace:
  if t['name']=='DrawFrame':threads.setdefault((t['pid'],t['tid']),[]).append(t['ts'])
 stamps=sorted(max(threads.values(),key=len,default=[]))
 dt=sorted((b-a)/1000 for a,b in zip(stamps,stamps[1:]) if b>a)
 def quant(q):return round(dt[math.ceil(len(dt)*q)-1],2) if dt else None
 totals={k:round(sum(t.get('dur',0) for t in trace if t['name']==k)/1000,2) for k in ('Layout','UpdateLayoutTree','Paint','RasterTask','FunctionCall')}
 row=dict(file=file,records=n,lines=lines,glass=glass,card=card,engine=b.version,intervals=len(dt),p50=quant(.5),p95=quant(.95),p99=quant(.99),over=[sum(d>x for d in dt) for x in [16.7,33,50]],longTasks=count_long_tasks(trace),heapBytes=mem,sumMs=totals)
 print(file,len(dt),row['p50'],row['p95'],row['p99'],flush=True)
 return row
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM_PATH'])
 rows=[]
 cases={'glass':['on'],'archive':['grid','normal'],'editor':['300','80'],'settings':['icons']}[kind]
 for cycle in range(int(os.environ.get('MJ_CYCLES',3))):
  for case in cases:
   for variant in ['base','new'][::1 if cycle%2==0 else -1]:
    p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN')
    p.on('pageerror',lambda e:errors.append(str(e)))
    src=base if variant=='base' else Path('www')
    pagehtml=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(src/'index.html').read_text(),flags=re.I)
    pagehtml=re.sub(r'<script src="js/[^"]+"></script>','',pagehtml)
    p.set_content(pagehtml);p.add_script_tag(content=mock);p.add_script_tag(content=(src/'js/app-alpha1.js').read_text())
    p.wait_for_timeout(180)
    row=test(p,b,cycle,case)
    row.update(variant=variant,cycle=cycle,case=case)
    rows.append(row);p.close()
    assert not errors,errors
    (out/(kind+'.json')).write_text(json.dumps(rows,indent=2),encoding='utf8')
 b.close()
