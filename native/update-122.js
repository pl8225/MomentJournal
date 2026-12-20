/* V122: scoped visual corrections and independent release preferences. */
const style122=document.createElement('style');style122.textContent=`
:root :is(#app,#overlay) .changes78 details>summary::before,:root :is(#app,#overlay) .changes78 details>summary::after{content:none!important;display:none!important}
:root :is(#app,#overlay) .changes78 details>summary::marker{content:''}
:root :is(#app,#overlay) .changes78 details>summary::-webkit-details-marker{display:none!important}
:root:not([data-ctx-note-a3=row]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context .symptom-btn32{background:transparent!important;box-shadow:none!important;border-color:var(--border)!important;color:var(--muted)!important;font-size:var(--ctxNoteFontA6,12px)!important;height:var(--ctxNoteHeightA6,26px)!important;min-height:var(--ctxNoteHeightA6,26px)!important;max-width:100%;box-sizing:border-box;padding-block:0!important;padding-inline:var(--noteinfoPadA4)!important;border-radius:var(--noteinfoRadiusA4)!important;border-width:var(--noteinfoBorderA5)!important}
:root:not([data-ctx-note-a3=row]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context .symptom-btn32 svg{width:var(--ctxNoteIconA6,15px)!important;height:var(--ctxNoteIconA6,15px)!important}
.reader-note123{min-width:0;max-width:100%}.reader-note123>summary{display:inline-flex;align-items:center;gap:6px;max-width:100%;box-sizing:border-box;min-height:var(--ctxNoteHeightA6,26px);font-size:var(--ctxNoteFontA6,12px);list-style:none;cursor:pointer}.reader-note123>summary::-webkit-details-marker{display:none}.reader-note123>summary svg{width:var(--ctxNoteIconA6,15px);height:var(--ctxNoteIconA6,15px);flex:none;color:var(--accent)}.reader-note123>summary:is(.note-theme123,.note-preview123){color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,transparent);border-color:color-mix(in srgb,var(--accent) 45%,transparent)}.reader-note-content123{white-space:pre-wrap;overflow-wrap:anywhere;padding-block:8px}

:root :is(#app,#overlay) .symptom-btn32 .note-label123{padding:0;background:none;border:0;box-shadow:none;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
:root :is(#app,#overlay) .symptom-btn32>.note-dot123{display:inline-block;width:6px;height:6px;border:0;box-shadow:none;padding:0;border-radius:50%;background:var(--accent);flex:none}
:root:not([data-ctx-note-a3=row]) #app .compact-context .symptom-btn32[data-align125]{display:flex!important;width:fit-content;max-width:100%;flex:0 0 auto;align-self:center!important;margin-block:var(--ctxGapA3,6px) 0!important}
:root:not([data-ctx-note-a3=row]) #app .compact-context .symptom-btn32[data-align125=inline]{margin-block:0!important}
:root #app .compact-context .symptom-btn32[data-align125=right],.reader-note123[data-align125=right]>summary{margin-left:auto}
:root #app .compact-context .symptom-btn32[data-align125=left],.reader-note123[data-align125=left]>summary{margin-right:auto}
:root[data-ctx-note-line-a6=true] :is(#app,#overlay) :is(.symptom-btn32,.reader-note123):is([data-align125=left],[data-align125=right]){position:relative}
:root[data-ctx-note-line-a6=true] #app .compact-context:has(>.symptom-btn32:is([data-align125=left],[data-align125=right]))>.symptom-btn32::before,
:root[data-ctx-note-line-a6=true] .reader-note123:is([data-align125=left],[data-align125=right])::before{content:"";display:block;position:absolute;height:1px;width:100%;top:calc(-.5 * var(--ctxGapA3,6px));background:var(--border);pointer-events:none;left:0}
.reader-note123:not([open])[data-align125=auto]{display:inline-block;vertical-align:middle}
.reader-note123:is([data-align125=left],[data-align125=right],[open]){display:block;width:100%;margin-top:var(--ctxGapA3,6px)}
.reader-note123[data-align125=row]>summary{width:100%;justify-content:flex-start}
:root #overlay .reader-note123>summary.symptom-btn32{display:flex!important;width:fit-content;max-width:100%;box-sizing:border-box;min-height:var(--ctxNoteHeightA6,26px)!important;padding:0 var(--noteinfoPadA4,8px)!important;font-size:var(--ctxNoteFontA6,12px)!important;border-radius:var(--noteinfoRadiusA4,14px)!important;border-width:var(--noteinfoBorderA5,1px)!important;margin-top:0!important}
:root #overlay .reader-note123>summary.symptom-btn32>svg{width:var(--ctxNoteIconA6,15px)!important;height:var(--ctxNoteIconA6,15px)!important}
:root #overlay .reader-note123>summary.symptom-btn32:is(.note-theme123,.note-preview123){color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,transparent)!important;border-color:color-mix(in srgb,var(--accent) 45%,transparent)!important}
:root #overlay .reader-note123[data-align125=row]>summary.symptom-btn32{width:100%}
:root:not([data-ctx-note-a3=row]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context .symptom-btn32:is(.note-theme123,.note-preview123){background:color-mix(in srgb,var(--accent) 10%,transparent)!important;border-color:color-mix(in srgb,var(--accent) 45%,transparent)!important;color:var(--accent)!important}
:root .compact-context .symptom-btn32.note-filled122>svg:first-child{color:var(--accent)!important}
#app .perf110 .perf-export110>summary{display:flex!important;justify-content:center;align-items:center;gap:8px}
#app .perf110 .perf-export110>summary::after{content:none!important;display:none!important}
#app .perf110 .export-arrow122{width:18px;height:18px;flex:none;transform:rotate(0deg)}
#app .perf110 .perf-export110[open]>summary .export-arrow122{transform:rotate(90deg)}
:root[data-motion=on][data-expand-anim32=on] #app .perf110 .export-arrow122{transition:transform var(--motion-ms,180ms) ease}
#app .perf110 :is(.perf-controls57 .perf-toggle57,.perf-file110,.perf-result-button89,.perf-options89 button){border:1px solid color-mix(in srgb,var(--border) 70%,transparent)!important;border-radius:var(--r32,14px)!important;padding-inline:8px!important}
#app .perf110 .perf-options89 button[aria-pressed=true]{border-color:var(--accent)!important}
:is(#app,#overlay) .update122 .menuitem{min-height:44px;display:flex;align-items:center;gap:10px;text-align:start}
:is(#app,#overlay) .update122 .menuitem>span{flex:1}:is(#app,#overlay) .update122 .menuitem small{display:block;color:var(--muted);font-weight:400}
:is(#app,#overlay) .update122 input{accent-color:var(--accent);width:20px;height:20px}
#overlay .modal.release-modal125{display:flex;flex-direction:column;max-height:calc(88vh / var(--release-zoom,1) - env(safe-area-inset-top) - env(safe-area-inset-bottom));max-height:calc(88dvh / var(--release-zoom,1) - env(safe-area-inset-top) - env(safe-area-inset-bottom));overflow:auto}
.release125{display:flex;flex-direction:column;min-height:0;gap:10px}
.release125>*{flex:none;min-width:0;margin:0}
.release-id125{display:flex;align-items:center;gap:12px;overflow-wrap:anywhere;padding-block:6px}
.release-id125>span{color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent);display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:30%}
.release-id125 svg{width:24px;height:24px}
.release-id125 strong{font-size:1.45em;line-height:1.25}
.release-id125 .muted{font-size:.86em}
.release125 h3{font-size:1em}
.release125 .update-body122{flex:1 1 auto;min-height:3em;max-height:39vh;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;line-height:1.65;padding-inline-end:4px}
.update-body122 :is(h4,p,ul){margin:0 0 .55em}
.update-body122 ul{padding-inline-start:1.3em}
.release-other125{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#overlay .release125 button{width:100%;min-width:0;min-height:44px;height:auto;white-space:normal;overflow-wrap:anywhere;line-height:1.35;padding:10px 6px}
#overlay .release-other125 button{font-size:.92em}
`;document.head.append(style122);
const updateWords122={
 'zh-CN':['应用更新','检查更新','自动检查更新','启动后最多每24小时检查一次','正在检查…','已是最新版本','无法检查更新，请检查网络后重试','发现新版本','当前版本','前往下载','暂不更新','忽略此版本','设置保存失败'],
 'zh-TW':['應用更新','檢查更新','自動檢查更新','啟動後最多每24小時檢查一次','正在檢查…','已是最新版本','無法檢查更新，請檢查網路後重試','發現新版本','目前版本','前往下載','暫不更新','忽略此版本','設定儲存失敗'],
 en:['App updates','Check for updates','Automatically check for updates','Check at most once every 24 hours after launch','Checking…','You are up to date','Unable to check for updates. Check your connection.','Update available','Current version','Download','Not now','Ignore this version','Could not save preference'],
 ja:['アプリの更新','更新を確認','自動更新確認','起動後24時間に1回まで確認','確認中…','最新版です','更新を確認できません。通信を確認してください。','新しいバージョン','現在のバージョン','ダウンロード','後で','このバージョンを無視','設定を保存できません']};
