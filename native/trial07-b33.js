/* V87: shared selection appearance and modal-list adapter. Core swipe physics,
   selection thresholds and return animations remain in the existing B17/B62 engine. */
function prefs87(s={}){
 const n=(k,min,max,d,step=1)=>typeof s[k]==='number'&&Number.isFinite(s[k])?Number((Math.round(Math.max(min,Math.min(max,s[k]))/step)*step).toFixed(2)):d;
 return {selectStyle87:['A','B','E','F','G'].includes(s.selectStyle87)?s.selectStyle87:'G',selectSize87:n('selectSize87',16,32,24),selectStroke87:n('selectStroke87',1,4,2.2,.1),selectOpacity87:n('selectOpacity87',40,100,100)};
}
const selectionDefs87=[['selectStyle87','勾选样式',[['A','柔和实心圆'],['B','半透明圆环'],['E','柔和圆角方块'],['F','玻璃圆角方块'],['G','极简独立勾号']]],['selectSize87','控件大小',16,32,' px',1],['selectStroke87','勾号线宽',1,4,' px',.1],['selectOpacity87','控件不透明度',40,100,'%',5]];
for(const [zh,en,tw,ja] of [
 ['勾选控件','Selection indicator','勾選控制項','選択マーク'],['勾选样式','Indicator style','勾選樣式','選択マークのスタイル'],['柔和实心圆','Soft filled circle','柔和實心圓','塗りつぶし円'],['半透明圆环','Translucent circle','半透明圓環','半透明の円'],['柔和圆角方块','Rounded square','柔和圓角方塊','角丸四角'],['玻璃圆角方块','Glass rounded square','玻璃圓角方塊','ガラス調の角丸四角'],['极简独立勾号','Minimal checkmark','極簡獨立勾號','シンプルなチェック'],['控件大小','Indicator size','控制項大小','マークの大きさ'],['勾号线宽','Check stroke width','勾號線寬','チェック線の太さ'],['控件不透明度','Indicator opacity','控制項不透明度','マークの不透明度'],['未选中','Not selected','未選取','未選択'],['已选中','Selected','已選取','選択済み'],['恢复所选记录？','Restore selected records?','還原所選記錄？','選択した記録を復元しますか？'],['永久删除所选记录？','Permanently delete selected records?','永久刪除所選記錄？','選択した記録を完全に削除しますか？'],['删除所选心率档案？','Delete selected heart-rate records?','刪除所選心率檔案？','選択した心拍記録を削除しますか？'],['仅删除所选条目，无法撤销。关联的心率档案将保留。','Only selected entries will be permanently removed. Linked heart-rate records are retained.','僅刪除所選項目，無法復原。關聯的心率檔案將保留。','選択した項目のみ完全に削除します。関連する心拍記録は保持されます。'],['仅影响已选中的条目。','Only the selected items are affected.','僅影響已選取的項目。','選択した項目のみが対象です。'],['此操作无法撤销。','This action cannot be undone.','此操作無法復原。','この操作は取り消せません。'],['选择记录','Select record','選取記錄','記録を選択'],['存在冲突或正在采集的记录，未执行操作。','Conflicting or active records; no changes made.','存在衝突或正在採集的記錄，未執行操作。','競合中または記録中の項目があるため、変更していません。']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
paths.feedback87='<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H9l-5 3 1.3-5.1A7.5 7.5 0 0 1 4 12V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5z"/><path d="M12 8v4m0 3h.01"/>';
const cfgBefore87=cfgValueOk;cfgValueOk=function(k,v,d){if(k==='selectStyle87')return ['A','B','E','F','G'].includes(v);if(k==='selectSize87')return Number.isInteger(v)&&v>=16&&v<=32;if(k==='selectStroke87')return typeof v==='number'&&v>=1&&v<=4&&Math.abs(v*10-Math.round(v*10))<1e-7;if(k==='selectOpacity87')return Number.isInteger(v)&&v>=40&&v<=100;return cfgBefore87(k,v,d)};
Object.assign(bounds49,{selectSize87:[16,32,1],selectStroke87:[1,4,.1],selectOpacity87:[40,100,5]});
const css87=document.createElement('style');css87.id='trial07-b33';css87.textContent=`
:root{--sel-size87:24px;--sel-opacity87:1;--sel-radius87:50%;--sel-ink87:var(--accent);--sel-fill87:transparent;--sel-outline87:var(--accent);--sel-check-color87:var(--accent)}
:root[data-select-style87="E"],:root[data-select-style87="F"]{--sel-radius87:28%}
:root[data-select-style87="A"],:root[data-select-style87="E"]{--sel-fill87:var(--accent);--sel-outline87:var(--accent);--sel-check-color87:var(--accentfg,var(--bg))}
:root[data-select-style87="B"],:root[data-select-style87="F"]{--sel-fill87:color-mix(in srgb,var(--accent) 17%,transparent)}
:root[data-select-style87="G"]{--sel-outline87:transparent;--sel-fill87:transparent}
:root #app :is(.home56,.calendar-records32) .entry input.multi-check32,:root #app .editor-shell .row-select34,:root #app .recent-check57,:root #overlay .modal-select-check87,:root #app .select-demo-check87{appearance:none!important;-webkit-appearance:none!important;position:relative;box-sizing:border-box!important;display:inline-grid;place-items:center;flex:none;width:36px!important;height:36px!important;min-width:36px!important;padding:0!important;margin:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:var(--accent)!important;overflow:visible!important;isolation:isolate;outline-offset:0;touch-action:pan-y}
:root #app :is(.home56,.calendar-records32) .entry input.multi-check32{position:absolute!important;top:0!important;inset-inline-end:0!important}
:root #app .editor-shell.selecting34 .row-head32>.row-select34{position:absolute!important;inset-inline-end:0;top:50%;transform:translateY(-50%);display:grid!important}
:root #app .editor-shell:not(.selecting34) .row-select34,:root #app .multi-check32[hidden],:root #overlay .modal-select-check87[hidden]{display:none!important}
:root #app .recent-check57{position:absolute!important;top:0!important;inset-inline-end:0!important;pointer-events:none}
:root :is(#app,#overlay) :is(.multi-check32,.row-select34,.recent-check57,.modal-select-check87,.select-demo-check87)>svg{display:none!important}
:root :is(#app,#overlay) :is(.multi-check32,.row-select34,.recent-check57,.modal-select-check87,.select-demo-check87)::before{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:var(--sel-size87);height:var(--sel-size87);border-radius:var(--sel-radius87);border:1.4px solid var(--muted);background:transparent;opacity:var(--sel-opacity87);pointer-events:none}
:root :is(#app,#overlay) :is(.multi-check32:checked,.row-select34[aria-pressed=true],.recent-check57[data-checked87=true],.modal-select-check87[aria-pressed=true],.select-demo-check87[aria-pressed=true])::before{border-color:var(--sel-outline87);background:var(--sel-fill87)}
:root[data-select-style87="G"] :is(#app,#overlay) :is(.multi-check32:not(:checked),.row-select34[aria-pressed=false],.recent-check57[data-checked87=false],.modal-select-check87[aria-pressed=false],.select-demo-check87[aria-pressed=false])::before{width:calc(var(--sel-size87)*.23);height:calc(var(--sel-size87)*.23);background:var(--muted);border:0;border-radius:50%}
:root[data-select-style87="G"] :is(#app,#overlay) :is(.multi-check32:checked,.row-select34[aria-pressed=true],.recent-check57[data-checked87=true],.modal-select-check87[aria-pressed=true],.select-demo-check87[aria-pressed=true])::before{background:none;border:0}
:root :is(#app,#overlay) :is(.multi-check32,.row-select34,.recent-check57,.modal-select-check87,.select-demo-check87)::after{content:'';position:absolute;top:50%;left:50%;width:var(--sel-size87);height:var(--sel-size87);transform:translate(-50%,-50%) scale(.7);opacity:0;background:var(--sel-check-color87);mask:var(--sel-mask87) center/contain no-repeat;-webkit-mask:var(--sel-mask87) center/contain no-repeat;pointer-events:none}
:root :is(#app,#overlay) :is(.multi-check32:checked,.row-select34[aria-pressed=true],.recent-check57[data-checked87=true],.modal-select-check87[aria-pressed=true],.select-demo-check87[aria-pressed=true])::after{opacity:var(--sel-opacity87);transform:translate(-50%,-50%) scale(1)}
:root[data-motion=on] :is(#app,#overlay) :is(.multi-check32,.row-select34,.recent-check57,.modal-select-check87,.select-demo-check87)::after{transition:opacity var(--motion-ms,180ms) ease,transform var(--motion-ms,180ms) cubic-bezier(.2,.8,.2,1)}
@media(prefers-reduced-motion:reduce){:root[data-respect-motion=on] :is(#app,#overlay) :is(.multi-check32,.row-select34,.recent-check57,.modal-select-check87,.select-demo-check87)::after{transition:none!important}}
:root #overlay [data-select-item87]{position:relative;touch-action:pan-y;user-select:none;-webkit-user-select:none;overflow:hidden}
:root #overlay .selection-mode87 [data-select-item87]{cursor:pointer}
:root #overlay .selection-mode87 [data-select-item87]>.modal-select-check87{position:absolute;top:4px;inset-inline-end:4px;z-index:4;display:grid}
:root #overlay .selection-mode87 [data-select-item87] :is(.modalrow,.trend-controls19,.a3-backup-head details){visibility:hidden;pointer-events:none}
:root #overlay .selection-mode87 [data-select-item87]>h3,:root #overlay .selection-mode87 [data-select-item87] .a3-backup-head>h3{padding-inline-end:38px}
:root #overlay .selection-mode87 [data-selected87=true]{border-color:var(--accent)!important;background-color:color-mix(in srgb,var(--accent) 13%,var(--surface))!important}
:root #overlay .modal-select-bar87{position:sticky;bottom:0;z-index:5;display:grid;gap:6px;padding:10px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r32,14px);margin:8px 0 0;box-shadow:0 -3px 16px #0002}
:root #overlay .modal-select-bar87[hidden]{display:none!important}
:root #overlay .modal-select-bar87 .batch-actions57{display:flex;align-items:stretch;justify-content:space-around;gap:5px;flex-wrap:wrap}
:root #overlay .modal-select-bar87 button{min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:3px;flex-direction:column;flex:1;padding:5px;white-space:normal}
:root #overlay .modal-select-bar87 button:disabled{opacity:.4}
:root #overlay .modal-select-bar87 button svg{width:20px;height:20px}
:root #overlay .selection-mode87>.modalrow{display:none}
:root #app .select-preview87{display:grid;gap:6px;margin:8px 0}
:root #app .select-preview87>button{display:flex;align-items:center;justify-content:space-between;text-align:start;min-height:44px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--r32,14px);background:var(--surface2)}
:root #app .select-preview87>button:has([aria-pressed=true]){border-color:var(--accent);background:color-mix(in srgb,var(--accent) 13%,var(--surface))}
:root #overlay .changes78{display:grid;gap:8px}
:root #overlay .changes78 details{padding:9px 12px;min-width:0}
:root #overlay .changes78 summary{list-style:none!important;display:flex;align-items:center;gap:6px;min-height:34px}
:root #overlay .changes78 summary::-webkit-details-marker{display:none}
:root #overlay .changes78 summary>div{flex:1;min-width:0}
:root #overlay .changes78 summary .change-arrow79{flex:none;transform:rotate(0);width:16px;height:16px}
:root #overlay .changes78 details[open]>summary .change-arrow79{transform:rotate(90deg)}
:root #overlay .changes78 .current-label79{color:var(--accent)}
:root #overlay .changes78 li{padding:2px 0;line-height:1.5}
`;document.head.append(css87);
function applySelection87(){const s=prefs87(state.settings),r=document.documentElement; r.dataset.selectStyle87=s.selectStyle87;setVar52(r,'--sel-size87',s.selectSize87+'px');setVar52(r,'--sel-opacity87',String(s.selectOpacity87/100));const path=s.selectStyle87==='G'?'M5 16 L13 24 L27 8':'M8 16 L14 22 L24 11';const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="${path}" fill="none" stroke="black" stroke-width="${s.selectStroke87*1.33}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;setVar52(r,'--sel-mask87',`url("data:image/svg+xml,${encodeURIComponent(svg)}")`)}
const themeBefore87=applyTheme;applyTheme=function(...a){const r=themeBefore87(...a);applySelection87();return r};
// Slider refresh uses the same component styling and not a parallel preview renderer.
function selectionPreview87(p){const n=document.createElement('div');n.className='select-preview87';n.innerHTML=[true,false].map(b=>`<button type="button" data-preview-select87><span>${esc(tr(b?'已选中':'未选中'))}</span><span class="select-demo-check87" aria-pressed="${b}"></span></button>`).join('');p.prepend(n);for(const b of n.children)b.onclick=()=>{const c=b.querySelector('.select-demo-check87'),v=c.getAttribute('aria-pressed')!=='true';c.setAttribute('aria-pressed',String(v));b.firstElementChild.textContent=tr(v?'已选中':'未选中')};p.addEventListener('input',applySelection87);p.addEventListener('change',applySelection87)}
settingsIndex63.push(['motion','selection87','勾选控件']);routes75.set('selection87','motion');factories63.set('selection87',()=>selectionDefs87);extraPanels705.selection87=selectionPreview87;
function mountSelection87(){
 if(!sh55||groups55.some(g=>g.id==='selection87'))return;
 // The classic renderer runs setupGroups55 before Alpha 4 creates the final
 // category sections. Appending to #settings-motion at that point silently
 // did nothing, so the group never reached groups55, search or the list.
 const host=sh55.querySelector('#settings-motion')||sh55.querySelector('.settings-section');
 if(!host)return;
 const p=document.createElement('div');p.className='panel a3-settings';
 p.innerHTML='<h3>'+esc(tr('勾选控件'))+'</h3>';
 for(const d of selectionDefs87)row54(p,d);
 selectionPreview87(p);reset54(p,selectionDefs87.map(d=>d[0]));
 host.append(p);
 const nodes=[...p.children];nodes.forEach(n=>n.dataset.group55='selection87');
 groups55.push({sec:'motion',id:'selection87',title:'勾选控件',p,nodes,adv:[]});
}
const groupsBefore87=setupGroups55;setupGroups55=function(){groupsBefore87();mountSelection87();wireNumbers49();wireControls54();enhanceSelects();bindResetsA3();markPrefs49()};
const settingsOpenBefore87=openSettings55;openSettings55=function(sec,id='',target=null){if(id==='changes78')return settingsOpenBefore87('about','about');return settingsOpenBefore87(sec,id,target)};
// Scope modal list selection to the actual retained modal and stable record IDs.
const modalSelection87=new WeakMap();
function selectionModal87(){return overlay.firstElementChild?.querySelector(':scope>.modal')||null}
function selectionCardActive87(c){const m=c.closest('.modal');return !!m&&m===selectionModal87()&&!m.inert&&!m.parentElement.inert&&!confirmActive68&&!startupLocked39&&c.isConnected&&!(c.dataset.selectItem87==='heart'&&hrSession19?.id===c.dataset.id87)}
function modalSelectionState87(m){let s=modalSelection87.get(m);if(!s){s={ids:new Set(),mode:false,kind:m.querySelector('.trash-list19')?'trash':'heart'};modalSelection87.set(m,s)}return s}
function modalCards87(m){return [...m.querySelectorAll('[data-select-item87]')].filter(c=>selectionCardActive87(c))}
function modalBatchButton87(a,label,ico,danger=false){return `<button type="button" class="secondary compact${danger?' danger':''}" data-batch87="${a}">${icon(ico)}<span>${esc(tr(label))}</span></button>`}
// V88: update the changed card and the shared count only. Entering/leaving
// selection mode still paints every card; card-level swipes avoid touching the
// other rows, their check icons and any running return animation.
function paintModalSelection87(m,changedId){
 if(!m?.isConnected)return;
 const s=modalSelectionState87(m),wasMode=m.classList.contains('selection-mode87');
 m.classList.toggle('selection-mode87',s.mode);
 const all=changedId===undefined||wasMode!==s.mode;
 // Index only while selecting in this modal. Ambiguous keys retain the scan fallback.
 if(all)s.cards=s.mode?new Map():null;
 const card=!all&&s.cards?.get(changedId);
 for(const c of card&&m.contains(card)&&card.dataset.id87===changedId?[card]:m.querySelectorAll('[data-select-item87]')){
  if(!all&&c.dataset.id87!==changedId)continue;
  if(all&&s.cards)s.cards.set(c.dataset.id87,s.cards.has(c.dataset.id87)?null:c);
  const checked=s.mode&&s.ids.has(c.dataset.id87),selected=String(checked);
  if(c.dataset.selected87!==selected)c.dataset.selected87=selected;
  let mark=c.querySelector(':scope>.modal-select-check87');
  if(!mark){mark=document.createElement('button');mark.type='button';mark.className='modal-select-check87';mark.setAttribute('aria-label',tr('选择记录'));c.append(mark)}
  if(mark.hidden!==!s.mode)mark.hidden=!s.mode;
  if(mark.getAttribute('aria-pressed')!==selected)mark.setAttribute('aria-pressed',selected);
 }
 let bar=m.querySelector(':scope>.modal-select-bar87');
 if(!bar&&s.mode){bar=document.createElement('div');bar.className='modal-select-bar87 batch-tools57';bar.innerHTML=`<div class="line"><span class="selection-count87"></span></div><div class="batch-actions57">${modalBatchButton87('all','全选','check')}${s.kind==='trash'?modalBatchButton87('restore','恢复','rotate'):''}${modalBatchButton87('delete',s.kind==='trash'?'永久删除':'删除','trash',true)}${modalBatchButton87('done','完成','check')}</div>`;m.append(bar)}
 if(bar){bar.hidden=!s.mode;const count=s.ids.size+' '+tr('已选');const out=bar.querySelector('.selection-count87');if(out.textContent!==count)out.textContent=count;for(const b of bar.querySelectorAll('[data-batch87]'))b.disabled=!s.ids.size&&!['all','done'].includes(b.dataset.batch87)}
}
function toggleModalSelection87(c,swipe=false){
 if(!selectionCardActive87(c))return;
 const m=c.closest('.modal'),s=modalSelectionState87(m),k=c.dataset.id87,wasMode=s.mode;
 s.mode=true;if(s.ids.has(k))s.ids.delete(k);else s.ids.add(k);if(!s.ids.size&&swipe)s.mode=false;
 paintModalSelection87(m,s.mode===wasMode?k:undefined);
}
function finishModalSelection87(){const m=selectionModal87(),s=m&&modalSelection87.get(m);if(!s?.mode||confirmActive68)return false;s.mode=false;s.ids.clear();paintModalSelection87(m);return true}
const closeBefore87=closeModal;closeModal=function(...a){if(finishModalSelection87())return;return closeBefore87(...a)};
const dismissBefore87=requestDismiss65;requestDismiss65=function(...a){if(finishModalSelection87())return true;return dismissBefore87(...a)};
async function commitModalSelection87(m,op){const s=modalSelection87.get(m);if(!s?.mode||!s.ids.size||startupLocked39||loadError)return;const ids=new Set(s.ids),snapshot=state,kind=s.kind;
 const title=op==='restore'?'恢复所选记录？':kind==='trash'?'永久删除所选记录？':'删除所选心率档案？';
 const desc=op==='restore'?'仅影响已选中的条目。':kind==='trash'?'仅删除所选条目，无法撤销。关联的心率档案将保留。':'此操作无法撤销。';
 if(!await confirmInline68(title,desc,true)||state!==snapshot||selectionModal87()!==m||startupLocked39||document.hidden||loadError)return;
 if(!s.mode||ids.size!==s.ids.size||[...ids].some(k=>!s.ids.has(k)))return;
 if(typing58||!flushWrite58()){toast(tr('保存失败，记录未删除'));return}
 const matching=kind==='trash'?state.trash.filter(t=>ids.has(t.entry.id)):state.hrRecords.filter(r=>ids.has(r.id));
 if(matching.length!==ids.size||matching.some(t=>kind==='trash'?(hrSession19?.entryId===t.entry.id||op==='restore'&&state.entries.some(e=>e.id===t.entry.id)):hrSession19?.id===t.id)){toast(tr('存在冲突或正在采集的记录，未执行操作。'));return}
 const old={entries:state.entries,trash:state.trash,groups:state.groups,hrRecords:state.hrRecords};
 if(kind==='trash'){if(op==='restore'){const restored=matching.map(t=>({...t.entry,updated:Date.now()}));state.entries=[...state.entries,...restored];state.groups=[...new Set([...state.groups,...restored.map(e=>e.group).filter(Boolean)])]}state.trash=state.trash.filter(t=>!ids.has(t.entry.id))}else state.hrRecords=state.hrRecords.filter(r=>!ids.has(r.id));
 if(!save()){Object.assign(state,old);toast(tr('保存失败，记录未删除'));return}
 s.mode=false;s.ids.clear();const y=m.scrollTop;render();if(kind==='trash')trashDialog19();else hrArchive19();const next=selectionModal87();if(next)next.scrollTop=y;
}
// Reuse app swipe engine, then route modal card click and batch actions before legacy actions.
document.addEventListener('click',e=>{const m=selectionModal87(),s=m&&modalSelection87.get(m);if(!m||!m.contains(e.target)||!s?.mode||confirmActive68)return;const b=e.target.closest('[data-batch87]');if(b){e.preventDefault();e.stopImmediatePropagation();if(b.disabled)return;const op=b.dataset.batch87;if(op==='done')finishModalSelection87();else if(op==='all'){const all=modalCards87(m).map(c=>c.dataset.id87);s.ids=all.every(k=>s.ids.has(k))?new Set():new Set(all);paintModalSelection87(m)}else void commitModalSelection87(m,op);return}const card=e.target.closest('[data-select-item87]');if(card&&selectionCardActive87(card)){e.preventDefault();e.stopImmediatePropagation();toggleModalSelection87(card)}},true);
// Install only when opened; no MutationObserver on each row or repeated full-page rebuilds.
const trashBefore87=trashDialog19;trashDialog19=function(...a){const r=trashBefore87(...a),m=selectionModal87();if(m?.querySelector('.trash-list19'))paintModalSelection87(m);return r};
const heartArchiveBefore87=hrArchive19;hrArchive19=function(...a){const r=heartArchiveBefore87(...a),m=selectionModal87();if(m?.querySelector('.record-list19'))paintModalSelection87(m);return r};
/* Avoid running placement/FAB layout on every BLE event when the capsule and
   home shell are already mounted. The original structural path still runs on
   entry, removal, configuration or geometry change. Live values stay local. */
let capLayout87=null,capFrame87=0;
const capBefore87=refreshCapsule41;
function capLayoutKey87(){const s=state.settings;return [s.hrCapPosition41,s.hrCap41,s.hrCapSize41,s.hrCapStyle41,s.hrCapBorder41,s.hrCapPulse41,s.hrCapIcon41,s.hrCapColor41,s.hrCapBg41,s.hrCapLabel41,s.hrCapDisplay41,s.capsuleFitA3,s.uiZoom,s.uiSize,s.homeHeader56,s.homeFilter56,s.homeHidden56.join('|'),s.homeOrder56.join('|'),innerWidth,innerHeight,window.visualViewport?.height,window.visualViewport?.offsetTop].join(':')}
refreshCapsule41=function(){const s=state.settings,sh=view==='home'?app.querySelector('.home56'):null,b=app.querySelector('#activeHrCapsule41'),active=!!(sh&&hrSession19&&s.hrCap41&&!multi32&&!startupLocked39),key=active?capLayoutKey87():'';
 if(active&&b&&capLayout87?.shell===sh&&capLayout87.node===b&&capLayout87.key===key){if(b.dataset.fresh!==String(bleFresh()))b.dataset.fresh=String(bleFresh());updateCapValue41(b);return}
 if(!active&&!b){capLayout87=null;return}
 const r=capBefore87();const node=app.querySelector('#activeHrCapsule41');capLayout87=node&&active?{shell:sh,node,key}:null;return r};
// Avoid a synchronous mount/measure cycle during home route construction. Do
// the first complete placement once after the shell and nav have been mounted.
const homeBefore87=renderHome;let buildingHome87=false;
const capFinal87=refreshCapsule41;refreshCapsule41=function(){if(buildingHome87){if(!capFrame87)capFrame87=requestAnimationFrame(()=>{capFrame87=0;capFinal87()});return}return capFinal87()};
renderHome=function(...a){buildingHome87=true;try{return homeBefore87(...a)}finally{buildingHome87=false;if(hrSession19&&state.settings.hrCap41&&!capFrame87)capFrame87=requestAnimationFrame(()=>{capFrame87=0;capFinal87()})}};
// Search picker: capture focus without WebView's automatic scrollIntoView. Keep
// the page anchor stable only during the IME transition (not while the user scrolls).
let pickerFocus87=null,pickerRestore87=0;
function endPickerFocus87(){clearTimeout(pickerRestore87);pickerRestore87=0;pickerFocus87=null}
function restorePickerFocus87(){const p=pickerFocus87;if(!p||popup?.menu!==p.menu||!p.menu.isConnected){endPickerFocus87();return}if(Math.abs(scrollY-p.y)>1)window.scrollTo({top:p.y,behavior:'instant'});clearTimeout(pickerRestore87);pickerRestore87=setTimeout(endPickerFocus87,260)}
document.addEventListener('pointerdown',e=>{const input=e.target.closest('.select-pop[data-search-trial06] input[type=search]');if(!input||popup?.menu!==input.closest('.select-pop'))return;pickerFocus87={menu:popup.menu,y:scrollY};if(document.activeElement!==input){e.preventDefault();input.focus({preventScroll:true})}restorePickerFocus87()},true);
window.visualViewport?.addEventListener('resize',restorePickerFocus87,{passive:true});window.visualViewport?.addEventListener('scroll',restorePickerFocus87,{passive:true});window.addEventListener('resize',restorePickerFocus87,{passive:true});
document.addEventListener('touchmove',e=>{if(pickerFocus87&&!pickerFocus87.menu.contains(e.target))endPickerFocus87()},{passive:true,capture:true});
const closePickerBefore87=closeSelect;closeSelect=function(...a){endPickerFocus87();return closePickerBefore87(...a)};
