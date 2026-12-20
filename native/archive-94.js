/* V94/V95: shared measured flat-list isolation. No estimated heights, no virtualized DOM.
 * Existing swipe-paint64 override keeps moving card live; grid/group/zoom use old paths. */
let archiveIdle94=0,archiveObserver94=null,archiveList94=null,archiveInteraction94=0;
function recordList95(){return view==='home'?app.querySelector('#entries'):view==='calendar'?app.querySelector('.calendar-records32>.list'):null}
// Calendar-only height reuse across date/month/sort rebuilds. Numeric heights and internal IDs only,
// no record text, bounded to current data/theme; cleared on writes and security/viewport boundaries.
let calendarSizes95=new Map(),calendarKey95=null;
function clearCalendarSizes95(){calendarSizes95.clear();calendarKey95=null;clearListSizes97();listBuild97=null}
function calendarSizeKey95(){const size=railScope885?.size??[innerWidth,innerHeight,devicePixelRatio];return JSON.stringify([geometryThemeT7(),...size,day()])}
function rememberCalendarSizes95(cards,sizes){if(view!=='calendar')return;const k=calendarSizeKey95();if(k!==calendarKey95){calendarSizes95.clear();calendarKey95=k}for(let i=0;i<cards.length;i++){const id=cards[i].dataset.open;if(!id)continue;if(calendarSizes95.size>=1500&&!calendarSizes95.has(id))calendarSizes95.delete(calendarSizes95.keys().next().value);calendarSizes95.set(id,sizes[i])}}
function reuseCalendarSizes95(list,key){if(view!=='calendar'||!archiveEligible94(list)||list.classList.contains('t7-flat-cache')||calendarKey95===null||calendarKey95!==key)return false;const cards=[...list.querySelectorAll(':scope>.entry')];if(cards.length<30||cards.length>1000||cards.length!==list.querySelectorAll('.entry').length)return false;const sizes=cards.map(c=>calendarSizes95.get(c.dataset.open));if(sizes.some(n=>!Number.isFinite(n)||n<=0))return false;applyListSizes95(list,cards,sizes);if(diagOn57)detail885('layout','calendar-isolation-reuse95',{cards:cards.length,route:view});return true}
// V97: measured per-card cache for rebuilds across group/date filters. Geometry is
// scoped to the route; exact generated markup must match, not just a record ID.
// Keep only numeric heights and in-memory markup witnesses, bounded and cleared
// on any write, lock, visibility/viewport/font boundary. Never export witnesses.
const listSizes97=new Map(),listSizeLimit97=2000,listBytesLimit97=8*1024*1024;
let listBytes97=0,listBuild97=null,listWitness97=null;
function clearListSizes97(){listSizes97.clear();listBytes97=0;listWitness97=null}
function listGeometry97(){return view+'|'+calendarSizeKey95()}
function listStore97(key,id,raw,h){if(!id||!raw||!Number.isFinite(h)||h<=0)return;const k=view+'|'+id,old=listSizes97.get(k),bytes=2*(k.length+raw.length)+32;if(bytes>listBytesLimit97)return;if(old){listBytes97-=old.bytes;listSizes97.delete(k)}while(listSizes97.size>=listSizeLimit97||listBytes97+bytes>listBytesLimit97){const first=listSizes97.keys().next().value;if(first===undefined)return;listBytes97-=listSizes97.get(first).bytes;listSizes97.delete(first)}listSizes97.set(k,{key,raw,h,bytes});listBytes97+=bytes}
function listBuildEligible97(list){return recordSelectionView57()&&!document.hidden&&!startupLocked39&&!multi32&&!homeGesture57&&state.settings.cardView==='normal'&&Number(state.settings.uiZoom)===100&&CSS.supports('content-visibility:auto')&&CSS.supports('contain-intrinsic-block-size:1px')&&(view==='calendar'||!groupMode&&!scope44&&!query.trim()&&!Object.values(adv32).some(Boolean))&&list.length>=30&&list.length<=1000}
const listMarkupBase97=renderList;renderList=function(list,...args){
 if(!listBuildEligible97(list))return listMarkupBase97.call(this,list,...args);
 const key=listGeometry97(),w=new Map(),original=card,started=diagOn57&&deep885('layout')?performance.now():null;let hits=0,expected=0,wBytes=0;
 // Mark only direct flat cards; pinned archive cards have separate disclosure geometry.
 card=function(e){const raw=original.apply(this,arguments);if(view==='home'&&e.pinned32)return raw;expected++;const bytes=2*(String(e.id).length+raw.length)+32;if(wBytes+bytes<=listBytesLimit97){w.set(e.id,raw);wBytes+=bytes}const cached=listSizes97.get(view+'|'+e.id);if(!raw.startsWith('<article ')||cached?.key!==key||cached.raw!==raw||!Number.isFinite(cached.h)||cached.h<=0)return raw;hits++;return raw.replace(/^<article /,'<article data-early97 data-t7-block style="--t7-block:'+cached.h+'px" ')};
 let html;try{html=listMarkupBase97.call(this,list,...args)}finally{card=original}
 // Do not enable partially-known heights: preserve the legacy cold path for a miss.
 if(hits!==expected||expected<30){html=html.replace(/<article data-early97 data-t7-block style="--t7-block:[0-9.e+-]+px" /g,'<article ');hits=0}
 listBuild97={key,w,hits,expected};if(started!==null)detail885('layout','list-build97',{route:view,cards:expected,earlyHits:hits,durationMs:diagRound57(performance.now()-started)});return html;
};
// The marks are active from the first DOM insertion, before wrapper geometry reads.
const earlyStyle97=document.createElement('style');earlyStyle97.textContent=`
:root #app #entries>.entry[data-early97][data-t7-block],
:root #app .calendar-records32>.list>.entry[data-early97][data-t7-block]{content-visibility:auto;contain-intrinsic-block-size:var(--t7-block)}
`;document.head.append(earlyStyle97);
function takeEarly97(list){const b=listBuild97;listBuild97=null;if(!b)return;listWitness97={list,key:b.key,w:b.w};const cards=[...list.querySelectorAll(':scope>.entry')],marked=cards.filter(c=>c.hasAttribute('data-early97'));if(marked.length&&marked.length===cards.length&&archiveEligible94(list)){list._themeT7=geometryThemeT7();list.setAttribute('data-isolation94','');list.classList.add('t7-flat-cache');listWitness97=null}else for(const c of marked){c.removeAttribute('data-t7-block');c.style.removeProperty('--t7-block')}for(const c of marked)c.removeAttribute('data-early97');if(diagOn57&&deep885('layout'))detail885('layout','list-early97',{route:view,cards:cards.length,hits:marked.length,accepted:list.classList.contains('t7-flat-cache')})}
function rememberList97(list,cards,sizes){const w=listWitness97;if(!w||w.list!==list||w.key!==listGeometry97())return;cards.forEach((c,i)=>listStore97(w.key,c.dataset.open,w.w.get(c.dataset.open),sizes[i]));listWitness97=null}
function applyListSizes95(list,cards,sizes){const sig=geometryThemeT7();cards.forEach((c,i)=>{c.dataset.t7Block='';c.style.setProperty('--t7-block',sizes[i]+'px')});list._themeT7=sig;list.setAttribute('data-isolation94','');list.classList.add('t7-flat-cache')}

