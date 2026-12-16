from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys
root=Path.cwd();out=Path(sys.argv[1] if len(sys.argv)>1 else 'evidence/b12');out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace('animations:true,','animations:true,nav32:"d",menuStyle54:"sheet",').replace("'performance'","'prism'")
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium');p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN')
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(100);ev(fixture);wait(200)
 def check(n,q):
  v=ev(q);print(n,v,flush=True);assert v,n
 ev("Object.assign(state.settings,{motion62:true,glass41:true,glassRenderB9:'prism',pageAnim32:true,dragAnim32:true,settingsMode56:'overview',settingsMotion56:true,setNav43:'cards'});applyTheme();go('settings')");wait(200)
 check('overview hides mode',"getComputedStyle(modeBox56).display==='none'")
 p.screenshot(path=out/'settings-overview.png')
 ev("openSettings55('appearance','settingsnav')");wait(200)
 check('mode control accessible in settingsnav',"modeBox56.dataset.inNav66!==undefined&&modeBox56.getBoundingClientRect().height>0&&!!modeBox56.querySelector('.a5-filter-button')")
 p.screenshot(path=out/'settings-nav.png')
 ev("modeBox56.querySelector('select').value='hybrid';modeBox56.querySelector('select').dispatchEvent(new Event('change',{bubbles:true}))");wait(200)
 check('hybrid mode persisted',"state.settings.settingsMode56==='hybrid'&&!modeBox56.hasAttribute('data-in-nav66')")
 ev("openSettings55('appearance','settingsnav');modeBox56.querySelector('select').value='classic';modeBox56.querySelector('select').dispatchEvent(new Event('change',{bubbles:true}))");wait(250)
 check('classic mode accessible',"state.settings.settingsMode56==='classic'&&modeBox56.hasAttribute('data-in-nav66')&&modeBox56.getBoundingClientRect().height>0")
 ev("modeBox56.querySelector('select').value='overview';modeBox56.querySelector('select').dispatchEvent(new Event('change',{bubbles:true}))");wait(250)
 check('overview restored',"state.settings.settingsMode56==='overview'&&getComputedStyle(modeBox56).display==='none'")
 ev("openSettings55('data','backup')");wait(300)
 check('old automatic controls hidden',"[...sh55.querySelectorAll('[data-bool32=backup32],[data-pref49=folderAutoA2]')].every(n=>n.getBoundingClientRect().height===0)")
 check('frequency lives in unified',"!!sh55.querySelector('.backup-card17:has([data-pref49=backupUnifiedA7]) [data-pref49=folderFreqA2]')")
 p.screenshot(path=out/'backup.png')
 check('policy independent',"!mj24Policy({appLock39:true,guard:true,encrypted:false})&&mj24Policy({encrypted:true})")
 ev("Object.assign(state.settings,{backupUnifiedA7:false,backupAutoA7:true,backup32:true,folderAutoA2:true})")
 check('legacy auto disabled',"!backupAllowedT7B5('auto')&&!backupAllowedT7B5('folder')")
 ev("state.settings.backupUnifiedA7=true")
 check('unified only',"backupAllowedT7B5('auto')&&!backupAllowedT7B5('folder')")
 ev("state.settings.backupAutoA7=false;go('home');openEntry('r0')");
 check('editor has explicit transition',"!!app.querySelector('.editor-shell')?.getAnimations().find(a=>a.id==='editor66')")
 wait(400)
 print('body before',ev('current().body.slice(0,80)'));print('history',ev('({past:past.length,base:historyBase?.body?.slice(0,80),current:current().body.slice(0,80)})'))
 ev("current().body='';preview=true;editor();historyBase=snap();past=[];future=[];markLine(0,0,0);stamp('stamp')")
 print('after stamp',ev('({body:current().body,past:past.map(x=>x.body),base:historyBase.body,html:richCurrent28()?.innerHTML})'))
 ev('past.push(snap());historyApply(false)');print('after undo',ev('({body:current().body,past:past.map(x=>x.body)})'))
 check('stamp undo once',"current().body===''&&past.length===0")
 ev("stamp('stamp');const_dummy=0") if False else None
 ev("stamp('stamp');richCurrent28().focus();richSetCaret28(richCurrent28(),current().body,current().body.length,true)")
 p.keyboard.press('Control+A');p.keyboard.press('Backspace');p.keyboard.insert_text('普通文字');wait(100)
 print('typed body',ev('({body:current().body,html:richCurrent28()?.innerHTML})'))
 check('deleted timestamp no special format',"!richCurrent28()?.querySelector('.timestamp32')&&!current().body.includes('<span style=')&&current().body.includes('普通文字')")
 p.screenshot(path=out/'editor.png')
 print('errors',errors);assert not errors
 b.close()
