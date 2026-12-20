"""V95 desktop Chromium, mocked native storage; timings are not Android screen FPS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,os,sys
root=Path(__file__).resolve().parents[2]
base=Path(os.environ.get('MJ94_BASE','/tmp/mj94/MomentJournal_V93'))
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\n','\n')
counts=[int(x) for x in os.getenv('MJ95_COUNTS','2,10,30,60,100,300,500,1000').split(',')]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);errors=[];results=[]
 def boot(path):
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
  html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(path/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(path/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);p.wait_for_timeout(300);return p
 for path in ([root] if os.getenv('MJ95_ONLY') else [base,root]):
  p=boot(path);ev=p.evaluate;wait=p.wait_for_timeout;cdp=p.context.new_cdp_session(p);cdp.send('Performance.enable')
  def metrics():return {x['name']:x['value'] for x in cdp.send('Performance.getMetrics')['metrics']}
  def diff(m):
   end=metrics();return {k:round((end[k]-m[k])*1000,2) for k in ['LayoutDuration','RecalcStyleDuration','TaskDuration','ScriptDuration']}
  def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
  def list_sel(route):return '#entries' if route=='home' else '.calendar-records32>.list'
  def snapshot(route):return ev('''sel=>{const l=app.querySelector(sel),c=l?.querySelector(':scope>.entry');return {cards:l?.querySelectorAll('.entry').length,marked:l?.querySelectorAll('[data-t7-block]').length,skipped:l?.querySelectorAll('[data-skipped95]').length,cv:c?getComputedStyle(c).contentVisibility:null,height:l?.getBoundingClientRect().height,scroll:scrollY}}''',list_sel(route))
  def swipes(route,n):
   sel=list_sel(route)+' > .entry';loc=p.locator(sel).first;loc.wait_for(state='visible');ev('sel=>window.scrollBy(0,app.querySelector(sel).getBoundingClientRect().top-150)',sel);wait(750)
   pre=snapshot(route);assert pre['cards']==n,(route,n,pre)
   if path==root and (30<=n<=1000):assert pre['marked']==n,(route,n,pre)
   m=metrics();heights=[]
   for i in range(int(os.getenv('MJ95_SWIPES','2'))):
    box=loc.bounding_box();x=box['x']+65;y=box['y']+box['height']*.5
    assert ev('([x,y])=>!!document.elementFromPoint(x,y)?.closest(".entry[data-open]")',[x,y]),(n,x,y)
    touch('touchStart',x,y)
    for j in range(1,6):touch('touchMove',x+110*j/5,y);wait(15)
    touch('touchEnd');wait(500);assert ev('multi32')==(i%2==0),(path,route,n,i)
    q=snapshot(route);heights.append(round(q['height']-pre['height'],2));assert abs(q['height']-pre['height'])<3,(path,route,n,pre,q)
    assert ev('''()=>{const l=app.querySelector(view==='home'?'#entries':'.calendar-records32>.list');return [...l.querySelectorAll(':scope>.entry')].every(c=>{const check=c.querySelector('.multi-check32');return check.hidden===!multi32&&check.checked===(multi32&&chosen32.has(c.dataset.open))&&(c.hasAttribute('aria-pressed')===multi32)&&(!multi32||c.getAttribute('aria-pressed')===String(chosen32.has(c.dataset.open)))})}'''),(route,n,i)
   return {'pre':pre,'heights':heights,'swipe':diff(m)}
  navjs="""()=>new Promise(resolve=>{const t=performance.now();go('calendar');const sync=performance.now()-t;requestAnimationFrame(()=>{const first=performance.now()-t;requestAnimationFrame(()=>resolve({sync,first,second:performance.now()-t}))})})"""
  for n in counts:
   ev('''n=>{exitRecordSelection57();const sample=state.entries[0];state.entries=Array.from({length:n},(_,i)=>({...sample,id:'z'+i,title:'Synthetic '+i,body:'Synthetic line '+i,date:day(),pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));filter='all';groupFilter='all';groupMode=false;query='';recent35=[];month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true});save();applyTheme();go('home');window.scrollTo(0,0)}''',n);wait(1000)
   home=swipes('home',n);ev('window.scrollTo(0,0)');wait(100)
   m=metrics();nav=ev(navjs);cold=diff(m);wait(1100);primed=snapshot('calendar');cal=swipes('calendar',n);ev('window.scrollTo(0,0)');wait(250)
   ev("go('home')");wait(650);m=metrics();warm=ev(navjs);warm_metrics=diff(m);wait(800);post=snapshot('calendar');assert post['cards']==n
   ev('selectedDate=day();renderCalendar()');date=snapshot('calendar');assert date['cards']==n
   if path==root and n>=30:assert date['marked']==n,(n,date)
   if path==root and n>=30:
    ev('window.scrollTo(0,document.documentElement.scrollHeight)');wait(250);last=p.locator('.calendar-records32>.list>.entry').last;last.scroll_into_view_if_needed();assert last.bounding_box()['height']>20
    ev('window.scrollTo(0,0)');wait(120)
   row={'version':'V95' if path==root else 'V94','n':n,'home':home,'calendar':cal,'coldNav':nav,'coldMetrics':cold,'warmNav':warm,'warmMetrics':warm_metrics,'primed':primed,'afterWarm':post,'date':date};results.append(row);Path(sys.argv[1]).write_text(json.dumps(results,indent=2));print(json.dumps(row),flush=True)
  if path==root:
   ev("window.dispatchEvent(new Event('resize'))");assert ev("!recordList95().classList.contains('t7-flat-cache')&&calendarSizes95.size===0")
   ev("go('settings')");assert ev('archiveObserver94===null&&archiveList94===null&&archiveIdle94===0')
   ev("go('calendar');state.settings.cardView='grid';applyTheme();renderCalendar()");wait(850);assert ev("!recordList95().hasAttribute('data-isolation94')")
   ev('lockStartup39()');assert ev('archiveObserver94===null&&calendarSizes95.size===0')
   print('PASS resize/grid/route/lock lifecycle',flush=True)
  p.close()
 assert not errors,errors;b.close()
 print('PASS all requested comparison cases',flush=True)
