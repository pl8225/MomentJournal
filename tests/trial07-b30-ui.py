from pathlib import Path
from playwright.sync_api import sync_playwright
import re,os,json
root=Path.cwd();dest=root/'evidence/b30/ui';dest.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
checks=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock+"\nwindow.MJVault72={revoke:async()=>({}),retire:async()=>({})};");p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(180);ev(fixture);wait(200)
 def ck(name,expr):
  assert ev(expr),name;checks.append(name);print('PASS',name,flush=True)
 ev("go('settings');openSettings55('about','about')");wait(100)
 ck('about approved copy',"app.querySelector('.about82-intro p').textContent==='开发时记的初衷，是想有一个适合自己长期使用的记录工具。不局限于日记，也可以记录生活中的各种细节。尽可能保留记录的自由，也重视个人数据的隐私。'")
 ck('support bottom only',"app.querySelectorAll('[data-act=support82]').length===1&&app.querySelector('.ai-about-b2').nextElementSibling.matches('.support84')&&app.querySelector('.support84').nextElementSibling.matches('.mj22-footer')&&app.querySelector('.mj22-footer').textContent.includes('记录当下，留存感受。')")
 for theme in ['dark','light']:
  for preset in ['lavender','ocean','forest']:
   ev("([t,p])=>{state.settings.theme=t;state.settings.themePreset=p;applyTheme();detail55='';go('settings');openSettings55('about','about')}",[theme,preset]);wait(750)
   ck('theme icons '+theme+' '+preset,"(()=>{let p=document.createElement('i');p.style.color='var(--accent)';app.append(p);let color=getComputedStyle(p).color;p.remove();return [...app.querySelectorAll('.about82-links .menuitem>svg:first-child,.about82-project .menuitem>svg:first-child,.support84 h3>svg,.ai-symbol-b2')].every(n=>getComputedStyle(n).color===color)&&getComputedStyle(app.querySelector('.support84 .primary')).backgroundColor===color})()")
   ck('theme contrast '+theme+' '+preset,"(()=>{let b=app.querySelector('.support84 .primary'),s=b.querySelector('svg'),arrow=app.querySelector('.about82-links svg.about82-external');return getComputedStyle(b).color===getComputedStyle(s).color&&getComputedStyle(arrow).color!==getComputedStyle(app.querySelector('.about82-links .menuitem>svg:first-child')).color})()")
 ev("state.settings.theme='dark';state.settings.themePreset='classic';applyTheme();detail55='';go('settings');openSettings55('security','security')");wait(200)
 print('security route',ev("[detail55,settingsAnchor,!!app.querySelector('#bio252'),!!app.querySelector('#vaultId72'),app.querySelector('#vaultId72')?.disabled,groups55.find(g=>g.id==='security')?.nodes.length]"),flush=True)
 ck('new ordinary entry exists and defaults off',"!!app.querySelector('#vaultId72')&&!app.querySelector('#vaultId72').checked&&app.querySelector('#vaultId72').disabled")
 ck('belongs to application access group',"app.querySelector('#vaultId72').closest('.a3-subgroup')?.querySelector('h3')?.textContent===tr('应用访问保护')")
 ck('no background experiment bridge',"!window.MJPeriodic72&&!window.MJPortable72")
 ck('no enrollment or password session from availability',"!security21.vaultId72&&!enabledOps63()&&!mj24SessionReady()")
 p.screenshot(path=str(dest/'security-off.png'),full_page=True)
 # Re-render after modeling eligible state (no cryptographic operation is performed).
 ev("security21={...security21,verifier:'mock-verifier',salt:'mock-salt',appLock39:true,bio252:true,bioSensitiveA6:true,bioWeakA2:false};hydrateSettings63();openSettings55('security','security')");wait(200)
 print("eligible details",ev("[detail55,settingsAnchor,!!app.querySelector('#vaultId72'),app.querySelector('#vaultId72')?.disabled,eligibleSensitiveA6(),security21,!!window.MJSecurityNative,startupLocked39]"),flush=True)
 ck('strong biometric prerequisites enable opt-in',"!!app.querySelector('#vaultId72')&&!app.querySelector('#vaultId72').disabled&&!app.querySelector('#vaultId72').checked")
 p.screenshot(path=str(dest/'security-eligible.png'),full_page=True)
 assert not errors,errors;print('TOTAL',len(checks),flush=True);(dest/'checks.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2));b.close()
