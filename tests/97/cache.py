"""V96/V97 repeated group and calendar rebuild comparison, mock storage, desktop Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,json,sys
root=Path(__file__).resolve().parents[2]
base=Path(os.environ.get('MJ96_BASE','/tmp/mj96/MomentJournal_V95'))
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for path,label in [(base,'V96'),(root,'V97')]:
  if os.getenv('MJ97_ONLY') and label=='V96':continue
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(path/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(path/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
  cdp=p.context.new_cdp_session(p);cdp.send('Performance.enable')
  def metrics():return {x['name']:x['value'] for x in cdp.send('Performance.getMetrics')['metrics']}
  def time(js):
   m=metrics();r=ev('code=>new Promise(resolve=>{const t=performance.now();(new Function(code))();const sync=performance.now()-t;requestAnimationFrame(()=>{const first=performance.now()-t;requestAnimationFrame(()=>resolve({sync,first,second:performance.now()-t,marked:recordList95().querySelectorAll("[data-t7-block]").length,cache:recordList95().classList.contains("t7-flat-cache")}))})})',js);end=metrics();r.update({k:round((end[k]-m[k])*1000,2) for k in ['LayoutDuration','RecalcStyleDuration','TaskDuration']});return r
  for n in map(int,os.getenv('MJ97_COUNTS','30,300,560').split(',')):
   ev('''n=>{exitRecordSelection57();const s=state.entries[0];state.entries=Array.from({length:n},(_,i)=>({...s,id:'test'+i,title:'Synthetic '+i+' varied title '.repeat(i%5),body:'Synthetic text '.repeat(1+i%12),tags:Array.from({length:i%3},(_,j)=>'tag'+j),date:day(),group:i<2?'Small':'Other',pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true});save();applyTheme();go('home');window.scrollTo(0,0)}''',n);wait(1000)
   assert ev('recordList95().querySelectorAll("[data-t7-block]").length')==n
   pre=ev('recordList95().getBoundingClientRect().height');samples=[]
   if label=='V97': print('cache before switch',n,ev('[listSizes97.size,listBytes97,!!listWitness97]'),flush=True)
   for j in range(3):
    time("groupFilter='g:Small';renderHome()");wait(280);assert ev('recordList95().querySelectorAll(".entry").length')==2
    r=time("groupFilter='all';renderHome()");wait(850);assert ev('recordList95().querySelectorAll(".entry").length')==n
    after=ev('recordList95().getBoundingClientRect().height');assert abs(pre-after)<3,(pre,after,n,label)
    samples.append(r)
   cold=time("go('calendar')");wait(850)
   ev('selectedDate=day();renderCalendar()');wait(850);ev('selectedDate=null;renderCalendar()');wait(850)
   cal=time("selectedDate=day();renderCalendar()");wait(500)
   measured=ev('recordList95().getBoundingClientRect().height');live=ev('clearFlatT7(recordList95());recordList95().getBoundingClientRect().height');assert abs(measured-live)<3,(label,n,measured,live)
   row={'version':label,'n':n,'groupReturn':samples,'calendarCold':cold,'calendarRebuild':cal,'height':pre,'calendarHeightDelta':measured-live};results.append(row);print(json.dumps(row),flush=True);Path(sys.argv[1]).write_text(json.dumps(results,indent=2))
  if label=='V97':
   ev("state.entries[0].title+=' different text';save();renderCalendar()");assert ev('listSizes97.size===0');wait(950);assert ev('listSizes97.size>0');ev("window.dispatchEvent(new Event('resize'))");assert ev('listSizes97.size===0');ev('lockStartup39()');assert ev('listSizes97.size===0&&!listWitness97');print('PASS save resize lock invalidation',flush=True)
  assert not errors,errors;p.close()
 b.close()
