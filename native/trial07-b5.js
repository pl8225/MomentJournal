/* B5: background foreground-only scheduling and bounded informational metadata.
   The native bridge is synchronous. Do not promise that idle scheduling makes
   an individual SQLite/Keystore call asynchronous. Durable record writes,
   manual backup, verification, compare-and-set, retention and encryption are unchanged. */
const backupQuietMsT7B5=700, backupMetaTtlT7B5=30000, backupDueTtlT7B5=120000;
let backupAutoFactT7B5=null,backupFactsT7B5=null;
function backupKeyT7B5(k){return k===MJ22_AUTO||k===MJ22_SAFE||typeof k==='string'&&k.startsWith(MJ25_HIST)}
function clearBackupFactsT7B5(){backupAutoFactT7B5=null;backupFactsT7B5=null}
function freshBackupFactT7B5(x,ttl=backupMetaTtlT7B5){return x&&performance.now()-x.readAt<ttl}
function rememberBackupFactT7B5(key,row){if(key===MJ22_AUTO)backupAutoFactT7B5={at:row?.obj.at??null,encrypted:row?.encrypted??false,readAt:performance.now()}}
const readBackupBeforeT7B5=mj24ReadLocal;
mj24ReadLocal=function(key){try{const row=readBackupBeforeT7B5(key);rememberBackupFactT7B5(key,row);return row}catch(e){clearBackupFactsT7B5();throw e}};
function workSpanT7B5(name,start){if(!diagOn57||!enabled885('save')||document.hidden||startupLocked39)return;const duration=performance.now()-start;if(duration<2)return;if(diagWork58.length>=diagWorkLimit58){diagWork58.shift();diagWorkDropped58++}diagWork58.push({name,start:diagOffset57(start),durationMs:diagRound57(duration),operationId:diagActive57?.r.id??null})}
// Invalidate even on failure; an uncertain write must not leave old metadata authoritative.
for(const method of ['getItem','setItem','removeItem','keys']){
 const prior=MJStore253[method];if(typeof prior!=='function')continue;
 MJStore253[method]=function(...args){const k=args[0],backup=backupKeyT7B5(k),security=k===secKey21;
  if(method!=='getItem'&&method!=='keys'&&(backup||security))clearBackupFactsT7B5();
  const t=diagOn57?performance.now():null;
  try{return prior.apply(this,args)}finally{if(t!==null)workSpanT7B5(method==='keys'?'storeListKeys':backup?(method==='getItem'?'backupStoreRead':method==='setItem'?'backupStoreWrite':'backupStoreRemove'):k==='momentJournal.v1'?(method==='getItem'?'journalStoreRead':'journalStoreWrite'):security?'securityStoreAccess':method==='getItem'?'preferenceStoreRead':'preferenceStoreWrite',t)}
 }
}
// Only compact metadata is retained. Actual restore, export, migration, CAS and
// write/read-back paths always read the native source; there is no plaintext cache.
function backupFactsReadT7B5(){
 if(freshBackupFactT7B5(backupFactsT7B5))return backupFactsT7B5;
 let count=0,at=0,autoAt=null,autoEncrypted=false,plain=false,encrypted=false,errors=0;
 try{for(const key of mj25Keys()){
  try{const row=mj24ReadLocal(key);if(!row)continue;count++;at=Math.max(at,row.obj.at);plain=plain||!row.encrypted;encrypted=encrypted||row.encrypted;if(key===MJ22_AUTO){autoAt=row.obj.at;autoEncrypted=row.encrypted}}
  catch{errors++}
 }}catch{errors++}
 const result={count,at,autoAt,autoEncrypted,plain,encrypted,errors,readAt:performance.now()};
 if(!errors)backupFactsT7B5=result;return result;
}
function backupLastAtT7B5(){return backupAutoFactT7B5?.at||0}
// A verified, fresh timestamp can avoid a redundant *not-due* unified check.
// The real backup path still reads and compares the original bytes before writing.
function backupNotDueT7B5(now,s){const internal=s.folderModeA2==='external'||(freshBackupFactT7B5(backupAutoFactT7B5,backupDueTtlT7B5)&&backupAutoFactT7B5.at!==null&&now-backupAutoFactT7B5.at<s.folderFreqA2*60000);const external=s.folderModeA2==='internal'||(folderLastA2>0&&now-folderLastA2<s.folderFreqA2*60000);return internal&&external}
function backupDetailsVisibleT7B5(){return view==='settings'&&(state.settings.settingsMode56==='classic'||detail55==='backup')}
const statusUpdateBeforeT7B5=mj24UpdateStatus;
let statusFrameT7B5=0,statusTimerT7B5=0;
function cancelStatusT7B5(){cancelAnimationFrame(statusFrameT7B5);clearTimeout(statusTimerT7B5);statusFrameT7B5=statusTimerT7B5=0}
function refreshStatusT7B5(){if(!backupDetailsVisibleT7B5()||startupLocked39||document.hidden)return;statusUpdateBeforeT7B5();const el=app.querySelector('#backupResultsA7');if(el&&state.settings.backupUnifiedA7)el.textContent=backupTextA7()}
mj24UpdateStatus=function(){if(!backupDetailsVisibleT7B5()||startupLocked39||document.hidden)return;
 if(freshBackupFactT7B5(backupFactsT7B5)){cancelStatusT7B5();return refreshStatusT7B5()}
 if(statusFrameT7B5||statusTimerT7B5)return;
 statusFrameT7B5=requestAnimationFrame(()=>{statusFrameT7B5=requestAnimationFrame(()=>{statusFrameT7B5=0;statusTimerT7B5=setTimeout(()=>{statusTimerT7B5=0;refreshStatusT7B5()},0)})})
};
const showBackupBeforeT7B5=showSettings55;
showSettings55=function(...a){const result=showBackupBeforeT7B5(...a);if(backupDetailsVisibleT7B5())mj24UpdateStatus();return result};

