/* V73/B19 feedback fixes. No changes to the native authorization, backup or encryption paths. */
Object.assign(UI_STRINGS,{'仅供参考，复制后才加入分组物质档案。':['Reference only. Copy explicitly to add to group profiles.','僅供參考，複製後才加入分組物質檔案。']});
JA20['仅供参考，复制后才加入分组物质档案。']='参照のみ。コピーするとグループ資料に追加されます。';
/* Settings drag activation uses the existing row hold preference; an immediate
   editor preference does not disable the settings safeguard. Touch scrolling
   remains native until the long press has been armed. */
let settingsDrag73=null;
function settingsHold73(){const n=Number(state.settings.rowDragHoldB5);return Number.isFinite(n)&&n>0?n:350}
function clearSettingsDrag73(cancel=true){const d=settingsDrag73;if(!d)return;settingsDrag73=null;clearTimeout(d.timer);d.h.classList.remove('settings-armed73');if(cancel&&d.armed)d.h.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:d.pid,pointerType:d.source,clientX:d.x,clientY:d.y}));}
function beginSettingsGrip73(h,pid,x,y,source){if(settingsDrag73||view!=='settings'||!h.isConnected)return;const d={h,pid,x,y,startX:x,startY:y,source,armed:false};settingsDrag73=d;d.timer=setTimeout(()=>{if(settingsDrag73!==d||view!=='settings'||!h.isConnected){clearSettingsDrag73();return}d.armed=true;h.classList.add('settings-armed73');h.dispatchEvent(new CustomEvent('settingsdrag73',{bubbles:true,detail:{pointerId:pid,clientX:d.x,clientY:d.y}}))},settingsHold73());}
function moveSettingsGrip73(x,y,ev){const d=settingsDrag73;if(!d)return;d.x=x;d.y=y;if(!d.armed){if(Math.hypot(x-d.startX,y-d.startY)>8)clearSettingsDrag73(false);return}if(d.source==='touch'){if(ev.cancelable)ev.preventDefault();d.h.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,cancelable:true,pointerId:d.pid,pointerType:'touch',clientX:x,clientY:y,buttons:1}));}}
function finishSettingsGrip73(cancel){const d=settingsDrag73;if(!d)return;const armed=d.armed;clearSettingsDrag73(false);if(armed&&d.source==='touch')d.h.dispatchEvent(new PointerEvent(cancel?'pointercancel':'pointerup',{bubbles:true,cancelable:true,pointerId:d.pid,pointerType:'touch',clientX:d.x,clientY:d.y}));}
// Delegation covers lazy settings factories as well as pre-existing controls.
function armSettingsGrip73(h){h.dataset.hold73='';}
const settingsHandles73='.a2-grip,.grip56,.common-name-grip19,.drag-handle,[data-hold73]';
app.addEventListener('pointerdown',ev=>{const h=ev.target.closest(settingsHandles73);if(!h||view!=='settings'||ev.button!==0||ev.pointerType==='touch')return;beginSettingsGrip73(h,ev.pointerId,ev.clientX,ev.clientY,'pointer')},true);
window.addEventListener('pointermove',ev=>{const d=settingsDrag73;if(d?.source==='pointer'&&d.pid===ev.pointerId)moveSettingsGrip73(ev.clientX,ev.clientY,ev)},true);
for(const k of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(k,ev=>{const d=settingsDrag73;if(d?.source==='pointer'&&d.pid===ev.pointerId)finishSettingsGrip73(k!=='pointerup')},true);
app.addEventListener('touchstart',ev=>{const h=ev.target.closest(settingsHandles73);if(!h||view!=='settings'||ev.touches.length!==1)return;const t=ev.changedTouches[0];beginSettingsGrip73(h,100000+t.identifier,t.clientX,t.clientY,'touch')},{capture:true,passive:true});
window.addEventListener('touchmove',ev=>{const d=settingsDrag73;if(d?.source!=='touch')return;if(ev.touches.length!==1){clearSettingsDrag73();return}const t=[...ev.changedTouches].find(t=>100000+t.identifier===d.pid);if(t)moveSettingsGrip73(t.clientX,t.clientY,ev)},{capture:true,passive:false});
for(const k of ['touchend','touchcancel'])window.addEventListener(k,ev=>{const d=settingsDrag73;if(d?.source==='touch'&&[...ev.changedTouches].some(t=>100000+t.identifier===d.pid))finishSettingsGrip73(k==='touchcancel')},{capture:true,passive:true});
window.addEventListener('blur',()=>clearSettingsDrag73());document.addEventListener('visibilitychange',()=>{if(document.hidden)clearSettingsDrag73()});
app.addEventListener('contextmenu',ev=>{if(view==='settings'&&ev.target.closest(settingsHandles73))ev.preventDefault()},true);
const go73base=go;go=function(...a){clearSettingsDrag73();return go73base(...a)};
const applySettings73base=applySettingsImport;applySettingsImport=function(incoming,...args){return applySettings73base(incoming&&typeof incoming==='object'&&Object.hasOwn(incoming,'contextStickyB4')?{...incoming,contextStickyB4:false}:incoming,...args)};
/* Format buttons are derived from current document/caret, never last clicked state. */
const blockFormat73={h1:'h1',h2:'h2',h3:'h3',quote:'blockquote',bullet:'ul',number:'ol'};
function styledTexts73(nodes,k){const sel=inlineTags47[k];return !!sel&&nodes.length>0&&nodes.every(n=>!!n.parentElement?.closest(sel));}
function blockMatches73(n,k){const el=n.nodeType===1?n:n.parentElement;if(!el)return false;if(blockFormat73[k])return !!el.closest(blockFormat73[k]);if(k==='plain')return !el.closest('h1,h2,h3,blockquote,ul,ol');const b=el.closest('.paragraph,h1,h2,h3,blockquote,li');if(['left','center','right'].includes(k))return (b?.style.textAlign||'left')===k;return false;}
function fmtNodes73(e){
 const rows=lineText(e);if(rowMode34&&rowSelected34.size){const dom=[...rowSelected34].filter(i=>rows[i]!==undefined).map(i=>rowDom47(rows[i]));return dom.flatMap(textNodes47)}
 const i=selectedLine23(),el=app.querySelector(`.rich-edit28[data-index="${i}"]`),raw=rows[i]||'';
 if(preview&&el&&!(wholeRow38?.id===e.id&&wholeRow38.i===i)){
  const sel=getSelection(),r=sel?.rangeCount?sel.getRangeAt(0):null;
  if(r&&el.contains(r.startContainer)&&el.contains(r.endContainer)){
   if(r.collapsed){let n=r.startContainer;if(n.nodeType===3)return [n];let child=n.childNodes[Math.max(0,r.startOffset-1)]||n.childNodes[0]||n;const text=child.nodeType===3?child:textNodes47(child)[0];if(text)return [text]}
   else {const nodes=textNodes47(el).filter(n=>r.intersectsNode(n)&&!(n===r.startContainer&&r.startOffset===n.length)&&!(n===r.endContainer&&r.endOffset===0));if(nodes.length)return nodes}
  }
 }
 if(!preview&&!(wholeRow38?.id===e.id&&wholeRow38.i===i)){
  const f=app.querySelector(`.line-input[data-index="${i}"]`);if(f&&f.selectionStart!==f.selectionEnd){const a=f.selectionStart,z=f.selectionEnd,dom=rowDom47(raw);let offset=0;const visiblePrefix=pos=>rowDom47(raw.slice(0,pos)).textContent.length;const start=visiblePrefix(a),end=visiblePrefix(z);const nodes=textNodes47(dom).filter(n=>{const begin=offset;offset+=n.data.length;return offset>start&&begin<end});if(nodes.length)return nodes}
 }
 return textNodes47(rowDom47(raw));
}
let formatFrame73=0;
function queueFormat73(event){
 if(formatFrame73||view!=='editor'||event?.target?.id==='boldSlider78')return;
 const panel=app.querySelector('.inline-format29');
 if(panel)formatFrame73=requestAnimationFrame(()=>{
  formatFrame73=0;
  if(view==='editor'&&!document.hidden&&panel.isConnected)formatState32();
 });
}
const formatState73base=formatState32;formatState32=function(){formatState73base();const panel=app.querySelector('.inline-format29'),e=current();if(view!=='editor'||!panel||!e)return;if(isTitle50()){const f=cleanTitleStyle50(e.titleStyle50);const b=panel.querySelector('[data-fmt27=plain]');if(b){let on=!f.level||f.level==='plain';b.classList.toggle('active32',on);b.setAttribute('aria-pressed',String(on))}return}
 const nodes=fmtNodes73(e);const active=!!app.querySelector('.journal-line.selected')||(rowMode34&&rowSelected34.size>0);for(const b of panel.querySelectorAll('.fmt-key27[data-fmt27]')){const k=b.dataset.fmt27;if(!(k in inlineTags47)&&!(k in blockFormat73)&&!['plain','left','center','right'].includes(k))continue;const yes=!!active&&(k in inlineTags47?styledTexts73(nodes,k):nodes.length?nodes.every(n=>blockMatches73(n,k)):k==='plain'||k==='left');b.classList.toggle('active32',yes);b.setAttribute('aria-pressed',String(yes))}
};
const mark73base=markLine;markLine=function(...a){const r=mark73base(...a);queueFormat73();return r};
const select73base=selectActive34;selectActive34=function(...a){const r=select73base(...a);queueFormat73();return r};
// B31: the final icon mount owns the single format-state update.
const apply73base=applyFormat27;applyFormat27=function(k){const r=apply73base(k);formatState32();return r};
const history73base=historyApply;historyApply=function(...a){const r=history73base(...a);queueFormat73();return r};
document.addEventListener('selectionchange',queueFormat73);app.addEventListener('input',queueFormat73);app.addEventListener('click',queueFormat73);
const style73=document.createElement('style');style73.id='trial07-b19';style73.textContent=`
/* F01/F02: explicit rich bold weight and text-only format states. */
:root #app .rich-edit28 :is(strong,b),:root #app .line-preview :is(strong,b){font-weight:700!important}
:root #app .inline-format29 .fmt-key27[data-fmt27][aria-pressed=true]{color:var(--accent)!important;background:var(--surface2)!important;background-image:none!important}
:root #app .inline-format29 .fmt-key27[data-fmt27][aria-pressed=false]{color:var(--fg)!important}
:root #app .inline-format29 .fmt-key27[data-fmt27] :is(b,i,u,s,svg){color:inherit}
/* F03: scroll until the hold is armed. */
:root #app :is(.a2-grip,.grip56,.common-name-grip19,.drag-handle,[data-hold73]){touch-action:pan-y!important;-webkit-touch-callout:none;user-select:none}
:root #app .settings-armed73{color:var(--accent)!important;cursor:grabbing}
/* F04: hidden measurement controls still reserve their original geometry. */
:root #app .editor-shell.selecting34 .journal-line .row-side29{display:flex!important;visibility:hidden!important;pointer-events:none!important}
:root #app .editor-shell .row-head32{position:relative}
:root #app .editor-shell.selecting34 .row-head32>.row-select34{position:absolute;inset-inline-end:0;top:50%;transform:translateY(-50%);margin:0!important;align-self:center!important}
/* F06: a departed selected row must not reveal stale touch hover paint. */
:root #app .editor-shell .journal-line:not(.drag32) .grip32:not(.armed-grip-b5):not(:active){background:transparent!important;background-image:none!important;box-shadow:none!important;border-color:transparent!important}
:root[data-motion=on] #app .editor-shell .journal-line:not(.drag32) .grip32:not(.armed-grip-b5){transition:color var(--motion-ms,180ms) var(--mj-ease,ease)!important}
/* F05: --bg is the same palette value nativeAppearance sends to status bar. Only the detail layer changes. */
:root[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{background:var(--bg)!important;background-attachment:scroll!important;bottom:-12px}
/* F07: note following the status wrap gets the actual configured row gap. */
:root:not([data-ctx-note-a3=row]) #app :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.context-summary:not(:empty)+.symptom-btn32{margin-block-start:var(--ctxGapA3,6px)!important;vertical-align:middle!important}
/* F08: responsive card width and footer wrapping. */
:root #app .common-names19,:root #app .common-name-list19,:root #app .common-name-rows19,:root #app .common-name-add19,:root #app .common-name-footer19{min-width:0;width:100%;max-width:100%;box-sizing:border-box}
:root #app .common-name-add19 input{width:0;flex:1 1 100px;min-width:0;max-width:100%}
:root #app :is(.common-name-add19,.common-name-footer19) button{width:auto!important;max-width:100%;min-width:0;flex:0 1 auto;white-space:normal;overflow-wrap:anywhere;margin-inline:0!important}
:root #app .common-name-footer19{justify-content:flex-end}
:root #app .common-name-footer19 [role=status]:empty{display:none}
/* F09: independent appearance preview, keep existing card styles. */
:root #app .ctx54 .sample-head73{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
:root #app .ctx54 .sample-head73>span:first-child{display:flex;align-items:center;gap:8px;min-width:0;overflow-wrap:anywhere}
:root #app .ctx54 .sample-head73 svg{flex:none;width:20px;height:20px}
:root #app .ctx54 .sample-chips73{display:flex;align-items:center;flex-wrap:wrap;gap:var(--ctxGapA3,6px);margin-top:var(--ctxGapA3,6px)}
:root #app .ctx54 .sample-chips73>.chip{margin:0!important;align-self:center;vertical-align:middle}
/* F13: title/close share the same optical center, no hit-target reductions. */
:root #overlay .modal>.line:has(>h2):has(>[data-act=close]){align-items:center!important}
:root #overlay .modal>.line:has(>h2):has(>[data-act=close])>h2{margin-block:0!important;align-self:center!important}
:root #overlay .modal>.line:has(>h2)>[data-act=close]{align-self:center!important;margin-block:0!important;display:grid!important;place-items:center!important}
.group-history73{margin-top:12px}.group-history73>summary{color:var(--muted);cursor:pointer}.info-detail-content73[hidden]{display:none!important}
`;document.head.append(style73);
