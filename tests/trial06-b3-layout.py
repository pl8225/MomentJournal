"""High padding/spacing regression, synthetic fixture only. Capture actual card/date/fold geometry."""
import sys,os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent;www=Path(sys.argv[1]);out=Path(sys.argv[2]);strict='--strict' in sys.argv
out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
res=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(150)
 for mode in ['grid','normal','compact','large']:
  for width,zoom,pad,gap in ([(393,100,32,32),(320,140,32,32),(480,70,4,0)] if mode=='grid' else [(393,100,32,32),(393,100,14,10)]):
   p.set_viewport_size({'width':width,'height':852})
   for ht in (['row','fixed','waterfall'] if mode=='grid' else ['row']):
    p.evaluate('''x=>{closeModal();exitRecordSelection57();let d=day(),t=Date.now();state=sanitize({version:9,settings:{...state.settings,language:'zh-CN',animations:false,cardView:x.mode,gridHeightTrial01:x.ht,gridSingleTrial01:'half',gridDatesTrial01:'existing',homeDateFormat:'YYYY年MM月DD日 · dddd',cardPad54:x.pad,cardGap54:x.gap,uiZoom:x.zoom,homeHeader56:'compact',recentEnabled37:false,sort:'updated',pinnedCollapsedTrial02:true},entries:Array.from({length:5},(_,i)=>({id:'grid'+i,title:'较长的合成记录标题 '+i,date:d,created:t-i*1000,updated:t-i*1000,body:'测试正文与文字统计。'.repeat(i+10),tags:[],group:'甲',pinned32:i===0}))});query='';filter='all';groupFilter='all';groupMode=false;scope44=null;applyTheme();go('home');renderHome();scrollTo(0,0)}''',dict(mode=mode,ht=ht,pad=pad,gap=gap,zoom=zoom));p.wait_for_timeout(170)
    def geom():return p.evaluate('''()=>{let btn=app.querySelector('.pin-toggle-trial02'),wrap=app.querySelector('.pin-wrap-trial02'),lab=wrap.nextElementSibling,card=app.querySelector('[data-open=grid1]'),r=e=>e.getBoundingClientRect(),z=state.settings.uiZoom/100,stats=card.querySelector('.grid-count-trial01'),dates=card.querySelector('.entry-dates'),star=card.querySelector('.star'),menu=card.querySelector('.entry-more19'),first=wrap.querySelector('.entry');return {fold:r(wrap).height/z,headingGap:(r(lab).top-r(btn).bottom)/z,groupCardGap:lab.matches('.daylabel')?(r(card).top-r(lab).bottom)/z:null,pinCardGap:(r(first).top-r(btn).bottom)/z,pinEndGap:(r(lab).top-r(first).bottom)/z,cardW:r(card).width/z,cardH:r(card).height/z,padding:parseFloat(getComputedStyle(card).paddingLeft),dateW:r(dates).width/z,dateH:r(dates).height/z,countW:stats?r(stats).width/z:null,countH:stats?r(stats).height/z:null,actionAxis:Math.abs(r(star).left+r(star).width/2-r(menu).left-r(menu).width/2)/z,countOverflow:stats?[...stats.children].some(e=>e.scrollWidth>e.clientWidth+2):false,configured:state.settings.cardPad54,storedGap:state.settings.cardGap54}}''')
    closed=geom()
    if mode=='grid' and width==393 and ht=='row':p.locator('#entries').screenshot(path=str(out/'grid-collapsed.png'))
    p.evaluate("state.settings.pinnedCollapsedTrial02=false;syncPinTrial02(true)");p.wait_for_timeout(220);opened=geom()
    if mode=='grid' and width==393 and ht=='row':p.locator('#entries').screenshot(path=str(out/'grid-open.png'))
    p.evaluate("state.settings.pinnedCollapsedTrial02=true;syncPinTrial02(true)");p.wait_for_timeout(220);closed2=geom()
    res.append(dict(mode=mode,ht=ht,width=width,zoom=zoom,pad=pad,gap=gap,closed=closed,opened=opened,closed2=closed2))
    assert closed['configured']==pad and closed['storedGap']==gap
    if strict:
     assert abs(closed['fold'])<=2 and abs(closed2['fold'])<=2,(mode,ht,closed,closed2)
     assert abs(closed['headingGap']-closed2['headingGap'])<2,(closed,closed2)
     assert 0<=closed['headingGap']<=30 and (closed['groupCardGap'] is None or 0<=closed['groupCardGap']<=18) and 0<=opened['pinCardGap']<=18 and 0<=opened['pinEndGap']<=30,(mode,ht,closed,opened)
     if mode=='grid':assert closed['actionAxis']<3 and closed['dateW']>closed['cardW']*.70,(mode,ht,closed)
 b.close()
print(json.dumps({'geometry':res,'errors':errors},ensure_ascii=False,indent=2));assert not errors,errors
