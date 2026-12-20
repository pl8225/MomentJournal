"""V80 targeted synthetic Chromium tests. No Android, no real personal data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, json
from PIL import Image
from io import BytesIO
root=Path.cwd()
mock=(root/'tests/alpha3-browser.py').read_text().split("mock='''",1)[1].split("'''",1)[0]
html=re.sub(r'<meta[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*>','',(root/'www/index.html').read_text(),flags=re.I)
html=re.sub(r'<script src="js/[^\"]+"></script>','',html)
fixture=(root/'tests/trial07-b6-performance.py').read_text().split("fixture='''",1)[1].split("'''",1)[0].replace('\\\\n','\\n')
errors=[];checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);p=b.new_page(viewport={'width':361,'height':754},is_mobile=True,has_touch=True,locale='zh-CN');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.add_script_tag(content=mock);p.add_script_tag(content=(root/'www/js/app-alpha1.js').read_text());ev=p.evaluate;wait=p.wait_for_timeout;wait(150);ev(fixture);wait(200)
 def ck(name,js):
  assert ev(js),name
  checks.append(name);print('PASS',name,flush=True)

 # Inspect every declared field through the actual envelope and configuration import.
 audit=ev('''async()=>{const d=defaults().settings,keys=Object.keys(d),allowed=safeKeys49(),excluded=excludedSettings80(),original=state.settings;let fields=[],changed=0,errors=[];for(const k of keys){let v=d[k],candidates=typeof v==='boolean'?[!v]:typeof v==='number'?[v+1,v-1,50,100,0,1]:typeof v==='string'?['b','a','dark','light','classic','compact','minimal','custom','last','md','json','en','2','6','test','off','on']:Array.isArray(v)?[[],[...v].reverse(),['bold'],['test']]:v===null?[.4,{x:.3,y:.4}]:[{...v,accent:'#aabbcc'}];let chosen=v;for(const candidate of candidates){try{let n=sanitize({...defaults(),settings:{...d,[k]:candidate}}).settings[k];if(n!==undefined&&JSON.stringify(n)!==JSON.stringify(v)&&(!allowed.includes(k)||cfgValueOk(k,n,d))){chosen=n;changed++;break}}catch{}}fields.push({key:k,scope:allowed.includes(k)?'portable':excluded[k]||'security',default:v,sample:chosen,varied:JSON.stringify(chosen)!==JSON.stringify(v)})}let sample=Object.fromEntries(fields.map(f=>[f.key,f.sample]));try{state.settings=sanitize({...state,settings:sample}).settings;let snap=mj22Snapshot(),info=await mj22Decode(await mj22Envelope('full-backup',snap)),full=mj22Merge(info,'replace'),prefs=Object.fromEntries(allowed.map(k=>[k,snap.state.settings[k]])),config=applySettingsImport(prefs,{mode:'replace'});for(const f of fields){const k=f.key;f.normalized=snap.state.settings[k];f.full=JSON.stringify(full.settings[k])===JSON.stringify(f.normalized);f.config=allowed.includes(k)?JSON.stringify(config.settings[k])===JSON.stringify(f.normalized):null;if(!f.full||f.config===false)errors.push(k)}return {count:keys.length,portable:allowed.length,varied:changed,fields,errors,skipped:config.skipped}}finally{state.settings=original}}''')
 print('FIELD AUDIT',audit['count'],audit['portable'],audit['varied'],audit['errors'],audit['skipped'],flush=True)
 (root/'evidence/b26').mkdir(parents=True,exist_ok=True);(root/'evidence/b26/settings-field-audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2))
 assert not audit['errors'] and not audit['skipped'],audit['errors'];checks.append('field inventory')
 ck('legacy missing field retains local', '''async()=>{let d=mj22Snapshot();delete d.state.settings.readerMetaStyle79;delete d.state.settings.boldStrength78;let info=await mj22Decode(await mj22Envelope('full-backup',d));let a=state.settings.readerMetaStyle79,b=state.settings.boldStrength78;state.settings.readerMetaStyle79='c';state.settings.boldStrength78=175;let r=mj22Merge(info,'replace');state.settings.readerMetaStyle79=a;state.settings.boldStrength78=b;return r.settings.readerMetaStyle79==='c'&&r.settings.boldStrength78===175}''')
 ck('merge preserves local prefs', '''async()=>{let d=mj22Snapshot();d.state.settings.readerMetaStyle79='c';let info=await mj22Decode(await mj22Envelope('full-backup',d));return mj22Merge(info,'merge').settings.readerMetaStyle79===state.settings.readerMetaStyle79}''')
 ck('portable extras protect recents and device identity', '''()=>{let r=importSettingsExtras80({quick:{fav:['theme'],recent:['foreign']},folds:['appearance'],export:'json',ble:{id:'foreign'},reading:{foreign:123}});return r.export==='json'&&!r.ble&&!r.reading&&!r.quick.recent.includes('foreign')&&!('position' in portableRestoreExtras80({position:{a:1}}))}''')
 ck('full backup commit through mock native store', '''async()=>{state.settings.boldStrength78=175;state.settings.readerMetaStyle79='c';save();flushWrite58();let data=mj22Snapshot();data.preferences.export='json';let info=await mj22Decode(await mj22Envelope('full-backup',data));state.settings.boldStrength78=100;state.settings.readerMetaStyle79='a';save();flushWrite58();modal('测试恢复','<p>fixture</p>');await mj22Commit({info},'replace',null);let saved=JSON.parse(MJStore253.getItem('momentJournal.v1'));return saved.settings.boldStrength78===175&&saved.settings.readerMetaStyle79==='c'&&mj22Format()==='json'}''')
 ck('config commit through mock native store', '''async()=>{let result=applySettingsImport({boldStrength78:150,readerMetaStyle79:'b'},{mode:'merge'});let info={state:{settings:result.settings},extras:importSettingsExtras80({export:'md'})};modal('测试设置恢复','<p>fixture</p>');await mj22Commit({info},'config',null);let saved=JSON.parse(MJStore253.getItem('momentJournal.v1'));return saved.settings.boldStrength78===150&&saved.settings.readerMetaStyle79==='b'&&mj22Format()==='md'}''')
 for raw in ['**hello**','_hello_','~~hello~~','<u>hello</u>','<mark>hello</mark>','<span style="color:#123456">hello</span>','~~_<mark><u>hello</u></mark>_~~','**abc** def']:
  assert ev('raw=>{let v={a:0,b:rowDom47(raw).textContent.length};let next=codeRange80(raw,v),back=codeRange80(next,v);return !!rowDom47(next).querySelector("code")&&rowDom47(next).textContent===rowDom47(raw).textContent&&!rowDom47(back).querySelector("code")&&rowDom47(back).textContent===rowDom47(raw).textContent}',raw),raw
  checks.append('code '+raw)
 ck('code delimiter nested in strong', '''()=>rowDom47('**`**hello**`**').querySelector('strong code')?.textContent==='**hello**' ''')
 ev("openEntry('r0');current().body='**hello**';preview=true;editor();selectActive34(0);formatDialog27()")
 ev("let f=app.querySelector('.rich-edit28[data-index=\"0\"]');let r=document.createRange();r.selectNodeContents(f);getSelection().removeAllRanges();getSelection().addRange(r);remember30();app.querySelector('[data-fmt27=code]').click()")
 ck('real editor code button preserves bold','current().body.includes("`hello`")&&app.querySelector(".rich-edit28 strong code")?.textContent==="hello"')
 ev("app.querySelector('[data-fmt27=code]').click()")
 ck('real editor code toggles back','current().body==="**hello**"')
 for st in ['a','b','c']:
  ev("s=>{state.settings.formatIconStyle79=s;applyFormatIcons79(app.querySelector('.inline-format29'))}",st)
  ck('highlight A '+st,"!!app.querySelector('[data-fmt27=highlight] svg.highlight-icon80 rect')")
 ev("state.settings.animations=true;state.settings.expandAnim32=true;state.settings.motion62=true;applyTheme();boldMenu78(app.querySelector('.inline-format29'))")
 ck('animated bold opening',"!!app.querySelector('.format-extra80')._animation80")
 wait(70)
 ev("openHighlightPaletteB2(app.querySelector('.inline-format29'))")
 ck('animated switch single host',"app.querySelectorAll('.format-extra80').length===1&&!!app.querySelector('.format-extra80 .highlight-palette-b2')")
 wait(800)
 ev("openHighlightPaletteB2(app.querySelector('.inline-format29'))")
 ck('animated close keeps host until finish',"!!app.querySelector('.format-extra80 [data-closing80]')")
 wait(800);ck('animated close completes',"!app.querySelector('.format-extra80')")
 ev("state.settings.animations=false;applyTheme();boldMenu78(app.querySelector('.inline-format29'))")
 ck('motion off immediate',"!!app.querySelector('.bold-menu78')&&!app.querySelector('.format-extra80')._animation80")
 ev("boldMenu78(app.querySelector('.inline-format29'))");ck('motion off close',"!app.querySelector('.format-extra80')")
 ev("closeFormat29();current().versions32=[];current().body='**old** <mark>sample</mark>';history32('r0');manualSnapshot75();current().body='_new_ <img src=x onerror=alert(1)>';save();viewVersion32(0)")
 ck('history real rich and safe',"!!overlay.querySelector('.history-side80 strong')&&!!overlay.querySelector('.history-side80 mark')&&!!overlay.querySelector('.history-side80 em')&&!overlay.querySelector('.history-side80 img')")
 ev("overlay.querySelector('[data-history-mode80=source]').click()")
 ck('history source switch',"[...overlay.querySelectorAll('[data-history-render80=rich]')].every(n=>n.hidden)&&[...overlay.querySelectorAll('[data-history-render80=source]')].every(n=>!n.hidden)&&overlay.querySelector('.history-side80 pre').textContent.includes('**old**')")
 ev("closeModal();go('home');entryMenu19('r0');window.parent80=overlay.firstElementChild;window.parentPanel80=parent80.querySelector('.modal');parent80.querySelector('[data-act=entryexport19]').click()")
 ck('real parent kept mounted',"overlay.children.length===2&&parent80.isConnected&&parent80.inert&&getComputedStyle(parentPanel80).visibility==='hidden'")
 ev("overlay.firstElementChild.querySelector('[data-act=close]').click()")
 ck('same parent returns',"overlay.children.length===1&&overlay.firstElementChild===parent80&&!parent80.inert&&getComputedStyle(parentPanel80).visibility==='visible'")
 ev("parent80.querySelector('[data-act=entryexport19]').click();requestDismiss65()")
 ck('system dismissal same parent',"overlay.children.length===1&&overlay.firstElementChild===parent80")
 ev("closeModal();detail55='';go('settings');openSettings55('about','about');app.querySelector('[data-act=mj22changelog]').click();state.settings.animations=true;state.settings.expandAnim32=true;applyTheme();app.querySelector('.changes78 summary').click()")
 ck('arrow follows target during collapse',"app.querySelector('.changes78 details').dataset.expanding57==='false'")
 wait(800);ck('arrow final collapsed',"!app.querySelector('.changes78 details').open&&getComputedStyle(app.querySelector('.changes78 summary svg')).transform==='matrix(1, 0, 0, 1, 0, 0)'")
 print('ERRORS',errors,flush=True);assert not errors,errors
 print('TOTAL',len(checks),flush=True);b.close()
