"""B7 rail geometry equivalence and settings cold-build checks. Synthetic browser only."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,sys,os,statistics
root=Path(__file__).resolve().parents[1];www=Path(sys.argv[1]);out=Path(sys.argv[2]);mode=sys.argv[3] if len(sys.argv)>3 else 'checks'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace("animations:true,", "animations:true,nav32:'d',")
r={'mode':mode,'cases':[],'perf':[],'errors':[]}
def put():out.write_text(json.dumps(r,ensure_ascii=False,indent=2))
def ck(name,ok,detail=None):
 r['cases'].append(dict(name=name,ok=bool(ok),detail=detail));put();print(name,ok,detail,flush=True);assert ok,(name,detail)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN',device_scale_factor=3.5);p.on('pageerror',lambda e:r['errors'].append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(150);p.evaluate(fixture);p.wait_for_timeout(350)
 # Count actual live rail rect reads, not app-wide rect reads.
 p.evaluate('''()=>{window.railReads=0;const old=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){if(this.closest?.('#app>.nav'))railReads++;return old.call(this)};window.railGeometryCheck=()=>{let n=app.querySelector(':scope>.nav'),a=n?.querySelector('button.active'),l=n?.querySelector('.nav-slide43');if(!a||!l)return null;let x=a.getBoundingClientRect(),y=l.getBoundingClientRect();return {active:a.dataset.act,error:Math.max(...['left','top','width','height'].map(k=>Math.abs(x[k]-y[k]))),n:app.querySelectorAll(':scope>.nav').length}}}''')
 if mode=='checks':
  p.evaluate("go('calendar')");p.wait_for_timeout(480);p.evaluate("go('settings')");p.wait_for_timeout(480);p.evaluate("go('home')");p.wait_for_timeout(480)
  q=p.evaluate('''()=>({size:railGeometryT7B7.size,key:!!railKeyT7B7(app.querySelector(':scope>.nav')),geometry:railGeometryCheck()})''');ck('steady geometry cache populated',q['size']>=2 and q['key'] and q['geometry']['error']<=1,q)
  q=p.evaluate('''()=>{railReads=0;go('calendar');return {reads:railReads,cache:railGeometryT7B7.size}}''');p.wait_for_timeout(480);q['geometry']=p.evaluate('railGeometryCheck()');ck('warm switch pill equals active button',q['geometry']['error']<=1 and q['geometry']['n']==1,q)
  p.evaluate("go('home');go('calendar');go('settings');go('home')");p.wait_for_timeout(550);q=p.evaluate('railGeometryCheck()');ck('rapid switches land exactly on final selected pill',q['active']=='home' and q['error']<=1,q)
  for opt,expr in [('zoom','state.settings.uiZoom=120'),('full','state.settings.uiZoom=100;state.settings.bottomShell44.style="full"'),('none','state.settings.bottomShell44.style="none"'),('language','state.settings.language="en"'),('motion off','state.settings.animations=false')]:
   p.evaluate(expr+';applyTheme();go("calendar");go("home")');p.wait_for_timeout(550);q=p.evaluate('railGeometryCheck()');ck(opt+' preserves pill geometry',q['error']<=1,q)
  p.set_viewport_size({'width':393,'height':800});p.wait_for_timeout(350);p.evaluate("go('calendar');go('home')");p.wait_for_timeout(500);q=p.evaluate('railGeometryCheck()');ck('resize invalidates geometry',q['error']<=1,q)
  p.evaluate("state.settings.nav32='a';applyTheme();go('calendar');go('home')");p.wait_for_timeout(350);ck('non-sliding style preserves original behavior',p.evaluate("!app.querySelector(':scope>.nav .nav-slide43')"))
  p.evaluate(fixture);p.wait_for_timeout(300)
  p.evaluate("go('settings')");p.wait_for_timeout(300)
  q=p.evaluate('''()=>({root:sh55.classList.contains('root56'),categories:overviewBox56.querySelectorAll('.overview-categories56 button').length,groups:groups55.length,controlCount:sh55.querySelectorAll('input,select').length,nav:app.querySelectorAll(':scope>.nav').length})''');ck('cold overview contains full registry and nine categories',q['root'] and q['categories']==9 and q['groups']>30 and q['controlCount']>100 and q['nav']==1,q)
  p.evaluate("openSettings55('appearance','theme')");p.wait_for_timeout(200);ck('theme detail opens from overview',p.evaluate("detail55==='theme'&&!sh55.classList.contains('root56')"))
  p.evaluate("openSettings55('data','backup')");p.wait_for_timeout(250);ck('backup detail retains controls',p.evaluate("detail55==='backup'&&!!sh55.querySelector('.backup-overview-b12')"))
  p.evaluate("rootSettings56();field55.value='自动明文保留数量';search55()");ck('settings search still returns backup matches',p.locator('.settings-hit38').count()>0)
  p.evaluate("field55.value='';search55();go('home');openEntry('r0',app.querySelector('[data-open=r0]'));returnFromCardB10()");p.wait_for_timeout(550);q=p.evaluate('railGeometryCheck()');ck('record return maintains pill',q['active']=='home' and q['error']<=1,q)
  p.evaluate("security21.appLock39=true;security21.verifier='synthetic-lock-test';lockStartup39()");ck('lock clears cached rail geometry and content',p.evaluate('railGeometryT7B7.size===0&&app.childElementCount===0&&startupLocked39'))
 else:
  # First build repeated in fresh fixture with explicitly cleared settings cache.
  for label,setup,act in [('calendar-home',"go('calendar')","go('home')"),('settings-home',"go('settings')","go('home')"),('record-back',"go('home');openEntry('r0',app.querySelector('[data-open=r0]'))","returnFromCardB10()"),('cold-settings',"go('home');settingsCacheA5=null;overviewRoot56=true;detail55='';settingsQuery38='';position42={root:true,detail:'',section:'appearance',y:0}","go('settings')")]:
   samples=[]
   for i in range(7):
    p.evaluate(setup);p.wait_for_timeout(350)
    q=p.evaluate('''async action=>{railReads=0;let t=performance.now();(0,eval)(action);let sync=performance.now()-t,reads=railReads;await new Promise(requestAnimationFrame);return {sync,first:performance.now()-t,reads}}''',act);samples.append(q)
   v={'path':label,'samples':samples,'syncMedian':statistics.median(x['sync'] for x in samples),'firstMedian':statistics.median(x['first'] for x in samples),'rectReadsMedian':statistics.median(x['reads'] for x in samples)};r['perf'].append(v);put();print(label,v['syncMedian'],v['firstMedian'],v['rectReadsMedian'],flush=True)
 ck('no page errors',not r['errors'],r['errors']);b.close()
