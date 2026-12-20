"""V65 isolated browser fixtures. No Android compositor or biometric hardware."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os
root=Path.cwd();out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace('animations:true,','animations:true,nav32:"d",menuStyle54:"sheet",').replace("'performance'","'prism'")
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'))
 p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN')
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(100);ev(fixture);wait(200)
 def check(n,q):
  v=ev(q);print(n,v,flush=True);assert v,n
 ev("Object.assign(state.settings,{motion62:true,glass41:true,glassRenderB9:'prism',pageAnim32:true,dragAnim32:true,settingsMode56:'hybrid',settingsMotion56:true,setNav43:'cards',ctxStartA5:false,ctxNoteA3:'pill'});applyTheme();go('settings');openSettings55('appearance','bottom')");wait(250)
 ev("openSettings55('editor','contextA4')");wait(350)
 print('preview',ev("()=>app.querySelector('.a6-preview .compact-context')?.outerHTML?.slice(0,800)"),flush=True)
 check('preview left alignment',"(()=>{const a=app.querySelector('.a6-preview .a4-group'),i=a?.querySelector('svg'),s=a?.querySelector('span');return !!i&&!!s&&s.getBoundingClientRect().left-i.getBoundingClientRect().right<16})()")
 p.screenshot(path=out/'preview.png')
 ev("openSettings55('appearance','');openSettings55('editor','');openSettings55('home','')")
 check('single moving indicator',"nav55.querySelectorAll('[data-motion65]').length===1&&nav55.classList.contains('moving65')")
 check('no competing button fill',"[...nav55.querySelectorAll('button')].every(n=>getComputedStyle(n).backgroundColor==='rgba(0, 0, 0, 0)')")
 wait(400);check('indicator cleanup',"!nav55.querySelector('.nav-indicator56')&&!nav55.classList.contains('moving65')&&nav55.querySelector('.on').dataset.sectionNav==='home'")
 ev("openSettings55('appearance','bottom');window.scrollTo(0,900);syncSticky42();syncSettingsDetailB4()");wait(250)
 check('sticky cover',"nav55.classList.contains('stuck42')&&getComputedStyle(sh55,'::before').position==='fixed'&&parseFloat(getComputedStyle(sh55,'::before').height)>0")
 p.screenshot(path=out/'sticky.png')
 ev("openSettings55('editor','');");wait(350)
 print('category scrollY',ev('scrollY'),flush=True)
 check('category still selected',"nav55.querySelector('.on').dataset.sectionNav==='editor'")
 ev("modal('测试日期','<input type=date id=testDate65 value=2026-12-13>');enhanceDatesA4();openDateA4(document.querySelector('#testDate65'),overlay.querySelector('.a4-date-trigger'))");wait(180)
 check('date open',"!!dateLayerA4")
 ev("closeDateA4()")
 check('date logical close and inert exit',"!dateLayerA4&&!!dateExit65&&dateExit65.layer.inert")
 wait(250);check('date exit cleanup',"!dateExit65&&!document.querySelector('.a4-date-layer')")
 ev("openDateA4(document.querySelector('#testDate65'),overlay.querySelector('.a4-date-trigger'));closeDateA4();modal('新菜单','<p>测试</p>')")
 check('date replacement cleans stale exit',"!dateExit65&&!document.querySelector('.a4-date-layer')")
 ev("requestDismiss65()")
 check('modal close via shared entry',"!!dismiss64")
 wait(250);check('modal cleanup',"!dismiss64&&!overlay.children.length")
 ev("modal('验证','<input type=password>')")
 check('password remains immediate',"requestDismiss65()===false&&!dismiss64")
 ev("closeModal();go('home');state.settings.homeSwipe57=true;state.settings.homeSwipeDir57='both';state.settings.homeSwipeDist57=45;renderHome()")
 wait(300);card=p.locator('#entries .entry[data-open=r0]').first.bounding_box();x,y=card['x']+65,card['y']+30
 p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+35,y);wait(45)
 check('threshold locks without jump',"homeGesture57?.locked&&Math.abs(homeGesture57.offset)<1")
 p.mouse.move(x+70,y);wait(35);check('finger moves card',"homeGesture57.offset>15&&getComputedStyle(homeGesture57.card).contentVisibility==='visible'")
 p.mouse.move(x-20,y);wait(35);check('reversal continuous',"homeGesture57.offset<0")
 check('descendants not independently contained',"[...homeGesture57.card.querySelectorAll('*')].every(n=>getComputedStyle(n).contain==='none')")
 p.mouse.move(x+90,y);p.mouse.up();wait(500)
 check('gesture cleanup',"!homeGesture57&&!app.querySelector('.swipe-paint64')&&multi32")
 check('no horizontal page overflow',"document.documentElement.scrollWidth<=innerWidth+1")
 ev("exitRecordSelection57();state.settings.motion62=false;state.settings.glassRenderB9='quality';applyTheme();renderHome()")
 check('old mode intact',"!document.documentElement.hasAttribute('data-motion62')&&document.documentElement.dataset.glassRenderB9==='quality'")
 print('errors',errors,flush=True);assert not errors
 b.close()
