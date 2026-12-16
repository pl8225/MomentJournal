from browser85 import *
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH","/usr/bin/chromium"))
 p,e=boot(b)
 e('''()=>{state.entries=[{id:'old',title:'before',body:'before',date:day(),created:1,updated:1}];state.recommendUndo85={defaultRows:7};save();modal("restore","test");window.cas85=db253.compareAndSetBatch68;window.saved85=MJStore253.getItem("momentJournal.v1");window.mode85="fail";window.jobs85=[];
 db253.compareAndSetBatch68=raw=>{const rows=JSON.parse(raw);jobs85.push(rows);if(rows[0].session85!==journalSession68||rows[0].securityExpected85!==mj24SecRaw()||mode85==='fail')return JSON.stringify({ok:false});return cas85(raw)};
 window.restore85=async(mode)=>{const data=mj22Snapshot();data.state.entries[0].id='new';const info=await mj22Decode(await mj22Envelope("full-backup",data));try{await mj22Commit({info},mode);return true}catch(err){return String(err)}}}''')
 for mode in ['replace','merge','new']:
  result=e("m=>restore85(m)",mode)
  assert 'Native storage operation failed' in result,result
  assert e("state.entries[0].id==='old'&&MJStore253.getItem('momentJournal.v1')===saved85&&MJStore253.getItem(MJ22_SAFE)===null&&jobs85.at(-1).some(x=>x.key===MJ22_SAFE)"),mode
  print('PASS failed batch preserves journal and safety copy',mode)
 e("mode85='commit'")
 assert e("restore85('replace')") is True
 assert e("state.entries[0].id==='new'&&JSON.parse(MJStore253.getItem('momentJournal.v1')).entries[0].id==='new'&&JSON.parse(JSON.parse(MJStore253.getItem(MJ22_SAFE)).data).data.state.entries[0].id==='old'")
 print('PASS restore and preimage committed together')
 p.close()
 p=b.new_page();p.set_content(html);p.add_script_tag(content=mock)
 p.evaluate('''()=>{const db=MJEncryptedStore253,read=db.getItem;let once=true;db.setItem('momentJournal.v1',JSON.stringify({version:9,entries:[]}));db.getItem=k=>{let r=read(k);if(k==='momentJournal.v1'&&once){once=false;db.setItem(k,JSON.stringify({version:9,entries:[],groups:['foreign']}))}return r}}''')
 p.add_script_tag(content=js)
 assert p.evaluate("!save()&&MJStore253.getItem('momentJournal.v1').includes('foreign')&&mj25Conflict")
 print('PASS foreign update between initial load and CAS setup')
 assert not errors,errors
 b.close()
