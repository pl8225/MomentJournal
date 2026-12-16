/* V66 B12: bounded changes; production persistent biometric key migration is not enabled. */
for(const [zh,en,tw,ja] of [
 ['设计与核心开发','Design & core development','設計與核心開發','設計と主要開発'],['辅助开发','Development assistance','輔助開發','開発支援'],
 ['应用内敏感操作逐次验证；加解密需要当前密码建立的有效密钥会话。','Sensitive actions require individual approval; cryptography needs a session established with the current password.','應用內敏感操作逐次驗證；加解密需要目前密碼建立的有效金鑰工作階段。','機密操作は個別認証が必要です。暗号化には現在のパスワードで開始したセッションが必要です。'],
 ['自动备份频率','Automatic backup frequency','自動備份頻率','自動バックアップ間隔'],['确认解密','Decrypt copy','確認解密','復号する'],
 ['解密后的副本将不再受密码保护，原加密备份保持不变。','The decrypted copy will not be password protected. The original remains encrypted.','解密後的副本將不再受密碼保護，原加密備份保持不變。','復号したコピーはパスワードで保護されません。元のバックアップは変更されません。'],
 ['开启后加密现有受管备份及新备份。','Encrypt managed existing and new backups.','開啟後加密現有受管備份及新備份。','既存および新規の管理対象バックアップを暗号化します。'],
 ['验证密码后修改保护设置。','Verify your password to change protection settings.','驗證密碼後修改保護設定。','パスワードを確認して保護設定を変更します。'],
 ['删除备份','Delete backup','刪除備份','バックアップを削除'],['历史备份加密未全部完成，请在文件夹备份管理中重试。','Some backups could not be encrypted. Retry in folder backup management.','歷史備份加密未全部完成，請在資料夾備份管理中重試。','暗号化できなかったバックアップがあります。フォルダ管理で再試行してください。'],
 ['图标由系统启动器管理，切换后可能延迟刷新。','Icons are managed by your launcher; changes may take a moment.','圖示由系統啟動器管理，切換後可能延遲更新。','アイコンはランチャーで管理され、反映に時間がかかる場合があります。']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
const css66=document.createElement('style');css66.id='mj-b12';css66.textContent=`
:root #app .settings-mode56:not([data-in-nav66]){display:none!important}
:root #app .settings-mode56[data-in-nav66]{margin:8px 0 14px;flex-wrap:wrap}
:root #app .backup-location17 [data-act="folderA2:choose"]{border:0!important;box-shadow:none!important;background:none!important}
:root #app .backup-location17 [data-act="folderA2:choose"]::before,:root #app .backup-location17 [data-act="folderA2:choose"]::after{box-shadow:none!important;border:0!important}
:root #app .author-b3 .setting{padding-block:0!important;align-items:center!important;min-height:0}
`;document.head.append(css66);
// The same live controls and event listeners are moved, never duplicated. Hidden
// while on the overview; accessible inside the Settings navigation panel.
function relocateSettingsMode66(){if(!sh55?.isConnected||!modeBox56||!modeBox56.isConnected)return;const group=groups55.find(g=>g.id==='settingsnav');
 if(group?.p&&(detail55==='settingsnav'||state.settings.settingsMode56==='classic'&&!detail55)){
  const anchor=group.p.querySelector(':scope > h3');if(modeBox56.parentNode!==group.p){if(anchor)anchor.after(modeBox56);else group.p.prepend(modeBox56)}modeBox56.dataset.inNav66='';modeBox56.removeAttribute('data-hide55');modeBox56.classList.remove('modified-hide58');
 }else{delete modeBox56.dataset.inNav66;if(modeBox56.parentNode!==sh55)sh55.querySelector('.settings-search38')?.after(modeBox56)}
}
const show66Base=showSettings55;showSettings55=function(...args){const result=show66Base(...args);relocateSettingsMode66();return result};
// Search/favourites still use the same settings group; an active modified-only
// filter must not prevent the user from reaching the filter itself.
const filter66Base=filterModified58;filterModified58=function(...args){const result=filter66Base(...args);if(sh55?.isConnected&&detail55==='settingsnav')relocateSettingsMode66();return result};
// Visible motion uses a single transform/opacity animation on the actual editor
// shell; no artificial delay or DOM clone. Respect page and reduced motion gates.
const editorOpen66Base=openEntry;openEntry=function(...args){const old=view,result=editorOpen66Base(...args);if(old!=='editor'&&view==='editor'&&motionEnabled62()&&state.settings.pageAnim32){const el=app.querySelector('.editor-shell');if(el){el.removeAttribute('data-enter64');el.classList.remove('mj-enter');el.animate([{transform:'translateY(9px)',opacity:.66},{transform:'translateY(0)',opacity:1}],timing62('route')).id='editor66'}}return result};
// Timestamp is generated presentation, not a user-selected format. Move the
// caret outside a terminal timestamp and remove empty generated spans on input.
const caret66Base=richSetCaret28;richSetCaret28=function(el,raw,pos,focus=false){caret66Base(el,raw,pos,focus);const sel=getSelection();if(!el||!sel?.isCollapsed||!sel.rangeCount)return;const r=sel.getRangeAt(0),n=r.startContainer,stamp=(n.nodeType===1?n:n.parentElement)?.closest('.timestamp32');if(!stamp||!el.contains(stamp))return;const tail=document.createRange();tail.selectNodeContents(stamp);tail.setStart(n,r.startOffset);if(!tail.toString()){r.setStartAfter(stamp);r.collapse(true);sel.removeAllRanges();sel.addRange(r)}};
// Chrome can retain a computed font color after deleting the entire generated
// timestamp even after its span disappears. Track only that specific deletion,
// and normalize before the existing input/history handler serializes the DOM.
const stampResidue66=new WeakMap();
app.addEventListener('beforeinput',ev=>{const el=ev.target.closest('.rich-edit28');if(!el||ev.isComposing)return;
 if(ev.inputType?.startsWith('delete')){const stamps=[...el.querySelectorAll('.timestamp32')];if(stamps.length===1&&el.textContent.trim()===stamps[0].textContent.trim()&&!el.querySelector('font,span[style],b,strong,i,em,u,s,mark,code')){const c=getComputedStyle(stamps[0]);stampResidue66.set(el,{color:c.color,size:c.fontSize,armed:false})}}
},true);
function normalizeTimestampInput66(el,ev){const flag=stampResidue66.get(el);if(!flag)return;
 if(ev.inputType?.startsWith('delete')&&!el.textContent.replace(/[\u200b\uFEFF]/g,'').trim()){
  flag.armed=true;el.innerHTML='<div class="paragraph"><br></div>';const r=document.createRange();r.setStart(el.firstChild,0);r.collapse(true);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);return;
 }
 if(!flag.armed||!el.textContent.trim())return;
 // Only strip matching inherited font properties from this first plain input.
 // Do not touch any pre-existing/user-formatted paragraph.
 if(ev.inputType?.startsWith('insert')||ev.type==='compositionend'){
  for(const n of el.querySelectorAll('font[color],span[style],.timestamp32')){if(n.matches('.timestamp32')){n.classList.remove('timestamp32');continue}const c=getComputedStyle(n);if(c.color===flag.color){n.removeAttribute('color');n.style.removeProperty('color')}if(c.fontSize===flag.size){n.removeAttribute('size');n.style.removeProperty('font-size')}if(!n.getAttribute('style'))n.removeAttribute('style');if(!n.attributes.length){n.replaceWith(...n.childNodes)}}
  stampResidue66.delete(el);const r=document.createRange();r.selectNodeContents(el);r.collapse(false);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);
 }
}
app.addEventListener('pointerdown',ev=>{if(ev.target.closest('.inline-format29,[data-act="format27"]')){for(const el of app.querySelectorAll('.rich-edit28'))stampResidue66.delete(el)}},true);
// Identity-only delete approval uses a separate, single-use purpose. It cannot
// supply a password or unlock encryption material.
function deleteConfirm66(title,desc,run){modal(title,`<p class="muted">${esc(desc)}</p><div class="modalrow"><button class="secondary" data-act="close">${esc(tr('取消'))}</button><button class="danger secondary" id="deleteConfirm66">${esc(tr('删除'))}</button></div>`);const root=overlay.querySelector('.modal'),guard=context63(root),button=root.querySelector('#deleteConfirm66');button.onclick=async()=>{if(button.disabled)return;button.disabled=true;try{guard();await run(guard)}catch{toast(tr('删除失败，原文件已保留'))}finally{button.disabled=false}}}
function authorizeDelete66(run){if(!security21.verifier){run();return}mj23Password('验证安全密码','执行此操作需要验证安全密码。',run);offerApproval63('BACKUP_DELETE',async(root,guard)=>{guard();run()})}
const localAction66Base=mj25LocalAction;mj25LocalAction=function(a){const [,op,k]=a.split(':');if(op!=='delete')return localAction66Base(a);const key=k==='auto'?MJ22_AUTO:k==='safe'?MJ22_SAFE:k;if(!mj25Keys().includes(key))return;let row;try{row=mj24ReadLocal(key)}catch{return toast(tr('无法读取备份，原文件已保留'))}if(!row)return;authorizeDelete66(()=>deleteConfirm66('删除备份',tr('删除本地备份？'),async guard=>{guard();if(MJStore253.getItem(key)!==row.raw)throw Error('changed');MJStore253.removeItem(key);mj22LocalBackup()}))};
const folderItem66Base=folderItemA2;folderItemA2=async function(op,i){if(op!=='delete')return folderItem66Base(op,i);const row=folderRowsA2[i],root=overlay.querySelector('.modal');if(!row||!root)return;const guard=context63(root);try{const data=await ND260.readFolderBackup({id:row.id});guard();authorizeDelete66(()=>deleteConfirm66('删除备份',row.name,async check=>{check();await ND260.removeFolderBackup({id:row.id,sha256:data.sha256});check();await folderListA2()}))}catch{toast(tr('无法读取备份，原文件已保留'))}};
// Async in-app confirmation for plaintext copy. Resolve false on cancellation,
// replacement or background; never convert native system dialogs.
function confirmCopy66(){return new Promise(resolve=>{modal('导出解密副本',`<p class="muted">${esc(tr('解密后的副本将不再受密码保护，原加密备份保持不变。'))}</p><div class="modalrow"><button class="secondary" data-act="close">${esc(tr('取消'))}</button><button class="primary" id="confirmCopy66">${esc(tr('确认解密'))}</button></div>`);const root=overlay.querySelector('.modal'),guard=context63(root);let settled=false;const finish=v=>{if(settled)return;settled=true;watch.disconnect();document.removeEventListener('visibilitychange',visibility);resolve(v)},visibility=()=>{if(document.hidden)finish(false)},watch=new MutationObserver(()=>{if(!root.isConnected||root!==overlay.querySelector('.modal'))finish(false)});watch.observe(overlay,{childList:true,subtree:true});document.addEventListener('visibilitychange',visibility);root.querySelector('#confirmCopy66').onclick=()=>{try{guard();finish(true)}catch{finish(false)}}})}
// On explicit encryption enable, local plaintext migration is committed by the
// existing transactional staging routine. SAF migration is separately verified;
// never delete a plaintext original until its replacement has been read back.
async function migrateFolder66(){if(!mj24Policy(security21)||!mj24SessionReady()||!folderInfoA2?.available||folderBusyA2||backupBusyA7||mj24Running)return;const material=mj24Session.material,epoch=mj24Epoch,expected=mj24SecRaw(),fg=foreground63,folder=folderInfoA2;const check=()=>{if(!mj24Policy(security21)||!mj24SessionReady()||mj24Session.material!==material||!mj24SameSecurity(expected,epoch)||foreground63!==fg||folderInfoA2!==folder||document.hidden||startupLocked39)throw Error('cancelled')};let failed=0,done=0;folderBusyA2=true;paintFolderA2();try{check();const rows=(await ND260.listFolderBackups()).rows||[];for(const row of rows){try{check();const a=await ND260.readFolderBackup({id:row.id});check();const raw=JSON.parse(a.content);if(raw.format==='MomentJournalEncrypted')continue;if(!(await mj22Decode(raw)).full)continue;const text=await mj24Encrypt(a.content,material);check();const written=await ND260.stageMigration72({content:text,sourceId:row.id,sourceHash:a.sha256,treeToken:a.treeToken});check();if(!written.id||written.id===row.id)throw Error("invalid replacement");const readback=await ND260.readFolderBackup({id:written.id});if((!written.resumed&&readback.content!==text)||await mj24Decrypt(JSON.parse(readback.content),material)!==a.content)throw Error('verify');check();await finishMigration68(row,a,written,readback);done++}catch{failed++}}}catch{failed++}finally{folderBusyA2=false;paintFolderA2();if(failed)toast(tr('历史备份加密未全部完成，请在文件夹备份管理中重试。'));else if(done)toast(tr('已加密'))}}
const migrateSecurity66Base=mj23SaveWithMigration;mj23SaveWithMigration=async function(next,...args){const enabling=next.encrypted&&!security21.encrypted;const result=await migrateSecurity66Base(next,...args);if(enabling&&security21.encrypted&&mj24SessionReady()){await refreshFolderA2();await migrateFolder66()}return result};

