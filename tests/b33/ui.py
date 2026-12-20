"""V87 desktop mobile-viewport checks; synthetic records and mock bridge only."""
import sys,os,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'b31'))
from browser85 import *
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p,e=boot(b);wait=p.wait_for_timeout
 def ck(n,expr):
  assert not errors,errors
  val=e(expr) if isinstance(expr,str) else expr
  assert val,n
  passed.append(n);print('PASS',n,flush=True)
 cdp=p.context.new_cdp_session(p)
 def swipe(sel,dx=120):
  loc=p.locator(sel).first;loc.scroll_into_view_if_needed();r=loc.bounding_box();assert r,r
  x=r['x']+r['width']*.45;y=r['y']+min(18,r['height']/2)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
  for i in range(1,7):
   cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx*i/6,'y':y}]});wait(12)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});wait(100)
 ck('V87 default G and V85 recommendations retained',"MJ_BUILD_CODE===87&&state.settings.selectStyle87==='G'&&state.settings.selectSize87===24&&Object.keys(recommended85).length===26")
 e("go('settings');openSettings55('motion','selection87')");wait(300)
 print("DIY DEBUG",e("""[detail55,settingsAnchor,groups55.map(g=>g.id),app.querySelector("[data-preview-select87]")?.outerHTML,app.innerHTML.includes("selectStyle87")]"""),flush=True)
 ck('DIY mounted',"!!app.querySelector('[data-preview-select87]')&&app.innerHTML.includes('selectStyle87')")
 for s in 'ABEFG':
  e("s=>{state.settings.selectStyle87=s;applyTheme()}",s)
  ck('style '+s,"document.documentElement.dataset.selectStyle87===state.settings.selectStyle87&&getComputedStyle(app.querySelector('.select-demo-check87'),'::after').maskImage.includes('data:image')")
 ck('no duplicate changelog route',"!settingsIndex63.some(x=>x[1]==='changes78')&&!groups55.some(g=>g.id==='changes78')")
 e("openSettings55('about','about')");wait(200)
 ck('About changelog and feedback icon',"!!app.querySelector('[data-act=mj22changelog]')&&!!paths.feedback87")
 e("go('home');newDialog();window.seed87=JSON.parse(JSON.stringify(current()));go('home');state.trash=[1,2,3].map(i=>({entry:{...seed87,id:'trash87-'+i,title:'Synthetic '+i},deleted:Date.now()-i}));trashDialog19()")
 wait(300);print('trash',e("[overlay.childElementCount,overlay.querySelectorAll('[data-select-item87]').length]"),flush=True)
 swipe('[data-id87="trash87-1"]')
 ck('trash actual touch swipe selects',"modalSelection87.get(selectionModal87()).ids.has('trash87-1')")
 p.locator('[data-id87="trash87-2"] .modal-select-check87').click();wait(300)
 ck('trash subsequent tap selects',"modalSelection87.get(selectionModal87()).ids.size===2")
 swipe('[data-id87="trash87-1"]',-120)
 ck('trash reverse swipe deselects',"!modalSelection87.get(selectionModal87()).ids.has('trash87-1')")
 p.locator('[data-batch87=restore]').click();wait(150)
 print("RESTORE DEBUG",e("[state.trash.length,!!confirmActive68,overlay.textContent.slice(0,500),selectionModal87()?.outerHTML.slice(-1500)]"),flush=True)
 ck('restore confirmation no early mutation',"state.trash.length===3&&!!confirmActive68")
 print('confirm buttons',e("[...overlay.querySelectorAll('button')].slice(-6).map(b=>[b.textContent,b.outerHTML.slice(0,180)])"),flush=True)
 e("overlay.querySelector('[data-confirm68=yes]').click()");wait(250)
 ck('restore only selected',"state.trash.length===2&&state.entries.some(x=>x.id==='trash87-2')&&!state.entries.some(x=>x.id==='trash87-1')")
 swipe('[data-id87="trash87-1"]');p.locator('[data-batch87=delete]').click();wait(120);e("overlay.querySelector('[data-confirm68=yes]').click()");wait(200)
 ck('purge only selected',"state.trash.length===1&&state.trash[0].entry.id==='trash87-3'")
 e("closeModal();state.hrRecords=[1,2,3].map(i=>({id:'hr87-'+i,entryId:seed87.id,start:Date.now()-i*100000,end:Date.now()-i*100000+60000,device:'Synthetic',points:[{t:Date.now()-i*100000,bpm:75}]}));hrArchive19()");wait(200)
 print('heart cards',e("[...overlay.querySelectorAll('[data-select-item87]')].map(c=>c.dataset.id87)"),flush=True)
 swipe('[data-id87="hr87-2"]');ck('HR actual touch swipe selects',"modalSelection87.get(selectionModal87()).ids.has('hr87-2')")
 p.locator('[data-batch87=delete]').click();wait(100);e("overlay.querySelector('[data-confirm68=yes]').click()");wait(200)
 ck('HR selected only removed',"state.hrRecords.length===2&&!state.hrRecords.some(x=>x.id==='hr87-2')")
 e("closeModal();go('home');state.settings.hrCap41=true;hrSession19={id:'live87',entryId:seed87.id,start:Date.now(),points:[]};refreshCapsule41()");wait(200)
 ck('active capsule mounted',"!!app.querySelector('#activeHrCapsule41')")
 e("window.cap87=app.querySelector('#activeHrCapsule41');refreshCapsule41();refreshCapsule41()")
 ck('capsule local update retains DOM',"cap87===app.querySelector('#activeHrCapsule41')&&capLayout87.node===cap87")
 e("go('settings');go('home')");wait(250)
 ck('capsule after navigation',"!!app.querySelector('#activeHrCapsule41')&&hrSession19.id==='live87'")
 e("hrSession19=null;refreshCapsule41()")
 ck('capsule removed on stop',"!app.querySelector('#activeHrCapsule41')")
 e("window.fake87={format:'MomentJournalEncrypted',version:1,kdf:'PBKDF2-SHA256',iterations:rounds21,cipher:'AES-256-GCM',salt:b6421(new Uint8Array(16)),iv:b6421(new Uint8Array(12)),data:b6421(new Uint8Array(40))};MJStore253.setItem(MJ22_AUTO,JSON.stringify({at:1780000000000,data:JSON.stringify(fake87)}));mj22LocalBackup()");wait(160)
 e("checkBackupA4('mj25local:checkA4:auto')");wait(100)
 e("window.base87=backupSessionB13.root;window.basic87=document.getElementById('deepCheck71').closest('.modal');document.getElementById('deepCheck71').click()");wait(160)
 ck('deep check retains parent DOM',"base87.isConnected&&basic87.isConnected&&!!overlay.querySelector('#pass21')&&basic87.parentElement.inert")
 e("closeModal()");wait(180)
 ck('deep check close reveals same parent',"basic87.isConnected&&overlay.firstElementChild.querySelector('.modal')===basic87&&!basic87.parentElement.inert")
 ck('no JS errors',not errors)
 Path('evidence/b33/ui.json').write_text(json.dumps(passed,ensure_ascii=False,indent=2));print('TOTAL',len(passed));b.close()
