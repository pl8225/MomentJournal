"""Mixed card sizes, multiple dates, selection invalidation and exported diagnostic evidence."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,os
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\n','\n')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 ev('''()=>{exitRecordSelection57();const s=state.entries[0];month=new Date(2026,5,1);selectedDate='';state.entries=Array.from({length:120},(_,i)=>({...s,id:'mixed'+i,title:'不同长度的测试标题'.repeat(1+i%9),body:'Synthetic line '.repeat(1+i%30),tags:Array.from({length:i%5},(_,j)=>'测试标签'+j),date:i<60?'2026-06-01':'2026-06-02',pinned32:false,created:Date.now()-i*1000,updated:Date.now()-i*1000}));Object.assign(state.settings,{cardView:'normal',glass41:true,glassRenderB9:'prism',calendarSort:'date',homeSwipe57:true,homeSwipeDist57:45,homeSwipeDir57:'both',calendarSwipeStyle71:'sweep',motion62:true,dragAnim32:true});save();applyTheme();go('calendar');mode885='deep';traceEnabled91=true;diagSet57(true)}''');wait(1300)
 assert ev('recordList95().querySelectorAll("[data-t7-block]").length')==120
 p.locator('[data-day="2026-06-01"]').tap();wait(150)
 assert ev('selectedDate')=='2026-06-01';assert ev('recordList95().querySelectorAll("[data-t7-block]").length')==60
 # Check exact list height from reuse against live measurement for varied records.
 reused=ev('recordList95().getBoundingClientRect().height');live=ev('clearFlatT7(recordList95());recordList95().getBoundingClientRect().height');assert abs(reused-live)<3,(reused,live)
 ev('archiveMeasure94(recordList95())');wait(200);loc=p.locator('.calendar-records32>.list>.entry').first
 ev("window.scrollBy(0,recordList95().querySelector('.entry').getBoundingClientRect().top-150)");wait(300)
 box=loc.bounding_box();x=box['x']+65;y=box['y']+box['height']/2;cdp=p.context.new_cdp_session(p)
 def swipe():
  cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
  for i in range(1,7):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+110*i/6,'y':y}]});wait(18)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});wait(500)
 swipe();assert ev('multi32&&chosen32.size===1');assert ev("getComputedStyle(recordList95().querySelector('.entry .star')).visibility==='hidden'")
 ev("window.dispatchEvent(new Event('resize'))");assert ev("multi32&&recordList95().querySelector('.entry').classList.contains('multi32')&&getComputedStyle(recordList95().querySelector('.entry .star')).visibility==='hidden'")
 swipe();assert ev('!multi32&&chosen32.size===0');assert ev("getComputedStyle(recordList95().querySelector('.entry .star')).visibility!=='hidden'")
 # A fresh date tap after the swipe; original recovery remains operational.
 p.locator('[data-day="2026-06-02"]').scroll_into_view_if_needed();p.locator('[data-day="2026-06-02"]').tap();wait(300);assert ev("selectedDate==='2026-06-02'&&recordList95().querySelectorAll('.entry').length===60")
 report=ev('diagReport57()');assert report['versionCode']==95;assert report['buffers']['details']['capacity']==4096;assert report['buffers']['slowSpans95']['capacity']==256;assert any(c['key']['route']=='calendar' and c['key']['cards']==60 for c in report['analysis']['listScale95']),report['analysis']['listScale95'];assert any(r['name']=='archive-bottom-cached93' and r.get('gesture') for r in report['details']), 'calendar geometry cache was not observed'
 assert not errors,errors
 print(json.dumps({'dateReuseHeight':reused,'liveHeight':live,'cardCount':60,'listScale':report['analysis']['listScale95'],'geometryCacheHits':sum(r['name']=='archive-bottom-cached93' for r in report['details']),'result':'PASS mixed calendar, resize in selection, next date tap and report'},ensure_ascii=False));b.close()
