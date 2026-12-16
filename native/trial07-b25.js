/* B25: preserve V78 interactions and data; appearance fixes only. */
words75([
 ['格式图标样式','Format icon style','格式圖示樣式','書式アイコンのスタイル'],['线性图标','Line icons','線性圖示','ラインアイコン'],['文字图标','Text icons','文字圖示','文字アイコン'],['经典图标','Classic icons','經典圖示','クラシックアイコン'],['阅读资料显示样式','Reading metadata style','閱讀資料顯示樣式','閲覧情報の表示'],['混合样式','Mixed','混合樣式','ミックス'],['胶囊样式','Chips','膠囊樣式','チップ'],['极简样式','Minimal','極簡樣式','ミニマル'],
 ['首页标题统一及设置子页面修复','Unified home headers and settings detail fix','首頁標題統一及設定子頁面修復','ホーム見出し統一と設定詳細の修正'],['粗体强度内嵌展开、格式图标三种样式','Inline bold strength and three format icon styles','粗體強度內嵌展開、格式圖示三種樣式','太字強度のインライン設定と3種類の書式アイコン'],['阅读资料三种样式、柔和高亮及搜索定位','Three reading metadata styles, softer highlights and search positioning','閱讀資料三種樣式、柔和高亮及搜尋定位','閲覧情報3種類、柔らかな強調と検索位置'],['更新日志与社交图标优化','Changelog and social icon refinements','更新日誌與社群圖示最佳化','更新履歴とSNSアイコンの改善']
]);
const css79=document.createElement('style');css79.id='trial07-b25';css79.textContent=`
:root #app .shell[data-root-title78]>.top .brand{min-width:0;flex:1}
:root #app .shell[data-root-title78]>.top .brand>div:last-child{min-width:0}
:root #app .shell[data-root-title78]>.top .header-date56{font-size:calc(11px * var(--ui-scale,1));color:var(--muted);white-space:normal;line-height:1.4;margin-top:3px}
:root #app .shell[data-root-title78]>.top .brand h1{overflow-wrap:anywhere}
:root #app .settings-shell[data-root-title78]>h2{display:none!important}
:root #app .settings-shell[data-detail79]:not(.searching58)>:is(.top,h2,.settings-search38){display:none!important}
:root #app .settings-shell[data-detail79]:not(.searching58)>.settings-detail55{margin-top:0}
:root #app .settings-shell .changes-panel79{background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;padding:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root #app .changes-panel79::before,:root #app .changes-panel79::after{display:none!important}
:root #app .changes78{gap:8px}
:root #app .changes78 details{padding:9px 12px;min-width:0}
:root #app .changes78 summary{min-height:34px;gap:6px;list-style:none!important}
:root #app .changes78 summary::before,:root #app .changes78 summary::after{content:none!important;display:none!important}
:root #app .changes78 summary::-webkit-details-marker{display:none}
:root #app .changes78 summary>div{min-width:0;flex:1}
:root #app .changes78 summary .change-arrow79{flex:none;transform:rotate(0deg);width:16px;height:16px;transition:none}
:root #app .changes78 details[open]>summary .change-arrow79{transform:rotate(90deg)}
:root[data-motion=on][data-expand-anim32=on] #app .changes78 summary .change-arrow79{transition:transform var(--motion-ms,180ms) ease}
:root #app .changes78 .current-label79{color:var(--accent);margin-inline-start:4px}
:root #app .changes78 li{padding:2px 0;line-height:1.5}
:root #app .changes78 ul{margin-top:6px}
:root #app .mj22-about-card [data-act="social78:x"] svg,:root #app .mj22-about-card [data-act="social78:x"] svg path{fill:currentColor!important;stroke:none!important}
:root #app .mj22-about-card [data-act="social78:telegram"] svg,:root #app .mj22-about-card [data-act="social78:telegram"] svg path{fill:none!important;stroke:currentColor!important;stroke-width:1.7!important;stroke-linecap:round;stroke-linejoin:round}
:root #app .inline-format29 .bold-menu78{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;min-width:0;max-width:100%;padding:8px;border:1px solid var(--border);border-radius:var(--r32,12px);background:color-mix(in srgb,var(--surface2) 45%,transparent)}
:root #app .bold-head79{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
:root #app .bold-head79 strong{flex:1;min-width:0;overflow-wrap:anywhere}
:root #app .bold-head79 output{color:var(--accent);font-variant-numeric:tabular-nums;white-space:nowrap}
:root #app .bold-head79 button{padding:4px;flex:none;min-width:30px;min-height:30px;color:var(--muted)}
:root #app .bold-head79 button svg{width:16px;height:16px}
:root #app .bold-menu78 .bold-pair78{grid-template-columns:repeat(2,minmax(0,1fr));padding:6px;gap:4px;line-height:1.5}
:root #app .bold-pair78>div{min-width:0;overflow-wrap:anywhere}
:root #app .bold-menu78 .bold-foot78{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) minmax(0,1fr);text-align:center;gap:2px;overflow-wrap:anywhere}
:root #app .bold-menu78 input[type=range]{appearance:none;-webkit-appearance:none;width:100%;min-width:0;min-height:24px;height:24px;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;touch-action:pan-x}
:root #app .bold-menu78 input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:999px;background:linear-gradient(to right,var(--accent) 0 var(--range-fill54,50%),color-mix(in srgb,var(--muted) 23%,var(--surface2)) var(--range-fill54,50%) 100%)}
:root #app .bold-menu78 input[type=range]::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--accent);border:0;margin-top:-5.5px}
:root #app .fmt-icon79{display:block;width:1.25em;height:1.25em;flex:none;margin:auto;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
:root #app .fmt-icon-text79{display:inline-block;line-height:1.1}
:root #app .fmt-key27[data-icon79=b][data-fmt27=highlight] .fmt-icon-text79{border-radius:3px;background:color-mix(in srgb,currentColor 14%,transparent);padding:0 3px}
:root #overlay .reader-meta-flow79{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ctxGapA3,6px);min-width:0;max-width:100%}
:root #overlay .reader-meta-flow79>.subchips{display:contents}
:root #overlay .reader-meta-flow79 :is(.reader-group77,.chip){flex:0 1 auto;max-width:100%;min-width:0;overflow-wrap:anywhere;white-space:normal;align-items:center;line-height:1.35}
:root #overlay .reader-meta-flow79 :is(.reader-group77,.chip)>span{min-width:0;overflow-wrap:anywhere}
:root #overlay .reader-meta-flow79 :is(.reader-group77,.chip)>svg{width:var(--subinfoIconA4,14px);height:var(--subinfoIconA4,14px);flex:none}
:root #overlay .reader-meta-flow79[data-style79=b]>.reader-group77{font-size:var(--subinfoFontA4,12px);padding:var(--capPadBlockA8,3px) var(--subinfoPadA4,8px);min-height:var(--subinfoHeightA6,28px);border-radius:var(--subinfoRadiusA4,24px);border:var(--subinfoBorderA5,1px) solid var(--border);background:var(--surface2)}
:root[data-subinfo-style-a6=glass] #overlay .reader-meta-flow79[data-style79=b]>.reader-group77{background:color-mix(in srgb,var(--surface2) var(--subinfoAlphaA5,100%),transparent);backdrop-filter:var(--glass-frost45)}
:root[data-subinfo-style-a6=fill] #overlay .reader-meta-flow79[data-style79=b]>.reader-group77{background:color-mix(in srgb,var(--soft) var(--subinfoAlphaA5,100%),transparent)}
:root[data-subinfo-style-a6=outline] #overlay .reader-meta-flow79[data-style79=b]>.reader-group77,:root[data-subinfo-style-a6=plain] #overlay .reader-meta-flow79[data-style79=b]>.reader-group77{background:transparent}
:root[data-subinfo-style-a6=plain] #overlay .reader-meta-flow79[data-style79=b]>.reader-group77{border-color:transparent}
:root #overlay .reader-meta-flow79[data-style79=c] .subchips .chip{background:none!important;background-image:none!important;box-shadow:none!important;border:0!important;backdrop-filter:none!important;padding:2px 0!important;min-height:0!important;font-size:inherit!important;gap:4px}
/* Place separators in the gap, not in the flex sizing calculation. Hide on
   every new line, so a separator can never occupy a row by itself. */
:root #overlay .reader-meta-flow79[data-style79=c]{column-gap:max(10px,var(--ctxGapA3,6px))}
:root #overlay .reader-meta-flow79[data-style79=c] :is(.reader-group77,.chip){position:relative}
:root #overlay .reader-meta-flow79[data-style79=c] :is(.reader-group77,.chip)::before{content:'·'!important;position:absolute;left:calc(-1 * max(5px,var(--ctxGapA3,6px)/2));top:50%;transform:translate(-50%,-50%);display:block!important;background:none!important;border:0!important;box-shadow:none!important;width:auto;height:auto;color:var(--muted);pointer-events:none}
:root #overlay .reader-meta-flow79[data-style79=c] [data-leading79]::before{visibility:hidden!important}

`;document.head.append(css79);
function syncReaderSeparators79(flow){if(!flow?.isConnected)return;const edge=flow.getBoundingClientRect().left,items=[...flow.querySelectorAll('.reader-group77,.subchips .chip')],starts=items.map(n=>Math.abs(n.getBoundingClientRect().left-edge)<2);items.forEach((n,i)=>n.toggleAttribute('data-leading79',i===0||starts[i]))}
const iconPaths79={bold:'<path d="M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 0 1 0 8H6z"/>',italic:'<path d="M11 4h8M5 20h8M15 4 9 20"/>',strike:'<path d="M4 12h16M16.5 7.5C15.8 5.2 9 3.4 7 7c-2 4 9 5 9 9 0 4-7 5-10 1"/>',underline:'<path d="M6 4v8a6 6 0 0 0 12 0V4M4 21h16"/>',highlight:'<path d="m5 15 10-10 4 4L9 19H5v-4ZM3 22h18"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/>',bullet:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',number:'<path d="M10 5h11M10 12h11M10 19h11M3 3h2v6M3 9h4M3 14c4-3 5 1 2 3l-2 2h4"/>',indent:'<path d="M3 5h18M3 19h18M10 9h11M10 15h11M3 9l3 3-3 3"/>',outdent:'<path d="M3 5h18M3 19h18M10 9h11M10 15h11M6 9l-3 3 3 3"/>',left:'<path d="M3 5h18M3 10h12M3 15h18M3 20h12"/>',center:'<path d="M3 5h18M6 10h12M3 15h18M6 20h12"/>',right:'<path d="M3 5h18M9 10h12M3 15h18M9 20h12"/>',rule:'<path d="M3 12h18"/>'};
function applyFormatIcons79(panel){if(!panel)return;const style=state.settings.formatIconStyle79||'a';for(const b of panel.querySelectorAll('.fmt-key27[data-fmt27]')){const key=b.dataset.fmt27;if(!iconPaths79[key])continue;if(b._classic79===undefined)b._classic79=b.innerHTML;if(b.dataset.icon79===style)continue;b.dataset.icon79=style;if(key==='highlight')b.innerHTML=highlightIcon80();else if(style==='a')b.innerHTML=`<svg class="fmt-icon79" viewBox="0 0 24 24" aria-hidden="true">${iconPaths79[key]}</svg>`;else if(style==='b'&&['bold','italic','strike','underline','highlight','code'].includes(key)){const html={bold:'<b>B</b>',italic:'<i style="font-family:serif">I</i>',strike:'<s>S</s>',underline:'<u>U</u>',highlight:'A',code:'&lt;/&gt;'}[key];b.innerHTML='<span class="fmt-icon-text79">'+html+'</span>'}else b.innerHTML=b._classic79}}
// B31: complete panel structure and icons before reading geometry. Reposition
// immediately in this task so that no unplaced frame is painted.
const format79base=mountFormat29;
mountFormat29=function(){
 const r=format79base(),panel=app.querySelector('.inline-format29');
 if(!panel)return r;
 applyFormatIcons79(panel);
 formatState32();
 measureDock46();
 placeFormat44();
 return r
};
const highlight79base=openHighlightPaletteB2;openHighlightPaletteB2=function(panel){removeFormatExtra80(panel?.querySelector('.bold-menu78:not([data-closing80])'),panel);return highlight79base(panel)};
const validStyle79=(v)=>['a','b','c'].includes(v);
const cfg79base=cfgValueOk;cfgValueOk=function(k,v,d){return ['formatIconStyle79','readerMetaStyle79'].includes(k)?validStyle79(v):cfg79base(k,v,d)};
function settingsOptions79(g){const defs=g.id==='format'?[['formatIconStyle79','格式图标样式',[['a','线性图标'],['b','文字图标'],['c','经典图标']]]]:g.id==='editing'?[['readerMetaStyle79','阅读资料显示样式',[['a','混合样式'],['b','胶囊样式'],['c','极简样式']]]]:[];for(const d of defs){if(g.p.querySelector('[data-pref49='+d[0]+']'))continue;const foot=g.nodes.find(n=>n.matches('.card-reset47')),reset=foot?.querySelector('[data-reset-card47]');const n=row54(g.p,d);n.dataset.group55=g.id;if(foot){foot.before(n);g.nodes.splice(g.nodes.indexOf(foot),0,n)}else g.nodes.push(n);if(reset){const keys=[...new Set([...reset.dataset.resetCard47.split(',').filter(Boolean),d[0]])];reset.dataset.resetCard47=keys.join(',');bindResetsA3();}enhanceSelects();markPrefs49(n)}}
const group79base=groupOptions75;groupOptions75=function(g){group79base(g);settingsOptions79(g)};
const setup79base=setupGroups55;setupGroups55=function(){setup79base();for(const g of groups55)settingsOptions79(g)};
