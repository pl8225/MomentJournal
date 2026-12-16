"""Offline trusted taps on the Android payload. Arguments: WWW RESULT.json."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import hashlib, json, os, re, sys
www, dest=map(Path,sys.argv[1:3])
mock=(Path(__file__).parent/'alpha3-browser.py').read_text(encoding='utf8').split("mock='''",1)[1].split("'''",1)[0]
js=(www/'js/app-alpha1.js').read_bytes()
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(encoding='utf8'),flags=re.I)
html=re.sub(r'<script src="js/[^"]+"></script>','',html)
report=dict(bundleSHA256=hashlib.sha256(js).hexdigest(),cases=[],errors=[])
setup=r"""x=>{
 const d=day(),t=Date.now();
 state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',glass41:x.glass,glassRenderB9:x.mode,
   animations:x.anim,animationSpeed:160,pageAnim32:true,cardView:x.card,sort:'updated',recentEnabled37:true,
   uiZoom:x.zoom,contextStickyB4:true,toolbarPosition:'sticky-smart',restorePos32:true},
   entries:Array.from({length:x.n},(_,i)=>({id:'route-'+i,date:d,created:t-i*1000,updated:t-i*1000,
       title:'合成 '+i,group:i%2?'乙':'甲',tags:[],body:i===x.target?'合成正文\n'.repeat(x.rows):'样例'}))});
 recent35=[];groupMode=false;scope44=null;query='';filter='all';groupFilter='all';month=new Date();selectedDate=null;
 applyTheme();go('home')
}"""
cases=[(10,80,'normal',False,'quality',False,100),(55,300,'compact',True,'quality',True,100),
       (100,80,'grid',True,'balanced',True,120),(500,300,'large',True,'performance',False,100)]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True)
 for route in ['home','calendar']:
  for i,(n,rows,card,glass,mode,anim,zoom) in enumerate(cases):
   cfg=dict(n=n,rows=rows,target=n//2,card=card,glass=glass,mode=mode,anim=anim,zoom=zoom)
   p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN',offline=True)
   p.set_default_timeout(7500)
   p.on('pageerror',lambda err:report['errors'].append(str(err)))
   p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=js.decode())
   p.wait_for_timeout(100);p.evaluate(setup,cfg);p.wait_for_timeout(320)
   def tap(s):
    p.locator(s).first.tap();p.wait_for_timeout(360 if anim else 125)
   if route=='calendar':
    tap('.nav [data-act=calendar]');tap('.calcell.today')
   sel=f'.list .entry[data-open="route-{n//2}"] h3'
   p.locator(sel).first.evaluate("e=>e.scrollIntoView({block:'center'})");p.wait_for_timeout(260)
   def pos():
    return p.evaluate("""s=>({view,day:selectedDate,month:day(month),y:scrollY,top:app.querySelector(s)?.getBoundingClientRect().top,
     count:app.querySelectorAll('.list .entry').length})""",sel)
   before=pos();tap(sel)
   assert p.evaluate("view==='editor' && current().id")==f'route-{n//2}'
   p.evaluate("scrollTo(0,800)");p.wait_for_timeout(140)
   method=['button','button','escape','androidBack'][i]
   if method=='button':tap('.editbar [data-act=back]')
   elif method=='escape':p.keyboard.press('Escape')
   else:p.evaluate('window.androidBack()')
   p.wait_for_timeout(380)
   after=pos()
   ok=(before['view']==after['view']==route and before['day']==after['day'] and before['month']==after['month']
       and before['count']==after['count']==n and abs(before['top']-after.get('top',-500))<3)
   report['cases'].append(dict(**cfg,route=route,method=method,before=before,after=after,ok=ok))
   print(route,method,n,before,after,ok,flush=True)
   dest.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
   p.close()
 b.close()
assert len(report['cases'])==8 and all(r['ok'] for r in report['cases']) and not report['errors']