let backupPendingT7B5=new Set(),backupTimerT7B5=0,backupFrameT7B5=0,backupRunningT7B5=false,lastActivityT7B5=performance.now(),activePointersT7B5=new Set();
function cancelBackupScheduleT7B5(){clearTimeout(backupTimerT7B5);cancelAnimationFrame(backupFrameT7B5);backupTimerT7B5=backupFrameT7B5=0;backupPendingT7B5.clear();activePointersT7B5.clear()}
function noteActivityT7B5(e){if(e.type==='pointerdown')activePointersT7B5.add(e.pointerId);else if(e.type==='pointerup'||e.type==='pointercancel')activePointersT7B5.delete(e.pointerId);lastActivityT7B5=performance.now()}
window.addEventListener('blur',()=>{activePointersT7B5.clear();lastActivityT7B5=performance.now()});
for(const event of ['pointerdown','pointerup','pointercancel','click','keydown','input','scroll'])window.addEventListener(event,noteActivityT7B5,{capture:true,passive:true});
function backupAllowedT7B5(kind){return kind==='auto'&&state.settings.backupUnifiedA7===true&&state.settings.backupAutoA7===true}
function scheduleAutomaticT7B5(kind='auto'){
 if(startupLocked39||document.hidden||loadError||!backupAllowedT7B5(kind))return;
 backupPendingT7B5.add(kind);armBackupScheduleT7B5();
}
function armBackupScheduleT7B5(){
 if(backupTimerT7B5||backupFrameT7B5||backupRunningT7B5||!backupPendingT7B5.size||document.hidden||startupLocked39)return;
 backupTimerT7B5=setTimeout(tryAutomaticT7B5,Math.max(50,backupQuietMsT7B5-(performance.now()-lastActivityT7B5)));
}
function busyForAutoT7B5(){return activePointersT7B5.size>0||performance.now()-lastActivityT7B5<(view==='editor'&&document.activeElement?.matches('input,textarea,[contenteditable=true]')?1200:backupQuietMsT7B5)||overlay.children.length>0||popup||writePending58||typing58||backupBusyA7||mj24Running||folderBusyA2||mj22Busy}
function tryAutomaticT7B5(){backupTimerT7B5=0;if(document.hidden||startupLocked39){cancelBackupScheduleT7B5();return}if(!backupPendingT7B5.size)return;
 if(busyForAutoT7B5()){backupTimerT7B5=setTimeout(tryAutomaticT7B5,250);return}
 // Allow a frame callback and then a new task, recheck all guards immediately
 // before starting the existing backup. No microtask after an acknowledged save.
 backupFrameT7B5=requestAnimationFrame(()=>{backupFrameT7B5=0;backupTimerT7B5=setTimeout(()=>{backupTimerT7B5=0;void runAutomaticT7B5()},0)})
}
async function runAutomaticT7B5(){
 if(document.hidden||startupLocked39){cancelBackupScheduleT7B5();return}if(busyForAutoT7B5()){armBackupScheduleT7B5();return}
 if(backupRunningT7B5||!backupPendingT7B5.size)return;
 const jobs=new Set(backupPendingT7B5);backupPendingT7B5.clear();backupRunningT7B5=true;
 try{
  if(jobs.has('auto')&&backupAllowedT7B5('auto'))await mj24Auto(false);
  if(jobs.has('folder')&&backupAllowedT7B5('folder')&&!(jobs.has('auto')&&state.settings.backupUnifiedA7&&state.settings.backupAutoA7)){
   if(document.hidden||startupLocked39)return;
   if(busyForAutoT7B5()){backupPendingT7B5.add('folder');return}
   await folderWriteA2(false);
  }
 }catch{}finally{backupRunningT7B5=false;armBackupScheduleT7B5()}
}
// A task boundary before the expensive preparation/commit allows pending input
// to be dispatched. If input/lock/dirty state intervenes, abandon the snapshot
// and retry later. Manual backup is never routed through this checkpoint.
async function backupCheckpointT7B5(force){if(force||!backupRunningT7B5)return true;await new Promise(resolve=>setTimeout(resolve,0));if(document.hidden||startupLocked39)return false;return activePointersT7B5.size===0&&performance.now()-lastActivityT7B5>=backupQuietMsT7B5&&!writePending58&&!typing58&&!popup&&!overlay.children.length}
function retryAutoBackupT7B5(){backupLastTryA7=0;if(!startupLocked39&&!document.hidden)scheduleAutomaticT7B5('auto')}
const backupSessionBeforeT7B5=mj24ClearSession;
mj24ClearSession=function(...a){cancelBackupScheduleT7B5();clearBackupFactsT7B5();return backupSessionBeforeT7B5(...a)};

