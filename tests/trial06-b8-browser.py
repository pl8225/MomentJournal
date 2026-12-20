"""V49 scoped regressions, Chromium only; simulated viewport transitions, not Android IME."""
import json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
results={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
 h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(100)
 fixture='''x=>{closeModal();closeSelect();if(view==='editor')go('home');exitRecordSelection57();let d=day(),t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:false,cardView:x.mode||'grid',uiZoom:x.zoom||100,settingsMode56:x.settingsMode||'overview',glass41:x.glass||false,gridDatesTrial01:'existing',recentEnabled37:false,settingsDetailStickyTrial06:true},groups:['甲组','乙组'],groupPresets:{'甲组':[{id:'p1',name:'测试物质',cas:'123-45-6',detail:'合成详情'}]},entries:Array.from({length:18},(_,i)=>({id:'r'+i,title:'合成记录 '+i+' very long title',date:d,updated:t-i*1000,created:t-i*1000,body:'合成正文内容\n'.repeat(i+1),group:i%2?'乙组':'甲组',substances:[{id:'p'+i,name:'测试物质',cas:'123-45-6',detail:'合成详情'}]}))});query='';filter='all';groupFilter='all';groupMode=false;scope44=null;calendarInfoB8=null;applyTheme();go('home');renderHome();scrollTo(0,0)}'''.replace("内容\n'","内容\\n'")
 def fresh(**kw):
  p.evaluate(fixture,kw);p.wait_for_timeout(80)
 results['nav']=[]
 for mode in ['overview','directory','hybrid','classic']:
  fresh(settingsMode=mode);p.evaluate("go('settings');openSettings55('appearance','interface');window.originalB8=sh55");p.wait_for_timeout(60);p.locator('.nav [data-act=settings]').click();p.wait_for_timeout(60)
  x=p.evaluate("()=>({detail:detail55,root:overviewRoot56,same:originalB8===sh55,mode:state.settings.settingsMode56})");assert x['detail']=='' and x['same'] and x['root'],x;results['nav'].append(x)
 results['mainIME']=[]
 for route in ['settings','home']:
  fresh();p.evaluate("go('settings');openSettings55('appearance','interface')" if route=='settings' else "go('home')");p.wait_for_timeout(60)
  loc=p.locator('#settingsSearch38' if route=='settings' else '.searchbox input').first;loc.focus();p.set_viewport_size({'width':393,'height':520});p.wait_for_timeout(780)
  x=p.evaluate("()=>({hidden:getComputedStyle(app.querySelector('.nav:not(.nav-preview41)')).visibility==='hidden',flag:document.documentElement.hasAttribute('data-select-edit-b5')})");assert x['hidden'],(route,x);p.screenshot(path=str(out/f'ime-{route}.png'));loc.blur();p.set_viewport_size({'width':393,'height':852});p.wait_for_timeout(400)
  x['restored']=p.evaluate("getComputedStyle(app.querySelector('.nav:not(.nav-preview41)')).visibility==='visible'");assert x['restored'],x;results['mainIME'].append(dict(route=route,**x))
 fresh();p.locator('.select-shell:has(#groupFilter) .select-trigger').click();p.wait_for_timeout(100);loc=p.locator('.select-pop input');loc.focus();p.wait_for_timeout(160)
 initial=p.evaluate("popup.menu.getBoundingClientRect().height");p.set_viewport_size({'width':393,'height':260});p.wait_for_timeout(40);short=p.evaluate("popup.menu.getBoundingClientRect().height");p.set_viewport_size({'width':393,'height':590});p.wait_for_timeout(350);settled=p.evaluate("popup.menu.getBoundingClientRect().height");assert abs(initial-short)<1,(initial,short);results['picker']={'initial':initial,'transient':short,'settled':settled};p.evaluate('closeSelect()');p.set_viewport_size({'width':393,'height':852});p.wait_for_timeout(300)
 results['cards']=[]
 for width,zoom in [(320,100),(393,100),(480,100),(393,120)]:
  p.set_viewport_size({'width':width,'height':852});fresh(zoom=zoom)
  for route in ['home','calendar']:
   if route=='calendar':p.evaluate("go('calendar')");p.wait_for_timeout(80)
   x=p.evaluate('''()=>{const c=app.querySelector('.grid-card-trial01'),r=c.getBoundingClientRect(),s=c.querySelector('.star svg').getBoundingClientRect(),m=c.querySelector('.entry-more19 svg').getBoundingClientRect(),f=c.querySelector('.entry-more19').getBoundingClientRect(),title=c.querySelector('h3').getBoundingClientRect(),stat=c.querySelector('.grid-count-trial01 span:last-child').getBoundingClientRect();return {axis:Math.abs((s.left+s.right-m.left-m.right)/2),starRight:r.right-s.right,moreRight:r.right-m.right,moreHit:f.width,statY:(stat.top+stat.bottom)/2,moreY:(m.top+m.bottom)/2,inside:f.right<=r.right+2,titleW:title.width}}''');results['cards'].append(dict(width=width,zoom=zoom,route=route,**x));assert x['inside'] and x['moreHit']>=30 and x['axis']<=5,(width,zoom,route,x)
  if width==393 and zoom==100:p.screenshot(path=str(out/'grid-calendar.png'))
 p.set_viewport_size({'width':393,'height':852});fresh();p.evaluate("startScope44('group','甲组')");p.wait_for_timeout(80);assert p.locator('.scope-panel44 .info-detail-b8').count()==1;p.locator('.scope-panel44 summary').click();p.wait_for_timeout(80);assert p.locator('.info-links-b8 button').count()>=1;p.screenshot(path=str(out/'home-info.png'));p.locator('.info-links-b8 button').first.click();p.wait_for_timeout(80);assert p.evaluate("scope44.type==='sub'");results['homeInfo']=True
 fresh(mode='normal');p.evaluate("go('calendar');selectedDate=day();renderCalendar();window.origDateB8=selectedDate;window.origListB8=app.querySelector('.list')");p.wait_for_timeout(80);p.locator('.entry [data-scope44=group]:visible').first.click();p.wait_for_timeout(70);assert p.locator('.calendar-info-b8').count()==1;assert p.evaluate("selectedDate===origDateB8&&origListB8===app.querySelector('.list')");p.locator('.calendar-info-b8 summary').click();p.wait_for_timeout(50);p.screenshot(path=str(out/'calendar-info.png'));p.locator('.calendar-info-b8 .info-links-b8 button').first.click();p.wait_for_timeout(50);assert p.evaluate("calendarInfoB8.type==='sub'&&selectedDate===origDateB8");p.locator('.calendar-info-b8 button[aria-label=关闭]').click();assert p.locator('.calendar-info-b8').count()==0;results['calendarInfo']=True
 results['fold']=[]
 for mode in ['normal','compact','large','grid']:
  fresh(mode=mode);p.evaluate("groupMode=true;renderHome();scrollTo(0,0)");p.wait_for_timeout(80)
  group=p.locator('[data-fold-group-b8="甲组"]');group.click();p.wait_for_timeout(80)
  x=p.evaluate("()=>({closed:state.settings.foldGroupsB8.includes('甲组'),hidden:app.querySelector('[data-fold-group-b8=甲组]').nextElementSibling.hidden,scope:selectionScope32().map(e=>e.group),saved:sanitize(JSON.parse(JSON.stringify(state))).settings.foldGroupsB8})");assert x['closed'] and x['hidden'] and '甲组' not in x['scope'] and '甲组' in x['saved'],(mode,x)
  p.evaluate("renderHome()");assert group.get_attribute('aria-expanded')=='false';p.evaluate("query='合成记录';renderHome()");assert group.get_attribute('aria-expanded')=='true' and group.is_disabled();p.evaluate("query='';renderHome()");group.click();p.wait_for_timeout(80);assert group.get_attribute('aria-expanded')=='true';results['fold'].append(dict(mode=mode,**x))
  if mode=='grid':p.screenshot(path=str(out/'group-grid.png'))
 # Calendar edit opens reusable group editor, never changes a record association.
 fresh(mode='normal');p.evaluate("go('calendar');selectedDate=day();renderCalendar();window.recordBeforeB8=JSON.stringify(state.entries)");p.locator('.entry [data-scope44=group]:visible').first.click();p.locator('.calendar-info-b8 button[aria-label="编辑分组档案"]').click();assert p.locator('#groupDraft19').count()==1;p.evaluate("closeModal()");assert p.evaluate('JSON.stringify(state.entries)===recordBeforeB8');results['editGroup']=True
 assert not errors,errors
 b.close()
(out/'results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));print(json.dumps(results,ensure_ascii=False,indent=2))
