// V63. Native approval is identity evidence only. V1 files still require an
// independently password-established, non-extractable PBKDF2 session key.
const fingerprint63='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 12a8 8 0 0 1 16 0M7 13v-1a5 5 0 0 1 10 0v3M10 12a2 2 0 0 1 4 0c0 5-1 8-3 10M7 16c0 2-1 3-2 4M17 18l-1 3M20 15l-1 4M10 16l-1 4"/></svg>';
const purposes63=Object.freeze({
 DESTINATION_ENCRYPTED:'向指定位置写入加密备份',FULL_BACKUP:'创建完整备份',FULL_BACKUP_ENCRYPTED:'创建完整备份',DISABLE_LOCK:'关闭应用锁',BACKUP_DELETE:'删除备份',EXPORT:'导出或分享数据',EXPORT_ENCRYPTED:'加密导出',
 BACKUP_DECRYPT_LOCAL:'解密备份',BACKUP_CHECK:'检查完整性',RESTORE_PREVIEW:'解密并预览备份',
 CONFIG_PREVIEW:'解密并预览设置',LOCAL_BACKUP:'创建加密本地备份',
 BACKUP_ENCRYPT_COPY:'加密单份备份副本',BACKUP_DECRYPT_COPY:'解密单份备份副本',BACKUP_PREVIEW:'查看备份概要',RESTORE_COMMIT:'确认恢复备份',PROTECTION_CHANGE:'修改保护设置'
});
let consentEpoch63=-1, foreground63=0;
function suspendApproval63(){revokeVault72();manual705=null;foreground63++;if(typeof dropBackup72==='function')dropBackup72()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspendApproval63()});
window.addEventListener('pagehide',suspendApproval63);

