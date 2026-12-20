/* Trial06 B4: original context surface, scroll-linked clipping; independent grid preferences.
   No record schema, security, storage timing or native bridge changes. */
function prefsTrial06B4(st={}){
 const n=(k,min,max,d)=>st[k]!==null&&st[k]!==undefined&&st[k]!==''&&Number.isFinite(+st[k])?Math.max(min,Math.min(max,Math.round(+st[k]))):d;
 return {rowDragHoldB5:n('rowDragHoldB5',0,900,350),contextFadeTrial06:st.contextFadeTrial06!==false,contextFadeStrengthTrial06:n('contextFadeStrengthTrial06',0,100,65),contextFadeRangeTrial06:n('contextFadeRangeTrial06',8,80,40),gridOwnSpacingTrial06:st.gridOwnSpacingTrial06===true,gridPadTrial06:n('gridPadTrial06',4,32,12),gridGapXTrial06:n('gridGapXTrial06',0,32,12),gridGapYTrial06:n('gridGapYTrial06',0,32,12),settingsDetailStickyTrial06:st.settingsDetailStickyTrial06!==false};
}
function gridDateTextB4(value){
 // Preserve the formatted string verbatim, but keep complete weekday/time tokens together.
 return String(value).split(/((?:星期|週|周)[一二三四五六日天]|[月火水木金土日]曜日|\b(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b|\d{1,2}:\d{2}(?::\d{2})?)/gi).map((x,i)=>i%2?`<span class="date-unit-b4">${esc(x)}</span>`:esc(x)).join('');
}
const b5RowDragDefs=[['rowDragHoldB5','记录行拖动长按时间',0,900,' ms',50]];
const b4PrefDefs=[['contextFadeTrial06','资料卡片渐变渐隐','check'],['contextFadeStrengthTrial06','渐隐强度',0,100,'%'],['contextFadeRangeTrial06','渐变范围',8,80,' px',2]];
const b4GridDefs=[['gridOwnSpacingTrial06','独立网格间距','check'],['gridPadTrial06','网格内边距',4,32],['gridGapXTrial06','网格横向间距',0,32],['gridGapYTrial06','网格纵向间距',0,32]];
for(const [k,v] of Object.entries({
 '记录行拖动长按时间':['Row drag hold time','記錄行拖動長按時間','行ドラッグ長押し時間'],
 '资料卡片渐变渐隐':['Context fade','資料卡片漸變漸隱','資料カードのフェード'],
 '渐隐强度':['Fade strength','漸隱強度','フェード強度'],'渐变范围':['Fade range','漸變範圍','フェード範囲'],
 '独立网格间距':['Independent grid spacing','獨立網格間距','グリッド間隔を個別設定'],
 '网格内边距':['Grid padding','網格內邊距','グリッド余白'],'网格横向间距':['Grid horizontal gap','網格橫向間距','グリッド横間隔'],'网格纵向间距':['Grid vertical gap','網格縱向間距','グリッド縦間隔'],
 '设置子页面标题吸顶':['Sticky settings detail title','設定子頁面標題置頂','設定詳細タイトルの固定'],
 '资料卡片渐隐参数':['Context fade preferences','資料卡片漸隱參數','資料カードのフェード設定'],
 '网格独立排版':['Independent grid layout','網格獨立排版','グリッド個別配置']
})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
const cfgBeforeTrial06B4=cfgValueOk;
cfgValueOk=function(k,v,d){let def=[...b4PrefDefs,...b4GridDefs,...b5RowDragDefs].find(x=>x[0]===k);if(def&&typeof def[2]==='number'&&(!Number.isInteger(v)||v<def[2]||v>def[3]))return false;return cfgBeforeTrial06B4(k,v,d)};
const cssTrial06B4=document.createElement('style');cssTrial06B4.id='trial06-b4';cssTrial06B4.textContent=`
/* Avoid WebView's double-tap wait on route buttons while allowing pan and pinch. */
:root #app>.nav:not(.nav-preview41) button[data-act],
:root #app .editbar button[data-act=back],
:root #app .overview-categories56 button{touch-action:manipulation}
:root #app .grid-card-trial01 .date-unit-b4{white-space:nowrap;display:inline-block;max-width:100%;overflow-wrap:normal}
:root #app .grid-card-trial01>.grid-footer-b3{margin-top:auto;gap:0 4px;align-items:center}
:root #app .grid-card-trial01 .grid-count-trial01{flex:1 1 82px;min-width:0}
:root #app .grid-card-trial01 .grid-count-trial01>span{white-space:normal;word-break:keep-all;max-width:100%;overflow-wrap:anywhere}
:root #app .grid-card-trial01>.grid-footer-b3>.entry-more19{flex:0 0 auto;min-width:32px}
:root:not([data-grid-own-trial06=on]) #app .grid-section-trial01{--grid-inherit-gap-b5:min(var(--card-gap54,var(--gap32,12px)),14px);column-gap:var(--grid-inherit-gap-b5)!important}
:root:not([data-grid-own-trial06=on]) #app .grid-section-trial01[data-height-trial01=waterfall][data-ready-trial01]>.grid-card-trial01:not([data-column-trial01=full]){width:calc((100% - var(--grid-inherit-gap-b5))/2)}
:root[data-grid-own-trial06=on] #app .grid-section-trial01{--card-gap54:var(--grid-gap-x-trial06);column-gap:var(--grid-gap-x-trial06)!important;row-gap:var(--grid-gap-y-trial06)!important;--padding54:var(--grid-pad-trial06)}
:root[data-grid-own-trial06=on] #app .grid-section-trial01>.entry.grid-card-trial01{--padding54:var(--grid-pad-trial06)}
/* The detail title is the original back/title/favorite row, not a floating duplicate. */
:root[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden]){position:sticky;top:var(--settings-detail-top-b4,var(--safeTopA2,0px));z-index:44;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding-block:8px;isolation:isolate}
:root[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{content:'';position:absolute;left:var(--detail-left-b5,0px);width:var(--detail-width-b5,100%);top:calc(-1 * var(--safeTopA2,0px));bottom:-16px;background:linear-gradient(to bottom,var(--bg) 0,var(--bg) calc(100% - 16px),transparent 100%);z-index:-1;pointer-events:none}
:root #app .hr-own-line{min-width:0;max-width:100%}
:root #app .home56 .compact-filters56:has(.hr-capsule41[data-position=chips]){flex-wrap:wrap;align-items:center}
:root #app .home56 .compact-filters56:has(.hr-capsule41[data-position=chips])>.chips{max-width:100%;flex:0 1 auto;flex-wrap:wrap;overflow:visible!important}
:root #app .home56 .compact-filters56:has(.hr-capsule41[data-position=chips])>.group-strip{flex:1 1 100px;min-width:100px}
:root #app .home56 .chips>.hr-capsule41[data-position=chips]{margin-left:0;flex:0 1 auto;max-width:100%;min-width:0}
:root #app .home56 .compact-filters56[data-cap-full-b5]>.group-strip{flex-basis:100%}
:root #app .home56 .group-strip .select-trigger>svg{flex:none;margin-inline-start:auto}
:root #app .journal-line .grip32{touch-action:pan-y!important}
:root #app .journal-line .grip32.armed-grip-b5{color:var(--accent);background:var(--soft)}
:root #app .hr-capsule41[data-float=true]{touch-action:pan-y}
:root #app .hr-capsule41[data-float=true].drag41{touch-action:none}
:root #app .hr-capsule41:not([data-float=true]){min-width:0;max-width:100%;white-space:normal;flex-shrink:1;height:auto;min-height:var(--cap-height41,32px)}
:root #app .hr-capsule41:not([data-float=true]) .hr-cap-text41{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
:root #app .hr-capsule41:not([data-float=true])>svg{flex:none}
`;document.head.append(cssTrial06B4);
function applyTrial06B4Theme(){let r=document.documentElement,s=state.settings;r.dataset.gridOwnTrial06=s.gridOwnSpacingTrial06?'on':'off';r.dataset.settingsDetailStickyTrial06=s.settingsDetailStickyTrial06?'on':'off';for(const [k,v] of [['--grid-gap-x-trial06',s.gridGapXTrial06],['--grid-gap-y-trial06',s.gridGapYTrial06],['--grid-pad-trial06',s.gridPadTrial06]])setVar52(r,k,v+'px')}
const applyThemeBeforeTrial06B4=applyTheme;applyTheme=function(){let out=applyThemeBeforeTrial06B4();applyTrial06B4Theme();if(view==='editor')scheduleDock46();return out};
const setupBeforeTrial06B4=setupGroups55;
setupGroups55=function(){setupBeforeTrial06B4();
 // addGroupA3 uses the existing per-group control, search, numeric editing and reset contracts.
 addGroupA3('editor','rowDragB5','记录行拖动长按时间',b5RowDragDefs);

 addGroupA3('editor','gridSpacingTrial06','网格独立排版',b4GridDefs);
 addGroupA3('appearance','detailStickyTrial06','设置子页面标题吸顶',[['settingsDetailStickyTrial06','设置子页面标题吸顶','check']]);
 wireNumbers49();wireControls54();enhanceSelects();bindResetsA3();markPrefs49();
};
/* V73 removes only context-card sticky geometry; drag cancellation on route changes remains. */
const goBeforeContextTrial06=go;go=function(v){if(v!=='editor'&&drag32)endDrag32({pointerId:drag32.p,type:'pointercancel'});return goBeforeContextTrial06(v)};
const editorBeforeContextTrial06=editor;editor=function(){if(drag32)endDrag32({pointerId:drag32.p,type:'pointercancel'});return editorBeforeContextTrial06()};
// One interruptible, distance-adaptive scroll path for the existing back-to-top and repeated home navigation.
let topFrameTrial06=0;
function cancelTopTrial06(){if(topFrameTrial06){cancelAnimationFrame(topFrameTrial06);topFrameTrial06=0}}
function scrollTopTrial06B4(){cancelTopTrial06();const start=scrollY,from=view;if(!motion20()||start<2){scrollTo({top:0,behavior:'instant'});return}let t=performance.now(),duration=Math.min(450,Math.max(180,180+Math.sqrt(start)*3));function tick(now){if(view!==from){cancelTopTrial06();return}const p=Math.min(1,Math.max(0,(now-t)/duration));scrollTo({top:start*Math.pow(1-p,3),behavior:'instant'});topFrameTrial06=p<1?requestAnimationFrame(tick):0}topFrameTrial06=requestAnimationFrame(tick)}
for(const type of ['pointerdown','wheel','touchstart','keydown'])window.addEventListener(type,cancelTopTrial06,{passive:true,capture:true});
app.addEventListener('click',ev=>{if(view==='home'&&!multi32&&!overlay.children.length&&!popup&&ev.target.closest('.nav:not(.nav-preview41) [data-act=home]')){ev.preventDefault();ev.stopImmediatePropagation();scrollTopTrial06B4()}},true);

// One observer for the original category navigation, only while settings are mounted.
let settingsStickyObserverB4=null,settingsStickyNavB4=null;
function syncSettingsDetailB4(){
 if(view!=='settings'||!sh55?.isConnected){settingsStickyObserverB4?.disconnect();settingsStickyNavB4=null;return}
 const nav=sh55.querySelector(':scope>.settings-nav'),detail=sh55.querySelector(':scope>.settings-detail55');if(!detail)return;
 if(nav!==settingsStickyNavB4){settingsStickyObserverB4?.disconnect();settingsStickyNavB4=nav;if(nav){settingsStickyObserverB4=new ResizeObserver(syncSettingsDetailB4);settingsStickyObserverB4.observe(nav)}}
 // Overview and category views have no detail surface to measure. Opening
 // a detail calls this same hook again with its visible geometry.
 if(detail.hidden)return;
 const z=state.settings.uiZoom/100||1,cs=nav&&getComputedStyle(nav),safe=parseFloat(getComputedStyle(detail).getPropertyValue('--safeTopA2'))||0;
 const top=nav&&cs.position==='sticky'&&nav.getBoundingClientRect().height>0?Math.max(safe,(parseFloat(cs.top)||0)+nav.getBoundingClientRect().height/z+3):safe;
 setVar52(detail,'--settings-detail-top-b4',top.toFixed(3)+'px');
 const rect=detail.getBoundingClientRect();setVar52(detail,'--detail-left-b5',(-rect.left/z).toFixed(3)+'px');setVar52(detail,'--detail-width-b5',(document.documentElement.clientWidth/z).toFixed(3)+'px');
}
const showSettingsBeforeB4=showSettings55;showSettings55=function(){let r=showSettingsBeforeB4();syncSettingsDetailB4();return r};
const goBeforeSettingsB4=go;go=function(v){let r=goBeforeSettingsB4(v);syncSettingsDetailB4();return r};
window.addEventListener('resize',syncSettingsDetailB4,{passive:true});

// Intl formatter construction was repeated twice for every record date. Weekday strings depend
// only on locale/style/day, not on record text or time; cache seven values per locale/style.
function weekdayTrial06B4(dayIndex,style){
 const locale=uiLocale(),key=locale+'|'+style,cache=weekdayTrial06B4.cache||(weekdayTrial06B4.cache=new Map());
 let days=cache.get(key);if(!days){const f=new Intl.DateTimeFormat(locale,{weekday:style,timeZone:'UTC'});days=Array.from({length:7},(_,i)=>f.format(new Date(Date.UTC(2024,0,7+i,12))));if(cache.size>=16)cache.clear();cache.set(key,days)}return days[dayIndex];
}
// Search only explicit, data-backed long group pickers; ordinary theme/sort choices stay compact.
function searchableSelectTrial06(sel){return ['groupFilter','batchGroup32','assignGroup'].includes(sel.id)}
function mountSelectSearchTrial06(menu,trigger){
 menu.dataset.searchTrial06='true';menu.setAttribute('role','dialog');menu.setAttribute('aria-label',tr('搜索物质分组'));
 const search=document.createElement('div');search.className='select-search-trial06';search.innerHTML=icon('search');
 const input=document.createElement('input');input.type='search';input.autocomplete='off';input.placeholder=tr('搜索物质分组');input.setAttribute('aria-label',input.placeholder);search.append(input);
 const clear=document.createElement('button');clear.type='button';clear.className='iconbtn';clear.innerHTML=icon('x');clear.setAttribute('aria-label',tr('清空搜索'));clear.hidden=true;search.append(clear);
 const list=document.createElement('div');list.className='select-list-trial06';list.setAttribute('role','listbox');list.setAttribute('aria-label',tr('物质分组'));const rows=[...menu.children];list.append(...rows);
 const none=document.createElement('p');none.className='select-empty-trial06 muted';none.textContent=tr('没有匹配内容');none.hidden=true;none.setAttribute('role','status');list.append(none);menu.append(search,list);
 function filter(){let q=input.value.trim().normalize('NFKC').toLocaleLowerCase(),matches=0;for(let row of rows){const show=row.textContent.normalize('NFKC').toLocaleLowerCase().includes(q);row.hidden=!show;if(show)matches++}none.hidden=matches!==0;clear.hidden=!input.value;list.scrollTop=0}
 input.addEventListener('input',filter);clear.addEventListener('pointerdown',e=>e.preventDefault());clear.addEventListener('click',()=>{input.value='';filter();input.focus({preventScroll:true})});
 input.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'){ev.preventDefault();ev.stopPropagation();list.querySelector('.select-opt:not([hidden]):not(:disabled)')?.focus({preventScroll:false})}});
}
let selectFrameB5=0,selectSettleB5=0;
function selectViewportTrial06(){
 if(!popup)return;
 if(popup.menu.dataset.searchTrial06==='true'&&popup.menu.querySelector('input:focus'))suspendSearchChromeB5();
 if(!selectFrameB5)selectFrameB5=requestAnimationFrame(()=>{selectFrameB5=0;positionSelectB5(false)});
 clearTimeout(selectSettleB5);const current=popup;selectSettleB5=setTimeout(()=>{if(popup===current)positionSelectB5(true)},120);
}
function positionSelectB5(settled){
 if(!popup)return;const {menu,trigger}=popup;if(!trigger.isConnected){closeSelect();return}
 if(menu.dataset.searchTrial06!=='true'){closeSelect();return}
 if(!menu.querySelector('input:focus')){const r=trigger.getBoundingClientRect();if(r.bottom<=0||r.top>=innerHeight){closeSelect();return}}
 const v=floatingViewport20(),z=v.z,r=trigger.getBoundingClientRect(),left=v.left/z+8,right=v.right/z-8,top=v.top/z+8,bottom=v.bottom/z-8;
 const width=Math.min(right-left,Math.max(170,r.width/z));if(width<100||bottom-top<85)return;
 const below=r.bottom/z+6,above=r.top/z-6;
 const search=menu.querySelector('.select-search-trial06'),min=Math.max(66,search.offsetHeight+16);
 // Keep the original anchor direction through IME animation. Shrink only the list;
 // if the settled viewport cannot contain even the search field, choose the opposite side.
 let up=menu.dataset.anchorUpB5==='true';let room=up?above-top:bottom-below;
 if(room<min){if(!settled)return;const other=up?bottom-below:above-top;if(other>=min){up=!up;room=other;menu.dataset.anchorUpB5=String(up)}else{ // severe zoom/IME: keep search accessible without closing it
  setVar52(menu,'width',width+'px');setVar52(menu,'left',Math.max(left,Math.min(r.left/z,right-width))+'px');setVar52(menu,'max-height',Math.min(280,bottom-top)+'px');setVar52(menu,'top',top+'px');return;
 }}
 setVar52(menu,'width',width+'px');setVar52(menu,'left',Math.max(left,Math.min(r.left/z,right-width))+'px');setVar52(menu,'max-height',Math.min(280,room)+'px');
 const h=menu.getBoundingClientRect().height/z;setVar52(menu,'top',Math.max(top,up?above-h:below)+'px');
}
cssTrial06B4.textContent+=`
:root .select-pop[data-search-trial06]{display:flex;flex-direction:column;overflow:hidden!important;overflow:clip!important;min-height:0}
:root .select-pop[data-search-trial06] .select-search-trial06{display:flex;align-items:center;gap:5px;flex:none;padding:5px 7px;margin:0 0 4px;border:1px solid var(--border);border-radius:10px;background:var(--surface);min-width:0}
:root .select-pop[data-search-trial06] .select-search-trial06>svg{width:18px;height:18px;flex:none;color:var(--muted)}
:root .select-pop[data-search-trial06] .select-search-trial06 input{min-width:0;width:100%;flex:1;border:0!important;background:none!important;box-shadow:none!important;padding:5px 0!important;outline:none;color:var(--fg)}
:root .select-pop[data-search-trial06] .select-list-trial06{overflow-y:auto;overscroll-behavior:contain;min-height:0;position:relative}
:root .select-pop[data-search-trial06] [hidden]{display:none!important}
:root .select-pop[data-search-trial06] .select-empty-trial06{text-align:center;padding:12px 4px}
`;

// Keep bottom chrome out of the IME transition only; restore after geometry settles.
// The picker remains mounted, and navigation is not permanently hidden if IME is dismissed.
cssTrial06B4.textContent+=`html[data-select-edit-b5] #app>.nav:not(.nav-preview41),html[data-select-edit-b5] #app>.scrolltop35,html[data-select-edit-b5] #app>#activeHrCapsule41[data-float=true]{visibility:hidden!important;pointer-events:none!important}`;
let searchChromeTimerB5=0;
function suspendSearchChromeB5(){clearTimeout(searchChromeTimerB5);document.documentElement.setAttribute('data-select-edit-b5','');searchChromeTimerB5=setTimeout(()=>document.documentElement.removeAttribute('data-select-edit-b5'),180)}
function syncSearchChromeB5(){if(popup?.menu?.dataset.searchTrial06==='true'&&popup.menu.contains(document.activeElement)&&document.activeElement.matches('input[type=search]')){suspendSearchChromeB5()}else if(document.documentElement.hasAttribute('data-select-edit-b5'))suspendSearchChromeB5()}
document.addEventListener('focusin',syncSearchChromeB5);document.addEventListener('focusout',syncSearchChromeB5);
const closeSelectBeforeB5=closeSelect;closeSelect=function(){let r=closeSelectBeforeB5();syncSearchChromeB5();return r};
