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
 # Never loaded by the APK. Page-local override, only for synthetic preview capture.
 from html import escape
 colors={
 'midnight':('151921 202630 2c3340 404b5d eef2fa aeb9ce a0b9ee','f1f4fa fcfdfF e6ecf5 ced8e7 253245 556477 415f95'),
 'ocean':('151b20 20292f 2c373f 3e4d58 e9f2f5 a9bbc4 8ac9dc','f1f6f8 fcfeff e5eef1 cbdbe1 213239 52676f 25657c'),
 'forest':('171c1a 212924 2d3831 404e46 e9f0ea a9baae 9bcdaa','f2f6f2 fdfffd e7eee8 d0ded1 26352b 536959 356948'),
 'rose':('201a1e 2c2429 382e35 51404a f5ebef c4afb9 e7aac1','faf4f6 fffdfd f3e7ed e8d2db 402832 775566 923c60'),
 'paper':('1d1b18 282522 34302b 4d453b f4eee5 bdb2a2 dabc96','f7f4ef fffefa efeae3 ded5c9 38332c 6d6256 775d3e'),
 'mistteal':('181d1e 232b2c 2f3939 43504f eaf2f0 acbdbb 96ccc3','f0f6f5 fbfffd e4eeec cddedb 243532 506862 316b61'),
 'dustrose':('1e1b20 29262d 353039 4a424f f3edf3 bcb0bf cdb1cf','f8f4f7 fffdfF eee7ee e0d3df 3b2f3c 6d5b6c 80507a'),
 'graphite':('191b1e 24272b 30343a 454a52 eff1f5 b3bac4 c4cedd','f3f5f7 fdfefe e9ecf0 d3d9e0 282e37 586370 495d78'),
 'ambertea':('1f1b17 2a2520 383028 4e4439 f6efe6 c3b39e e0b279','faf5ed fffefa f1e9dc e4d5bf 3e3222 715f49 82571d'),
 'duskindigo':('191a23 242634 313343 454961 eef0fa b2b6cf aeb5f0','f3f4fb fdfdff e9ebf7 d5d9ed 2b2e49 5b617d 5059a0'),
 'morningmist':('191d23 232a32 303843 424e5d eff4f8 b2becd aac4e2','f1f4f7 fcfdff e6ecf2 cfd9e4 283648 526579 43658a')}
 def lum(s):
  v=[int(s[i:i+2],16)/255 for i in [1,3,5]]
  return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for w,x in zip([.2126,.7152,.0722],v))
 def ratio(a,b):
  x,y=sorted((lum(a),lum(b)));return round((y+.05)/(x+.05),2)
 names=ev("({...themeNames})")
 assert set(colors)==set(names)-{'classic','custom'}
 ev("window.original705=paletteFor;window.candidates705={};Object.assign(state.settings,{glass41:true,glassRenderB9:'prism',motion62:true});true")
 for k,pair in colors.items():
  results[k]={}
  for mode,col in zip(['dark','light'],pair):
   proposal=dict(zip('bg surface surface2 border fg muted accent'.split(),['#'+s.lower() for s in col.split()]))
   old=ev('([k,m])=>original705(k,m)',[k,mode])
   scores={a:min(ratio(proposal[a],proposal[b]) for b in ['bg','surface','surface2']) for a in ['fg','muted','accent']}
   assert min(scores.values())>=4.5,(k,mode,scores)
   results[k][mode]=dict(old=old,new=proposal,minimum=scores)
 (out/'colors.json').write_text(json.dumps(results,indent=2))
 ev("""dict=>{window.candidates705=dict;paletteFor=(k,m=effectiveMode())=>window.preview705&&candidates705[k]?candidates705[k][m].new:original705(k,m)}""",results)
 pages=['档案','日历','正文','设置','弹窗']
 gallery=['<!doctype html><meta charset="utf-8"><title>V70.5 主题候选</title><style>body{background:#17191c;color:#eee;font:16px system-ui;margin:30px}a{color:#bcd4ff}img{max-width:46vw}section{margin-bottom:36px}details{padding:8px}summary{cursor:pointer}</style><h1>主题候选 · 当前 / 候选</h1><p>Chromium 合成记录。每组左侧为当前配色，右侧为候选。仅预览，未写入应用。</p>']
 for idx,op in enumerate(["go('home')","go('calendar')","openEntry('r0')","go('settings')","mj22BackupDialog()"]):
  ev(op);wait(520)
  for k in colors:
   default='light' if k in ['morningmist','paper'] else 'dark'
   for mode in ([default,('dark' if default=='light' else 'light')] if not idx else [default]):
    stem=k+'-'+mode+'-'+str(idx)
    for variant in ['old','new']:
     ev("""([k,m,variant])=>{window.preview705=variant==='new';Object.assign(state.settings,{theme:m,themePreset:k});applyTheme()}""",[k,mode,variant])
     wait(90)
     assert ev("""([k,m,v])=>getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().toLowerCase()===candidates705[k][m][v].bg.toLowerCase()""",[k,mode,variant])
     p.screenshot(path=out/(stem+'-'+variant+'.png'))
    gallery.append(f'<details><summary>{pages[idx]} · {names[k]} · {mode}</summary><img loading="lazy" src="{stem}-old.png"> <img loading="lazy" src="{stem}-new.png"></details>')
  print(pages[idx], '11 schemes',flush=True)
 ev('window.preview705=true')
 assert ev("['classic','custom'].every(k=>JSON.stringify(paletteFor(k))===JSON.stringify(original705(k)))")
 (out/'index.html').write_text(''.join(gallery),encoding='utf8')
 assert not errors,errors
 b.close()
