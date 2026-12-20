/* B9: confirmed new palettes, contextual group return, opt-in per-view appearance.
   No change to V48 shield, existing glass default or persisted global DIY. */
function prefsB9(st={}){
 const out={},src=st.viewLayoutB9;
 for(const route of ['home','calendar'])for(const mode of ['normal','compact','large','grid']){
  const key=route+':'+mode,p=src?.[key];if(!p||typeof p!=='object'||Array.isArray(p))continue;
  const n=(k,a,b,d)=>typeof p[k]==='number'&&Number.isFinite(p[k])?Math.min(b,Math.max(a,Math.round(p[k]))):d;
  out[key]={enabled:p.enabled===true,pad:n('pad',4,32,12),gapX:n('gapX',0,32,10),gapY:n('gapY',0,32,10),margin:n('margin',0,12,0),title:n('title',12,26,16),body:n('body',10,24,13),aux:n('aux',9,20,11)};
 }
 return {viewLayoutB9:out,motion62:st.motion62===true,glassRenderB9:['quality','balanced','performance','prism'].includes(st.glassRenderB9)?st.glassRenderB9:'quality'};
}
for(const [k,v] of Object.entries({
 '雾青':['Mist teal','霧青','霧青'],'暮粉灰':['Dusty rose','暮粉灰','くすみローズ'],'石墨银':['Graphite silver','石墨銀','グラファイトシルバー'],'琥珀茶':['Amber tea','琥珀茶','琥珀茶'],'暮靛':['Dusk indigo','暮靛','夕暮れインディゴ'],'晨雾白':['Morning mist','晨霧白','朝霧ホワイト'],
 '独立视图布局':['Per-view layout','獨立檢視佈局','ビュー別レイアウト'],'布局目标':['Layout target','佈局目標','対象ビュー'],'启用独立布局':['Use independent layout','啟用獨立佈局','個別レイアウトを使用'],'额外横向边距':['Extra horizontal margin','額外橫向邊距','追加の左右余白'],'卡片标题字号':['Card title size','卡片標題字級','タイトル文字サイズ'],'卡片正文字号':['Card body size','卡片正文字級','本文文字サイズ'],'卡片辅助字号':['Card metadata size','卡片輔助字級','補助文字サイズ'],'继承现有全局及网格设置；启用后仅覆盖所选视图。':['Inherit global and grid settings; enable to override only this view.','繼承現有全域及網格設定；啟用後僅覆蓋所選檢視。','全体とグリッド設定を継承し、有効にしたビューのみ上書きします。'],'恢复此视图的继承设置':['Restore inherited layout for this view','恢復此檢視的繼承設定','このビューの継承設定に戻す'],'横向卡片间距':['Horizontal card gap','橫向卡片間距','カードの横間隔'],'纵向卡片间距':['Vertical card gap','縱向卡片間距','カードの縦間隔']
})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
/* Return source is a short-lived modal context. Nested profile/confirm back still
   goes through the original draft mechanism; only the final manager route changes. */
let directGroupB9=null;
function editGroupFromInfoB9(index){directGroupB9={route:view,y:scrollY};editGroup(index)}
const groupDialogB9Base=groupDialog;
groupDialog=function(resume=false){
 if(resume&&directGroupB9){const target=directGroupB9;directGroupB9=null;closeModal();if(view===target.route)scrollTo(0,target.y);return}
 directGroupB9=null;return groupDialogB9Base(resume);
};
const closeGroupB9Base=closeModal;closeModal=function(...args){const r=closeGroupB9Base(...args);if(!overlay.children.length)directGroupB9=null;return r};
/* Opt-in overrides live on the real record list; no global variables changed and
   no per-scroll handler. Non-enabled views retain V49 cascade exactly. */
const cssLayoutB9=document.createElement('style');cssLayoutB9.id='trial06-b9-layout';cssLayoutB9.textContent=`
:root #app .list[data-layout-b9]{--card-gap54:var(--b9-gap-y);margin-inline:var(--b9-margin);gap:var(--b9-gap-y)!important;min-width:0}
:root #app .list[data-layout-b9] .entry:not(.grid-card-trial01){--padding54:var(--b9-pad);padding-inline:var(--b9-pad)!important;padding-top:var(--b9-pad)!important}
:root #app .list[data-layout-b9] .grid-section-trial01{--card-gap54:var(--b9-gap-x);--grid-inherit-gap-b5:var(--b9-gap-x);column-gap:var(--b9-gap-x)!important;row-gap:var(--b9-gap-y)!important}
:root #app .list[data-layout-b9] .grid-section-trial01>.entry.grid-card-trial01{--grid-pad-b3:var(--b9-pad);padding:var(--grid-pad-b3)!important}
@supports(width:1cqi){:root #app .list[data-layout-b9] .grid-section-trial01>.entry.grid-card-trial01{--grid-pad-b3:min(var(--b9-pad),max(4px,calc((100cqi - var(--b9-gap-x))*.07)))}:root #app .list[data-layout-b9] .grid-section-trial01[data-single-trial01=full]>.entry.grid-card-trial01:last-child:nth-child(odd){--grid-pad-b3:min(var(--b9-pad),max(4px,14cqi))}}
:root #app .list[data-layout-b9] .grid-section-trial01[data-height-trial01=waterfall][data-ready-trial01]>.grid-card-trial01:not([data-column-trial01=full]){width:calc((100% - var(--b9-gap-x))/2)}
:root #app .list[data-layout-b9] .entry .entryhead h3:not([style]){font-size:calc(var(--b9-title)*var(--ui-scale,1))!important}
:root #app .list[data-layout-b9] .entry .entry-preview35{font-size:calc(var(--b9-body)*var(--ui-scale,1))!important}
:root #app .list[data-layout-b9] .entry :is(.entry-dates,.grid-count-trial01,.entryhead>div>small){font-size:calc(var(--b9-aux)*var(--ui-scale,1))!important}
:root #app .list[data-layout-b9] .grid-card-trial01>.grid-footer-b3>.entry-more19 svg{margin-bottom:calc((1.35 * var(--b9-aux) * var(--ui-scale,1) - 16px)/2)}
:root #app .layout-profile-b9 .pref32{min-width:0}
`;document.head.append(cssLayoutB9);
function profileSeedB9(mode){let s=state.settings,g=mode==='grid'&&s.gridOwnSpacingTrial06;return {enabled:false,pad:g?s.gridPadTrial06:s.cardPad54,gapX:g?s.gridGapXTrial06:Math.min(s.cardGap54,14),gapY:g?s.gridGapYTrial06:s.cardGap54,margin:0,title:mode==='large'?21:mode==='compact'?14:16,body:mode==='large'?15:13,aux:11}}
function applyViewLayoutB9(){
 if(!['home','calendar'].includes(view))return;const list=app.querySelector(view==='home'?'#entries':'.calendar-records32 .list');if(!list)return;
 const p=state.settings.viewLayoutB9?.[view+':'+state.settings.cardView];if(!p?.enabled){if(list.hasAttribute('data-layout-b9')){list.removeAttribute('data-layout-b9');for(const k of ['pad','gap-x','gap-y','margin','title','body','aux'])list.style.removeProperty('--b9-'+k);queueGridTrial01()}return}
 list.setAttribute('data-layout-b9','');for(const [k,v] of Object.entries({pad:p.pad,'gap-x':p.gapX,'gap-y':p.gapY,margin:p.margin,title:p.title,body:p.body,aux:p.aux}))setVar52(list,'--b9-'+k,v+'px');queueGridTrial01();
}
const layoutHomeB9Base=renderHome;renderHome=function(){const r=layoutHomeB9Base();applyViewLayoutB9();return r};
const layoutCalendarB9Base=renderCalendar;renderCalendar=function(){const r=layoutCalendarB9Base();applyViewLayoutB9();return r};
let layoutTargetB9='home:grid';
function layoutPanelB9(panel){
 panel.classList.add('layout-profile-b9');
 const row=(name,input)=>{const label=document.createElement('label');label.className='pref32';const span=document.createElement('span');span.textContent=tr(name);label.append(span,input);panel.append(label);return label};
 const select=document.createElement('select');for(const route of ['home','calendar'])for(const [mode,name] of [['normal','标准'],['compact','紧凑'],['large','大卡片'],['grid','网格']]){const o=document.createElement('option');o.value=route+':'+mode;o.textContent=tr(route==='home'?'档案':'日历')+' · '+tr(name);select.append(o)}select.value=layoutTargetB9;select.dataset.layoutTargetB9="";row('布局目标',select);
 const note=document.createElement('p');note.className='muted';note.textContent=tr('继承现有全局及网格设置；启用后仅覆盖所选视图。');panel.append(note);
 const enabled=document.createElement('input');enabled.type='checkbox';enabled.dataset.layoutEnableB9='';row('启用独立布局',enabled);const rows=[];
 for(const [key,name,min,max] of [['pad','卡片内边距',4,32],['margin','额外横向边距',0,12],['gapX','横向卡片间距',0,32],['gapY','纵向卡片间距',0,32],['title','卡片标题字号',12,26],['body','卡片正文字号',10,24],['aux','卡片辅助字号',9,20]]){
  const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step=1;input.dataset.layoutFieldB9=key;const el=row(name,input),out=document.createElement('output');el.append(out);rows.push({key,input,el,out});input.addEventListener('input',()=>{out.textContent=input.value+' px';rangeFill54(input)});input.addEventListener('change',()=>{const p=state.settings.viewLayoutB9?.[layoutTargetB9];if(!p?.enabled)return;p[key]=+input.value;save()});
 }
 function refresh(){const mode=layoutTargetB9.split(':')[1],p=state.settings.viewLayoutB9?.[layoutTargetB9]||profileSeedB9(mode);enabled.checked=p.enabled;for(const {key,input,el,out} of rows){input.value=p[key];input.disabled=!p.enabled;el.hidden=key==='gapX'&&mode!=='grid';out.textContent=input.value+' px';rangeFill54(input)}}
 select.addEventListener('change',()=>{layoutTargetB9=select.value;refresh()});enabled.addEventListener('change',()=>{let map=state.settings.viewLayoutB9||{};map[layoutTargetB9]={...(map[layoutTargetB9]||profileSeedB9(layoutTargetB9.split(':')[1])),enabled:enabled.checked};state.settings.viewLayoutB9=map;save();refresh()});
 const reset=document.createElement('button');reset.type='button';reset.className='secondary';reset.dataset.layoutResetB9='';reset.textContent=tr('恢复此视图的继承设置');reset.onclick=()=>{delete state.settings.viewLayoutB9[layoutTargetB9];save();refresh()};panel.append(reset);refresh();
}
const setupB9Base=setupGroups55;setupGroups55=function(){setupB9Base();const sec=sh55.querySelector('#settings-editor');if(!sec)return;const p=document.createElement('div');p.className='panel';layoutPanelB9(p);sec.append(p);const nodes=[...p.children];groups55.push({sec:'editor',id:'viewLayoutB9',title:'独立视图布局',p,nodes,adv:[]});nodes.forEach(n=>n.dataset.group55='viewLayoutB9');wireControls54();enhanceSelects()};
/* Explicit opt-in render strategies. Existing V49 material is the default and
   is untouched; no saved opacity/highlight/blur parameters are overwritten.
   The alternative paths are for Android evaluation, not a proven speedup. */
function lightGlassB9(){return state.settings.glass41&&['balanced','performance','prism'].includes(state.settings.glassRenderB9)}
const glassCssB9=document.createElement('style');glassCssB9.id='trial06-b9-glass';glassCssB9.textContent=`
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance]) :is(#app,#overlay) :is(.entry,.recent-card35,.recent-list35>a,.panel,.hero,.compact-context,.context-card,.ble-card,.theme-card,.scope-panel44,.hr-trend,.group-card,.stat,.stats32>div,.searchbox,.settings-results38){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .editor-shell>.line-editor{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .editor-shell>.line-editor[data-shield-body-b7]{clip-path:none!important;isolation:isolate}
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .editor-shell>.body-shield-b7:not([hidden]){display:block!important}
/* Match the page-space background. Keep V48's hit testing and small fixed
   corner masks; do not reinstate a moving clip on the long document. */
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .body-shield-b7,
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .body-shield-b7[data-rounded-b7]::before,
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .body-shield-b7[data-rounded-b7]::after{background:linear-gradient(to bottom,var(--bg) 0,var(--bg) calc(var(--safeTopA2,0px) + 2px),transparent calc(var(--safeTopA2,0px) + 84px)),radial-gradient(ellipse at 12% 0%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 54%),radial-gradient(ellipse at 95% 60%,color-mix(in srgb,var(--accent) 5%,transparent),transparent 58%),var(--bg);background-attachment:fixed}
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .body-shield-b7[data-rounded-b7]::before{mask-image:radial-gradient(circle at 100% 100%,transparent calc(var(--shield-radius-b7) - .5px),#000 var(--shield-radius-b7))}
:root[data-glass41=on]:is([data-glass-render-b9=balanced],[data-glass-render-b9=performance],[data-glass-render-b9=prism]) #app .body-shield-b7[data-rounded-b7]::after{mask-image:radial-gradient(circle at 0 100%,transparent calc(var(--shield-radius-b7) - .5px),#000 var(--shield-radius-b7))}
/* In performance mode only, avoid live sampling beneath scrolling chrome.
   Menus/dialogs keep original frost and geometry; they are short-lived. */
:root[data-glass41=on][data-glass-render-b9=performance] #app :is(.nav,.settings-nav,.editbar,.dock46,.v12-toolbar,.context-sticky-b4,.home-fab20,.scrolltop35>span,.hr-capsule41[data-float=true],.selection-bar34,.batch32){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
`;document.head.append(glassCssB9);
for(const [k,v] of Object.entries({'玻璃渲染模式':['Glass render mode','玻璃渲染模式','ガラス描画モード'],'视觉优先（原版）':['Visual priority (original)','視覺優先（原版）','画質優先（従来）'],'均衡模式（实验）':['Balanced (experimental)','均衡模式（實驗）','バランス（試験）'],'流畅优先（实验）':['Performance (experimental)','流暢優先（實驗）','動作優先（試験）'],'实验模式仅改变实时模糊范围，保留原有透明度和高光等参数；可随时切回原版。':['Experimental modes change only the live blur scope and related rendering path, retaining the existing opacity and highlight settings. Return to original at any time.','實驗模式僅改變即時模糊範圍，保留原有透明度和高光等參數；可隨時切回原版。','試験モードではリアルタイムのぼかし範囲のみを変更します。いつでも従来モードに戻せます。']})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
themeKeys32.push('glassRenderB9');
const glassCfgB9Base=cfgValueOk;cfgValueOk=function(k,v,d){if(k==='glassRenderB9'&&!['quality','balanced','performance','prism'].includes(v))return false;return glassCfgB9Base(k,v,d)};
const glassThemeB9Base=applyTheme;applyTheme=function(){document.documentElement.dataset.glassRenderB9=state.settings.glassRenderB9||'quality';const r=glassThemeB9Base();if(view==='editor')scheduleDock46();return r};
const glassGroupB9Base=setupGroups55;setupGroups55=function(){glassGroupB9Base();installGlassMode63()};
function installGlassMode63(){const g=groups55.find(x=>x.id==='glass');if(!g)return;const row=row54(g.p,['glassRenderB9','玻璃渲染模式',[['quality','视觉优先（原版）'],['balanced','均衡模式（实验）'],['performance','流畅优先（实验）'],['prism','新一代玻璃（实验）']]]);const note=document.createElement('p');note.className='muted';note.textContent=tr('新一代玻璃会根据组件调整材质，保留全局参数，可随时切回原版。');const reset=g.p.querySelector('.card-reset47');if(reset){reset.before(row,note);const b=reset.querySelector('[data-reset-card47]');if(b)b.dataset.resetCard47+=',glassRenderB9'}else g.p.append(note);for(const n of [row,note]){n.dataset.group55=g.id;g.nodes.push(n)}wireControls54();enhanceSelects();bindResetsA3()};
const iconsB9Base=quickIcon57;quickIcon57=function(g){return g.id==='viewLayoutB9'?'gridB2':iconsB9Base(g)};
