"""Trial06 independent WebView-style regression on Chromium, mocked native bridge.
Run: python tests/trial06-browser.py [www path] [--strict]
Uses CDP browser touch events (not synthetic dispatchEvent) for selection.
"""
import sys, os, re, json, statistics, time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
WWW=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/'www'
STRICT='--strict' in sys.argv
mock=(ROOT/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(WWW/'index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
results={'touch':[],'selection':[],'returns':[],'guards':[],'errors':[]}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':411,'height':868},is_mobile=True,has_touch=True,device_scale_factor=2.625,locale='zh-CN');page.set_default_timeout(8000)
 page.on('pageerror',lambda e:results['errors'].append(str(e)))
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(WWW/'js/app-alpha1.js').read_text());page.wait_for_timeout(250)
 cdp=page.context.new_cdp_session(page)
 def fixture(n,mode='normal',grid='waterfall',sort='date',animations=True):
  page.evaluate('''x=>{closeModal();exitRecordSelection57();if(view==='editor')go('home');query='';filter='all';groupFilter='all';groupMode=false;scope44=null;for(const k in adv32)adv32[k]='';const d=day(),t=Date.now();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:x.animations,animationSpeed:300,dragAnim32:true,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:28,cardView:x.mode,gridHeightTrial01:x.grid,sort:x.sort,homeHeader56:'compact',homeRecent56:'compact',recentEnabled37:false,homeCollapsed56:false,pinnedCollapsedTrial02:false,homeMultiBar57:'replace',restorePos32:false,defaultEditorMode:'markdown'},entries:Array.from({length:x.n},(_,i)=>({id:'t6-'+i,title:'合成记录 '+i,date:d,updated:t-i*1000,created:t-i*1000,body:'第一行 **合成正文**\\n第二行测试\\n第三行文字',tags:[],group:i%2?'甲':'乙',pinned32:false}))});selectedDate=d;month=new Date();applyTheme();go('home');renderHome();scrollTo(0,0)}''',dict(n=n,mode=mode,grid=grid,sort=sort,animations=animations));page.wait_for_timeout(400)
 def touch(kind,x=None,y=None):
  pts=[] if kind in ('touchEnd','touchCancel') else [{'x':x,'y':y,'id':1,'radiusX':2,'radiusY':2,'force':1}]
  cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':pts})
 def swipe(x,y,dx=-88):
  touch('touchStart',x,y)
  for i in range(1,5):touch('touchMove',x+dx*i/4,y)
  touch('touchEnd')
 def tap(x,y):touch('touchStart',x,y);touch('touchEnd')
 def point(sel):
  return page.locator(sel).first.evaluate('el=>{let r=el.getBoundingClientRect();return [r.left+r.width*.62,r.top+Math.min(27,r.height*.45)]}')
 def rowpoint(i):
  return page.locator(f'.journal-line[data-line="{i}"] .line-main').first.evaluate('el=>{let r=el.getBoundingClientRect();return [r.left+r.width*.65,r.top+Math.min(15,r.height*.5)]}')
 def selected():return page.evaluate('[...chosen32].sort()')
 for route,mode,animations in [('home','normal',True),('home','grid',True),('calendar','normal',True),('home','normal',False)]:
  fixture(12,mode=mode,animations=animations)
  if route=='calendar':page.evaluate("go('calendar');selectedDate=day();renderCalendar();scrollTo(0,document.querySelector('.calendar-record-heading').offsetTop-130)");page.wait_for_timeout(350)
  a='.entry[data-open="t6-0"]';d='.entry[data-open="t6-1"]'
  # choose real screen coordinates; selection and tap use CDP and browser hit-testing
  ax,ay=point(a);dx,dy=point(d)
  page.evaluate('''()=>{window.events6=[];if(window.events6wired)return;window.events6wired=true;for(const t of ['pointerdown','pointerup','click','pointercancel'])document.addEventListener(t,e=>{if(window.events6.length<40)window.events6.push([t,e.target.closest('.entry,.journal-line')?.dataset.open||e.target.closest('.journal-line')?.dataset.line||e.target.tagName,e.isTrusted])},true)}''')
  swipe(ax,ay); after=selected(); tap(*point(d)); both=selected();tap(*point(a)); reverse=selected()
  results['touch'].append({'route':route,'mode':mode,'animations':animations,'after':after,'both':both,'reverse':reverse,'pass':after==['t6-0'] and both==['t6-0','t6-1'] and reverse==['t6-1'],'events':page.evaluate('events6')})
 # Record rows: use the body visible region and real touch sequences.
 fixture(4);page.evaluate("openEntry('t6-0');preview=false;editor();scrollTo(0,Math.max(0,document.querySelector('.line-editor').offsetTop-180))");page.wait_for_timeout(400)
 swipe(*rowpoint(0),dx=-75);r1=page.evaluate('[...rowSelected34].sort()');tap(*rowpoint(1));r2=page.evaluate('[...rowSelected34].sort()');tap(*rowpoint(0));r3=page.evaluate('[...rowSelected34].sort()')
 results['touch'].append({'route':'editor','mode':'markdown','after':r1,'both':r2,'reverse':r3,'pass':r1==[0] and r2==[0,1] and r3==[1]})
 if STRICT:
  # Fresh gesture guard: scroll/cancel never select, checkbox tap toggles exactly once.
  fixture(20,animations=True);swipe(*point('.entry[data-open="t6-0"]'))
  initial=selected();x,y=point('.entry[data-open="t6-1"]');touch('touchStart',x,y)
  for j in range(1,5):touch('touchMove',x,y-j*22)
  touch('touchEnd');page.wait_for_timeout(100);after_scroll=selected()
  x,y=point('.entry[data-open="t6-1"]');touch('touchStart',x,y);touch('touchCancel');after_cancel=selected()
  page.evaluate('scrollTo(0,0)');page.wait_for_timeout(180)
  def check_tap(id):
   loc=page.locator('.entry[data-open="'+id+'"] .multi-check32').first
   r=loc.bounding_box();tap(r['x']+r['width']/2,r['y']+r['height']/2)
  check_tap('t6-1');page.wait_for_timeout(100);checked=selected()
  check_tap('t6-0');page.wait_for_timeout(100);reversed_check=selected()
  check_tap('t6-1');page.wait_for_timeout(500);done=page.evaluate('({view,multi:multi32,chosen:[...chosen32]})')
  results['guards'].append(dict(initial=initial,after_scroll=after_scroll,after_cancel=after_cancel,checked=checked,reversed_check=reversed_check,done=done,pass_=initial==after_scroll==after_cancel==['t6-0'] and checked==['t6-0','t6-1'] and reversed_check==['t6-1'] and done==dict(view='home',multi=False,chosen=[])))
 # Count actual selected-card mutations and grid relayouts after the first mode transition.
 for mode,grid in [('normal','equal'),('grid','fixed'),('grid','waterfall')]:
  fixture(500,mode,grid)
  page.evaluate("toggleRecord57('t6-0')");page.wait_for_timeout(400)
  page.evaluate('''()=>{window.mj6measure={gridCalls:0,cardWrites:0};const old=layoutGridTrial01;layoutGridTrial01=function(){mj6measure.gridCalls++;return old()};const mo=new MutationObserver(rs=>{for(const r of rs)if(r.target.matches?.('.entry[data-open]')&&r.attributeName==='aria-pressed')mj6measure.cardWrites++});mo.observe(app,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});window.stop6=()=>{mo.disconnect();layoutGridTrial01=old}}''')
  samples=[]
  for i in range(1,7):
   samples.append(page.evaluate("i=>{let t=performance.now();toggleRecord57('t6-'+i);return performance.now()-t}",i));page.wait_for_timeout(70)
  row=page.evaluate('({...mj6measure,chosen:chosen32.size,checked:[...app.querySelectorAll(".multi-check32:checked")].length})');page.evaluate('stop6()');row.update(mode=mode,grid=grid,samples_ms=samples,median_ms=statistics.median(samples));results['selection'].append(row)
 # Route with edited card: preserve correct DOM (other cards can be reused only if order unchanged).
 for mode,sort,i in [('normal','date',12),('large','date',12),('compact','date',12),('grid','date',12),('normal','updated',0),('normal','updated',12)]:
  fixture(100,mode,'equal',sort,False)
  row=page.evaluate('''x=>{const list=app.querySelector('#entries'),other=list.querySelector('[data-open="t6-1"]');const id='t6-'+x.i;openEntry(id);updateField('title','Edited '+id);let t=performance.now();go('home');const elapsed=performance.now()-t;const l=app.querySelector('#entries'),actual=[...l.querySelectorAll('.entry[data-open]')].map(n=>n.dataset.open);const expected=visibleEntries().map(e=>e.id);const title=l.querySelector('[data-open="'+id+'"] h3').textContent;const persisted=JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.find(e=>e.id===id).title;return {reused:l===list,otherReused:other===l.querySelector('[data-open="t6-1"]'),correct:actual.join()===expected.join()&&title.includes('Edited '+id)&&persisted==='Edited '+id,elapsed_ms:elapsed}}''',dict(i=i));row.update(mode=mode,sort=sort,edited=i);results['returns'].append(row);page.wait_for_timeout(60)
 b.close()
print(json.dumps(results,ensure_ascii=False,indent=2))
assert not results['errors'],results['errors']
assert all(x['correct'] for x in results['returns']),results['returns']
if STRICT:
 assert all(x['pass'] for x in results['touch']),results['touch']
 assert all(x['chosen']==7 and x['checked']==7 and x['cardWrites']==6 for x in results['selection']),results['selection']
 assert all(x['gridCalls']==0 for x in results['selection']),results['selection']
 assert all(x['reused'] for x in results['returns'][:-1]) and results['returns'][-1]['reused']==('--b2' in sys.argv),results['returns']

 assert all(x['pass_'] for x in results['guards']),results['guards']
