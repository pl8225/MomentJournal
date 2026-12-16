"""Trial02-B3 smoke and behavioral regressions on generated Android web payload; synthetic data."""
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
 for mode in ['row','fixed','waterfall','normal','compact','large']:
  page.evaluate("mode=>{state.settings.cardView=['row','fixed','waterfall'].includes(mode)?'grid':mode;if(state.settings.cardView==='grid')state.settings.gridHeightTrial01=mode;state.settings.pinnedCollapsedTrial02=true;state.settings.homeCollapsed56=true;renderHome()}",mode);page.wait_for_timeout(150)
  assert not wrap.is_visible(),mode
  pos=page.locator('.entry[data-open=synthetic-2] h3').bounding_box()
  page.evaluate("toggleRecord57('synthetic-2')");page.wait_for_timeout(160);pos2=page.locator('.entry[data-open=synthetic-2] h3').bounding_box()
  assert not wrap.is_visible() and btn.is_disabled(),mode
  assert abs(pos['y']-pos2['y'])<2 and abs(pos['x']-pos2['x'])<2,(mode,pos,pos2)
  page.evaluate('toggleAllRecords32()');assert page.evaluate('chosen32.size===5 && !chosen32.has("synthetic-0") && !chosen32.has("synthetic-1")')
  page.evaluate('exitRecordSelection57();paintRecordSelection57()');assert not wrap.is_visible(),mode
  page.evaluate("query='置顶';renderHome()");assert wrap.is_visible() and btn.is_disabled()
  page.evaluate("query='';renderHome()");assert not wrap.is_visible()
  btn.click();page.wait_for_timeout(300);assert wrap.is_visible(),mode
  assert page.evaluate("document.querySelector('.pin-wrap-trial02').classList.contains('fold-open-b2')")
  page.evaluate("actions('togglePinTrial02');actions('togglePinTrial02');actions('togglePinTrial02')");page.wait_for_timeout(300);assert not wrap.is_visible()
 # Pointer-driven selection and deselection, including stable card identity and return transform.
 page.evaluate("state.settings.cardView='normal';state.settings.homeSwipe57=true;state.settings.homeSwipeDir57='both';state.settings.homeSwipeDist57=30;state.settings.pinnedCollapsedTrial02=true;renderHome()")
 card=page.locator('.entry[data-open=synthetic-2]');card.scroll_into_view_if_needed();page.evaluate("window.testSwipeCard=document.querySelector('.entry[data-open=synthetic-2]')")
 def swipe():
  r=card.locator('h3').bounding_box();x=r['x']+r['width']*.6;y=r['y']+r['height']/2
  page.mouse.move(x,y);page.mouse.down();page.mouse.move(x-70,y,steps=8);page.mouse.up();page.wait_for_timeout(360)
 swipe();assert page.evaluate("multi32&&chosen32.has('synthetic-2')&&testSwipeCard===document.querySelector('.entry[data-open=synthetic-2]')")
 assert not wrap.is_visible()
 swipe();assert page.evaluate("!multi32&&chosen32.size===0&&testSwipeCard===document.querySelector('.entry[data-open=synthetic-2]')")
 print('PASS pointer swipe select/deselect and preserved card DOM',flush=True)
 print('PASS six pin views: collapsed during selection, visible-only select-all, search temporary expansion, position stable, interrupted fold',flush=True)
 page.evaluate("openEntry('synthetic-0');go('home');state.settings.homeCollapsed56=false;renderHome()")
 recent=page.locator('.recent-full-trial02');recentwrap=page.locator('.recent-wrap57');assert recent.count()==1 and recentwrap.is_visible()
 recent.click();page.wait_for_timeout(320);assert not recentwrap.is_visible();recent.click();page.wait_for_timeout(320);assert recentwrap.is_visible()
 page.evaluate("state.settings.animations=false;applyTheme();actions('togglePinTrial02')");assert wrap.is_visible()
 recent.click();assert not recentwrap.is_visible();recent.click();assert recentwrap.is_visible()
 print('PASS recent toggle and disabled motion',flush=True)
 page.evaluate("go('home');openEntry('synthetic-0');activeLine=0;vitalDialog(null)")
 form=page.locator('.measure-modal-b2');assert form.count()==1,errors
 hr=form.locator('[data-metric-b2=hr]');spo=form.locator('[data-metric-b2=spo]')
 assert hr.locator('.measure-thumb-b2:visible').count()==1 and spo.locator('.measure-thumb-b2:visible').count()==1
 assert hr.locator('input[data-reading-b2=single]').input_value()==''
 hr.locator('input[data-reading-b2=single]').fill('83');spo.locator('[data-mode-b2=range]').click()
 assert spo.locator('.measure-thumb-b2:visible').count()==2 and spo.locator('[data-track-b2]').count()==1
 spo.locator('[data-reading-b2=low]').fill('96');spo.locator('[data-reading-b2=high]').fill('99')
 assert '96–99' in form.locator('.measure-preview-b2').inner_text()
 # All four combinations and independent drafts, equal endpoints are distinct range.
 hr.locator('[data-mode-b2=range]').click();assert hr.locator('[data-reading-b2=low]').input_value()=='83';hr.locator('[data-reading-b2=low]').fill('80');hr.locator('[data-reading-b2=high]').fill('90')
 hr.locator('[data-mode-b2=single]').click();assert hr.locator('[data-reading-b2=single]').input_value()=='83'
 spo.locator('[data-mode-b2=single]').click();assert spo.locator('[data-reading-b2=single]').input_value()=='';spo.locator('[data-reading-b2=single]').fill('97.5');spo.locator('[data-mode-b2=range]').click();assert spo.locator('[data-reading-b2=low]').input_value()=='96'
 # Actual drag on single track; check value and keyboard endpoint separately.
 rail=spo.locator('.measure-line-b2').bounding_box();t=spo.locator('[data-thumb-b2=low]').bounding_box();page.mouse.move(t['x']+t['width']/2,t['y']+t['height']/2);page.mouse.down();page.mouse.move(rail['x']+rail['width']*.65,rail['y']+rail['height']/2,steps=5);page.mouse.up();assert abs(float(spo.locator('[data-reading-b2=low]').input_value())-93)<=1
 spo.locator('[data-reading-b2=low]').fill('96');spo.locator('[data-reading-b2=high]').fill('99');spo.locator('[data-thumb-b2=high]').focus();page.keyboard.press('ArrowLeft');assert spo.locator('[data-reading-b2=high]').input_value()=='98';spo.locator('[data-reading-b2=high]').fill('99')
 # Shared plus/minus long-press uses the original repeat controller.
 hr.locator('input[data-reading-b2=single]').fill('83');btnp=hr.locator('[data-act="step:b2-hr:1"]');r=btnp.bounding_box();page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.down();page.wait_for_timeout(690);page.mouse.up();assert float(hr.locator('input[data-reading-b2=single]').input_value())>=86
 hr.locator('input[data-reading-b2=single]').fill('83')
 print('PASS shared long-press repeat',flush=True)
 print('PASS scheme B actual single/dual handles, four combinations, independent drafts, keyboard endpoint',flush=True)
 for z in [70,100,140]:
  for w,h in [(320,550),(393,852),(480,450)]:
   page.set_viewport_size({'width':w,'height':h});page.evaluate(f'state.settings.uiZoom={z};applyTheme()');page.wait_for_timeout(80)
   a=page.evaluate("""(()=>{let m=document.querySelector('.measure-modal-b2'),b=m.querySelector('.measure-body-b2'),f=m.querySelector('.measure-footer-b2'),r=m.getBoundingClientRect(),fr=f.getBoundingClientRect();return {top:r.top,bottom:r.bottom,footerBottom:fr.bottom,bodyH:b.clientHeight,bodyW:b.clientWidth,bodySW:b.scrollWidth,vv:[visualViewport.width,visualViewport.height,visualViewport.offsetTop]}})()""")
   print('MEASURE',w,h,z,a,flush=True);assert a['top']>=-2 and a['footerBottom']<=a['vv'][2]+a['vv'][1]+2 and a['bodyH']>0 and a['bodySW']<=a['bodyW']+2,(w,h,z,a)
 page.set_viewport_size({'width':393,'height':852});page.evaluate('state.settings.uiZoom=100;applyTheme()');page.wait_for_timeout(100)
 # Invalid incomplete or inverted intervals never silently save.
 spo.locator('[data-reading-b2=high]').fill('95');page.evaluate("actions('savevital')");assert form.count()==1 and page.evaluate('current().vitals.length===0')
 spo.locator('[data-reading-b2=high]').fill('99');page.evaluate("actions('savevital')");page.wait_for_timeout(120)
 v=page.evaluate('current().vitals[0]');print('SAVED',v,flush=True);assert v['hrLow']==83 and v['hrHigh']==83 and v['spo2'] is None and v['spo2Low']==96 and v['spo2High']==99
 assert '96–99' in page.evaluate('miniVitals(current().vitals[0])')
 assert '96–99' in page.evaluate('structuredMarkdown(current())')
 assert page.evaluate("(()=>{let x=cleanVital({id:'old',spo2:97.5});return x.spo2===97.5&&!('spo2Low'in x)})()")
 assert page.evaluate("(()=>{let a=sanitize(JSON.parse(JSON.stringify(state))).entries.find(e=>e.id===current().id).vitals[0];return a.spo2===null&&a.spo2Low===96&&a.spo2High===99})()")
 result=page.evaluate("""async()=>{let env=await mj22Envelope('full-backup',mj22Snapshot()),got=await mj22Decode(JSON.parse(JSON.stringify(env))),v=got.state.entries.find(e=>e.id===current().id).vitals[0],data={state:got.state,fields:['vitals']},rows=mj22Rows(data).find(a=>a[0]==='Vitals')[1];return {range:[v.spo2Low,v.spo2High],headers:rows[0],row:rows[1],text:mj22TextReport(data),report:mj22Report(data)}}""");assert result['range']==[96,99] and result['row'][-2:]==[96,99] and '96–99' in result['text'] and '96–99' in result['report']
 export=page.evaluate("""async()=>{let snap=mj22Snapshot();snap.fields=['vitals'];let env=await mj22Envelope('full-backup',snap),out={};for(let [ext,bytes] of [['csv',mj22CSV(env)],['xlsx',mj22XLSX(env)],['html',mj22HTML(env,true)]]){let obj=await mj22ReadFile(new File([bytes],'synthetic.'+ext)),got=await mj22Decode(obj),v=got.state.entries.find(e=>e.id===current().id).vitals[0];out[ext]=[v.spo2Low,v.spo2High]}return out}""");assert export=={'csv':[96,99],'xlsx':[96,99],'html':[96,99]},export
 print('PASS CSV/XLSX/HTML actual file generation + reimport',flush=True)
 page.evaluate("vitalDialog(current().vitals[0])");assert spo.locator('[data-reading-b2=low]').input_value()=='96' and spo.locator('[data-reading-b2=high]').input_value()=='99';page.evaluate('closeModal()')
 page.evaluate("activeVital=current().vitals[0].id;eraseMeasure38('spo2')");assert page.evaluate('current().vitals[0].hrLow===83 && !hasSpoB2(current().vitals[0])')
 print('PASS range save, validate, sanitize, envelope decode, spreadsheet rows, text/HTML report, reopen, metric-only delete',flush=True)
 # About and menu checks.
 page.evaluate("closeModal();go('home');state.settings.menuStyle54='center';entryMenu19('synthetic-0')")
 assert page.locator('.record-action-group').count()==3 and page.locator('.record-subtitle-b2 strong').inner_text()=='短置顶'
 page.evaluate('closeModal();homeMenu33()');icons=[page.locator('[data-act='+x+'] svg').first.inner_html() for x in ['cardview19','multi32','stats32']];assert len(set(icons))==3
 page.evaluate("closeModal();window.MJSecurityNative={launcherIcon:async()=>({icon:'glass'}),setLauncherIcon:async({icon})=>({icon})};go('settings');openSettings55('about')");page.wait_for_timeout(150)
 assert page.locator('.ai-grid-b2 > div').count()==2 and 'ChatGPT' in page.locator('.ai-grid-b2').inner_text() and 'Codex' in page.locator('.ai-grid-b2').inner_text()
 assert page.locator('.mj22-author').inner_text()=='pl8225' and page.locator('.trial-version-b2').inner_text()=='ChatGPT Trial02-B3'
 assert page.locator('.mj22-brand .logo svg path').count()==1
 print('PASS menu groups, distinct icons, about author and cards, native icon preview (mock)',flush=True)
 assert not errors,errors
 assert page.locator('.ai-symbol-b2 .openai-knot-b3').count()==1
 assert page.evaluate("getComputedStyle(document.querySelector('.author-b3 .setting')).borderBottomWidth==='0px'")
 # Existing settings are mounted through original settings group registry.
 page.evaluate("openSettings55('measure','chips')");page.wait_for_timeout(160)
 assert page.locator('#spoSeparatorB3').is_visible()
 page.locator('#spoSeparatorB3').fill(' ~ ');page.locator('#spoSeparatorB3').blur()
 assert page.locator('.spo-preview-number-b3').inner_text()=='96 ~ 99'
 page.evaluate("let x=document.querySelector('[data-spo-range-b3]');x.value='single';x.dispatchEvent(new Event('change',{bubbles:true}))")
 assert page.locator('.spo-preview-number-b3').inner_text()=='97'
 page.evaluate("let x=document.querySelector('[data-pref49=spoUnitSpaceB3]');x.checked=false;x.dispatchEvent(new Event('change',{bubbles:true}))")
 assert page.evaluate("state.settings.spoUnitSpaceB3===false && document.documentElement.dataset.spoSpaceB3==='off'")
 assert page.evaluate("spoTextB2({spo2Low:96,spo2High:99})==='96 ~ 99'")
 assert page.evaluate("!miniVitals({id:'x',at:localNow(),spo2Low:96,spo2High:99}).includes('<img')")
 page.evaluate("openSettings55('editor','highlightB3')");page.wait_for_timeout(100)
 assert page.locator('[data-pref49=highlightOpacityB3]').is_visible()
 assert page.evaluate("state.settings.highlightOpacityB3===16")
 def rgba():return page.evaluate("getComputedStyle(document.querySelector('.highlight-preview-b3 mark[style]')).backgroundColor")
 initial=rgba();page.evaluate("let x=document.querySelector('[data-pref49=highlightOpacityB3]');x.value='30';x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))")
 assert rgba()!=initial,(initial,rgba())
 print('HIGHLIGHT',initial,rgba(),flush=True)
 page.evaluate("let x=document.querySelector('[data-pref49=highlightInkB3]');x.value='original';x.dispatchEvent(new Event('change',{bubbles:true}))")
 assert page.evaluate("getComputedStyle(document.querySelector('.highlight-preview-b3 mark[style]')).color===getComputedStyle(document.querySelector('.highlight-preview-b3 mark[style]').parentElement).color")
 assert page.evaluate("(()=>{let r=applySettingsImport({highlightOpacityB3:99,highlightInkB3:'invalid',spoSeparatorB3:'1234567890123'});return r.skipped.length===3})()")
 assert page.evaluate("(()=>{let r=sanitize({version:9,entries:[],settings:state.settings});return r.settings.highlightOpacityB3===30&&r.settings.highlightInkB3==='original'&&r.settings.spoSeparatorB3===' ~ '&&!r.settings.spoUnitSpaceB3})()")
 print('PASS SpO2 settings, live preview and validated settings import; highlight opacity and ink mode; about knot',flush=True)
 # Measure fold position across animation and after the old 50ms delayed-hide point.
 page.evaluate("go('home');state.settings.animations=true;state.settings.expandAnim32=true;state.settings.animationSpeed=180;state.settings.cardView='normal';state.settings.pinnedCollapsedTrial02=false;state.settings.homeCollapsed56=false;renderHome();window.scrollTo(0,0)");page.wait_for_timeout(250)
 for selector,act in [('.pin-wrap-trial02','togglePinTrial02'),('.recent-wrap57',None)]:
  data=page.evaluate("""async ([sel,act])=>{let el=document.querySelector(sel),target=document.querySelector('.entry[data-open=synthetic-2]');if(!el||!target)return null;let samples=[],t=performance.now();if(act)actions(act);else document.querySelector('.recent-full-trial02').click();await new Promise(done=>{function frame(){let dt=performance.now()-t;samples.push([Math.round(dt),el.getBoundingClientRect().height,target.getBoundingClientRect().top]);if(dt<380)requestAnimationFrame(frame);else done()}requestAnimationFrame(frame)});return {samples,hidden:el.hidden,display:getComputedStyle(el).display,height:el.getBoundingClientRect().height}}""",[selector,act])
  assert data['hidden'] and data['display']=='grid' and data['height']<1,data
  tail=[v for v in data['samples'] if v[0]>220];assert max(v[2] for v in tail)-min(v[2] for v in tail)<1.1,(selector,data)
  print('PASS fold stable tail',selector,tail,flush=True)
 # FAB and nav state transitions, check both motion enabled and disabled.
 page.evaluate("state.settings.fab20=true;state.settings.homeMultiBar57='replace';state.settings.animations=true;applyTheme();renderHome()")
 page.wait_for_timeout(200)
 assert page.locator('.home-fab20').is_visible()
 page.evaluate("toggleRecord57('synthetic-2')")
 assert page.evaluate("document.querySelector('.home-fab20').hidden&&document.querySelector('.nav').classList.contains('nav-hide57')")
 page.wait_for_timeout(250);assert not page.locator('.home-fab20').is_visible()
 page.evaluate("exitRecordSelection57();paintRecordSelection57()")
 page.wait_for_timeout(250);assert page.locator('.home-fab20').is_visible() and page.locator('.nav').is_visible()
 page.evaluate("state.settings.animations=false;applyTheme();toggleRecord57('synthetic-2')")
 assert not page.locator('.home-fab20').is_visible()
 page.evaluate("exitRecordSelection57();paintRecordSelection57()")
 assert page.locator('.home-fab20').is_visible()
 print('PASS FAB and nav final visibility, motion on/off',flush=True)
 # Theme-aware highlighter in actual editor. CSS visual alpha changes; source stays untouched.
 page.evaluate("state.settings.highlightOpacityB3=16;state.settings.highlightInkB3='matching';go('home');openEntry('synthetic-0');current().body='<mark style=\"background-color:#e2cb72\">alpha</mark>';preview=true;editor()")
 for theme in ['dark','light']:
  r=page.evaluate("""theme=>{state.settings.theme=theme;state.settings.themePreset='classic';applyTheme();let m=document.querySelector('.rich-edit28 mark');return {bg:getComputedStyle(m).backgroundColor,ink:getComputedStyle(m).color,raw:m.style.backgroundColor,body:current().body}}""",theme)
  assert '0.16' in r['bg'] and r['raw']=='rgb(226, 203, 114)' and '#e2cb72' in r['body'],(theme,r)
  print('PASS highlight theme render',theme,r,flush=True)
 assert not errors,errors
 b.close()
