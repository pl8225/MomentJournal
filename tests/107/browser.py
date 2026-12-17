"""Actual vendored FastDOM + app; Motion remains native fallback unless real bundle exists."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2];out=Path(sys.argv[1]);results=[]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));js=(root/'www/js/app-alpha1.js').read_text()
def record(case,detail=None):
 results.append({'case':case,'detail':detail});out.write_text(json.dumps(results,ensure_ascii=False,indent=2));print('PASS',case,detail,flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/cq107/fastdom.js').read_text());p.add_script_tag(content=js);p.wait_for_timeout(300);ev=p.evaluate
 assert not errors,errors;assert ev('MJCQ107.status().fastdomAvailable');record('boot actual FastDOM',ev('MJCQ107.status()'))
 assert not ev("MJCQ107.status().layout");assert not ev("MJCQ107.status().motion");ev("MJCQ107.setMode(true,true)")
 # Shared queue actually performs both reads before both writes.
 order=ev('''()=>new Promise(resolve=>{const a=[];cqPaint107(()=>{a.push('r1');return 1},v=>a.push('w'+v),()=>a.push('fallback'));cqPaint107(()=>{a.push('r2');return 2},v=>{a.push('w'+v);resolve(a)},()=>resolve(['fallback']))})''');assert order==['r1','r2','w1','w2'],order;record('real queue ordering',order)
 # Same settings geometry and visual alpha in old and new lanes.
 def sample(enabled,glass,zoom):
  ev('a=>{MJCQ107.setMode(a[0],false);state.settings.animations=false;state.settings.glass41=a[1];state.settings.uiZoom=a[2];state.settings.settingsDetailStickyTrial06=true;applyTheme();go("settings");openSettings55("appearance","interface");scrollTo(0,0)}',[enabled,glass,zoom]);p.wait_for_timeout(180)
  rows=[]
  for y in [0,150,330,500,0]:
   ev('y=>{scrollTo(0,y);syncSticky42();queueDetailPaintB6()}',y);p.wait_for_timeout(75)
   rows.append(ev('''()=>{const e=sh55.querySelector('.settings-detail55'),r=e.getBoundingClientRect();return {y:Math.round(scrollY),top:Math.round(r.top),alpha:+getComputedStyle(e,'::before').opacity,stuck:!!app.querySelector('.settings-nav.stuck42')}}'''))
  return rows
 for glass,zoom in [(True,100),(False,100),(True,120)]:
  old=sample(False,glass,zoom);before=ev('MJCQ107.status()');new=sample(True,glass,zoom);after=ev('MJCQ107.status()');assert old==new,(old,new);assert after['reads']>before['reads'] and after['writes']>before['writes'];assert not after['layoutFailed'];record('settings A/B geometry glass='+str(glass)+' zoom='+str(zoom),{'rows':new,'reads':after['reads']-before['reads'],'writes':after['writes']-before['writes']})
 ev('''()=>{go('settings');openSettings55('appearance','interface');syncSticky42();queueDetailPaintB6();go('home')}''');p.wait_for_timeout(150);assert ev('view')=='home';assert not errors,errors;record('route switch with pending work',ev('MJCQ107.status()'))
 # Real-browser Motion missing branch should preserve native animation and final inline style.
 r=ev('''()=>{MJCQ107.setMode(true,true);const n=document.createElement('div');n.id='cqtest';document.body.append(n);return cqFadeNav107(n,80) instanceof Animation}''');assert r;p.wait_for_timeout(150);assert ev('document.querySelector("#cqtest").style.opacity')=='';record('Motion missing native animation fallback')
 ev("()=>{MJCQ107.setMode(false,false);go('settings');openSettings55('about','perfT7B3')}");p.wait_for_timeout(150)
 button=p.locator('[data-p885="cq107-FastDOM"]').filter(visible=True);p.locator('.perf-advanced89 summary').filter(visible=True).click();button.click();assert ev('MJCQ107.status().layout');button.click();assert not ev('MJCQ107.status().layout');assert p.locator('[data-p885="cq107-Motion"]').filter(visible=True).is_disabled();record('session A/B UI switches and unavailable Motion disabled')
 assert not errors,errors;b.close()
