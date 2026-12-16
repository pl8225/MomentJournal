/* Trial07 B15 / V69.
 * Scope: session-only editor toolbar position, session-only settings position,
 * launcher preview edge cleanup, and semantic icons for every settings group.
 * No journal schema, security format, or native bridge contract changes.
 */

// Toolbar scroll is an in-editor convenience only. Preserve it during a local
// rerender of the same editor, but reset on every new editor visit/record open.
const toolbarKeyB15='momentJournal.toolbar49';
const settingsPositionKeyB15=settingsPositionKey42;
const ephemeralKeysB15=new Set([toolbarKeyB15,settingsPositionKeyB15]);
const storeSetB15=MJStore253.setItem;
MJStore253.setItem=function(key,value){
 if(ephemeralKeysB15.has(String(key)))return;
 return storeSetB15.call(this,key,value);
};
try{
 MJStore253.removeItem(toolbarKeyB15);
 MJStore253.removeItem(settingsPositionKeyB15);
}catch{}
positionDiskT7B4=null;
position42={y:0,section:'appearance',detail:'',root:true,offset:0};
toolPositions49={};
state.settings.rememberTools49=false;

const editorBeforeB15=editor;
editor=function(...args){
 const previous=app.querySelector('.v12-toolbar');
 const entry=current();
 const same=!!previous&&!!entry&&previous.dataset.entry49===entry.id;
 const previousScroll=same?previous.scrollLeft:0;
 const result=editorBeforeB15.apply(this,args);
 const bar=app.querySelector('.v12-toolbar');
 if(bar&&entry){
  bar.dataset.entry49=entry.id;
  // A newly constructed toolbar starts at zero. Do not force layout of the entire editor here.
  if(same&&previousScroll)bar.scrollLeft=previousScroll;
  if(!same)requestAnimationFrame(()=>{
   if(bar.isConnected&&view==='editor'&&current()?.id===entry.id)bar.scrollLeft=0;
  });
 }
 return result;
};

