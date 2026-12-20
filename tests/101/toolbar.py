"""B46: targeted real touch, cache scope, observed task overlap and virtual measurement tests.
Desktop Chromium / mocked storage, no Android performance claim."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
import re,json,sys,os,statistics
root=Path(__file__).resolve().parents[2]
base=Path(os.environ.get('MJ98_BASE','/tmp/mj99/baseline/MomentJournal_V98'))
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);errors=[]
 def record(case,detail=None):
  results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 def boot(path):
  p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:print('BROWSER ERROR',m.text,flush=True) if m.type=='error' else None)
  html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(path/'www/index.html').read_text(),flags=re.I));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(path/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(250);p.evaluate(fixture);p.wait_for_timeout(250);return p
 # Same fixture and scripted CDP touch sequence, isolated pages, alternating implementations.
 for label,path in [('V101',root)]:
  p=boot(path);ev=p.evaluate;wait=p.wait_for_timeout;cdp=p.context.new_cdp_session(p)
  def touch(t,x=0,y=0):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y}] if t not in ('touchEnd','touchCancel') else []})
  ev("Object.assign(state.settings,{glass41:true,glassRenderB9:'prism',cardView:'normal',motion62:true});applyTheme();openEntry(state.entries[0].id);mode885='deep';diagClear57();diagSet57(true)");wait(500)
  bar=p.locator('.v12-toolbar').first;assert bar.count();samples=[]
  for k in range(4):
   ev("stopRail86();document.querySelector('.v12-toolbar').scrollLeft=0");wait(350)
   box=bar.bounding_box();x=box['x']+min(box['width']-25,270);y=box['y']+box['height']/2
   touch('touchStart',x,y)
   for j in range(1,7):touch('touchMove',x-20*j,y);wait(18)
   touch('touchEnd');wait(1300)
   rows=ev("diagReport57().lifecycle96.rows.filter(r=>r.kind==='toolbar-scroll'&&r.effectiveMoveToFirstScrollMs97!=null)");assert rows
   samples.append(rows[-1])
  record(label+' toolbar repeated touch',{'samples':len(samples),'firstMoveP50':statistics.median(r['effectiveMoveToFirstScrollMs97'] for r in samples),'p95Median':statistics.median(r['windows'][0]['p95CallbackMs'] for r in samples),'rows':samples})
  # At left boundary, overshoot then reverse without lifting the finger.
  ev("stopRail86();document.querySelector('.v12-toolbar').scrollLeft=10");wait(100);box=bar.bounding_box();x=box['x']+100;y=box['y']+box['height']/2
  touch('touchStart',x,y)
  for shift in [20,40,60,90,60]:touch('touchMove',x+shift,y);wait(25)
  at=ev("document.querySelector('.v12-toolbar').scrollLeft");touch('touchCancel');wait(100)
  record(label+' reverse after boundary',{'scrollAfter30pxReverse':at})
  if label=='V101':
   assert at>=20,at
   commands=ev("diagReport57().lifecycle96.rows.filter(r=>r.kind==='toolbar-command99')");assert len(commands)>=5 and all(r['writes']<=r['moves'] and r['scope'].endswith('presentation') for r in commands),commands;record('V101 command samples',commands)
   # A new deliberate touch immediately after drag/cancel is not swallowed.
   ev("()=>{stopRail86();document.querySelector('.v12-toolbar').scrollLeft=0;window.toolActions99=[];window.originalActions99=actions;actions=function(a){toolActions99.push(a);return originalActions99.apply(this,arguments)}}");wait(120)
   btn=bar.locator('.tool').first;act=btn.get_attribute('data-act');btn.tap();wait(200);assert ev('toolActions99').count(act)==1,(act,ev('toolActions99'));record('V101 next toolbar click once',{'action':act});ev('()=>{actions=originalActions99}');
   if ev('overlay.children.length'):ev('closeModal()');wait(300)
   ev("document.activeElement?.blur();window.scrollTo(0,0)");wait(350)
   # Long press still pins the tool, not an accidental click/reorder.
   bar=p.locator('.v12-toolbar').first;ev("stopRail86();document.querySelector('.v12-toolbar').scrollLeft=0");wait(120);btn=bar.locator('.tool').first;act=btn.get_attribute('data-act');before=ev('k=>state.settings.pinnedTools.includes(k)',act);box=btn.bounding_box();assert ev('([x,y])=>!!document.elementFromPoint(x,y)?.closest(".tool")',[box['x']+box['width']/2,box['y']+box['height']/2]),box;touch('touchStart',box['x']+box['width']/2,box['y']+box['height']/2);wait(500);mode=ev('gesture17?.mode');touch('touchEnd');wait(150);assert ev('k=>state.settings.pinnedTools.includes(k)',act)!=before,(act,mode,box,ev('gesture17?.mode'));record('V101 toolbar hold-to-pin preserved')
  p.close()
 assert not errors,errors;b.close()
