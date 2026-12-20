"""Desktop Chromium + mocked Android bridge. No device or real journal data.
Usage: python tests/90/panel_browser.py [evidence-dir]
Requires Python Playwright and CHROMIUM_PATH (defaults to /usr/bin/chromium).
Run node scripts/prepare-1260.mjs first; no APK required.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import re, os, sys, json
root=Path(__file__).resolve().parents[2]
evidence=Path(sys.argv[1]) if len(sys.argv)>1 else root/'output'/'v89-browser'
evidence.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':361,'height':754},device_scale_factor=2,is_mobile=True,has_touch=True,locale='zh-CN')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(root/'www/index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^"]+"></script>','',html)
 page.set_content(html);page.add_script_tag(content=(root/'tests/alpha3-browser.py').read_text().split("mock='''")[1].split("'''")[0]);page.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());page.wait_for_timeout(400)
 run=lambda code:page.evaluate('(()=>{'+code+'})()')
 tap=lambda sel:page.locator(sel).tap()
 shot=lambda name:page.screenshot(path=str(evidence/(name+'.png')))
 def open_panel():
  run("go('settings');rootSettings56();openSettings55('about','perfT7B3')");page.wait_for_timeout(350)
 def close():
  run('closeModal()');page.wait_for_timeout(300)
 def choice(key):tap('[data-p885='+key+']')
 def toggle(key):tap('[data-perf-toggle='+key+']')
 def action(key):tap('[data-perf-action='+key+']')
 open_panel();assert page.locator('.perf-panel57').count()==1
 assert page.locator('[data-p885=standard]').get_attribute('aria-pressed')=='true'
 assert not page.locator('[data-p885=touch]').is_visible()
 shot('01-controls')
 # No sample state is explicit, no numeric zeros fabricated as timing measurements.
 choice('compare');assert '无匹配对照' in page.locator('.analysis885').inner_text();assert '没有符合条件' in page.locator('.analysis885').inner_text();assert not page.locator('.perf-ratio89').count();shot('02-empty');close()
 toggle('monitor');assert run('return diagFloat57&&!diagOn57');toggle('monitor');assert not run('return diagFloat57')
 choice('target');assert page.locator('[data-p885=touch]').is_visible()
 for key in ['touch','layout','cache','save','editor','heart','frames']:choice(key)
 assert run("return scopesOn885.size===1&&scopesOn885.has('routes')")
 choice('routes');assert run('return scopesOn885.size===1')
 assert page.locator('.perf-two89 button svg').count()==8;shot('03-target');toggle('sampling');assert run("return diagOn57&&!diagObserver57&&mode885==='target'");assert page.locator('[data-p885=deep]').is_disabled();toggle('sampling');assert not run('return diagOn57');assert not page.locator('[data-p885=deep]').is_disabled()
 choice('deep');tap('.perf-advanced89 summary');choice('A');assert run("return label885==='A'");shot('04-experiment')
 run('diagClear57();diagSet57(true)')
 # Deliberately create matched synthetic cohorts. First visit is a separate cohort.
 for label,ms in [('A',10),('B',20)]:
  choice(label)
  run(f"for(let i=0;i<7;i++){{const op=diagStartOp57('nav:home','programmatic');op.r.firstRaf=op.r.start+{ms};diagFinish57(op,'complete')}}")
 run('diagSet57(false);diagRefreshUI57()')
 a=run('return diagReport57().analysis');assert any(x['axis']=='label' and x['deltaP50']==10 and not x['insufficient'] for x in a['comparisons'])
 choice('compare');assert page.locator('.perf-pair-row89').count()>=2;assert 'P50 +10 ms' in page.locator('.analysis885').inner_text();assert '样本不足' in page.locator('.analysis885').inner_text();shot('05-compare')
 raw=page.locator('.analysis885 details').first;assert not raw.get_attribute('open');raw.locator('summary').tap();raw.locator('pre').wait_for(state='visible');assert 'comparison' in raw.locator('pre').inner_text();close()
 choice('analysis');assert page.locator('.perf-metric89').count()>=3; assert page.locator('.analysis885 details').count()>=2;assert '按操作汇总' in page.locator('.analysis885').inner_text();shot('06-overview');close()
 # Capture the exact export call, with mock bridge (not an actual native file export).
 run("window.v89Export=null;exportNative260=(name,mime,body)=>{window.v89Export={name,mime,body}}")
 action('export');ex=run('return window.v89Export');assert ex['name']=='MomentJournal-Performance-V90.json';report=json.loads(ex['body']);assert report['schema']=='moment-journal.performance.v2' and report['versionCode']==90 and report['build']=='V90-B37';assert report['analysis']['comparisons']==a['comparisons'];assert 'private-id-' not in ex['body'];assert 'private-text-' not in ex['body']
 action('records');assert page.locator('.perf-records57').is_visible();close();action('refresh');action('clear');assert run('return Object.values(diagReport57().buffers).every(b=>!b.kept&&!b.dropped)')
 # Exercise refresh after returning from a detached settings shell, without manual refresh.
 run("state.settings.rememberSettings42=true;diagSet57(true);go('home');for(let i=0;i<3;i++){const op=diagStartOp57('nav:home','programmatic');op.r.firstRaf=op.r.start+12;diagFinish57(op,'complete')}go('settings')");page.wait_for_timeout(350)
 if not page.locator('[data-perf-toggle=sampling]').is_visible():open_panel()
 assert int(page.locator('[data-perf-stat=operations]').inner_text())==run('return diagRows57.length')
 toggle('sampling');assert not run('return diagOn57');assert int(page.locator('[data-perf-stat=operations]').inner_text())==run('return diagRows57.length')
 action('clear');print('PASS returned settings shell and stopped sampling statistics refresh')
 print('PASS start/stop, independent monitor, scopes, minimum one, disabled configuration, label, report cards, empty/matched/insufficient pairs, raw disclosure, refresh, records, export mock and clear')
 for locale,title in [('zh-CN','性能分析总览'),('zh-TW','效能分析總覽'),('en','Analysis'),('ja','分析')]:
  run(f"state.settings.language='{locale}';state.settings.uiZoom=115;applyTheme()");open_panel();assert page.locator('[data-p885=analysis] span').inner_text()==title
  assert page.locator('[data-p885=standard]').is_visible();assert page.locator('.perf-panel57').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2')
  choice('analysis');assert page.locator('.analysis885').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2');close()
  print('PASS locale and 115% UI zoom:',locale)
 for mode in ['hybrid','overview','directory','classic']:
  run(f"state.settings.language='zh-CN';state.settings.settingsMode56='{mode}';state.settings.uiZoom=100;applyTheme()");open_panel();assert page.locator('[data-p885=standard]').is_visible();assert page.locator('[data-perf-toggle=next-launch]').count()==1
  print('PASS settings mode:',mode)
 for theme,glass in [('light',False),('dark',True)]:
  run(f"state.settings.theme='{theme}';state.settings.glass41={str(glass).lower()};applyTheme()");open_panel();choice('target');page.locator('[data-p885=touch]').scroll_into_view_if_needed();shot('07-'+theme+'-target');assert page.locator('.perf-panel57').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2');print('PASS theme/glass:',theme,glass)
 assert not errors,errors
 print('PASS no JavaScript page errors; desktop Chromium with mock Android bridge, not real Android')
 browser.close()
