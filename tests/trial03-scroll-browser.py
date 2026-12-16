"""Trial03 inherited B4 smoke and behavioral regressions on generated Android web payload; synthetic data."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import re,os
root=Path(__file__).resolve().parent.parent
p=root/'www'
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');page.set_default_timeout(5000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(p/'index.html').read_text();html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',html,flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
 page.set_content(html);page.add_script_tag(content=mock);page.add_script_tag(content=(p/'js/app-alpha1.js').read_text());page.wait_for_timeout(250);assert not errors,errors
 page.evaluate("""(()=>{let base=Date.now();state=sanitize({version:9,settings:{...state.settings,cardView:'grid',homeRecent56:'compact',animations:true,expandAnim32:true,animationSpeed:180,commonNames:['示例别名']},entries:Array.from({length:7},(_,i)=>({id:'synthetic-'+i,title:i===0?'短置顶':i===1?'长置顶':'合成记录 '+i,body:i%2?'合成测试正文与较长内容。'.repeat(25):'短内容',date:day(new Date(base-i*86400000)),updated:base-i*100000,created:base-i*100000,tags:[],group:'A',favorite:i===0,pinned32:i<2,substances:[{id:'s'+i,name:'示例物质'}]}))});save();go('home');renderHome()})()""")
 page.wait_for_timeout(150)

 # Use real editor and long synthetic lines; scroll around summary trigger and body cap.
 page.evaluate("state.settings.animations=false;state.settings.contextStickyB4=true;state.settings.bodySticky47=true;state.settings.toolbarPosition='sticky-smart';state.settings.workLayout49='independent';state.settings.uiZoom=100;go('home');openEntry('synthetic-0');current().body=Array.from({length:80},(_,i)=>'第 '+i+' 行：合成正文样例 <mark>测试高亮文字</mark>\\n').join('');preview=true;editor();window.scrollTo(0,0)")
 page.wait_for_timeout(180)
 geometry="""()=>{let s=document.querySelector('.editor-shell'),h=s.querySelector('.editbar'),d=s.querySelector('.dock46'),c=s.querySelector('.compact-context'),b=s.querySelector('.line-editor'),a=document.querySelector('.context-sticky-b4'),cap=b.querySelector('.body-cap51'),r=x=>x?.getBoundingClientRect(),z=state.settings.uiZoom/100||1;let br=r(b),clip=getComputedStyle(b).clipPath,cut=clip.includes('#editor-body-clip')?+document.querySelector('#editor-body-clip path').getAttribute('d').split(' ')[2]:parseFloat(clip.slice(6))||0;return {y:scrollY,head:[r(h).top,r(h).bottom],dock:d?[r(d).top,r(d).bottom]:null,ctx:r(c).bottom,summary:a&&!a.hidden?{top:r(a).top,bottom:r(a).bottom,edge:+a.dataset.visibleEdgeT3,progress:+a.style.getPropertyValue('--context-reveal-t3')}:null,body:[br.top,br.bottom],cut,cap:cap&&cap.classList.contains('pinned51')?r(cap).top:null,rows:[...b.querySelectorAll('[data-row-fade-t3]')].map(x=>({t:r(x).top,b:r(x).bottom,cut:parseFloat(x.style.getPropertyValue('--row-cut-t3')),mask:getComputedStyle(x).maskImage})),glass:getComputedStyle(b).backdropFilter,headGlass:getComputedStyle(h).backdropFilter,dockGlass:d?getComputedStyle(d).backdropFilter:null,scrollHeight:document.documentElement.scrollHeight,z}}"""
 # Scroll by 2 CSS px near the point where the original context disappears. Check no jump
 # in document height or navigation position; dock is below the actually revealed summary.
 for mode in ['sticky-smart','sticky-top','sticky-bottom','above','below']:
  page.evaluate("m=>{state.settings.toolbarPosition=m;editor();window.scrollTo(0,0)}",mode);page.wait_for_timeout(100)
  g=page.evaluate(geometry);start=max(0,int(g['ctx']-g['head'][1]-30));samples=[]
  for y in range(start,start+92,4):
   page.evaluate("y=>window.scrollTo(0,y)",y);page.wait_for_timeout(25);samples.append(page.evaluate(geometry))
  assert len({a['scrollHeight'] for a in samples})==1,(mode,samples)
  assert max(a['head'][0] for a in samples)-min(a['head'][0] for a in samples)<2,(mode,samples)
  active=[a for a in samples if a['summary']]
  assert active and any(0<a['summary']['progress']<1 for a in active),mode
  assert all(a['summary']['top']>=a['head'][1]-1 for a in active),mode
  if mode in ['sticky-smart','sticky-top']:
   assert all(a['dock'][0]>=a['summary']['edge']-1 for a in active),(mode,active)
  assert all(y['summary']['progress']>=x['summary']['progress']-0.03 for x,y in zip(active,active[1:])),mode
  reverse=[]
  for y in reversed(range(start,start+92,4)):
   page.evaluate("y=>window.scrollTo(0,y)",y);page.wait_for_timeout(15);a=page.evaluate(geometry);reverse.append(a['summary']['progress'] if a['summary'] else 0)
  assert all(y<=x+.03 for x,y in zip(reverse,reverse[1:])) and reverse[-1]==0,(mode,reverse)
  print('PASS scroll-linked summary, stable header/document height',mode,[(a['y'],round(a['summary']['progress'],2) if a['summary'] else 0) for a in samples],flush=True)
 # Across both editor layouts, both summary states and all toolbar positions, find a real
 # intersecting row. The frame stays independent, with a 5px clear gutter + 9px ramp.
 count=0
 for layout in ['independent','unified']:
  for sticky in [False,True]:
   for mode in ['sticky-smart','sticky-top','sticky-bottom','above','below']:
    page.evaluate("x=>{Object.assign(state.settings,{workLayout49:x[0],contextStickyB4:x[1],toolbarPosition:x[2]});applyTheme();editor();window.scrollTo(0,850)}",[layout,sticky,mode]);page.wait_for_timeout(70)
    found=False
    for y in range(850,1000,11):
     page.evaluate("y=>window.scrollTo(0,y)",y);page.wait_for_timeout(15);g=page.evaluate(geometry)
     if not g['rows']:continue
     edge=g['body'][0]+g['cut']*g['z']
     assert all(abs((r['cut']-5)*g['z']+r['t']-edge)<1.1 and 'linear-gradient' in r['mask'] for r in g['rows']),(layout,sticky,mode,g)
     assert len(g['rows'])<5,g
     assert page.evaluate("""edge=>{
      const body=document.querySelector('.line-editor'),rect=body.getBoundingClientRect();
      const x=(rect.left+rect.right)/2;
      const hits=y=>document.elementsFromPoint(x,y).some(node=>body.contains(node));
      return !hits(edge-2)&&hits(edge+10);
     }""",edge),(layout,sticky,mode,edge)
     found=True;break
    assert found,(layout,sticky,mode,g)
    page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(50);assert not page.evaluate(geometry)['rows']
    count+=1
 print('PASS actual row mask / clear gutter / stale mask cleanup',count,'combinations',flush=True)
 # Preserve real editor nodes and raw source on scroll; no document height or format change.
 page.evaluate("state.settings.contextStickyB4=true;state.settings.toolbarPosition='sticky-smart';state.settings.workLayout49='independent';editor();window.scrollTo(0,0);window.t3Body=current().body;window.t3Node=document.querySelector('.journal-line');window.t3Height=document.documentElement.scrollHeight")
 for y in [500,1000,800,300,0]:
  page.evaluate("y=>window.scrollTo(0,y)",y);page.wait_for_timeout(40)
  assert page.evaluate("current().body===t3Body&&document.querySelector('.journal-line')===t3Node&&document.documentElement.scrollHeight===t3Height")
 print('PASS scroll preserves source, editor node and document height',flush=True)
 # Real computed material audit. Cover theme, glass, sizes; keep all existing settings.
 for theme in ['dark','light']:
  for glass in [False,True]:
   page.evaluate("x=>{state.settings.theme=x[0];state.settings.glass41=x[1];applyTheme();editor();window.scrollTo(0,850)}",[theme,glass]);page.wait_for_timeout(75)
   g=page.evaluate(geometry);print('MATERIAL',theme,glass,page.evaluate("document.documentElement.dataset.glass41"),g['glass'],g['headGlass'],g['dockGlass'],flush=True)
   assert ('blur(' in g['glass']) if glass else g['glass']=='none',g
 page.evaluate("state.settings.workLayout49='unified';state.settings.toolbarPosition='sticky-smart';state.settings.glass41=true;applyTheme();editor();window.scrollTo(0,850)");page.wait_for_timeout(100);assert page.evaluate(geometry)['glass']=='none'
 print('PASS unified workspace uses single frost; independent body retains DIY filter',flush=True)
 page.evaluate("state.settings.workLayout49='independent';applyTheme()")
 for zoom in [70,100,140]:
  for w in [320,393,480]:
   page.set_viewport_size({'width':w,'height':852});page.evaluate("z=>{state.settings.uiZoom=z;applyTheme();editor();window.scrollTo(0,1100)}",zoom);page.wait_for_timeout(70);g=page.evaluate(geometry)
   if g['summary']:assert g['dock'][0]>=g['summary']['edge']-2,(zoom,w,g)
   assert g['head'][1]>g['head'][0],g
 print('PASS nine width/zoom combinations',flush=True)
 assert not errors,errors
 b.close()
