"""B9 actual component, preferences, navigation and glass-path checks. Desktop Chromium, synthetic data."""
import json,os,re,sys,math,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=(root/'tests/trial06-b8-browser.py').read_text().split("fixture='''",1)[1].split("'''",1)[0]
shieldSrc=(root/'tests/trial06-b7-shield.py').read_text();editorFixture=shieldSrc.split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n');geom=shieldSrc.split("geom='''",1)[1].split("'''",1)[0].replace('\\\\','\\')
res={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':393,'height':852},device_scale_factor=1,is_mobile=True,has_touch=True,locale='zh-CN');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
 h=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I);h=re.sub(r'<script src="js/[^\"]+"></script>','',h);p.set_content(h);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());p.wait_for_timeout(100)
 def fresh(**kw):p.evaluate(fixture,kw);p.wait_for_timeout(70)
 fresh(mode='grid');p.evaluate("go('settings');openSettings55('appearance','theme')");p.wait_for_timeout(100);assert p.locator('[data-theme-preset]').count()==13
 res['theme']=[]
 for key in ['mistteal','dustrose','graphite','ambertea','duskindigo','morningmist']:
  p.evaluate("openSettings55('appearance','theme')");p.locator('[data-theme-preset='+key+']').click();p.wait_for_timeout(60)
  assert p.evaluate('k=>state.settings.themePreset===k&&sanitize(JSON.parse(JSON.stringify(state))).settings.themePreset===k&&applySettingsImport({themePreset:k},{scope:"theme"}).settings.themePreset===k',key),key
 p.evaluate("go('home')")
 for key in ['classic','midnight','ocean','forest','rose','paper','mistteal','dustrose','graphite','ambertea','duskindigo','morningmist']:
  for mode in ['dark','light']:
   x=p.evaluate('''([k,m])=>{state.settings.themePreset=k;state.settings.theme=m;applyTheme();renderHome();const pal=paletteFor(k,m),cr=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);return {palette:pal,fg:cr(pal.fg,pal.surface),muted:cr(pal.muted,pal.surface),accent:cr(pal.accent,pal.surface),actual:getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),light:document.documentElement.dataset.theme}}''',[key,mode]);assert x['actual']==x['palette']['bg'] and x['light']==mode,(key,mode,x);res['theme'].append(dict(key=key,mode=mode,**x));p.wait_for_timeout(50)
   if mode==('light' if key in ['paper','morningmist'] else 'dark'):p.screenshot(path=str(out/f'theme-{key}.png'))
 # Actual group entry, nested return, cancellation, save and manager return paths.
 res['return']=[]
 for route in ['home','calendar']:
  for action in ['back','close','escape','save']:
   fresh(mode='normal');p.evaluate("startScope44('group','甲组')" if route=='home' else "go('calendar');selectedDate=day();renderCalendar();calendarInfoB8={type:'group',key:'甲组'};mountCalendarInfoB8()");p.wait_for_timeout(60)
   p.locator('.scope-panel44 button[aria-label="编辑分组档案"]').click();assert p.locator('#groupDraft19').count()==1
   if action=='back':p.locator('[data-act=groupLevelBack19]').click()
   elif action=='close':p.locator('#overlay [data-act=close]').first.click()
   elif action=='escape':p.keyboard.press('Escape')
   else:p.locator('#groupName').fill('甲组新名称');p.locator('[data-act=savegroup]').click()
   p.wait_for_timeout(60);x=p.evaluate('()=>({route:view,over:overlay.children.length,manager:!!overlay.querySelector(".group-manager19"),origin:directGroupB9,groups:state.groups,scope:view==="home"?scope44:calendarInfoB8})');assert x['route']==route and not x['over'] and not x['manager'] and x['origin'] is None,(route,action,x)
   if action=='save':assert '甲组新名称' in x['groups'] and x['scope']['key']=='甲组新名称',(route,x)
   res['return'].append(dict(action=action,**x))
 fresh(mode='normal');p.evaluate("groupDialog();editGroup(0)");p.locator('[data-act=groupLevelBack19]').click();assert p.locator('.group-manager19').count()==1;p.evaluate('closeModal()')
 fresh(mode='normal');p.evaluate("state.settings.foldGroupsB8=['甲组'];groupDialog();editGroup(0)");p.locator('#groupName').fill('甲组改名');p.locator('[data-act=savegroup]').click();assert p.evaluate("state.settings.foldGroupsB8.includes('甲组改名')&&!state.settings.foldGroupsB8.includes('甲组')");p.evaluate('closeModal()')
 # Settings controls are actual existing groups, not injected fake controls.
 fresh(mode='grid');p.evaluate("go('settings');openSettings55('editor','viewLayoutB9')");p.wait_for_timeout(80)
 assert p.locator('[data-layout-enable-b9]').is_visible();p.locator('[data-layout-enable-b9]').check();p.locator('[data-layout-field-b9=pad]').evaluate("e=>{e.value=9;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}");p.locator('[data-layout-field-b9=gapX]').evaluate("e=>{e.value=7;e.dispatchEvent(new Event('change',{bubbles:true}))}");p.screenshot(path=str(out/'layout-settings.png'))
 assert p.evaluate("state.settings.viewLayoutB9['home:grid'].pad===9&&state.settings.viewLayoutB9['home:grid'].gapX===7")
 p.evaluate("go('home')");p.wait_for_timeout(70);assert p.evaluate("app.querySelector('#entries').hasAttribute('data-layout-b9')&&getComputedStyle(app.querySelector('.grid-section-trial01')).columnGap==='7px'")
 p.evaluate("go('calendar')");assert p.evaluate("!app.querySelector('.calendar-records32 .list').hasAttribute('data-layout-b9')")
 res['layout']=[]
 # Test all 8 distinct view overrides, 3 grid height strategies, and retained custom title formatting.
 fresh();p.evaluate('''()=>{const map={};for(const [i,route] of ['home','calendar'].entries())for(const [j,mode] of ['normal','compact','large','grid'].entries())map[route+':'+mode]={enabled:true,pad:7+i+j,gapX:6+i+j,gapY:8+i+j,margin:i,title:16+j,body:13+j,aux:12+i};state.settings.viewLayoutB9=map;window.savedGlobalB9=JSON.stringify([state.settings.cardPad54,state.settings.cardGap54,state.settings.gridPadTrial06,state.settings.gridGapXTrial06]);window.savedProfilesB9=JSON.stringify(map)}''')
 for width,zoom in [(393,100),(320,140),(480,70)]:
  p.set_viewport_size({'width':width,'height':852})
  for route in ['home','calendar']:
   for mode in ['normal','compact','large','grid']:
    for ht in (['row','fixed','waterfall'] if mode=='grid' else ['row']):
     p.evaluate('''([route,mode,zoom,ht])=>{state.settings.cardView=mode;state.settings.uiZoom=zoom;state.settings.gridHeightTrial01=ht;applyTheme();go(route)}''',[route,mode,zoom,ht]);p.wait_for_timeout(70)
     x=p.evaluate('''()=>{const l=app.querySelector(view==='home'?'#entries':'.calendar-records32 .list'),c=l.querySelector('.entry'),g=c.closest('.grid-section-trial01'),cs=getComputedStyle(c),rect=c.getBoundingClientRect(),m=c.querySelector('.entry-more19'),s=c.querySelector('.star'),p=state.settings.viewLayoutB9[view+':'+state.settings.cardView];return {profile:l.hasAttribute('data-layout-b9'),gap:getComputedStyle(l).gap,pad:cs.paddingLeft,title:getComputedStyle(c.querySelector('h3')).fontSize,gridX:g?getComputedStyle(g).columnGap:null,gridY:g?getComputedStyle(g).rowGap:null,gridHeight:g?.dataset.heightTrial01||null,inside:m.getBoundingClientRect().right<=rect.right+2,valid:rect.width>0,expected:p,globals:JSON.stringify([state.settings.cardPad54,state.settings.cardGap54,state.settings.gridPadTrial06,state.settings.gridGapXTrial06])===savedGlobalB9,unchanged:JSON.stringify(state.settings.viewLayoutB9)===savedProfilesB9}}''');assert x['profile'] and x['valid'] and x['inside'] and x['globals'] and x['unchanged'],(width,zoom,route,mode,ht,x)
     if mode=='grid':assert x['gridX']==str(x['expected']['gapX'])+'px' and x['gridY']==str(x['expected']['gapY'])+'px',(width,zoom,route,mode,ht,x)
     res['layout'].append(dict(width=width,zoom=zoom,route=route,mode=mode,ht=ht,**x))
 assert p.evaluate("JSON.stringify(sanitize(JSON.parse(JSON.stringify(state))).settings.viewLayoutB9)===savedProfilesB9")
 assert p.evaluate("()=>{const x=applySettingsImport({viewLayoutB9:JSON.parse(savedProfilesB9)},{scope:'prefs'});return x.applied.includes('viewLayoutB9')&&JSON.stringify(x.settings.viewLayoutB9)===savedProfilesB9}")
 assert p.evaluate("()=>{const x=applySettingsImport({viewLayoutB9:{'home:grid':{enabled:true,pad:900,gapX:-20,title:'bad'},'invalid:key':{enabled:true}}},{scope:'prefs'}).settings.viewLayoutB9;return x['home:grid'].pad===32&&x['home:grid'].gapX===0&&x['home:grid'].title===16&&!x['invalid:key']}")
 # Opt-in glass mode control, persisted preferences, and actual filter counts.
 p.set_viewport_size({'width':393,'height':852});fresh(glass=True,mode='grid');p.evaluate("go('settings');openSettings55('appearance','glass')");p.wait_for_timeout(70)
 assert p.locator('[data-pref49=glassRenderB9]').count()==1;p.locator('[data-pref49=glassRenderB9]').evaluate("e=>{e.value='balanced';e.dispatchEvent(new Event('change',{bubbles:true}))}");assert p.evaluate("state.settings.glassRenderB9==='balanced'&&document.documentElement.dataset.glassRenderB9==='balanced'");p.screenshot(path=str(out/'glass-settings.png'))
 res['filters']=[]
 def filters():return p.evaluate('''()=>{let counts={};for(let e of document.querySelectorAll('#app *,#overlay *')){let r=e.getBoundingClientRect();if(r.width===0||r.height===0)continue;let v=getComputedStyle(e).backdropFilter;if(v==='none')continue;let key=e.tagName+' '+[...e.classList].slice(0,3).join('.')+' '+v;counts[key]=(counts[key]||0)+1}return counts}''')
 for mode in ['quality','balanced','performance']:
  for theme in ['classic','morningmist']:
   fresh(glass=True,mode='grid');p.evaluate('''([m,k])=>{state.settings.glassRenderB9=m;state.settings.themePreset=k;state.settings.theme=k==='morningmist'?'light':'dark';state.settings.glassBlur41=16;applyTheme();renderHome()}''',[mode,theme]);p.wait_for_timeout(70)
   for route in ['home','calendar','settings','editor']:
    if route=='editor':p.evaluate("openEntry('r17')")
    else:p.evaluate('r=>go(r)',route)
    p.wait_for_timeout(80);counts=filters();res['filters'].append(dict(mode=mode,theme=theme,route=route,counts=counts,total=sum(counts.values())));p.screenshot(path=str(out/f'glass-{theme}-{mode}-{route}.png'))
    if mode!='quality':assert not any('ARTICLE entry.' in k or 'SECTION line-editor ' in k or 'DIV panel ' in k for k in counts),(mode,theme,route,counts)
 # Geometry of real editor at 6 scroll positions and each render path.
 res['glassGeometry']=[]
 for mode in ['quality','balanced','performance']:
  for zoom in [100,120]:
   for cap,ctx in [(False,False),(True,False),(True,True)]:
    p.evaluate(editorFixture,dict(glass=True,cap=cap,context=ctx,zoom=zoom,layout='independent',toolbar='sticky-smart',mode='rich',rows=80));p.evaluate('m=>{state.settings.glassRenderB9=m;applyTheme()}',mode);p.wait_for_timeout(70)
    samples=[]
    for y in [0,300,1400,2500,700,0]:
     p.evaluate('y=>scrollTo(0,y)',y);p.wait_for_timeout(55);x=p.evaluate(geom);assert x['preserved'],(mode,zoom,cap,ctx,x)
     if x['cut'] is not None and x['cut']>0:assert abs(x['edge']-x['expected'])<2 and x['hitAbove'] is not True,(mode,zoom,cap,ctx,x)
     if mode!='quality' and x['cut'] is not None and x['cut']>0:assert x['backend']=='shield' and x['blur']=='none',(mode,zoom,cap,ctx,x)
     samples.append(x)
     if y==1400 and zoom==100 and cap and ctx:p.screenshot(path=str(out/f'glass-pinned-{mode}.png'))
    res['glassGeometry'].append(dict(mode=mode,zoom=zoom,cap=cap,context=ctx,samples=samples))
 assert not errors,errors
 b.close()
(out/'results.json').write_text(json.dumps(res,ensure_ascii=False,indent=2));print('PASS', {k:len(v) for k,v in res.items()},'errors',errors)
