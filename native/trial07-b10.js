/* V64: repairs to prism and Motion 2.0. No original mode or storage format change. */
const style64=document.createElement('style');style64.id='mj-b10-repair';style64.textContent=`
/* List rows are content, not independent optical surfaces. Preserve their
   existing divider, geometry, active and focus-visible styles. */
${glassRoot62} :is(#app,#overlay) .menuitem:not(:active):not(.active,.on,.danger,.backup-action17,.b13-detail-actions button){background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
${glassRoot62} #overlay .record-action-group>.menuitem:not(:active),
${glassRoot62} #overlay .b13-detail-delete>.menuitem:not(:active){background:none!important;box-shadow:none!important}
${glassRoot62} :is(#app,#overlay) :is(.add-sub-quick,.chip[style*="dashed"]){background-image:none!important;box-shadow:none!important}
/* Retain a single outer dock shell and all functional sticky/clip geometry. */
${glassRoot62} #app .dock46>.v12-toolbar{background:none!important;box-shadow:none!important;border-color:transparent!important}
${glassRoot62} #app .dock46>.v12-toolbar::before,${glassRoot62} #app .dock46>.v12-toolbar::after{content:none!important}
/* Match the actual modal base; fade the content instead of painting a dark strip. */
${glassRoot62} #overlay .b13-scroll-wrap::before,${glassRoot62} #overlay .b13-scroll-wrap::after{display:none!important}
${glassRoot62} #overlay .b13-scroll-wrap{--fade-top64:0px;--fade-bottom64:0px}
${glassRoot62} #overlay .b13-scroll-wrap.b13-cut-top{--fade-top64:12px}
${glassRoot62} #overlay .b13-scroll-wrap.b13-cut-bottom{--fade-bottom64:12px}
${glassRoot62} #overlay .b13-scroll-wrap>.b13-scroll{mask-image:linear-gradient(to bottom,transparent 0,#000 var(--fade-top64),#000 calc(100% - var(--fade-bottom64)),transparent 100%);-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 var(--fade-top64),#000 calc(100% - var(--fade-bottom64)),transparent 100%)}
${glassRoot62} #overlay .modal:has(#mj22ExportGo)>.line:first-child{margin-bottom:4px!important}
${glassRoot62} #overlay .modal:has(#mj22ExportGo)>.line:first-child>h2{margin-bottom:0!important}
${glassRoot62} #overlay .modal .secondary:not(:active):not(.active,.on){background:var(--g62-well)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border) 75%,transparent)!important}
${glassRoot62} #overlay .modal:has(#subCas) .field-grid>.field:has(#subCas),${glassRoot62} #overlay .modal:has(#subForm) .field-grid>.field:has(#subForm){display:flex;flex-direction:column;justify-content:flex-start;gap:7px;min-width:0;margin:0}
${glassRoot62} #overlay .modal :is(#subCas,#subForm+.select-trigger){box-sizing:border-box;min-height:44px;height:44px;margin:0!important}
${glassRoot62} #overlay .modal .field:has(#subForm)>.select-shell{flex:none;margin:0!important}
${glassRoot62} #overlay .modal .field:has(#subForm)>.select-shell>.select-trigger{min-height:44px;height:44px;margin:0!important}
${glassRoot62} #app .backup-card17 .backup-action17{padding-inline:10px!important;gap:8px}
${glassRoot62} #app .backup-overview-b12 .b12-stat-grid>div{display:flex;flex-direction:column;justify-content:center;gap:4px;padding-inline:9px!important}
${glassRoot62} #app .backup-overview-b12 .b12-stat-grid strong{font-size:clamp(12px,3.8vw,17px)!important;line-height:1.25;margin:0;letter-spacing:0;font-weight:600}
${glassRoot62} #app .backup-overview-b12 .b12-stat-grid small{display:block;font-size:clamp(10px,2.8vw,13px)!important;line-height:1.3;margin:0}
${glassRoot62}:not([data-bottomshell44=none]) #app .nav-preview41:not([data-none49]){background:var(--g62-light),var(--bottom-bg59,var(--bottom-bg44))!important;box-shadow:var(--g62-rail)!important;backdrop-filter:var(--bottom-filter44)!important;-webkit-backdrop-filter:var(--bottom-filter44)!important}
${glassRoot62}[data-nav32=d] #app .nav-preview41 button.active{background:var(--g62-sheen),color-mix(in srgb,var(--accent) 16%,var(--surface))!important;box-shadow:var(--g62-inset)!important}
/* Sticky header uses the same page field, not a translucent look at the text below. */
${glassRoot62}:not([data-settingsshell44=none]) #app .settings-shell>.settings-nav.stuck42{background:var(--g62-light),var(--g62-page)!important;background-attachment:fixed!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
${glassRoot62}[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{background:var(--g62-page)!important;background-attachment:fixed!important;top:calc(-1 * var(--settings-detail-top-b4,var(--safeTopA2,0px)) + var(--safeTopA2,0px))}
/* Disable the offscreen/paint optimization only for the card being moved.
   Leave the original archive measurements and all other cards intact. */
${motionScope62} #app :is(.entry,.recent-card35).swipe-paint64{content-visibility:visible!important;contain:none!important;isolation:isolate;will-change:auto!important}
${motionScope62} #app :is(.entry,.recent-card35).swipe-paint64 :is(.entry-preview35,.large-preview-tail-b6,.summary-meta,.entryhead){contain:none!important;will-change:auto!important;content-visibility:visible!important}
/* Editor entrance is paint-only: never transform the fixed-shield ancestor. */
@keyframes mjEditorEnter64{from{opacity:.78}to{opacity:1}}
${motionScope62}[data-page-anim32=on] #app>.editor-shell[data-enter64]{animation:mjEditorEnter64 var(--m62-route) backwards!important}
${motionScope62} #overlay .modalback[data-close64]::before{animation:none!important;opacity:0;transition:opacity 140ms ease-out}
${motionScope62} #overlay .modalback[data-close64]>.modal{animation:none!important;pointer-events:none!important}
`;
document.head.append(style64);
const open64Base=openEntry;
openEntry=function(...args){
 const was=view, result=open64Base(...args);
 if(was!=='editor'&&view==='editor'&&motionEnabled62()&&state.settings.pageAnim32){
  const shell=app.querySelector(':scope>.editor-shell');if(shell){shell.dataset.enter64='';const done=()=>{shell.removeAttribute('data-enter64')};shell.addEventListener('animationend',done,{once:true});setTimeout(done,timing62('route').duration+80)}
 }
 return result;
};
/* Dropdown exit: use actual placement, cancel entrance before exit, and never
   retain an old dropdown when a new surface is mounted or lock is entered. */
