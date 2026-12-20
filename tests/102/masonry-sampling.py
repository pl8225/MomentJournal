"""Real Chromium (mock native storage): masonry geometry/route/filter and paced scroll probe tests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 def record(case,detail=None):
  results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 ev('''()=>{const s=state.entries[0];state.entries=Array.from({length:573},(_,i)=>({...s,id:'test'+i,title:'Synthetic '+i+' mixed '.repeat(i%9),body:'Synthetic text '.repeat(1+i%20),tags:Array.from({length:i%4},(_,j)=>'tag'+j),favorite:i<14,date:day(new Date(Date.now()-(i%4)*86400000)),group:i<14?'Small':'Other',pinned32:i===20||i===21,created:Date.now()-i*1000,updated:Date.now()-i*1000}));state.groups=['Small','Other'];recent35=[];filter='all';groupFilter='all';groupMode=false;query='';month=new Date();selectedDate='';Object.assign(state.settings,{cardView:'grid',gridHeightTrial01:'waterfall',gridSingleTrial01:'full',uiZoom:100,virtualMode100:'prefer',glass41:true,glassRenderB9:'prism',recentEnabled37:false,homeSwipe57:true,homeSwipeDir57:'both',homeSwipeDist57:45,archiveSwipeStyle71:'sweep',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true,pinnedCollapsedTrial02:true});save();applyTheme();go('home');window.scrollTo(0,0)}''');wait(600)
 def geom():return ev('''()=>{const p=virtualActive98; if(!p?.masonry)return {active:false,reason:virtualReason100};const nodes=[...p.section102.children],rs=nodes.map(n=>({id:n.dataset.open,col:n.dataset.columnTrial01,y:n.getBoundingClientRect().top,b:n.getBoundingClientRect().bottom,w:n.getBoundingClientRect().width}));let overlaps=0;for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){const a=rs[i],b=rs[j];if((a.col===b.col||a.col==='full'||b.col==='full')&&Math.min(a.b,b.b)-Math.max(a.y,b.y)>1)overlaps++}return {active:true,logical:p.logical,mounted:nodes.length,visible:rs.filter(x=>x.b>0&&x.y<innerHeight).length,overlaps,unique:new Set(rs.map(x=>x.id)).size,full:rs.find(x=>x.col==='full')?.w??null,sectionWidth:p.section102.getBoundingClientRect().width,first:p.start,last:p.end,rows:p.rows.length,scrollY:scrollY}}''')
 for fraction in [0,.2,.5,.9,1,.4,0]:
  ev('f=>window.scrollTo({top:Math.floor((document.scrollingElement.scrollHeight-innerHeight)*f),behavior:"instant"})',fraction);wait(420);g=geom();assert g['active'] and g['logical']==573 and g['mounted']<100 and g['visible']>0 and g['overlaps']==0 and g['unique']==g['mounted'],g
  if fraction==1:assert g['last']==g['rows'] and abs(g['full']-g['sectionWidth'])<2,g
  record('masonry scroll '+str(fraction),g)
 p.locator('[data-filter="favorite"]').first.tap();wait(500);assert ev('!virtualActive98&&recordList95().querySelectorAll(".entry").length===14');record('small masonry legacy fallback')
 p.locator('[data-filter="all"]').first.tap();wait(500);assert geom()['active'];record('restore big masonry',geom())
 ev("go('calendar')");wait(500);assert geom()['active'];record('calendar masonry',geom());ev("go('home')");wait(400);assert geom()['active'];record('archive masonry return',geom())
 ev("state.settings.virtualMode100='smart';renderHome()");wait(500);assert ev('!virtualActive98&&recordList95().querySelectorAll(".entry").length===573');record('smart preserves legacy masonry')
 ev("state.settings.virtualMode100='prefer';state.settings.gridHeightTrial01='fixed';renderHome()");wait(500);assert ev('!virtualActive98&&recordList95().querySelectorAll(".entry").length===573');record('fixed-height remains legacy')
 # Paced raw event stream on a non-virtual settings page. Count actual synthetic events, not physical display.
 ev("go('settings');mode885='deep';diagClear57();diagSet57(true)");wait(150)
 result=ev('''async()=>{let before=diagReport57().lifecycle96.scrollSampling101;for(let i=0;i<60;i++){document.dispatchEvent(new Event('scroll'));await new Promise(r=>setTimeout(r,8))}await new Promise(r=>setTimeout(r,250));let a=diagReport57().lifecycle96.scrollSampling101;return {raw:a.rawEvents-before.rawEvents,reads:a.positionReads-before.positionReads,discard:a.discardedEvents-before.discardedEvents,pending:a.pendingEvents}}''')
 assert result['raw']==60 and 0<result['reads']<30 and result['discard']==0 and result['pending']==0,result;record('60 paced synthetic events',result)
 assert not errors,errors;b.close()
