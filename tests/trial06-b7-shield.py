"""Desktop Chromium visual and touch regression, using synthetic records only.
Usage: python tests/trial06-b7-shield.py BASE_WWW CANDIDATE_WWW OUTPUT
This is not Android compositor reproduction or performance validation.
"""
import io,json,os,re,sys,statistics,math
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base,new,out=map(Path,sys.argv[1:4]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture='''x=>{closeModal();closeSelect();if(view==='editor')go('home');const t=1760000000000;state=sanitize({version:9,settings:{...defaults().settings,glass41:x.glass,glassBlur41:8,animations:false,contextStickyB4:x.context,bodySticky47:x.cap,toolbarPosition:x.toolbar,workLayout49:x.layout,bodyAlpha49:100,uiZoom:x.zoom,language:'zh-CN',defaultEditorMode:x.mode,themePreset:'classic',restorePos32:false},entries:[{id:'b7',title:'合成测试记录',date:'2026-12-11',updated:t,created:t,body:Array.from({length:x.rows},(_,i)=>i<13||x.rows>25?'合成正文 第 '+i+' 行：示例文字':'').join('\\n'),tags:[],group:'测试',context:{food:'示例'}}]});applyTheme();go('home');openEntry('b7');scrollTo(0,0);window.originalB7=current().body;window.originalRowB7=app.querySelector('.journal-line')}'''
geom='''()=>{const sh=app.querySelector('.editor-shell'),b=sh.querySelector('.line-editor'),d=sh.querySelector('.dock46:not(.bottom46)'),h=sh.querySelector('.editbar'),c=sh.querySelector('.compact-context[data-sticky-active-b4]'),cap=b.querySelector('.body-cap51');const r=e=>e?.getBoundingClientRect(),br=r(b),dr=r(d),hr=r(h),cr=r(c),ar=r(cap),z=state.settings.uiZoom/100||1,css=getComputedStyle(b),clip=css.clipPath,pin=d&&stickyDockPinned52(sh,dr,getComputedStyle(d),z),rounded=cap?.classList.contains('pinned51')||false;const expected=Math.max(hr.bottom,cr?.bottom||hr.bottom,pin&&(d.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)?dr.bottom:hr.bottom,rounded?ar.top:hr.bottom);const shield=sh.querySelector('.body-shield-b7:not([hidden])'),sr=shield?.getBoundingClientRect();const raw=clip.startsWith('inset(')?clip.match(/^inset\\((-?[\\d.]+)/):clip.includes('#editor-body-clip')?document.querySelector('#editor-body-clip path')?.getAttribute('d')?.match(/^M \\S+ (-?[\\d.]+)/):null;const cut=sr?(sr.bottom-br.top)/z:raw?+raw[1]:null,edge=sr?sr.bottom:cut===null?br.top:br.top+cut*z;const hit=y=>b.contains(document.elementFromPoint((br.left+br.right)/2,y));return {y:scrollY,doc:document.documentElement.scrollHeight,expected,edge,cut,rounded,pin:!!pin,clip,backend:sr?'shield':clip.includes('#editor-body-clip')?'svg':'none',glass:document.documentElement.dataset.glass41,blur:css.backdropFilter,will:css.willChange,body:[br.left,br.top,br.right,br.bottom],hitAbove:cut!==null&&expected>2&&expected<innerHeight-10?hit(expected-2):null,hitBelow:expected+16<br.bottom&&expected+16<innerHeight&&cut!==null?hit(expected+16):null,preserved:originalB7===current().body&&originalRowB7===b.querySelector('.journal-line')}}'''
scenarios=[dict(glass=g,cap=c,context=t,zoom=z,layout='independent',toolbar='sticky-smart',mode='rich',rows=25) for g in [False,True] for c,t,z in [(True,False,100),(True,True,100),(True,True,120),(False,False,100)]]
scenarios += [dict(glass=g,cap=True,context=True,zoom=100,layout='unified',toolbar=m,mode='markdown',rows=25) for g in [False,True] for m in ['sticky-smart','sticky-top','above','sticky-bottom']]
results={'scenarios':[],'visual':[],'touch':[],'errors':[]}
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for label,w in [('phase2',base),('b7',new)]:
  p=browser.new_page(viewport={'width':393,'height':852},device_scale_factor=1,is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:results['errors'].append(str(e)));h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(w/'index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(w/'js/app-alpha1.js').read_text());p.wait_for_timeout(100)
  for i,s in enumerate(scenarios):
   p.evaluate(fixture,s);p.wait_for_timeout(55);samples=[]
   for y in [0,300,900,1400,700,0]:
    p.evaluate('y=>scrollTo(0,y)',y);p.wait_for_timeout(42);g=p.evaluate(geom);samples.append(g)
    assert g['preserved'],(label,i,g)
    if g['cut'] is not None and g['body'][3]>g['expected']+1:
     assert abs(g['edge']-g['expected'])<1.6,(label,i,g)
     assert g['hitAbove'] is not True and g['hitBelow'] is not False,(label,i,g)
     if label=='b7':assert g['backend']==('svg' if s['glass'] else 'shield'),(i,g)
     if label=='b7' and not s['glass']:assert g['clip']=='none',(i,g)
    if y==900 and i in [0,1,2,4,5,6]:
     p.screenshot(path=str(out/f'{label}-case{i}.png'))
     if not s['glass'] and g['cut'] is not None:
      im=Image.open(out/f'{label}-case{i}.png').convert('RGB');x=round(g['body'][0]+24);y0=round(g['expected']+15);y1=min(y0+70,round(g['body'][3])-2,im.height);pixels=[im.getpixel((x,v)) for v in range(y0,y1)];assert pixels
      results['visual'].append({'version':label,'case':i,'dominant':list(max(set(pixels),key=pixels.count))})
   assert abs(samples[0]['doc']-samples[-1]['doc'])<2 and samples[-1]['cut'] is None,(label,i,samples[-1])
   results['scenarios'].append({'version':label,'case':i,'settings':s,'samples':samples})
  for glass in [False,True]:
   p.evaluate(fixture,dict(glass=glass,cap=True,context=False,zoom=100,layout='independent',toolbar='sticky-smart',mode='rich',rows=100));p.wait_for_timeout(70);p.evaluate('scrollTo(0,900)');p.wait_for_timeout(80)
   cdp=p.context.new_cdp_session(p);frames=[]
   for start,end in [(700,260),(115,650),(700,240),(115,650)]:
    old=p.evaluate('scrollY');cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':198,'y':start,'id':1}]})
    for j in range(1,7):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':198,'y':start+(end-start)*j/6,'id':1}]})
    cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});p.wait_for_timeout(100);g=p.evaluate(geom);frames.append({'start':start,'end':end,'old':old,**g});assert g['preserved'],g
   p.wait_for_timeout(250);p.screenshot(path=str(out/f'{label}-touch-{glass}.png'));p.evaluate('scrollTo(0,0)');p.wait_for_timeout(120);assert p.evaluate(geom)['cut'] is None
   results['touch'].append({'version':label,'glass':glass,'frames':frames,'positive':any(x['y']>x['old']+10 for x in frames),'negative':any(x['y']<x['old']-10 for x in frames)});cdp.detach()
  if label=='b7':
   p.evaluate(fixture,dict(glass=False,cap=True,context=False,zoom=100,layout='independent',toolbar='sticky-smart',mode='rich',rows=25));p.wait_for_timeout(55);p.evaluate('scrollTo(0,900)');p.wait_for_timeout(55);modes=[]
   for glass in [False,True,False]:
    p.evaluate('g=>{state.settings.glass41=g;applyTheme();scheduleDock46()}',glass);p.wait_for_timeout(80);m=p.evaluate(geom);modes.append([m['backend'],m['will']]);assert m['backend']==('svg' if glass else 'shield'),m
   results['live_switch']=modes
  p.close()
 browser.close()
for a in [x for x in results['visual'] if x['version']=='phase2']:
 c=next(x for x in results['visual'] if x['case']==a['case'] and x['version']=='b7');assert max(abs(x-y) for x,y in zip(a['dominant'],c['dominant']))<=3,(a,c)
assert not results['errors'],results['errors']
(out/'sticky-results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
print(json.dumps({'scenarios':len(results['scenarios']),'samples':sum(len(x['samples']) for x in results['scenarios']),'visual':results['visual'],'touch':[{k:v for k,v in x.items() if k!='frames'} for x in results['touch']],'live_switch':results.get('live_switch'),'errors':results['errors']},ensure_ascii=False,indent=2))
