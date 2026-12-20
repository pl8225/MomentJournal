"""Real Chromium with mock native bridge; not Android FrameMetrics measurement."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I))
js=(root/'www/js/app-alpha1.js').read_text();results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=js);p.wait_for_timeout(250);ev=p.evaluate
 def ok(name):
  assert not errors,errors;results.append(name);print('PASS',name,flush=True)
 ev('''()=>{go('settings');openSettings55('about','perfT7B3');}''')
 # Detached setup can differ by settings mode; locate panel inside prepared groups.
 assert ev("!!(app.querySelector('.perf-panel57')||sh55.querySelector('.perf-panel57')).querySelector('[data-perfetto109=export]')")
 assert ev("(app.querySelector('.perf-panel57')||sh55.querySelector('.perf-panel57')).querySelector('[data-perfetto109=native]').disabled")
 ok('Perfetto controls present; browser fallback disables native capture')
 ev('''()=>{diagSet57(true);go('home');go('calendar');go('settings')}''');p.wait_for_timeout(100);ev('diagSet57(false)')
 assert ev('''()=>{const t=perfettoTimeline109(diagReport57());return t.traceEvents.some(e=>e.name.startsWith('nav:'))&&t.traceEvents.some(e=>e.name==='Sampling segment')}''')
 ok('Real JS sampling generates timeline from ordinary actions')
 ev('''()=>{go('settings');openSettings55('about','perfT7B3');window.MJDataNative.exportFile=async arg=>{window.export109=arg;return {cancelled:false}}}''');p.wait_for_timeout(80);p.locator('.perf-export110>summary').click();p.locator('[data-perfetto109=export]').filter(visible=True).click();p.wait_for_timeout(80)
 assert ev("export109.name==='MomentJournal-Perfetto-V'+MJ_BUILD_CODE+'.json'&&JSON.parse(export109.content).traceEvents.length>10")
 ok('Actual UI export calls existing native file picker adapter with valid trace JSON')
 ev('''()=>{window.bridgeCalls109=[];window.MJPerfettoNative={start:async({token})=>{bridgeCalls109.push('start');await new Promise(r=>setTimeout(r,25));return {marker:'MJ109.'+token+'.start',monoNs:'1000000000',bootNs:'2000000000',traceEnabled:true}},stop:async({token})=>{bridgeCalls109.push('stop');return {marker:'MJ109.'+token+'.stop',monoNs:'1100000000',bootNs:'2100000000',frames:[{observedMonoNs:'1050000000',totalNs:15000000}],dropped:0}},discard:async()=>{bridgeCalls109.push('discard')}};perfettoEnabled109=true;diagSet57(true);diagSet57(false)}''');p.wait_for_timeout(150)
 assert ev("perfettoResults109.length===1&&perfettoStatus109==='ready'&&bridgeCalls109.join(',')==='start,stop'")
 assert ev("perfettoTimeline109(diagReport57(),perfettoResults109).traceEvents.some(e=>e.name==='Total duration ms'&&e.args.value===15)")
 ok('Rapid start/stop bridge sequencing and native metric conversion (mock)')
 ev('''()=>{diagSet57(true);diagClear57();diagSet57(false)}''');p.wait_for_timeout(150)
 assert ev("perfettoResults109.length===0&&!perfettoEnabled109&&!perfettoActive109&&bridgeCalls109.at(-1)==='discard'")
 ok('Clear invalidates pending native start and purges data')
 ev('''()=>{perfettoEnabled109=true;diagSet57(true)}''');p.wait_for_timeout(60);ev('''()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));}''');p.wait_for_timeout(60)
 assert ev("!perfettoActive109&&bridgeCalls109.at(-1)==='discard'")
 ev('''()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'));diagSet57(false);diagClear57()}''');p.wait_for_timeout(60)
 ok('Background discards native capture and clear fences resumed session')
 b.close()
Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
