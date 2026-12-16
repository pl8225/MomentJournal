"""B4 actual browser geometry, local picker, settings and date formatting; synthetic data only."""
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
 fixture();p.evaluate("openEntry('r0')");p.wait_for_timeout(150)
 result['sticky']=[]
 for mode in ['sticky-smart','sticky-top','sticky-bottom','above','below']:
  p.evaluate("m=>{state.settings.toolbarPosition=m;state.settings.animations=true;state.settings.pageAnim32=false;applyTheme();editor();scrollTo(0,0);window.originalContext=app.querySelector('.compact-context')}",mode);p.wait_for_timeout(140)
  rows=[]
  for y in [0,145,180,220,260,400,900,400,220,145,0]:
   p.evaluate('y=>scrollTo(0,y)',y);p.wait_for_timeout(48)
   rows.append(p.evaluate('''()=>{let c=app.querySelector('.compact-context'),h=app.querySelector('.editbar'),d=app.querySelector('.dock46'),r=c.getBoundingClientRect();return {y:scrollY,top:r.top,bottom:r.bottom,h:r.height,header:h.getBoundingClientRect().bottom,dock:d?.getBoundingClientRect().top,dockBottom:d?.getBoundingClientRect().bottom,doc:document.documentElement.scrollHeight,active:c.hasAttribute('data-sticky-active-b4'),fade:c.querySelectorAll('[data-context-fading-b4]').length,inert:c.querySelectorAll('[inert]').length,same:c===originalContext,summary:!!app.querySelector('.context-sticky-b4')}}'''))
   if mode=='sticky-smart' and y==220 and not (out/'context-mid.png').exists():p.screenshot(path=str(out/'context-mid.png'))
  assert all(x['same'] and not x['summary'] for x in rows),rows
  assert max(x['doc'] for x in rows)-min(x['doc'] for x in rows)<=2,rows
  assert min(x['h'] for x in rows)<rows[0]['h']-10 and abs(rows[0]['h']-rows[-1]['h'])<2 and rows[-1]['inert']==0,rows
  assert any(x['fade']>0 for x in rows) and any(x['inert']>0 for x in rows),rows
  if mode=='sticky-top':assert all(x['top']>=x['dockBottom']-1 for x in rows if x['active']),rows
  if mode=='sticky-smart':assert all(x['dock']>=x['bottom']-1 for x in rows if x['active']),rows
  result['sticky'].append(dict(mode=mode,rows=rows))
 p.evaluate("state.settings.contextFadeTrial06=false;scrollTo(0,220);scheduleDock46()");p.wait_for_timeout(100);assert p.locator('[data-context-fading-b4]').count()==0
 p.evaluate("state.settings.contextFadeTrial06=true;state.settings.animations=false;scheduleDock46()");p.wait_for_timeout(100);assert p.locator('[data-context-fading-b4]').count()==0
 p.evaluate("state.settings.contextStickyB4=false;scheduleDock46()");p.wait_for_timeout(100);assert p.locator('.context-space-trial06').count()==0
 fixture(mode='grid');p.evaluate("state.settings.gridOwnSpacingTrial06=true;state.settings.gridPadTrial06=9;state.settings.gridGapXTrial06=7;state.settings.gridGapYTrial06=19;applyTheme();renderHome()");p.wait_for_timeout(150)
 result['grid']=p.evaluate('''()=>{let g=app.querySelector('.grid-section-trial01'),c=g.querySelector('.grid-card-trial01');return {gapX:getComputedStyle(g).columnGap,gapY:getComputedStyle(g).rowGap,pad:state.settings.gridPadTrial06,oldPad:state.settings.cardPad54,actualPad:getComputedStyle(c).paddingLeft,weekday:[...c.querySelectorAll('.date-unit-b4')].map(e=>[e.textContent,getComputedStyle(e).whiteSpace])}}''');assert result['grid']['gapX']=='7px' and result['grid']['gapY']=='19px' and any(x[1]=='nowrap' for x in result['grid']['weekday']),result['grid']
 p.screenshot(path=str(out/'grid.png'))
 # Search only within a group menu; typing must not rebuild the archive.
 p.evaluate("window.listBefore=app.querySelector('#entries')");p.locator('.select-shell:has(#groupFilter) .select-trigger').click();p.wait_for_timeout(100)
 search=p.locator('.select-pop input[type=search]');assert search.count()==1 and not search.evaluate('e=>e===document.activeElement')
 search.fill('BETA');assert p.locator('.select-pop .select-opt:visible').count()==1
 assert p.evaluate("app.querySelector('#entries')===listBefore")
 search.fill('no-such-group');assert p.locator('.select-empty-trial06').is_visible();search.fill('beta');p.set_viewport_size({'width':393,'height':510});p.wait_for_timeout(120);assert search.is_visible();p.locator('.select-pop .select-opt:visible').click();assert p.evaluate("groupFilter==='g:Beta group'");p.set_viewport_size({'width':393,'height':852})
 p.locator('.select-shell:has(#groupFilter) .select-trigger').click();assert p.locator('.select-pop input').input_value()=='';p.evaluate('closeSelect()');result['search']='pass'
 fixture();p.evaluate("state.settings.animations=true;scrollTo(0,700)");p.wait_for_timeout(70);p.locator('.nav [data-act=home]').first.click(force=True);p.wait_for_timeout(55);mid=p.evaluate('scrollY');p.wait_for_timeout(500);end=p.evaluate('scrollY');assert 0<mid<700 and end==0,(mid,end);result['scrollTop']=[mid,end]
 p.evaluate("go('settings');let g=groups55.find(g=>g.nodes.length>10);openSettings55(g.sec,g.id)");p.wait_for_timeout(150);p.evaluate('scrollTo(0,500)');p.wait_for_timeout(120)
 result['settingsSticky']=p.evaluate('''()=>{let d=sh55.querySelector('.settings-detail55'),r=d.getBoundingClientRect();return {pos:getComputedStyle(d).position,top:r.top,height:r.height,scroll:scrollY,bg:getComputedStyle(d).backgroundColor}}''');assert result['settingsSticky']['pos']=='sticky',result['settingsSticky']
 fixture();result['capsule']=[]
 for pos in ['top','chips','module','float']:
  p.evaluate('''pos=>{state.settings.hrCap41=true;state.settings.hrCapPosition41=pos;state.settings.hrCapDisplay41='both';state.settings.hrCapLabel41=true;state.settings.hrCapSize41='large';state.settings.capsuleFitA3='auto';hrSession19={start:Date.now()-123400,points:[],entryId:null};refreshCapsule41()}''',pos);p.wait_for_timeout(110)
  x=p.evaluate('''()=>{let b=app.querySelector('#activeHrCapsule41'),r=b.getBoundingClientRect(),t=b.querySelector('.hr-cap-text41');return {pos:b.dataset.position,count:app.querySelectorAll('#activeHrCapsule41').length,left:r.left,right:r.right,width:innerWidth,text:t.textContent,overflow:t.scrollWidth>t.clientWidth+2,own:!!b.closest('.hr-own-line'),float:b.dataset.float==='true'}}''');assert x['count']==1 and not x['overflow'] and x['pos']==pos and x['left']>=-2 and x['right']<=x['width']+2,x;result['capsule'].append(x)
 p.evaluate('hrSession19=null;refreshCapsule41()');assert p.locator('#activeHrCapsule41').count()==0 and p.locator('.hr-own-line:empty').count()==0
 # Compare exact display output and formatter work on the same dates, all supported languages.
 result['dateBench']={}
 for label,w in [('v43',baseline),('v44',www)]:
  q=load(w);x=q.evaluate('''()=>{let values=[],samples=[];for(let l of ['zh-CN','zh-TW','en','ja']){state.settings.language=l;state.settings.homeDateFormat='YYYY年MM月DD日 · dddd / ddd';for(let i=1;i<=14;i++)values.push(displayDay('2026-12-'+String(i).padStart(2,'0'),'home'))}state.settings.language='zh-CN';for(let j=0;j<3;j++){let t=performance.now();for(let i=0;i<500;i++)displayDay('2026-12-'+String(i%28+1).padStart(2,'0'),'home');samples.push(performance.now()-t)}return {values,samples}}''');result['dateBench'][label]=x;q.close()
 assert result['dateBench']['v43']['values']==result['dateBench']['v44']['values']
 result['scrollProbe']={}
 for label,w in [('v43',baseline),('v44',www)]:
  q=load(w);q.evaluate("""()=>{let d=day(),t=Date.now();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:false,contextStickyB4:false,bodySticky47:true,toolbarPosition:'sticky-smart',workLayout49:'independent'},entries:[{id:'r',title:'合成记录',date:d,updated:t,created:t,body:Array.from({length:100},(_,i)=>'测试正文 '+i).join('\\n'),tags:[],group:'测试'}]});applyTheme();go('home');openEntry('r')}""");q.wait_for_timeout(180)
  result['scrollProbe'][label]=q.evaluate("""async()=>{const old=measureDock46;let count=0;measureDock46=function(){count++;return old.apply(this,arguments)};let t=performance.now();for(let i=0;i<20;i++)window.dispatchEvent(new Event('scroll'));const burstSync=performance.now()-t,burstCalls=count;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const burstTotal=count;count=0;const times=[];await new Promise(r=>{let prev=0,i=0;function tick(now){if(prev)times.push(now-prev);prev=now;window.scrollTo(0,(i%15)*95);if(++i<45)requestAnimationFrame(tick);else r()}requestAnimationFrame(tick)});measureDock46=old;return {burstSync,burstCalls,burstTotal,scrollMeasureCalls:count,frameIntervals:times}}""");q.close()
 p.close();b.close()
result['errors']=errors;print(json.dumps(result,ensure_ascii=False,indent=2));assert not errors,errors