function archiveCancel94(){if(archiveIdle94){clearTimeout(archiveIdle94);archiveIdle94=0}}
function archiveDisconnect94(){archiveCancel94();archiveObserver94?.disconnect();archiveObserver94=null;archiveList94=null;listWitness97=null}
function archiveScope94(list){return !!list&&list.isConnected&&recordSelectionView57()&&!document.hidden&&!startupLocked39&&(view==='calendar'||!groupMode&&!scope44&&!query.trim()&&!Object.values(adv32).some(Boolean))&&state.settings.cardView==='normal'&&Number(state.settings.uiZoom)===100&&CSS.supports('content-visibility:auto')&&CSS.supports('contain-intrinsic-block-size:1px')&&!list.querySelector('.group-fold-b8,.grid-section-trial01')}
function archiveEligible94(list){return archiveScope94(list)&&!multi32&&!homeGesture57}
function archiveMeasure94(list){
 if(!archiveEligible94(list)||list.classList.contains('t7-flat-cache'))return false;
 const cards=[...list.querySelectorAll(':scope>.entry')];
 if(cards.length<30||cards.length>1000||cards.length+list.querySelectorAll('.pin-wrap-trial02 .entry').length!==list.querySelectorAll('.entry').length)return false;
 const start=performance.now();
 const sizes=cards.map(c=>{const s=getComputedStyle(c),h=parseFloat(s.height),subtract=s.boxSizing==='border-box'?['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((a,k)=>a+(parseFloat(s[k])||0),0):0;return Math.round((h-subtract)*64)/64+0.0001});
 if(sizes.some(n=>!Number.isFinite(n)||n<=0))return false;
 applyListSizes95(list,cards,sizes);rememberList97(list,cards,sizes);rememberCalendarSizes95(cards,sizes);if(diagOn57)detail885('layout',view==='home'?'archive-isolation-prime94':'calendar-isolation-prime95',{cards:cards.length,route:view,durationMs:diagRound57(performance.now()-start)});return true;
}
function archiveSchedule94(){
 archiveCancel94();const list=archiveList94;if(!recordSelectionView57()||!list?.isConnected||list.classList.contains('t7-flat-cache'))return;
 archiveIdle94=setTimeout(()=>{archiveIdle94=0;if(performance.now()-archiveInteraction94<500){archiveSchedule94();return}if(list!==recordList95())return;archiveMeasure94(list)},650);
}
function archiveObserve94(calendarKey=null){
 archiveDisconnect94();const list=recordList95();if(!list||startupLocked39||document.hidden){listBuild97=null;return;}
 list.toggleAttribute('data-isolation94',archiveScope94(list));archiveList94=list;
 archiveObserver94=new MutationObserver(rs=>{if(!list.isConnected||list!==recordList95()){archiveDisconnect94();return}if(rs.some(x=>x.type==='childList'&&[...x.addedNodes,...x.removedNodes].some(n=>n.nodeType===1&&n.matches('.entry,.grid-section-trial01,.pin-wrap-trial02,.group-fold-b8')))){if(listWitness97?.list===list)listWitness97=null;clearFlatT7(list);list.toggleAttribute('data-isolation94',archiveScope94(list));archiveSchedule94()}});
 archiveObserver94.observe(list,{childList:true});takeEarly97(list);reuseCalendarSizes95(list,calendarKey);if(list.classList.contains('t7-flat-cache'))listWitness97=null;archiveSchedule94();
}
const archiveRenderBase94=renderHome;renderHome=function(...a){archiveDisconnect94();listBuild97=null;const r=archiveRenderBase94.apply(this,a);archiveObserve94();return r};
const calendarRenderBase95=renderCalendar;renderCalendar=function(...a){archiveDisconnect94();listBuild97=null;const key=calendarSizes95.size?calendarSizeKey95():null;const r=calendarRenderBase95.apply(this,a);archiveObserve94(key);return r};
const archiveRouteBase94=go;go=function(v,...a){if(v!==view||!['home','calendar'].includes(v))archiveDisconnect94();return archiveRouteBase94.call(this,v,...a)};
const archiveOpenBase94=openEntry;openEntry=function(...a){archiveDisconnect94();return archiveOpenBase94.apply(this,a)};
const archiveLockBase94=lockStartup39;lockStartup39=function(...a){archiveDisconnect94();clearCalendarSizes95();return archiveLockBase94.apply(this,a)};
// A user input cancels pending measurement; re-arm after gesture/scroll/return settles.
for(const k of ['pointerdown','pointerup','pointercancel','scroll'])window.addEventListener(k,()=>{if(!recordSelectionView57()||!archiveList94)return;archiveInteraction94=performance.now();archiveCancel94();if(k!=='pointerdown')archiveSchedule94()},{passive:true,capture:true});
window.addEventListener('resize',()=>{clearCalendarSizes95();archiveCancel94();archiveSchedule94()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){archiveDisconnect94();clearCalendarSizes95()}else if(recordSelectionView57())archiveObserve94()});
window.addEventListener('pagehide',()=>{archiveDisconnect94();clearCalendarSizes95()});
window.addEventListener('languagechange',()=>{clearCalendarSizes95();if(view==='calendar'){clearFlatT7(recordList95());archiveSchedule94()}});
document.fonts?.addEventListener?.('loadingdone',()=>{clearCalendarSizes95();archiveSchedule94()});
function invalidateListWrite99(){if(!favoriteScope99||favoriteScope99.list!==recordList95()){clearCalendarSizes95();return}calendarSizes95.clear();calendarKey95=null;listBuild97=null;listWitness97=null;let removed=0;for(const route of ['home','calendar']){const key=route+'|'+favoriteScope99.id,old=listSizes97.get(key);if(old){listBytes97-=old.bytes;listSizes97.delete(key);removed++}}if(diagOn57&&deep885('layout'))detail885('layout','favorite-cache99',{route:view,removed,retained:listSizes97.size,liveIsolated:favoriteScope99.list.classList.contains('t7-flat-cache')})}
const listSave95=save;save=function(...a){invalidateListWrite99();return listSave95.apply(this,a)};
const listWrite95=writeState58;writeState58=function(...a){invalidateListWrite99();if(view==='calendar'&&favoriteScope99?.list!==recordList95())clearFlatT7(recordList95());return listWrite95.apply(this,a)};
// Structural counts only; no geometry read, IDs, content, or selectors in report.
const archiveMetaBase94=diagMeta57;diagMeta57=function(){const m=archiveMetaBase94();if(recordSelectionView57()){const list=recordList95();const mounted=list?.querySelectorAll('.entry').length??0,isolated=list?.querySelectorAll('.entry[data-t7-block]').length??0,flat=!!list?.classList.contains('t7-flat-cache');m.listMountedCards95=mounted;m.listIsolatedCards95=isolated;m.listFlatCache95=flat;if(view==='home'){m.archiveMountedCards94=mounted;m.archiveIsolatedCards94=isolated;m.archiveFlatCache94=flat}else{m.calendarMountedCards95=mounted;m.calendarIsolatedCards95=isolated;m.calendarFlatCache95=flat}}return m};

// Skip only animations on cards whose content the browser reports as skipped. Keep all DOM,
// selection ARIA, hit targets, and visible animation intact. Clear when visible/invalidated.
const listMotion95=document.createElement('style');listMotion95.id='mj-list-motion95';listMotion95.textContent=`
:root[data-motion=on] #app .calendar-records32 .entry[data-t7-block][data-skipped95]:not(.swipe-paint64) .multi-check32{animation:none!important}
`;document.head.append(listMotion95);
app.addEventListener('contentvisibilityautostatechange',e=>{const c=e.target;if(view==='calendar'&&c instanceof Element&&c.matches('.calendar-records32 .entry[data-t7-block]'))c.toggleAttribute('data-skipped95',!!e.skipped)},true);
