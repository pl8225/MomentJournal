"""Real Chromium (mock native storage): masonry geometry/route/filter and paced scroll probe tests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 def record(case,detail=None):
  results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 ev("go('settings');rootSettings56();openSettings55('home','renderMode101')");wait(400)
 assert p.locator('.render-choice103:visible').count()==3
 assert p.locator('[data-pref49=virtualMode100]').count()==1 and not p.locator('[data-pref49=virtualMode100]').is_visible();record('three visible direct cards and hidden legacy select')
 for mode in ['prefer','full','smart']:
  p.locator('[data-render-mode103='+mode+']:visible').tap();wait(180);assert ev('state.settings.virtualMode100')==mode;assert p.locator('.render-choice103[aria-checked=true]').get_attribute('data-render-mode103')==mode;assert ev('JSON.parse(disk.get("momentJournal.v1")).settings.virtualMode100')==mode;record('UI mode '+mode)
 p.locator('[data-render-mode103=prefer]:visible').tap();wait(120);p.locator('.render-reset103:visible').tap();wait(120);assert ev('state.settings.virtualMode100')=='smart';record('restore default smart')
 p.screenshot(path=str(Path(sys.argv[1]).with_name('settings.png')))
 ev("rootSettings56();openSettings55('about','perfT7B3');mode885='deep'");wait(100)
 # Fake operation is inappropriate for stats; actual captured samples below use real navigations.
 ev("diagClear57();diagSet57(true);go('home');go('settings');rootSettings56();openSettings55('about','perfT7B3');diagSet57(false)");wait(250)
 n=ev('diagRows57.length');assert n>0,n
 p.locator('[data-perf-action=clear]:visible').tap();wait(220);assert p.locator('[data-clear-sampling103]').is_visible() and ev('diagRows57.length')==n;record('clear opens confirmation without clearing',n)
 p.screenshot(path=str(Path(sys.argv[1]).with_name('confirm.png')))
 p.locator('#overlay .menuitem[data-act=close]').tap();wait(250);assert not p.locator('[data-clear-sampling103]').count() and ev('diagRows57.length')==n;record('cancel preserves samples')
 p.locator('[data-perf-action=clear]:visible').tap();wait(180);ev('closeModal()');wait(180);assert ev('diagRows57.length')==n;record('dismiss preserves samples')
 p.locator('[data-perf-action=clear]:visible').tap();wait(180);p.locator('[data-clear-sampling103]').tap();wait(220);assert ev('diagRows57.length')==0 and ev('state.entries.length')>0;record('confirm clears samples only')
 ev("go('home');state.settings.defaultEditorMode='markdown';const e=state.entries[0];e.body=Array.from({length:300},(_,i)=>i===299?'unique-tail-marker':'Synthetic row '+i).join('\\n');e.vitals=[];e.usages=[];openEntry(e.id)");wait(350)
 assert ev('current().body.split("\\n").length')==300
 ev("read75()");wait(250);assert p.locator('.reader-body76.reader-isolation103 .reader-row76').count()==300;record('300 reader rows retained with offscreen isolation')
 ev("overlay.querySelector('#readerFind76').click()");p.locator('.reader-tools76 input').fill('unique-tail-marker');wait(300);assert ev("overlay.querySelector('.reader-findnav77 small').textContent==='1 / 1'");assert ev("!overlay.querySelector('.reader-body76').classList.contains('reader-isolation103')");record('reader search disables isolation and finds tail')
 ev('closeModal()');wait(150);before=ev('current().body.split("\\n")');p.locator('.line-input[data-index="0"]').fill('Changed first row');wait(200);assert ev('current().body.split("\\n").slice(1)')==before[1:];record('markdown edit preserves other 299 rows')
 ev('diagClear57();diagSet57(true);state.settings.restorePos32=true;current().pos32={i:-1,a:-1,y:-1};returnFromCardB10()');wait(300);reason=ev("diagRows57.find(x=>x.kind==='record:back')?.saveReason103");assert reason and reason['positionChanged'] and reason['pendingBeforeFlush'],reason;record('save reason position change captured',reason)
 assert not errors,errors;b.close()
