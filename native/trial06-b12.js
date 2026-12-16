/* B12: bounded modal layouts, readable export options, real backup overview.
   No schema, encryption, restore commit, native service or sticky editor rewrite. */
const b12Labels={
 '精简阅读':['Compact reading','精簡閱讀','簡潔表示'],'完整数据':['Full data','完整資料','全データ'], '文档排版':['Document layout','文件排版','文書レイアウト'], '正文字号':['Body font size','正文字級','本文サイズ'],'正文行高':['Line height','正文行高','行間'],'标准 Markdown':['Standard Markdown','標準 Markdown','標準 Markdown'],'富文本兼容 Markdown':['Rich text Markdown','富文字相容 Markdown','リッチテキスト Markdown'],'Markdown 模式':['Markdown mode','Markdown 模式','Markdown モード'], '数据概览':['Data overview','資料總覽','データ概要'],'数据与备份':['Data and backups','資料與備份','データとバックアップ'],'应用数据大小（序列化）':['Serialized app data size','應用資料大小（序列化）','アプリデータサイズ（シリアライズ）'],'内部可读取备份':['Readable internal backups','內部可讀備份','読取可能な内部バックアップ'],'最近内部备份':['Latest internal backup','最近內部備份','最新内部バックアップ'],'最近文件夹备份':['Latest folder backup','最近資料夾備份','最新フォルダバックアップ'],'未读取':['Not read','未讀取','未読取'],'刷新状态':['Refresh status','更新狀態','状態を更新'],'导出普通记录':['Export records','匯出一般記錄','記録を出力'],'导出完整应用数据':['Export full app data','匯出完整應用資料','全アプリデータを出力'],'内部备份读取异常':['Internal backup read error','內部備份讀取異常','内部バックアップ読取エラー'],'日期范围':['Date range','日期範圍','日付範囲'],'文件保护':['File protection','檔案保護','ファイル保護'],'已解密':['Decrypted','已解密','復号済み'],'未加密':['Unencrypted','未加密','暗号化なし'],'本机数据保护':['Local data protection','本機資料保護','ローカルデータ保護'],'大小仅指序列化数据，不是磁盘占用。':['Size refers to serialized data, not disk usage.','大小僅指序列化資料，不是磁碟用量。','サイズはシリアライズデータであり、ディスク使用量ではありません。']};