const chooseFolder66Base=folderChooseA2;folderChooseA2=async function(...args){const before=folderInfoA2;const result=await chooseFolder66Base(...args);if(folderInfoA2!==before&&mj24Policy(security21)&&mj24SessionReady())await migrateFolder66();return result};
/* Semantic icons use the existing icon renderer, not an external font. */
Object.assign(paths,{rowText66:'<path d="M4 5h16M4 10h12M4 15h16M4 20h9"/>',capsule66:'<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M12 7v10"/>',multi66:'<rect x="3" y="4" width="7" height="7" rx="1.5"/><path d="m5 7 1.5 1.5L8 6m5 1h8M13 17h8"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',page66:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M8 12h8M8 16h5"/>',infoCard66:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 9h3m-3 4h10m-10 3h6"/>',sliders66:'<path d="M5 3v5m0 5v8M12 3v10m0 5v3M19 3v3m0 5v10M2 8h6v5H2zM9 13h6v5H9zM16 6h6v5h-6z"/>',dragTime66:'<circle cx="14" cy="12" r="7"/><path d="M14 8v4l3 2M3 5v14m-2-2 2 2 2-2M1 7l2-2 2 2"/>',fade66:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 8h12M6 12h8m-8 4h4"/>',grid66:'<rect x="3" y="3" width="7" height="10" rx="1.5"/><rect x="14" y="3" width="7" height="6" rx="1.5"/><rect x="3" y="17" width="7" height="4" rx="1.5"/><rect x="14" y="13" width="7" height="8" rx="1.5"/>',height66:'<rect x="7" y="5" width="13" height="14" rx="2"/><path d="M3 4v16m-2-2 2 2 2-2M1 6l2-2 2 2"/>'});
const quickIcon66Base=quickIcon57;quickIcon57=function(g){return ({rowlayoutA3:'rowText66',capsulesA3:'capsule66',rowbarA3:'multi66',pageA4:'page66',contextA4:'infoCard66',capsuleDetailA4:'sliders66',rowDragB5:'dragTime66',contextFadeTrial06:'fade66',gridSpacingTrial06:'grid66',cardHeightB6:'height66'})[g.id]||quickIcon66Base(g)};

// Skip exact duplicate snapshots only, preserving actual format and content edits.
const historyApply66Base=historyApply;historyApply=function(isRedo){const stack=isRedo?future:past;if(!current())return;const now=snap();while(stack.length&&sameSnap(stack.at(-1),now))stack.pop();if(!stack.length){historyButtons();return}return historyApply66Base(isRedo)};
