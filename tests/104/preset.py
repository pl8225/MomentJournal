from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)); js=(root/'www/js/app-alpha1.js').read_text(); source=json.loads((root/'MomentJournal_Recommended_Preset.json').read_text()); results=[]
def check(name,condition):
 assert condition,name
 results.append(name);print('PASS',name,flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 def boot(disk=None):
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock)
  if disk:p.evaluate('d=>{for(const [k,v] of Object.entries(d))disk.set(k,v)}',disk)
  p.add_script_tag(content=js);p.wait_for_timeout(200);check('boot without page error',not errors);return p,errors
 p,errors=boot();ev=p.evaluate
 check('fresh 344 values match',ev('d=>Object.entries(d.settings).every(([k,v])=>equalPreset104(state.settings[k],v))',source))
 check('fresh extras match',ev('d=>equalPreset104(presetExtras104(),d.preferences)',source))
 check('defaults normalized exact',ev('d=>Object.entries(d.settings).every(([k,v])=>equalPreset104(sanitize(defaults()).settings[k],v))',source))
 check('no shared reference',ev("()=>{let a=defaults();a.settings.toolOrder.push('fake');a.settings.settingsShell44.radius=99;return !defaults().settings.toolOrder.includes('fake')&&defaults().settings.settingsShell44.radius===20}"))
 check('initial persisted',ev('disk.has("momentJournal.v1")&&disk.has("momentJournal.settingsQuick55")&&disk.has("momentJournal.export22")'))
 saved=ev('Object.fromEntries(disk)');p.close();p,errors=boot(saved);ev=p.evaluate
 check('fresh restart retains preset',ev('d=>Object.entries(d.settings).every(([k,v])=>equalPreset104(state.settings[k],v))&&equalPreset104(presetExtras104(),d.preferences)',source))
 ev("state.settings.glassOpacity41=68;state.settings.editorLocateA2='smart';state.settings.pinnedTools=['stamp','datetime'];state.settings.settingsShell44={...state.settings.settingsShell44,radius:24};state.settings.screenSecure=true;state.settings.backupAutoA7=true;quickData55={fav:[],recent:['editor']};advanced55=new Set(['data']);save();flushWrite58();mj22WriteExtras({quick:quickData55,folds:[...advanced55],export:'md'})")
 existing=ev('Object.fromEntries(disk)');p.close();p,errors=boot(existing);ev=p.evaluate
 check('upgrade preserves prior preferences',ev("state.settings.glassOpacity41===68&&state.settings.editorLocateA2==='smart'&&state.settings.pinnedTools.length===2&&state.settings.settingsShell44.radius===24&&state.settings.screenSecure&&state.settings.backupAutoA7&&mj22Format()==='md'"))
 ev("go('settings');previewOfficial85(false,'应用官方推荐设置')");p.wait_for_timeout(100)
 check('preview has changed compound settings',ev("!!overlay.querySelector('[data-diff85=pinnedTools]')&&!!overlay.querySelector('[data-diff85=settingsShell44]')&&!!overlay.querySelector('[data-diff85=extra-quick]')&&!overlay.querySelector('[data-diff85=screenSecure]')"))
 ev('closeModal()');check('cancel unchanged',ev('state.settings.glassOpacity41===68'))
 ev("previewOfficial85(false,'应用官方推荐设置');document.getElementById('commit85').click()");p.wait_for_timeout(200)
 check('recommend matches all 344 and extras',ev('d=>Object.entries(d.settings).every(([k,v])=>equalPreset104(state.settings[k],v))&&equalPreset104(presetExtras104(),d.preferences)',source))
 check('protected policies unchanged and recent retained',ev("state.settings.screenSecure&&state.settings.backupAutoA7&&quickData55.recent.includes('editor')"))
 check('undo snapshot not exported',ev('!mj22Snapshot().state.recommendUndo85'))
 ev("state.settings.glassOpacity41=30;save();flushWrite58()")
 saved=ev('Object.fromEntries(disk)');p.close();p,errors=boot(saved);ev=p.evaluate
 check('undo compound snapshot survives restart',ev("state.recommendUndo85.preset104===1&&state.recommendUndo85.settingsShell44.radius===24&&state.recommendUndo85.pinnedTools.length===2&&state.recommendUndo85.extras104.export==='md'"))
 ev("go('settings');previewOfficial85(true,'撤销上次推荐设置');document.getElementById('commit85').click()");p.wait_for_timeout(150)
 check('selective undo including extras',ev("state.settings.glassOpacity41===30&&state.settings.editorLocateA2==='smart'&&state.settings.pinnedTools.length===2&&state.settings.settingsShell44.radius===24&&mj22Format()==='md'&&quickData55.fav.length===0&&!state.recommendUndo85"))
 check('reset all succeeds',ev('resetPreferences40()'));p.wait_for_timeout(150)
 check('reset all exact and protected policy preserved',ev('d=>Object.entries(d.settings).every(([k,v])=>equalPreset104(state.settings[k],v))&&equalPreset104(presetExtras104(),d.preferences)&&state.settings.screenSecure&&state.settings.backupAutoA7',source))
 check('no runtime error',not errors)
 ev("state.settings.glassOpacity41=60;save();flushWrite58();previewOfficial85(false,'应用官方推荐设置');window.oldCAS104=db253.compareAndSetBatch68;db253.compareAndSetBatch68=()=>JSON.stringify({ok:false});document.getElementById('commit85').click()")
 check('failed transaction leaves settings and disk unchanged',ev("state.settings.glassOpacity41===60&&JSON.parse(disk.get('momentJournal.v1')).settings.glassOpacity41===60&&!state.recommendUndo85"))
 ev('db253.compareAndSetBatch68=window.oldCAS104;closeModal()')
 check('no runtime error after failed transaction',not errors);b.close()
import sys
if len(sys.argv)>1:Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
