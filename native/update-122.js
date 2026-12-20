/* V122: scoped visual corrections and independent release preferences. */
const style122=document.createElement('style');style122.textContent=`
:root :is(#app,#overlay) .changes78 details>summary::before,:root :is(#app,#overlay) .changes78 details>summary::after{content:none!important;display:none!important}
:root :is(#app,#overlay) .changes78 details>summary::marker{content:''}
:root :is(#app,#overlay) .changes78 details>summary::-webkit-details-marker{display:none!important}
:root:not([data-ctx-note-a3=row]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32{background:transparent!important;box-shadow:none!important;border-color:var(--border)!important;color:var(--muted)!important;font-size:var(--noteinfoFontA4)!important;min-height:var(--noteinfoHeightA6)!important;padding-inline:var(--noteinfoPadA4)!important;border-radius:var(--noteinfoRadiusA4)!important;border-width:var(--noteinfoBorderA5)!important}
:root:not([data-ctx-note-a3=row]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32 svg{width:var(--noteinfoIconA4,14px)!important;height:var(--noteinfoIconA4,14px)!important}
:root .compact-context>.symptom-btn32.note-filled122>svg:first-child{color:var(--accent)!important}
#app .perf110 .perf-export110>summary{display:flex!important;justify-content:center;align-items:center;gap:8px}
#app .perf110 .perf-export110>summary::after{content:none!important;display:none!important}
#app .perf110 .export-arrow122{width:18px;height:18px;flex:none;transform:rotate(0deg)}
#app .perf110 .perf-export110[open]>summary .export-arrow122{transform:rotate(180deg)}
:root[data-motion=on][data-expand-anim32=on] #app .perf110 .export-arrow122{transition:transform var(--motion-ms,180ms) ease}
#app .perf110 :is(.perf-controls57 .perf-toggle57,.perf-file110,.perf-result-button89,.perf-options89 button){border:1px solid color-mix(in srgb,var(--border) 70%,transparent)!important;border-radius:var(--r32,14px)!important;padding-inline:8px!important}
#app .perf110 .perf-options89 button[aria-pressed=true]{border-color:var(--accent)!important}
#app .update122 .menuitem{min-height:44px;display:flex;align-items:center;gap:10px;text-align:start}
#app .update122 .menuitem>span{flex:1}#app .update122 .menuitem small{display:block;color:var(--muted);font-weight:400}
#app .update122 input{accent-color:var(--accent);width:20px;height:20px}
.update-body122{white-space:pre-wrap;overflow-wrap:anywhere;max-height:35vh;overflow:auto}
`;document.head.append(style122);
const updateWords122={
 'zh-CN':['应用更新','检查更新','自动检查更新','启动后最多每24小时检查一次','正在检查…','已是最新版本','无法检查更新，请检查网络后重试','发现新版本','当前版本','前往下载','暂不更新','忽略此版本','设置保存失败'],
 'zh-TW':['應用更新','檢查更新','自動檢查更新','啟動後最多每24小時檢查一次','正在檢查…','已是最新版本','無法檢查更新，請檢查網路後重試','發現新版本','目前版本','前往下載','暫不更新','忽略此版本','設定儲存失敗'],
 en:['App updates','Check for updates','Automatically check for updates','Check at most once every 24 hours after launch','Checking…','You are up to date','Unable to check for updates. Check your connection.','Update available','Current version','Download','Not now','Ignore this version','Could not save preference'],
 ja:['アプリの更新','更新を確認','自動更新確認','起動後24時間に1回まで確認','確認中…','最新版です','更新を確認できません。通信を確認してください。','新しいバージョン','現在のバージョン','ダウンロード','後で','このバージョンを無視','設定を保存できません']};
