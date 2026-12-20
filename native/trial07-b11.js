/* V65: complete visual and motion lifecycle candidates. Keep old modes. */
const style65=document.createElement('style');style65.id='mj-b11';style65.textContent=`
/* Controls with their own semantic surface, not menu rows or custom previews. */
${glassRoot62} :is(#app,#overlay) button.secondary:not(.active,.on,.danger,:active,.menuitem,.a4-detail,.nav-indicator56,.symptom-btn32){box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border) 78%,transparent)!important;background-image:none!important}
${glassRoot62} #app .backup-card17 .backup-action17:not(.b13-transfer *){padding-inline:10px!important}
/* Keep the settings cover opaque at the viewport edge, regardless of optical shell. */
${glassRoot62} #app .settings-shell:has(>.settings-nav.stuck42)::before{content:'';position:fixed;top:0;left:0;right:0;height:var(--settings-cover65,0px);background:var(--g62-page);background-attachment:fixed;z-index:43;pointer-events:none}
${glassRoot62} #app .settings-shell>.settings-nav.stuck42{background:var(--g62-page)!important;background-attachment:fixed!important;border-color:transparent!important;box-shadow:none!important}
/* One fade from B6. Match the page backdrop rather than fading a second flat sheet over it. */
:root[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden]){color:var(--fg)}
${glassRoot62}[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{background:var(--g62-page)!important;background-attachment:fixed!important;bottom:-12px}
/* G12: only the sample layout, never the real context card or its controls. */
:root #app .a6-preview .compact-context .a4-context-header{align-items:center!important}
:root #app .a6-preview .compact-context .a4-group{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;text-align:start!important}
:root #app .a6-preview .compact-context .a4-group>span{flex:0 1 auto!important;text-align:start!important}
:root:not([data-ctx-note-a3=row]) #app .a6-preview .compact-context:has(>.subchips)>.symptom-btn32{vertical-align:middle!important;align-self:center!important;margin-block:0!important}
:root #app .a6-preview .compact-context>.subchips{align-items:center!important;vertical-align:middle!important}
/* The indicator paints once in the scroller's content coordinates. Hide only the
   temporary competing button surfaces, not text or selection semantics. */
${motionScope62} #app .settings-nav.moving65{isolation:isolate}
${motionScope62} #app .settings-nav.moving65:not(.line56)>button.on{background:transparent!important;background-image:none!important;box-shadow:none!important;border-color:transparent!important;transition:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
${motionScope62} #app .settings-nav.moving65:not(.line56)>button.on::before,${motionScope62} #app .settings-nav.moving65:not(.line56)>button.on::after{visibility:hidden!important}
${motionScope62} #app .settings-nav.moving65>button{position:relative;z-index:1}
${motionScope62} #app .settings-nav>.nav-indicator56[data-motion65]{box-sizing:border-box;box-shadow:none!important;pointer-events:none!important;contain:paint}
/* Active card moves as a single paint unit. Unclip only stable, expanded list
   wrappers; viewport clipping remains authoritative. Never unclip folding rows. */
${motionScope62} #app :is(.entry,.recent-card35).swipe-paint64{position:relative;z-index:5;overflow:hidden!important;content-visibility:visible!important;contain:none!important;isolation:isolate}
${motionScope62} #app :is(.entry,.recent-card35).swipe-paint64 *{content-visibility:visible!important;contain:none!important;will-change:auto!important}
${motionScope62} #app :is(.grid-section-trial01,.list,.recent-list35)[data-swipe-shell68]{overflow:visible!important;contain:none!important}
${motionScope62} #app :is(.fold-open-b2,.group-fold-b8:not([hidden])):not([data-folding-trial02b])[data-swipe-shell68]{overflow:visible!important}
${motionScope62} #app :is(.fold-open-b2,.group-fold-b8:not([hidden])):not([data-folding-trial02b])>.fold-inner-b2[data-swipe-shell68]{overflow:visible!important}
${motionScope62} body>.a4-date-layer[data-exit65]>.a4-date-panel{animation:none!important;pointer-events:none!important}
`;document.head.append(style65);
/* Do not change waterfall card position (absolute). */
style65.textContent+=`${motionScope62} #app .grid-section-trial01[data-height-trial01=waterfall][data-ready-trial01]>.entry.swipe-paint64{position:absolute!important}`;
// Preview samples with inline pills: remove the anonymous inline baseline mismatch,
// keeping the existing nodes, font, height, icons and row mode.
const drawContext65Base=drawContextA6;
drawContextA6=function(el){drawContext65Base(el);if(state.settings.ctxNoteA3==='row')return;const c=el.querySelector('.compact-context'),s=c?.querySelector(':scope>.subchips'),n=c?.querySelector(':scope>.symptom-btn32');if(s&&n&&!state.settings.ctxStartA5&&(s.nextElementSibling===n||s.nextElementSibling?.matches('.context-summary:empty'))){const wrap=document.createElement('div');wrap.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:var(--ctxGapA3,6px);margin-top:var(--ctxGapA3,6px)';s.before(wrap);s.style.cssText+=';margin:0;flex:0 1 auto;min-width:0;width:auto';wrap.append(s,n)}};
const stickyDetail65Base=syncSettingsDetailB4;
syncSettingsDetailB4=function(){const r=stickyDetail65Base();if(view==='settings'&&sh55?.isConnected){const n=sh55.querySelector(':scope>.settings-nav');if(n){if(hiddenSettingsRail121(n)){n.classList.remove('stuck42');setVar52(sh55,'--settings-cover65','0px');return r}
  const z=state.settings.uiZoom/100||1,c=getComputedStyle(n);
  const height=c.display==='none'?0:n.getBoundingClientRect().height/z;
  if(!height)n.classList.remove('stuck42');
  setVar52(sh55,'--settings-cover65',(height?Math.max(0,(parseFloat(c.top)||0)+height):0)+'px')}}return r};
const slide65Base=slideNav56;
slideNav56=function(old,b){
 if(!motionEnabled62()||!old||!b||state.settings.setNav43==='minimal')return slide65Base(old,b);
 const n=nav55,z=state.settings.uiZoom/100||1,style=state.settings.setNav43,line=style==='underline';
 if(!n?.isConnected||!n.clientHeight)return;
 const nr=n.getBoundingClientRect(),prior=n.querySelector('.nav-indicator56[data-motion65]');
 const rect=(r)=>({left:(r.left-nr.left)/z+n.scrollLeft-n.clientLeft,top:(r.top-nr.top)/z+n.scrollTop-n.clientTop,width:r.width/z,height:r.height/z});
 const frame=(el)=>{const r=rect(el.getBoundingClientRect());return {left:r.left+(line?10:0),top:r.top+(line?r.height-3:0),width:Math.max(1,r.width-(line?20:0)),height:line?2:r.height}};
 const from=prior?rect(prior.getBoundingClientRect()):frame(old),to=frame(b),cs=getComputedStyle(b);
 navAnim56?.cancel();n.querySelectorAll('.nav-indicator56').forEach(x=>x.remove());
 if(!to.width||!to.height||!from.width||!from.height)return;
 const layer=document.createElement('span');layer.className='nav-indicator56';layer.dataset.motion65='';layer.setAttribute('aria-hidden','true');
 const px=r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,v+'px']));
 Object.assign(layer.style,{position:'absolute',zIndex:'0',...px(to),borderRadius:line?'3px':cs.borderRadius,background:line?'var(--sn-active)':'var(--sn-soft)',border:!line&&state.settings.setNavBorder43?'1px solid var(--sn-active)':'0'});
 n.append(layer);n.classList.add('moving56','moving65');n.classList.toggle('line56',line);
 const a=layer.animate([px(from),px(to)],timing62('rail'));navAnim56=a;
 const clean=()=>{layer.remove();if(navAnim56===a){n.classList.remove('moving56','moving65','line56');navAnim56=null}};a.onfinish=a.oncancel=clean;
};
const settingsOpen65Base=openSettings55;
openSettings55=function(sec,id='',target=null){const oldNav=nav55,keep=motionEnabled62()&&state.settings.settingsMode56==='hybrid'&&sec!==settingsAnchor&&!target&&!id&&oldNav?.isConnected&&oldNav.classList.contains('stuck42'),top=keep?oldNav.getBoundingClientRect().top:0;
 const r=settingsOpen65Base(sec,id,target);
 if(keep&&nav55===oldNav&&nav55.isConnected){const delta=nav55.getBoundingClientRect().top-top;if(delta>1){window.scrollBy({top:delta,behavior:'instant'});syncSticky42();syncSettingsDetailB4();captureSettings42()}}
 return r;
};
// A separate date surface can logically close immediately and finish a bounded
// visual exit. No cloning, no retained password inputs, no interactive ghost.
let dateExit65=null;
function clearDateExit65(){const d=dateExit65;if(!d)return;dateExit65=null;d.layer.remove();d.a.cancel()}
const closeDate65Base=closeDateA4;
closeDateA4=function(){const d=dateLayerA4;if(!d)return false;clearDateExit65();
 if(!motionEnabled62()||document.hidden||startupLocked39||!d.input.isConnected||overlay.querySelector('input[type=password]'))return closeDate65Base();
 const panel=d.layer.querySelector('.a4-date-panel');if(!panel)return closeDate65Base();const c=getComputedStyle(panel),from={transform:c.transform,opacity:c.opacity};
 const r=closeDate65Base();if(!r)return r;d.layer.dataset.exit65='';d.layer.inert=true;d.layer.style.pointerEvents='none';document.body.append(d.layer);
 const a=panel.animate([from,{transform:'translateY(6px) scale(.98)',opacity:0}],{duration:Math.min(160,timing62('dialog').duration),easing:'ease-in',fill:'forwards'});dateExit65={layer:d.layer,a:watch116(a)};a.onfinish=a.oncancel=()=>{if(dateExit65?.a===a)clearDateExit65()};return r;
};
const dateOpen65Base=openDateA4;openDateA4=function(...args){clearDateExit65();const r=dateOpen65Base(...args);clearDateExit65();return r};
const modal65Base=modal;modal=function(...args){clearDateExit65();return modal65Base(...args)};
const close65Base=closeModal;closeModal=function(...args){clearDateExit65();const r=close65Base(...args);clearDateExit65();return r};
window.addEventListener('pointerdown',clearDateExit65,true);window.addEventListener('pagehide',clearDateExit65);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearDateExit65()});
const lock65Base=lockStartup39;lockStartup39=function(...args){clearDateExit65();navAnim56?.cancel();return lock65Base(...args)};

