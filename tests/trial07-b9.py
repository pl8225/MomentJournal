from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os
root=Path.cwd()
out=Path(sys.argv[1])
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www'/'index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace("animations:true,", "animations:true,nav32:'d',menuStyle54:'sheet',glassOpacity41:56,glassBlur41:15,glassHighlight54:20,glassShadow54:12,").replace("'performance'","'prism'")
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM_PATH'])
 p=b.new_page(viewport={'width':390,'height':810},is_mobile=True,has_touch=True,locale='zh-CN')
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html)
 p.add_script_tag(content=mock)
 p.add_script_tag(content=(root/'www'/'js/app-alpha1.js').read_text())
 ev=p.evaluate
 wait=p.wait_for_timeout
 wait(150)
 ev(fixture)
 wait(350)
 def check(k,expr):
  value=ev(expr); print(k,value,flush=True); assert value,k
 ev("go('settings')")
 check('lazy shell',"isIndex63()&&groups55.length===58&&!groups55.some(g=>g.id==='contextFadeTrial06')&&sh55.querySelectorAll('input,select').length<8")
 for k in ['glass','motion','theme','rowDragB5','pageA4','scrolltopA6','rowlayoutA3','gridSpacingTrial06','detailStickyTrial06','cardHeightB6']:
  ev("openSettings55('appearance','"+k+"')")
  check(k,"isIndex63()&&detail55==='"+k+"'&&groups55.find(g=>g.id===detail55).p.offsetHeight>0")
 ev("openSettings55('data','backup')")
 wait(200)
 check('lazy backup',"""isIndex63() && sh55.querySelectorAll('.backup-card17').length===6 && !!sh55.querySelector("[data-health75]") && !!sh55.querySelector('.b12-stat-grid strong')""")
 ev("""window.backupControls63=()=>Array.from(sh55.querySelectorAll('.backup-page17 [data-act],.backup-page17 [data-pref49],.backup-page17 [data-bool32]'),n=>n.dataset.act||n.dataset.pref49||n.dataset.bool32).filter(k=>!k.startsWith('mj24:')).sort().join('|');window.lazyBackup63=backupControls63()""")
 ev("openSettings55('security','security')")
 check('lazy security',"""isIndex63() && !!sh55.querySelector('#bioSensitiveA6') && !!sh55.querySelector('#bioPreferA6') && !!sh55.querySelector('#appLock39')""")
 ev("""window.securityControls63=()=>Array.from(sh55.querySelectorAll('.security21 [data-act],.security21 input,.security21 select'),n=>[n.dataset.act||n.id,n.disabled,n.type].join(':')).sort().join('|');window.lazySecurity63=securityControls63()""")
 ev("rootSettings56();field55.value='自动明文保留数量';field55.dispatchEvent(new Event('input',{bubbles:true}))")
 check('search builds controls',"!isIndex63()&&results55.querySelectorAll('button').length>0")
 check('backup actions and preferences parity', 'lazyBackup63===backupControls63()')
 check('security controls parity','securityControls63()===lazySecurity63')
 check('registry parity',"JSON.stringify(settingsIndex63)===JSON.stringify(groups55.map(({sec,id,title})=>[sec,id,title]))")
 ev("field55.value='';search55();go('home');settingsCacheA5=null;position42={root:true,section:'appearance',detail:'',y:0};go('settings');sh55.querySelector('.a5-filter-button').click()")
 check('modified filter',"!isIndex63()&&modified58")
 ev("modified58=false;settingsQuery38='';state.settings.settingsMode56='hybrid';renderSettings()")
 check('hybrid lazy',"isIndex63()&&!!sh55.querySelector('.category55 .settings-list55 button')")
 ev("let sel63=modeBox56.querySelector('select');sel63.value='classic';sel63.dispatchEvent(new Event('change',{bubbles:true}))")
 check('classic full',"!isIndex63()&&sh55.querySelectorAll('input,select').length>390")
 ev("go('home');state.settings.language='en';applyTheme();renderHome()")
 wait(200)
 check('English navigation',"!app.querySelector('.nav').textContent.includes('档案')")
 ev("state.settings.language='zh-CN';applyTheme();openEntry('r0',app.querySelector('[data-open=r0]'));returnFromCardB10()")
 wait(360)
 check('archive reuse',"!!app.querySelector('#entries.t7-flat-cache')")
 ev("openEntry('r0',app.querySelector('[data-open=r0]'));updateField('title','Changed 63');returnFromCardB10()")
 wait(360)
 check('edit invalidation',"app.querySelector('[data-open=r0]').textContent.includes('Changed 63')&&!writePending58")
 print('errors',errors)
 assert not errors
 b.close()
