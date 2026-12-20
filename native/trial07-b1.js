/* Trial07 B1: read-only display work. Never change recovery, password, storage or scheduler contracts. */
const keysBeforeT7=mj25Keys;
mj25Keys=function(){if(typeof MJStore253.keys!=='function')return keysBeforeT7();const keys=MJStore253.keys();if(!Array.isArray(keys))throw Error('Native storage operation failed');return [...new Set([...MJ23_LOCAL_KEYS,...keys.filter(k=>typeof k==='string'&&k.startsWith(MJ25_HIST))])]};
// Within a single synchronous status read, reuse duplicate reads. Clear immediately;
// no cached plaintext or verification results survive the call.
let statusReadsT7=null;
const readBeforeT7=mj24ReadLocal;
mj24ReadLocal=function(key){const scope=statusReadsT7;if(!scope)return readBeforeT7(key);if(scope.has(key))return scope.get(key);const r=readBeforeT7(key);scope.set(key,r);return r};
const statusBeforeT7=mj24Status;
mj24Status=function(){if(statusReadsT7)return statusBeforeT7();statusReadsT7=new Map();try{return statusBeforeT7()}finally{statusReadsT7=null}};
// Summary is informational. Keep the previous actual numbers, mark as refreshing,
// and coalesce duplicate requests until the first frame has had a chance to display.
// Do not defer password checks or any actual backup actions.
const dataBeforeT7=paintDataB12;
let dataJobT7=null;
function cancelDataT7(){if(dataJobT7){cancelAnimationFrame(dataJobT7.frame);clearTimeout(dataJobT7.timer);dataJobT7.box.removeAttribute('aria-busy');dataJobT7=null}}
for(const [k,v] of Object.entries({'正在更新数据概览…':['Updating data overview…','正在更新資料概覽…','データ概要を更新中…']})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
paintDataB12=function(){
 const box=app.querySelector('.backup-overview-b12');if(!box||view!=='settings'||startupLocked39)return;
 if(detail55!=='backup'&&state.settings.settingsMode56!=='classic')return;
 if(dataJobT7?.box===box)return;
 cancelDataT7();const stats=box.querySelector('.b12-stat-grid'),status=box.querySelector('.b12-status');
 if(!stats.children.length){for(const label of ['累计记录','数据大小','内部备份']){const el=document.createElement('div'),a=document.createElement('strong'),b=document.createElement('small');a.textContent='—';b.textContent=tr(label);el.append(a,b);stats.append(el)}}
 if(status&&!status.textContent)status.textContent=tr('正在更新数据概览…');
 box.setAttribute('aria-busy','true');const job={box,frame:0,timer:0};dataJobT7=job;
 job.frame=requestAnimationFrame(()=>{job.frame=requestAnimationFrame(()=>{job.timer=setTimeout(()=>{
  if(dataJobT7!==job)return;dataJobT7=null;
  try{if(view==='settings'&&!startupLocked39&&box.isConnected&&box.getClientRects().length)diagDeferredBackup57(dataBeforeT7)}
  finally{box.removeAttribute('aria-busy')}
 },0)})});
};
const lockBeforeT7=lockStartup39;
lockStartup39=function(...a){cancelDataT7();return lockBeforeT7(...a)};
/* T7-A: preserve measured geometry for an unchanged, simple archive cache.
   Flat lists and equal-row grids only; no estimated heights, virtualized DOM,
   waterfall, fixed-height remeasurement, pin/group disclosure contents or fresh list. */
const styleT7=document.createElement('style');styleT7.id='trial07-archive-cache';styleT7.textContent=`
:root #app .home56:not(.multi-home57) #entries.t7-flat-cache>.entry[data-t7-block],
:root #app .home56 #entries.t7-flat-cache[data-isolation94]>.entry[data-t7-block],
:root #app .calendar-records32>.list.t7-flat-cache[data-isolation94]>.entry[data-t7-block],
:root #app .home56:not(.multi-home57) #entries.t7-flat-cache>.grid-section-trial01[data-height-trial01=row]>.entry[data-t7-block]{content-visibility:auto;contain-intrinsic-block-size:var(--t7-block)}
`;document.head.append(styleT7);
function clearFlatT7(list){if(!list?.classList.contains('t7-flat-cache'))return;list.classList.remove('t7-flat-cache');delete list._themeT7;for(const c of list.querySelectorAll('.entry[data-t7-block]')){if(c.hasAttribute('aria-pressed'))c.classList.add('multi32');c.removeAttribute('data-t7-block');c.removeAttribute('data-skipped95');c.style.removeProperty('--t7-block')}}
function geometryThemeT7(){return JSON.stringify([state.settings,uiLocale(),railScope885?.light??matchMedia('(prefers-color-scheme: light)').matches,railScope885?.size[2]??devicePixelRatio])}
function invalidateFlatT7(){const live=app.querySelector('#entries.t7-flat-cache,.calendar-records32>.list.t7-flat-cache');if(!favoriteScope99||favoriteScope99.list!==live)clearFlatT7(live);if(archiveReturn){clearFlatT7(archiveReturn.list);delete archiveReturn.flatT7}}
const rememberFlatBeforeT7=rememberArchiveList;
rememberArchiveList=function(opened){const r=rememberFlatBeforeT7(opened),old=archiveReturn;if(!old||(opened!==null&&state.settings.cardView!=='normal')||Number(state.settings.uiZoom)!==100||groupMode||old.list.querySelector('.group-fold-b8')||!CSS.supports('content-visibility:auto')||!CSS.supports('contain-intrinsic-block-size:1px'))return r;
 const grid=state.settings.cardView==='grid';if(grid&&state.settings.gridHeightTrial01!=='row')return r;
 const cards=[...old.list.querySelectorAll(grid?':scope>.grid-section-trial01[data-height-trial01=row]>.entry':':scope>.entry')];if(cards.length<30||old.list.querySelectorAll('.entry').length!==old.order.length||cards.length+old.list.querySelectorAll('.pin-wrap-trial02 .entry').length!==old.order.length)return r;
 const geometry={width:innerWidth,height:innerHeight,zoom:state.settings.uiZoom,theme:geometryThemeT7()};
 if(old.list.classList.contains('t7-flat-cache')&&cards.every(c=>c.hasAttribute('data-t7-block'))){old.flatT7=geometry;return r}
 const sizes=cards.map(c=>{const s=getComputedStyle(c),h=parseFloat(s.height),subtract=s.boxSizing==='border-box'?['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((a,k)=>a+(parseFloat(s[k])||0),0):0;return Math.round((h-subtract)*64)/64+0.0001});
 if(sizes.some(n=>!Number.isFinite(n)||n<=0))return r;
 // Do not write to the currently mounted page at departure. The old list is
 // detached on reuse, so annotations cannot invalidate the outgoing screen.
 old.flatT7={...geometry,cards,sizes};return r;
};
const reuseFlatBeforeT7=reuseArchiveList;
reuseArchiveList=function(){const old=archiveReturn,ret=reuseFlatBeforeT7(),g=old?.flatT7;if(ret&&g&&g.width===(railScope885?.size[0]??innerWidth)&&g.height===(railScope885?.size[1]??innerHeight)&&g.zoom===state.settings.uiZoom&&g.theme===geometryThemeT7()){if(g.cards){g.cards.forEach((c,i)=>{c.dataset.t7Block='';c.style.setProperty('--t7-block',g.sizes[i]+'px')})}ret._themeT7=g.theme;ret.classList.add('t7-flat-cache')}else if(ret)clearFlatT7(ret);return ret};
const saveFlatBeforeT7=save;save=function(...a){invalidateFlatT7();return saveFlatBeforeT7(...a)};
const themeFlatBeforeT7=applyTheme;applyTheme=function(...a){const sig=geometryThemeT7(),list=app.querySelector('#entries.t7-flat-cache,.calendar-records32>.list.t7-flat-cache');if(list&&list._themeT7!==sig)clearFlatT7(list);if(archiveReturn?.flatT7&&archiveReturn.flatT7.theme!==sig){clearFlatT7(archiveReturn.list);delete archiveReturn.flatT7}return themeFlatBeforeT7(...a)};
window.addEventListener('resize',invalidateFlatT7,{passive:true});
document.fonts?.addEventListener?.('loadingdone',invalidateFlatT7);