let closingSelect64=null;
function clearSelectExit64(){if(closingSelect64){const n=closingSelect64;closingSelect64=null;n.remove();n.getAnimations().forEach(a=>a.cancel())}}
const closeSelect64Base=closeSelect;
closeSelect=function(){
 if(!motionEnabled62())return closeSelect64Base();
 if(!popup)return;
 clearSelectExit64();const {trigger,menu}=popup;popup=null;trigger.setAttribute('aria-expanded','false');
 if(!menu.isConnected||!trigger.isConnected||document.hidden||startupLocked39){menu.remove();return}
 const c=getComputedStyle(menu),from={opacity:c.opacity,transform:c.transform};
 menu.dataset.exit64='';menu.inert=true;menu.style.pointerEvents='none';closingSelect64=menu;
 const a=menu.animate([from,{opacity:0,transform:`translateY(${menu.dataset.anchorUpB5==='true'?6:-6}px) scale(.98)`}],{duration:Math.min(180,timing62('dialog').duration),easing:'ease-in',fill:'forwards'});
 a.onfinish=a.oncancel=()=>{if(closingSelect64===menu)closingSelect64=null;menu.remove()};
};
const openSelect64Base=openSelect;
openSelect=function(sel,trigger){if(motionEnabled62()&&popup?.trigger!==trigger){clearSelectExit64();if(popup){closeSelect();clearSelectExit64()}}return openSelect64Base(sel,trigger)};
/* Direct user dismissals have a bounded visual exit; existing close logic
   (including HR and nested group return) remains authoritative. Passwords,
   security operations, replacements, system lock and programmatic closes
   are immediate, never delayed or cloned. */