/* K04-A and K02: explicit individual copies, never overwrite/delete a source.
 * No new data format, key persistence or password fallback bypass. */
for(const [zh,en,tw,ja] of [
 ['加密副本','Encrypted copy','加密副本','暗号化コピー'],['解密副本','Decrypted copy','解密副本','復号コピー'],
 ['加密单份备份副本','Encrypt one backup copy','加密單份備份副本','バックアップの暗号化コピー'],
 ['解密单份备份副本','Decrypt one backup copy','解密單份備份副本','バックアップの復号コピー'],
 ['原备份保持不变。副本将使用当前安全密码加密。','The original stays unchanged. The copy uses your current security password.','原備份保持不變。副本使用目前安全密碼加密。','元のファイルは変更されません。現在のパスワードでコピーを暗号化します。'],
 ['明文副本不再受密码保护。确认后输入原备份密码，原备份保持不变。','A plaintext copy is not password protected. Confirm and enter the original backup password. The original stays unchanged.','明文副本不再受密碼保護。確認後輸入原備份密碼，原備份保持不變。','平文コピーはパスワードで保護されません。確認し元のパスワードを入力してください。'],
 ['请先设置安全密码','Set a security password first','請先設定安全密碼','先にパスワードを設定してください。'],
 ['副本已保存，原备份未修改','Copy saved; original unchanged','副本已儲存，原備份未修改','コピーを保存しました。元のファイルは変更されていません。'],
 ['无法创建副本，原备份未修改','Could not create copy; original unchanged','無法建立副本，原備份未修改','コピーを作成できません。元のファイルは変更されていません。'],
 ['查看备份概要','Preview backup summary','檢視備份概要','バックアップの概要を確認']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
const row65Base=updateBackupRowB13;
updateBackupRowB13=function(el,r,s){row65Base(el,r,s);const buttons=el.querySelector('.b13-detail-actions');if(!buttons)return;
 const kind=s.kind==='folder'?'folder':'local',key=kind==='folder'?r.index:r.key;
 const stamp=JSON.stringify([kind,key,r.enc,uiLocale()]);if(buttons.dataset.copyStamp65===stamp&&buttons.querySelector('[data-copy65]'))return;
 for(const b of buttons.querySelectorAll('[data-copy65]'))b.remove();buttons.dataset.copyStamp65=stamp;
 if(key==null||!['enc','plain'].includes(r.enc))return;
 const add=(op,label,ic)=>{const b=document.createElement('button');b.type='button';b.className='secondary compact';b.dataset.copy65='';b.dataset.act=`copy65:${kind}:${op}:${key}`;b.innerHTML=icon(ic)+' '+esc(tr(label));buttons.append(b)};
 add(r.enc==='enc'?'decrypt':'encrypt',r.enc==='enc'?'导出解密副本':'加密副本',r.enc==='enc'?'copy':'lock');
 if(r.enc==='enc')add('preview','查看备份概要','file');
};
async function readCopy65(kind,id){
 if(kind==='local'){const key=id==='auto'?MJ22_AUTO:id==='safe'?MJ22_SAFE:id;if(!mj25Keys().includes(key))throw Error('missing');const row=mj24ReadLocal(key);if(!row)throw Error('missing');return {text:row.obj.data,raw:row.payload,at:row.obj.at,check:async()=>{if(MJStore253.getItem(key)!==row.raw)throw Error('changed')}}}
 const row=folderRowsA2[Number(id)];if(!row||!/^\d+$/.test(id))throw Error('missing');const entry=await ND260.readFolderBackup({id:row.id});return {text:entry.content,raw:JSON.parse(entry.content),at:Number(row.at)||Date.now(),check:async()=>{const again=await ND260.readFolderBackup({id:row.id});if(again.sha256!==entry.sha256||again.content!==entry.content)throw Error('changed')}};
}
async function copyBackup65(kind,op,id){const source=overlay.querySelector('.modal');if(!source||startupLocked39||document.hidden)return;
 const initial=context63(source);try{
  const row=await readCopy65(kind,id);initial();const encrypted=row.raw?.format==='MomentJournalEncrypted';
  if(op==='encrypt'&&encrypted||op!=='encrypt'&&!encrypted)throw Error('format');
  const title=op==='encrypt'?'加密单份备份副本':op==='decrypt'?'导出解密副本':'查看备份概要';
  if(op==='encrypt'&&!security21.verifier){toast(tr('请先设置安全密码'));return}
  if(op==='decrypt'&&!await confirmCopy66())return;
  const purpose=op==='encrypt'?'BACKUP_ENCRYPT_COPY':op==='decrypt'?'BACKUP_DECRYPT_COPY':'BACKUP_PREVIEW';
  async function finish(text,guard,p){guard();const info=await mj22Decode(JSON.parse(text));guard();if(!info.full)throw Error('not full');await row.check();guard();
   if(p){await rememberCurrent705(p,guard);await row.check();guard()}
   if(op==='preview'){modal('查看备份概要',`<p>${esc(tr('完整备份'))} · ${esc(info.version||'')}</p><p>${esc(tr('记录'))}：${info.state.entries.length}</p><p>${esc(tr('心率档案'))}：${info.state.hrRecords.length}</p><div class="modalrow"><button class="secondary" data-act="close">${esc(tr('关闭'))}</button></div>`);return}
   let content=text;if(op==='encrypt')throw Error('encrypt path');await saveCopy65(row,content,false,guard);
  }
  async function encryptCopy(material,guard){guard();const info=await mj22Decode(row.raw);guard();if(!info.full)throw Error('not full');const text=await mj24Encrypt(row.text,material);guard();await row.check();guard();await saveCopy65(row,text,true,guard)}
  passDialog21(title,op==='encrypt'?'原备份保持不变。副本将使用当前安全密码加密。':'输入创建该加密备份时使用的密码。',async p=>{const root=overlay.querySelector('.modal'),guard=context63(root);if(op==='encrypt'){await mj23Verify(p,root);guard();await encryptCopy(await mj24Material(p),guard)}else await finish(await decrypt21(row.raw,p),guard,p);if(root?.isConnected)closeModal()});
  offerApproval63(purpose,async(root,guard,material)=>{if(op==='encrypt')await encryptCopy(material,guard);else await finish(await mj24Decrypt(row.raw,material),guard);if(root?.isConnected)closeModal()},[kind,id,row.text]);
 }catch{if(!startupLocked39&&!document.hidden)toast(tr('无法创建副本，原备份未修改'))}
}
async function saveCopy65(row,content,encrypted,guard){if(enc21.encode(content).byteLength>MJ22_MAX||mj23IsEncrypted(content)!==encrypted)throw Error('format');guard();const name='MomentJournal-copy-'+row.at+(encrypted?'-encrypted':'-plaintext')+'.json';
 if(window.MJAndroidNative){const result=await fileCall260('exportFile',{name,mime:'application/json',content,base64:false});if(!result?.cancelled)toast(tr('副本已保存，原备份未修改'))}else await mj22Download(name,'application/json',content);
}
const extra65Base=extraActions;extraActions=function(a){if(a.startsWith('copy65:')){const [,kind,op,id]=a.split(':');if(['local','folder'].includes(kind)&&['encrypt','decrypt','preview'].includes(op))copyBackup65(kind,op,id);return true}return extra65Base(a)};