const uw122=i=>(updateWords122[uiLocale()]||updateWords122.en)[i];
let updateBusy122=false,updateAuto122=true,updateStatus122=-1,updateReady122=false,updateStarted122=false;
const updateAboutBase122=mj22About;mj22About=function(){return updateAboutBase122()+`<div class="mj22-about-card about82-project update122"><h3 class="about82-caption" data-user-text data-update-label122="0">${esc(uw122(0))}</h3><button type="button" class="menuitem" data-act="updateCheck122">${icon('history')}<span data-user-text><span data-update-label122="1">${esc(uw122(1))}</span><small data-update-status122></small></span>${icon('next')}</button><label class="menuitem"><span data-user-text><span data-update-label122="2">${esc(uw122(2))}</span><small data-update-label122="3">${esc(uw122(3))}</small></span><input type="checkbox" data-update-auto122 ${updateAuto122?'checked':''} ${updateReady122?'':'disabled'}></label></div>`};
function paintUpdate122(){for(const n of app.querySelectorAll("[data-update-label122]"))n.textContent=uw122(Number(n.dataset.updateLabel122));for(const n of app.querySelectorAll('[data-update-auto122]')){n.checked=updateAuto122;n.disabled=!updateReady122}for(const n of app.querySelectorAll('[data-update-status122]'))n.textContent=updateStatus122<0?'':uw122(updateStatus122)}
const updateSettingsBase122=showSettings55;showSettings55=function(...args){const r=updateSettingsBase122(...args);paintUpdate122();return r};
function updateSafe122(){return !startupLocked39&&!document.hidden&&!document.body.classList.contains('mj-background252')&&!overlay.querySelector('.modal')}
async function updateCheck122(manual){if(updateBusy122||!ND260||!updateSafe122()||(!manual&&!updateAuto122))return;updateBusy122=true;if(manual){updateStatus122=4;paintUpdate122()}try{const r=await ND260.checkRelease122({manual});if(!updateSafe122()||(!manual&&(!updateAuto122||view==='editor')))return;if(r.skipped)return;if(!r.newer){if(manual){updateStatus122=5;toast(uw122(5))}return}updateStatus122=-1;modal(uw122(7),`<h3 data-user-text>${esc(r.latest)}</h3><p class="muted" data-user-text>${esc(uw122(8))}: ${esc(r.current)}</p><div class="update-body122" data-user-text>${esc(r.body||'')}</div><div class="modalrow"><button class="primary" data-act="updateDownload122" data-user-text>${esc(uw122(9))}</button><button class="secondary" data-act="updateLater122" data-user-text>${esc(uw122(10))}</button><button class="secondary" data-act="updateIgnore122" data-user-text>${esc(uw122(11))}</button></div>`);updateRelease122=r}catch{if(manual&&updateSafe122()){updateStatus122=6;toast(uw122(6))}}finally{updateBusy122=false;paintUpdate122()}}
let updateRelease122=null;
const updateActionsBase122=extraActions;extraActions=function(a){if(a==='updateCheck122'){updateCheck122(true);return true}if(a==='updateLater122'){closeModal();return true}if(a==='updateDownload122'){const r=updateRelease122;if(r)ND260.openExternal({url:r.url}).catch(()=>toast(uw122(6)));closeModal();return true}if(a==='updateIgnore122'){const r=updateRelease122;if(r)ND260.updatePrefs122({ignore:r.latest}).catch(()=>toast(uw122(12)));closeModal();return true}return updateActionsBase122(a)};
app.addEventListener('change',async e=>{if(!e.target.matches('[data-update-auto122]'))return;const old=updateAuto122;updateAuto122=e.target.checked;try{await ND260.updatePrefs122({enabled:updateAuto122})}catch{updateAuto122=old;toast(uw122(12))}paintUpdate122()});
async function startUpdate122(){if(updateStarted122||!ND260)return;if(!updateSafe122()||view==='editor'){setTimeout(startUpdate122,5000);return;}updateStarted122=true;try{const p=await ND260.updatePrefs122({});updateAuto122=p.enabled;updateReady122=true;paintUpdate122();if(updateAuto122)await updateCheck122(false)}catch{}}
setTimeout(startUpdate122,3000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!updateStarted122)setTimeout(startUpdate122,3000)});
const unlockUpdateBase122=finishUnlock252;finishUnlock252=function(...args){const r=unlockUpdateBase122(...args);setTimeout(startUpdate122,3000);return r};
