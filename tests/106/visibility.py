"""Chromium with mock native storage; viewport resize is simulated, not Android IME."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys,os
root=Path(sys.argv[2]) if len(sys.argv)>2 else Path(__file__).resolve().parents[2]
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
html=re.sub(r'<script src="js/[^\"]+"></script>','',re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I));js=(root/'www/js/app-alpha1.js').read_text();results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=js);p.wait_for_timeout(250);p.evaluate(fixture);ev=p.evaluate;wait=p.wait_for_timeout
 def record(case,detail=None):
  assert not errors,errors;results.append({'case':case,'detail':detail});print('PASS',case,detail,flush=True);Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
 ev('''()=>{window.originalHeight104=visualViewport.height;window.fakeHeight104=originalHeight104;Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>fakeHeight104});window.resize104=h=>{fakeHeight104=h;visualViewport.dispatchEvent(new Event('resize'))};window.scrollLog104=[];const rawTo=window.scrollTo.bind(window);window.pan106=rawTo;for(const name of ['scrollTo','scrollBy']){const original=window[name].bind(window);window[name]=(...a)=>{scrollLog104.push(a);return original(...a)}};window.geometry104=i=>{let row=app.querySelector('.journal-line[data-line="'+i+'"]'),r=row.getBoundingClientRect(),area=safeArea115(row,viewport115(),state.settings.uiZoom/100),b=area&&{top:area.top,bottom:area.bottom,a:area.top+Math.max(state.settings.editorGapA2,state.settings.editorTopGapA6)*state.settings.uiZoom/100};return {y:scrollY,top:r.top,bottom:r.bottom,height:r.height,b,focused:row.contains(document.activeElement),visible:!!b&&r.top>=b.top-3&&r.bottom<=b.bottom+3}};window.focus104=i=>app.querySelector('.journal-line[data-line="'+i+'"] :is(textarea,[contenteditable])').focus({preventScroll:true});window.seed104=(mode,format,zoom,glass,toolbar,rows=45)=>{document.activeElement?.blur();resize104(originalHeight104);const e=state.entries[0];e.body=Array.from({length:rows},(_,i)=>'Synthetic row '+i).join('\\n');e.mode=format;e.editorMode=format;e.vitals=[];e.usages=[];Object.assign(state.settings,{editorLocateA2:mode,editorSmoothA2:false,uiZoom:zoom,glass41:glass,toolbarPosition:toolbar,defaultEditorMode:format,scrollNew49:true,animations:false});applyTheme();openEntry(e.id);window.scrollTo(0,0);scrollLog104.length=0};}''')
 # Simulate externally caused document pan while the IME geometry keeps changing.
 ev('''()=>{window.startWatch106=i=>{const own=window.samples106=[];window.watching106=true;const t=performance.now();const tick=()=>{if(!watching106||own!==samples106)return;const g=geometry104(i);samples106.push({ms:Math.round(performance.now()-t),top:g.top,bottom:g.bottom,edge:g.b.top,viewBottom:g.b.bottom,y:g.y,hidden:Math.max(0,g.height-Math.max(0,Math.min(g.bottom,g.b.bottom)-Math.max(g.top,g.b.top))),full:g.bottom<=g.b.top||g.top>=g.b.bottom,moves:scrollLog104.length});requestAnimationFrame(tick)};requestAnimationFrame(tick)};window.endWatch106=()=>{watching106=false;return samples106};window.place106=(i,top)=>{let g=geometry104(i);window.scrollTo({top:scrollY+g.top-top,behavior:'instant'})};}''')
 baseline=len(sys.argv)>3 and sys.argv[3]=='baseline'
 for fmt,glass in [('rich',True),('markdown',True),('rich',False)]:
  ev('a=>seed104("smart",a[0],100,a[1],"sticky-smart")',[fmt,glass]);wait(200);ev('place106(14,245)');wait(150)
  g=ev('geometry104(14)');assert g['visible'],g
  ev('scrollLog104.length=0;startWatch106(14);focus104(14);resize104(620)');wait(35)
  # Deliberate OS-like pan to fully hide row; continuous subsequent resize events.
  ev('pan106({top:scrollY+210,behavior:"instant"});resize104(530)');wait(42)
  first=ev('geometry104(14)');ev('resize104(520)');wait(45);ev('resize104(503)');wait(45);ev('resize104(470)');wait(450)
  final=ev('geometry104(14)');samples=ev('endWatch106()');moves=ev('scrollLog104.map(a=>a[0])');full=sum((q['ms']-p['ms']) for p,q in zip(samples,samples[1:]) if p['full']);worst=max(s['hidden'] for s in samples)
  detail={'early':first,'final':final,'fullHiddenSampleMs':full,'maxHiddenPx':worst,'appMoves':moves,'frames':samples}
  assert final['visible'],detail
  if not baseline:assert first['visible'] and full<=40 and len(moves)==1,detail
  record('injected pan '+fmt+' glass='+str(glass),detail)
 # Existing gap setting is not a reason to move an already physically visible smart row.
 ev('seed104("smart","rich",100,true,"sticky-smart");place106(14,160)');wait(200);g=ev('geometry104(14)');assert g['visible'] and g['top']<g['b']['a'],g
 ev('scrollLog104.length=0;focus104(14);resize104(470)');wait(550);g2=ev('geometry104(14)');moves=ev('scrollLog104');
 if not baseline:assert not moves and abs(g2['y']-g['y'])<=1,(g,g2,moves)
 record('smart near top physically visible',{'before':g,'after':g2,'moves':moves})
 # Same target after viewport shrink clips bottom: one minimal correction, no center snap.
 ev('seed104("smart","rich",100,true,"sticky-smart");place106(14,450)');wait(180);ev('scrollLog104.length=0;focus104(14);resize104(470)');wait(55);g=ev('geometry104(14)');wait(400);moves=ev('scrollLog104.map(a=>a[0])');g2=ev('geometry104(14)');
 if not baseline:assert g['visible'] and len(moves)==1 and g2['bottom']>=460,(g,g2,moves)
 record('bottom clipping guard',{'early':g,'final':g2,'moves':moves})
 # Close while active; intermediate height growth must not cause new placement.
 ev('seed104("center","rich",100,true,"sticky-smart");place106(14,250);focus104(14);resize104(470)');wait(450);ev('scrollLog104.length=0;resize104(525)');wait(45);ev('resize104(620)');wait(45);ev('resize104(originalHeight104)');wait(250);assert ev('scrollLog104.length===0&&!editorPosition115.active');record('gradual keyboard closure no extra moves')
 # User input cancellation before the queued guard executes.
 ev('seed104("smart","rich",100,true,"sticky-smart");place106(14,245);focus104(14);resize104(470);pan106(0,scrollY+220);app.dispatchEvent(new Event("touchmove"));scrollLog104.length=0');wait(300);assert ev('scrollLog104.length===0&&!editorPosition115.active');record('touch cancels pending guard')
 # Record every application write separately from the externally injected pan.
 ev('''()=>{
  const old=detail885;
  window.lifecycle117=[];
  detail885=(scope,name,data)=>{if(name.startsWith('editor-locate'))lifecycle117.push({...data,ms:performance.now()});return old(scope,name,data)};
  window.writes117=[];
  for(const name of ['scrollTo','scrollBy']){
   const raw=window[name];
   window[name]=(...args)=>{
    const from=scrollY, requested=(args[0]?.top??args[1])+(name==='scrollBy'?from:0);
    const result=raw(...args);
    writes117.push({from,requested,actual:scrollY,ms:performance.now(),height:visualViewport.height});
    return result;
   };
  }
  window.track117=i=>{writes117.length=lifecycle117.length=scrollLog104.length=0;startWatch106(i)};
 }''')
 def prepare(mode,fmt,y,fx,opened=False):
  ev('a=>{seed104(a[0],a[1],100,a[2],a[2]?"sticky-smart":"above");state.settings.editorSmoothA2=state.settings.animations=a[2];applyTheme()}',[mode,fmt,fx])
  wait(180)
  if opened:ev('resize104(470)')
  ev('y=>place106(14,y)',y);wait(100)
  ev('track117(14);focus104(14)')
 def finish(name,i=14):
  wait(510)
  data=ev('i=>({frames:endWatch106(),writes:writes117,events:lifecycle117,g:geometry104(i),active:editorPosition115.active})',i)
  frames=data['frames'];assert frames and not data['active'],name
  for key in ['full','hidden']:
   data[key+'Ms']=sum(q['ms']-p['ms'] for p,q in zip(frames,frames[1:]) if p[key]>(1 if key=='hidden' else 0))
  writes=data['writes']
  data['placements']=sum(r['stage']=='move' for r in data['events'])
  results.append({'case':name,'detail':data})
  Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2))
  print(name,len(writes),data['placements'],data['fullMs'],data['g'],flush=True)
  assert not errors and all(abs(r['actual']-r['requested'])<=1 for r in writes),name
  return data
 def centered(d):
  g=d['g'];b=g['b']
  assert abs(g['top']+g['bottom']-b['top']-b['bottom'])<4,g
  assert d['placements']==1 and d['fullMs']==0
  # Every intermediate write stays between the starting point and the final target.
  assert all((r['actual']-r['from'])*(g['y']-d['writes'][0]['from'])>=0 for r in d['writes'])
  assert all(f['top']>=f['edge']-2 for f in d['frames'])
 for fmt,fx,y in [('rich',True,185),('markdown',False,360),('rich',False,240),('markdown',True,335)]:
  prepare('center',fmt,y,fx)
  for h,ms in [(620,76),(545,32),(503,32),(470,20)]:
   ev('h=>resize104(h)',h);wait(ms)
  d=finish('center staged '+fmt+' '+str(fx))
  assert all(r['height']==470 for r in d['writes'])
  centered(d)
 prepare('center','rich',205,True,True)
 ev('focus104(15);focus104(16);focus104(15);endWatch106();startWatch106(15)')
 d=finish('rapid switch already open',15)
 centered(d)
 assert any(e['stage']=='blur' for e in d['events'])
 prepare('off','markdown',425,False)
 ev('resize104(470)')
 assert not finish('off IME')['writes']
 prepare('center','rich',370,True,True)
 wait(130);ev('window.before117=writes117.length;window.dispatchEvent(new WheelEvent("wheel"))')
 assert len(finish('wheel takeover')['writes'])==ev('before117')
 prepare('smart','markdown',240,False,True)
 ev('''()=>{const f=document.activeElement;f.setSelectionRange(1,4);f.dispatchEvent(new CompositionEvent("compositionstart",{bubbles:true}));f.dispatchEvent(new InputEvent("input",{bubbles:true,isComposing:true}));f.dispatchEvent(new CompositionEvent("compositionend",{bubbles:true}))}''')
 assert not finish('visible selected composition')['writes']
 # Use Chromium touch dispatch, not element.focus(), for the complete pointer path.
 for fmt,y,fx in [('rich',175,False),('markdown',360,True)]:
  ev('a=>{seed104("center",a[0],100,!a[1],"sticky-smart");state.settings.animations=state.settings.editorSmoothA2=a[1];applyTheme()}',[fmt,fx])
  wait(180);ev('y=>{resize104(470);place106(14,y)}',y);wait(120)
  point=ev('''()=>{track117(14);const r=app.querySelector('.journal-line[data-line="14"] :is(textarea,[contenteditable])').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}''')
  p.touchscreen.tap(*point)
  d=finish('touch '+fmt)
  assert d['g']['focused']
  centered(d)
  ev('track117(14)')
  p.keyboard.insert_text('中🙂')
  p.keyboard.press('Enter')
  p.keyboard.insert_text('後')
  d=finish('enter '+fmt)
  assert d['fullMs']==0 and d['placements']<=1
  assert ev('''()=>{const s=[...app.querySelectorAll('.journal-line :is(textarea,[contenteditable])')].map(f=>f.value??f.textContent).join('');return s.includes('中🙂')&&s.includes('後')}''')
 ev('seed104("smart","rich",100,true,"sticky-smart");place106(44,350)')
 wait(200)
 ev('''()=>{writes117.length=lifecycle117.length=0;app.querySelector('.add-line').click();startWatch106(45)}''')
 d=finish('append via action',45)
 assert d['g']['visible'] and d['placements']<=1
 ev('seed104("off","markdown",100,false,"above");place106(44,350)')
 wait(200)
 ev('''()=>{writes117.length=lifecycle117.length=0;app.querySelector('.add-line').click();startWatch106(45)}''')
 assert not finish('off append',45)['writes']
 b.close()
