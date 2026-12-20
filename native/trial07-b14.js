/* B14: durable SQLite compare-and-set; never silently downgrade to sequential
   writes on Android. The bridge accepts only already allowlisted storage keys. */
function atomicWrite68(rows,securityExpected85=undefined){
 if(!Array.isArray(rows)||!rows.length||typeof db253?.compareAndSetBatch68!=='function')throw Error('Atomic store unavailable');
 if(rows.some(r=>r.key===secKey21||backupKeyT7B5(r.key)))clearBackupFactsT7B5();
 const t=diagOn57?performance.now():null;
 // Bind the whole batch to this WebView, including when the journal has not changed.
 const fenced=rows.slice();
 fenced[0]={...rows[0],session85:journalSession68,securityExpected85};
 try{if(result253('compareAndSetBatch68',JSON.stringify(fenced))!==true)throw Error('Atomic store rejected transaction')}finally{if(t!==null)workSpanT7B5('storeAtomic68',t)}
}
/* In-app confirm layer with an independent lifetime; existing preview and editor
   DOM remain mounted. No confirmation persists across background or lock. */
let confirmActive68=null;
function confirmInline68(title,description,center=false){
 if(confirmActive68||document.hidden||startupLocked39)return Promise.resolve(false);
 const old=overlay.querySelector('.modal'),oldInert=old?.inert,epoch=foreground63,original=state;
 const back=document.createElement('div');back.className='modalback confirm-back68';if(center)back.classList.add('confirm-center75');
 back.innerHTML=`<section class="modal" role="alertdialog" aria-modal="true" aria-label="${esc(tr(title))}"><div class="line" style="margin-top:0"><h2>${esc(tr(title))}</h2><button class="iconbtn" type="button" data-confirm68="no" aria-label="${esc(tr('关闭'))}">${icon('x')}</button></div><p class="muted">${esc(tr(description))}</p><div class="modalrow"><button class="secondary" type="button" data-confirm68="no">${esc(tr('取消'))}</button><button class="primary" type="button" data-confirm68="yes">${esc(tr('确认'))}</button></div></section>`;
 if(old)old.inert=true;
 overlay.append(back);
 return new Promise(resolve=>{
  let done=false;
  const finish=ok=>{if(done)return;done=true;observer.disconnect();document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',cancel);back.remove();if(old?.isConnected)old.inert=oldInert;confirmActive68=null;resolve(ok===true)};
  const cancel=()=>finish(false),visibility=()=>{if(document.hidden)cancel()};
  const valid=()=>back.isConnected&&(!old||old.isConnected)&&!document.hidden&&!startupLocked39&&foreground63===epoch&&state===original;
  const observer=new MutationObserver(()=>{if(!valid())cancel()});observer.observe(overlay,{childList:true,subtree:true});
  confirmActive68={cancel,back};document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',cancel);
  back.addEventListener('click',ev=>{const b=ev.target.closest('[data-confirm68]');if(b||ev.target===back){ev.stopPropagation();finish(b?.dataset.confirm68==='yes'&&valid())}});
 });
}
const confirmLock68=lockStartup39;lockStartup39=function(...a){confirmActive68?.cancel();return confirmLock68(...a)};
const confirmClose68=closeModal;closeModal=function(...a){if(confirmActive68){confirmActive68.cancel();return}return confirmClose68(...a)};
const confirmModal68=modal;modal=function(...a){confirmActive68?.cancel();return confirmModal68(...a)};
const dismiss68Base=requestDismiss65;requestDismiss65=function(...a){if(confirmActive68){confirmActive68.cancel();return true}return dismiss68Base(...a)};
const style68=document.createElement('style');style68.id='mj-b14';style68.textContent=`
#overlay>.confirm-back68{z-index:10000}
:root #overlay>.confirm-back68.confirm-center75{align-items:center!important;justify-content:center!important}
#overlay>.confirm-back68>.modal{max-width:min(440px,100%)}
`;document.head.append(style68);
for(const [zh,en,tw,ja] of [
 ['确认恢复备份','Confirm backup restore','確認還原備份','バックアップ復元の確認'],
 ['修改保护设置','Change protection settings','修改保護設定','保護設定を変更'],
 ['恢复版本','Restore version','還原版本','バージョンを復元'],
 ['删除记录栏','Delete selected rows','刪除記錄欄','選択行を削除']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
/* Approval for changing transfer protection: the existing password-established
   nonextractable material and an action-specific native proof are both required.
   No password change, key removal or persistent key migration by biometrics. */
const toggle68Base=mj23Toggle;
mj23Toggle=function(key,input){
 const target=input.checked;
 const result=toggle68Base(key,input);
 if(!['encrypted','guard'].includes(key)||target===!!security21[key])return result;
 const next={...security21,[key]:target};
 offerApproval63('PROTECTION_CHANGE',async(root,guard,material)=>{
  const expected=mj24SecRaw(),identity=mj24Identity(security21),fg=foreground63;
  const autoReady=mj24SessionReady()&&mj24Session.material===material;
  const staged=[];
  if(key==='encrypted'&&target){
   for(const row of mj23LocalRows()){
    guard();const obj=JSON.parse(row.raw);if(mj23IsEncrypted(obj.data))continue;
    if(!(await mj22Decode(JSON.parse(obj.data))).full)throw Error('invalid snapshot');
    const encrypted=await mj24Encrypt(obj.data,material);
    if(await mj24Decrypt(JSON.parse(encrypted),material)!==obj.data)throw Error('verification failed');
    guard();staged.push({...row,next:JSON.stringify({...obj,data:encrypted})});
   }
  }
  guard();mj23CommitSecurity(next,staged,expected);
  // The key identity did not change. Carry only the already-authorized volatile
  // key, never persist password bytes or material. Do not resurrect on lock.
  if(!document.hidden&&!startupLocked39&&foreground63===fg&&identity===mj24Identity(security21)){
   if(autoReady)mj24Session={identity,material};
   else if(!material?.vault72)manual705={identity,key:material,epoch:mj24Epoch};
  }
  if(view==='settings')rerenderSettings();closeModal();mj24UpdateStatus();
  if(key==='encrypted'&&target&&mj24SessionReady()){await refreshFolderA2();await migrateFolder66()}
 },[key,target]);
 return result;
};
/* Typing-only asynchronous native save. Durable barriers still run on the
   existing synchronous path before navigation, export, restore, lock or hide.
   Only one candidate can be in flight. Its late reply is ignored after a newer
   barrier. All real writes compare against the last acknowledged raw state. */
let flight68=null,revision68=0,sequence68=0;
function nativeAsync68(){return typeof journalSession68==='string'&&typeof db253?.commitJournal68==='function'&&typeof ND260?.saveJournalAsync68==='function'}
const writeSync68Base=writeState58;
function serialize885(saveId121){
 const t=diagOn57&&deep885('save')?performance.now():null;
 try{return JSON.stringify(state)}finally{if(t!==null)detail885('save','serialize',{saveId121,durationMs:diagRound57(performance.now()-t)})}
}
writeState58=function(){
 if(!nativeAsync68())return writeSync68Base();
 if(loadError||mj25Conflict)return false;
 invalidateRouteDataT7B2();const start=diagOn57?performance.now():null;
 try{
  const saveId121=sequence68+1,next=serialize885(saveId121),pending=flight68;
  const seq=String(++sequence68);
  const bridge=diagOn57&&deep885('save')?performance.now():null;
  const confirm=pending?.next===next&&typeof db253.confirmJournal72==='function';
  let status,us121;
  try{
   if(bridge!==null&&!confirm&&typeof db253.profileJournal121==='function'){
    const r=JSON.parse(db253.profileJournal121(journalSession68,seq,mj25Disk,pending?.next??null,next));
    status=r?.ok===true?r.value:null;
    if(Array.isArray(r?.us121)&&r.us121.length===9&&r.us121.every(v=>v===null||Number.isSafeInteger(v)&&v>=0))us121=r.us121;
   }else status=confirm?result253('confirmJournal72',journalSession68,seq,mj25Disk,next)
    :result253('commitJournal68',journalSession68,seq,mj25Disk,pending?.next??null,next);
  }finally{
   if(bridge!==null)detail885('save','sync-bridge',{saveId121,route:view,
    cause:positioningPreference121?'position-setting':favoriteScope99?'favorite':confirm?'pending-confirm':typing58?'typing':writePending58?'flush':'barrier',
    durationMs:diagRound57(performance.now()-bridge),ok:status==='committed',us121});
  }
  if(status!=='committed'){if(status==='conflict'||status==='stale')mj25Conflict=true;throw Error('commit rejected')}
  if(pending)clearTimeout(pending.watchdog);
  flight68=null;mj25Disk=next;scheduleAutomaticT7B5();return true;
 }catch(e){toast(tr(mj25Conflict?'其他窗口已修改数据。当前窗口停止保存，请先导出备份再重新打开。':'保存失败，请立即导出备份'));return false}
 finally{if(start!==null)workSpanT7B5('journalSyncBarrier68',start)}
};
const schedule68Base=scheduleWrite58;
scheduleWrite58=function(delay){
 revision68++;
 if(!nativeAsync68())return schedule68Base(delay);
 clearTimeout(writeTimer58);writeTimer58=setTimeout(()=>{writeTimer58=0;if(!flight68?.failed&&view==='editor'&&!document.hidden&&!startupLocked39&&!overlay.children.length&&!loadError&&!mj25Conflict)void asyncSave68();else flushWrite58()},delay);
};
async function asyncSave68(){
 if(!writePending58||flight68)return;
 let next;try{next=serialize885()}catch{flushWrite58();return}
 const span=live885()&&deep885('save')?{at:now885(),id:++sample885.seq,segment:sample885.segment?.id,op:diagActive57?.r.id??null,scope:'save',name:'async-wait',status:'waiting'}:null;
 if(span)sample885.details.add(span);
 const mark=status=>{if(span&&span.segment===sample885.segment?.id&&span.status==='waiting'){
  span.status=status;span.durationMs=diagRound57(now885()-span.at);
 }};
 const job={next,rev:revision68,expected:mj25Disk,state,sequence:String(++sequence68)};flight68=job;invalidateRouteDataT7B2('async-write');
 try{
  // B16: a dropped Capacitor response does not necessarily reject the promise.
  // Retain the exact candidate for CAS and fence the old worker with a higher
  // sequence. A newer flush or a replaced job must never be retried here.
  job.watchdog=setTimeout(()=>{
   if(flight68!==job||!writePending58||job.state!==state||mj25Conflict||loadError)return;
   mark('watchdog');
   job.failed=true;
   flushWrite58();
  },8000);
  const r=await ND260.saveJournalAsync68({expected:job.expected,next,session:journalSession68,sequence:job.sequence});
  if(flight68!==job){mark('late');return}
  if(typeof db253.confirmJournal72==='function'&&(r?.sequence!==job.sequence||r?.session!==journalSession68))throw Error('unexpected receipt');
  if(r?.status!=='committed'){if(r?.status==='conflict'||r?.status==='stale')mj25Conflict=true;throw Error('commit rejected')}
  mark('committed');
  mj25Disk=next;flight68=null;writeRetry58=0;
  if(revision68===job.rev&&state===job.state){writePending58=false;markSaved58(true);scheduleAutomaticT7B5()}
  else {writePending58=true;scheduleWrite58(0)}
 }catch(e){
  mark('failed');
  if(flight68!==job){mark('late');return}writePending58=true;markSaved58(false);
  if(mj25Conflict){flight68=null;toast(tr('其他窗口已修改数据。当前窗口停止保存，请先导出备份再重新打开。'));return}
  // A bridge failure may mean the write committed but the reply was lost.
  // Keep its exact candidate until a synchronous barrier confirms the disk.
  job.failed=true;flushWrite58();
 }finally{clearTimeout(job.watchdog)}
}

/* Avoid invalidating ancestor :has() selectors on every swipe state change.
   Mark only the moving card's actual clipping ancestors; overlapping return
   animations keep their own reference until the last card is released. */
const swipeShells68=new WeakMap(),swipeShellCount68=new WeakMap();
function swipePaint68(card,on){
 if(on){
  if(swipeShells68.has(card))return;
  const shells=[];for(let n=card.parentElement;n&&n!==app;n=n.parentElement){
   if(n.matches('.grid-section-trial01,.list,.recent-list35,.fold-open-b2,.group-fold-b8,.fold-inner-b2')){
    shells.push(n);swipeShellCount68.set(n,(swipeShellCount68.get(n)||0)+1);n.setAttribute('data-swipe-shell68','');
   }
  }
  swipeShells68.set(card,shells);card.classList.add('swipe-paint64');
 }else{
  card.classList.remove('swipe-paint64');
  for(const n of swipeShells68.get(card)||[]){const count=(swipeShellCount68.get(n)||1)-1;if(count<=0){swipeShellCount68.delete(n);n.removeAttribute('data-swipe-shell68')}else swipeShellCount68.set(n,count)}
  swipeShells68.delete(card);
 }
}

/* Original stays in place if any of the two files, the selected tree or the
   native authorization changes. No downgrade to a generic remove on failure. */
async function finishMigration68(row,source,written,verified){
 const token=source.treeToken;
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token)||written.treeToken!==token||verified.treeToken!==token||written.sha256!==verified.sha256||!source.sha256||!verified.sha256||row.id===written.id)throw Error('migration changed');
 await ND260.finishFolderMigration68({treeToken:token,sourceId:row.id,targetId:written.id,sourceHash:source.sha256,targetHash:verified.sha256,securityHash:written.securityHash});
}
