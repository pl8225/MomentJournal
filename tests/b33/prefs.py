import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'b31'))
from browser85 import *
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'))
 def load(raw=None):return boot(b,raw)
 def check(label,exp):
  assert not errors,errors
  assert e(exp),label
  passed.append(label);print('PASS',label,flush=True)
 p,e=load()
 check('new baseline',"MJ_BUILD_CODE===87&&!loadError&&state.settings.glass41&&motionEnabled62()&&document.documentElement.dataset.glassRenderB9==='prism'&&Object.keys(recommended85).length===26")
 check('canonical values',"Object.entries(recommended85).every(([k,v])=>state.settings[k]===v&&sanitize(defaults()).settings[k]===v&&safeKeys49().includes(k))")
 check('no policy keys',"!Object.keys(recommended85).some(k=>k in excludedSettings80()||/skip|backup|bio|security|permission/i.test(k))")
 check('all declared defaults match first run',"Object.keys(state.settings).length===372&&Object.keys(state.settings).every(k=>JSON.stringify(state.settings[k])===JSON.stringify(defaults().settings[k]))")
 for locale in ['zh-CN','zh-TW','en','ja']:
  e('l=>{closeModal();state.settings.language=l;applyTheme();go("home");newDialog(day(),true)}',locale);p.wait_for_timeout(100)
  check('direct blank editor '+locale,"view==='editor'&&!current().body.trim()&&!overlay.querySelector('.modal')")
 p.close()
 raw={'entries':[],'version':9,'groups':['g'],'settings':{'backupAutoA7':True,'defaultRows':9,'screenSecure':True,'language':'zh-CN','themePreset':'custom','glass41':False,'groupDefault75':'g:g','groupTemplates75':[['g','daily']]},'templates':[{'id':'daily','name':'每日回顾','body':'my legacy text'},{'id':'mj85.sleep','name':'mine','body':'other'}]}
 p,e=load(json.dumps(raw))
 check('upgrade missing fields',"!state.settings.motion62&&!state.settings.glass41&&state.settings.glassOpacity41===82&&state.templates.find(t=>t.id==='mj85.sleep').body==='other'")
 e("newDialog()")
 check('old group default',"!current().body.trim()&&current().body.split('\\n').length===9")
 e("go('settings');openSettings55('config','config');window.before85=JSON.stringify(state.settings);app.querySelector('[data-act=views75]').click();document.getElementById('recommend85').click()")
 check('diff excludes policy',"overlay.querySelectorAll('[data-diff85]').length>5&&!overlay.querySelector('[data-diff85=screenSecure]')")
 e("document.getElementById('commit85').click()");p.wait_for_timeout(400)
 check('safe patch',"state.settings.glass41&&state.settings.defaultRows===3&&state.recommendUndo85.defaultRows===9&&Object.entries(JSON.parse(before85)).every(([k,v])=>k in recommended85||JSON.stringify(v)===JSON.stringify(state.settings[k]))")
 check('snapshot stays local',"!mj22Snapshot().state.recommendUndo85")
 saved=e("MJStore253.getItem('momentJournal.v1')");p.close();p,e=load(saved)
 e("state.settings.defaultRows=5;go('settings');showPresets75(true);document.getElementById('undo85').click();document.getElementById('commit85').click()")
 check('restart + selective undo',"!state.recommendUndo85&&!state.settings.glass41&&!state.settings.motion62&&state.settings.defaultRows===5")
 e("state.settings.groupTemplates75=[['g','mj85.daily']];go('home');newDialog()")
 check('official group',"!current().body.trim()&&state.settings.groupTemplates75[0][1]==='mj85.daily'")
 check('backup linked template',"""async()=>{const x=await mj22Decode(await mj22Envelope('full-backup',mj22Snapshot()));return x.verified&&x.state.templates.some(t=>t.id==='mj85.daily')&&x.state.templates.find(t=>t.id==='daily').body==='my legacy text'}""")
 e("go('settings');resetPreferences40()")
 check('protected reset',"state.settings.screenSecure&&state.settings.backupAutoA7&&state.settings.groupTemplates75[0][1]==='mj85.daily'&&state.settings.motion62")
 p.close();p,e=load('broken')
 check('invalid disk protected',"loadError&&!save()&&MJStore253.getItem('momentJournal.v1')==='broken'")
 print('checks',len(passed),errors);b.close()