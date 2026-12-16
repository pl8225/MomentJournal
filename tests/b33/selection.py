import sys,json,os
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'b31'))
from browser85 import *
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p,e=boot(b);wait=p.wait_for_timeout
 def ck(n,x):
  assert not errors,errors
  assert e(x),n
  passed.append(n);print('PASS',n,flush=True)
 e("go('settings');openSettings55('motion','selection87')");wait(250)
 ck('all five actual options',"[...app.querySelector('[data-pref49=selectStyle87]').options].map(o=>o.value).join('')==='ABEFG'")
 e("let x87=app.querySelector('[data-pref49=selectStyle87]');x87.value='F';x87.dispatchEvent(new Event('change',{bubbles:true}))");wait(200)
 ck('actual control updates global style',"state.settings.selectStyle87==='F'&&document.documentElement.dataset.selectStyle87==='F'")
 ck('portable keys and validated values',"Object.keys(prefs87()).every(k=>safeKeys49().includes(k))&&!cfgValueOk('selectStyle87','X','G')&&sanitize({entries:[],settings:{selectSize87:999,selectStroke87:99,selectOpacity87:10}}).settings.selectSize87===32")
 e("state.settings.selectSize87=26;state.settings.selectStroke87=2.4;state.settings.selectOpacity87=85;save();applyTheme();go('home');newDialog();go('home')");wait(200)
 e("toggleRecord57(state.entries[0].id)");wait(220)
 ck('archive real checkbox unified style',"(()=>{let c=app.querySelector('.multi-check32:checked');return c&&getComputedStyle(c,'::after').maskImage.includes('data:image')&&getComputedStyle(c,'::before').width==='26px'})()")
 e("exitRecordSelection57();openEntry(state.entries[0].id);rowMode34=true;rowSelected34.add(0);paintRowSelect34()");wait(200)
 ck('editor real checkbox same style',"(()=>{let c=app.querySelector('.row-select34[aria-pressed=true]');return c&&getComputedStyle(c,'::after').maskImage.includes('data:image')&&getComputedStyle(c,'::before').width==='26px'})()")
 e("clearRowSelect34();go('settings');field55.value='更新日志';search55()");wait(400)
 print('results',e("[...results55.querySelectorAll('.settings-hit38')].map(x=>x.textContent)"),flush=True)
 ck('changelog search About only',"[...results55.querySelectorAll('.settings-hit38')].some(x=>x.textContent.includes('更新日志'))&&!settingsIndex63.some(x=>x[1]==='changes78')")
 e("[...results55.querySelectorAll('.settings-hit38')].find(x=>x.textContent.includes('更新日志')).click()");wait(300)
 ck('search opens About',"detail55==='about'&&!!app.querySelector('[data-act=mj22changelog]')")
 e("app.querySelector('[data-act=mj22changelog]').click()");wait(150)
 ck('V87 log in About',"overlay.textContent.includes('V87')")
 saved=e("MJStore253.getItem('momentJournal.v1')");p.close();p,e=boot(b,saved)
 ck('DIY values persist restart',"state.settings.selectStyle87==='F'&&state.settings.selectSize87===26&&state.settings.selectStroke87===2.4&&state.settings.selectOpacity87===85")
 Path('evidence/b33/selection.json').write_text(json.dumps(passed,indent=2));print('TOTAL',len(passed));b.close()
