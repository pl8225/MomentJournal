"""Trial01 P2-13: generated Android frontend; native storage/SAF are mocked."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import re,os
root=Path(__file__).resolve().parent.parent
p=root/'www'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');page.set_default_timeout(5000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(p/'index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_timeout(300);assert not errors,errors
 assert page.evaluate("JSON.stringify(gridPrefsTrial01({}))")=='{"gridHeightTrial01":"row","gridSingleTrial01":"half","gridDatesTrial01":"compact"}'
 page.evaluate("""(()=>{let base=Date.now();state=sanitize({version:9,settings:{...state.settings,cardView:'grid',homeRecent56:'compact'},entries:Array.from({length:7},(_,i)=>({id:'synthetic-'+i,title:i%2?'很长的记录标题与学习生活记录'.repeat(5):'短标题 '+i,body:i%2?'合成测试正文与较长内容。'.repeat(12):'短内容',date:day(new Date(base-i*86400000)),updated:base-i*100000,created:base-i*100000,tags:[],group:i%2?'A':'B',favorite:i===0,pinned32:i===0}))});save();go('home');renderHome()})()""")
 page.wait_for_timeout(200)
 def cards(): return page.locator('.grid-card-trial01')
 def geom(): return page.evaluate("""[...document.querySelectorAll('.grid-card-trial01')].map(c=>{let r=c.getBoundingClientRect(),a=c.querySelector('.star').getBoundingClientRect(),m=c.querySelector('.entry-more19').getBoundingClientRect(),h=c.querySelector('h3'),p=c.querySelector('.entry-preview35'),cnt=c.querySelector('.grid-count-trial01');return {id:c.dataset.open,x:r.x,y:r.y,w:r.width,h:r.height,axis:Math.abs(a.x+a.width/2-m.x-m.width/2),title:h.offsetHeight,line:parseFloat(getComputedStyle(h).lineHeight),preview:parseFloat(getComputedStyle(p).paddingRight),countRight:cnt.getBoundingClientRect().right,menuRight:m.right,menuBottom:m.bottom,bottom:r.bottom}})""")
 g=geom();print('geometry',g,flush=True);assert len(g)==7
 assert len(page.locator('.grid-section-trial01').all())==2
 assert g[1]['y']==g[2]['y'] and abs(g[1]['h']-g[2]['h'])<1
 assert all(x['title']<=2*x['line']+2 and x['preview']==0 and x['axis']<2 for x in g),g
 assert abs(g[0]['w']-g[1]['w'])<1
 # Settings controls through existing custom select system and actual change events.
 page.evaluate("go('settings');openSettings55('editor','recordGridTrial01')")
 assert page.locator('[data-pref49=gridHeightTrial01]').count()==1
 assert page.locator('[data-pref49=gridDatesTrial01]').count()==1
 page.evaluate("field55.value='瀑布流';search55()")
 assert '网格卡片高度' in page.locator('.settings-results38').inner_text()
 page.evaluate("openSettings55('editor','recordGridTrial01')")
 def choose(k,v):
  page.evaluate("""([k,v])=>{let x=document.querySelector('[data-pref49='+k+']');x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))}""",[k,v])
 choose('gridHeightTrial01','fixed');choose('gridSingleTrial01','full');choose('gridDatesTrial01','existing')
 assert page.evaluate("sanitize(JSON.parse(JSON.stringify(state))).settings.gridHeightTrial01")=='fixed'
 assert page.evaluate("safeKeys49().includes('gridDatesTrial01') && !cfgAllowedKeys('theme').includes('gridDatesTrial01')")
 assert page.evaluate("applySettingsImport({gridHeightTrial01:'wrong'}).skipped.includes('gridHeightTrial01')")
 assert page.evaluate("applySettingsImport({gridHeightTrial01:'waterfall'}).settings.gridHeightTrial01")=='waterfall'
 assert page.evaluate("applySettingsImport({}, {mode:'replace'}).settings.gridHeightTrial01")=='row'
 page.evaluate("state.settings.homeDateFormat='YYYY年MM月DD日 dddd';go('home')");page.wait_for_timeout(200)
 g=geom();assert max(x['h'] for x in g)-min(x['h'] for x in g)<2,g
 assert g[0]['w']>g[1]['w']*1.9
 assert '记录日期' in cards().first.locator('.entry-dates').inner_text()
 print('PASS row, uniform height, odd full width, title clamp, action axis, settings persistence/import/search',flush=True)
 page.evaluate("state.settings.gridHeightTrial01='waterfall';state.settings.gridSingleTrial01='half';state.settings.gridDatesTrial01='compact';renderHome()")
 page.wait_for_timeout(200);g=geom();print('waterfall',g,flush=True)
 assert len({round(x['h']) for x in g})>1,g
 assert page.locator('.grid-section-trial01[data-ready-trial01]').count()==2
 def no_overlap(g):
  for i,a in enumerate(g):
   for c in g[i+1:]:
    assert min(a['x']+a['w'],c['x']+c['w'])-max(a['x'],c['x'])<1 or min(a['y']+a['h'],c['y']+c['h'])-max(a['y'],c['y'])<1,(a,c)
 no_overlap(g)
 for z in [70,100,140]:
  for w in [320,393,480]:
   page.set_viewport_size({'width':w,'height':852});page.evaluate(f"state.settings.uiZoom={z};applyTheme();renderHome()");page.wait_for_timeout(100);g=geom();no_overlap(g)
   assert all(x['axis']<3 and x['x']>=-1 and x['x']+x['w']<=w+1 for x in g),(w,z,g)
 page.set_viewport_size({'width':393,'height':852});page.evaluate("state.settings.uiZoom=100;applyTheme();state.settings.gridHeightTrial01='row';renderHome();toggleRecord57('synthetic-1')");page.wait_for_timeout(120)
 assert page.evaluate("chosen32.has('synthetic-1') && multi32")
 assert cards().filter(has=page.locator('[data-select32=synthetic-1]')).count()==1
 page.evaluate("exitRecordSelection57();renderHome();groupMode=true;renderHome()");assert page.locator('.grid-section-trial01').count()==3
 page.evaluate("groupMode=false;renderHome();let f=document.querySelector('#search');f.value='短标题';f.dispatchEvent(new Event('input',{bubbles:true}))");page.wait_for_timeout(100);assert cards().count()==4
 page.evaluate("query='';go('calendar');selectedDate=null;month=new Date();renderCalendar()");page.wait_for_timeout(120);assert cards().count()>0
 page.evaluate("selectedDate=day();renderCalendar()");page.wait_for_timeout(120);assert cards().count()==1
 page.evaluate("state.settings.cardView='normal';renderCalendar()");assert cards().count()==0
 print('PASS waterfall geometry at 9 width/zoom combinations; multi-select, explicit groups, search, calendar single day, normal view isolation',flush=True)
 # Custom padding/gap and all four UI languages, with the same grid content.
 page.evaluate("state.settings.cardView='grid';state.settings.gridHeightTrial01='waterfall';state.settings.gridSingleTrial01='full';state.settings.cardPad54=4;state.settings.cardGap54=20;state.settings.uiZoom=70;state.settings.theme='light';state.settings.glass41=true;applyTheme();go('home');renderHome()")
 page.wait_for_timeout(150);g=geom();no_overlap(g);assert all(x['axis']<3 for x in g),g
 assert page.evaluate("parseFloat(getComputedStyle(document.querySelector('.grid-section-trial01')).columnGap)")==20
 page.evaluate("state.settings.uiZoom=100;state.settings.cardPad54=14;state.settings.cardGap54=10;applyTheme();renderHome()")
 for lang,label in [('zh-CN','记录网格布局'),('zh-TW','記錄網格佈局'),('en','Record grid layout'),('ja','記録グリッドの配置')]:
  page.evaluate("([lang])=>{state.settings.language=lang;applyTheme();go('settings');openSettings55('editor','recordGridTrial01')}",[lang]);assert page.evaluate("tr('记录网格布局')")==label
  assert page.locator('[data-pref49=gridHeightTrial01]').count()==1
  page.evaluate("go('home')");page.wait_for_timeout(80);no_overlap(geom())
 print('PASS custom gap/padding, light/glass, all four language registrations',flush=True)
 assert not errors,errors
 b.close()
