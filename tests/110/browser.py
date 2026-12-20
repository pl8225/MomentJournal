"""Chromium integration; native bridge mocked; ZIP parsed using Python stdlib."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
import re,json,sys,io,zipfile,base64
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));js=(root/'www/js/app-alpha1.js').read_text();results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=js);p.wait_for_timeout(250);ev=p.evaluate;wait=p.wait_for_timeout
 def ok(name):
  assert not errors,errors;results.append(name);print('PASS',name,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 ev("go('settings');openSettings55('about','perfT7B3')");wait(100)
 assert ev("Array.from(app.querySelectorAll('.perf110>.perf-card89'),x=>x.querySelector('h3').textContent).join('|')==='采样控制|采样配置|采样结果|数据管理'")
 assert ev("getComputedStyle(app.querySelector('.perf110')).borderTopWidth==='0px'&&app.querySelector('.perf-controls57 [data-perfetto109=native]')&&app.querySelector('.perf-export110 [data-perf-action=export]')")
 assert ev("!app.querySelector('.perf-export110').open&&!app.querySelector('.perf-help110').open")
 ok('Four independent sections; native control and export relocated; no outer border')
 p.screenshot(path='/tmp/mj110-ui.png',full_page=True)
 ev('''()=>{window.MJPerfettoNative={start:async({token})=>({marker:'MJ109.'+token+'.start',monoNs:'1000000000',bootNs:'2000000000',traceEnabled:true}),stop:async({token})=>({marker:'MJ109.'+token+'.stop',monoNs:'1100000000',bootNs:'2100000000',frames:[{observedMonoNs:'1050000000',totalNs:15000000,gpuNs:4000000},{observedMonoNs:'1060000000',totalNs:18000000,gpuNs:7000000}],dropped:0}),discard:async()=>{}};perfettoEnabled109=true;diagSet57(true);go('home');go('calendar');go('settings');openSettings55('about','perfT7B3')}''');wait(150)
 assert ev("app.querySelector('[data-perf-zip110]').disabled")
 ev('diagSet57(false)');wait(120);ev('diagRefreshUI57()');assert ev("Array.from(app.querySelectorAll('.perf-native110 strong'),e=>e.textContent).join(',')==='2,18.00,7.00'")
 ok('Capture lifecycle and native/GPU P95 display; active export disabled')
 ev("window.MJDataNative.exportFile=async arg=>{window.zip110=arg;return {cancelled:false}}")
 p.locator('.perf-export110>summary').click();p.locator('[data-perf-zip110]').click();wait(80)
 data=ev('zip110');assert data['base64'] and data['mime']=='application/zip' and data['name']==f'MomentJournal-Sampling-V{ev("MJ_BUILD_CODE")}.zip'
 with zipfile.ZipFile(io.BytesIO(base64.b64decode(data['content']))) as z:
  assert z.testzip() is None and len(z.namelist())==3
  code=ev('MJ_BUILD_CODE')
  r=json.loads(z.read(f'MomentJournal-Performance-V{code}.json'));t=json.loads(z.read(f'MomentJournal-Perfetto-V{code}.json'));cfg=z.read(f'MomentJournal-SystemTrace-V{code}.pbtxt');assert r['versionCode']==code and t['traceEvents'] and b'android.surfaceflinger.frametimeline' in cfg
  assert t['metadata']['nativeClockEstimates'] and len(r['perfetto109']['nativeSessions'])==1
 ok('Real UI ZIP export via mock file picker; all 3 members parse and CRC verified')
 ev('diagClear57();diagRefreshUI57()');wait(100);assert ev("Array.from(app.querySelectorAll('.perf-native110 strong'),e=>e.textContent).join(',')==='—,—,—'")
 ok('Clear resets visible native metrics')
 ev(fixture);ev('''()=>{const seed=state.entries[0];state.entries=Array.from({length:557},(_,i)=>({...seed,id:'test'+i,title:'Synthetic '+i,body:'text '.repeat(i%15+1),tags:[],pinned32:false}));Object.assign(state.settings,{cardView:'normal',virtualMode100:'prefer',recentEnabled37:false});filter='all';query='';groupMode=false;groupFilter='all';applyTheme();go('home');setVirtual98(true)}''');wait(250)
 for q in [0,.2,.6,.9,.3,0]:
  ev('q=>scrollTo(0,(document.scrollingElement.scrollHeight-innerHeight)*q)',q);wait(220)
  assert ev('''()=>{const p=virtualActive98;if(!p)return false;const ids=[...p.list.querySelectorAll('[data-virtual-row98]')].map(n=>+n.dataset.virtualRow98);return ids.length===p.end-p.start&&ids.every((n,i)=>n===p.start+i)&&new Set(ids).size===ids.length}'''),q
 ok('557 synthetic records; virtual node order and contiguous windows at six positions')
 b.close()
