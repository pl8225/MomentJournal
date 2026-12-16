/* V63: route metadata is independent of the concrete control tree.
 * Contract checked against the legacy registry by trial07-b9.py. Only inert
 * labels live here. Security state and all values come from live builders. */
const settingsIndex63=[
 ["appearance", "theme", "主题与配色"],
 ["appearance", "size", "字体与界面大小"],
 ["motion", "motion", "动画与交互"],
 ["appearance", "interface", "界面细节"],
 ["appearance", "glass", "全局玻璃外观"],
 ["appearance", "bottom", "底部导航栏"],
 ["appearance", "settingsnav", "设置导航栏"],
 ["appearance", "editbar", "编辑页顶部栏"],
 ["appearance", "cards", "全局卡片外观"],
 ["stamps", "calendar", "日历外观"],
 ["appearance", "dialogs", "弹窗与菜单"],
 ["editor", "context", "记录资料卡片"],
 ["editor", "basics", "编辑基础"],
 ["editor", "layout", "记录布局"],
 ["editor", "editing", "编辑体验"],
 ["home", "browse", "快捷浏览"],
 ["home", "renderMode101", "列表渲染模式"],
 ["editor", "format", "格式面板"],
 ["editor", "rows", "默认记录栏"],
 ["editor", "substances", "常用物质名称"],
 ["stamps", "timestamp", "时间戳格式"],
 ["stamps", "date", "日期显示格式"],
 ["stamps", "timestampLook", "时间戳外观"],
 ["editor", "toolorder", "工具栏位置与排序"],
 ["editor", "workspace", "正文工具栏与卡片外观"],
 ["bluetooth", "ranges", "测量范围"],
 ["bluetooth", "chips", "胶囊与测量按钮"],
 ["bluetooth", "device", "设备与采集"],
 ["bluetooth", "hrcapsule", "首页记录胶囊"],
 ["data", "backup", "备份与恢复"],
 ["about", "config", "设置配置与恢复默认"],
 ["home", "trash", "回收站与记录"],
 ["security", "security", "密码与隐私"],
 ["motion", "deletion", "删除提醒"],
 ["about", "about", "关于"],
 ["home", "home56", "首页布局"],
 ["appearance", "settingslayout56", "设置布局与动画"],
 ["home", "homeMulti57", "首页多选"],
 ["editor", "recordGridTrial01", "记录网格布局"],
 ["editor", "highlightB3", "背景高亮显示"],
 ["editor", "editorAssistB4", "编辑辅助布局"],
 ["editor", "rowlayoutA3", "正文记录行"],
 ["editor", "capsulesA3", "胶囊外观"],
 ["editor", "rowbarA3", "记录行多选工具栏"],
 ["motion", "logoA3", "快捷交互"],
 ["stamps", "pickerA5", "日期时间选择器"],
 ["editor", "pageA4", "记录页面布局"],
 ["editor", "contextA4", "资料卡片布局"],
 ["editor", "capsuleDetailA4", "胶囊精细外观"],
 ["appearance", "iconsA4", "应用图标"],
 ["appearance", "scrolltopA6", "返回顶部按钮"],
 ["data", "recoveryA7", "设备恢复点（后台）"],
 ["editor", "rowDragB5", "记录行拖动长按时间"],
 ["editor", "gridSpacingTrial06", "网格独立排版"],
 ["appearance", "detailStickyTrial06", "设置子页面标题吸顶"],
 ["editor", "cardHeightB6", "卡片自适应高度"],
 ["editor", "viewLayoutB9", "独立视图布局"],
 ["about", "perfT7B3", "性能采样"]
];
for(const page of settingsIndex63)page[0]=routes75.get(page[1])||page[0];
const extraPanels705={rowbarA3:rowOrderUIA3,pickerA5:addPickerPreviewA4,contextA4:contextPreviewA4,capsuleDetailA4:capsulePreviewA4};
const factories63=new Map([
 ...Object.keys(groups72).map(key=>[key,()=>groups72[key]]),
 ['pickerA5',()=>defsA4(a4Defs.picker)],
 ['contextA4',()=>defsA4(a4Defs.context)],
 ['capsuleDetailA4',()=>defsA4(a4Defs.capsule)],
 ['rowDragB5',()=>b5RowDragDefs],
 ['gridSpacingTrial06',()=>b4GridDefs],
 ['detailStickyTrial06',()=>[['settingsDetailStickyTrial06','设置子页面标题吸顶','check']]],
 ['cardHeightB6',()=>cardDefsB6],
 ['pageA4',()=>defsA4(a4Defs.page)],
 ['scrolltopA6',()=>defsA4(a4Defs.more.filter(d=>d[0].startsWith('top')&&!['topRightA6','topBottomA7'].includes(d[0])))]
]);
function isIndex63(){return view==='settings'&&sh55?.isConnected&&sh55.hasAttribute('data-index63')}
function glassPanel63(group){
 const panel=document.createElement('div');panel.className='panel hr-diy41';
 const title=document.createElement('h3');title.textContent=tr(group.title);panel.append(title);
 const controls=[['glass41','全局玻璃外观','check'],['glassOpacity41','玻璃不透明度',0,100,'%'],['glassBlur41','玻璃模糊强度',0,40,' px']];
 for(const [key,text,type,max,unit] of controls){
  const row=document.createElement('label'),label=document.createElement('span'),input=document.createElement('input');
  row.className='pref32';label.textContent=tr(text);input.dataset.pref41=key;row.append(label,input);
  if(type==='check'){input.type='checkbox';input.checked=state.settings[key]}
  else{
   input.type='range';input.min=0;input.max=max;input.value=state.settings[key];
   const out=document.createElement('output');out.textContent=input.value+unit;row.append(out);
  }
  panel.append(row);
 }
 wirePanel41(panel,state.settings);
 const toggle=panel.querySelector('[data-pref41=glass41]');
 const sync=()=>{for(const x of panel.querySelectorAll('[data-pref41][type=range]'))x.disabled=!toggle.checked};
 toggle.addEventListener('change',sync);sync();
 const advanced=document.createElement('div');advanced.className='appearance54';panel.append(advanced);
 row54(advanced,['glassHighlight54','表面高光强度',0,100,'%']);
 row54(advanced,['glassShadow54','玻璃阴影强度',0,100,'%']);
 reset54(panel,['glass41','glassOpacity41','glassBlur41','glassHighlight54','glassShadow54']);
 sh55.querySelector('#settings-appearance').append(panel);
 Object.assign(group,{p:panel,nodes:[...panel.children],adv:[advanced]});
 group.nodes.forEach(n=>n.dataset.group55=group.id);installGlassMode63();
}
function corePanel63(g){
 const panel=document.createElement('div');panel.className='panel';
 sh55.querySelector('#settings-'+g.sec).append(panel);
 if(g.id==='motion'){
  mountMotion63(panel);mountDamp63(panel);mountReorder63(panel);
 }else{
  panel.innerHTML=appearancePanel()+`<div class="setting"><div>主题模式<p>深色、浅色或跟随系统</p></div>${setSelect('theme',[['dark','深色'],['light','浅色'],['system','跟随系统']])}</div>`;
  wireAppearance63(panel);
  panel.querySelector('[data-setting=theme]').onchange=e=>{
   state.settings.theme=e.target.value;save();applyTheme();rerenderSettings();
  };
  decorateColors33();localize(panel);
 }
 Object.assign(g,{p:panel,nodes:[...panel.children]});
 g.nodes.forEach(node=>node.dataset.group55=g.id);
 if(g.id==='motion')installMotion63();
}
// The classic renderer sources these actions from three different settings
// sections. Feed the same layout, status and event handlers a local container.
function backupPanel63(g){
 const panel=document.createElement('div');
 panel.className='panel';
 panel.innerHTML=button32('backup','创建完整备份','menuitem')+
  button32('import','导入数据','menuitem')+button32('exportall','导出普通记录','menuitem')+
  `<div class="setting-block32"><label class="pref32"><span>${text32('自动本地备份')}</span><input type="checkbox" data-bool32="backup32"></label>
    <p class="muted mini32"></p>${button32('localbackup32','本地备份管理')} ${button32('stats32','记录统计')}</div>`+
  button32('clear','清空全部记录','menuitem danger mj22-danger','trash');
 const toggle=panel.querySelector('[data-bool32]');
 toggle.checked=state.settings.backup32;
 toggle.onchange=()=>set32('backup32',toggle.checked);
 sh55.querySelector('#settings-data').append(panel);
 Object.assign(g,{p:panel,nodes:[...panel.children]});
 g.nodes.forEach(n=>n.dataset.group55=g.id);
 mountFolder63();
 mountBackupStatus63();
 layoutBackupA2();
 localize(panel);
}
// Build from the same password, lock, native and storage controls as classic.
function securityPanel63(g){
 const section=sh55.querySelector('#settings-security');
 mountPassword63(section);
 const panel=section.querySelector('.security21');
 mountLock63(panel);
 mountRemovePassword63(panel);
 Object.assign(g,{p:panel,nodes:[...panel.children]});
 g.nodes.forEach(n=>n.dataset.group55=g.id);
 mountBio63();
 mountStoreInfo63();
 splitSecurity63();
 localize(panel);
}
const corePanelIds63=new Set(['motion','theme','glass','backup','security','iconsA4']);
function buildPanel63(id){
 const group=groups55.find(g=>g.id===id),factory=factories63.get(id);
 if(!group||(!factory&&!corePanelIds63.has(id)&&id!=='renderMode101'))return false;
 if(group.nodes.length)return true;
 if(id==='renderMode101')virtualModePanel101(group);
 else if(id==='glass')glassPanel63(group);
 else if(id==='backup')backupPanel63(group);
 else if(id==='security')securityPanel63(group);
 else if(id==='iconsA4')Object.assign(group,makeIconGroup705());
 else if(corePanelIds63.has(id))corePanel63(group);
 else{
 const count=groups55.length;
 addGroupA3(group.sec,id,group.title,factory(),extraPanels705[id]);
 if(groups55.length!==count+1)return false;
 Object.assign(group,groups55.pop());
 if(id==='rowlayoutA3'||id==='rowbarA3')extendRows72(group,id==='rowlayoutA3'?a4Defs.rows:a4Defs.bar);
 if(['rowlayoutA3','rowbarA3','contextA4','capsuleDetailA4','scrolltopA6'].includes(id))installPreviewA6(group);
 if(id==='capsuleDetailA4')capsuleTabsA6(group);
 localize(group.p);
 }
 wireNumbers49();wireControls54();enhanceSelects();bindResetsA3();markPrefs49(group.p);groupOptions75(group);
 return true;
}
const localeTheme63=applyTheme;
applyTheme=function(...args){syncLocale63();return localeTheme63(...args)};
const fullSettings63=renderSettings;
let mountingFull63=false;
function hydrateSettings63(){
 if(mountingFull63||view!=='settings')return;
 clearDecorT7B2();settingsCacheA5=null;
 mountingFull63=true;
 try{
  fullSettings63();
  syncHeader43();syncSticky42();syncBottom44();syncSettingsDetailB4();
 }finally{mountingFull63=false}
}
function mountIndex63(){
 clearDecorT7B2();settingsCacheA5=null;
 groups55=settingsIndex63.map(([sec,id,title])=>({sec,id,title,nodes:[],adv:[],p:document.createElement('div')}));
 categories56.splice(0,categories56.length,...categoriesA4);
 if(!categoriesA4.some(([key])=>key===settingsAnchor))settingsAnchor='appearance';
 overviewBox56=returnBox56=null;
 const buttons=categoriesA4.map(([k,title,,ic])=>`<button type="button" data-section-nav="${k}" aria-label="${esc(tr(title))}">${icon(ic)}${esc(tr(title))}</button>`).join('');
 const sections=categoriesA4.map(([k,title])=>`<section class="settings-section" id="settings-${k}"><div class="settingsgroup">${esc(tr(title))}</div></section>`).join('');
 app.innerHTML=`<div class="shell settings-shell" data-index63>${header('个性化与数据')}<h2>${esc(tr('设置'))}</h2><div class="settings-nav">${buttons}</div>${sections}</div>${nav()}`;
 // Reuse the real search, mode, quick links and filter widgets. No shadow
 // copy of their listeners or duplicated preference persistence.
 localize(app);mountSearch38();mountSettingsShell63(true);
 mountMode63();mountFilter63();filterUIA5();syncSettingsDetailB4();
 syncHeader43();syncSticky42();mountScrollTop37();
 if(diagOn57)diagCache57('settings-index','built');
}
renderSettings=function(){
 const mode=state.settings.settingsMode56;
 if(mountingFull63||mode==='classic'||modified58||detail55||settingsQuery38.trim()||
    (returningSettingsA5&&settingsCacheA5&&state.settings.rememberSettings42&&settingsCacheA5.state===state&&settingsCacheA5.key===cacheKeyA5()))
  return fullSettings63();
 try{mountIndex63()}catch(error){
  console.warn('Settings index unavailable',error.name);
  hydrateSettings63();
 }
};
const openPanel63=openSettings55;
openSettings55=function(sec,id='',target=null){
 if(id&&isIndex63()){
  let ready=false;
  try{ready=buildPanel63(id)}catch(error){console.warn('Panel fallback',id,error.name)}
  if(!ready)hydrateSettings63();
 }
 return openPanel63(routes75.get(id)||oldCategoryA4(sec),id,target);
};
const searchBefore63=search55;
search55=function(event){
 if(!mountingFull63&&isIndex63()&&field55.value.trim()){
  if(event?.isComposing)return;
  const text=field55.value,focused=field55===document.activeElement;
  const start=field55.selectionStart,end=field55.selectionEnd;
  settingsQuery38='';
  hydrateSettings63();
  field55.value=text;
  if(focused){field55.focus({preventScroll:true});field55.setSelectionRange(start,end)}
  if(overviewBox56)overviewBox56.hidden=true;
 }
 return searchBefore63.apply(this,arguments);
};

