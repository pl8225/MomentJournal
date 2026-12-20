"""Initial mount geometry, scroll restoration, settings cache and persistence guard.
Desktop Chromium with native store mock; no physical IME or Android performance claims.
"""
import sys,os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent;www=Path(sys.argv[1]);strict='--strict' in sys.argv
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
res={'geometry':[],'errors':[]}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':411,'height':868},is_mobile=True,has_touch=True,device_scale_factor=2.625,locale='zh-CN');p.on('pageerror',lambda e:res['errors'].append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(250)
 for toolbar in ['sticky-top','sticky-smart','sticky-bottom','above','below']:
  for zoom in [85,115]:
   p.evaluate('''x=>{closeModal();go('home');const t=Date.now(),d=day();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:false,restorePos32:true,rememberTools49:true,defaultEditorMode:'markdown',toolbarPosition:x.toolbar,uiZoom:x.zoom,ctxStartA5:true},entries:[{id:'geo',title:'合成记录',date:d,created:t,updated:t,body:Array.from({length:16},(_,i)=>('第'+i+'行 '+('多行正文用于测试尺寸。'.repeat(i%4+1))+'\\u2028第二段内容').repeat(i%2+1)).join('\\n'),tags:[],group:''}]});pos58={geo:{y:650,context:true}};toolPositions49={geo:60};applyTheme();renderHome();openEntry('geo')}''',dict(toolbar=toolbar,zoom=zoom));p.wait_for_timeout(250)
   info=p.evaluate('''()=>{const rows=[...app.querySelectorAll('.line-input')],bar=app.querySelector('.v12-toolbar');const dims=rows.map(e=>({h:parseFloat(e.style.height),scroll:e.scrollHeight,client:e.clientHeight,width:e.clientWidth}));return {height:dims,scrollY,toolbarX:bar.scrollLeft,toolbarWidth:bar.scrollWidth,toolbarClient:bar.clientWidth,body:current().body,view}}''')
   # Measure the existing reset/read/write algorithm in the final mounted geometry.
   check=p.evaluate('''()=>{const rows=[...app.querySelectorAll('.line-input')],old=rows.map(e=>parseFloat(e.style.height));for(const e of rows)e.style.height='0px';const sizes=rows.map(e=>Math.max(30,e.scrollHeight+2));rows.forEach((e,i)=>e.style.height=old[i]+'px');return {maxDelta:Math.max(...sizes.map((n,i)=>Math.abs(n-old[i]))),rows:rows.length}}''')
   res['geometry'].append(dict(toolbar=toolbar,zoom=zoom,view=info['view'],scroll=info['scrollY'],toolbarX=info['toolbarX'],height=info['height'],maxDelta=check['maxDelta'],rows=check['rows']))
   assert info['view']=='editor' and check['rows']==16 and abs(info['scrollY']-650)<3,info
   assert abs(info['toolbarX']-min(60,info['toolbarWidth']-info['toolbarClient']))<3,info
   if strict:assert check['maxDelta']<=1,(toolbar,zoom,check)
 # Settings position capture should happen exactly once for the same departure.
 p.evaluate("go('home');state.settings.rememberSettings42=true;go('settings');openSettings55('appearance','bottom')");p.wait_for_timeout(500)
 p.evaluate('''()=>{window.settingsBefore=app.querySelector('.settings-shell');window.settingsWrites=[];const old=MJStore253.setItem;MJStore253.setItem=function(k,v){settingsWrites.push(k);return old.call(this,k,v)}}''')
 p.evaluate("go('home')");p.wait_for_timeout(180);writes=p.evaluate("settingsWrites.filter(k=>k==='momentJournal.settingsPosition42').length")
 p.evaluate("go('settings')");p.wait_for_timeout(300);state=p.evaluate('({detail:detail55,reused:settingsBefore===app.querySelector(".settings-shell")})')
 res['settings']={'positionWrites':writes,**state}
 assert state['detail']=='bottom' and state['reused'],state
 if strict:assert writes==1,writes
 # A failed mandatory write on editor exit remains pending and can be retried.
 p.evaluate("go('home');openEntry('geo');updateField('title','合成保存重试');window.prevWrite=MJStore253.setItem;MJStore253.setItem=function(k,v){if(k==='momentJournal.v1')throw Error('simulated write failure');return prevWrite.call(this,k,v)};go('home')")
 failure=p.evaluate("({pending:writePending58,dirty:saved58Dirty,view})");p.evaluate("MJStore253.setItem=prevWrite;flushWrite58()")
 recovered=p.evaluate("({pending:writePending58,title:JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.find(e=>e.id==='geo').title})")
 res['writeFailure']={'failure':failure,'recovered':recovered}
 assert failure['pending'] and failure['dirty'] and recovered=={'pending':False,'title':'合成保存重试'},res['writeFailure']
 b.close()
print(json.dumps(res,ensure_ascii=False,indent=2));assert not res['errors'],res['errors']
