/* SAF folder backup: foreground scheduling only. No misleading claim of WorkManager support. */
let folderInfoA2=null,folderBusyA2=false,folderLastA2=0,folderDataA2='',folderErrorA2='',folderRowsA2=[];
async function refreshFolderA2(){try{folderInfoA2=await ND260.backupFolderInfo();folderLastA2=Math.max(folderLastA2,Number(folderInfoA2?.lastAt)||0)}catch{folderInfoA2={available:false}}paintFolderA2()}
function paintFolderA2(){let el=document.getElementById('folderStatusA2');if(!el)return;let s=state.settings,txt=folderInfoA2?.available?folderInfoA2.name:tr('尚未选择文件夹或授权失效');el.textContent=txt+(folderBusyA2?' · '+tr('正在处理备份'):folderErrorA2?' · '+folderErrorA2:folderLastA2?' · '+tr('上次备份')+' '+formatModified18(folderLastA2):'');let note=document.getElementById('folderPolicyA2');if(note)note.textContent=tr(mj24Policy(security21)?'文件夹备份将加密；需要已解锁的安全密码会话。':'新文件夹备份为明文；历史密文不自动解密。')}
function folderActiveA2(){return ['external','both'].includes(state.settings.folderModeA2)}
async function folderWriteA2(force=false){if(folderBusyA2||backupBusyA7||mj24Running||mj25Conflict||loadError||startupLocked39||document.hidden||(!force&&(!folderActiveA2()||!state.settings.folderAutoA2||overlay.querySelector('.modal'))))return false;if(!folderInfoA2?.available){folderErrorA2=tr('请先选择备份文件夹');paintFolderA2();return false}let protectedNow=mj24Policy(security21),epoch=mj24Epoch,expected=mj24SecRaw(),material=mj24Session?.material,fg=foreground63,original=state;if(protectedNow&&(!mj24SessionReady()||material?.extractable!==false)){folderErrorA2=tr('等待密码验证');paintFolderA2();return false}if(!force&&Date.now()-folderLastA2<state.settings.folderFreqA2*60000)return false;folderBusyA2=true;folderErrorA2='';paintFolderA2();try{if(!flushWrite58())throw Error('save');let snap=mj22Snapshot(),serialized=JSON.stringify(snap);if(!force&&serialized===folderDataA2)return true;let raw=JSON.stringify(await mj22Envelope('full-backup',snap));if(protectedNow)raw=await mj24Encrypt(raw,material);if(epoch!==mj24Epoch||expected!==mj24SecRaw()||protectedNow!==mj24Policy(security21)||startupLocked39||document.hidden||foreground63!==fg||state!==original||document.body.classList.contains('mj-background252')||mj25Conflict||loadError||(protectedNow&&(!mj24SessionReady()||mj24Session.material!==material)))throw Error('cancelled');if(protectedNow&&!mj23IsEncrypted(raw))throw Error('not encrypted');await ND260.writeFolderBackup({content:raw});folderLastA2=Date.now();folderDataA2=serialized;return true}catch{folderErrorA2=tr('备份失败，原备份已保留');return false}finally{folderBusyA2=false;paintFolderA2()}}
async function folderChooseA2(){if(folderBusyA2)return;try{let r=await fileCall260('chooseBackupFolder');if(r?.cancelled)return;folderLastA2=0;folderDataA2='';await refreshFolderA2();if(folderInfoA2?.available){toast(tr('已选择备份文件夹'));if(mj24Policy(security21)&&!mj24SessionReady())toast(tr('已有明文备份请在备份管理中批量加密'))}}catch{toast(tr('文件夹授权失败'))}}
// Explicit one-shot encrypted backup, never enables scheduled backups.
function offerSelected72(folderOnly){
 if(!window.MJVault72||!security21.vaultId72||!eligibleSensitiveA6()||!mj24Policy(security21))return;
 const mode=folderOnly?'external':state.settings.folderModeA2;
 if(!['both','internal','external'].includes(mode))return;
 const external=mode!=='internal',internal=mode!=='external';
 const tree=external?folderInfoA2?.treeToken:null;
 if(external&&(!folderInfoA2?.available||!tree))return;
 let old;
 try{old=internal?mj24ReadLocal(MJ22_AUTO):null}catch{return}
 if(old&&!old.encrypted)return; // require the password-backed reconciliation flow
 const original=state,rev=revision68,config=backupConfigA7();
 const target={mode,tree,rev,config,previous:old?.raw??null};
 offerApproval63('DESTINATION_ENCRYPTED',async(root,guard,material)=>{
  const assertCurrent=()=>{
   guard();
   if(!mj24Policy(security21)||state!==original||rev!==revision68||config!==backupConfigA7()||
      (external&&folderInfoA2?.treeToken!==tree)||mj22Busy||loadError||mj25Conflict)throw Error('changed');
  };
  if(folderBusyA2||backupBusyA7||mj24Running)throw Error('busy');
  backupBusyA7=true;folderBusyA2=external;mj24Running=true;
  try{
   assertCurrent();
   if(old)await mj24Decrypt(old.payload,material);
   assertCurrent();if(!flushWrite58())throw Error('save');
   const env=await mj22Envelope('full-backup',mj22Snapshot());
   if(!(await mj22Decode(env)).full)throw Error('invalid');
   const text=await mj24Encrypt(JSON.stringify(env),material);assertCurrent();
   if(!mj23IsEncrypted(text))throw Error('format');
   if(internal&&MJStore253.getItem(MJ22_AUTO)!==target.previous)throw Error('changed');
   if(external){
    const written=await ND260.writeFolderBackup({content:text,expectedTree72:tree});
    if(written?.treeToken!==tree)throw Error('folder');
    folderLastA2=Date.now();backupResultA7.external=tr('已创建备份');
   }
   if(internal){
    assertCurrent();
    const at=Date.now();mj25Put(MJ22_AUTO,JSON.stringify({at,data:text}),target.previous);
    if(mj24ReadLocal(MJ22_AUTO)?.obj.data!==text)throw Error('readback');
    backupAt32=at;mj24Reconciled=null;backupResultA7.internal=tr('已创建备份');
   }
   assertCurrent();closeModal();toast(tr('已创建备份'));
  }finally{backupBusyA7=folderBusyA2=mj24Running=false;paintFolderA2();paintBackupA7();mj24UpdateStatus()}
 },target);
}
function folderNowA2(){let run=async()=>{closeModal();if(await folderWriteA2(true))toast(tr('已创建备份'));else toast(folderErrorA2||tr('备份失败，原备份已保留'))};if(mj24Policy(security21)&&!mj24SessionReady()){mj23Password('验证安全密码','验证后创建加密文件夹备份。',run);offerSelected72(true)}else run()}
async function folderListA2(){try{let r=await ND260.listFolderBackups();folderRowsA2=(r.rows||[]).sort((a,b)=>b.at-a.at);modal('文件夹备份管理',`<p class="muted">${esc(folderInfoA2?.name||'')}</p><p class="muted">仅列出匹配时记备份命名规则的文件；加密状态在读取后验证。</p>`+(folderRowsA2.length?folderRowsA2.map((r,i)=>`<div class="mj22-local"><strong data-user-text>${esc(r.name)}</strong><p class="muted">${Math.round(r.size/1024)} KB</p><div class="line wrap32"><button class="secondary compact" data-act="folderA2:restore:${i}">恢复</button><button class="secondary compact" data-act="folderA2:export:${i}">导出</button><button class="secondary compact danger" data-act="folderA2:delete:${i}">删除</button></div></div>`).join(''):'<p class="muted">暂无文件夹备份</p>')+`<div class="modalrow"><button class="secondary" data-act="folderA2:migrate">批量加密明文备份</button><button class="secondary" data-act="close">关闭</button></div>`)}catch{toast(tr('文件夹授权失效或无法读取'))}}
async function folderItemA2(op,i){let r=folderRowsA2[i],root=overlay.querySelector('.modal');if(!r)return;try{let a=await ND260.readFolderBackup({id:r.id});if(root&&!root.isConnected||startupLocked39)return;let raw=JSON.parse(a.content),encrypted=raw.format==='MomentJournalEncrypted';if(op==='restore'){mj22Receive(raw,r.name,'',async()=>{const current=await ND260.readFolderBackup({id:r.id});if(current.content!==a.content||current.sha256!==a.sha256)throw Error('source changed')});return}if(op==='export'){if(encrypted){await mj22Download(r.name,'application/json',a.content);return}let info=await mj22Decode(raw);if(!info.full)throw Error('not full');mj23Transfer(mj24Policy(security21),p=>mj23WriteJSON(r.name,a.content,p,mj24Policy(security21)));return}if(op==='delete'){let run=()=>{modal('删除备份',`<p>${esc(r.name)}</p><p class="muted">彻底删除所选文件，不能撤销。</p><div class="modalrow"><button class="secondary" data-act="close">取消</button><button class="danger secondary" id="folderDeleteA2">删除</button></div>`);document.getElementById('folderDeleteA2').onclick=async()=>{try{await ND260.removeFolderBackup({id:r.id,sha256:a.sha256});folderListA2()}catch{toast('删除失败，原文件已保留')}}};if(security21.verifier)mj23Password('验证安全密码','验证后删除所选备份。',run);else run()}}catch{toast(tr('无法读取备份，原文件已保留'))}}
function folderMigrateA2(){if(!mj24Policy(security21)){toast('请先开启备份加密');return}modal('加密已有文件夹备份',`<p>仅处理已授权文件夹内可识别的明文完整备份。新密文经解密校验、写入及读回验证后才删除旧明文。无法处理的文件原样保留。</p><div class="modalrow"><button class="secondary" data-act="close">取消</button><button class="primary" id="folderMigrateA2">确认并加密</button></div>`);document.getElementById('folderMigrateA2').onclick=()=>mj23Password('验证安全密码','加密已有的明文备份。',async p=>{
 if(folderBusyA2)return;
 const guard=context63(overlay.querySelector('.modal'));
 const active=()=>{guard();if(!mj24Policy(security21))throw Error('policy changed')};
 active();folderBusyA2=true;
 let done=0,skipped=0,failed=0,resume=true;
 try{
  const material=await mj24Material(p);active();
  const rows=(await ND260.listFolderBackups()).rows||[];
  for(const row of rows){
   try{
    active();
    const a=await ND260.readFolderBackup({id:row.id});active();
    const raw=JSON.parse(a.content);
    if(raw.format==='MomentJournalEncrypted'||!(await mj22Decode(raw)).full){skipped++;continue}
    const text=await mj24Encrypt(a.content,material);active();
    const written=await ND260.stageMigration72({content:text,sourceId:row.id,sourceHash:a.sha256,treeToken:a.treeToken});active();
    if(!written.id||written.id===row.id)throw Error('invalid replacement');
    const check=await ND260.readFolderBackup({id:written.id});active();
    if((!written.resumed&&check.content!==text)||await mj24Decrypt(JSON.parse(check.content),material)!==a.content)throw Error('verify');
    active();await finishMigration68(row,a,written,check);done++;
   }catch{
    failed++;
    try{active()}catch{resume=false;break}
   }
  }
  if(resume){active();toast(`已加密 ${done} 份，跳过 ${skipped} 份，未完成 ${failed} 份`)}
 }finally{
  folderBusyA2=false;paintFolderA2();
  try{active()}catch{resume=false}
  if(resume)folderListA2();
 }
})}
// End folderMigrateA2
const backupFrequencyLabelsA2={15:'每15分钟',60:'每小时',360:'每6小时',1440:'每天',10080:'每周'};
Object.assign(paths,{
 database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
 databaseBackup:'<ellipse cx="10" cy="5" rx="7" ry="3"/><path d="M3 5v13c0 2 4 3 7 3M3 12c0 2 4 3 7 3M17 5v5m-3 5 3-3 3 3m-3-3v8"/>',
 chartBars:'<path d="M5 20v-6m7 6V5m7 15v-9"/>',
 rotate:'<path d="M20 7v5h-5m5 0a8 8 0 0 0-14-5M4 17v-5h5m-5 0a8 8 0 0 0 14 5"/>',
 backupSave:'<path d="M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6"/>'
});
function layoutBackupA2(){
 const group=groups55.find(g=>g.id==='backup');
 if(!group||group.p.classList.contains('backup-page17'))return;
 const pick=sel=>sh55.querySelector(sel);
 const action=a=>pick('#settings-data [data-act="'+a+'"]')||pick('[data-group55] [data-act="'+a+'"]');
 const pref=k=>pick('[data-pref49="'+k+'"]')?.closest('.pref32');
 const p=group.p,local=pick('[data-bool32=backup32]')?.closest('.setting-block32');
 p.classList.add('backup-page17');
 const moved=new Set();
 function add(parent,...items){const nodes=items.filter(Boolean);nodes.forEach(n=>moved.add(n));parent.append(...nodes)}
 function grid(...buttons){
  const row=document.createElement('div');
  row.className='backup-actions17';
  add(row,...buttons);
  return row;
 }
 function card(title,ic,description,chip){
  const box=document.createElement('section');
  box.className='panel backup-card17';
  box.dataset.group55=group.id;
  const h=document.createElement('h3');
  h.className='backup-title17';
  h.innerHTML=(ic?icon(ic):'')+'<span>'+esc(tr(title))+'</span>'+(chip?'<small>'+esc(tr(chip))+'</small>':'');
  box.append(h);
  if(description){
   const note=document.createElement('p');
   note.className='muted';
   note.textContent=tr(description);
   box.append(note);
  }
  group.nodes.push(box);
  p.append(box);
  return box;
 }
 function iconButton(actionId,ic){
  const b=action(actionId);
  if(!b)return null;
  const text=b.textContent.trim(),old=b.querySelector('svg');
  old?.remove();
  b.replaceChildren();
  b.insertAdjacentHTML('afterbegin',icon(ic));
  const label=document.createElement('span');
  label.textContent=text;
  b.append(label);
  b.classList.add('menuitem','backup-action17');
  b.classList.remove('compact');
  return b;
 }
 const transfer=card('数据导入与导出');
 add(transfer,grid(iconButton('import','download'),iconButton('exportall','upload')),iconButton('backup','backupSave'));
 const internal=card('应用内部备份','database','用于本机数据恢复');
 if(local){
  const actions=grid(iconButton('localbackup32','history'),iconButton('stats32','chartBars'));
  const toggle=local.querySelector('[data-bool32=backup32]')?.closest('.pref32,.setting');
  const status=pick('#mj24Status'),note=local.querySelector('.mini32');
  add(internal,toggle,status,note,actions);
  if([...local.children].every(n=>n.matches('h3')))local.remove();
 }
 const folder=card('文件夹备份','folder','可选择独立的备份文件夹');
 add(folder,pref('folderAutoA2'));
 const location=document.createElement('div');
 location.className='backup-location17';
 add(location,iconButton('folderA2:choose','folder'),pick('#folderStatusA2'));
 add(folder,location,pick('#folderPolicyA2'),pick('#backupLegacyNoteA7'),
  grid(iconButton('folderA2:now','backupSave'),iconButton('folderA2:list','folder')));
 const unified=card('统一自动备份','rotate');
 const switchRow=pref('backupUnifiedA7');
 if(switchRow){
  switchRow.querySelector(':scope > span').textContent=tr('统一自动备份');
  switchRow.querySelector('input').setAttribute('aria-label',tr('统一自动备份'));
  switchRow.classList.add('backup-heading-toggle17');
  add(unified.querySelector('h3'),switchRow);
 }
 add(unified,pref('folderModeA2'),pref('backupAutoA7'),pref('folderFreqA2'),pref('backupOnlyChangedA7'),pref('backupRetainA7'),pick('#backupUnifiedStatusA7'),pick('#periodicConsent72'));
 backupRows75(group,p);
 const clear=action('clear');
 if(clear){
  const danger=document.createElement('div');
  danger.className='backup-danger17';
  danger.dataset.group55=group.id;
  add(danger,clear);
  group.nodes.push(danger);
  p.append(danger);
 }
 for(const g of groups55)g.nodes=g.nodes.filter(el=>!moved.has(el)&&(el!==local||local.isConnected));
 for(const el of p.querySelectorAll('.backup-card17 [data-hide55],.backup-danger17 [data-hide55]'))el.removeAttribute('data-hide55');
 paintBackupA7();
}
const folderSetupA2=setupGroups55;setupGroups55=function(){folderSetupA2();mountFolder63()};
async function stagePortable72(text,security,revision,treeToken,check,serialized){
 if(!treeToken||!revision||!security||!mj24Policy(security21)||!mj23IsEncrypted(text))throw Error('policy');
 const [s,v,snapshot]=await Promise.all([security,revision,serialized].map(t=>mj22Digest(t,'SHA-256')));
 check();
 if(mj25Disk!==revision||writePending58||mj24SecRaw()!==security||folderInfoA2?.treeToken!==treeToken)throw Error('changed');
 await window.MJPortable72.stage({content:text,security:s,revision:v,treeToken,snapshot});
}
function periodicControl72(holder){
 const bridge=window.MJPeriodic72;if(!bridge)return;
 const panel=document.createElement('div');panel.className='setting';
 panel.innerHTML='<div>独立周期快照（实验）<p class="muted">测试目录专用。单独验证密码，仅授权后台加密最多三份快照。仅包含已保存的记录和部分偏好。约每小时检查，执行时间由系统决定。</p><p role="status" class="muted"></p></div><button class="secondary compact" type="button">授权</button>';
 panel.id='periodicConsent72';holder.append(panel);
 const button=panel.querySelector('button'),label=panel.querySelector('[role=status]');
 let busy=false;
 async function refresh(){
  const r=await bridge.status();
  panel.dataset.authorized=String(r.enabled);panel.hidden=!r.enabled&&!state.settings.backupUnifiedA7;
  button.textContent=r.enabled?'撤销':'授权';
  label.textContent=r.enabled?(({scheduled:'已安排',spent:'次数已用完，请撤销后重新授权',waiting:'等待解锁、权限或存储恢复',verified:'文件已读回'})[r.state]||'待检查')+' · 剩余 '+r.remaining+' 次':'未启用';
  return r;
 }
 button.onclick=async()=>{
  if(busy)return;busy=button.disabled=true;
  try{
   if((await refresh()).enabled)await bridge.disable();
   else{
    const s=state.settings;
    if(!s.backupUnifiedA7||!s.backupAutoA7||!['external','both'].includes(s.folderModeA2)||!mj24Policy(security21)){
     toast('请先开启统一自动备份、JSON 加密并选择自选文件夹');return;
    }
    if(!flushWrite58())throw Error('save');
    await refreshFolderA2();
    if(!panel.isConnected||startupLocked39||document.hidden||!folderInfoA2?.treeToken)throw Error('folder');
    await bridge.enable({treeToken:folderInfoA2.treeToken,style:vaultAppearance72()});
   }
  }catch{toast('授权未完成，请检查目录、密码和设备支持')}
  finally{busy=button.disabled=false;refresh().catch(()=>{})}
 };
 panel.classList.add('periodic72');panel.refresh72=refresh;refresh().catch(()=>{});
}
async function portableControl72(holder){
 const bridge=window.MJPortable72;if(!bridge)return;
 const row=document.createElement('label');row.className='setting';
 row.innerHTML='<div>后台续写加密备份（实验）<p class="muted">仅对统一自动备份的自选文件夹生效。前台完成加密后，可退出应用等待系统写入。未解锁密钥时不生成新任务。</p><p class="muted" role="status"></p></div><input type="checkbox" disabled>';
 holder.querySelector('#backupUnifiedStatusA7')?.append(row);
 const input=row.querySelector('input'),message=row.querySelector('[role=status]');
 async function refresh(){
  try{
   const r=await bridge.status();input.checked=r.enabled;input.disabled=false;
   message.textContent=({queued:'已排队，等待系统写入',waiting:'等待权限或存储恢复',stale:'策略或内容已变更，等待下一次自动备份',verified:'文件已写入并读回验证'})[r.state]||'';
  }catch{message.textContent='无法读取任务状态'}
 }
 input.onchange=async()=>{
  input.disabled=true;
  try{await bridge.configure({enabled:input.checked})}
  catch{toast('后台任务设置失败')}
  await refresh();
 };
 row.classList.add('periodic72');row.refresh72=refresh;await refresh();
}
if(window.MJPortable72)document.addEventListener('visibilitychange',()=>{if(!document.hidden)for(const x of document.querySelectorAll('.periodic72'))x.refresh72?.().catch(()=>{})});
function mountFolder63(){let g=groups55.find(x=>x.id==='backup');if(!g)return;let holder=document.createElement('div');row54(holder,['backupUnifiedA7','统一自动备份（测试）','check']);row54(holder,['backupAutoA7','自动备份','check']);row54(holder,['backupOnlyChangedA7','仅在内容变化时备份','check']);row54(holder,['backupRetainA7','自动明文保留数量',1,20,' 份']);row54(holder,['folderModeA2','备份位置',[['internal','应用内部'],['external','自选文件夹'],['both','同时备份']]]);row54(holder,['folderAutoA2','文件夹自动备份','check']);row54(holder,['folderFreqA2','自动备份频率',Object.entries(backupFrequencyLabelsA2)]);let f=holder.querySelector('[data-pref49=folderFreqA2]');if(f)f.addEventListener('change',()=>{state.settings.folderFreqA2=Number(f.value);save()});holder.insertAdjacentHTML('beforeend',`<p class="muted" id="backupLegacyNoteA7">文件夹定时备份仅在应用运行期间执行，后台调度尚未实现。</p><div id="backupUnifiedStatusA7" class="muted"><p>统一调度仅在应用运行期间执行；后台设备恢复点独立管理。</p><p id="backupResultsA7" role="status"></p><button type="button" class="secondary compact" data-act="backupA7:now">立即备份至所选位置</button><button type="button" class="secondary compact" data-act="backupA7:unlock">验证密码</button><button type="button" class="secondary compact" data-act="mj24:migrate">迁移旧本地备份</button></div><button class="menuitem" data-act="folderA2:choose">${icon('folder')} 选择备份文件夹</button><p class="muted a2-folder-status" id="folderStatusA2"></p><p class="muted" id="folderPolicyA2"></p><button class="menuitem" data-act="folderA2:now">${icon('download')} 立即备份到文件夹</button><button class="menuitem" data-act="folderA2:list">${icon('history')} 文件夹备份管理</button>`);if(window.MJPortable72)void portableControl72(holder);periodicControl72(holder);for(let n of [...holder.children]){n.dataset.group55=g.id;g.nodes.push(n);g.p.append(n)}wireNumbers49();wireControls54();enhanceSelects();refreshFolderA2()};
const folderActionsA2=extraActions;extraActions=function(a){if(a.startsWith('folderA2:')){let [,op,i]=a.split(':');if(op==='choose')folderChooseA2();else if(op==='now')folderNowA2();else if(op==='list')folderListA2();else if(op==='migrate')folderMigrateA2();else folderItemA2(op,Number(i));return true}return folderActionsA2(a)};
refreshFolderA2();