for(const [k,v] of Object.entries(b12Labels)){if(!UI_STRINGS[k])UI_STRINGS[k]=v.slice(0,2);if(!JA20[k])JA20[k]=v[2]}
const styleB12=document.createElement('style');styleB12.id='trial06-b12';styleB12.textContent=`
:root #overlay .modalback .modal{box-sizing:border-box;min-width:0!important;width:min(100%,540px)!important;max-width:100%!important;overflow-x:hidden;overflow-wrap:anywhere}
:root #overlay .modalback .modal.mini-modal{width:min(100%,390px)!important}
:root #overlay .modalback .modal :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),textarea,.field,.select-shell){min-width:0;max-width:100%;box-sizing:border-box}
:root #overlay .modal .pref32{display:flex;align-items:center;min-width:0;gap:10px}
:root #overlay .modal .pref32>span{flex:1 1 0;min-width:0;overflow-wrap:anywhere}
:root #overlay .modal .pref32>input[type=checkbox]{appearance:none;-webkit-appearance:none;position:relative;width:40px!important;min-width:40px!important;max-width:40px!important;height:24px!important;flex:0 0 40px!important;margin:0!important;padding:0!important;align-self:center;border-radius:999px!important;background:color-mix(in srgb,var(--muted) 23%,var(--surface));border:1px solid var(--border)!important}
:root #overlay .modal .pref32>input[type=checkbox]::before{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--muted);pointer-events:none}
:root #overlay .modal .pref32>input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)!important}
:root #overlay .modal .pref32>input[type=checkbox]:checked::before{transform:translateX(16px);background:var(--accentfg)}
:root #overlay .modal .pref32>input[type=checkbox]:disabled{opacity:.45}
:root #overlay .modal:has(#mj22ExportGo){display:flex;flex-direction:column;overflow:hidden;max-height:min(85vh,85dvh,var(--b12-modal-max,85dvh))!important;min-height:0}
:root #overlay .modal:has(#mj22ExportGo)>.line:first-child{flex:none}
:root #overlay .mj22-form{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;min-width:0;overflow:hidden}
:root #overlay .mj-b12-export-scroll{overflow:auto;overscroll-behavior:contain;min-height:0;min-width:0;flex:1 1 auto;padding-inline:1px}
:root #overlay .mj22-form>.modalrow{flex:0 0 auto;margin-top:10px;padding-top:9px;border-top:1px solid var(--border)}
:root #overlay .mj22-form>.modalrow button{min-width:0;white-space:normal}
:root #overlay .mj22-form .mj22-row .select-shell{flex:0 1 57%;min-width:0}
:root #overlay .mj22-form .b12-setting{display:flex;align-items:center;gap:8px;min-width:0;margin:10px 0}
:root #overlay .mj22-form .b12-setting>span{flex:1;min-width:0}
:root #overlay .mj22-form .b12-setting input[type=range]{flex:0 1 35%;min-width:40px;margin:0}
:root #overlay .mj22-form .b12-setting output{min-width:36px;text-align:end}
:root[data-glass41=on] #overlay .modalback .modal:has(#context58),:root[data-glass41=on] #overlay .modalback .modal:has(#mj22ExportGo){background:linear-gradient(150deg,color-mix(in srgb,var(--surface) 95%,var(--accent)),var(--surface))!important}
:root #overlay .modal:has(#context58){max-height:min(85vh,85dvh,var(--b12-modal-max,85dvh))!important}
:root #overlay #context58{width:100%;min-height:3.5em;max-height:38dvh;resize:vertical;white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto}
:root #app .compact-context .context-summary{min-width:0;max-width:100%}
:root #app .compact-context .context-chip58{min-width:0;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;display:inline-flex;align-items:center}
:root #app .compact-context .context-chip58>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:root #app .compact-context .subchips{min-width:0;max-width:100%}
:root #app .compact-context .subchips .chip{min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:root #app .editor-shell .titleinput{min-width:0;max-width:100%;width:100%;text-overflow:ellipsis}
:root #app .editor-shell .titleinput:focus{text-overflow:clip}
:root #app .backup-overview-b12 .b12-stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:8px}
:root #app .backup-overview-b12 .b12-stat-grid>div{padding:10px;border-radius:var(--r32);background:var(--surface2);min-width:0;overflow-wrap:anywhere}
:root #app .backup-overview-b12 .b12-stat-grid strong{display:block;color:var(--accent);font-size:1.25em}
:root #app .backup-overview-b12 .b12-stat-grid small{color:var(--muted)}
:root #app .backup-overview-b12 .b12-status{white-space:pre-wrap;overflow-wrap:anywhere}
`;document.head.append(styleB12);
// Account for document CSS zoom and the actual visual viewport without changing modal placement.
function sizeModalB12(){const m=overlay.querySelector('.modal:has(#mj22ExportGo),.modal:has(#context58)');if(!m)return;const z=Number(state.settings.uiZoom)/100||1;const height=Math.min(innerHeight,visualViewport?.height||innerHeight);m.style.setProperty('--b12-modal-max',Math.max(80,Math.min(height*.85,height-24)/z)+'px');}
const modalBeforeB12=modal;modal=function(...args){const r=modalBeforeB12(...args);sizeModalB12();return r};
window.addEventListener('resize',sizeModalB12,{passive:true});window.visualViewport?.addEventListener('resize',sizeModalB12,{passive:true});
// Export controls are inserted before select enhancement and actual event binding is preserved.
const oldExportDialogB12=mj22ExportDialog;
mj22ExportDialog=function(...args){let r=oldExportDialogB12(...args),form=overlay.querySelector('.mj22-form'),footer=form?.querySelector(':scope>.modalrow');if(!form||!footer)return r;
 const inner=document.createElement('div');inner.className='mj-b12-export-scroll';for(const n of [...form.childNodes])if(n!==footer)inner.append(n);form.prepend(inner);
 const hint=inner.querySelector('#mj22Hint');const opts=document.createElement('div');opts.id='b12ExportReading';opts.innerHTML=`<label class="field mj22-row">${esc(tr('文档排版'))}<select id="b12Layout"><option value="compact">${esc(tr('精简阅读'))}</option><option value="full">${esc(tr('完整数据'))}</option></select></label><label class="b12-setting"><span>${esc(tr('正文字号'))}</span><input type="range" id="b12Font" min="12" max="24" value="16"><output>16 px</output></label><label class="b12-setting"><span>${esc(tr('正文行高'))}</span><input type="range" id="b12Leading" min="1.2" max="2.2" step=".05" value="1.65"><output>1.65</output></label>`;
 const md=document.createElement('label');md.id='b12MarkdownRow';md.className='field mj22-row';md.innerHTML=`${esc(tr('Markdown 模式'))}<select id="b12Markdown"><option value="standard">${esc(tr('标准 Markdown'))}</option><option value="rich">${esc(tr('富文本兼容 Markdown'))}</option></select>`;hint.before(opts,md);
 for(const n of opts.querySelectorAll('input'))n.oninput=()=>{n.nextElementSibling.textContent=n.value+(n.id==='b12Font'?' px':'')};
 const f=document.getElementById('mj22Format'),purpose=document.getElementById('mj25Purpose');const sync=()=>{opts.hidden=!['html','pdf'].includes(f.value);md.hidden=f.value!=='md';if(f.value==='pdf')document.getElementById('mj25PurposeHint').textContent=tr('打印使用浅色排版；通过系统打印服务保存 PDF。')};f.addEventListener('change',sync);purpose.addEventListener('change',sync);sync();enhanceSelects();return r};