const uw122=i=>(updateWords122[uiLocale()]||updateWords122.en)[i];
let updateError123='';let updateBusy122=false,updateAuto122=true,updateStatus122=-1,updateReady122=false,updateStarted122=false;
function updateCard123(){return `<div class="mj22-about-card about82-project update122"><h3 class="about82-caption" data-user-text data-update-label122="0">${esc(uw122(0))}</h3><button type="button" class="menuitem" data-act="updateCheck122">${icon('history')}<span data-user-text><span data-update-label122="1">${esc(uw122(1))}</span><small data-update-status122></small></span>${icon('next')}</button><label class="menuitem"><span data-user-text><span data-update-label122="2">${esc(uw122(2))}</span><small data-update-label122="3">${esc(uw122(3))}</small></span><input type="checkbox" data-update-auto122 ${updateAuto122?'checked':''} ${updateReady122?'':'disabled'}></label></div>`};
const changesUpdate123=ensureChanges81;ensureChanges81=function(el){changesUpdate123(el);if(!el.previousElementSibling?.matches(".update122"))el.insertAdjacentHTML("beforebegin",updateCard123());paintUpdate122()};
function paintUpdate122(){for(const n of document.querySelectorAll("[data-update-label122]"))n.textContent=uw122(Number(n.dataset.updateLabel122));for(const n of document.querySelectorAll('[data-update-auto122]')){n.checked=updateAuto122;n.disabled=!updateReady122}for(const n of document.querySelectorAll('[data-update-status122]'))n.textContent=updateStatus122<0?'':updateStatus122===6&&updateError123?updateError123:uw122(updateStatus122)}
const updateSettingsBase122=showSettings55;showSettings55=function(...args){const r=updateSettingsBase122(...args);paintUpdate122();return r};
// Parse in a document with no browsing context. Never adopt parsed nodes,
// attributes or URLs. Output consists solely of locally created text and tags.
function releaseNotes125(target,body,truncated=false){
 const strings=releaseStrings125(),raw=typeof body==='string'?body:'';
 const lines=[];let count=0,cut=truncated||raw.length>12000;
 const newline=()=>{if(lines.length&&lines.at(-1)!=='\n')lines.push('\n')};
 function walk(n,depth){
  if(++count>1800||depth>40){cut=true;return}
  if(n.nodeType===3){lines.push(n.data);return}
  if(n.nodeType!==1&&n.nodeType!==11)return;
  const tag=n.localName||'';
  if(n.namespaceURI&&n.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
  if(/^(head|title|script|style|template|noscript|iframe|object|embed|canvas|form|input|textarea|button|select|audio|video|img|picture|link|meta|base|svg|math|xmp|noembed|plaintext)$/.test(tag))return;
  const block=/^(h[1-6]|div|p|li|ul|ol|section|article|br|tr|hr|pre|blockquote)$/.test(tag);
  if(block)newline();
  if(/^h[1-6]$/.test(tag))lines.push('## ');
  if(tag==='li')lines.push('- ');
  const bold=tag==='strong'||tag==='b';
  if(bold)lines.push('**');
  for(let c=n.firstChild;c&&count<=1800;c=c.nextSibling)walk(c,depth+1);
  if(bold)lines.push('**');
  if(block)newline();
 }
 const result=document.createDocumentFragment();
 try{
  const inert=document.implementation.createHTMLDocument('');
  const range=inert.createRange();range.selectNodeContents(inert.body);
  walk(range.createContextualFragment(raw.slice(0,12000)),0);
  let list=null,budget=360;
  for(let text of lines.join('').split(/\r?\n/)){
   text=text.trim();if(!text)continue;
   if(--budget<0){cut=true;break}
   const heading=/^#{1,6}\s+/.test(text),bullet=/^[-*+]\s+/.test(text);
   if(bullet&&!list){list=document.createElement('ul');result.append(list)}
   if(!bullet)list=null;
   const el=document.createElement(heading?'h4':bullet?'li':'p');
   text=text.replace(/^(?:#{1,6}|[-*+])\s+/,'').replace(/!?\[([^\]\n]{1,512})\]\([^()\n]{1,2048}\)/g,'$1');
   for(const part of text.split(/(\*\*[^*\n]+\*\*)/g)){
    if(!part)continue;
    if(--budget<0){cut=true;break}
    if(part.length>4&&part.startsWith('**')&&part.endsWith('**')){
     const strong=document.createElement('strong');strong.textContent=part.slice(2,-2);el.append(strong)
    }else el.append(part);
   }
   (list||result).append(el);
  }
 }catch{result.replaceChildren()}
 if(!result.textContent.trim()||cut){
  const p=document.createElement('p');p.className='muted';p.textContent=strings[1];result.append(p)
 }
 target.replaceChildren(result)
}
function releaseStrings125(){
 return ({
 'zh-CN':['更新内容','请前往发布页查看完整说明。','暂无正式版本','访问受限，请稍后重试','请求超时，请重试','更新信息格式异常','网络不可用，请检查连接','更新服务暂不可用'],
 'zh-TW':['更新內容','請前往發布頁查看完整說明。','暫無正式版本','存取受限，請稍後重試','請求逾時，請重試','更新資訊格式異常','網路無法使用，請檢查連線','更新服務暫時無法使用'],
 ja:['更新内容','詳細はリリースページをご覧ください。','正式版がありません','アクセス制限中です','タイムアウトしました','更新情報を読み取れません','ネットワークを確認してください','更新サービスを利用できません'],
 en:['What’s new','See the release page for full details.','No public release found','Access limited. Try again later.','Request timed out','Invalid release information','Check your internet connection','Update service unavailable']
 })[uiLocale()]||['Release notes','See the release page.']
}
function updateSafe122(manual=false){
 return !startupLocked39&&!document.hidden&&!document.body.classList.contains('mj-background252')&&
  view!=='editor'&&(!overlay.querySelector('.modal')||(manual&&!!overlay.querySelector('.changes78')))
}
function validRelease125(r){
 return typeof r?.latest==='string'&&/^[vV]?\d{1,8}\.\d{1,8}(?:\.\d{1,8})?$/.test(r.latest)&&
  r.url==='https://github.com/pl8225/MomentJournal/releases/tag/'+r.latest
}
function showRelease125(r){
 if(!validRelease125(r))throw Error('Invalid release');
 modal(uw122(7),`<div class="release125" data-user-text>
 <div class="release-id125"><span>${icon('history')}</span><div><strong>${esc(r.latest)}</strong>
 <div class="muted">${esc(uw122(8))} · ${esc(r.current)}</div></div></div>
 <h3>${esc(releaseStrings125()[0])}</h3>
 <div class="update-body122" tabindex="0"></div>
 <button class="primary" data-act="updateDownload122">${esc(uw122(9))}</button>
 <div class="release-other125"><button class="secondary" data-act="updateLater122">${esc(uw122(10))}</button>
 <button class="secondary" data-act="updateIgnore122">${esc(uw122(11))}</button></div></div>`);
 const host=overlay.querySelector('.release125');
 const dialog=host.closest('.modal');
 dialog.style.setProperty('--release-zoom',Math.max(1,(Number(state.settings.uiZoom)||100)/100));
 dialog.classList.add('release-modal125');
 releaseNotes125(host.querySelector('.update-body122'),r.body,r.truncated);
 updateRelease122={latest:r.latest,url:r.url}
}
let releaseGeneration125=0;
async function updateCheck122(manual){
 if(updateBusy122||!ND260||!updateSafe122(manual)||(!manual&&!updateAuto122))return;
 const generation=++releaseGeneration125,origin=view,card=document.querySelector('.update122');
 const valid=()=>generation===releaseGeneration125&&updateSafe122(manual)&&
  (manual?view===origin&&(!card||card.isConnected&&card.getClientRects().length):updateAuto122);
 updateBusy122=true;
 if(manual){updateError123='';updateStatus122=4;paintUpdate122()}
 try{
  const r=await ND260.checkRelease122({manual});
  if(!valid()||r.skipped)return;
  if(!r.newer){if(manual){updateStatus122=5;toast(uw122(5))}return}
  updateStatus122=-1;showRelease125(r)
 }catch(e){
  if(manual&&valid()){
   const message=String(e?.message||'');
   const idx=/HTTP 404/.test(message)?2:/HTTP (403|429)/.test(message)?3:/timeout/i.test(message)?4:/DNS|connect|network|host/i.test(message)?6:/HTTP 5/.test(message)?7:5;
   updateStatus122=6;updateError123=releaseStrings125()[idx]||uw122(6);toast(updateError123)
  }
 }finally{if(updateStatus122===4)updateStatus122=-1;updateBusy122=false;paintUpdate122()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseGeneration125++});
let updateRelease122=null;
const updateActionsBase122=extraActions;extraActions=function(a){if(a==='updateCheck122'){updateCheck122(true);return true}if(a==='updateLater122'){closeModal();return true}if(a==='updateDownload122'){const r=updateRelease122;if(validRelease125(r))ND260.openExternal({url:r.url}).catch(()=>toast(uw122(6)));closeModal();return true}if(a==='updateIgnore122'){const r=updateRelease122;if(validRelease125(r))ND260.updatePrefs122({ignore:r.latest}).catch(()=>toast(uw122(12)));closeModal();return true}return updateActionsBase122(a)};
document.addEventListener('change',async e=>{if(!e.target.matches('[data-update-auto122]'))return;const old=updateAuto122;updateAuto122=e.target.checked;try{await ND260.updatePrefs122({enabled:updateAuto122})}catch{updateAuto122=old;toast(uw122(12))}paintUpdate122()});
let releaseTimer125;
function queueUpdate125(delay=3000){
 clearTimeout(releaseTimer125);
 if(!document.hidden&&!updateStarted122)releaseTimer125=setTimeout(startUpdate122,delay)
}
async function startUpdate122(){if(updateStarted122||!ND260||document.hidden)return;if(!updateSafe122()){queueUpdate125(5000);return;}updateStarted122=true;try{const p=await ND260.updatePrefs122({});updateAuto122=p.enabled;updateReady122=true;paintUpdate122();if(updateAuto122)await updateCheck122(false)}catch{}}
queueUpdate125();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!updateStarted122)queueUpdate125()});
const unlockUpdateBase122=finishUnlock252;finishUnlock252=function(...args){const r=unlockUpdateBase122(...args);queueUpdate125();return r};

