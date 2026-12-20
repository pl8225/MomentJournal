/* Trial07 B26 / V80. Application-layer portability, editor, history, and
 * continuity fixes. No changes to native storage, authorization or signing. */
function excludedSettings80(){return {
 views75:'record-linked',filters75:'record-linked',groupDefault75:'record-linked',groupLast75:'record-linked',groupTemplates75:'record-linked',commonNames:'record-linked',
 backupUnifiedA7:'backup policy',backupAutoA7:'backup policy',backupOnlyChangedA7:'backup policy',backupRetainA7:'backup policy',backup32:'backup policy',folderModeA2:'backup policy',folderAutoA2:'backup policy',folderFreqA2:'backup policy',
 screenSecure:'device privacy',rememberTools49:'obsolete session-only',
 skipHrDiscard48:'confirmation policy',skipHrArchive48:'confirmation policy',skipGroup48:'confirmation policy',skipProfile48:'confirmation policy',skipTemplate48:'confirmation policy',skipAttach48:'confirmation policy',skipBackup48:'confirmation policy',skipClear48:'confirmation policy',skipMeasure38:'confirmation policy',skipRows38:'confirmation policy',skipTrashConfirm:'confirmation policy',skipUnlinkedConfirm:'confirmation policy',skipUsageConfirm:'confirmation policy'
}}
function portableSettingKeys80(d){const excluded=excludedSettings80();return Object.keys(d).filter(k=>!Object.hasOwn(excluded,k)&&! /password|verifier|secret|encrypt|keystore|credential|security|token/i.test(k))}
function restoreFullSettings80(info,local){const n=mj22Clone(info.state);if(!Array.isArray(info.settingKeys))return n;const keys=new Set(info.settingKeys),excluded=excludedSettings80();for(const k of Object.keys(defaults().settings)){if(!keys.has(k)&&Object.hasOwn(local,k)&&excluded[k]!=='record-linked'&&k!=='rememberTools49')n.settings[k]=cfgClone(local[k])}return n}
function settingsExtras80(){return {quick:{fav:[...quickData55.fav]},folds:[...advanced55],export:mj22Format()}}
function importSettingsExtras80(raw){if(!mj22IsObj(raw))return {};const extra={};if(Array.isArray(raw.quick?.fav))extra.quick={fav:raw.quick.fav,recent:quickData55.recent};if(Array.isArray(raw.folds))extra.folds=raw.folds;if(['md','json','csv','xlsx','html','pdf'].includes(raw.export))extra.export=raw.export;return mj22CleanExtras(extra)}
function portableRestoreExtras80(raw){const out=mj22CleanExtras(raw);delete out.position;delete out.toolbar;return out}
words75([
 ['替换现有记录及备份中包含的可迁移配置；缺失设置保留本机值。','Replace records and portable settings present in the backup. Missing settings stay unchanged.','替換現有記錄及備份中包含的可遷移配置；缺失設定保留本機值。','記録とバックアップ内の移行可能な設定を置換します。含まれない設定は保持されます。'],
 ['富文本对比','Rich text','富文字對比','リッチテキスト比較'],['源码对比','Source','原始碼對比','ソース比較'],['完整快照','Full snapshot','完整快照','全スナップショット'],['历史快照','Historical snapshot','歷史快照','過去のスナップショット'],['当前版本','Current version','目前版本','現在のバージョン'],
 ['备份字段与历史兼容性审计','Backup field and legacy compatibility audit','備份欄位與歷史相容性稽核','バックアップ項目と互換性の確認'],['阅读搜索、格式图标与内嵌动画','Reader search, format icons and inline animation','閱讀搜尋、格式圖示與內嵌動畫','閲覧検索、書式アイコンとアニメーション'],['历史富文本对比与菜单返回修复','Rich history comparison and menu navigation','歷史富文字對比與選單返回修復','履歴の比較表示とメニュー戻り修正']
]);
/* Rich code stays innermost. Formatting wrappers remain outside literal code.
 * This also covers existing DOM edits from browser commands and multi-row formatting. */
