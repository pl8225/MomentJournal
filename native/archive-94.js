/* V94: measured flat-list isolation. No estimated heights, no virtualized DOM.
 * Existing swipe-paint64 override keeps moving card live; grid/group/zoom use old paths. */
let archiveIdle94=0,archiveObserver94=null,archiveList94=null,archiveInteraction94=0;
function archiveCancel94(){if(archiveIdle94){clearTimeout(archiveIdle94);archiveIdle94=0}}
function archiveDisconnect94(){archiveCancel94();archiveObserver94?.disconnect();archiveObserver94=null;archiveList94=null}
function archiveScope94(list){return !!list&&list.isConnected&&view==='home'&&!document.hidden&&!startupLocked39&&!groupMode&&!scope44&&!query.trim()&&!Object.values(adv32).some(Boolean)&&state.settings.cardView==='normal'&&Number(state.settings.uiZoom)===100&&CSS.supports('content-visibility:auto')&&CSS.supports('contain-intrinsic-block-size:1px')&&!list.querySelector('.group-fold-b8,.grid-section-trial01')}
function archiveEligible94(list){return archiveScope94(list)&&!multi32&&!homeGesture57}
function archiveMeasure94(list){
 if(!archiveEligible94(list)||list.classList.contains('t7-flat-cache'))return false;
 const cards=[...list.querySelectorAll(':scope>.entry')];
 if(cards.length<30||cards.length>750||cards.length+list.querySelectorAll('.pin-wrap-trial02 .entry').length!==list.querySelectorAll('.entry').length)return false;
 const start=performance.now();
 const sizes=cards.map(c=>{const s=getComputedStyle(c),h=parseFloat(s.height),subtract=s.boxSizing==='border-box'?['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((a,k)=>a+(parseFloat(s[k])||0),0):0;return Math.round((h-subtract)*64)/64+0.0001});
 if(sizes.some(n=>!Number.isFinite(n)||n<=0))return false;
 const sig=geometryThemeT7();cards.forEach((c,i)=>{c.dataset.t7Block='';c.style.setProperty('--t7-block',sizes[i]+'px')});list._themeT7=sig;list.setAttribute('data-isolation94','');list.classList.add('t7-flat-cache');if(diagOn57)detail885('layout','archive-isolation-prime94',{cards:cards.length,durationMs:diagRound57(performance.now()-start)});return true;
}
function archiveSchedule94(){
 archiveCancel94();const list=archiveList94;if(view!=='home'||!list?.isConnected||list.classList.contains('t7-flat-cache'))return;
 archiveIdle94=setTimeout(()=>{archiveIdle94=0;if(performance.now()-archiveInteraction94<500){archiveSchedule94();return}if(list!==app.querySelector('#entries'))return;archiveMeasure94(list)},650);
}
function archiveObserve94(){
 archiveDisconnect94();const list=app.querySelector('#entries');if(!list||view!=='home'||startupLocked39||document.hidden)return;
 list.toggleAttribute('data-isolation94',archiveScope94(list));archiveList94=list;
 archiveObserver94=new MutationObserver(rs=>{if(!list.isConnected||view!=='home'){archiveDisconnect94();return}if(rs.some(x=>x.type==='childList'&&[...x.addedNodes,...x.removedNodes].some(n=>n.nodeType===1&&n.matches('.entry,.grid-section-trial01,.pin-wrap-trial02,.group-fold-b8')))){clearFlatT7(list);list.toggleAttribute('data-isolation94',archiveScope94(list));archiveSchedule94()}});
 archiveObserver94.observe(list,{childList:true});archiveSchedule94();
}
const archiveRenderBase94=renderHome;renderHome=function(...a){archiveDisconnect94();const r=archiveRenderBase94.apply(this,a);archiveObserve94();return r};
const archiveRouteBase94=go;go=function(v,...a){if(v!=='home')archiveDisconnect94();return archiveRouteBase94.call(this,v,...a)};
const archiveOpenBase94=openEntry;openEntry=function(...a){archiveDisconnect94();return archiveOpenBase94.apply(this,a)};
const archiveLockBase94=lockStartup39;lockStartup39=function(...a){archiveDisconnect94();return archiveLockBase94.apply(this,a)};
// A user input cancels pending measurement; re-arm after gesture/scroll/return settles.
for(const k of ['pointerdown','pointerup','pointercancel','scroll'])window.addEventListener(k,()=>{if(view!=='home'||!archiveList94)return;archiveInteraction94=performance.now();archiveCancel94();if(k!=='pointerdown')archiveSchedule94()},{passive:true,capture:true});
window.addEventListener('resize',()=>{archiveCancel94();archiveSchedule94()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)archiveDisconnect94();else if(view==='home')archiveObserve94()});
window.addEventListener('pagehide',archiveDisconnect94);
// Structural counts only; no geometry read, IDs, content, or selectors in report.
const archiveMetaBase94=diagMeta57;diagMeta57=function(){const m=archiveMetaBase94();if(view==='home'){const list=app.querySelector('#entries');m.archiveMountedCards94=list?.querySelectorAll('.entry').length??0;m.archiveIsolatedCards94=list?.querySelectorAll('.entry[data-t7-block]').length??0;m.archiveFlatCache94=!!list?.classList.contains('t7-flat-cache')}return m};
