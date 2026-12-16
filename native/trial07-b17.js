/* Keep the active dialog first for the existing dismissal and authorization APIs. */
const modalBase71=modal,closeBase71=closeModal;
function discardLayer72(back){
 const panel=back.querySelector('.modal');
 panel.layerEpoch72=(panel.layerEpoch72||0)+1;
 for(const input of panel.querySelectorAll('#pass21,#confirm21,input[type=password]'))input.value='';
 back.remove();
}
function popBackup72(restore=true){
 const top=overlay.firstElementChild,next=top?.nextElementSibling;
 if(!top?.classList.contains('backup-child72')||!next)return false;
 cancelDismiss64();endRepeat();clearSelectExit64();clearDateExit65();revokeVault72();
 discardLayer72(top);
 next.inert=false;next.removeAttribute('aria-hidden');next.dataset.retained87='';
 if(restore&&next.trigger72?.isConnected)next.trigger72.focus({preventScroll:true});
 next.trigger72=null;
 const deep=next.querySelector('#deepCheck71');
 if(restore&&deep)deep.rebind72?.();
 if(next===backupSessionB13?.root.parentElement)mj22Pending=null;
 return true;
}
function dropBackup72(){
 if(!backupSessionB13?.root.isConnected)return;
 confirmActive68?.cancel();cancelDismiss64();
 while(popBackup72(false)){}
 mj22Pending=null;closeBase71();
}
modal=function(title,html){
 const integrity=overlay.firstElementChild?.hasAttribute('data-integrity87')||title==='检查完整性'||title==='深度完整性检查';
 if(!backupActiveB13(backupSessionB13)&&!(integrity&&overlay.firstElementChild?.querySelector('.modal')))return modalBase71(title,html);
 confirmActive68?.cancel();cancelDismiss64();
 if(overlay.firstElementChild?.querySelector('#pass21,#confirmCopy66'))popBackup72(false);
 const back=overlay.firstElementChild,parent=back.querySelector('.modal');
 parent.layerEpoch72=(parent.layerEpoch72||0)+1;
 back.trigger72=parent.contains(document.activeElement)?document.activeElement.closest('button'):null;
 if(parent.contains(document.activeElement))document.activeElement.blur();
 back.inert=true;back.dataset.retained87='';back.setAttribute('aria-hidden','true');
 stacking72=true;
 try{return modalBase71(title,html)}
 finally{
  stacking72=false;
  if(overlay.firstElementChild!==back){
   const child=overlay.firstElementChild;
   child.classList.add('backup-child72');if(integrity)child.dataset.integrity87='';child.style.zIndex=String(100+overlay.childElementCount);
  }else{back.inert=false;back.removeAttribute('aria-hidden')}
 }
};
closeModal=function(...a){
 if(!confirmActive68&&popBackup72())return;
 return closeBase71(...a);
};
const lockBase71=lockStartup39;lockStartup39=function(...a){dropBackup72();return lockBase71(...a)};
const goBase71=go;go=function(v,...a){if(v!==view)dropBackup72();return goBase71(v,...a)};
const entryBase71=openEntry;openEntry=function(k,...a){if(k!==entryId)dropBackup72();return entryBase71(k,...a)};
const openBase71=openBackupB13;openBackupB13=function(kind,...args){
 if(backupActiveB13(backupSessionB13)){
  if(backupSessionB13.kind!==kind)dropBackup72();
  else while(popBackup72(false)){}
 }
 return openBase71(kind,...args)
};
const layerStyle72=document.createElement('style');
layerStyle72.textContent=`
:root #overlay>.backup-child72,:root #overlay>.modalback.confirm-back68{background:rgb(0 0 0 / 22%)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root #overlay>.backup-child72::before,:root #overlay>.modalback.confirm-back68::before{display:none!important}
:root #overlay>.backup-child72[inert]:not([data-close64]){background:transparent!important}
:root #overlay>.backup-child72~.backup-child72~.modalback>.modal{visibility:hidden}
:root #overlay>.modalback[data-retained87],:root #overlay>.modalback[data-retained87]>.modal{animation:none!important;transition:none!important}
:root #overlay>.backup-child72[inert][data-retained87]:not([data-close64]){background:transparent!important}
`;document.head.append(layerStyle72);
const runBase71=mj23Run;mj23Run=function(fn,keep=false){const s=backupSessionB13;return runBase71(fn,keep||!!(backupActiveB13(s)&&s.root===overlay.querySelector('.modal')))};
/* V1 has no separately authenticated ciphertext checksum. Validate only its public envelope. */
function b64Length71(s){if(typeof s!=='string'||!s.length||s.length%4!==0)throw Error('base64');let pad=s.endsWith('==')?2:s.endsWith('=')?1:0,n=s.length-pad;const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';for(let i=0;i<n;i++){const c=s.charCodeAt(i);if(!(c>=65&&c<=90||c>=97&&c<=122||c>=48&&c<=57||c===43||c===47))throw Error('base64')}if(pad&&abc.indexOf(s[n-1])%(pad===2?16:4)!==0)throw Error('base64 padding');return s.length/4*3-pad}
function encryptedEnvelope71(raw){if(raw?.format!=='MomentJournalEncrypted'||raw.version!==1||raw.kdf!=='PBKDF2-SHA256'||raw.iterations!==rounds21||raw.cipher!=='AES-256-GCM'||b64Length71(raw.salt)!==16||b64Length71(raw.iv)!==12||b64Length71(raw.data)<=16)throw Error('unsupported or invalid envelope');return true}
const integrityNotice71='仅检查可读性、封装、编码与长度。此格式没有独立密文校验值；未验证密码、认证标签或可恢复性。';
checkBackupA4=async function(a){const [kind,,id]=a.split(':'),root=overlay.querySelector('.modal'),guard=context63(root);try{guard();const source=await readCopy65(kind==='folderA2'?'folder':'local',id);guard();if(typeof source.text!=='string'||enc21.encode(source.text).byteLength>MJ22_MAX)throw Error('file');const raw=source.raw,encrypted=raw?.format==='MomentJournalEncrypted';let msg;if(encrypted){encryptedEnvelope71(raw);msg='基础结构检查通过'}else{const info=await mj22Decode(raw);if(!info.full)throw Error('not full');msg=info.verified?'完整性校验通过':'旧版备份结构有效（无校验和）'}await source.check();guard();verification75(msg);modal('检查完整性',`<p role="status">${esc(tr(msg))}</p><p class="muted">${esc(tr(encrypted?integrityNotice71:'未执行实际恢复，原文件未修改。'))}</p><div class="modalrow"><button class="secondary" data-act="close">${esc(tr('关闭'))}</button>${encrypted?`<button class="primary" id="deepCheck71">${esc(tr('深度完整性检查'))}</button>`:''}</div>`);const deep=document.getElementById('deepCheck71');if(deep){const panel=overlay.querySelector('.modal');deep.rebind72=()=>{const check=context63(panel);deep.onclick=async()=>{deep.disabled=true;try{check();await source.check();check();backupPassword63('BACKUP_CHECK','深度完整性检查',raw,async(info,grant)=>{grant();if(!info.full)throw Error('not full');await source.check();grant();verification75(info.verified?'解密、认证及内容校验通过':'解密、认证及旧版结构检查通过');modal('深度完整性检查',`<p role="status">${esc(tr(info.verified?'解密、认证及内容校验通过':'解密、认证及旧版结构检查通过'))}</p><p class="muted">${esc(tr('未执行实际恢复，原文件未修改。'))}</p><button class="secondary" data-act="close">${esc(tr('关闭'))}</button>`)})}catch{try{check();toast(tr('校验失败，原备份未修改'))}catch{}}finally{deep.disabled=false}}};deep.rebind72()}}catch{try{guard();verification75('校验失败，原备份未修改');modal('检查完整性',`<p role="status">${esc(tr('校验失败，原备份未修改'))}</p><p class="muted">${esc(tr('文件不可读、格式不支持或校验不一致。'))}</p><button class="secondary" data-act="close">${esc(tr('关闭'))}</button>`)}catch{}}};
paths.backupUnlock71='<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.8-1.2M12 15v2"/>';
const cfgBase71=cfgValueOk;cfgValueOk=function(k,v,d){return ['archiveSwipeStyle71','calendarSwipeStyle71','editorSwipeStyle71'].includes(k)?['sweep','shift'].includes(v):cfgBase71(k,v,d)};
const applyBase71=applyTheme;applyTheme=function(...a){const r=applyBase71(...a),p=paletteFor(state.settings.themePreset);document.documentElement.style.setProperty('--mark-default-ink71',highlightInkCssB3(p.accent));return r};
const style71=document.createElement('style');style71.textContent=`.backup-restore71 .b13-detail-grid{transition:none!important} :root #app :is(.highlight-preview-b3,.line-preview,.rich-edit28) mark:not([style]){background:color-mix(in srgb,var(--accent) var(--mark-opacity-b3,16%),transparent);color:inherit} :root[data-mark-ink-b3=matching] #app :is(.highlight-preview-b3,.line-preview,.rich-edit28) mark:not([style]){color:var(--mark-default-ink71,var(--accent))} :root[data-mark-ink-b3=matching] #app :is(.line-preview,.rich-edit28) span[style^="color:"] mark:not([style]){color:inherit}`;document.head.append(style71);
for(const [k,en,tw,ja] of [
['档案横滑效果','Archive swipe style','檔案橫滑效果','アーカイブのスワイプ効果'],['日历横滑效果','Calendar swipe style','日曆橫滑效果','カレンダーのスワイプ効果'],['记录行横滑效果','Record row swipe style','記錄行橫滑效果','記録行のスワイプ効果'],['卡内扫光','In-place glow','卡內掃光','カード内の光'],['整卡位移','Move whole card','整卡位移','カード全体を移動'],['整行位移','Move whole row','整行位移','行全体を移動'],['红色','Red','紅色','赤'],['黄色','Yellow','黃色','黄'],['绿色','Green','綠色','緑'],['蓝色','Blue','藍色','青'],['解密原备份','Decrypt original backup','解密原備份','元のバックアップを復号'],['导出解密副本','Export decrypted copy','匯出解密副本','復号コピーを出力'],['基础结构检查通过','Basic structure check passed','基礎結構檢查通過','基本構造の確認に成功'],[integrityNotice71,'Readability, envelope, encoding and lengths only. No independent ciphertext checksum exists in this format; password, authentication tag and restorability were not verified.','僅檢查可讀性、封裝、編碼與長度。此格式沒有獨立密文校驗值；未驗證密碼、認證標籤或可恢復性。','読み取り、形式、符号化と長さのみ確認。独立した暗号文チェックサムがなく、パスワード、認証タグ、復元可能性は未確認です。'],['深度完整性检查','Deep integrity check','深度完整性檢查','詳細な整合性確認'],['解密、认证及内容校验通过','Decryption, authentication and content checksum passed','解密、認證及內容校驗通過','復号、認証、内容のチェックサム確認に成功'],['解密、认证及旧版结构检查通过','Decryption, authentication and legacy structure check passed','解密、認證及舊版結構檢查通過','復号、認証、旧形式の構造確認に成功'],['未执行实际恢复，原文件未修改。','No restore was performed; the original file is unchanged.','未執行實際恢復，原檔案未修改。','実際の復元は行っていません。元のファイルは変更していません。'],['文件不可读、格式不支持或校验不一致。','Unreadable file, unsupported format or checksum mismatch.','檔案不可讀、格式不支援或校驗不一致。','読み取れないファイル、未対応形式、またはチェックサム不一致。']]){UI_STRINGS[k]=[en,tw];JA20[k]=ja}
