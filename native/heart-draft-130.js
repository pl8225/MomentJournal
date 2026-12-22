/* F11: session checkpoints in the existing Keystore-encrypted native KV store.
   Each accepted point is written to a bounded independent row, not the diary.
   Archive insertion + checkpoint deletion are one fenced SQLite transaction. */
const HR_DRAFT_130='momentJournal.heartDraft130';
let hrDraftRaw130=null,hrDraftBlocked130=false,hrDraftError130=false,hrRecovered130=false;
// Preserve the exact attempted checkpoint until the native store can be read.
let hrDraftAttempt130=null,hrFinalAttempt130=null;
for(const [zh,en,tw,ja] of [
 ['心率记录意外中断，已恢复','Interrupted recording recovered','心率記錄意外中斷，已恢復','中断した心拍記録を復元しました'],
 ['采集中断','Recording interrupted','採集中斷','記録中断'],
 ['心率记录保存失败，请勿退出应用，重试停止并保存。','Heart recording could not be saved. Keep the app open and retry Stop and save.','心率記錄儲存失敗，請勿退出應用程式，重試停止並儲存。','心拍記録の保存に失敗しました。アプリを終了せず、保存を再試行してください。'],
 ['心率记录操作结果待确认，请重试刚才的操作或重新打开应用。','Heart recording result is unconfirmed. Retry the same action or reopen the app.','心率記錄操作結果待確認，請重試剛才的操作或重新開啟應用程式。','心拍記録の操作結果を確認できません。直前の操作を再試行するか、アプリを開き直してください。'],
 ['未完成的心率记录恢复失败，原数据保留，请重新打开应用重试。','Could not recover the unfinished heart recording. Original data retained; reopen to retry.','未完成的心率記錄恢復失敗，原資料保留，請重新開啟應用程式重試。','未完了の心拍記録を復元できませんでした。元のデータを保持しました。アプリを開き直してください。']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
function heartRecord130(r,interrupted=false,end=r.end){
 // Do not copy volatile pause or device connection state into the archive.
 return {id:r.id,entryId:r.entryId,device:r.device,start:r.start,end,updated:end,
   points:r.points.map(p=>({t:p.t,v:p.v})),...(interrupted?{interrupted130:true}:{})};
}
function validHeartDraft130(r){
 return !!r&&typeof r.id==='string'&&r.id.length>0&&r.id.length<=200&&
  typeof r.entryId==='string'&&r.entryId.length<=160&&typeof r.device==='string'&&r.device.length<=160&&
  Number.isSafeInteger(r.start)&&r.start>0&&Number.isSafeInteger(r.end)&&
  Array.isArray(r.points)&&r.points.length>0&&r.points.length<=7200&&
  r.points.every((p,i)=>p&&Number.isSafeInteger(p.t)&&p.t>=r.start&&
    (!i||p.t-r.points[i-1].t>=1000)&&Number.isInteger(p.v)&&p.v>0&&p.v<=65535)&&
  r.end===r.points.at(-1).t;
}
function heartReceipt130(rows){
 try{
  const values=rows.map(r=>MJStore253.getItem(r.key));
  if(rows.every((r,i)=>values[i]===r.next))return 'committed';
  if(rows.every((r,i)=>values[i]===r.expected))return 'unchanged';
 }catch{}
 return 'unresolved';
}
function heartRows130(rows,onUnresolved){
 // Lost response: accept only exact intended values. Distinguish confirmed
 // unchanged data from unavailable/conflicting reads before any later retry.
 try{atomicWrite68(rows);return true}catch{
  const receipt=heartReceipt130(rows);
  if(receipt==='unresolved')onUnresolved?.();
  return receipt==='committed';
 }
}
function heartFail130(){
 if(!hrDraftError130||hrFinalAttempt130)toast(tr(hrFinalAttempt130?'心率记录操作结果待确认，请重试刚才的操作或重新打开应用。':'心率记录保存失败，请勿退出应用，重试停止并保存。'));
 hrDraftError130=true;return false;
}
function reconcileHeartCheckpoint130(){
 if(!hrDraftAttempt130)return true;
 try{
  const disk=MJStore253.getItem(HR_DRAFT_130);
  const {expected,next}=hrDraftAttempt130;
  if(disk!==expected&&disk!==next)return false;
  hrDraftRaw130=disk;hrDraftAttempt130=null;return true;
 }catch{return false}
}
function checkpointHeart130(r){
 if(!reconcileHeartCheckpoint130())return heartFail130();
 const snapshot=heartRecord130(r,false,r.points.at(-1).t);
 if(!validHeartDraft130(snapshot))return heartFail130();
 const next=JSON.stringify(snapshot);
 if(next!==hrDraftRaw130){
  const attempt={key:HR_DRAFT_130,expected:hrDraftRaw130,next};
  if(!heartRows130([attempt])){hrDraftAttempt130=attempt;return heartFail130()}
 }
 hrDraftRaw130=next;hrDraftError130=false;return true;
}
function completeHeartArchive130(attempt){
 // Do not replace a diary or heart record edited in memory since the first
 // attempt. A confirmed commit establishes only this exact disk baseline.
 const {record,rows}=attempt;
 const old=state.hrRecords.find(x=>x.id===record.id);
 if(old&&JSON.stringify(old)!==JSON.stringify(record))return false;
 if(!old)state.hrRecords=[...state.hrRecords,record];
 mj25Disk=rows[0].next;hrDraftRaw130=null;hrDraftError130=false;
 invalidateRouteDataT7B2();
 if(JSON.stringify(state)===mj25Disk){markSaved58(true);scheduleAutomaticT7B5()}
 return true;
}
function reconcileHeartFinal130(kind){
 const attempt=hrFinalAttempt130;if(!attempt)return 'proceed';
 const receipt=heartReceipt130(attempt.rows);
 if(receipt==='unchanged'){hrFinalAttempt130=null;return 'proceed'}
 // Do not report a previous archive as a discard, or revive a completed
 // discard via a new archive. The original action may be retried safely.
 if(receipt!=='committed'||attempt.kind!==kind)return 'blocked';
 if(kind==='archive'&&!completeHeartArchive130(attempt))return 'blocked';
 hrFinalAttempt130=null;hrDraftRaw130=null;hrDraftError130=false;return 'done';
}
function archiveHeart130(r,interrupted=false){
 const result=reconcileHeartFinal130('archive');
 if(result!=='proceed')return result==='done';
 if(!reconcileHeartCheckpoint130()||loadError||mj25Conflict||!flushWrite58())return false;
 const end=interrupted?r.points.at(-1).t:Math.max(Date.now(),r.points.at(-1).t,r.start);
 const record=heartRecord130(r,interrupted,end);
 const old=state.hrRecords.find(x=>x.id===record.id);
 // An already archived session is never silently overwritten. Accept only
 // identical measurement data, as when recovering after a lost receipt.
 if(old&&(old.start!==record.start||old.entryId!==record.entryId||old.device!==record.device||
    JSON.stringify(old.points)!==JSON.stringify(record.points)))return false;
 const hrRecords=old?state.hrRecords:[...state.hrRecords,record];
 const next=JSON.stringify({...state,hrRecords});
 const attempt={kind:'archive',record:old||record,rows:[{key:'momentJournal.v1',expected:mj25Disk,next},
                   {key:HR_DRAFT_130,expected:hrDraftRaw130,next:null}]};
 if(!heartRows130(attempt.rows,()=>{hrFinalAttempt130=attempt}))return false;
 return completeHeartArchive130(attempt);
}
function discardHeart130(){
 const result=reconcileHeartFinal130('discard');
 if(result!=='proceed')return result==='done'||heartFail130();
 if(!reconcileHeartCheckpoint130())return heartFail130();
 if(hrDraftRaw130!==null){
  const attempt={kind:'discard',rows:[{key:HR_DRAFT_130,expected:hrDraftRaw130,next:null}]};
  if(!heartRows130(attempt.rows,()=>{hrFinalAttempt130=attempt}))return heartFail130();
 }
 hrDraftRaw130=null;hrDraftError130=false;return true;
}
function recoverHeart130(){
 try{
  hrDraftRaw130=MJStore253.getItem(HR_DRAFT_130);
  if(hrDraftRaw130===null)return;
  const draft=JSON.parse(hrDraftRaw130);
  if(!validHeartDraft130(draft)||!archiveHeart130(draft,true))throw Error('recovery not committed');
  hrRecovered130=true;
 }catch{hrDraftBlocked130=true}
}
function heartRecoveryNotice130(){
 if(hrDraftBlocked130)toast(tr('未完成的心率记录恢复失败，原数据保留，请重新打开应用重试。'));
 else if(hrRecovered130){hrRecovered130=false;toast(tr('心率记录意外中断，已恢复'))}
}
const unlockHeart130=finishUnlock252;
finishUnlock252=function(...args){const was=startupLocked39,r=unlockHeart130(...args);if(was&&!startupLocked39)heartRecoveryNotice130();return r};