// Record the first/last visit to fixed route types without storing record identifiers.
const visitsT7B5=new Map();let lastViewT7B5=null,foregroundAtT7B5=performance.now(),lastSampleAtT7B5=null;
function visitTimingT7B5(kind){const target=kind.startsWith('nav:')?kind.slice(4):kind==='record:open'||kind==='record:mode'?'editor':kind.startsWith('settings:')?'settings':kind==='record:back'?(cardOriginB10?.route||'home'):null;const t=performance.now(),v=target?visitsT7B5.get(target):null;const result={targetRoute:target,firstRouteVisit:target?!v:null,targetVisits:v?.count??0,sinceLastVisitMs:v?diagRound57(t-v.at):null,documentAgeMs:diagRound57(t),sinceForegroundMs:diagRound57(t-foregroundAtT7B5),sincePreviousSampleMs:lastSampleAtT7B5===null?null:diagRound57(t-lastSampleAtT7B5)};lastSampleAtT7B5=t;return result}
const renderVisitBeforeT7B5=render;
render=function(...a){const r=renderVisitBeforeT7B5(...a);if(diagRoutes57.has(view)&&view!==lastViewT7B5){const previous=visitsT7B5.get(view);visitsT7B5.set(view,{count:(previous?.count||0)+1,at:performance.now()});lastViewT7B5=view}return r};
function clearSessionT7B5(){cancelBackupScheduleT7B5();cancelStatusT7B5();clearBackupFactsT7B5();lastSampleAtT7B5=null;visitsT7B5.clear();lastViewT7B5=null}
const lockBeforeT7B5=lockStartup39;lockStartup39=function(...a){clearSessionT7B5();return lockBeforeT7B5(...a)};
window.addEventListener('pagehide',clearSessionT7B5);document.addEventListener('visibilitychange',()=>{if(document.hidden){clearSessionT7B5()}else{foregroundAtT7B5=lastActivityT7B5=performance.now();scheduleAutomaticT7B5()}});
