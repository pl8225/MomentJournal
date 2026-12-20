"""Synthetic offline Chromium: actual modal bounds and navigation frame samples."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, json, sys, os
root=Path(__file__).resolve().parents[1]; www=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
app=(www/'js/app-alpha1.js').read_text(); baseline='--baseline' in sys.argv
res={'baseline':baseline,'cases':[],'errors':[]}
def ck(name,ok,detail):
 res['cases'].append({'name':name,'ok':bool(ok),'detail':detail});(out/'results.json').write_text(json.dumps(res,ensure_ascii=False,indent=2));print(name,ok,detail,flush=True)
 if not baseline:assert ok,(name,detail)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.set_default_timeout(4500);p.on('pageerror',lambda e:res['errors'].append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=app);p.wait_for_timeout(100)
 fixture='''x=>{closeModal();closeSelect();let d=day(),t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:x.motion,settingsMotion56:true,pageAnim32:x.motion,rememberSettings42:true,settingsMode56:'overview',glass41:x.glass,glassRenderB9:'quality',uiZoom:x.zoom,cardView:'normal',sort:'updated',recentEnabled37:false},entries:Array.from({length:55},(_,i)=>({id:'b12-'+i,title:'合成记录超长标题'+ 'ABC长'.repeat(40),date:d,created:t-i*1000,updated:t-i*1000,body:'合成内容',context:{sleep:'示例睡眠备注 '+ '连续长文本'.repeat(80)},vitals:[{id:'v'+i,at:d+'T08:30',hrLow:70,hrHigh:85,note:'长备注'.repeat(30)}]}))});applyTheme();go('home');renderHome();scrollTo(0,0)}'''
 for w,z,g in [(320,100,False),(393,100,True),(393,120,True),(480,70,False)]:
  p.set_viewport_size({'width':w,'height':852});p.evaluate(fixture,dict(zoom=z,glass=g,motion=False));p.wait_for_timeout(100)
  for f in ['html','pdf']:
   p.evaluate("f=>mj22ExportDialog(['b12-0'],null,f)",f);p.locator('details.mj22-details summary').click();p.wait_for_timeout(50)
   m=p.evaluate('''()=>{let m=overlay.querySelector('.modal'),r=m.getBoundingClientRect(),b=document.getElementById('mj22ExportGo').getBoundingClientRect(),l=document.querySelector('#mjB11TocRow>span').getBoundingClientRect(),c=document.getElementById('mjB11Toc').getBoundingClientRect();return {left:r.left,right:r.right,bottom:r.bottom,buttonBottom:b.bottom,buttonTop:b.top,labelWidth:l.width,checkboxWidth:c.width,scroll:m.scrollWidth,client:m.clientWidth,viewport:innerWidth}}''')
   ck(f'export {w}/{z}/{g}/{f}',m['left']>=-1 and m['right']<=w+1 and m['labelWidth']>=70 and m['bottom']<=852+1 and m['buttonBottom']<=min(m['bottom'],852)+1 and m['buttonTop']>=0 and m['scroll']<=m['client']+1,m)
   if w==393 and z==100 and f=='html':p.screenshot(path=str(out/'export-dialog.png'))
   p.evaluate('closeModal()')
  p.evaluate("openEntry('b12-0');scrollTo(0,0)");p.wait_for_timeout(60)
  c=p.evaluate('''()=>{let b=app.querySelector('[data-act="contextedit58:sleep"]'),r=b.getBoundingClientRect(),t=b.querySelector('span').getBoundingClientRect(),card=b.closest('.compact-context').getBoundingClientRect();return {right:r.right,textRight:t.right,cardRight:card.right,scroll:b.scrollWidth,client:b.clientWidth}}''');ck(f'context chip {w}/{z}',c['right']<=c['cardRight']+1 and c['textRight']<=c['right']+1,c)
  p.evaluate("actions('contextedit58:sleep')");p.wait_for_timeout(60);m=p.evaluate('''()=>{let m=overlay.querySelector('.modal'),r=m.getBoundingClientRect(),i=document.getElementById('context58'),b=i.getBoundingClientRect();return {left:r.left,right:r.right,bottom:r.bottom,inputRight:b.right,tag:i.tagName,value:i.value.length}}''');ck(f'context modal {w}/{z}',m['left']>=-1 and m['right']<=w+1 and m['inputRight']<=m['right']+1 and m['tag']=='TEXTAREA',m)
  if w==393 and z==100:p.screenshot(path=str(out/'context-dialog.png'))
  if not baseline:
   p.locator('#context58').fill('测试换行\n第二行');p.locator('[data-act="contextsave58:sleep"]').click();ck('context save',p.evaluate("current().context.sleep==='测试换行\\n第二行'"),None)
  p.evaluate("closeModal();go('home')")
 p.set_viewport_size({'width':393,'height':852})
 for g,motion in [(False,False),(False,True),(True,True)]:
  p.evaluate(fixture,dict(zoom=100,glass=g,motion=motion));p.wait_for_timeout(300)
  p.evaluate("go('settings');openSettings55('appearance','interface');scrollTo({top:450,behavior:'instant'})");p.wait_for_timeout(350)
  before=p.evaluate('scrollY');p.locator('.nav [data-act=calendar]').tap();p.wait_for_timeout(350)
  p.evaluate('''()=>{window.b12Frames=[];document.addEventListener('click',function probe(e){if(!e.target.closest('.nav [data-act=settings]'))return;document.removeEventListener('click',probe,true);let t=performance.now(),i=0;function sample(){b12Frames.push({y:scrollY,view,t:performance.now()-t});if(++i<8)requestAnimationFrame(sample)}requestAnimationFrame(sample)},true)}''')
  p.locator('.nav [data-act=settings]').tap();p.wait_for_function('b12Frames.length>=8');frames=p.evaluate('b12Frames');ck(f'settings first frame {g}/{motion}',before>0 and all(f['view']=='settings' and abs(f['y']-before)<4 for f in frames),dict(before=before,frames=frames))
  p.locator('.nav [data-act=home]').tap();p.wait_for_timeout(250);p.evaluate('scrollTo(0,1000)');p.wait_for_timeout(100);before=p.evaluate('scrollY');p.locator('.nav [data-act=calendar]').tap();p.wait_for_timeout(250);p.locator('.nav [data-act=home]').tap();p.wait_for_timeout(250);after=p.evaluate('scrollY');ck(f'home remembered {g}/{motion}',abs(before-after)<3,dict(before=before,after=after))
  p.locator('.nav [data-act=home]').tap();p.wait_for_timeout(550);ck('repeat home scroll top',p.evaluate('scrollY<2'),p.evaluate('scrollY'))
 if not baseline:
  p.evaluate("go('settings');openSettings55('data','backup')");p.wait_for_timeout(150);m=p.evaluate("()=>{let b=app.querySelector('.backup-overview-b12');return {visible:!!b?.getClientRects().length,text:b?.innerText,entries:state.entries.length}}")
  ck('data overview real count',m['visible'] and str(m['entries']) in m['text'],m);p.screenshot(path=str(out/'data-center.png'));p.locator('[data-act=backup]').first.click();ck('existing full backup route',p.locator('#mj22BackupGo').count()==1,None);p.evaluate('closeModal()');p.locator('[data-act=exportall]').first.click();ck('existing record export route',p.locator('#mj22ExportGo').count()==1,None);p.evaluate('closeModal()')
  m=p.evaluate('''async()=>{let d=mj22Partial(state.entries.slice(0,1),[],['meta','body','vitals']),o=await mj22Envelope('records',d),compact=exFullHTMLB11(o,true,exOptionsB11({layout:'compact',font:20,leading:1.8})),full=exFullHTMLB11(o,true,exOptionsB11({layout:'full'}));let t=document.createElement('template');t.innerHTML=compact;let a=[...t.content.querySelectorAll('.mj-ex-table th')].map(n=>n.textContent);let raw=await mj22ReadFile(new File([compact],'test.html'));return {compactHeaders:a,fullIncludes:full.includes('SpO₂ (%)'),same:JSON.stringify(raw.data)===JSON.stringify(o.data),font:compact.includes('font-size:20px;line-height:1.8'),time:compact.includes(' 08:30')}}''');ck('compact columns and payload invariant','SpO₂ (%)' not in m['compactHeaders'] and m['fullIncludes'] and m['same'] and m['font'] and m['time'],m)
  ck('no app errors',not res['errors'],res['errors'])
 b.close()
(out/'results.json').write_text(json.dumps(res,ensure_ascii=False,indent=2))