const optsBeforeB12=exOptionsB11;
function b12Bound(x,lo,hi,d){let v=Number(x);return x==null||x===''||!Number.isFinite(v)?d:Math.min(hi,Math.max(lo,v))}
exOptionsB11=function(raw={}){return {...optsBeforeB12(raw),layout:raw.layout==='compact'?'compact':'full',font:b12Bound(raw.font,12,24,16),leading:b12Bound(raw.leading,1.2,2.2,1.65),markdown:raw.markdown==='standard'?'standard':'rich'}};
readExportOptionsB11=function(){return exOptionsB11({theme:document.getElementById('mjB11Theme')?.value,toc:document.getElementById('mjB11Toc')?.checked,layout:document.getElementById('b12Layout')?.value,font:document.getElementById('b12Font')?.value,leading:document.getElementById('b12Leading')?.value,markdown:document.getElementById('b12Markdown')?.value})};
// Presentation-only projection. Keep all selected original fields in the exchange envelope.
const b12Empty=v=>v==null||v==='';
function b12DisplayTime(v){return typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?Z?$/.test(v)?v.replace('T',' ').replace(/\.\d+Z$/,'Z').replace(/Z$/,' UTC'):v}
function b12TableProjection(headers,rows,opts){const compact=opts?.layout==='compact';const keep=headers.map((_,i)=>i).filter(i=>!compact||rows.some(r=>!b12Empty(r[i])));return {headers:keep.map(i=>headers[i]),rows:rows.map(r=>keep.map(i=>b12DisplayTime(r[i])))};}
const tableBeforeB12=exTableB11;
let activeReportB12=null;
exTableB11=function(headers,rows){if(!activeReportB12)return tableBeforeB12(headers,rows);const p=b12TableProjection(headers,rows,activeReportB12);if(!p.headers.length)return '';let html=tableBeforeB12(p.headers,p.rows);if(activeReportB12.layout==='compact'){
 // Empty individual cells remain on desktop to preserve table alignment; hide only in mobile cards.
 html=html.replace(/<td>(<span class="mj-ex-cell-label" aria-hidden="true">[^<]*<\/span><span class="mj-ex-cell-value">—<\/span>)<\/td>/g,'<td class="b12-empty">$1</td>');
 }return html};
