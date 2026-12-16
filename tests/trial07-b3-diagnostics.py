"""Trial07 B3 opt-in diagnostics. Real Chromium touch events, synthetic data, mocked Android bridge."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,sys,os
root=Path(__file__).resolve().parents[1];www=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
res={'cases':[],'errors':[]};
def ck(name,ok,detail=None):
 res['cases'].append(dict(name=name,ok=bool(ok),detail=detail));(out/'results.json').write_text(json.dumps(res,ensure_ascii=False,indent=2));print(name,ok,detail,flush=True);assert ok,(name,detail)
fixture='''()=>{let t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:true,glass41:false,cardView:'normal',uiZoom:100,settingsMode56:'overview',rememberSettings42:true,backup32:false,folderAutoA2:false,recentEnabled37:false},entries:Array.from({length:55},(_,i)=>({id:'PRIVATE_ID_'+i,title:'PRIVATE_TITLE_'+i,body:'PRIVATE_BODY_'.repeat(15),date:day(new Date(t-(i%15)*86400000)),created:t-i*1000,updated:t-i*1000,group:i<4?'PRIVATE_GROUP_SMALL':'PRIVATE_GROUP_OTHER'})),groups:['PRIVATE_GROUP_SMALL','PRIVATE_GROUP_OTHER','PRIVATE_GROUP_EMPTY']});recent35=[];query='';filter='all';groupFilter='all';groupMode=false;scope44=null;calendarInfoB8=null;month=new Date();selectedDate=null;save();applyTheme();go('home')}'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.set_default_timeout(5000);p.on('pageerror',lambda e:res['errors'].append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(100);p.evaluate(fixture);p.wait_for_timeout(180)
 p.evaluate('window.originalGo57=go;window.originalRender57=render;go("calendar");go("home")');p.wait_for_timeout(120)
 ck('default off and no sampling hooks',p.evaluate('!diagOn57&&diagRows57.length===0&&diagHooks57.length===0&&go===originalGo57&&render===originalRender57'))
 p.evaluate("go('settings');rootSettings56();openSettings55('about','perfT7B3')");p.wait_for_timeout(250)
 ck('registered real settings page',p.locator('.perf-panel57').is_visible() and p.locator('[data-perf-toggle=sampling]').is_visible())
 p.screenshot(path=str(out/'diagnostic-disabled.png'))
 p.locator('[data-perf-toggle=sampling]').tap();p.wait_for_timeout(80)
 ck('enable attaches hooks once',p.evaluate('diagOn57&&diagHooks57.length>=20&&go!==originalGo57'))
 p.locator('[data-perf-toggle=monitor]').tap();p.wait_for_timeout(650)
 ck('monitor optional and visible',p.locator('.perf-monitor57').count()==1 and p.evaluate('diagFloat57&&diagFrameWindow57.length>0'))
 p.locator('[data-perf-toggle=monitor]').tap();ck('monitor removed without disabling sampling',p.evaluate('diagOn57&&!diagFloat57&&!diagMonitorFrame57&&!diagMonitorEl57'))
 # Real trusted touch down/up with 80ms dwell; coordinates never exported.
 cdp=p.context.new_cdp_session(p)
 def tap(sel,hold=75):
  target=p.locator(sel).first;target.scroll_into_view_if_needed();box=target.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
  cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});p.wait_for_timeout(hold);cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});p.wait_for_timeout(240)
 tap('.nav [data-act=calendar]');tap('.nav [data-act=home]');tap('.nav [data-act=calendar]');tap('.nav [data-act=home]');
 rows=p.evaluate('diagReport57().operations');h=[r for r in rows if r['kind']=='nav:home' and r['source']=='trusted-click'];last=h[-1];print('trusted sample',last['input'],flush=True)
 ck('trusted touch timing and frame separation',len(h)>=2 and last['input']['trusted'] and last['input']['pointer']=='touch' and last['input']['holdMs']>=50 and last['input']['releaseToClickMs']>=0 and last['firstRaf']<=last['secondRaf'] and last['status']=='complete',{'input':last['input'],'firstRaf':last['firstRaf'],'secondRaf':last['secondRaf']})
 ck('nested function and cache markers',any(s['name']=='go' for s in last['spans']) and any(s['name']=='renderHome' for s in last['spans']) and any(s['depth']>0 for s in last['spans']) and any(c['layer']=='page-shell:home' for c in last['cache']),{'spans':len(last['spans']),'cache':last['cache']})
 ck('55 cards and layout metadata',last['archiveCards']==55 and last['renderedCards']==55 and last['meta']['totalRecords']==55 and last['meta']['glass']=='off')
 p.evaluate("groupFilter='g:PRIVATE_GROUP_SMALL';renderHome()")
 # actual group format is checked from the live rendered records rather than assuming prefix.
 print('small group actual',p.evaluate('visibleEntries().length'),flush=True)
 tap('.nav [data-act=calendar]');tap('.nav [data-act=home]');small=p.evaluate('diagReport57().operations.filter(r=>r.kind===\'nav:home\').at(-1)');ck('filtered group reports actual cardinality without name',small['meta']['groupSelection']=='filtered' and small['renderedCards']==4,{'cards':small['renderedCards']})
 p.evaluate("groupFilter='g:PRIVATE_GROUP_EMPTY';renderHome()")
 tap('.nav [data-act=calendar]');tap('.nav [data-act=home]');empty=p.evaluate('diagReport57().operations.filter(r=>r.kind===\'nav:home\').at(-1)');ck('empty group reports zero cards',empty['renderedCards']==0)
 p.evaluate("groupFilter='all';renderHome()")
 tap('.entry[data-open]');ck('record open captured',p.evaluate("diagRows57.some(r=>r.kind==='record:open'&&r.to==='editor'&&r.spans.some(s=>s.name==='openRecord'))"))
 tap('.editbar [data-act=back]');ck('record return captured',p.evaluate("diagRows57.some(r=>r.kind==='record:back'&&r.to==='home')"))
 tap('.nav [data-act=settings]');p.evaluate('rootSettings56()');p.wait_for_timeout(240)
 tap('.overview-categories56 button:has-text("数据与备份")');tap('.settings-list55 button:has-text("备份与恢复")');p.wait_for_timeout(450)
 ck('settings detail and deferred backup separately measured',p.evaluate("diagRows57.some(r=>r.kind==='settings:detail'&&r.source==='trusted-click'&&r.detail==='backup'&&r.spans.some(s=>s.name==='openSettingsDetail'))&&diagRows57.some(r=>r.spans.some(s=>s.name==='backupOverviewWork'))"))
 # Artificial long task exercises feature detection, not application performance.
 p.evaluate('(()=>{let t=performance.now();while(performance.now()-t<85){}})()');p.wait_for_timeout(120)
 ck('long task supported or explicitly unavailable',p.evaluate('!diagLongSupport57||diagTasks57.some(x=>x.durationMs>=50)'))
 # Real click/tap cancelled or synthetic must not borrow previous gesture.
 p.evaluate("go('home');app.querySelector('.nav [data-act=calendar]').click()") ;p.wait_for_timeout(200)
 ck('synthetic click not mistaken for touch',p.evaluate("diagRows57.some(r=>r.source==='synthetic-click'&&r.input.holdMs===null&&!r.input.trusted)"))
 p.evaluate("go('settings');openSettings55('about','perfT7B3')");p.wait_for_timeout(250)
 p.locator('[data-perf-action=refresh]').tap();p.screenshot(path=str(out/'diagnostic-enabled.png'))
 ck('statistics reflect samples',int(p.locator('[data-perf-stat=operations]').inner_text())>0)
 p.locator('[data-perf-toggle=sampling]').tap();p.wait_for_timeout(100)
 ck('stop restores original function identity and keeps report',p.evaluate('!diagOn57&&diagHooks57.length===0&&go===originalGo57&&render===originalRender57&&diagRows57.length>0'))
 p.evaluate("window.MJDataNative.exportFile=async a=>{window.perfExport57=a;return {cancelled:false}}")
 p.locator('[data-perf-action=export]').tap();p.wait_for_timeout(150);export=p.evaluate('window.perfExport57');report=json.loads(export['content']);(out/'sample-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
 ck('native JSON export privacy and schema',export['name']==f'MomentJournal-Performance-V{report["versionCode"]}.5.json' and export['mime']=='application/json' and report['versionCode']==int(re.search(r"\bversionCode\s+(\d+)",(root/'android/app/build.gradle').read_text()).group(1)) and 'PRIVATE_' not in export['content'] and 'verifier' not in export['content'] and bool(report['operations']),{'ops':len(report['operations']),'bytes':len(export['content'])})
 p.locator('[data-perf-action=records]').tap();ck('record dialog accessible',p.locator('.perf-records57 details').count()>0);p.evaluate('closeModal()')
 p.locator('[data-perf-action=clear]').tap();ck('clear empties both buffers',p.evaluate('diagRows57.length===0&&diagTasks57.length===0&&diagSeq57===0'))
 p.locator('[data-perf-toggle=sampling]').tap();p.evaluate('''()=>{for(let i=0;i<300;i++){const op=diagStartOp57('nav:home','programmatic');diagFinish57(op,'superseded')}let r=diagReport57();return r}''')
 ck('ring buffer bounded and counts dropped',p.evaluate('diagRows57.length===256&&diagDropped57===44'))
 p.evaluate('''()=>{let op=diagStartOp57('nav:home','programmatic');for(let i=0;i<200;i++)diagWrap57('testFixed',()=>{})();diagFinish57(op,'complete')}''');ck('per-operation span limit',p.evaluate('diagRows57.at(-1).spans.length===96&&diagRows57.at(-1).omittedSpans===104'))
 p.evaluate("security21.appLock39=true;security21.verifier='SYNTHETIC_LOCK';lockStartup39()")
 ck('app lock clears telemetry and detaches hooks',p.evaluate('startupLocked39&&!diagOn57&&!diagFloat57&&diagHooks57.length===0&&diagRows57.length===0&&diagTasks57.length===0&&!diagMonitorEl57'))
 ck('no browser exceptions',not res['errors'],res['errors']);b.close()
