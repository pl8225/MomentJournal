"""B6 browser geometry and synthetic IME regression, not Android verification."""
import sys,re,json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0];errors=[];result={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
 h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(120)
 def fixture(mode='normal',zoom=100):
  p.evaluate('''x=>{closeModal();closeSelect();hrSession19=null;exitRecordSelection57();let d=day(),t=Date.now();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:false,cardView:x.mode,uiZoom:x.zoom,homeHeader56:'compact',homeFilter56:'compact',hrCap41:true,hrCapPosition41:'chips',hrCapDisplay41:'both',hrCapLabel41:false,hrCapSize41:'small',capsuleFitA3:'auto',recentEnabled37:false,glass41:true,settingsDetailStickyTrial06:true},groups:['甲组','Beta group','丙组'],entries:Array.from({length:30},(_,i)=>({id:'r'+i,title:i?'合成记录 '+i:'A very long English title for layout testing',date:d,updated:t-i*1000,created:t-i*1000,body:i%2?'正文测试':'',tags:i%2?['测试']:[],group:i%2?'Beta group':'甲组',pinned32:i===0,substances:i%2?[{id:'s',name:'合成资料'}]:[]}))});query='';filter='all';groupFilter='all';groupMode=false;scope44=null;applyTheme();go('home');renderHome();scrollTo(0,0)}''',dict(mode=mode,zoom=zoom));p.wait_for_timeout(80)
 result['chips']=[]
 for width,zoom in [(320,100),(393,100),(480,100),(393,120),(320,140)]:
  p.set_viewport_size({'width':width,'height':852});fixture(zoom=zoom);p.evaluate("hrSession19={start:Date.now()-14000,points:Array(9).fill({}),entryId:null};refreshCapsule41()")
  for n in [9,10,100,1000,10000]:
   p.evaluate('n=>{hrSession19.points.length=n;refreshCapsule41()}',n);p.wait_for_timeout(25)
   x=p.evaluate('''()=>{let b=app.querySelector('#activeHrCapsule41'),g=app.querySelector('.select-shell:has(#groupFilter) .select-trigger'),v=app.querySelector('.filter-menu56'),a=g.querySelector('svg'),R=e=>{let r=e.getBoundingClientRect();return {l:r.left,r:r.right,t:r.top,b:r.bottom,w:r.width,h:r.height}};return {chip:R(b),group:R(g),button:R(v),arrow:R(a),text:b.innerText}}''');result['chips'].append(dict(width=width,zoom=zoom,n=n,**x));assert abs((x['group']['t']+x['group']['b'])/2-(x['button']['t']+x['button']['b'])/2)<3,x;assert x['arrow']['r']<=x['group']['r']+1 and x['arrow']['l']>=x['group']['l']-1,x;assert x['button']['r']<=width+1 and str(n) in x['text'],x
  if width==393 and zoom==100:p.screenshot(path=str(out/'chips-10000.png'))
 p.set_viewport_size({'width':393,'height':852});fixture();result['sticky']=[]
 for theme in ['classic','paper','ocean','custom']:
  p.evaluate("t=>{state.settings.themePreset=t;applyTheme();go('settings');openSettings55('appearance','interface');scrollTo(0,0)}",theme);p.wait_for_timeout(70)
  for y in [0,150,330,500,0]:
   p.evaluate('y=>scrollTo(0,y)',y);p.wait_for_timeout(60)
   x=p.evaluate('''()=>{let e=sh55.querySelector('.settings-detail55'),r=e.getBoundingClientRect(),c=getComputedStyle(e,'::before');return {y:scrollY,top:r.top,left:r.left,alpha:+c.opacity,bg:c.backgroundImage,coverLeft:r.left+parseFloat(c.left),width:parseFloat(c.width)}}''');result['sticky'].append(dict(theme=theme,requested=y,**x));assert abs(x['coverLeft'])<=2 and abs(x['width']-393)<=2,x
   if y==0:assert x['alpha']==0,x
   if y==500:assert x['alpha']==1,x;p.screenshot(path=str(out/f'sticky-{theme}.png'))
 fixture();p.evaluate("go('settings');openSettings55('bluetooth','hrcapsule')");p.wait_for_timeout(80)
 result['settingsRows']=p.evaluate('''()=>{let g=groups55.find(x=>x.id==='hrcapsule').p;return [...g.querySelectorAll('.hr-cap-group42 .pref32:has(>.select-shell)')].map(e=>{let a=e.getBoundingClientRect(),b=e.querySelector('.select-trigger').getBoundingClientRect();return {rowHeight:a.height,x:b.x,w:b.width,h:b.height}})}''');p.screenshot(path=str(out/'settings.png'))
 fixture();p.evaluate("ble17.status='已连接';ble17.value=87;ble17.at=Date.now();openTrend18();refreshRecording19()");p.wait_for_timeout(100)
 def geo():return p.evaluate('''()=>{let a=overlay.querySelector('.modal'),b=a.querySelector('#recordToggle19'),c=a.querySelector('#bleChart18'),d=a.querySelector('#bleDisconnectModal');const R=e=>{let r=e.getBoundingClientRect(),s=getComputedStyle(e);return {w:r.width,h:r.height,bottom:r.bottom,fg:s.color,bg:s.backgroundColor,padding:s.padding}};return {modal:R(a),record:R(b),chart:R(c),disconnect:R(d),content:a.scrollHeight,client:a.clientHeight}}''')
 before=geo();p.evaluate("hrSession19={id:'synthetic',start:Date.now()-10000,points:[{t:Date.now(),v:87}],entryId:null};refreshRecording19()");after=geo();result['modal']={'idle':before,'recording':after};assert before['record']['bg']!=after['record']['bg'];p.screenshot(path=str(out/'modal.png'))
 fixture();result['ime']=[]
 for offset in [0,150]:
  p.evaluate('y=>scrollTo(0,y)',offset);p.wait_for_timeout(160);p.locator('.select-shell:has(#groupFilter) .select-trigger').click();p.wait_for_timeout(80);p.locator('.select-pop input').focus();p.set_viewport_size({'width':393,'height':510});p.wait_for_timeout(700)
  x=p.evaluate("({nav:getComputedStyle(app.querySelector('.nav')).visibility,focus:document.activeElement===popup?.menu.querySelector('input'),h:innerHeight})");assert x['nav']=='hidden' and x['focus'],x;result['ime'].append(dict(offset=offset,**x));p.set_viewport_size({'width':393,'height':852});p.wait_for_timeout(750);assert p.evaluate("getComputedStyle(app.querySelector('.nav')).visibility")=='visible';p.locator('.select-pop input').fill('beta');p.locator('.select-pop .select-opt:visible').click();assert p.evaluate("groupFilter==='g:Beta group'");fixture()
 result['cards']=[]
 for mode in ['normal','compact','large','grid']:
  fixture(mode);p.evaluate("state.settings.cardMinEnabledB6=true;state.settings.cardMinHeightB6=180;applyTheme();renderHome()");p.wait_for_timeout(80)
  x=p.evaluate('''()=>[...app.querySelectorAll('#entries article.entry')].slice(0,4).map(e=>{let a=e.getBoundingClientRect(),b=e.querySelector('.entry-more19')?.getBoundingClientRect();return {height:a.height,action:!!b,inside:!!b&&b.right<=a.right+1&&b.bottom<=a.bottom+1,tail:!!e.querySelector('.large-tail-b6')}})''');result['cards'].append(dict(mode=mode,rows=x));assert x and all(e['action'] and e['inside'] and e['height']>=179 for e in x),x
  if mode=='large':p.screenshot(path=str(out/'large-card.png'));assert all(e['tail'] for e in x)
 assert p.evaluate("sanitize(JSON.parse(JSON.stringify(state))).settings.cardMinHeightB6")==180
 # Test actual settings UI, sanitize/round-trip, grid min/spacing across archive & calendar.
 fixture('grid');p.evaluate("go('settings');openSettings55('editor','cardHeightB6')");p.wait_for_timeout(100)
 p.locator('[data-pref49=cardMinEnabledB6]').evaluate("e=>{e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}")
 p.locator('[data-pref49=cardMinHeightB6]').evaluate("e=>{e.value='210';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}")
 assert p.evaluate("state.settings.cardMinEnabledB6 && state.settings.cardMinHeightB6===210")
 result['minHeightControls']=p.evaluate("({enabled:state.settings.cardMinEnabledB6,value:state.settings.cardMinHeightB6,sanitized:sanitize(JSON.parse(JSON.stringify(state))).settings.cardMinHeightB6})")
 p.evaluate("go('home');state.settings.gridOwnSpacingTrial06=true;state.settings.gridPadTrial06=20;state.settings.gridGapXTrial06=7;state.settings.gridGapYTrial06=19;applyTheme();renderHome()")
 result['gridDIY']=[]
 for mode in ['row','fixed','waterfall']:
  p.evaluate("m=>{state.settings.gridHeightTrial01=m;renderHome();queueGridTrial01()}",mode);p.wait_for_timeout(120)
  for route in ['home','calendar']:
   if route=='calendar':p.evaluate("selectedDate=day();month=new Date();go('calendar')");p.wait_for_timeout(120)
   x=p.evaluate("""()=>{const g=app.querySelector('.grid-section-trial01'),c=g.querySelector('.entry'),s=getComputedStyle(c),l=getComputedStyle(g);return {pad:parseFloat(s.paddingLeft),min:s.minHeight,x:l.columnGap,y:l.rowGap,h:c.getBoundingClientRect().height,mode:g.dataset.heightTrial01}}""");result['gridDIY'].append(dict(route=route,**x));assert abs(x['pad']-20)<1 and x['x']=='7px' and x['y']=='19px',x
   if mode=='fixed':assert x['min']=='0px',x
   else:assert x['h']>=209,x
   if route=='calendar':p.evaluate("go('home')")
 # No metadata large cards have their action alongside the last preview; do not create a blank footer.
 fixture('large');p.evaluate("let e=state.entries[0];e.group='';e.substances=[];e.vitals=[];e.tags=[];archiveReturn=null;renderHome()")
 x=p.evaluate("""()=>{let e=app.querySelector('[data-open=r0]'),b=e.querySelector('.entry-more19'),r=e.getBoundingClientRect(),a=b.getBoundingClientRect();return {tail:!!e.querySelector('.large-preview-tail-b6'),actions:e.querySelectorAll('.entry-more19').length,inside:a.right<=r.right+1&&a.bottom<=r.bottom+1}}""");assert x['tail'] and x['actions']==1 and x['inside'],x;result['largeNoMeta']=x
 # Standard no-tag fixture: 9->10 points must not split filter and view controls.
 fixture();p.evaluate("state.entries.forEach(e=>e.tags=[]);archiveReturn=null;renderHome();hrSession19={start:Date.now()-14000,points:Array(9).fill({}),entryId:null};refreshCapsule41()")
 result['chipsNoTags']=[]
 for n in [9,10,100,1000,10000]:
  p.evaluate('n=>{hrSession19.points.length=n;refreshCapsule41()}',n);p.wait_for_timeout(40);x=p.evaluate("""()=>{let a=app.querySelector('#activeHrCapsule41').getBoundingClientRect(),g=app.querySelector('.filter-pair-b6 .select-trigger').getBoundingClientRect(),b=app.querySelector('.filter-menu56').getBoundingClientRect();return {chipTop:a.top,groupTop:g.top,groupWidth:g.width,buttonTop:b.top}}""");result['chipsNoTags'].append(dict(n=n,**x));assert abs(x['groupTop']-x['buttonTop'])<3,x
 assert abs(result['chipsNoTags'][0]['groupTop']-result['chipsNoTags'][1]['groupTop'])<3
 p.screenshot(path=str(out/'chips-no-tags.png'))
 p.evaluate("hrSession19=null;refreshCapsule41()")
 assert p.locator('.filter-pair-b6').count()==0
 p.close();b.close()
result['errors']=errors;print(json.dumps(result,ensure_ascii=False,indent=2));assert not errors,errors
