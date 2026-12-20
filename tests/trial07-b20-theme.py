"""Synthetic native bridge tests; no real device, no personal records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,re,sys
root=Path.cwd();web=Path(os.getenv('MJ_WEB','www'));out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
results={};errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'));p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(150);ev(fixture);wait(220)
 ev("Object.assign(state.settings,{settingsMode56:'overview',settingsDetailStickyTrial06:true,customColors:{...paletteClassic,bg:'#143253',fg:'#abcfff'}});go('settings')")
 wait(280)
 ev("openSettings55('appearance','iconsA4')")
 wait(250)
 colors=json.loads(Path('evidence/v705/themes/colors.json').read_text(encoding='utf8'))
 assert len(colors)==11
 for k in [*colors,'classic','custom']:
  for m in ['light','dark']:
   for g in ['off','prism','quality','balanced','performance']:
    result=ev("""([k,m,g])=>{
      Object.assign(state.settings,{themePreset:k,theme:m,glass41:g!=='off',glassRenderB9:g==='off'?'prism':g});
      applyTheme();syncSettingsDetailB4();
      const el=app.querySelector('.settings-detail55:not([hidden])'),c=getComputedStyle(el.querySelector('.sticky-paint74')),fade=getComputedStyle(el.querySelector('.sticky-paint74'),'::after'),root=getComputedStyle(document.documentElement);
      const expected=k==='custom'?state.settings.customColors:k==='classic'?(m==='dark'?paletteClassic:paletteLight):null;
      const p=paletteFor(k,m),rgb=v=>'rgb('+[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)).join(', ')+')';
      return {p,expected,vars:Object.keys(p).every(key=>root.getPropertyValue('--'+key).trim()===p[key]),
       mode:g==='off'?document.documentElement.dataset.glass41!=='on':document.documentElement.dataset.glassRenderB9===g,header:getComputedStyle(el).position==='sticky'&&getComputedStyle(el).color===rgb(p.fg)&&c.backgroundColor===rgb(p.bg)&&fade.height==='12px'&&c.bottom==='0px'&&Math.abs(+c.opacity-Number(getComputedStyle(el).getPropertyValue('--detail-opacity-b6')||0))<.002,
       meta:document.querySelector('meta[name=theme-color]').content===p.bg,
       debug:[c.backgroundColor,c.bottom,fade.height,getComputedStyle(el).color,getComputedStyle(el).position,document.documentElement.dataset.glassRenderB9]};
    }""",[k,m,g])
    expected=colors[k][m]['new'] if k in colors else result['expected']
    assert result['p']==expected and all(result[key] for key in ['vars','mode','header','meta']),(k,m,g,result)
 print('PASS 130 live palette, sticky title, fade, system theme-color combinations')
 assert not errors,errors
 b.close()
