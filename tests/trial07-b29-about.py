"""B28 synthetic Chromium verification, native data bridge mocked; no real user data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, json
root=Path.cwd(); dest=root/'evidence/b29/about';dest.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(150);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)
 ck('version','MJ_BUILD_CODE===83')
 ev("window.MJDataNative.openExternal=async({url})=>{window.lastExternal82=url};go('settings');openSettings55('about','about')");wait(150)
 ck('approved layout order',"[...app.querySelector('.mj22-brand').parentElement.children].filter(n=>!n.hasAttribute('data-hide55')).map(n=>n.className).join('|').includes('about82-intro')&&app.querySelector('.about82-intro').nextElementSibling.matches('.about82-links')&&app.querySelector('.about82-links').nextElementSibling.matches('.about82-project')")
 ck('offline actual avatar',"(()=>{let i=app.querySelector('.developer82 img');return i.complete&&i.naturalWidth===256&&i.naturalHeight===256&&i.src.startsWith('data:image/webp;base64,')&&getComputedStyle(i).borderRadius==='50%'})()")
 for a,url in [('mj22github','https://github.com/pl8225/MomentJournal'),('social78:x','https://x.com/pl8225_'),('social78:telegram','https://t.me/pl8225')]:
  ev('a=>app.querySelector(`[data-act="${a}"]`).click()',a);wait(30);assert ev('u=>window.lastExternal82===u',url),(a,url,ev('window.lastExternal82'));checks.append(a);print('PASS',a,flush=True)
 for lang in ['zh-CN','zh-TW','en','ja']:
  for zoom in [70,100,140]:
   ev('([l,z])=>{state.settings.language=l;state.settings.uiZoom=z;state.settings.theme=z===70?"light":"dark";settingsCacheA5=null;detail55="";applyTheme();go("settings");openSettings55("about","about")}',[lang,zoom]);wait(60)
   print("GEOM",lang,zoom,ev("(()=>{let i=app.querySelector('.developer82 img'),x=i.getBoundingClientRect();return [x.width,x.height,document.documentElement.scrollWidth,innerWidth,app.querySelector('.about82-caption').textContent,tr('开发者'),uiLocale()]})()"),flush=True)
   ck('about geometry '+lang+' '+str(zoom),"(()=>{let i=app.querySelector('.developer82 img'),x=i.getBoundingClientRect();return x.width>0&&Math.abs(x.width-x.height)<1&&document.documentElement.scrollWidth<=innerWidth+2&&app.querySelector('.about82-caption').textContent===tr('开发者')})()")
 ev("state.settings.language='zh-CN';state.settings.uiZoom=100;state.settings.theme='dark';settingsCacheA5=null;applyTheme();go('settings');openSettings55('about','about')");wait(100);p.screenshot(path=str(dest/'about-preview.png'),full_page=True)
 for a,txt in [('mj22privacy','SQLite'),('licenses82','MIT'),('feedback82','Telegram'),('support82','暂未开放')]:
  ev('a=>app.querySelector(`[data-act="${a}"]`).click()',a);wait(70);assert ev('t=>overlay.querySelector(".modal").textContent.includes(t)',txt),(a,txt);checks.append(a);print('PASS',a,flush=True);ev('closeModal()');wait(30)
 # Construct a legacy sparse full snapshot; do not count defaults synthesized by sanitize.
 ev('''async()=>{go('home');state.settings.theme='dark';state.settings.boldStrength78=100;state.settings.readerMetaStyle79='a';state.settings.screenSecure=false;save();flushWrite58();let snap=mj22Snapshot();snap.state.settings={boldStrength78:160,theme:'light',screenSecure:true,readerMetaStyle79:'invalid',unknown82:1};snap.preferences={quick:{fav:['appearance'],recent:['foreign']},export:'json',reading:{foreign:10},ble:{id:'foreign'}};window.fixture82=snap;window.full82=await mj22Decode(await mj22Envelope('full-backup',snap));}''')
 ck('raw field count not defaults',"full82.settingCount82===3&&full82.portableKeys82.length===2&&full82.portableKeys82.includes('theme')&&!full82.portableKeys82.includes('screenSecure')")
 ck('legacy count',"async()=>{let x=await mj22Decode(fixture82.state);return x.settingCount82===3&&x.full&&!x.verified}")
 ck('normal current full count',"async()=>{let x=mj22Snapshot(),i=await mj22Decode(await mj22Envelope('full-backup',x));return i.settingCount82===Object.keys(x.state.settings).filter(k=>cfgValueOk(k,x.state.settings[k],defaults().settings)&&Object.hasOwn(defaults().settings,k)).length}")
 ev("mj22ImportPreview(full82,'fixture.json')");wait(100)
 ck('full row actual count and default unchecked',"[...overlay.querySelectorAll('.mj22-summary>div')].some(n=>n.firstElementChild.textContent==='设置项'&&n.lastElementChild.textContent==='3')&&!document.querySelector('#restorePrefs82').checked&&document.querySelector('#mj22Mode').value==='merge'")
 ev("document.querySelector('#restorePrefs82').click()");ck('opt-in explanatory hint',"document.querySelector('#mj22ModeHint').textContent.includes('同时恢复')")
 ev("let s=document.querySelector('#mj22Mode');s.value='replace';s.dispatchEvent(new Event('change')); ");ck('replace hides checkbox',"document.querySelector('#restorePrefsRow82').hidden")
 ev("let s=document.querySelector('#mj22Mode');s.value='merge';s.dispatchEvent(new Event('change')); ");ck('merge retains deliberate choice',"!document.querySelector('#restorePrefsRow82').hidden&&document.querySelector('#restorePrefs82').checked")
 p.screenshot(path=str(dest/'import-preview.png'),full_page=False)
 # Execute actual confirm handler against simulated native transaction, verify local existing record survives.
 ev("window.localIds82=state.entries.map(e=>e.id);window.localReader82=state.settings.readerMetaStyle79;document.querySelector('#mj22ImportGo').click()");wait(350)
 ck('commit persisted portable preferences and kept records/security',"(()=>{let d=JSON.parse(MJStore253.getItem('momentJournal.v1'));return d.settings.theme==='light'&&d.settings.boldStrength78===160&&d.settings.readerMetaStyle79===localReader82&&d.settings.screenSecure===false&&localIds82.every(id=>d.entries.some(e=>e.id===id))&&mj22Format()==='json'&&!quickData55.recent.includes('foreign')})()")
 ck('safety snapshot exists',"!!MJStore253.getItem(MJ22_SAFE)")
 ev("state.settings.theme='dark';state.settings.boldStrength78=110;save();flushWrite58();mj22ImportPreview(full82,'default.json');document.querySelector('#mj22ImportGo').click()");wait(300)
 ck('default merge keeps local',"state.settings.theme==='dark'&&state.settings.boldStrength78===110")
 ev("mj22ImportPreview(full82,'new.json');let s=document.querySelector('#mj22Mode');s.value='new';s.dispatchEvent(new Event('change'));document.querySelector('#restorePrefs82').click();document.querySelector('#mj22ImportGo').click()");wait(300)
 ck('new-only optional settings',"state.settings.theme==='light'&&state.settings.boldStrength78===160&&localIds82.every(id=>state.entries.some(e=>e.id===id))")
 ev("window.partial82={...full82,full:false};mj22ImportPreview(partial82,'partial.json')");wait(50)
 ck('partial no row or optional setting',"!document.querySelector('#restorePrefs82')&&![...overlay.querySelectorAll('.mj22-summary>div')].some(n=>n.firstElementChild.textContent===tr('设置项'))")
 ev("closeModal();mj22ConfigPreview({config:'prefs',raw:{settings:{boldStrength78:160,unknown82:1,screenSecure:true,readerMetaStyle79:'invalid'}}},'settings.json')");wait(50)
 ck('standalone config actual eligible count',"[...overlay.querySelectorAll('.mj22-summary>div')].some(n=>n.firstElementChild.textContent===tr('设置项')&&n.lastElementChild.textContent==='1')")
 ev("closeModal()")
 # Browser navigation is blocked in this sandbox; the real crypto/Android bridge is not exercised.
 # Verify encrypted dispatch and preview using a mocked completed password/decode callback.
 ev("window.auth82=backupPassword63;backupPassword63=function(purpose,title,raw,finish){window.finish82=finish;modal(title,'<p>mock password step</p>')};mj22Receive({format:'MomentJournalEncrypted'},'encrypted-test.json')")
 ck('encrypted dispatch waits for preview',"typeof finish82==='function'&&!overlay.querySelector('#restorePrefs82')")
 ev("async()=>{await finish82(await mj22Decode(await mj22Envelope('full-backup',fixture82)),()=>{});backupPassword63=auth82}");wait(100)
 ck('post-decryption callback count',"[...overlay.querySelectorAll('.mj22-summary>div')].some(n=>n.firstElementChild.textContent===tr('设置项')&&n.lastElementChild.textContent==='3')&&[...overlay.querySelectorAll('.mj22-summary>div')].some(n=>n.firstElementChild.textContent===tr('文件保护')&&n.lastElementChild.textContent===tr('已解密'))")
 print('ERRORS',errors,flush=True);assert not errors,errors;print('TOTAL',len(checks),flush=True);(dest/'checks.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2));b.close()
