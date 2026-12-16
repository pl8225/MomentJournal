from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,sys,statistics,os
root=Path(__file__).resolve().parents[1]; www=Path(sys.argv[1]); out=Path(sys.argv[2]); mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(www/'index.html').read_text(),flags=re.I);html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
mode=sys.argv[3] if len(sys.argv)>3 else 'normal'
report={'mode':mode,'cases':[],'errors':[],'environment':'Chromium, synthetic in-memory native bridge, unthrottled; DOM click and rAF, not paint'}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:report['errors'].append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(www/'js/app-alpha1.js').read_text());p.wait_for_timeout(100)
 p.evaluate('''()=>{window.calls55={};for(const k of ['getItem','listKeys','setItem']){let f=MJEncryptedStore253[k];MJEncryptedStore253[k]=(...a)=>{calls55[k]=(calls55[k]||0)+1;return f(...a)}}}''')
 for n in ([5,55,300] if mode=='normal' else [55,300]):
  p.evaluate('''([n,mode])=>{let t=Date.now();state=sanitize({version:9,settings:{...defaults().settings,language:'zh-CN',animations:true,glass41:false,cardView:mode,gridHeightTrial01:'row',settingsMode56:'overview',rememberSettings42:true,backup32:false,folderAutoA2:false},entries:Array.from({length:n},(_,i)=>({id:'r'+i,title:'Synthetic '+i,body:('示例正文 '+i+'\\n').repeat(20),date:day(new Date(t-i*86400000)),created:t-i*1000,updated:t-i*1000,group:'Sample'})),groups:['Sample']});recent35=[];query='';filter='all';groupFilter='all';groupMode=false;scope44=null;save();applyTheme();go('home')}''',[n,mode])
  for target,setup,action in [('home_from_settings',"go('settings')","app.querySelector('.nav [data-act=home]').click()"),('home_from_calendar',"go('calendar')","app.querySelector('.nav [data-act=home]').click()"),('home_repeat',"go('home');scrollTo(0,600)","app.querySelector('.nav [data-act=home]').click()"),('settings_return',"go('settings');go('home')","app.querySelector('.nav [data-act=settings]').click()"),('backup_detail',"go('settings');openSettings55('appearance','')","openSettings55('data','backup')")]:
   rows=[]
   for i in range(5):
    p.evaluate(setup);p.wait_for_timeout(100)
    rows.append(p.evaluate('''async action=>{for(let k in calls55)delete calls55[k];let t=performance.now();(0,eval)(action);let sync=performance.now()-t,bridge={...calls55};await new Promise(requestAnimationFrame);let first=performance.now()-t;await new Promise(requestAnimationFrame);return {sync,first,second:performance.now()-t,bridge}}''',action))
   row={'n':n,'target':target,'samples':rows,'syncMedian':statistics.median(r['sync'] for r in rows),'firstMedian':statistics.median(r['first'] for r in rows),'bridgeMedian':{k:statistics.median(r['bridge'].get(k,0) for r in rows) for k in ['listKeys','getItem','setItem']}};report['cases'].append(row);print(n,target,round(row['syncMedian'],1),round(row['firstMedian'],1),row['bridgeMedian'],flush=True);out.write_text(json.dumps(report,ensure_ascii=False,indent=2))
 b.close()
assert not report['errors'],report['errors']