// V66: folder migration is invoked only after the security transaction succeeds (trial07-b12.js).

/* Alpha 7: opt-in unified foreground scheduling. Existing installations keep their
 * original two switches until unified mode is explicitly enabled. No password is stored.
 * The same serialized, verified envelope is sent to both due destinations in one cycle. */
let backupBusyA7=false,backupLastTryA7=0,backupSeenA7={internal:null,external:null},backupResultA7={internal:'',external:''};
function backupConfigA7(){let s=state.settings;return JSON.stringify([s.backupUnifiedA7,s.backupAutoA7,s.folderModeA2,s.folderFreqA2,s.backupOnlyChangedA7,s.backupRetainA7])}
function backupTextA7(){let s=state.settings,out=[];for(let [k,title,enabled] of [['internal','应用内部',s.folderModeA2!=='external'],['external','自选文件夹',s.folderModeA2!=='internal']]){let at=0;try{at=k==='internal'?backupLastAtT7B5():folderLastA2}catch{}out.push(tr(title)+'：'+(enabled?(backupResultA7[k]||tr('等待备份'))+(at?' · '+formatModified18(at):''):tr('未选择')))}return out.join('\n')}
function paintBackupA7(){if(view!=='settings'||!sh55?.isConnected)return;let unified=state.settings.backupUnifiedA7===true;let s=state.settings;const consent=sh55.querySelector('#periodicConsent72');if(consent)consent.hidden=!unified&&consent.dataset.authorized!=='true';sh55.querySelector('[data-pref49=folderFreqA2]')?.closest('.pref32')?.classList.toggle('backup-frequency-idle17',!(unified&&s.backupAutoA7));for(let k of ['backupAutoA7','backupOnlyChangedA7','backupRetainA7'])sh55.querySelector('[data-pref49='+k+']')?.closest('.pref32')?.classList.toggle('a7-backup-hidden',!unified);for(let q of ['[data-bool32=backup32]','[data-pref49=folderAutoA2]'])sh55.querySelector(q)?.closest('.setting,.pref32')?.classList.add('a7-backup-hidden');for(let id of ['mj24Status','backupLegacyNoteA7'])sh55.querySelector('#'+id)?.classList.add('a7-backup-hidden');let el=sh55.querySelector('#backupUnifiedStatusA7');if(el){el.classList.toggle('a7-backup-hidden',!unified);let status=el.querySelector('#backupResultsA7');if(status&&unified&&backupDetailsVisibleT7B5())status.textContent=backupTextA7();let b=el.querySelector('[data-act="backupA7:now"]');if(b)b.disabled=backupBusyA7;let unlock=el.querySelector('[data-act="backupA7:unlock"]');if(unlock)unlock.hidden=!mj24Policy(security21)||mj24SessionReady()}}
async function runBackupA7(force=false){
 if(backupBusyA7||mj24Running||folderBusyA2||mj25Conflict||loadError||startupLocked39||document.hidden||overlay.querySelector('.modal')||mj22Busy)return false;
 const s=state.settings,prot=mj24Policy(security21);if(!force&&(!s.backupUnifiedA7||!s.backupAutoA7))return false;
 if(prot&&!mj24SessionReady()){backupResultA7={internal:tr('等待密码验证'),external:tr('等待密码验证')};paintBackupA7();return false}
 const now=Date.now();if(!force&&now-backupLastTryA7<30000)return false;backupLastTryA7=now;
 if(!force&&backupNotDueT7B5(now,s))return false;
 let wantsI=s.folderModeA2!=='external',wantsE=s.folderModeA2!=='internal',old;
 try{old=mj24ReadLocal(MJ22_AUTO)}catch{backupResultA7.internal=tr('本地备份无法读取，原文件已保留');wantsI=false}
 const dueI=wantsI&&(force||!old||now-old.obj.at>=s.folderFreqA2*60000),dueE=wantsE&&(force||!folderLastA2||now-folderLastA2>=s.folderFreqA2*60000);
 // Unified scheduling is the sole automatic JSON backup entry.
 if(!dueI&&!dueE)return false;
 const config=backupConfigA7(),expected=mj24SecRaw(),epoch=mj24Epoch,material=mj24Session?.material,original=state;
 const assertActive=()=>{if(state!==original||config!==backupConfigA7()||!mj24SameSecurity(expected,epoch)||prot!==mj24Policy(security21)||startupLocked39||document.hidden||overlay.querySelector('.modal')||mj22Busy||mj25Conflict)throw Error('cancelled')};
 backupBusyA7=true;mj24Running=true;folderBusyA2=dueE;paintBackupA7();let successes=0,failures=0;
 try{
   if(dueI){backupResultA7.internal=tr('正在处理备份');if(prot){try{await mj24Reconcile(expected,epoch,material);old=mj24ReadLocal(MJ22_AUTO)}catch(e){backupResultA7.internal=tr('旧加密备份待迁移');wantsI=false;failures++}}}
   if(dueE)backupResultA7.external=tr('正在处理备份');assertActive();
   if(!force&&backupRunningT7B5){if(!(await backupCheckpointT7B5(force))){if(dueI)backupResultA7.internal=tr('等待备份');if(dueE)backupResultA7.external=tr('等待备份');retryAutoBackupT7B5();return false}assertActive()}
   if(!flushWrite58()||loadError)throw Error('save');const snapshot=mj22Snapshot(),serialized=JSON.stringify(snapshot),revision72=mj25Disk;
   let text=JSON.stringify(await mj22Envelope('full-backup',snapshot));if(!(await mj22Decode(JSON.parse(text))).full)throw Error('invalid snapshot');if(prot)text=await mj24Encrypt(text,material);assertActive();
   if(!force&&backupRunningT7B5){if(!(await backupCheckpointT7B5(force))){if(dueI)backupResultA7.internal=tr('等待备份');if(dueE)backupResultA7.external=tr('等待备份');retryAutoBackupT7B5();return false}assertActive()}
   if(dueI&&wantsI){try{if(!force&&s.backupOnlyChangedA7&&serialized===backupSeenA7.internal){backupResultA7.internal=tr('内容未变化');successes++}else{mj24CheckWrite(expected,epoch,[{key:MJ22_AUTO,raw:old?.raw??null}]);let at=Date.now();mj25Put(MJ22_AUTO,JSON.stringify({at,data:text,managedA7:!force}),old?.raw??null);if(mj24ReadLocal(MJ22_AUTO)?.obj.data!==text)throw Error('readback');backupAt32=at;mj24LastData=serialized;backupSeenA7.internal=serialized;mj24Error='';backupResultA7.internal=tr('已创建备份');successes++}}catch(e){backupResultA7.internal=tr('备份失败，原备份已保留');failures++}}
   if(dueE){try{assertActive();if(!folderInfoA2?.available){await refreshFolderA2();assertActive()}if(!folderInfoA2?.available)throw Error('folder');if(!force&&s.backupOnlyChangedA7&&serialized===backupSeenA7.external){backupResultA7.external=tr('内容未变化');successes++}else if(!force&&prot&&window.MJPortable72&&(await window.MJPortable72.status()).enabled){
     await stagePortable72(text,expected,revision72,folderInfoA2.treeToken,assertActive,serialized);
     backupResultA7.external='已交给系统，等待读回验证';successes++;
    }else{assertActive();let written=await ND260.writeFolderBackup({content:text,managedAutoA7:!force,retainPlainA7:s.backupRetainA7});folderLastA2=Date.now();folderDataA2=serialized;backupSeenA7.external=serialized;folderErrorA2='';backupResultA7.external=tr('已创建备份')+(written?.rotationWarning?' · '+tr('历史清理未完成'):'');successes++}}catch(e){folderErrorA2=tr('备份失败，原备份已保留');backupResultA7.external=folderErrorA2;failures++}}
   return successes>0&&failures===0;
 }catch(e){if(dueI&&wantsI)backupResultA7.internal=tr('备份失败，原备份已保留');if(dueE)backupResultA7.external=tr('备份失败，原备份已保留');return false}
 finally{backupBusyA7=false;mj24Running=false;folderBusyA2=false;paintFolderA2();mj24UpdateStatus();paintBackupA7()}
}
const clearBackupSessionA7=mj24ClearSession;mj24ClearSession=function(){backupSeenA7={internal:null,external:null};return clearBackupSessionA7()};document.addEventListener('visibilitychange',()=>{if(document.hidden)backupSeenA7={internal:null,external:null}});
const legacyAutoA7=mj24Auto;mj24Auto=function(force=false){return runBackupA7(force)};
const legacyFolderWriteA7=folderWriteA2;folderWriteA2=function(force=false){return force?legacyFolderWriteA7(true):Promise.resolve(false)};
const chooseFolderBeforeA7=folderChooseA2;folderChooseA2=async function(){await chooseFolderBeforeA7();backupSeenA7.external=null;paintBackupA7()};
function manualBackupA7(){let run=async()=>{closeModal();let ok=await runBackupA7(true);toast(ok?tr('已创建备份'):tr('请查看各位置备份结果'))};if(mj24Policy(security21)&&!mj24SessionReady()){mj23Password('验证安全密码','验证后创建加密备份。',run);offerSelected72(false)}else run()}
const backupActionsBeforeA7=extraActions;extraActions=function(a){if(a==='backupA7:now'){manualBackupA7();return true}if(a==='backupA7:unlock'){mj23Password('验证安全密码','解锁本次会话的自动加密备份。',async()=>{closeModal();backupLastTryA7=0;await runBackupA7();paintBackupA7()});return true}return backupActionsBeforeA7(a)};