// Settings location is remembered only in this process. The persistent key is
// cleared at startup and writes to it are fenced above; go42 still owns the
// in-session capture/restore behavior and its existing user preference toggle.
function cleanObsoletePositionControlsB15(){
 const old=app.querySelector('[data-pref49="rememberTools49"]');
 const row=old?.closest('.pref32');
 if(row){
  if(typeof groups55!=='undefined')for(const group of groups55)group.nodes=group.nodes.filter(node=>node!==row);
  row.remove();
 }
 const remember=app.querySelector('#rememberSettings42');
 const label=remember?.closest('label');
 const text=label?.querySelector(':scope > span');
 if(text)text.textContent=tr('记住设置页上次位置（仅本次运行）');
}
for(const [zh,en,tw,ja] of [
 ['记住设置页上次位置（仅本次运行）','Remember settings position (this session only)','記住設定頁上次位置（僅本次執行）','設定ページの位置を記憶（今回の起動中のみ）']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
const renderSettingsBeforeB15=renderSettings;
renderSettings=function(...args){const result=renderSettingsBeforeB15.apply(this,args);cleanObsoletePositionControlsB15();return result};
const hydrateSettingsBeforeB15=hydrateSettings63;
hydrateSettings63=function(...args){const result=hydrateSettingsBeforeB15.apply(this,args);cleanObsoletePositionControlsB15();return result};

// Toolbar and settings positions are transient UI state, not portable preferences.
const extrasBeforeB15=mj22Extras;
mj22Extras=function(){const result=extrasBeforeB15();delete result.position;delete result.toolbar;return result};
const applyExtrasBeforeB15=mj22ApplyExtras;
mj22ApplyExtras=function(extras){
 if(extras&&typeof extras==='object'){
  const clean={...extras};delete clean.position;delete clean.toolbar;
  return applyExtrasBeforeB15(clean);
 }
 return applyExtrasBeforeB15(extras);
};

// The launcher preview's background <rect> inherited the global SVG stroke,
// creating a false white hairline around otherwise borderless icon backgrounds.
const iconEdgeB15=document.createElement('style');
iconEdgeB15.id='mj-v69-icon-edge';
iconEdgeB15.textContent=`
:root .a4-icon-grid .icon-preview-trial02b>svg>rect{stroke:none!important;stroke-width:0!important;paint-order:normal!important}
:root .a4-icon-grid .icon-preview-trial02b>svg{outline:0!important;box-shadow:none!important}
`;
document.head.append(iconEdgeB15);

// Semantic, consistent line icons for all indexed settings groups. These are
// deliberately simple 24px stroke icons and reuse the app's existing renderer.
Object.assign(paths,{
 setPalette69:'<path d="M12 3a9 9 0 1 0 0 18h1.2a1.8 1.8 0 0 0 1.2-3.1 1.8 1.8 0 0 1 1.2-3.1H18a3 3 0 0 0 3-3c0-4.9-4-8.8-9-8.8Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="11" cy="6.8" r="1"/><circle cx="16" cy="8" r="1"/>',
 setType69:'<path d="M4 6h16M12 6v14M7 20h10M7 3h10"/>',
 setActivity69:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
 setSliders69:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="7" cy="18" r="2"/>',
 setLayers69:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
 setPanelBottom69:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15h18"/>',
 setToolbar69:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M13 6.5h.01"/>',
 setCards69:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="14" width="8" height="6" rx="2"/><rect x="14" y="14" width="7" height="6" rx="2"/>',
 setCalendarDays69:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h.01M12 14h.01M17 14h.01M7 17h.01M12 17h.01"/>',
 setMessage69:'<path d="M4 5h16v12H9l-5 4V5Z"/><path d="M8 9h8M8 13h5"/>',
 setPencil69:'<path d="m4 16-.8 4.8L8 20l11.5-11.5-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',
 setLayout69:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
 setPencilLine69:'<path d="m12 20 8-8M4 20l4.5-1 11-11-3.5-3.5-11 11L4 20Z"/><path d="M4 4h6"/>',
 setCompass69:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3 5.3-2.3Z"/>',
 setFiles69:'<path d="M8 7V4h12v14h-3M4 8h12v12H4z"/><path d="M7 12h6m-6 4h6"/>',
 setRows69:'<path d="M4 5h16M4 10h16M4 15h16M4 20h16"/>',
 setFlask69:'<path d="M9 3h6M10 3v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3"/><path d="M7.5 16h9"/>',
 setTimer69:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 5V3"/>',
 setListOrdered69:'<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 5h1v4M3 9h3M3 14c0-1 3-1 3 0s-3 2-3 3h3"/>',
 setPanelTop69:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
 setGauge69:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 13 4-4M7 18h10"/>',
 setPill69:'<path d="M8 4a5 5 0 0 1 7 0l5 5a5 5 0 0 1-7 7l-5-5a5 5 0 0 1 0-7Z"/><path d="m9 15 7-7"/>',
 setBluetooth69:'<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
 setHeartPulse69:'<path d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/><path d="M3 12h4l2-3 3 6 2-3h7"/>',
 setSettings69:'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1 1.8-1.8 3.1-2.1-.4a7 7 0 0 1-1.5.9l-.7 2.1h-3.6l-.7-2.1a7 7 0 0 1-1.5-.9l-2.1.4-1.8-3.1 1.1-1.8a7 7 0 0 1 0-1.8l-1.1-1.8 1.8-3.1 2.1.4a7 7 0 0 1 1.5-.9l.7-2.1h3.6l.7 2.1a7 7 0 0 1 1.5.9l2.1-.4 1.8 3.1-1.1 1.8a7 7 0 0 1 .1 1.7Z" transform="translate(0 -1) scale(.92) translate(1 1)"/>',
 setBell69:'<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
 setInfo69:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
 setHome69:'<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9Z"/>',
 setListChecks69:'<path d="M10 6h11M10 12h11M10 18h11M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
 setGrid69:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
 setHighlighter69:'<path d="m4 15 8-8 5 5-8 8H4v-5Z"/><path d="m14 5 3-3 5 5-3 3M3 21h18"/>',
 setWand69:'<path d="m4 20 12-12M13 5l1-3m4 6 3-1m-2 6 3 1M6 9 4 7m8 12 2 2"/>',
 setZap69:'<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>',
 setCalendarClock69:'<rect x="3" y="5" width="14" height="16" rx="2"/><path d="M7 3v4m6-4v4M3 10h14"/><circle cx="18" cy="17" r="4"/><path d="M18 15v2l1.5 1"/>',
 setAppWindow69:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
 setArrowUp69:'<path d="M12 19V5m-6 6 6-6 6 6"/><path d="M4 21h16"/>',
 setHistory69:'<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',
 setBlend69:'<path d="M3 7h5l8 10h5M3 17h5L16 7h5"/><circle cx="8" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
 setColumns69:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m6-16v16"/>',
 setChart69:'<path d="M4 19V5m0 14h17M8 15l4-4 3 2 5-7"/><circle cx="8" cy="15" r="1"/><circle cx="12" cy="11" r="1"/><circle cx="15" cy="13" r="1"/>'
});

Object.assign(paths,{
 setConfig71:'<path d="M12 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M7 7h10M7 11h6M7 15h3M21 13v4h-4M21 17a4.5 4.5 0 1 0-1.5 4"/>',
 setMeasure71:'<rect x="2.5" y="5" width="19" height="9" rx="4.5"/><path d="M5 9.5h2l1.5-2 2 4 1.5-2h3"/><circle cx="18.5" cy="19" r="2.5"/>',
 setCapsuleDetail71:'<rect x="2.5" y="3.5" width="19" height="9" rx="4.5"/><path d="M7 8h10M4 16h3.3M10.7 16H20M4 21h9.3M16.7 21H20"/><circle cx="9" cy="16" r="1.7"/><circle cx="15" cy="21" r="1.7"/>'
});
const settingsIconMapB15={
 theme:'setPalette69',size:'setType69',motion:'setActivity69',interface:'setSliders69',glass:'setLayers69',
 bottom:'setPanelBottom69',settingsnav:'setListOrdered69',editbar:'setToolbar69',cards:'setCards69',calendar:'setCalendarDays69',dialogs:'setMessage69',
 context:'infoCard66',basics:'setPencil69',layout:'setLayout69',editing:'setPencilLine69',browse:'setCompass69',format:'setType69',templates:'setFiles69',rows:'rowText66',
 substances:'setFlask69',timestamp:'clock',date:'calendar',timestampLook:'setTimer69',toolorder:'setListOrdered69',workspace:'setPanelTop69',
 ranges:'setGauge69',chips:'setMeasure71',device:'setBluetooth69',hrcapsule:'setHeartPulse69',backup:'databaseBackup',config:'setConfig71',trash:'trash',security:'lock',deletion:'setBell69',about:'setInfo69',
 home56:'setHome69',settingslayout56:'setPanelTop69',homeMulti57:'setListChecks69',recordGridTrial01:'setGrid69',highlightB3:'setHighlighter69',editorAssistB4:'setWand69',
 rowlayoutA3:'rowText66',capsulesA3:'capsule66',rowbarA3:'multi66',logoA3:'setZap69',pickerA5:'setCalendarClock69',pageA4:'page66',contextA4:'infoCard66',
 capsuleDetailA4:'setCapsuleDetail71',iconsA4:'setAppWindow69',scrolltopA6:'setArrowUp69',recoveryA7:'databaseBackup',rowDragB5:'dragTime66',
 contextFadeTrial06:'fade66',gridSpacingTrial06:'grid66',detailStickyTrial06:'setPanelTop69',cardHeightB6:'height66',viewLayoutB9:'setColumns69',perfT7B3:'setChart69'
};
const quickIconBeforeB15=quickIcon57;
quickIcon57=function(group){return settingsIconMapB15[group?.id]||quickIconBeforeB15(group)};

const settingsIconStyleB15=document.createElement('style');
settingsIconStyleB15.id='mj-v69-settings-icons';
settingsIconStyleB15.textContent=`
:root .settings-list55 button>.group-icon55{width:32px;height:32px;flex:0 0 32px;border-radius:10px;background:var(--soft);color:var(--accent);display:grid;place-items:center}
:root .settings-list55 button>.group-icon55 svg{width:18px;height:18px;stroke-width:1.7}
:root .settings-quick55 .settings-list55 button>.group-icon55{width:30px;height:30px;flex-basis:30px}
`;
document.head.append(settingsIconStyleB15);

// Expose a small runtime contract for browser tests and support diagnostics.
window.MJV69={
 versionCode:69,
 sessionOnlySettingsPosition:true,
 editorToolbarResetsOnEntry:true,
 launcherPreviewBackgroundStroke:'none',
 semanticSettingsIcons:Object.keys(settingsIconMapB15).length
};
