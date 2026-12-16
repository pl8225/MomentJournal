from playwright.sync_api import sync_playwright
from pathlib import Path
import json
p=Path(__file__).resolve().parent.parent/'www'
mock='''Object.defineProperty(window,'localStorage',{value:{length:0,key:()=>null,getItem:()=>null}});window.MJAndroidNative=true;window.MJDataNative={backupFolderInfo:async()=>({available:true,name:'TestBackups'}),listFolderBackups:async()=>({rows:[]}),writeFolderBackup:async({content})=>{window.savedFolder=content;return {id:'test',name:'test'}},chooseBackupFolder:async()=>({available:true}),exportFile:async()=>({cancelled:false})};window.MJSecurityNative={addListener:async()=>({}),appearance:async()=>{},protectRecents:async()=>{},safeInsets:async()=>({top:24,bottom:0}),available:async()=>({available:true}),authenticate:async()=>({verified:true})};let disk=new Map();const ok=v=>JSON.stringify({ok:true,value:v});window.MJEncryptedStore253={initialize:()=>ok(true),getItem:k=>ok(disk.get(k)??null),setItem:(k,v)=>{disk.set(k,v);return ok(true)},removeItem:k=>{disk.delete(k);return ok(true)},beginJournalSession68:()=>{window.mockSeq68=0;return ok('test-session')},commitJournal68:(session,seq,expected,queued,next)=>{if(session!=='test-session'||Number(seq)<=window.mockSeq68)return ok('stale');window.mockSeq68=Number(seq);const k='momentJournal.v1',cur=disk.get(k)??null;if(cur!==expected&&(queued===null||cur!==queued))return ok('conflict');disk.set(k,next);return ok('committed')},compareAndSetBatch68:raw=>{const rows=JSON.parse(raw);if(new Set(rows.map(r=>r.key)).size!==rows.length||rows.some(r=>(disk.get(r.key)??null)!==r.expected))return JSON.stringify({ok:false});for(const r of rows)disk.set(r.key,r.next);return ok(true)},listKeys:()=>ok([...disk.keys()]),integrity:()=>ok(true),listBackups:()=>ok([])};'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,device_scale_factor=2,locale='zh-CN')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 import re;html=(p/'index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^"]+"></script>','',html);page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_timeout(500);print('BOOT',errors,page.locator('#app').inner_text()[:160]);assert not errors
 page.evaluate("go('settings')");page.wait_for_timeout(250);print('groups',page.evaluate('groups55.map(g=>g.id)'));assert not errors
 page.evaluate("openSettings55('data','security')");print('SEC',page.locator('#app').inner_text()[-600:]);assert page.locator('#bio252').count()==1;assert page.locator('#bio252').is_visible();assert page.evaluate("groups55.find(g=>g.id==='security').nodes.some(n=>n.querySelector('#bio252'))")
 page.evaluate("field55.value='面容';search55()");print('SEARCH FACE',page.locator('.settings-results38').inner_text());assert '生物识别' in page.locator('.settings-results38').inner_text()
 page.evaluate("field55.value='富文本';search55()");print('SEARCH OPTION',page.locator('.settings-results38').inner_text());assert '默认编辑模式' in page.locator('.settings-results38').inner_text()
 page.evaluate("openSettings55('appearance','bottom')");assert page.locator('[data-pref49=navHeightA2]').is_visible();page.evaluate("let x=document.querySelector('[data-pref49=navHeightA2]');x.value='66';x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))");print('NAV',page.evaluate("state.settings.navHeightA2"));assert page.evaluate('state.settings.navHeightA2')==66;assert page.evaluate("document.querySelector('[data-pref49=navHeightA2]').closest('.pref32').hasAttribute('data-dirty49')")
 page.evaluate("openSettings55('editor','homeMulti57')");assert page.locator('.a2-order').count()>=10;assert page.locator('.a2-order').first.is_visible();page.evaluate("openSettings55('editor','editing')");assert page.locator('.pref32:has([data-pref49=editorLocateA2])').is_visible()
 page.evaluate("openSettings55('data','backup')");assert page.locator('#folderStatusA2').is_visible();page.wait_for_timeout(100);print('FOLDER',page.locator('#folderStatusA2').inner_text());assert page.evaluate('folderWriteA2(true)');assert page.evaluate("JSON.parse(window.savedFolder).exportType")=='full-backup'
 page.evaluate("go('home');openTrend18();bleHistory18=[{t:Date.now()-3000,v:70},{t:Date.now()-1000,v:74}];updateTrend18();chartZoom19='large';updateTrend18();zoom21(document.getElementById('bleChart18'),0)");print('HR',page.evaluate('chartZoom19'));assert page.evaluate('chartZoom19')=='small';page.evaluate("extraActions('hrarchive19')");assert page.locator('.record-list19').count();page.evaluate('closeModal()');assert page.locator('#recordToggle19').count();print('ERRORS',errors);assert not errors
 # New regression checks. Use synthetic entries only.
 page.on('dialog',lambda d:d.dismiss())
 page.evaluate("go('settings');field55.value='应用锁';search55()")
 assert '应用锁' in page.locator('.settings-results38').inner_text()
 page.evaluate("field55.value='跟随';search55()")
 hit=page.locator('.settings-hit38').first
 if hit.count(): assert hit.locator('span').first.bounding_box()['width']>100
 page.evaluate("openSettings55('editor','rowlayoutA3')")
 assert page.locator('[data-pref49=gripA3]').count()==1
 page.evaluate("state.settings.gripA3='9';state.settings.rowMinA3=70;state.settings.rowBarLabelA3='icon';save();applyTheme();go('home');create();document.activeElement.blur()")
 assert page.locator('.grip-dots33').first.locator('i').count()==9
 page.evaluate("toggleRow34(0)")
 assert page.locator('.selection-bar34').is_visible()
 assert page.locator('.selection-actions34 [data-rowop34]').count()==4
 page.evaluate("rowOp34('all');rowOp34('all')")
 assert page.evaluate('rowSelected34.size')==0
 assert page.evaluate('rowMode34')
 page.evaluate("go('home');multi32=true;renderHome();extraActions('selectall32')")
 assert page.evaluate('chosen32.size')==1
 page.evaluate("extraActions('selectall32')")
 assert page.evaluate('chosen32.size')==0
 assert page.evaluate('multi32')
 page.evaluate("multi32=false;renderHome();openTrend18();bleHistory18=[{t:Date.now()-3000,v:70},{t:Date.now()-1000,v:74}];updateTrend18();chartZoom19='small';frozenChart49=null;chartSelected19=null;zoom21(document.getElementById('bleChart18'),100)")
 assert page.evaluate('chartZoom19')=='large'
 page.evaluate("zoom21(document.getElementById('bleChart18'),100)")
 assert page.evaluate('chartZoom19')=='small' and page.evaluate('frozenChart49===null')
 page.evaluate("closeModal();go('settings');openSettings55('data','backup');window.MJDataNative.listFolderBackups=async()=>({rows:[{id:'file1',name:'MomentJournal-backup-test.json',size:1024,at:1760000000000}]});window.MJDataNative.readFolderBackup=async()=>({content:JSON.stringify({format:'MomentJournalEncrypted'}),sha256:'mock'});folderListA2()")
 page.wait_for_timeout(200)
 assert page.locator('.a3-backup-card').count()==1
 assert '已加密' in page.locator('.a3-backup-card').inner_text()
 page.evaluate("let f=document.getElementById('backupFilterA3');f.value='plain';f.dispatchEvent(new Event('change',{bubbles:true}))")
 assert page.locator('.a3-backup-card').count()==0
 page.evaluate("closeModal();go('settings');openSettings55('editor','rowlayoutA3')")
 for z in [70,100,140]:
  page.evaluate(f"state.settings.uiZoom={z};applyTheme();applyInsetsA2({{top:24,bottom:16}})")
  page.wait_for_timeout(80)
  assert page.evaluate("Math.abs(parseFloat(document.documentElement.style.getPropertyValue('--safeTopA2'))*state.settings.uiZoom/100-24)<1")
  assert page.locator('[data-pref49=gripA3]').count()==1
 assert page.evaluate("sanitize(JSON.parse(JSON.stringify(state))).settings.gripA3")=='9'
 print('PASS Alpha 3: search layout, row DIY, row/home all toggle, double tap, folder list/filter, zoom inset and config round trip',errors)
 assert not errors
 b.close()
