"""B5 regression rerun under B6 contract: one intentional IME assertion updated. Original B5 script preserved."""
import os,sys,re,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];www=Path(sys.argv[1]);baseline=Path(sys.argv[2]);out=Path(sys.argv[3]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
errors=[];result={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 def load(w):
  p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(w/'index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(w/'js/app-alpha1.js').read_text());p.wait_for_timeout(120)
  return p
 p=load(www)
 def fixture(n=20,mode='normal'):
  p.evaluate('''x=>{closeModal();closeSelect();if(view==='editor')go('home');exitRecordSelection57();let d=day(),t=Date.now();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:false,contextStickyB4:true,contextFadeTrial06:true,contextFadeStrengthTrial06:65,contextFadeRangeTrial06:24,bodySticky47:true,toolbarPosition:'sticky-smart',workLayout49:'independent',cardView:x.mode,gridDatesTrial01:'existing',sort:'date',uiZoom:100,homeDateFormat:'YYYY年MM月DD日 · dddd',recentEnabled37:false},groups:['甲组','Beta group','丙组'],entries:Array.from({length:x.n},(_,i)=>({id:'r'+i,title:'合成记录 '+i,date:d,updated:t-i*1000,created:t-i*1000,body:i?'合成正文':Array.from({length:100},(_,j)=>'测试正文 '+j).join('\\n'),tags:[],group:i%2?'Beta group':'甲组',context:{food:'示例'},substances:[{id:'s',name:'示例'}]}))});query='';filter='all';groupFilter='all';groupMode=false;scope44=null;applyTheme();go('home');renderHome();scrollTo(0,0)}''',dict(n=n,mode=mode));p.wait_for_timeout(140)

 result['fade']=[]
 fixture();p.evaluate("openEntry('r0');state.settings.animations=true;state.settings.pageAnim32=false;applyTheme();editor()")
 for strength,ran in [(65,24),(65,60),(100,80),(0,40)]:
  p.evaluate("a=>{state.settings.contextFadeStrengthTrial06=a[0];state.settings.contextFadeRangeTrial06=a[1];applyTheme();scrollTo(0,0)}",[strength,ran]);p.wait_for_timeout(80)
  rows=[]
  for y in [180,220,400,900,0]:
   p.evaluate('y=>scrollTo(0,y)',y);p.wait_for_timeout(80)
   x=p.evaluate("""()=>{let c=app.querySelector('.compact-context');return {height:c.getBoundingClientRect().height,active:c.hasAttribute('data-sticky-active-b4'),kids:[...c.children].map(e=>({clipped:e.hasAttribute('data-context-clipped-b4'),hidden:e.hasAttribute('data-context-hidden-b5'),visibility:getComputedStyle(e).visibility,opacity:getComputedStyle(e).opacity,mask:getComputedStyle(e).maskImage,cut:e.style.getPropertyValue('--context-cut-b5'),inert:e.inert}))}}""")
   assert all(k['visibility']=='hidden' and k['inert'] for k in x['kids'] if k['hidden']),x
   if y==900:assert all(k['hidden'] or not k['clipped'] or (k['mask']!='none' if strength else k['cut']) for k in x['kids']),x
   if y==0:assert not any(k['hidden'] or k['inert'] for k in x['kids']),x
   rows.append(x)
  result['fade'].append(dict(strength=strength,range=ran,rows=rows))
 # Real preferences: render existing settings controls; change and read sanitized data back.
 p.evaluate("go('settings');openSettings55('editor','contextFadeTrial06')");p.wait_for_timeout(120)
 a=p.locator('[data-pref49=contextFadeRangeTrial06]');assert a.count()==1 and a.get_attribute('max')=='80'
 a.evaluate("e=>{e.value='72';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}")
 assert p.evaluate('state.settings.contextFadeRangeTrial06')==72
 assert p.evaluate('sanitize(JSON.parse(JSON.stringify(state))).settings.contextFadeRangeTrial06')==72
 result['settingsControl']='pass'
 # Verify full viewport background geometry, at two zooms, no title shift from the normal alignment.
 result['stickyTitle']=[]
 for zoom in [100,120]:
  p.evaluate("z=>{state.settings.uiZoom=z;applyTheme();go('settings');openSettings55('appearance','interface');syncSettingsDetailB4();scrollTo(0,500)}",zoom);p.wait_for_timeout(120)
  x=p.evaluate("""()=>{let e=sh55.querySelector('.settings-detail55'),r=e.getBoundingClientRect(),c=getComputedStyle(e,'::before'),z=state.settings.uiZoom/100;return {zoom:z,left:r.left+parseFloat(c.left)*z,width:parseFloat(c.width)*z,viewport:document.documentElement.clientWidth,background:c.backgroundImage,titleLeft:r.left,scroll:scrollY}}""")
  assert abs(x['left'])<=2 and abs(x['width']-x['viewport'])<=2,x;result['stickyTitle'].append(x)
  if zoom==100:p.screenshot(path=str(out/'settings-sticky.png'))
 # Same filter row for short label, graceful wrapping for long labels. Arrow stays in control.
 result['chips']=[]
 for width in [320,393,480]:
  for mode in ['time','both']:
   p.set_viewport_size({'width':width,'height':852});fixture();p.evaluate("m=>{Object.assign(state.settings,{homeHeader56:'compact',hrCap41:true,hrCapPosition41:'chips',hrCapDisplay41:m,hrCapLabel41:m==='both',hrCapSize41:'small',capsuleFitA3:'auto'});applyTheme();renderHome();hrSession19={start:Date.now()-83000,points:[],entryId:null};refreshCapsule41()}",mode);p.wait_for_timeout(100)
   x=p.evaluate("""()=>{let b=app.querySelector('#activeHrCapsule41'),f=app.querySelector('.chips [data-filter=favorite]'),g=app.querySelector('.select-shell:has(#groupFilter) .select-trigger'),a=g.querySelector('svg');let R=e=>{let r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom}};return {b:R(b),f:R(f),g:R(g),a:R(a),width:innerWidth,inside:b.parentElement===f.parentElement,groupInside:a.parentElement===g}}""")
   assert x['inside'] and x['groupInside'] and x['a']['right']<=x['g']['right']+.5 and x['a']['left']>=x['g']['left'],x
   assert x['b']['right']<=width+1 and x['g']['right']<=width+1,x
   if width>=393 and mode=='time':assert abs(x['b']['top']-x['g']['top'])<12,x
   result['chips'].append(dict(mode=mode,**x))
   if width==393 and mode=='time':p.screenshot(path=str(out/'chips-short.png'))
 # Actual touch gestures: short move must not relocate, hold then move must relocate.
 p.set_viewport_size({'width':393,'height':852});fixture();p.evaluate("state.settings.hrCap41=true;state.settings.hrCapPosition41='float';state.settings.hrCapDisplay41='time';state.settings.hrCapLabel41=false;hrSession19={start:Date.now()-83000,points:[],entryId:null};refreshCapsule41()");p.wait_for_timeout(150)
 cdp=p.context.new_cdp_session(p)
 def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t in ['touchEnd','touchCancel'] else [{'x':x,'y':y,'id':1,'radiusX':2,'radiusY':2,'force':1}]})
 def pos():return p.evaluate('[state.settings.hrCapX41,state.settings.hrCapY41]')
 def point():return p.locator('#activeHrCapsule41').evaluate('e=>{let r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}')
 old=pos();x,y=point();touch('touchStart',x,y);touch('touchMove',x-40,y-30);touch('touchEnd');p.wait_for_timeout(160);assert pos()==old and not p.locator('.modal').count(),(old,pos())
 x,y=point();touch('touchStart',x,y);p.wait_for_timeout(460);assert p.evaluate('floatingDrag20?.armed===true');touch('touchMove',x-70,y-100);touch('touchEnd');p.wait_for_timeout(160);assert pos()!=old and not p.locator('.modal').count(),(old,pos());result['drag']={'before':old,'after':pos()}
 # Picker resize burst: preserve anchor and input focus, do not flip for transient invalid room.
 p.evaluate('hrSession19=null;refreshCapsule41()');fixture();p.locator('.select-shell:has(#groupFilter) .select-trigger').click();p.locator('.select-pop input').focus();p.wait_for_timeout(80)
 result['ime']=[]
 for height in [700,340,500,510]:
  p.set_viewport_size({'width':393,'height':height});p.wait_for_timeout(35)
  x=p.evaluate("""()=>{let m=popup?.menu,r=m?.getBoundingClientRect();return {height:innerHeight,top:r?.top,anchor:popup?.trigger.getBoundingClientRect().bottom,up:m?.dataset.anchorUpB5,focus:document.activeElement===m?.querySelector('input'),nav:getComputedStyle(app.querySelector('.nav')).visibility}}""");assert x['focus'],x;result['ime'].append(x)
 p.wait_for_timeout(220);assert p.locator('.select-pop input').is_visible();assert p.evaluate("document.documentElement.hasAttribute('data-select-edit-b5')") # B6: keep hidden throughout reduced viewport
 p.locator('.select-pop input').fill('beta');p.locator('.select-pop .select-opt:visible').click();assert p.evaluate("groupFilter==='g:Beta group'");p.set_viewport_size({'width':393,'height':852});p.wait_for_timeout(220)
 # inherited spacing clamp preserves vertical and explicit independent values.
 fixture(mode='grid');p.evaluate("state.settings.cardGap54=30;state.settings.gridOwnSpacingTrial06=false;applyTheme();renderHome()");p.wait_for_timeout(80)
 result['gap']=p.evaluate("""()=>{let g=app.querySelector('.grid-section-trial01'),c=getComputedStyle(g);return [c.columnGap,c.rowGap,state.settings.cardGap54]}""");assert result['gap']==['14px','30px',30],result['gap']
 p.evaluate("selectedDate=day();month=new Date();go('calendar')");p.wait_for_timeout(120);result['calendarGap']=p.evaluate("""()=>{let g=app.querySelector('.grid-section-trial01'),c=getComputedStyle(g);return [c.columnGap,c.rowGap,state.settings.cardGap54]}""");assert result['calendarGap']==result['gap'];p.evaluate("go('home')")
 p.evaluate("state.settings.gridOwnSpacingTrial06=true;state.settings.gridGapXTrial06=7;state.settings.gridGapYTrial06=19;applyTheme();renderHome()");p.wait_for_timeout(80);assert p.evaluate("getComputedStyle(app.querySelector('.grid-section-trial01')).columnGap")=='7px'
 # Row handle: tap keeps immediate selection, fast move scrolls, deliberate hold can reorder.
 fixture();p.evaluate("state.settings.rowDragHoldB5=350;state.settings.defaultEditorMode='markdown';state.settings.contextStickyB4=false;openEntry('r0')");p.wait_for_timeout(160)
 p.locator('.journal-line[data-line="0"] .grip32').scroll_into_view_if_needed();p.wait_for_timeout(80)
 def rowPt(i):return p.locator(f'.journal-line[data-line="{i}"] .grip32').evaluate('e=>{let r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}')
 x,y=rowPt(0);before=p.evaluate('current().body');touch('touchStart',x,y);assert p.evaluate('wholeRow38?.i===0');touch('touchMove',x,y+42);touch('touchEnd');p.wait_for_timeout(120);assert p.evaluate('current().body')==before and p.evaluate('drag32===null')
 p.locator('.journal-line[data-line="0"] .grip32').scroll_into_view_if_needed();x,y=rowPt(0);_,y2=rowPt(1);touch('touchStart',x,y);p.wait_for_timeout(430);assert p.evaluate('drag32?.armed===true');touch('touchMove',x,y2+12);p.wait_for_timeout(45);assert p.evaluate('drag32?.started===true');touch('touchEnd');p.wait_for_timeout(120);after=p.evaluate('current().body');assert after!=before,(before[:80],after[:80]);result['rowDrag']={'fastMoveNoReorder':True,'holdReorders':True,'firstBefore':before.split('\n')[0],'firstAfter':after.split('\n')[0]}
 p.close();b.close()
result['errors']=errors;print(json.dumps(result,ensure_ascii=False,indent=2));assert not errors,errors
