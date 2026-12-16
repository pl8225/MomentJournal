"""B18-A vs B18-B. Desktop timings are synchronous call + forced layout, not FPS."""
import os,json,re,sys,statistics,zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(sys.argv[1]);out.mkdir(exist_ok=True,parents=True)
baseline=zipfile.ZipFile(sys.argv[2])
mock=Path('tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
fixture=Path('tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n').replace('120:10','300:10')
rows=[]; errors=[]; expected=None
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['CHROMIUM_PATH'])
 for cycle in range(4):
  for label in (['A','B'] if cycle%2==0 else ['B','A']):
   def read(f):
    return baseline.read('assets/public/'+f).decode() if label=='A' else Path('www',f).read_text('utf8')
   html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',read('index.html'),flags=re.I)
   html=re.sub(r'<script src="js/[^"]+"></script>','',html)
   p=b.new_page(viewport={'width':390,'height':810},is_mobile=True,has_touch=True,locale='zh-CN')
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=read('js/app-alpha1.js'))
   ev=p.evaluate;wait=p.wait_for_timeout;wait(160);ev(fixture);wait(350)
   data=ev("""()=>{
    const e=state.entries.find(x=>x.id==='r0');
    const items=['<script>alert(1)</script>','a **b** _c_','【2025-05-07 11:20】','**09**:20 line','- item','<mark style="background-color:#775599">rich</mark>','escaped & <u>under</u>','1. item','> quote','---','a &quot; b','<p align="left">aligned</p>','',"'"];
    const d=document.createElement('div'),m=[];
    for(const rich of [true,false])for(const where of ['header','side']){
     preview=rich;state.settings.vitalButtonA5=where;state.settings.lineVitalButton=true;
     d.innerHTML=editorRows705(e,items);m.push(d.innerHTML)
    }
    return m
   }""")
   if expected is None:expected=data
   assert data==expected,'DOM mismatch'
   ev("""()=>{window.timeB=fn=>{let t=performance.now();fn();void app.offsetHeight;return performance.now()-t}}""")
   row={'cycle':cycle,'variant':label,'engine':b.version}
   row['open']=ev("timeB(()=>openEntry('r0',app.querySelector('[data-open=r0]')))")
   wait(350);assert ev("app.querySelectorAll('.line-editor>.journal-line').length===300")
   row['scrollIntervals']=ev("""async()=>{let t=await new Promise(requestAnimationFrame),dt=[];for(let i=0;i<22;i++){
     scrollTo(0,Math.min(i,22-i)*120);let next=await new Promise(requestAnimationFrame);dt.push(next-t);t=next}return dt}""")
   row['editReturn']=ev("timeB(()=>{updateField('title','edited72');returnFromCardB10()})")
   assert ev("!writePending58&&JSON.parse(MJStore253.getItem('momentJournal.v1')).entries.find(r=>r.id==='r0').title==='edited72'")
   wait(280);row['settings']=ev("timeB(()=>go('settings'))")
   wait(300);row['rowPanel']=ev("timeB(()=>openSettings55('editor','rowlayoutA3'))")
   wait(300);row['panels']=ev('groups55.filter(g=>g.nodes.length).length')
   assert ev("!!groups55.find(g=>g.id==='rowlayoutA3').p.querySelector('.a6-preview')")
   row['render300']=ev("""()=>{const e=state.entries.find(x=>x.id==='r0'),lines=lineText(e);preview=true;
    const vals=[];for(let n=0;n<9;n++){const t=performance.now();editorRows705(e,lines);vals.push(performance.now()-t)}return vals}""")
   assert not errors,errors
   rows.append(row);p.close();(out/'paired.json').write_text(json.dumps(rows,indent=1))
   print(label,cycle,row['open'],row['rowPanel'],row['panels'],flush=True)
 b.close()
for k in ['open','editReturn','settings','rowPanel','panels','render300','scrollIntervals']:
 print(k,[round(statistics.median([statistics.median(r[k]) if type(r[k])==list else r[k] for r in rows if r['variant']==v]),2) for v in 'AB'])