let dismiss64=null;
function finishDismiss64(){const d=dismiss64;if(!d)return;dismiss64=null;d.a.cancel();if(d.back.isConnected&&overlay.firstElementChild===d.back){d.back.removeAttribute('data-close64');d.back.inert=false;d.back.style.pointerEvents=d.pointer;actions('close')}}
function cancelDismiss64(){const d=dismiss64;if(!d)return;dismiss64=null;d.a.cancel();if(d.back.isConnected){d.back.removeAttribute('data-close64');d.back.inert=false;d.back.style.pointerEvents=d.pointer}}
const modal64Base=modal;
modal=function(...args){cancelDismiss64();clearSelectExit64();return modal64Base(...args)};
const closeModal64Base=closeModal;
closeModal=function(...args){cancelDismiss64();clearSelectExit64();return closeModal64Base(...args)};
function requestDismiss65(){
 if(dismiss64){finishDismiss64();return true}
 if(!motionEnabled62()||startupLocked39||document.hidden||popup||dateLayerA4||mj23Operation||mj22Busy)return false;
 const back=overlay.firstElementChild,panel=back?.querySelector(':scope>.modal');
 if(!panel||panel.querySelector('input[type=password],#pass21,#confirm21,[data-act^="clear"]'))return false;
 const c=getComputedStyle(panel),from={opacity:c.opacity,transform:c.transform};
 back.dataset.close64='';const pointer=back.style.pointerEvents;back.inert=true;back.style.pointerEvents='none';
 const end=back.classList.contains('modal-sheet54')?'translateY(42px)':'translateY(8px) scale(.98)';
 const a=panel.animate([from,{opacity:0,transform:end}],{duration:Math.min(170,timing62('dialog').duration),easing:'ease-in',fill:'forwards'});
 dismiss64={back,a,pointer};a.onfinish=finishDismiss64;return true;
}
window.addEventListener('click',ev=>{
 const back=overlay.firstElementChild;if(!(ev.target instanceof Element)||!back?.contains(ev.target))return;
 if(!ev.target.closest('[data-act=close]')&&ev.target!==back)return;
 if(requestDismiss65()){ev.preventDefault();ev.stopImmediatePropagation()}
},true);
window.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&requestDismiss65()){ev.preventDefault();ev.stopImmediatePropagation()}},true);
window.addEventListener('pointerdown',()=>{if(dismiss64)finishDismiss64()},true);
window.addEventListener('pagehide',()=>{cancelDismiss64();clearSelectExit64()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelDismiss64();clearSelectExit64()}});
const lock64Base=lockStartup39;lockStartup39=function(...args){cancelDismiss64();clearSelectExit64();return lock64Base(...args)};
/* The local manual backup uses the same already-authorized, nonextractable
   session key as automatic backup. No reusable biometric token is issued.
   A missing session, old-password backup or changed policy must fail closed. */
const localNow64Base=mj22LocalNow;
mj22LocalNow=async function(){
 if((overlay.children.length&&!overlay.querySelector('#b13LocalCards'))||!mj24Policy(security21)||!mj24SessionReady()||mj24Session.material?.extractable!==false)return localNow64Base();
 if(mj24Running||backupBusyA7||folderBusyA2||mj22Busy||mj25Conflict||loadError||startupLocked39||document.hidden)return;
 const root=overlay.querySelector('.modal'),material=mj24Session.material,epoch=mj24Epoch,expected=mj24SecRaw(),foreground=foreground63,original=state;
 const active=()=>{if(document.hidden||startupLocked39||document.body.classList.contains('mj-background252')||foreground!==foreground63||state!==original||!mj24SessionReady()||mj24Session.material!==material||!mj24Policy(security21)||!mj24SameSecurity(expected,epoch)||mj25Conflict||mj22Busy||loadError||(root?overlay.querySelector('.modal')!==root:!!overlay.querySelector('.modal')))throw Error('cancelled')};
 mj24Running=true;const button=root?.querySelector('[data-act="mj22localnow"],[data-act="b13LocalNow"]');if(button)button.disabled=true;
 try{
  active();if(expected!==null){const disk=JSON.parse(expected);if(mj24Identity(disk)!==mj24Identity(security21)||['guard','encrypted','appLock39'].some(k=>!!disk[k]!==!!security21[k]))throw Error('policy changed')}const old=mj24ReadLocal(MJ22_AUTO),raw=old?.raw??null;
  if(old&&!old.encrypted){throw Error('legacy plaintext requires original flow')}
  if(old?.encrypted){try{await mj24Decrypt(old.payload,material)}catch{throw Error('old backup password required')}}
  active();if(!flushWrite58()||loadError)throw Error('save');
  const obj=await mj22Envelope('full-backup',mj22Snapshot());if(!(await mj22Decode(obj)).full)throw Error('snapshot');
  const txt=await mj24Encrypt(JSON.stringify(obj),material);active();
  if(MJStore253.getItem(MJ22_AUTO)!==raw)throw Error('snapshot changed');
  const at=Date.now();mj25Put(MJ22_AUTO,JSON.stringify({at,data:txt}),raw);
  if(mj24ReadLocal(MJ22_AUTO)?.obj.data!==txt)throw Error('readback');
  backupAt32=at;mj24Error='';mj24Reconciled=null;mj24UpdateStatus();mj22LocalBackup();toast(tr('已创建备份'));
 }catch(e){if(e?.message!=='cancelled')toast(tr(e?.message==='old backup password required'?'旧加密备份待迁移':'备份失败'))}
 finally{mj24Running=false;if(button?.isConnected)button.disabled=false;mj24UpdateStatus()}
};