function noteStyle123(){const v=state.settings.ctxNoteFilled123;return ['theme','preview','dot'].includes(v)?v:'theme'}
function noteMarkup123(value){const text=String(value||'').trim(),style=noteStyle123(),preview=!!text&&style==='preview'&&state.settings.ctxNoteA3!=='row';return icon('file')+`<span class="note-label123" data-user-text>${esc(preview?text.split(/\r?\n/)[0]:tr('记录备注'))}</span>`+(text&&style==='dot'?'<span class="note-dot123" aria-hidden="true"></span>':'')}
const noteEditor123=editor;editor=function(...args){const r=noteEditor123(...args),b=app.querySelector('.symptom-btn32'),e=current();if(b&&e){b.classList.toggle('note-filled122',!!String(e.symptom32||'').trim());if(String(e.symptom32||'').trim())b.classList.add('note-'+noteStyle123()+'123');arrangeNote125(b.closest('.compact-context'))}return r};

// Keep a single live button, including during the legacy disclosure swap.
function arrangeNote125(section){
 const note=section?.querySelector('.symptom-btn32');
 if(!note||state.settings.ctxNoteA3==='row')return;
 const position=state.settings.ctxNotePosition125||'auto';
 const summary=section.querySelector(':scope>.context-summary');
 const host=position==='auto'&&!section.querySelector(':scope>.context-detail')?
  (summary?.querySelector('.context-chip58')?summary:section.querySelector(':scope>.subchips')):null;
 note.dataset.align125=host?'inline':position;
 if(note.parentElement!==(host||section))(host||section).append(note)
}
function readerChip125(entry){
 if(!String(entry.symptom32||'').trim())return '';
 const pos=state.settings.ctxNoteA3==='row'?'row':state.settings.ctxNotePosition125||'auto';
 return `<details class="reader-note123" data-align125="${esc(pos)}"><summary class="chip symptom-btn32 note-filled122 note-${noteStyle123()}123">${noteMarkup123(entry.symptom32)}</summary><div data-user-text class="reader-note-content123">${esc(entry.symptom32)}</div></details>`
}