// A password accepted by a V1 archive is not necessarily the app password.
// Keep this key separate from mj24Session: it must never start automated writes.
var manual705;
function approvalMaterial705(){
 if(!eligibleSensitiveA6()||startupLocked39||!subtle21())return null;
 const key=mj24SessionReady()?mj24Session.material:
   manual705?.epoch===mj24Epoch&&manual705.identity===mj24Identity(security21)?manual705.key:null;
 return key?.extractable===false?key:null;
}
async function rememberCurrent705(p,guard){
 guard();
 if(!eligibleSensitiveA6()||approvalMaterial705()||!await mj24VerifyBase(p))return;
 guard();
 const key=await mj24Material(p);
 guard();
 if(eligibleSensitiveA6()&&!key.extractable&&!approvalMaterial705())
  manual705={key,identity:mj24Identity(security21),epoch:mj24Epoch};
}
function enabledOps63(){return !!approvalMaterial705()}
async function binding705(purpose,object){
 const data=enc21.encode(JSON.stringify([b6421(random21(16)),purpose,foreground63,mj24Epoch,object]));
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('');
}
function explain705(root){
 if(!root||root.querySelector('#confirm21,.approval-note705'))return;
 const note=document.createElement('p');
 note.className='muted approval-note705';
 note.textContent=tr(eligibleSensitiveA6()?'本次解锁后请先输入当前安全密码，之后可逐次使用指纹。旧备份仍需原密码。':
 '指纹授权需开启应用锁、强生物识别及应用内身份验证。');
 root.querySelector('#passError21')?.before(note);
}
for(const [zh,en,tw,ja] of [
 ['本次解锁后请先输入当前安全密码，之后可逐次使用指纹。旧备份仍需原密码。','Enter the current password once after unlocking to use biometrics. Older backups may need their original password.','本次解鎖後請先輸入目前密碼，之後可逐次使用指紋。舊備份仍需原密碼。','解除後に現在のパスワードを入力すると生体認証を使えます。過去のバックアップには元のパスワードが必要です。'],
 ['指纹授权需开启应用锁、强生物识别及应用内身份验证。','Enable app lock, strong biometrics and in-app authentication.','指紋授權需要應用程式鎖、強生物識別及應用內驗證。','アプリロック、強力な生体認証、アプリ内認証が必要です。']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
function context63(root){
 const layer=root?.layerEpoch72;
 const raw=mj24SecRaw(), epoch=mj24Epoch, foreground=foreground63;
 return ()=>{
  if(layer!==root?.layerEpoch72 || !root?.isConnected || root!==overlay.querySelector('.modal') || startupLocked39 ||
     document.hidden || document.body.classList.contains('mj-background252') ||
     foreground!==foreground63 || !mj24SameSecurity(raw,epoch))throw Error('expired');
 };
}
function optIn63(v,input){
 input.checked=enabledOps63();
 if(!v){consentEpoch63=-1;input.checked=false;return}
 if(!eligibleSensitiveA6())return;
 passDialog21('验证安全密码','本次解锁期间可逐次授权导出与备份预览。锁定后自动关闭。',async p=>{
  const root=overlay.querySelector('.modal'),check=context63(root);
  await mj23Verify(p,root);
  check();
  if(!eligibleSensitiveA6()||!mj24SessionReady()||mj24Session.material.extractable)throw Error('session');
  consentEpoch63=mj24Epoch;
  closeModal();rerenderSettings();
 });
}
function identityDialogA6(title,desc,run){
 passDialog21(title,desc,async p=>{
  const root=overlay.querySelector('.modal'),check=context63(root);
  await mj23Verify(p,root);check();await run(root);
 });
 offerApproval63('DISABLE_LOCK',run);
}
// Optional per-operation hardware authorization. Never promote a per-operation file key to a password session.
function revokeVault72(){window.MJVault72?.revoke().catch(()=>{})}
async function identity72(){
 return {id:security21.vaultId72,salt:security21.salt,
  owner:b6421(await crypto.subtle.digest('SHA-256',un6421(security21.verifier)))};
}
function vaultAppearance72(){
 const css=getComputedStyle(document.body),style={language:uiLocale(),motion:motion20(),scale:parseFloat(css.getPropertyValue('--ui-scale'))||1};
 for(const name of ['surface','surface2','border','fg','muted','accent','accentfg','danger']){
  const v=css.getPropertyValue('--'+name).trim();
  if(/^#[a-f0-9]{6}$/i.test(v))style[name]=v;
 }
 return style;
}
function retire72(id){
 if(id&&window.MJVault72?.retire)window.MJVault72.retire({id}).catch(()=>toast('授权已关闭，旧注册标记待核验'));
}
async function bindRequest72(purpose,targetDigest,args){
 const {id,salt,owner,receiver,read,fresh}=args;
 const raw=enc21.encode(['MJ72B',purpose,targetDigest,id,salt,owner,receiver,read[0]||'',fresh].join('|'));
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),b=>b.toString(16).padStart(2,'0')).join('');
}
async function toggleVault72(v,input){
 input.checked=!!security21.vaultId72;
 if(!eligibleSensitiveA6()||sensitiveBusyA6)return;
 if(!v){
  passDialog21('验证安全密码','关闭本机跨重启授权，保留文件和密码恢复能力。',async p=>{
   const root=overlay.querySelector('.modal'),guard=context63(root);
   await mj23Verify(p,root);guard();revokeVault72();
   const previous=security21.vaultId72;if(saveSec21({...security21,vaultId72:null})){retire72(previous);closeModal();rerenderSettings()}
  });return;
 }
 const raw=mj24SecRaw(),epoch=mj24Epoch,fg=foreground63;
 const check=()=>{
  if(!input.isConnected||document.hidden||startupLocked39||fg!==foreground63||
     !mj24SameSecurity(raw,epoch)||!eligibleSensitiveA6())throw Error('expired');
 };
 sensitiveBusyA6=true;let enrolledId=null;
 try{
  check();const args=await identity72();check();
  const {id}=await window.MJVault72.enroll({...args,language:uiLocale(),style:vaultAppearance72()});enrolledId=id;check();
  if(!/^[a-f0-9-]{36}$/.test(id)||!saveSec21({...security21,vaultId72:id}))throw Error('registration');
  rerenderSettings();
 }catch{if(enrolledId&&enrolledId!==security21.vaultId72)retire72(enrolledId);toast(tr('注册未完成，仍可使用原密码。'))}
 finally{sensitiveBusyA6=false}
}
function plan72(purpose,target){
 const read=[];let fresh=0;
 function add(raw){
  if(raw?.format!=='MomentJournalEncrypted'||raw.version!==1||raw.kdf!=='PBKDF2-SHA256'||
     raw.cipher!=='AES-256-GCM'||raw.iterations!==rounds21||raw.salt===security21.salt||
     un6421(raw.salt).length!==16||b6421(un6421(raw.salt))!==raw.salt)throw Error('format');
  read.push(raw.salt);
 }
 switch(purpose){
  case 'RESTORE_PREVIEW':case 'CONFIG_PREVIEW':case 'BACKUP_CHECK':add(target);break;
  case 'BACKUP_DECRYPT_LOCAL':add(JSON.parse(JSON.parse(target[1]).data));break;
  case 'BACKUP_DECRYPT_COPY':case 'BACKUP_PREVIEW':add(JSON.parse(target[2]));break;
  case 'BACKUP_ENCRYPT_COPY':case 'FULL_BACKUP_ENCRYPTED':case 'EXPORT_ENCRYPTED':fresh=1;break;
  case 'DESTINATION_ENCRYPTED':
   if(target.previous)add(JSON.parse(JSON.parse(target.previous).data));
   fresh=1;break;
  case 'LOCAL_BACKUP':case 'RESTORE_COMMIT':
   if(mj24Policy(security21)){
    const dest=purpose==='LOCAL_BACKUP'||JSON.parse(target)[1].localKey===MJ22_SAFE?MJ22_AUTO:MJ22_SAFE;
    const old=mj24ReadLocal(dest);if(old?.encrypted)add(old.payload);
    fresh=1;
   }
   break;
  case 'PROTECTION_CHANGE':
   if(target[0]==='encrypted'&&target[1])
    fresh=mj23LocalRows().filter(row=>!mj23IsEncrypted(JSON.parse(row.raw).data)).length;
   if(fresh>4)throw Error('limit');
   break;
  case 'FULL_BACKUP':case 'EXPORT':break;
  default:throw Error('scope');
 }
 return {read,fresh};
}
async function receiver72(purpose,target,guard){
 const plan=plan72(purpose,target);
 const pair=await crypto.subtle.generateKey({name:'RSA-OAEP',hash:'SHA-256',modulusLength:2048,
   publicExponent:new Uint8Array([1,0,1])},false,['wrapKey','unwrapKey']);
 guard();
 const receiver=b6421(await crypto.subtle.exportKey('spki',pair.publicKey));
 return {args:{...await identity72(),...plan,receiver},async open(items){
  guard();
  const {read,fresh}=plan;
  if(!Array.isArray(items)||items.length!==read.length+fresh||
     JSON.stringify(plan)!==JSON.stringify(plan72(purpose,target)))throw Error('plan');
  const keys=new Map(),unused=[];
  for(const [i,{salt,wrapped,fresh:isNew}] of items.entries()){
   if(isNew!==(i>=read.length)||(!isNew&&salt!==read[i])||salt===security21.salt||
     un6421(salt).length!==16||b6421(un6421(salt))!==salt||keys.has(salt))throw Error('scope');
   const key=await crypto.subtle.unwrapKey('raw',un6421(wrapped),pair.privateKey,{name:'RSA-OAEP'},
     {name:'AES-GCM'},false,isNew?['encrypt','decrypt']:['decrypt']);
   guard();keys.set(salt,key);if(isNew)unused.push(salt);
  }
  return Object.freeze({vault72:true,
   fresh72(){guard();if(!unused.length)throw Error('spent');return un6421(unused.shift())},
   key72(salt){guard();const key=keys.get(b6421(salt));if(!key)throw Error('scope');return key},
   clear72(){keys.clear();unused.length=0}
  });
 }};
}
function offerApproval63(purpose,run,target=null,plainRecordShare91=false){
 // Plain record sharing uses no file encryption key. It still requires a fresh
 // strong, action-bound native approval and the existing foreground/context guard.
 const identityShare=purpose==='EXPORT'&&plainRecordShare91===true;
 const needsSession=!identityShare&&!['DISABLE_LOCK','BACKUP_DELETE'].includes(purpose);
 const vault=needsSession&&!enabledOps63()&&window.MJVault72&&security21.vaultId72;
 const eligible=()=>vault?eligibleSensitiveA6()&&vault===security21.vaultId72:needsSession?enabledOps63():eligibleSensitiveA6();
 if(!Object.hasOwn(purposes63,purpose))return;
 if(!eligible()){if(needsSession)explain705(overlay.querySelector('.modal'));return}
 const root=overlay.querySelector('.modal'),ok=root?.querySelector('#passGo21');
 if(!ok||root.querySelector('#confirm21,.approval63'))return;
 const check=context63(root), material=needsSession?approvalMaterial705():null;
 const guard=()=>{
  check();
  if(!eligible()||(needsSession&&material!==approvalMaterial705()))throw Error('expired');
 };
 const btn=document.createElement('button'),error=root.querySelector('#passError21'),input=root.querySelector('#pass21');
 btn.type='button';btn.className='secondary bio-button252 approval63';
 btn.innerHTML=fingerprint63+'<span>'+esc(tr('使用生物识别验证'))+'</span>';
 ok.closest('.modalrow').before(btn);
 btn.onclick=async()=>{
  if(btn.disabled||ok.disabled||sensitiveBusyA6||!root.isConnected)return;
  btn.disabled=ok.disabled=sensitiveBusyA6=true;error.textContent='';
  let approved=false,scoped=null;
  try{
   guard();
   const ns=window.MJSecurityNative;
   if((await ns.available({weak:false}))?.available!==true)throw Error('unavailable');
   guard();
   const receiver=vault?await receiver72(purpose,target,guard):null;guard();
   const bridge=vault?window.MJVault72:ns;
   const targetDigest=await binding705(purpose,target);guard();
   const binding=vault?await bindRequest72(purpose,targetDigest,receiver.args):targetDigest;guard();
   const result=await bridge.authenticate({...receiver?.args,language:uiLocale(),targetDigest,sensitive:true,enroll:false,weak:false,purpose,binding,
    title:tr('验证身份'),subtitle:tr(purposes63[purpose]),cancel:tr('使用应用密码')});
   guard();
   if(result?.verified!==true||result.sensitive!==true||result.purpose!==purpose||
      typeof result.token!=='string'||!/^[0-9a-f]{96}$/.test(result.token))throw Error('proof');
   const proof=await bridge.consumeApproval({purpose,binding,token:result.token});
   if(proof?.consumed!==true)throw Error('expired');
   guard();approved=true;input.value='';
   if(vault)scoped=await receiver.open(proof.keys);
   guard();await run(root,guard,scoped||material);
  }catch(e){
   if(error.isConnected)error.textContent=tr(e?.code==='KEY_UNAVAILABLE'?
    '生物识别密钥不可用，请使用密码并重新开启应用内身份验证。':
    approved?'操作未完成，请检查文件或使用原密码。':'验证取消或失败，请重试或使用应用密码。');
  }finally{scoped?.clear72();if(vault)revokeVault72();btn.disabled=ok.disabled=sensitiveBusyA6=false}
 };
 if(security21.bioPreferA6&&purpose!=='BACKUP_DECRYPT_LOCAL')setTimeout(()=>{
  if(root.isConnected&&!document.hidden&&!input.value&&document.activeElement!==input)btn.click();
 },150);
}
// Opaque, action-scoped handles. Never teach verify21, derive21 or a general
// password dialog to accept a token, flag or missing password.
const grants63=new WeakMap();
function transferPassword63(purpose,description,fn,target=null){
 mj23Password('验证安全密码',description,fn);
 if(!security21.verifier)return;
 offerApproval63(purpose,async(root,guard,material)=>{
  const handle=Object.freeze(Object.create(null));
  grants63.set(handle,{purpose,guard,material});
  try{await mj23AuthorizedRun(root,fn,handle)}finally{grants63.delete(handle)}
 },target);
}
function scoped63(p,purpose){
 const grant=grants63.get(p);
 if(!grant||grant.purpose!==purpose)throw Error('scope');
 grant.guard();return grant;
}
async function encryptTransfer63(text,p,purpose){
 if(typeof p==='string'){
  const guard=context63(overlay.querySelector('.modal'));guard();
  if(!p||!await verify21(p,guard))throw Error('password');
  guard();
  const result=await (purpose==='LOCAL_BACKUP'?mj24Encrypt(text,await mj24Material(p)):encrypt21(text,p));
  guard();return result;
 }
 const grant=scoped63(p,purpose);
 const result=await mj24Encrypt(text,grant.material);
 grant.guard();return result;
}
async function openPrevious63(raw,p,purpose='LOCAL_BACKUP'){
 if(typeof p==='string')return decrypt21(raw,p);
 const grant=scoped63(p,purpose);
 const result=await mj24Decrypt(raw,grant.material);
 grant.guard();return result;
}
function backupPassword63(purpose,title,raw,finish){
 async function decode(plaintext,guard,p){
  guard();const info=await mj22Decode(JSON.parse(plaintext));guard();
  if(p)await rememberCurrent705(p,guard);
   guard();await finish(info,guard);
 }
 passDialog21(title,'输入创建该加密备份时使用的密码。',async p=>{
  const guard=context63(overlay.querySelector('.modal'));
  await decode(await decrypt21(raw,p),guard,p);
 });
 offerApproval63(purpose,async(root,guard,material)=>decode(await mj24Decrypt(raw,material),guard),raw);
}
for(const [zh,en,tw,ja] of [
 ['可授权关闭应用锁。加密操作另需本次会话授权。','Approve disabling app lock. Cryptographic actions require separate session consent.','可授權關閉應用鎖。加密操作另需本次工作階段授權。','暗号化操作は別途許可が必要です。'],
 ['关闭应用锁不会更改备份加密设置。已有加密备份仍需原密码。','Disabling app lock does not change backup encryption. Existing encrypted backups still require their original password.','關閉應用鎖不會更改備份加密設定。舊加密備份仍需原密碼。','アプリロックを解除してもバックアップの暗号化設定は変わりません。既存ファイルには元のパスワードが必要です。'],
 ['本次会话生物识别授权（实验）','Biometric approval for this session (experimental)','本次工作階段生物辨識授權（實驗）','今回の生体認証による承認（試験）'],
 ['本次解锁期间可逐次授权导出与备份预览。锁定后自动关闭。','Approve individual exports and backup previews until locked.','可逐次授權匯出及備份預覽，鎖定後自動關閉。','ロックするまでエクスポートとプレビューを個別に承認できます。'],
 ['生物识别密钥不可用，请使用密码并重新开启应用内身份验证。','Use your password and re-enable in-app authentication.','請使用密碼並重新啟用應用程式內驗證。','パスワードでアプリ内認証を再設定してください。'],
 ['操作未完成，请检查文件或使用原密码。','Check the file or use the original password.','請檢查檔案或使用原密碼。','ファイルを確認するか、元のパスワードを使用してください。'],
 ['关闭应用锁','Disable app lock','關閉應用鎖','アプリロックを解除'],
 ['导出或分享数据','Export or share data','匯出或分享資料','データの出力・共有'],
 ['加密导出','Encrypted export','加密匯出','暗号化して出力'],
 ['解密并预览备份','Decrypt and preview backup','解密並預覽備份','バックアップを復号して確認'],
 ['解密并预览设置','Decrypt and preview settings','解密並預覽設定','設定を復号して確認'],
 ['创建加密本地备份','Create encrypted local backup','建立加密本機備份','暗号化したローカルバックアップを作成']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}


// Scope the identity-only path to a single ordinary plaintext record share.
// Encrypted exports, backup and other exports retain existing session/vault checks.
function shareRecord91(record){
 if(!record||!state.entries.includes(record)||startupLocked39)return;
 const title=record.title||'Moment Journal',text=markdown(record);
 const run=()=>shareNative260(title,text);
 if(!mj22Protected())return mj23Run(run);
 mj23Password('验证安全密码','执行此操作需要验证安全密码。',run);
 if(!security21.verifier)return;
 offerApproval63('EXPORT',async(root,guard)=>{guard();await mj23AuthorizedRun(root,run,null)},['plain-record-share',record.id,record.updated],true);
}
