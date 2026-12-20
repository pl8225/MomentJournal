"""Trial02-A smoke and behavioral regressions on generated Android web payload; synthetic data."""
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
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_timeout(250);assert not errors,errors
 page.evaluate("""(()=>{let base=Date.now();state=sanitize({version:9,settings:{...state.settings,cardView:'grid',homeRecent56:'compact',animations:true,expandAnim32:true,animationSpeed:180,commonNames:['示例别名']},entries:Array.from({length:7},(_,i)=>({id:'synthetic-'+i,title:i===0?'短置顶':i===1?'长置顶':'合成记录 '+i,body:i%2?'合成测试正文与较长内容。'.repeat(25):'短内容',date:day(new Date(base-i*86400000)),updated:base-i*100000,created:base-i*100000,tags:[],group:'A',favorite:i===0,pinned32:i<2,substances:[{id:'s'+i,name:'示例物质'}]}))});save();go('home');renderHome()})()""")
 page.wait_for_timeout(150)
 btn=page.locator('.pin-toggle-trial02');wrap=page.locator('.pin-wrap-trial02')
 assert btn.count()==1 and '2' in btn.inner_text()
 for mode in ['row','fixed','waterfall','normal','compact','large']:
  page.evaluate("mode=>{state.settings.cardView=['row','fixed','waterfall'].includes(mode)?'grid':mode;if(state.settings.cardView==='grid')state.settings.gridHeightTrial01=mode;renderHome()}",mode)
  assert wrap.locator('.entry').count()==2,mode
  btn.click();page.wait_for_timeout(260);assert not wrap.is_visible(),mode
  assert page.evaluate('sanitize(JSON.parse(JSON.stringify(state))).settings.pinnedCollapsedTrial02===true')
  page.evaluate('renderHome()');assert not wrap.is_visible()
  page.evaluate("toggleRecord57('synthetic-2')");page.wait_for_timeout(100);assert wrap.is_visible() and btn.is_disabled(),mode
  page.evaluate('toggleAllRecords32()');assert page.evaluate('chosen32.size===7')
  page.evaluate('exitRecordSelection57();paintRecordSelection57()');assert not wrap.is_visible(),mode
  page.evaluate("query='置顶';renderHome()");assert wrap.is_visible() and btn.is_disabled() and wrap.locator('.entry').count()==2
  page.evaluate("query='';renderHome()");assert not wrap.is_visible()
  btn.click();page.wait_for_timeout(260);assert wrap.is_visible(),mode
  assert not page.evaluate('state.settings.pinnedCollapsedTrial02')
 # Interruptible animation and reduced motion.
 page.evaluate("state.settings.cardView='grid';state.settings.gridHeightTrial01='waterfall';renderHome()")
 page.wait_for_timeout(120)
 page.evaluate("actions('togglePinTrial02');actions('togglePinTrial02');actions('togglePinTrial02')");page.wait_for_timeout(250);assert not wrap.is_visible()
 page.evaluate("state.settings.animations=false;applyTheme();actions('togglePinTrial02')");assert wrap.is_visible() and not page.evaluate("!!document.querySelector('.pin-wrap-trial02')._a57")
 print('PASS pinned collapse all 6 modes; state roundtrip; multi-select and search forced open; rapid toggle; disabled motion',flush=True)
 # Recent-opened header is a full-row button with a synchronized disclosure.
 page.evaluate("openEntry('synthetic-0');go('home');state.settings.homeCollapsed56=false;renderHome()")
 recent=page.locator('.recent-full-trial02');recentwrap=page.locator('.recent-wrap57');assert recent.count()==1 and recentwrap.is_visible()
 recent.locator('.recent-heading-trial02').click();assert not recentwrap.is_visible()
 recent.locator('.recent-heading-trial02').click();assert recentwrap.is_visible()
 print('PASS full recent-opened header and global motion disabled',flush=True)
 # Verify animation is height-only and persistence is deferred to existing flush path.
 page.evaluate("state.settings.animations=true;state.settings.expandAnim32=true;applyTheme();state.settings.homeCollapsed56=false;renderHome()")
 recent.click();assert page.evaluate("writePending58 && !!document.querySelector('.recent-wrap57')._a57")
 assert page.evaluate("document.querySelector('.recent-wrap57')._a57.effect.getKeyframes().every(k=>!('opacity' in k))")
 page.wait_for_timeout(350);assert not recentwrap.is_visible();assert not page.evaluate('writePending58')
 recent.click();page.wait_for_timeout(250);assert recentwrap.is_visible()
 print('PASS height-only disclosure, deferred persistence, final state',flush=True)
 # Calendar compact dot stays isolated from count/normal modes.
 page.evaluate("state.settings.compactCalendar58=true;state.settings.calendarMark54='dot';applyTheme();go('calendar');month=new Date();renderCalendar()")
 page.wait_for_timeout(100)
 dot=page.locator('.calendar.compact58 .calcell.has i').first
 assert dot.count()==1
 print('DOT',dot.evaluate('e=>[getComputedStyle(e).bottom,e.outerHTML,document.documentElement.dataset.calMark54,e.closest(".calendar").className]'),flush=True);assert dot.evaluate('e=>getComputedStyle(e).bottom')=='7px'
 page.evaluate("state.settings.calendarMark54='count';applyTheme();renderCalendar()")
 assert dot.evaluate('e=>getComputedStyle(e).bottom')!='7px'
 page.evaluate("state.settings.calendarMark54='dot';state.settings.compactCalendar58=false;applyTheme();renderCalendar()")
 assert page.locator('.calendar .calcell.has i').first.evaluate('e=>getComputedStyle(e).bottom')!='7px'
 print('PASS compact dot offset; count and regular calendar unaffected',flush=True)
 # Form with real application input nodes and event handlers.
 page.evaluate("go('home');openEntry('synthetic-0');activeLine=0;usageDialog(null)")
 page.wait_for_timeout(120)
 form=page.locator('.usage-modal-trial02');body=form.locator('.mj16-usage');footer=form.locator('.usage-footer-trial02')
 assert form.count()==1 and footer.count()==1
 assert form.locator('.usage-profiles-trial02 label').count()==2
 assert form.locator('[data-act=removeusage]').count()==0
 assert form.locator('.usage-heading-trial02').count()==2
 def choose(k,v):
  page.evaluate("([k,v])=>{let e=document.getElementById(k);e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}",[k,v])
 choose('usagePreset','示例物质');assert page.locator('#usageName').input_value()=='示例物质'
 choose('commonUsage19','示例别名');assert page.locator('#usageName').input_value()=='示例别名'
 choose('usageRouteChoice','自定义') if False else choose('usageRouteChoice','custom')
 assert page.locator('#routeCustomField').is_visible();page.locator('#usageRoute').fill('合成方式')
 choose('doseUnit','custom');assert page.locator('#unitCustomField').is_visible();page.locator('#doseCustomUnit').fill('示例单位')
 page.locator('#usageAmount').fill('10');page.locator('#doseEstimated').check();choose('doseErrorType','interval');page.locator('#doseErrorValue').fill('9');page.locator('#doseErrorHigh').fill('11')
 # Check that fixed title and footer are in viewport at small size and large zoom.
 for z in [70,100,140]:
  for w,h in [(320,550),(393,852),(480,450)]:
   page.set_viewport_size({'width':w,'height':h});page.evaluate(f'state.settings.uiZoom={z};applyTheme()');page.wait_for_timeout(80)
   a=page.evaluate("""(()=>{let m=document.querySelector('.usage-modal-trial02'),b=m.querySelector('.mj16-usage'),f=m.querySelector('.usage-footer-trial02'),r=m.getBoundingClientRect(),fr=f.getBoundingClientRect();return {top:r.top,bottom:r.bottom,footerTop:fr.top,footerBottom:fr.bottom,bodyH:b.clientHeight,bodyScroll:b.scrollHeight,bodyW:b.clientWidth,bodySW:b.scrollWidth,viewH:innerHeight,vv:[visualViewport.width,visualViewport.height,visualViewport.offsetTop,visualViewport.scale],back:[m.parentElement.getBoundingClientRect().top,m.parentElement.getBoundingClientRect().bottom],zoom:getComputedStyle(document.documentElement).zoom}})()""")
   print('FORM',w,h,z,a,flush=True)
   assert a['top']>=-2 and a['footerBottom']<=a['vv'][2]+a['vv'][1]+2 and a['bodyH']>0 and a['bodySW']<=a['bodyW']+2,(w,h,z,a)
 page.set_viewport_size({'width':393,'height':852});page.evaluate('state.settings.uiZoom=100;applyTheme()');page.wait_for_timeout(100)
 page.locator('[data-act=saveusage]').click();page.wait_for_timeout(150)
 u=page.evaluate('current().usages[0]');print('saved usage',u,flush=True)
 assert u['name']=='示例别名' and u['route']=='合成方式' and u['doseUnit']=='示例单位' and u['estimated'] and u['errorType']=='interval' and u['errorValue']=='9' and u['errorHigh']=='11'
 page.evaluate('usageDialog(current().usages[0])');assert form.locator('[data-act=removeusage]').count()==1 and form.locator('[data-act=relinkusage]').count()==1
 assert page.locator('#doseErrorHigh').input_value()=='11'
 page.evaluate('closeModal()');assert page.evaluate('sanitize(JSON.parse(JSON.stringify(state))).entries.find(e=>e.id===current().id).usages[0].errorHigh')=='11'
 print('PASS substance field handlers, responsive fixed footer, save and reload, edit/delete/relink controls',flush=True)
 # Existing menu groups use theme tokens; preserve action order, sheet/center behavior and danger role.
 page.evaluate("closeModal();go('home');state.settings.menuStyle54='center';entryMenu19('synthetic-0')")
 groups=page.locator('.modal .record-action-group');assert groups.count()==3
 assert page.locator('.modalback.modal-form54').count()==1
 assert groups.last.locator('[data-act=entrytrash19].danger').count()==1
 assert groups.first.locator('.menuitem').first.get_attribute('data-act')=='entryinfo19'
 assert groups.first.evaluate("e=>parseFloat(getComputedStyle(e).borderTopWidth)")>0
 page.evaluate("closeModal();state.settings.menuStyle54='sheet';entryMenu19('synthetic-0')")
 assert page.locator('.modalback.modal-sheet54 .sheet-grip57').count()==1
 page.evaluate("closeModal();state.settings.menuStyle54='center';homeMenu33()")
 assert page.locator('[data-act=trash19]:not(.danger)').count()==1
 print('PASS grouped menu style, existing action order, center/sheet, non-danger recycle entry',flush=True)
 page.evaluate('closeModal()')
 # Six icon previews use native resource paths, one selected state, no launcher change on render.
 page.evaluate("window.MJSecurityNative={launcherIcon:async()=>({icon:'glass'}),setLauncherIcon:async({icon})=>({icon})};go('settings');openSettings55('appearance','iconsA4')")
 page.wait_for_timeout(180);icons=page.locator('.a4-icon-grid > button');assert icons.count()==6
 assert page.locator('.a4-icon-grid [aria-pressed=true]').get_attribute('data-icon-a4')=='glass'
 assert page.locator('.a4-icon-grid .icon-preview-trial02b > svg').count()==6
 page.locator('.a4-icon-grid [data-icon-a4=dark]').click();page.wait_for_timeout(80)
 assert page.locator('.a4-icon-grid [aria-pressed=true]').get_attribute('data-icon-a4')=='dark'
 print('PASS six launcher previews and single selected state (mock native bridge)',flush=True)
 assert not errors,errors
 b.close()
