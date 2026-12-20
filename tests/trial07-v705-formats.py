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
 p.route('https://localhost/**',lambda r:r.fulfill(content_type='text/html',body=html));p.goto('https://localhost/');p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout
 wait(150);ev(fixture);wait(220)
 import json
 out.mkdir(exist_ok=True,parents=True)
 result=ev("""async()=>{
 const data=mj22Partial(state.entries.slice(0,2),state.hrRecords,MJ22_FIELDS.map(f=>f[0]));
 data.state.entries[0].body='**A**, "時記" 🌙\\n【08:05】 & <text>';
 const obj=await mj22Envelope('records',data), share={format:'MomentJournalShare',schemaVersion:1,data:mj25Share(data)};
 const results={};
 const files={json:JSON.stringify(obj),md:mj22TextReport(data)+'\\n\\n<!--MJ22:'+mj22Payload(obj)+'-->\\n',csv:mj22CSV(obj),xlsx:mj22XLSX(obj),html:mj22HTML(obj,true)};
 for(const [ext,text] of Object.entries(files)){
   const read=await mj22ReadFile(new File([text],'test.'+ext));
   const decoded=await mj22Decode(read);
   results[ext]=JSON.stringify(read)===JSON.stringify(obj)&&decoded.verified&&decoded.state.entries[0].body===data.state.entries[0].body;
 }
 for(const [ext,text] of Object.entries({json:JSON.stringify(share),md:mj22TextReport(share.data),csv:mj22CSV(share),xlsx:mj22XLSX(share),html:mj22HTML(share,false)})){
  try{
   const r=await mj22ReadFile(new File([text],'share.'+ext));
   results['share-'+ext]=r?.format!=='MomentJournal'&&!r?.data?.preferences;
  }catch{results['share-'+ext]=true}
 }
 const full=await mj22Envelope('full-backup',mj22Snapshot());
 const encrypted=await encrypt21(JSON.stringify(full),'synthetic-705');
 const raw=await mj22ReadFile(new File([encrypted],'snapshot.json'));
 const decrypted=JSON.parse(await decrypt21(raw,'synthetic-705'));
 const decoded=await mj22Decode(decrypted);
 results.full=JSON.stringify(full)===JSON.stringify(decrypted)&&decoded.verified&&decoded.full;
 const legacy=await mj22Decode(full.data.state);results.legacy=!legacy.modern&&!legacy.verified;
 for(const format of ['MomentJournalTheme',...CFG_IMPORT_FORMATS]){
  const settings={themePreset:'ocean',theme:'light'};
  const r=await mj22Decode(await mj22ReadFile(new File([JSON.stringify({format,settings,version:1})],'cfg.json')));
  const applied=applySettingsImport(r.raw.settings,{mode:'merge',scope:r.config});
  results[format]=r.raw.settings.themePreset==='ocean'&&applied.settings.themePreset==='ocean';
 }
 return results
 }""")
 print(result)
 assert all(result.values()) and not errors,errors
 b.close()
