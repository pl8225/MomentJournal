/* B11: document reading layer only. Reuse the canonical safe format parser,
   selected data envelope, password gate, import decoder and native file picker. */
const exportLabelB11={
 '文档主题':['Document theme','文件主題','文書テーマ'], '当前主题':['Current theme','目前主題','現在のテーマ'],
 '浅色阅读':['Light reading','淺色閱讀','ライト'], '深色阅读':['Dark reading','深色閱讀','ダーク'],
 '目录与章节导航':['Contents and navigation','目錄與章節導覽','目次とナビゲーション'],
 '目录':['Contents','目錄','目次'], '记录文档':['Journal document','記錄文件','記録文書'],
 '心率采样':['Heart-rate samples','心率取樣','心拍サンプル'], '时间 (UTC)':['Time (UTC)','時間 (UTC)','時刻 (UTC)'],
 '本文件为明文，请妥善保管。':['This file is unencrypted. Keep it private.','本檔案為明文，請妥善保管。','暗号化されていません。安全に保管してください。'],
 '附件仅显示名称及资料；归档交换数据可包含附件原始内容。':['Attachment metadata only in the report; exchange data may contain original attachments.','附件僅顯示名稱及資料；歸檔交換資料可包含附件原始內容。','文書には添付情報のみ表示。交換データには添付本体が含まれる場合があります。'],
 '打印使用浅色排版；通过系统打印服务保存 PDF。':['Print uses a light layout; save as PDF through the system print service.','列印使用淺色排版；透過系統列印服務儲存 PDF。','印刷はライト配色です。システム印刷サービスでPDF保存できます。'],
 '当前记录没有所选内容。':['No selected content in this record.','目前記錄沒有選取的內容。','選択した内容はありません。'],
 '物质摄入':['Substance usage','物質攝入','物質摂取'], '单值或区间':['Value or range','單值或區間','値または範囲'],
 '误差类型':['Uncertainty type','誤差類型','誤差の種類'], '误差值':['Uncertainty value','誤差值','誤差値'], '区间上限':['Range upper bound','區間上限','範囲上限'],
 '估计值':['Estimated','估計值','推定値'], '关联正文行':['Associated body line','關聯正文行','本文の関連行'],
 '采样数':['Sample count','取樣數','サンプル数'], '最低/最高':['Min / max','最低/最高','最小/最大'], '平均值':['Mean','平均值','平均'],
 '图表抽样显示，完整采样见下表。':['Chart is downsampled; all samples are in the table below.','圖表抽樣顯示，完整取樣見下表。','グラフは間引き表示です。全サンプルは表に記載。'],
 '归档交换数据已附加，可重新导入时记。':['Exchange data attached for reimport into Moment Journal.','已附加歸檔交換資料，可重新匯入時記。','時記に再インポートできる交換データを付加しました。'],
 '阅读文档不包含可恢复的交换数据。':['Reading document without recoverable exchange data.','閱讀文件不包含可恢復的交換資料。','復元用交換データは含まれていません。'],
 '创建时间':['Created','建立時間','作成日時'], '修改时间':['Modified','修改時間','更新日時'], '关联记录':['Linked record','關聯記錄','関連記録'],
 '开始 (UTC)':['Start (UTC)','開始 (UTC)','開始 (UTC)'], '结束 (UTC)':['End (UTC)','結束 (UTC)','終了 (UTC)'],
 '摄入量':['Amount','攝入量','摂取量'],'正负误差':['Plus/minus','正負誤差','プラスマイナス'],'范围':['Interval','範圍','範囲'],'名称':['Name','名稱','名前'], '剂量':['Dose','劑量','用量'], '单位':['Unit','單位','単位'], '方式':['Route','方式','経路'], '部位':['Site','部位','部位'], '侧别':['Side','側別','左右'], '备注':['Note','備註','備考'],
 '类型':['Type','類型','種類'], '详情':['Details','詳情','詳細'], '形态':['Form','形態','形態'], '设备':['Device','裝置','デバイス'], '时间':['Time','時間','時刻'], '是':['Yes','是','はい'], '否':['No','否','いいえ']
};
for(const [k,v] of Object.entries(exportLabelB11)){if(!UI_STRINGS[k])UI_STRINGS[k]=v.slice(0,2);if(!JA20[k])JA20[k]=v[2]}
const exTextB11=x=>esc(x==null||x===''?'—':x);
const exTimeB11=x=>Number.isFinite(x)&&Number.isFinite(new Date(x).getTime())?new Date(x).toISOString():'';
const exRangeB11=(a,b,force=false)=>a==null&&b==null?'':a==null?String(b):b==null||a===b&&!force?String(a):`${a}–${b}`;
const exLineB11=x=>Number.isInteger(x)&&x>=0?x+1:'';
const exHexB11=(x,d)=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x)?x:d;
const exTitleB11=e=>e.title||tr('未命名记录');
function exOptionsB11(raw={}){
 const theme=['current','light','dark','system'].includes(raw.theme)?raw.theme:'current';
 const current=effectiveMode()==='light'?'light':'dark';
 const palette=theme==='current'?paletteFor(state.settings.themePreset,current):null;
 const defaultLight={bg:'#f5f3ef',surface:'#ffffff',fg:'#29272d',muted:'#625e68',border:'#d9d5d1',accent:'#69578e'};
 const defaultDark={bg:'#17181d',surface:'#22232a',fg:'#eeedf3',muted:'#b9b6c4',border:'#41414d',accent:'#c1b8ee'};
 const safe=(p,d)=>Object.fromEntries(Object.keys(d).map(k=>[k,exHexB11(p?.[k],d[k])]));
 return {theme,toc:raw.toc!==false,mode:theme==='current'?current:theme==='dark'?'dark':'light',light:safe(theme==='current'&&current==='light'?palette:null,defaultLight),dark:safe(theme==='current'&&current==='dark'?palette:null,defaultDark)};
}
function readExportOptionsB11(){return exOptionsB11({theme:document.getElementById('mjB11Theme')?.value,toc:document.getElementById('mjB11Toc')?.checked})}
function syncExportOptionsB11(){const f=document.getElementById('mj22Format')?.value;const theme=document.getElementById('mjB11ThemeRow'),toc=document.getElementById('mjB11TocRow');if(theme)theme.hidden=f!=='html';if(toc)toc.hidden=!['html','pdf'].includes(f)}
function exRichB11(raw){
 // Canonical storage is Markdown plus the app's narrowly recognized format tokens.
 // formatPreview escapes all other markup; never parse arbitrary stored HTML.
 let source=String(raw??'').replace(/\r\n?/g,'\n').replace(/\u2028/g,'\n');
 // Protect unsupported tags as literal text before Markdown tokenization. The
 // private sentinel is chosen absent from the original and restored only escaped.
 let prefix='\ue000MJ';while(source.includes(prefix))prefix+='J';const literals=[];
 const protect=x=>prefix+(literals.push(x)-1)+'\ue001';
 source=source.replace(/<(script|style|iframe|object|textarea|title|xmp|pre|svg|math)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>/gi,protect);
 source=source.replace(/<!--[\s\S]*?-->|<\/?[a-zA-Z][\w:-]*(?:[^>"']|"[^"]*"|'[^']*')*>/g,x=>/^(?:<\/?(?:u|mark)>|<\/span>|<span style="(?:color:#[0-9a-fA-F]{6}|font-size:(?:1[2-9]|2[0-9]|3[0-2])px)">|<mark style="background-color:#[0-9a-fA-F]{6}">|<p align="(?:left|center|right)">|<\/p>)$/.test(x)?x:protect(x));
 let safe=formatPreview(source).replace(/<mark style="background-color:(#[0-9a-f]{6});--mark-b3:[^"]+">/gi,(_,c)=>`<mark style="background-color:${c};color:${luminance(c)>.179?'#16131d':'#ffffff'}">`);
 return safe.replace(new RegExp(prefix+'(\\d+)\ue001','g'),(_,i)=>esc(literals[+i]));
}
function exTableB11(headers,rows){
 if(!rows.length)return '';
 return `<table class="mj-ex-table${headers.length>8?' mj-ex-wide':''}"><thead><tr>${headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${headers.map((h,i)=>`<td><span class="mj-ex-cell-label" aria-hidden="true">${esc(h)}</span><span class="mj-ex-cell-value">${exTextB11(r[i])}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function exSectionsB11(e,fields){
 const has=k=>fields.includes(k),a=[],table=(title,headers,rows)=>{if(rows.length)a.push({title:tr(title),headers:headers.map(tr),rows})},rich=(title,raw)=>{if(raw!==undefined&&raw!==null&&raw!=='')a.push({title:tr(title),rich:exRichB11(raw)})};
 if(has('body'))rich('正文',e.body);
 if(has('context'))table('体验背景',['名称','详情'],[['进食',e.context?.food],['睡眠',e.context?.sleep],['地点',e.context?.place],['记录备注',e.symptom32]].filter(([,v])=>v!=null&&v!=='').map(([k,v])=>[tr(k),v]));
 if(has('material')){
  table('物质资料',['名称','CAS','形态','详情','备注'],(e.substances||[]).map(x=>[x.name,x.cas,x.form,x.detail,x.note]));
  table('物质摄入',['名称','方式','摄入量','剂量','单位','估计值','误差类型','误差值','区间上限','部位','侧别','关联正文行'],(e.usages||[]).map(x=>[x.name,x.route,x.amount,x.doseValue,x.doseUnit,tr(x.estimated?'是':'否'),x.errorType==='plusminus'?tr('正负误差'):x.errorType==='interval'?tr('范围'):'',x.errorValue,x.errorHigh,x.site,x.side,exLineB11(x.line)]));
 }
 if(has('vitals'))table('生命体征',['时间','HR (bpm)','SpO₂ (%)','BP (mmHg)','°C','备注','关联正文行'],(e.vitals||[]).map(x=>[x.at,exRangeB11(x.hrLow,x.hrHigh,x.hrModeB2==='range'),exRangeB11(x.spo2Low,x.spo2High) || x.spo2,x.sbp==null&&x.dbp==null?'':`${x.sbp??'—'}/${x.dbp??'—'}`,x.temp,x.note,exLineB11(x.line)]));
 if(has('attachments')&&(e.attachments32||[]).length){table('附件',['名称','类型','创建时间'],e.attachments32.map(x=>[x.name,x.type,exTimeB11(x.at)]));a.push({note:tr('附件仅显示名称及资料；归档交换数据可包含附件原始内容。')})}
 if(has('versions'))for(const x of e.versions32||[])a.push({title:tr('历史版本')+' · '+exTimeB11(x.at),rich:exRichB11(x.data?.body)});
 return a;
}
function exMetaB11(e,fields){return [[tr('日期'),e.date],...(fields.includes('meta')?[[tr('分组'),e.group],[tr('标签'),(e.tags||[]).join(' · ')],[tr('创建时间')+' (UTC)',exTimeB11(e.created)],[tr('修改时间')+' (UTC)',exTimeB11(e.updated)]]:[])].filter(([,v])=>v!==null&&v!==undefined&&v!=='')}
function exHRB11(r,entries){
 const p=r.points||[];let min=Infinity,max=-Infinity,sum=0;for(const x of p){min=Math.min(min,x.v);max=Math.max(max,x.v);sum+=x.v}
 const linked=r.entryId?entries.find(e=>e.id===r.entryId):null;
 const meta=[[tr('开始 (UTC)'),exTimeB11(r.start)],[tr('结束 (UTC)'),exTimeB11(r.end)],[tr('设备'),r.device],[tr('关联记录'),linked?.title],[tr('采样数'),p.length],[tr('最低/最高'),p.length?`${min}–${max} bpm`:''],[tr('平均值'),p.length?(sum/p.length).toFixed(1)+' bpm':'']].filter(([,v])=>v!=null&&v!=='');
 const stride=Math.max(1,Math.ceil(p.length/7200));let pts=stride===1?p:p.filter((_,i)=>i%stride===0||i===p.length-1);
 return {meta,chart:hrSvg32({...r,points:pts}),sampled:stride>1,headers:[tr('时间 (UTC)'),'BPM'],rows:p.map(x=>[exTimeB11(x.t),x.v])};
}
function exTitleHTMLB11(e){const t=cleanTitleStyle50(e.titleStyle50),style=[];if(t.bold===false)style.push('font-weight:400');if(t.bold)style.push('font-weight:700');if(t.italic)style.push('font-style:italic');if(t.underline||t.strike)style.push('text-decoration:'+([t.underline?'underline':'',t.strike?'line-through':''].filter(Boolean).join(' ')));if(t.align)style.push('text-align:'+t.align);if(t.color)style.push('color:'+t.color);if(t.highlight)style.push('background-color:'+(t.highlightColor||'#e1d5ff'));if(t.size)style.push('font-size:'+t.size+'px');if(t.code)style.push('font-family:monospace');return `<h2${style.length?' style="'+style.join(';')+'"':''}>${esc(exTitleB11(e))}</h2>`}
let exMetaHTMLB11=items=>items.length?`<dl class="mj-ex-meta">${items.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${exTextB11(v)}</dd></div>`).join('')}</dl>`:'';
function exReportB11(d,opts){
 const fields=d.fields||[],entries=d.state.entries||[],hrs=fields.includes('hr')?(d.state.hrRecords||[]):[],nav=[...entries.map((e,i)=>[`record-${i+1}`,exTitleB11(e)]),...hrs.map((r,i)=>[`heart-${i+1}`,tr('心率记录')+' '+(i+1)])];
 const toc=opts.toc&&nav.length>1?`<nav class="mj-ex-toc" aria-label="${esc(tr('目录'))}"><h2>${esc(tr('目录'))}</h2><ol>${nav.map(([id,t])=>`<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>`:'';
 const section=x=>x.note?`<p class="mj-ex-note">${esc(x.note)}</p>`:`<section class="mj-ex-section"><h3>${esc(x.title)}</h3>${x.headers?exTableB11(x.headers,x.rows):`<div class="mj-ex-rich">${x.rich}</div>`}</section>`;
 return `<header class="mj-ex-brand"><span>MOMENT JOURNAL</span><h1>${esc(tr('记录文档'))}</h1><p>${esc(tr('本文件为明文，请妥善保管。'))}</p></header>${toc}${entries.map((e,i)=>{const sections=exSectionsB11(e,fields);return `<article id="record-${i+1}" class="mj-ex-record">${exTitleHTMLB11(e)}${exMetaHTMLB11(exMetaB11(e,fields))}${sections.length?sections.map(section).join(''):`<p class="mj-ex-note">${esc(tr('当前记录没有所选内容。'))}</p>`}</article>`}).join('')}${hrs.map((r,i)=>{const h=exHRB11(r,entries);return `<article id="heart-${i+1}" class="mj-ex-record"><h2>${esc(tr('心率记录'))} ${i+1}</h2>${exMetaHTMLB11(h.meta)}${h.chart}${h.sampled?`<p class="mj-ex-note">${esc(tr('图表抽样显示，完整采样见下表。'))}</p>`:''}<section class="mj-ex-section"><h3>${esc(tr('心率采样'))}</h3>${exTableB11(h.headers,h.rows)}</section></article>`}).join('')}`;
}
function exCSSB11(opts,scope='.mj-ex-doc'){
 const vars=p=>Object.entries(p).map(([k,v])=>`--ex-${k}:${v}`).join(';');
 const active=opts.mode==='dark'?opts.dark:opts.light;
 // All colors are validated hex. Scope protects the live application.
 return `${scope}{${vars(active)};color-scheme:${opts.mode};font-family:system-ui,sans-serif;background:var(--ex-bg);color:var(--ex-fg);line-height:1.65;max-width:1050px;margin:0 auto;padding:clamp(12px,3vw,36px);box-sizing:border-box;overflow-wrap:anywhere;font-size:16px}
${opts.theme==='system'?`@media(prefers-color-scheme:dark){${scope}{${vars(opts.dark)};color-scheme:dark}}`:''}
${scope} *{box-sizing:border-box;min-width:0} ${scope} h1,${scope} h2,${scope} h3{line-height:1.3;margin:.2em 0 .55em;font-weight:650;color:var(--ex-fg)}
${scope} h1{font-size:1.9em} ${scope} h2{font-size:1.45em} ${scope} h3{font-size:1.08em} ${scope} p{margin:.4em 0}
${scope} .mj-ex-brand{padding:0 0 20px;border-bottom:1px solid var(--ex-border)} ${scope} .mj-ex-brand>span{color:var(--ex-accent);font-size:.75em;font-weight:700;letter-spacing:.15em}
${scope} .mj-ex-brand p,${scope} .mj-ex-note{font-size:.83em;color:var(--ex-muted)}
${scope} .mj-ex-toc,${scope} .mj-ex-record{margin:20px 0;padding:clamp(12px,2.8vw,24px);border:1px solid var(--ex-border);border-radius:14px;background:var(--ex-surface)} ${scope} a{color:var(--ex-accent)}
${scope} .mj-ex-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px 18px;margin:12px 0 18px;padding:12px;border:1px solid var(--ex-border);border-radius:10px} ${scope} dt{font-size:.77em;color:var(--ex-muted)} ${scope} dd{margin:0;white-space:pre-wrap}
${scope} .mj-ex-section{margin:20px 0 0} ${scope} .mj-ex-rich{white-space:pre-wrap;overflow-wrap:anywhere} ${scope} .mj-ex-rich .paragraph{min-height:1.4em;line-height:1.65} ${scope} .mj-ex-rich .stamp{color:var(--ex-accent);font-weight:600} ${scope} .mj-ex-rich blockquote{margin:8px 0;border-inline-start:3px solid var(--ex-accent);padding-inline-start:12px;color:var(--ex-muted)}
${scope} .mj-ex-rich mark{color:#16131d;background:#e1d5ff;border-radius:2px;padding:0 .08em} ${scope} .mj-ex-rich code{background:var(--ex-bg);border-radius:3px;padding:0 .15em} ${scope} hr{border:0;border-top:1px solid var(--ex-border)}
${scope} .mj-ex-table{width:100%;border-collapse:collapse;table-layout:auto;font-size:.88em;max-width:100%} ${scope} .mj-ex-table th,${scope} .mj-ex-table td{text-align:start;vertical-align:top;padding:8px 6px;border-bottom:1px solid var(--ex-border);overflow-wrap:anywhere;white-space:pre-wrap} ${scope} .mj-ex-table th{color:var(--ex-muted);font-weight:600} ${scope} .mj-ex-cell-label{display:none} ${scope} svg{max-width:100%;height:auto} ${scope} svg text{fill:var(--ex-fg)} ${scope} svg polyline{stroke:var(--ex-accent)}
${scope} footer{font-size:.78em;color:var(--ex-muted);text-align:center;margin-top:24px}
@media screen and (max-width:680px){${scope} .mj-ex-table,${scope} .mj-ex-table tbody,${scope} .mj-ex-table tr{display:block;width:100%} ${scope} .mj-ex-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)} ${scope} .mj-ex-table tr{border:1px solid var(--ex-border);border-radius:10px;padding:8px 10px;margin:8px 0} ${scope} .mj-ex-table td{display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:10px;border:0;padding:4px 0} ${scope} .mj-ex-cell-label{display:block;color:var(--ex-muted);font-size:.91em} }
@media print{${scope}{${vars(opts.light)};--ex-bg:#ffffff;--ex-surface:#ffffff;--ex-fg:#17171a;--ex-muted:#555555;--ex-border:#bbbbbb;--ex-accent:#4e4174;color-scheme:light;max-width:none;margin:0;padding:0;background:white;color:#17171a;font-size:11pt;print-color-adjust:exact;-webkit-print-color-adjust:exact} ${scope} .mj-ex-record,${scope} .mj-ex-toc{border:0;border-radius:0;padding:0;margin:15pt 0} ${scope} .mj-ex-table{font-size:8pt;table-layout:fixed} ${scope} .mj-ex-table thead{display:table-header-group} ${scope} .mj-ex-table tr{break-inside:auto} ${scope} .mj-ex-wide,${scope} .mj-ex-wide tbody{display:block;width:100%} ${scope} .mj-ex-wide thead{display:none} ${scope} .mj-ex-wide tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-bottom:1px solid var(--ex-border)} ${scope} .mj-ex-wide td{display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:6px;border:0} ${scope} .mj-ex-wide .mj-ex-cell-label{display:block;color:var(--ex-muted)} ${scope} h2,${scope} h3{break-after:avoid} ${scope} svg{break-inside:avoid} }
`;
}
function exFullHTMLB11(obj,include,opts){
 opts=opts||exOptionsB11();const embed=include&&obj.format!=='MomentJournalShare';
 return `<!doctype html><html lang="${esc(uiLocale())}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>Moment Journal</title><style>html,body{margin:0;padding:0;background:${opts.mode==='dark'?opts.dark.bg:opts.light.bg}}${opts.theme==='system'?`@media(prefers-color-scheme:dark){html,body{background:${opts.dark.bg}}}`:''}@page{background:white;margin:12mm}@media print{html,body{color-scheme:light!important;background:#fff!important;color:#17171a!important}}${exCSSB11(opts)}</style></head><body><main class="mj-ex-doc">${exReportB11(obj.data,opts)}<footer>${esc(tr(embed?'归档交换数据已附加，可重新导入时记。':'阅读文档不包含可恢复的交换数据。'))}<br>Moment Journal · pl8225</footer></main>${embed?'<!--MJ22:'+mj22Payload(obj)+'-->':''}</body></html>`;
}
// Markdown uses native headings and readable tables. Rich blocks are emitted as
// safe inline HTML from the canonical parser; plain Markdown readers may strip styles.
const exMdB11=v=>exTextB11(v).replace(/[\\`*_[\]#~|]/g,c=>'\\'+c).replace(/\r\n?|\n/g,'<br>');
function exMdTableB11(headers,rows){return rows.length?[`| ${headers.map(exMdB11).join(' | ')} |`,`| ${headers.map(()=> '---').join(' | ')} |`,...rows.map(r=>`| ${r.map(exMdB11).join(' | ')} |`)].join('\n'):''}
function exMarkdownRichB11(html){
 const t=document.createElement('template');t.innerHTML=html;
 const plain=v=>esc(v).replace(/[\\`*_[\]#~|]/g,c=>'\\'+c);
 const inline=n=>{if(n.nodeType===3)return plain(n.textContent);if(n.nodeType!==1)return '';const inner=[...n.childNodes].map(inline).join('');switch(n.tagName){case 'STRONG':return '**'+inner+'**';case 'EM':return '*'+inner+'*';case 'S':return '~~'+inner+'~~';case 'CODE':{const s=n.textContent,run=Math.max(0,...(s.match(/`+/g)||[]).map(x=>x.length))+1,f='`'.repeat(run);return f+' '+s+' '+f}case 'U':case 'MARK':case 'SPAN':return n.outerHTML;default:return inner}};
 return [...t.content.children].map(n=>{let inner=[...n.childNodes].map(inline).join('');switch(n.tagName){case 'H1':case 'H2':case 'H3':return '#'.repeat(Math.min(6,Number(n.tagName[1])+2))+' '+inner;case 'UL':case 'OL':return [...n.children].map((li,i)=>' '.repeat(Math.min(12,Math.round((parseFloat(li.style.marginInlineStart)||0)/1.1)*2))+(n.tagName==='OL'?(Number(n.getAttribute('start')||1)+i)+'. ':'- ')+[...li.childNodes].map(inline).join('')).join('\n');case 'BLOCKQUOTE':return '> '+inner;case 'HR':return '---';default:return n.style.textAlign?`<div style="text-align:${n.style.textAlign}">${n.innerHTML}</div>`:inner==='&nbsp;'||inner==='\u00a0'?'':inner}}).join('\n');
}
function exMarkdownB11(d){
 const fields=d.fields||[],a=['# Moment Journal',exMdB11(tr('本文件为明文，请妥善保管。'))];
 for(const e of d.state.entries||[]){a.push('## '+exMdB11(exTitleB11(e)),...exMetaB11(e,fields).map(([k,v])=>`- ${exMdB11(k)}: ${exMdB11(v)}`));for(const x of exSectionsB11(e,fields)){if(x.note)a.push(exMdB11(x.note));else a.push('### '+exMdB11(x.title),x.headers?exMdTableB11(x.headers,x.rows):exMarkdownRichB11(x.rich))}}
 if(fields.includes('hr'))for(const [i,r] of (d.state.hrRecords||[]).entries()){const h=exHRB11(r,d.state.entries||[]);a.push('## '+tr('心率记录')+' '+(i+1),...h.meta.map(([k,v])=>`- ${exMdB11(k)}: ${exMdB11(v)}`),exMdTableB11(h.headers,h.rows))}
 return a.filter(Boolean).join('\n\n');
}
mj22HTML=exFullHTMLB11;
mj22TextReport=exMarkdownB11;
// Use the existing Android print service and cleanup contract. Never advertise a
// separately implemented native PDF encoder; print uses a light reading layout.
mj22Print=function(d,opts){
 if(printing260)return;opts={...(opts||exOptionsB11()),theme:'light',mode:'light'};closeModal();document.getElementById('print32')?.remove();let p=document.createElement('section');p.id='print32';p.className='mj-ex-doc';let css=document.createElement('style');css.textContent='@page{background:white;margin:12mm}@media print{html,body{color-scheme:light!important;background:#fff!important;color:#17171a!important}}'+exCSSB11(opts,'#print32');p.append(css);const body=document.createElement('div');const markup=exReportB11(d,opts);if(enc21.encode(markup).byteLength>MJ22_MAX)throw Error('file too large');body.innerHTML=markup;p.append(body);document.body.append(p);try{printNative260()}catch(e){p.remove();throw e}
};
// Route the legacy per-entry print action through the same selection/security flow.
printReport32=function(k){if(state.entries.some(e=>e.id===k))mj22ExportDialog([k],null,'pdf')};

/* Excel has a hard 32,767 UTF-16-unit cell limit. Keep the original exchange
   data untouched, and expose the complete long text in a continuation sheet
   even in share mode (which deliberately has no exchange payload). */
function exXlsxRowsB11(d){
 const sheets=mj22Rows(d),overflow=[['Sheet','Row (1-based)','Column','Part','Parts','Text']];
 for(const [name,rows] of sheets){const headers=rows[0];for(let i=1;i<rows.length;i++){let row=rows[i];for(let j=0;j<row.length;j++){const value=mj22Cell(row[j]);if(typeof value!=='string'||value.length<=32767)continue;
  const chunks=[];let at=0;while(at<value.length){let end=Math.min(at+30000,value.length);if(end<value.length&&/[\ud800-\udbff]/.test(value[end-1]))end--;chunks.push(value.slice(at,end));at=end}
  chunks.forEach((text,k)=>overflow.push([name,i+1,headers[j]??String(j+1),k+1,chunks.length,text]));row[j]=chunks[0]+`\n[Long text: ${chunks.length} parts; see Long text sheet, ${name} row ${i+1}, ${headers[j]??j+1}]`;
 }}}
 if(overflow.length>1)sheets.push(['Long text',overflow]);return sheets;
}
