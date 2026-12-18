/* B6: cheap automatic eligibility, idempotent auxiliary writes, one-shot startup diagnostics.
 * No delayed journal writes, no changed backup CAS/verification or encryption policy.
 * Memo is only used to skip a NOT-DUE legacy check, never authorize a backup write. */
function skipLegacyNotDueT7B6(force,protectedNow,enabled,now){
 // Keep protected reconciliation on its original path until Android crypto regression.
 if(force||protectedNow||!enabled||mj24Error)return false;
 const f=backupAutoFactT7B5;
 return !!(freshBackupFactT7B5(f,backupDueTtlT7B5)&&Number.isFinite(f.at)&&now-f.at<300000);
}
// Only exact duplicate successful auxiliary writes may be elided. Never cache reads
// for consumers or buffer a changed value. Never include journal/security/backup keys.
const auxiliaryKeysT7B6=new Set(['momentJournal.recent35','momentJournal.settingsQuick55','momentJournal.positions58','momentJournal.folds58','momentJournal.settingsPosition42']);
const auxiliaryDiskT7B6=new Map();
const getBeforeT7B6=MJStore253.getItem,setBeforeT7B6=MJStore253.setItem,removeBeforeT7B6=MJStore253.removeItem;
MJStore253.getItem=function(key){try{const v=getBeforeT7B6.call(this,key);if(auxiliaryKeysT7B6.has(key))auxiliaryDiskT7B6.set(key,v);return v}catch(e){auxiliaryDiskT7B6.delete(key);throw e}};
MJStore253.setItem=function(key,value){if(!auxiliaryKeysT7B6.has(key))return setBeforeT7B6.call(this,key,value);const text=String(value);if(auxiliaryDiskT7B6.get(key)===text)return true;try{const result=setBeforeT7B6.call(this,key,text);auxiliaryDiskT7B6.set(key,text);return result}catch(e){auxiliaryDiskT7B6.delete(key);throw e}};
MJStore253.removeItem=function(key){auxiliaryDiskT7B6.delete(key);return removeBeforeT7B6.call(this,key)};
function clearAuxiliaryT7B6(){auxiliaryDiskT7B6.clear();positionDiskT7B4=null}
const lockBeforeT7B6=lockStartup39;
lockStartup39=function(...a){try{return lockBeforeT7B6(...a)}finally{clearAuxiliaryT7B6()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearAuxiliaryT7B6()});
window.addEventListener('pagehide',clearAuxiliaryT7B6);
// Build dynamic navigation before touching the live tree; one mount instead of
// two consecutive live DOM mutations. The shell, existing scroll restoration,
// floating controls, viewport and bottom animation contracts remain identical.
mountRouteT7B2=function(c){
 c.shell.classList.remove('mj-enter');const t=document.createElement('template');t.innerHTML=nav();
 app.replaceChildren(c.shell,t.content);mountScrollTop37();scheduleBottom329();queueGridTrial01();
};
// One-shot opt-in flag is kept in a dedicated native SharedPreferences file,
// not diary/backup data, browser storage or the SQLite key allowlist. No automatic
// export/upload. Locked startup waits for successful unlock before sampling.
let nextDiagArmedT7B6=false,nextDiagPendingT7B6=false,startupDiagT7B6=null,startupDiagFrameT7B6=0;
function nextDiagAvailableT7B6(){return typeof db253?.setNextDiagnosticT7B6==='function'&&typeof db253?.takeNextDiagnosticT7B6==='function'}
function setNextDiagnosticT7B6(on){if(!nextDiagAvailableT7B6())return false;try{if(result253('setNextDiagnosticT7B6',!!on)!==true)return false;nextDiagArmedT7B6=!!on;return true}catch{return false}}
function prepareNextDiagnosticT7B6(){if(!nextDiagAvailableT7B6())return;try{nextDiagPendingT7B6=result253('takeNextDiagnosticT7B6')===true}catch{nextDiagPendingT7B6=false}}
function startNextDiagnosticT7B6(afterUnlock=false){
 if(!nextDiagPendingT7B6||startupLocked39||document.hidden||loadError)return false;
 nextDiagPendingT7B6=false;diagSet57(true);if(!diagOn57)return false;
 startupDiagT7B6={mode:'next-launch',afterUnlock,documentAgeAtStartMs:diagRound57(performance.now()),firstRenderRafMs:null};
 const sample=startupDiagT7B6;startupDiagFrameT7B6=requestAnimationFrame(()=>{startupDiagFrameT7B6=0;if(diagOn57&&startupDiagT7B6===sample&&!document.hidden&&!startupLocked39)sample.firstRenderRafMs=diagRound57(performance.now()-diagStart57)});return true;
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!startupLocked39&&nextDiagPendingT7B6)startNextDiagnosticT7B6(false)});
const clearDiagBeforeT7B6=diagClear57;
diagClear57=function(){cancelAnimationFrame(startupDiagFrameT7B6);startupDiagFrameT7B6=0;startupDiagT7B6=null;return clearDiagBeforeT7B6()};
const diagReportBeforeT7B6=diagReport57;
diagReport57=function(){return {...diagReportBeforeT7B6(),startupSampling:startupDiagT7B6?{...startupDiagT7B6}:null}};
const stringsT7B6={
 '下次启动自动采样':['Sample next launch','下次啟動自動採樣','次回起動時に計測'],
 '一次性采样：退出后重新打开应用；如启用应用锁，则解锁后开始。':['One-shot: exit and reopen the app; sampling begins after unlock if app lock is enabled.','一次性採樣：退出後重新開啟應用程式；如啟用應用鎖，則解鎖後開始。','一度限り：アプリを終了して開き直してください。ロックが有効な場合は解除後に開始します。'],
 '无法保存下次启动采样设置':['Could not save next-launch sampling setting','無法儲存下次啟動採樣設定','次回起動時の計測設定を保存できません']
};
for(const [k,v] of Object.entries(stringsT7B6)){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
const refreshDiagBeforeT7B6=diagRefreshUI57;
diagRefreshUI57=function(){refreshDiagBeforeT7B6();const b=app.querySelector('[data-perf-toggle=next-launch]');if(b){b.setAttribute('aria-pressed',String(nextDiagArmedT7B6));b.querySelector('b').textContent=tr(nextDiagArmedT7B6?'已开启':'已关闭');b.disabled=!nextDiagAvailableT7B6()}};
const setupDiagBeforeT7B6=setupGroups55;
setupGroups55=function(){setupDiagBeforeT7B6();const controls=sh55.querySelector('.perf-panel57 .perf-controls57');if(!controls||controls.querySelector('[data-perf-toggle=next-launch]'))return;
 const b=document.createElement('button');b.type='button';b.className='secondary perf-toggle57';b.dataset.perfToggle='next-launch';b.setAttribute('aria-pressed',String(nextDiagArmedT7B6));b.innerHTML='<span>'+esc(tr('下次启动自动采样'))+'</span><b>'+esc(tr(nextDiagArmedT7B6?'已开启':'已关闭'))+'</b>';b.disabled=!nextDiagAvailableT7B6();
 b.onclick=()=>{if(!setNextDiagnosticT7B6(!nextDiagArmedT7B6))toast(tr('无法保存下次启动采样设置'));diagRefreshUI57()};
 const note=document.createElement('small');note.className='muted';note.textContent=tr('一次性采样：退出后重新打开应用；如启用应用锁，则解锁后开始。');controls.append(b,note);
};

function routeResetScrollT7B6(){
 if(restoreVirtual114())return;
 // The outer tab switch restores a remembered position in this same call.
 if(navSwitchB12&&(view==='home'||view==='calendar')&&navPositionsB12.get(view)>0)return;
 window.scrollTo(0,0);
}
