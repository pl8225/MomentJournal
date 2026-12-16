"""Browser route probe: trusted click to two rAF callbacks (not Android display time)."""
import sys,os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
www=Path(sys.argv[1]);strict='--strict' in sys.argv
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
res=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':411,'height':868},is_mobile=True,has_touch=True,device_scale_factor=2.625,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(200)
 c=p.context.new_cdp_session(p);c.send('Performance.enable')
 p.evaluate('''()=>{window.probe={writes:[],aria:0,records:0,rows:0};let old=MJStore253.setItem;MJStore253.setItem=function(k,v){probe.writes.push(k);return old.call(this,k,v)};const a=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){if(k==='aria-pressed'&&this.matches('.row-select34'))probe.aria++;return a.call(this,k,v)};const q=Element.prototype.querySelectorAll;Element.prototype.querySelectorAll=function(s){if(s==='.journal-line')probe.rows++;if(s===recordCards57)probe.records++;return q.call(this,s)};document.addEventListener('click',e=>{if(!window.armed||!e.isTrusted)return;const t=performance.now();window.armed=false;window.tapProbe={};queueMicrotask(()=>{tapProbe.sync=performance.now()-t});requestAnimationFrame(()=>{tapProbe.raf1=performance.now()-t;requestAnimationFrame(()=>{tapProbe.raf2=performance.now()-t;tapProbe.done=true})})},true)}''')
 def fixture(mode,sort,editor,restore,anim,pins,groups):
  p.evaluate('''x=>{closeModal();exitRecordSelection57();if(view==='editor')go('home');query='';filter='all';groupFilter='all';groupMode=x.groups;scope44=null;for(const k in adv32)adv32[k]='';const d=day(),t=Date.now();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:x.anim,pageAnim32:true,animationSpeed:180,cardView:x.mode,gridHeightTrial01:'equal',sort:x.sort,homeHeader56:'compact',homeRecent56:'compact',recentEnabled37:true,homeCollapsed56:false,pinnedCollapsedTrial02:false,homeMultiBar57:'replace',restorePos32:x.restore,history32:true,defaultEditorMode:x.editor},entries:Array.from({length:100},(_,i)=>({id:'r-'+i,title:'合成记录 '+i,date:d,updated:t-i*1000,created:t-i*1000,body:i===2?Array.from({length:300},(_,j)=>'第'+j+'行 **测试正文**').join('\\n'):'普通正文',tags:[],group:i%2?'甲':'乙',pinned32:x.pins&&i<2}))});selectedDate=d;month=new Date();recent35=[];applyTheme();go('home');renderHome();scrollTo(0,0);window.oldList=app.querySelector('#entries');window.other=oldList.querySelector('[data-open="r-0"]')}''',dict(mode=mode,sort=sort,editor=editor,restore=restore,anim=anim,pins=pins,groups=groups));p.wait_for_timeout(250)
 def metrics():return {x['name']:x['value'] for x in c.send('Performance.getMetrics')['metrics']}
 def click(sel):
  p.evaluate('window.tapProbe=null;window.armed=true;window.probe={writes:[],aria:0,records:0,rows:0}');before=metrics();p.locator(sel).first.click(force=True);p.wait_for_function('tapProbe?.done===true');after=metrics();v=p.evaluate('({...tapProbe,...probe})');v.update(layout_count=after['LayoutCount']-before['LayoutCount'],recalc_count=after['RecalcStyleCount']-before['RecalcStyleCount'],layout_ms=(after['LayoutDuration']-before['LayoutDuration'])*1000,recalc_ms=(after['RecalcStyleDuration']-before['RecalcStyleDuration'])*1000);return v
 cases=[('normal','updated','rich',True,True,False,False,True),('compact','date','markdown',True,True,False,False,True),('normal','updated','rich',False,True,False,False,False),('normal','updated','markdown',True,False,True,False,True),('grid','updated','markdown',True,True,False,False,True),('normal','updated','markdown',True,False,False,True,True)]
 for mode,sort,editor,restore,anim,pins,groups,edit in cases:
  for repeat in range(3):
   fixture(mode,sort,editor,restore,anim,pins,groups);enter=click('#entries .entry[data-open="r-2"]');p.wait_for_timeout(230)
   if edit:p.evaluate("updateField('title','Edited r-2')")
   ret=click('.editbar [data-act=back]');p.wait_for_timeout(200)
   check=p.evaluate('''edit=>{let list=app.querySelector('#entries'),cards=[...list.querySelectorAll('.entry[data-open]')].map(n=>n.dataset.open),expected=visibleEntries();if(groupMode){let pin=expected.filter(e=>e.pinned32),buckets=new Map();for(const a of expected.filter(e=>!e.pinned32)){if(!buckets.has(a.group))buckets.set(a.group,[]);buckets.get(a.group).push(a)}expected=[...pin,...[...buckets.values()].flat()]}return {route:view,reused:list===oldList,otherReused:other===list.querySelector('[data-open="r-0"]'),order:cards.join()===expected.map(e=>e.id).join(),title:list.querySelector('[data-open="r-2"] h3').textContent.includes(edit?'Edited r-2':'合成记录 2'),persisted:!edit||JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.find(e=>e.id==='r-2').title==='Edited r-2',count:cards.length}}''',edit)
   res.append(dict(mode=mode,sort=sort,editor=editor,restore=restore,animation=anim,pins=pins,groups=groups,edit=edit,repeat=repeat,enter=enter,ret=ret,check=check))
 b.close()
print(json.dumps({'routes':res,'errors':errors},ensure_ascii=False,indent=2))
assert not errors,errors
assert all(x['check']['route']=='home' and x['check']['order'] and x['check']['title'] and x['check']['persisted'] and x['check']['count']==100 for x in res),res
if strict:
 assert all(x['check']['reused'] for x in res if not x['groups'] and x['mode']!='grid'),res
 assert all(x['ret']['aria']==0 for x in res),res
