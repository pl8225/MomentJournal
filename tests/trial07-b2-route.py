"""Trial07 B2: real generated browser DOM; synthetic data only, no Android device."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,sys,os,statistics
root=Path(__file__).resolve().parents[1];www=Path(sys.argv[1]);out=Path(sys.argv[2]);mode=sys.argv[3] if len(sys.argv)>3 else 'candidate'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
r={'mode':mode,'cases':[],'perf':[],'errors':[]}
def put():out.write_text(json.dumps(r,ensure_ascii=False,indent=2))
def ck(name,ok,detail=None):
 r['cases'].append(dict(name=name,ok=bool(ok),detail=detail));put();print(name,ok,detail,flush=True);assert ok,(name,detail)
fixture='''n=>{let t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:true,glass41:false,cardView:'normal',uiZoom:100,settingsMode56:'overview',rememberSettings42:true,backup32:false,folderAutoA2:false,recentEnabled37:false},entries:Array.from({length:n},(_,i)=>({id:'r'+i,title:'Synthetic '+i,body:('示例正文 '+i+'\\n').repeat(20),date:day(new Date(t-(i%15)*86400000)),created:t-i*1000,updated:t-i*1000,group:'Sample'})),groups:['Sample']});recent35=[];query='';filter='all';groupFilter='all';groupMode=false;scope44=null;calendarInfoB8=null;month=new Date();selectedDate=null;save();applyTheme();go('home')}'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:r['errors'].append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(100)
 p.evaluate(fixture,55);p.wait_for_timeout(300)
 p.evaluate('''()=>{window.count56={mark:0,reset:0};let m=markPrefs49,a=addReset58;markPrefs49=function(...x){count56.mark++;return m(...x)};addReset58=function(...x){count56.reset++;return a(...x)}}''')
 if mode!='baseline':
  q=p.evaluate('''async()=>{let h=app.querySelector('.home56'),l=h.querySelector('#entries');scrollTo(0,1300);await new Promise(requestAnimationFrame);let y=scrollY;app.querySelector('.nav [data-act=calendar]').click();let c=app.querySelector('.calendar-records32');let a1=getComputedStyle(c).opacity;await new Promise(requestAnimationFrame);let a2=getComputedStyle(c).opacity;app.querySelector('.nav [data-act=home]').click();let first=getComputedStyle(app.querySelector('.home56')).opacity;let same=h===app.querySelector('.home56');await new Promise(requestAnimationFrame);let y2=scrollY;app.querySelector('.nav [data-act=calendar]').click();return {same,sameList:l===h.querySelector('#entries'),sameCalendar:c===app.querySelector('.calendar-records32'),first:Number(first),a1:Number(a1),a2:Number(a2),y,y2,oneNav:app.querySelectorAll(':scope>.nav').length,homeDisconnected:!h.isConnected,routeCache:routePagesT7B2.size}}''')
  ck('cached shell identity, scroll and first visible frame',q['same'] and q['sameList'] and q['sameCalendar'] and min(q['first'],q['a1'],q['a2'])>=.91 and abs(q['y']-q['y2'])<=3 and q['oneNav']==1 and q['homeDisconnected'] and q['routeCache']<=2,q)
  p.wait_for_timeout(200)
  q=p.evaluate('''()=>{let c=app.querySelector('.calendar-records32');go('home');let h=app.querySelector('.home56');state.entries[0].title='Changed after cache';save();go('calendar');let calendarFresh=c!==app.querySelector('.calendar-records32');go('home');return {calendarFresh,title:app.querySelector('[data-open=r0] h3').textContent,cache:routePagesT7B2.size}}''');ck('save invalidates detached page and title is fresh',q['calendarFresh'] and q['title']=='Changed after cache',q)
  q=p.evaluate('''()=>{let h=app.querySelector('.home56');go('settings');state.settings.uiZoom=120;applyTheme();go('home');return {fresh:h!==app.querySelector('.home56'),zoom:state.settings.uiZoom,cache:routePagesT7B2.size}}''');ck('geometry change falls back',q['fresh'] and q['zoom']==120,q)
  q=p.evaluate('''()=>{state.settings.pageAnim32=false;applyTheme();go('settings');go('home');let el=app.querySelector('.home56');return {animation:getComputedStyle(el).animationName,opacity:Number(getComputedStyle(el).opacity)}}''');ck('page animation disabled remains disabled',q['animation']=='none' and q['opacity']==1,q)
  p.evaluate(fixture,55);p.wait_for_timeout(200)
  q=p.evaluate('''()=>{let h=app.querySelector('.home56');go('calendar');go('home');enterRecordSelection57(false);paintRecordSelection57();extraActions('selectall32');let count=chosen32.size;go('calendar');go('home');return {count,multi:multi32,chosen:chosen32.size,oneNav:app.querySelectorAll(':scope>.nav').length}}''');ck('cached route selection and exit',q['count']==55 and not q['multi'] and q['chosen']==0 and q['oneNav']==1,q)
  p.evaluate("go('settings');openSettings55('data','backup')");p.wait_for_timeout(200)
  q=p.evaluate('''()=>{openSettings55('appearance','theme');openSettings55('data','backup');count56.mark=count56.reset=0;openSettings55('appearance','theme');openSettings55('data','backup');return {count:{...count56},decor:!!decorT7B2,detail:detail55,backup:!!app.querySelector('.backup-overview-b12')}}''');ck('unchanged detail switch skips redundant decorators',q['decor'] and q['detail']=='backup' and q['backup'] and q['count']['mark']==0 and q['count']['reset']==0,q)
  q=p.evaluate('''()=>{let x=sh55.querySelector('input[type=range]');x.disabled=!x.disabled;count56.mark=count56.reset=0;openSettings55('appearance','theme');return {...count56}}''');ck('structural or disabled change forces full pass',q['mark']>0 and q['reset']>0,q)
  q=p.evaluate('''()=>{state.settings.uiSize=18;count56.mark=count56.reset=0;openSettings55('data','backup');return {...count56}}''');ck('changed settings force decorator refresh',q['mark']>0 and q['reset']>0,q)
  p.evaluate("rootSettings56();field55.value='自动明文保留数量';search55()")
  ck('settings search still works',p.locator('.settings-hit38').count()>0)
  p.evaluate("field55.value='';search55();go('home');go('calendar')")
  q=p.evaluate('''()=>{security21.appLock39=true;security21.verifier="synthetic-lock-test";lockStartup39();return {pages:routePagesT7B2.size,decor:!!decorT7B2,archive:!!archiveReturn,settings:!!settingsCacheA5,app:app.childElementCount,locked:startupLocked39}}''');ck('lock clears caches and mounted content',q['pages']==0 and not q['decor'] and not q['archive'] and not q['settings'] and q['app']==0 and q['locked'],q)
  # Restart a clean mock context after locking; no bypass of actual lock flow.
  p.close();p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:r['errors'].append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(100)
 for n in ([] if mode=='regression' else [55,300]):
  p.evaluate(fixture,n);p.wait_for_timeout(240)
  for name,setup,action in [('calendar_home',"go('calendar')","app.querySelector('.nav [data-act=home]').click()"),('home_calendar',"go('home')","app.querySelector('.nav [data-act=calendar]').click()"),('settings_home',"go('settings')","app.querySelector('.nav [data-act=home]').click()"),('home_settings',"go('home')","app.querySelector('.nav [data-act=settings]').click()"),('backup_detail',"go('settings');openSettings55('appearance','theme')","openSettings55('data','backup')")]:
   rows=[]
   for i in range(5):
    p.evaluate(setup);p.wait_for_timeout(220)
    rows.append(p.evaluate('''async a=>{let t=performance.now();(0,eval)(a);let sync=performance.now()-t;await new Promise(requestAnimationFrame);let first=performance.now()-t;return {sync,first}}''',action))
   v={'n':n,'name':name,'syncMedian':statistics.median(x['sync'] for x in rows),'firstMedian':statistics.median(x['first'] for x in rows),'samples':rows};r['perf'].append(v);put();print(n,name,round(v['syncMedian'],1),round(v['firstMedian'],1),flush=True)
 ck('no page errors',not r['errors'],r['errors']);b.close()