const metaBeforeB12=exMetaHTMLB11;exMetaHTMLB11=function(items){return metaBeforeB12(activeReportB12?items.map(([k,v])=>[k,b12DisplayTime(v)]):items)};
const reportBeforeB12=exReportB11;exReportB11=function(d,opts){const old=activeReportB12;activeReportB12=opts;try{return reportBeforeB12(d,opts)}finally{activeReportB12=old}};
const cssBeforeB12=exCSSB11;exCSSB11=function(opts,scope='.mj-ex-doc'){return cssBeforeB12(opts,scope)+`${scope}{font-size:${b12Bound(opts.font,12,24,16)}px;line-height:${b12Bound(opts.leading,1.2,2.2,1.65)}}${scope} .mj-ex-rich .paragraph{line-height:inherit}${scope} .mj-ex-table td:last-child{overflow-wrap:anywhere}@media screen and (max-width:680px){${scope} .mj-ex-table td.b12-empty{display:none}}@media print{${scope}{font-size:${b12Bound(opts.font,12,24,16)*.6875}pt}${scope} .mj-ex-table{table-layout:auto}${scope} .mj-ex-table tr{break-inside:avoid;page-break-inside:avoid}${scope} .mj-ex-wide td.b12-empty{display:none}${scope} .mj-ex-meta{break-inside:avoid}}@page{@bottom-center{content:"Moment Journal · " counter(page);font-size:8pt;color:#555}}`};
// Standard Markdown removes app-only formatting tags, preserving escaped text and archive payload.
const mdRichBeforeB12=exMarkdownRichB11;let mdStandardB12=false;
exMarkdownRichB11=function(html){if(!mdStandardB12)return mdRichBeforeB12(html);const t=document.createElement('template');t.innerHTML=html;for(const n of t.content.querySelectorAll('span,u,mark'))n.replaceWith(...n.childNodes);for(const n of t.content.querySelectorAll('[style]')){if(n.style.textAlign)n.style.removeProperty('text-align')}return mdRichBeforeB12(t.innerHTML)};
const mdBeforeB12=mj22TextReport;mj22TextReport=function(d,opts){const old=mdStandardB12;mdStandardB12=opts?.markdown==='standard';try{return mdBeforeB12(d)}finally{mdStandardB12=old}};
// Data center: enrich the existing backup group; reuse all native/legacy actions and settings.
function b12Bytes(n){return n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB'}
function paintDataB12(){const box=app.querySelector('.backup-overview-b12');if(!box||!box.getClientRects().length)return;let count=0,at=0,errors=0;try{for(const k of mj25Keys()){try{const r=mj24ReadLocal(k);if(r){count++;at=Math.max(at,r.obj.at)}}catch{errors++}}}catch{errors++}let size='—';try{size=b12Bytes(new TextEncoder().encode(JSON.stringify(state)).length)}catch{}const stats=box.querySelector('.b12-stat-grid');stats.replaceChildren();for(const [label,val] of [['累计记录',state.entries.length],['应用数据大小（序列化）',size],['内部可读取备份',count]]){const el=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=String(val);small.textContent=tr(label);el.append(strong,small);stats.append(el)}box.querySelector('.b12-status').textContent=tr('最近内部备份')+'：'+(at?formatModified18(at):'—')+'\n'+tr('最近文件夹备份')+'：'+(folderInfoA2?.available&&folderInfoA2.lastAt?formatModified18(folderInfoA2.lastAt):tr('未读取'))+(errors?'\n'+tr('内部备份读取异常')+'：'+errors:'');}
const backupLayoutBeforeB12=layoutBackupA2;layoutBackupA2=function(){const r=backupLayoutBeforeB12();const g=groups55.find(x=>x.id==='backup');if(!g||g.p.querySelector('.backup-overview-b12'))return r;const box=document.createElement('section');box.className='panel backup-card17 backup-overview-b12';box.dataset.group55=g.id;box.innerHTML=`<h3 class="backup-title17">${icon('database')}<span>${esc(tr('数据概览'))}</span></h3><div class="b12-stat-grid"></div><p class="muted b12-status" role="status"></p><p class="muted">${esc(tr('大小仅指序列化数据，不是磁盘占用。'))}</p><button class="secondary" type="button" data-act="b12backupRefresh">${esc(tr('刷新状态'))}</button>`;g.p.prepend(box);g.nodes.unshift(box);const transfer=g.p.querySelector('.backup-card17:has([data-act=exportall])');if(transfer){const full=transfer.querySelector('[data-act=backup] span');const records=transfer.querySelector('[data-act=exportall] span');if(full)full.textContent=tr('导出完整应用数据');if(records)records.textContent=tr('导出普通记录');}return r};
const showBeforeB12=showSettings55;showSettings55=function(...args){const r=showBeforeB12(...args);paintDataB12();return r};
const paintBackupBeforeB12=paintBackupA7;paintBackupA7=function(){const r=paintBackupBeforeB12();paintDataB12();return r};
const actionsBeforeB12=extraActions;extraActions=function(a){if(a==='b12backupRefresh'){refreshFolderA2().finally(paintDataB12);paintDataB12();return true}return actionsBeforeB12(a)};
const previewBeforeB12=mj22ImportPreview;mj22ImportPreview=function(info,name,localKey='',wasEncrypted=false){const r=previewBeforeB12(info,name,localKey,wasEncrypted);if(info.config)return r;const summary=overlay.querySelector('.mj22-summary');if(summary){const dates=info.state.entries.map(e=>e.date).filter(Boolean).sort();for(const [k,v] of [['日期范围',dates.length?dates[0]+' – '+dates.at(-1):'—'],['文件保护',tr(wasEncrypted?'已解密':'未加密')]]){const el=document.createElement('div'),label=document.createElement('span'),value=document.createElement('strong');label.textContent=tr(k);value.textContent=v;el.append(label,value);summary.append(el)}}return r};
// Capture only explicit bottom-navigation departures. Restore home/calendar before first paint.
const navPositionsB12=new Map();let navSwitchB12=false;
app.addEventListener('click',e=>{const el=e.target.closest('.nav:not(.nav-preview41) [data-act]');if(!el||!['home','calendar','settings'].includes(el.dataset.act)||view===el.dataset.act||overlay.children.length||popup)return;navPositionsB12.set(view,scrollY);navSwitchB12=true;e.preventDefault();e.stopImmediatePropagation();try{actions(el.dataset.act)}finally{navSwitchB12=false}},true);
const goBeforeB12=go;go=function(v){const prev=view;const restore=navSwitchB12&&prev!==v&&['home','calendar'].includes(v);const r=goBeforeB12(v);if(restore&&view===v){const target=navPositionsB12.get(v)||0;if(target)window.scrollTo(0,target)}return r};