function normalizeCodeTree80(root){
 if(!root.querySelector('code'))return;
 for(const code of [...root.querySelectorAll('code')].reverse()){
  if(!code.querySelector('*'))continue;
  const make=n=>{if(n.nodeType===3){const c=document.createElement('code');c.append(n.cloneNode());return [c]}if(n.nodeType!==1)return [];if(n.tagName==='CODE')return [...n.childNodes].flatMap(make);if(n.tagName==='BR')return [n.cloneNode()];const c=n.cloneNode(false);c.append(...[...n.childNodes].flatMap(make));return [c]};
  code.replaceWith(...[...code.childNodes].flatMap(make));
 }
 // Merge adjacent identical wrappers, including runs of inline code. Avoid
 // adjoining Markdown delimiters produced by otherwise equivalent DOM splits.
 for(const p of [root,...root.querySelectorAll('*')]){let a=p.firstChild;while(a){let b=a.nextSibling;if(a.nodeType===1&&b?.nodeType===1&&a.matches('code,strong,b,em,i,s,strike,del,u,mark,span')&&a.tagName===b.tagName&&a.attributes.length===b.attributes.length&&[...a.attributes].every(x=>b.getAttribute(x.name)===x.value)){a.append(...b.childNodes);b.remove();continue}a=b}}
}
function codeText80(t){return t.split('\n').map(v=>{const bare=v.replace(/\uE000\uE001|\uE002\uE003/g,'');if(!bare.length)return v;const longest=Math.max(0,...(bare.match(/`+/g)||[]).map(x=>x.length)),d='`'.repeat(longest+1),pad=longest>0&&(/^`|`$/.test(bare))?' ':'';return d+pad+v+pad+d}).join('\n')}
function readCode80(raw,i){let j=i;while(raw[j]==='`')j++;const size=j-i;let k=j;while(k<raw.length&&raw[k]!=='\n'){if(raw[k]!=='`'){k++;continue}let end=k;while(raw[end]==='`')end++;if(end-k===size&&k>j){let text=raw.slice(j,k);if(size>1&&/^ `|` $/.test(text)&&text.startsWith(' ')&&text.endsWith(' '))text=text.slice(1,-1);return {text,end}}k=end}return null}
function codeDelimiter80(raw,d,start){for(let i=start;i<raw.length;){if(raw[i]==='`'){const code=readCode80(raw,i);if(code){i=code.end;continue}}if(raw.startsWith(d,i))return i;i++}return -1}
function codeRange80(raw,v,force){
 const root=rowDom47(raw),parts=[];let pos=0,n;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(n=w.nextNode()){const start=pos;pos+=n.length;if(Math.min(pos,v.b)>Math.max(start,v.a))parts.push(n)}if(!parts.length)return raw;
 const off=force===undefined?parts.every(x=>x.parentElement.closest('code')):force;
 pos=0;const blocks=/^(DIV|P|H[1-6]|BLOCKQUOTE|UL|OL|LI|HR|PRE|SECTION|ARTICLE)$/;
 function combine(gs){const out=[];for(const g of gs){if(!g.nodes.length)continue;if(out.at(-1)?.selected===g.selected)out.at(-1).nodes.push(...g.nodes);else out.push(g)}return out}
 function walk(node,inCode=false){if(node.nodeType===3){const start=pos,end=pos+node.length;pos=end;const a=Math.max(start,Math.min(end,v.a)),b=Math.max(a,Math.min(end,v.b));return [[start,a,false],[a,b,true],[b,end,false]].filter(([x,y])=>y>x).map(([x,y,selected])=>{let t=document.createTextNode(node.data.slice(x-start,y-start));if(selected&&!off&&!inCode){const c=document.createElement('code');c.append(t);t=c}return {selected,nodes:[t]}})}if(node.nodeType!==1)return [];const isCode=node.tagName==='CODE',gs=combine([...node.childNodes].flatMap(c=>walk(c,inCode||isCode)));if(!gs.length)return [{selected:false,nodes:[node.cloneNode(false)]}];if(blocks.test(node.tagName)){const c=node.cloneNode(false);c.append(...gs.flatMap(g=>g.nodes));return [{selected:false,nodes:[c]}]}return gs.map(g=>{if(isCode&&off&&g.selected)return g;const c=node.cloneNode(false);c.append(...g.nodes);return {selected:g.selected,nodes:[c]}})}
 const rebuilt=document.createElement('div');rebuilt.append(...[...root.childNodes].flatMap(c=>walk(c)).flatMap(g=>g.nodes));normalizeCodeTree80(rebuilt);const result=richRead28(rebuilt,false).raw;
 // A literal code span may contain characters that would become syntax on
 // removal. Refuse a lossy conversion rather than corrupt the visible text.
 if(rowDom47(result).textContent!==root.textContent)return raw;
 return result;
}
const rowFormatBefore80=rowFormat47;rowFormat47=function(raw,kind,off,val){if(kind==='code')return codeRange80(raw,{a:0,b:rowDom47(raw).textContent.length},off);return rowFormatBefore80(raw,kind,off,val)};
const formatBefore80=applyFormat27;applyFormat27=function(kind){
 const e=current();if(kind!=='code'||!preview||!e||isTitle50()||rowMode34&&rowSelected34.size)return formatBefore80(kind);
 remember30();const hit=selectedRich30(),i=hit?.i??selectedLine23(),raw=lineText(e)[i];if(raw===undefined||!raw.trim())return;const field=app.querySelector(`.rich-edit28[data-index="${i}"]`);if(!field)return formatBefore80(kind);
 let v=hit?.v??visualRange29(field);if(!v||v.a===v.b)v={a:0,b:rowDom47(raw).textContent.length};const next=codeRange80(raw,v);if(next===raw){formatState32();return}
 return withoutKeyboard51(()=>{formatting30=true;applyingFormat29=true;try{replaceLine(i,next,next.length);field.innerHTML=richHtml28(next);restoreVisual29(field,v);const out=richRead28(field);markBase29(i,out.start??next.length,out.end??next.length);fmtSession27={id:e.id,i,a:out.start??0,z:out.end??next.length};range30={id:e.id,i,v,raw:next,el:field,range:getSelection()?.rangeCount?getSelection().getRangeAt(0).cloneRange():null};historyButtons();formatState32()}finally{formatting30=false;applyingFormat29=false}})
};
function highlightIcon80(){return '<svg class="fmt-icon79 highlight-icon80" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="2.6" class="highlight-fill80"/><path d="M6.5 18 12 6 17.5 18M8.6 13.8h6.8"/></svg>'}
const css80=document.createElement('style');css80.id='trial07-b26';css80.textContent=`
:root #app .fmt-key27[data-icon79]{line-height:1}
:root #app .fmt-key27[data-icon79]>.fmt-icon-text79{line-height:1;vertical-align:middle}
:root #app .fmt-key27[data-icon79]>svg{width:1.25em;height:1.25em;flex:none;vertical-align:middle}
:root #app .fmt-key27 .highlight-icon80 .highlight-fill80{fill:currentColor!important;fill-opacity:.20;stroke:none!important}
:root #app .fmt-key27.active32 .highlight-icon80 .highlight-fill80,:root #app .fmt-key27[aria-pressed=true] .highlight-icon80 .highlight-fill80{fill:var(--accent)!important;fill-opacity:.40}
:root #app .fmt-key27 .highlight-icon80 path{fill:none!important;stroke:currentColor!important;stroke-width:1.6!important;stroke-linecap:round;stroke-linejoin:round}
:root #app .changes78 details[data-expanding57=false]>summary .change-arrow79{transform:rotate(0deg)}
:root #app .changes78 details[data-expanding57=true]>summary .change-arrow79{transform:rotate(90deg)}
:root[data-motion=on][data-expand-anim32=on] #app .changes78 summary .change-arrow79{transition:transform var(--motion-ms,180ms) ease-in-out}
:root #app .format-extra80{display:flow-root;box-sizing:border-box;min-width:0;min-height:0;padding:0;margin-top:-8px}
:root #app .format-extra80> :is(.bold-menu78,.highlight-palette-b2){margin-top:8px}
:root #app .format-extra80[data-moving80]{overflow:hidden}
:root #app .format-extra80 [data-closing80]{pointer-events:none}
:root #overlay .history-modes80{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:8px 0;background:var(--surface2);padding:3px;border-radius:var(--r32,12px)}
:root #overlay .history-modes80 button{min-width:0;background:transparent;border:0;min-height:36px}
:root #overlay .history-modes80 button[aria-pressed=true]{background:var(--soft);color:var(--accent)}
:root #overlay .history-side80{min-width:0;margin:8px 0;border:1px solid var(--border);border-inline-start:3px solid color-mix(in srgb,#b86d72 68%,var(--border));padding:10px;border-radius:var(--r32,12px);background:var(--surface2)}
:root #overlay .history-side80.current80{border-inline-start-color:color-mix(in srgb,#67a581 68%,var(--border))}
:root #overlay .history-side80>small{display:block;margin-bottom:6px;color:var(--muted)}
:root #overlay .history-render80{min-width:0;overflow-wrap:anywhere;white-space:normal;font-size:var(--body-font,1em)}
:root #overlay .history-render80 pre{white-space:pre-wrap;overflow-wrap:anywhere;margin:0}
:root #overlay .history-actions80{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
:root #overlay .history-actions80 button{min-width:0;white-space:normal}
:root #overlay .history-render80[hidden]{display:none!important}
:root #overlay .history-render80 .line-preview{display:block;min-width:0;overflow:visible;white-space:normal}
:root #overlay .history-render80 .line-preview mark:not([style]){background:color-mix(in srgb,var(--accent) var(--mark-opacity-b3,16%),transparent);color:inherit}
:root #overlay>.modalback[data-menu-parent80]>.modal{visibility:hidden;animation:none!important;pointer-events:none}
:root #overlay>.modalback[data-menu-child80]{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root #overlay>.modalback[data-menu-child80]::before{display:none!important}
:root #overlay>.modalback[data-menu-child80]>.modal{animation:none!important}
:root #overlay>.modalback[data-menu-return80]>.modal{animation:none!important}
`;document.head.append(css80);
/* Existing global disclosure animates the details height. Its logical target
 * is data-expanding57 (open remains true while closing). CSS above follows
 * that target from the first frame rather than waiting for native [open]. */
/* Format panel: one persistent host, logical child state, interruption from
 * the current measured height. No timers, no recreation of selection controls. */
function foldTiming80(){return motionEnabled62()?timing62('fold'):{duration:state.settings.animationSpeed,easing:'ease-in-out'}}
function foldEnabled80(){return motion20()&&state.settings.expandAnim32===true}
function formatExtraHeight80(host){return host.getBoundingClientRect().height/(state.settings.uiZoom/100||1)}
function finishExtra80(host){const a=host._animation80;host._animation80=null;a?.cancel();host.removeAttribute('data-moving80');if(host.firstElementChild?.hasAttribute('data-closing80'))host.remove();placeFormat44();scheduleDock46()}
function animateExtra80(host,from,to,fromOpacity,toOpacity){const prev=host._animation80;host._animation80=null;prev?.cancel();if(!foldEnabled80()||!host.animate||Math.abs(from-to)<1){finishExtra80(host);return}host.dataset.moving80='';const anim=host.animate([{height:from+'px',opacity:fromOpacity},{height:to+'px',opacity:toOpacity}],{...foldTiming80(),fill:'both'});host._animation80=anim;if(motionEnabled62())watch116(anim);anim.onfinish=anim.oncancel=()=>{if(host._animation80===anim)finishExtra80(host)};const tick=()=>{if(!host.isConnected||host._animation80!==anim||anim.playState!=='running')return;placeFormat44();scheduleDock46();requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function insertFormatExtra80(panel,seg,box){let host=panel.querySelector('.format-extra80'),from=0,opacity=0;if(host){from=formatExtraHeight80(host);opacity=Number(getComputedStyle(host).opacity);const a=host._animation80;host._animation80=null;a?.cancel()}else{host=document.createElement('div');host.className='format-extra80';seg.after(host)}host.replaceChildren(box);const to=formatExtraHeight80(host);animateExtra80(host,from,to,opacity,1)}
function removeFormatExtra80(box,panel){if(!box||box.hasAttribute('data-closing80'))return;const host=box.parentElement;if(!host?.matches('.format-extra80')){box.remove();return}const from=formatExtraHeight80(host),op=Number(getComputedStyle(host).opacity);box.dataset.closing80='';box.inert=true;box.setAttribute('aria-hidden','true');animateExtra80(host,from,0,op,0)}
/* History modal, with the same safe renderer as the reader. Only rendering is
 * changed; versionView75 owns all confirmation, persistence and restore. */
let historyRichMode80='rich';
function historyRender80(raw){return '<div class="history-render80" data-history-render80="rich" data-user-text>'+String(raw).split('\u2028').map(t=>'<div class="line-preview">'+richHtml28(t)+'</div>').join('')+'</div><div class="history-render80" data-history-render80="source" data-user-text hidden><pre>'+esc(raw.replace(/\u2028/g,'\n'))+'</pre></div>'}
function historyDiff80(a,b){const before=a.split(/[\n\u2028]/),now=b.split(/[\n\u2028]/);let first=0,last=0;while(first<Math.min(before.length,now.length)&&before[first]===now[first])first++;if(first===Math.max(before.length,now.length))return '<p>'+esc(tr('没有变化'))+'</p>';while(last<Math.min(before.length,now.length)-first&&before.at(-1-last)===now.at(-1-last))last++;return '<p>'+esc(tr('变更范围'))+'</p>'+[before,now].map((x,i)=>{const t=x.slice(first,x.length-last).join('\n');return '<section class="history-side80 '+(i?'current80':'')+'"><small>'+esc(tr(i?'当前版本':'历史快照'))+' · '+(t?(first+1)+'–'+(x.length-last):'—')+'</small>'+historyRender80(t||'—')+'</section>'}).join('')}
const historyViewBefore80=versionView75;versionView75=function(i){const r=historyViewBefore80(i),root=overlay.querySelector('.modal'),e=state.entries.find(x=>x.id===historyEntry33),v=e?.versions32?.[i];if(!root||!v)return r;const preview=root.querySelector('details>.preview32');if(preview){preview.outerHTML=historyRender80(v.data.body);const summary=root.querySelector('details>summary');if(summary)summary.textContent=tr('完整快照')}
 const modes=document.createElement('div');modes.className='history-modes80';for(const [k,l] of [['rich','富文本对比'],['source','源码对比']]){const b=document.createElement('button');b.type='button';b.dataset.historyMode80=k;b.textContent=tr(l);modes.append(b)}root.querySelector('details')?.after(modes);const paint=()=>{for(const n of root.querySelectorAll('[data-history-render80]'))n.hidden=n.dataset.historyRender80!==historyRichMode80;for(const n of modes.children)n.setAttribute('aria-pressed',String(n.dataset.historyMode80===historyRichMode80))};for(const b of modes.children)b.onclick=()=>{historyRichMode80=b.dataset.historyMode80;paint()};root.querySelector('.line.wrap32:has([data-history75])')?.classList.add('history-actions80');paint();return r};
diff75=historyDiff80;
/* True modal nesting for transfer routes. The existing B17 backup stack owns
 * backup authorization; never replace it or bypass its scope checks. */
let menuIntent80=false;
function withMenuParent80(fn,args){const before=menuIntent80;menuIntent80=true;try{return fn(...args)}finally{menuIntent80=before}}
const modalBefore80=modal;modal=function(title,html){const parent=overlay.firstElementChild,pm=parent?.querySelector(':scope>.modal');if(!menuIntent80||!pm||backupActiveB13(backupSessionB13)||confirmActive68||pm.querySelector('input[type=password],#pass21,#confirm21')||startupLocked39)return modalBefore80(title,html);
 cancelDismiss64();closeSelect();parent._menuFocus80=pm.contains(document.activeElement)?document.activeElement:null;parent._menuScroll80=pm.scrollTop;pm.layerEpoch72=(pm.layerEpoch72||0)+1;parent.inert=true;parent.setAttribute('aria-hidden','true');parent.dataset.menuParent80='';stacking72=true;try{const r=modalBefore80(title,html),child=overlay.firstElementChild;if(child!==parent){child.dataset.menuChild80='';child.style.zIndex=String(110+overlay.childElementCount);return r}parent.inert=false;parent.removeAttribute('aria-hidden');delete parent.dataset.menuParent80;return r}finally{stacking72=false}}
function closeCommittedMenus80(){while(overlay.firstElementChild?.hasAttribute('data-menu-child80')&&popMenu80()){}closeModal()}
function popMenu80(){const child=overlay.firstElementChild,parent=child?.nextElementSibling;if(!child?.hasAttribute('data-menu-child80')||!parent?.hasAttribute('data-menu-parent80'))return false;cancelDismiss64();endRepeat();closeSelect();revokeVault72();discardLayer72(child);delete parent.dataset.menuParent80;parent.dataset.menuReturn80='';parent.inert=false;parent.removeAttribute('aria-hidden');const pm=parent.querySelector(':scope>.modal');if(pm)pm.scrollTop=parent._menuScroll80||0;if(parent._menuFocus80?.isConnected)parent._menuFocus80.focus({preventScroll:true});parent._menuFocus80=null;return true}
const closeBefore80=closeModal;closeModal=function(...args){if(!confirmActive68&&popMenu80())return;return closeBefore80(...args)};
const dismissBefore80=requestDismiss65;requestDismiss65=function(...args){if(!confirmActive68&&overlay.firstElementChild?.hasAttribute('data-menu-child80'))return popMenu80();return dismissBefore80(...args)};
const exportBefore80=mj22ExportDialog;mj22ExportDialog=function(...args){return withMenuParent80(exportBefore80,args)};
const backupBefore80=mj22BackupDialog;mj22BackupDialog=function(...args){return withMenuParent80(backupBefore80,args)};
// Import preview may arrive asynchronously from a file picker. Only stack it
// if the current parent actually contains an import entry, not arbitrary UI.
function importParent80(){return !!overlay.firstElementChild?.querySelector('[data-act="import"],[data-act="importyes"],#importPrefs49')}
const importBefore80=mj22ImportPreview;mj22ImportPreview=function(...args){return importParent80()?withMenuParent80(importBefore80,args):importBefore80(...args)};
const configBefore80=mj22ConfigPreview;mj22ConfigPreview=function(...args){return importParent80()?withMenuParent80(configBefore80,args):configBefore80(...args)};
