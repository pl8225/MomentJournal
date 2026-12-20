"""Real Chromium touch inputs with mock Android bridge; not Android proof."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,os,json
root=Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\n','\n')
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(200);p.evaluate(fixture);p.wait_for_timeout(300)
 ev=p.evaluate;wait=p.wait_for_timeout
 ev("go('calendar');selectedDate=day();renderCalendar();diagSet57(true)");wait(300)
 p.locator('.calcell').first.tap();wait(200)
 assert ev('traceRows91.length===0&&!traceAttached91');ev('diagSet57(false);diagClear57();traceEnabled91=true;diagSet57(true)');wait(100)
 p.locator('.calcell').nth(1).tap();wait(200)
 p.locator('[data-act=nextmonth]').tap();wait(250)
 r=ev('diagReport57().interaction91');print('TRACE',json.dumps(r['summary'],ensure_ascii=False),flush=True)
 assert any(x['target']=='calendar.date' and x['stage']=='down' for x in r['rows'])
 assert any(x['stage']=='calendar-date-rendered' and x['selected'] for x in r['rows'])
 assert any(x['target']=='action.nextmonth' and x['stage']=='action-return' for x in r['rows'])
 assert sum(x['stage']=='down' for x in r['rows'])==2,r['rows']
 assert r['summary']['possibleMissingClick']==[],r['summary']
 ev("diagSet57(false);go('home');entryMenu19('r0')");wait(200)
 p.locator('#overlay [data-act=entryinfo19]').tap();wait(200)
 assert ev("overlay.childElementCount===2&&!!overlay.firstElementChild.querySelector('#infoTitle19')&&overlay.firstElementChild.hasAttribute('data-info-child91')")
 ev('closeModal()');wait(100);assert ev("overlay.childElementCount===1&&recordOptionsParent91()")
 p.locator('#overlay [data-act^="history33:"]').tap();wait(200)
 assert ev('overlay.childElementCount===2&&historyChild91()');ev('closeModal()');assert ev('overlay.childElementCount===1&&recordOptionsParent91()');ev('closeModal()')
 print('PASS scoped metadata/history parent and back',flush=True)
 ev("diagClear57();diagSet57(true);for(let i=0;i<2200;i++)traceMark91('test')");assert ev('traceRows91.length===2048&&traceDropped91===152');ev('diagSet57(false)');assert ev('!traceAttached91&&traceRows91.length===2048');ev('diagClear57()');assert ev('traceRows91.length===0&&traceDropped91===0')
 print('PASS bounded trace, passive calendar controls and disabled/clear lifecycle',flush=True)
 assert not errors,errors;b.close()
