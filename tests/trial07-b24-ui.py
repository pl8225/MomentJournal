"""V78 synthetic Chromium tests. No Android, no real personal data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, json
from PIL import Image
from io import BytesIO
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(150);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)
 ck('version 78','MJ_BUILD_CODE===78')
 ck('preferences defaults and migration',"prefs78({}).boldStrength78===100&&prefs78({}).topX78===null&&prefs78({boldStrength78:300}).boldStrength78===200")
 ev("go('settings');openSettings55('about','about')");wait(200)
 ck('social links in actual about list',"!!app.querySelector('[data-act=\"social78:x\"]')&&!!app.querySelector('[data-act=\"social78:telegram\"]')")
 ck('unconfigured links safe',"Object.values(socialLinks78).every(x=>!x)")
 ev("app.querySelector('[data-act=mj22changelog]').click()");wait(200)
 ck('changelog independent settings detail',"detail55==='changes78'&&!!app.querySelector('.changes78 details[open]')&&!overlay.querySelector('.modal')&&app.querySelector('.settings-detail55 h3').textContent===tr('更新日志')")
 ev("app.querySelector('.changes78 details:nth-of-type(2) summary').click()")
 ck('historical version expands',"app.querySelectorAll('.changes78 details[open]').length===2")
 ev('returnSettingsLevel55()');wait(100)
 ck('changelog returns to about',"detail55==='about'")
 ev("openSettings55('appearance','settingsnav')");wait(200)
 for key in ['setNavAccent43','setNavBg43']:
  ev("k=>app.querySelector('[data-pref43='+k+']').click()",key);wait(100)
  ck('custom color dialog '+key,"!!overlay.querySelector('.color-picker78')")
  p.locator('.color-picker78 input[type=text]').fill('#123xyz');ck('invalid hex rejected',"overlay.querySelector('[data-apply78]').disabled")
  p.locator('.color-picker78 input[type=text]').fill('#587a9c');p.locator('[data-apply78]').click();wait(100)
  assert ev('k=>state.settings[k]',key)=='#587a9c',key
  ck('color picker closes',"!overlay.querySelector('.color-picker78')")
 ev("app.querySelector('[data-pref43=setNavAccent43]').click()");p.locator('.color-picker78 input[type=text]').fill('#ffffff');p.locator('[data-cancel78]').last.click();ck('cancel leaves original color',"state.settings.setNavAccent43==='#587a9c'")
 ev("app.querySelector('[data-pref43=setNavAccent43]').click()")
 ev("let h=overlay.querySelector('[data-hsv78=h]');h.value=120;h.dispatchEvent(new Event('input',{bubbles:true}))")
 ck('custom hue changes valid hex',"/^#[0-9a-f]{6}$/.test(overlay.querySelector('.color-picker78 input[type=text]').value)&&overlay.querySelector('.color-picker78 input[type=text]').value!=='#587a9c'")
 p.locator('[data-color-default78]').click();ck('nav reset follows theme',"state.settings.setNavAccent43===''&&app.querySelector('[data-pref43=setNavAccent43]').value===paletteFor(state.settings.themePreset).accent.toLowerCase()")
 for z in [70,100,140]:
  for mode in ['classic','compact','minimal']:
   for route in ['calendar','settings']:
    ev("([z,m,r])=>{detail55='';state.settings.homeHeader56=m;state.settings.uiZoom=z;applyTheme();go(r)}",[z,mode,route]);wait(65)
    assert ev("m=>{let s=app.querySelector('.shell');let logo=s.querySelector(':scope>.top .logo');return s.dataset.rootTitle78===m&&(!logo||getComputedStyle(logo).display!=='none'=== (m!=='minimal'))}",mode),(z,mode,route)
    ck('root title '+str(z)+' '+mode+' '+route,"document.documentElement.scrollWidth<=innerWidth+2")
 for mode in ['hybrid','overview','directory','classic']:
  for lang in ['zh-CN','zh-TW','en','ja']:
   ev("([m,l])=>{detail55='';state.settings.settingsMode56=m;state.settings.language=l;state.settings.homeHeader56='minimal';state.settings.uiZoom=100;applyTheme();go('settings')}",[mode,lang]);wait(50)
   ck('minimal settings '+mode+' '+lang,"app.querySelector('.shell').dataset.rootTitle78==='minimal'&&document.documentElement.scrollWidth<=innerWidth+2")
 ev("state.settings.language='zh-CN';state.settings.settingsMode56='hybrid';state.settings.uiZoom=100;applyTheme();go('settings');openSettings55('motion','scrolltopA6')");wait(200)
 ck('simplified top settings',"!!app.querySelector('[data-reset-top78]')&&!app.querySelector('[data-pref49=topRightA6],[data-pref49=topBottomA7]')")
 ev("go('home');state.settings.topThresholdA6=100;window.scrollTo(0,900);syncScrollTop37()");wait(200)
 ck('top button wired',"app.querySelector('.scrolltop35').dataset.drag78==='1'&&app.querySelector('.scrolltop35').classList.contains('visible37')")
 r=p.locator('.scrolltop35').bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2;p.mouse.move(x,y);p.mouse.down();wait(500);p.mouse.move(max(40,x-100),max(100,y-120),steps=5);p.mouse.up();wait(120)
 ck('top drag persisted and no accidental scroll',"state.settings.topX78!==null&&state.settings.topY78!==null&&window.scrollY>100")
 old=ev('[state.settings.topX78,state.settings.topY78]');r=p.locator('.scrolltop35').bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2;cdp=p.context.new_cdp_session(p)
 cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});wait(500);cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':min(310,x+65),'y':max(65,y-70)}]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});wait(120)
 ck('touch drag avoids click',"window.scrollY>100&&state.settings.topX78!==null")
 assert old!=ev('[state.settings.topX78,state.settings.topY78]')
 wait(450);p.locator('.scrolltop35').tap();wait(500);ck('short tap still returns top',"window.scrollY<5")
 ev("go('settings');openSettings55('motion','scrolltopA6');app.querySelector('[data-reset-top78]').click()")
 ck('top position reset',"state.settings.topX78===null&&state.settings.topY78===null&&state.settings.topRightA6===defaults().settings.topRightA6")
 ev("openEntry('r0');current().body='**bold**';preview=true;editor();selectActive34(0);formatDialog27()");wait(250)
 ck('format active state color only',"(()=>{let b=app.querySelector('[data-fmt27=bold]'),i=app.querySelector('[data-fmt27=italic]'),r=document.createElement('span');r.style.color='var(--accent)';app.append(r);let ok=getComputedStyle(b).color===getComputedStyle(r).color&&getComputedStyle(b).backgroundColor===getComputedStyle(i).backgroundColor;r.remove();return ok})()")
 ev("window.b24Body=current().body;app.querySelector('[data-fmt27=bold]').dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}))");wait(100)
 ck('bold long press opens slider',"!!overlay.querySelector('#boldSlider78')&&current().body===b24Body")
 ev("let b=overlay.querySelector('#boldSlider78');b.value=175;b.dispatchEvent(new Event('input',{bubbles:true}));b.dispatchEvent(new Event('change',{bubbles:true}))")
 ck('bold slider saves display only',"state.settings.boldStrength78===175&&current().body===b24Body&&parseFloat(document.documentElement.style.getPropertyValue('--bold-stroke76'))>0")
 ev("overlay.querySelector('#boldReset78').click()")
 ck('bold reset default',"state.settings.boldStrength78===100")
 ev("closeModal();app.querySelector('[data-fmt27=bold]').click();closeFormat29();actions('more')");wait(100)
 ck('normal diagnostic hidden',"!overlay.querySelector('[data-act=font75]')")
 ev("closeModal();window.MJVault72={};actions('more')")
 ck('lab diagnostic retained',"!!overlay.querySelector('[data-act=font75]')")
 print('ERRORS',errors,flush=True);assert not errors,errors
 print('TOTAL',len(checks),flush=True);b.close()
