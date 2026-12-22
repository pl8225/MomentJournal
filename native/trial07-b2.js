/* Trial07 B2: bounded detached page reuse and visible first frame.
   Main routes and validated single-record returns only. Direct render and restore use old paths.
   Keep one mounted tree, no duplicate IDs or hidden live pages. */
const styleT7B2=document.createElement('style');styleT7B2.id='trial07-b2';styleT7B2.textContent=`
@keyframes mjT7RouteEnter{from{opacity:.92}to{opacity:1}}
html[data-motion=on]:not([data-page-anim32=off]) #app>.shell.mj-enter:not(.editor-shell){animation-name:mjT7RouteEnter;animation-fill-mode:backwards}
html[data-motion=on] #app>.nav button:active{background-color:var(--soft)}
`;document.head.append(styleT7B2);
const routePagesT7B2=new Map(),staleShellT7B2=new WeakSet(),routeOriginT7B2=new WeakMap();let routeTargetT7B2=null;
function liveRouteShellT7B2(){return app.querySelector(':scope>.home56,:scope>.calendar-records32')}
function invalidateRouteDataT7B2(cause='write'){
 if(diagOn57)detail885('cache','invalidate-data',{cause,editor:view==='editor',local:!!archiveReturn?.refresh});
 clearRoutePagesT7B2('data');const shell=liveRouteShellT7B2();if(shell)staleShellT7B2.add(shell)}
function freshRouteT7B2(shell){if(shell)routeOriginT7B2.set(shell,{state,entries:state.entries})}
function validShellT7B2(shell){const origin=routeOriginT7B2.get(shell);return !!origin&&origin.state===state&&origin.entries===state.entries&&!staleShellT7B2.has(shell)}
const rememberBeforeT7B2=rememberArchiveList;rememberArchiveList=function(opened){const shell=liveRouteShellT7B2();if(shell&&(!validShellT7B2(shell))){archiveReturn=null;return}const result=rememberBeforeT7B2(opened);
 if(archiveReturn&&opened)archiveReturn.ticket885=editorTicket885(shell,opened);
 return result};
const routeKindsT7B2=new Set(['home','calendar','settings']);
function clearRoutePagesT7B2(reason){
 if(diagOn57)detail885('cache','invalidate',{cause:typeof reason==='string'?reason:reason?.type||'navigation'});
 routePagesT7B2.clear();
 if(archiveReturn&&reason!=='data')delete archiveReturn.ticket885;
}
// The editor ticket lives only as long as the existing archiveReturn list.
// No independent copy survives a non-local save or a security/viewport boundary.
function editorKey885(opened){
 const e=state.entries.find(x=>x.id===opened);
 return e&&JSON.stringify([e.tags,e.group,e.favorite,e.pinned32,e.date,state.groups,state.entries.length]);
}
function editorTicket885(shell,opened){
 if(!shell||!opened||!eligibleRouteT7B2('home')||state.settings.cardView!=='normal'||shellBusy885(shell))return;
 const key=editorKey885(opened);if(!key)return;
 return {shell,state,entries:state.entries,session:hrSession19,key:routeKeyT7B2('home',true),editorKey:key,editor:true};
}
function shellBusy885(shell){
 if(shell.querySelector('.multi32,.selected57,[data-mj-drag],.swipe57'))return 'selection';
 return shell.getAnimations({subtree:true}).some(a=>a.playState==='running'&&a.effect?.target!==shell&&!a.effect?.target?.closest?.('#activeHrCapsule41'))?'animation-running':null;
}
function refreshRecent885(shell){
 if(!state.settings.recentEnabled37)return true;
 const entries=recentEntries35().slice(0,state.settings.recentLimit37);
 const box=shell.querySelector('.recent35'),list=box?.querySelector('.recent-list35');
 if(!list||!entries.length)return !box&&!entries.length;
 // Keep the disclosure, focus semantics and handlers. Rebuild only this small list.
 list.innerHTML=entries.map(recentCard35).join('');localize(list);
 for(const el of box.querySelectorAll('.line .muted,.recent-toggle56>span:not(.recent-heading-trial02):first-of-type,.recent-heading-trial02+span')){
  el.textContent=entries.length+' 条';localize(el);
 }
 return true;
}
function routeKeyT7B2(kind,editor=false){return JSON.stringify([geometryThemeT7(),...(railScope885?.size.slice(0,2)||[innerWidth,innerHeight]),day(),moodMode128(),state.settings.homeMood128,state.settings.cardMood128,kind==='home'?[filter,groupFilter,groupMode,query,adv32,scope44,editor?null:recent35]:[day(month),selectedDate,calendarInfoB8]])}
// B4: distinguish each eligibility guard; stable folded pins are part of the
// existing route key (settings + filters), not a reason to discard a whole shell.
function routeBlocksT7B2(kind){
 const blocks=[];
 for(const [blocked,reason] of [
  [startupLocked39,'locked'],[document.hidden,'hidden'],[app.inert,'inert'],[multi32,'multiselect'],[popup,'popup'],[overlay.children.length,'overlay'],[floatingDrag20,'floating-drag'],[searchTimer58,'search-pending'],[writePending58,'write-pending'],[kind!=='home'&&hrSession19,'heart-session'],[loadError||saved58Dirty||mj25Conflict,'unconfirmed'],[state.entries.length>750,'record-limit'],[Number(state.settings.uiZoom)!==100,'zoom'],[state.settings.cardView==='grid'&&state.settings.gridHeightTrial01!=='row','grid-geometry']
 ])if(blocked)blocks.push(reason);
 if(kind==='home'){
  if(groupMode)blocks.push('group-mode');if(scope44)blocks.push('scope');if(query.trim())blocks.push('search');if(Object.values(adv32).some(Boolean))blocks.push('advanced-filter');
 }else if(kind==='calendar'){if(calendarInfoB8)blocks.push('calendar-info')}else blocks.push('route');
 return blocks;
}
function eligibleRouteT7B2(kind){return routeBlocksT7B2(kind).length===0}
function captureRouteT7B2(kind){
 routePagesT7B2.delete(kind);
 const reasons=routeBlocksT7B2(kind);if(reasons.length){if(diagOn57){diagCache57('capture:'+kind,'ineligible');for(const why of reasons)diagCache57('capture-reason:'+kind,why)}return}
 const shell=app.querySelector(kind==='home'?':scope>.home56':':scope>.calendar-records32');
 const blocked=!shell?'no-shell':!validShellT7B2(shell)?'stale':shellBusy885(shell);
 if(blocked){if(diagOn57)diagCache57('capture:'+kind,blocked);return}
 // Capture only the content; live navigation and floating controls are recreated.
 routePagesT7B2.set(kind,{shell,state,entries:state.entries,session:hrSession19,key:routeKeyT7B2(kind)});if(diagOn57)diagCache57('capture:'+kind,'stored');
}
function takeRouteT7B2(kind){const c=kind==='home'&&routeTargetT7B2==='editor-home'?archiveReturn?.ticket885:routePagesT7B2.get(kind);routePagesT7B2.delete(kind);
 const reason=routeTargetT7B2!==kind&&routeTargetT7B2!=='editor-home'?'not-main-switch':!c?'absent':c.shell.isConnected?'connected':!eligibleRouteT7B2(kind)?'ineligible':c.state!==state||c.entries!==state.entries?'data-changed':c.session!==hrSession19?'session-changed':c.editor&&c.editorKey!==editorKey885(archiveReturn.opened)?'record-structure':c.key!==routeKeyT7B2(kind,c.editor)?'context-changed':'candidate-hit';
 if(diagOn57){diagCache57('page-shell:'+kind,reason);if(reason==='ineligible')for(const why of routeBlocksT7B2(kind))diagCache57('take-reason:'+kind,why)}return reason==='candidate-hit'?c:null}

const goBeforeT7B2=go;
go=function(v){
 const prev=view,oldTarget=routeTargetT7B2,mainSwitch=prev!==v&&routeKindsT7B2.has(prev)&&routeKindsT7B2.has(v);
 const editorBack=prev==='editor'&&v==='home'&&archiveReturn?.opened===entryId;
 if(mainSwitch&&prev!=='settings')captureRouteT7B2(prev);else if(!mainSwitch&&!editorBack){clearRoutePagesT7B2()}
 routeTargetT7B2=mainSwitch?v:editorBack?'editor-home':null;
 try{return goBeforeT7B2(v)}finally{routeTargetT7B2=oldTarget}
};
function mountRouteT7B2(c){
 c.shell.classList.remove('mj-enter');app.replaceChildren(c.shell);app.insertAdjacentHTML('beforeend',nav());
 // The old route wrappers still run go42/go43/go58/B12 position restoration.
 // Recreate dynamic chrome, never reattach a stale nav or floating control.
 mountScrollTop37();scheduleBottom329();queueGridTrial01();
}
const homeBeforeT7B2=renderHome;
renderHome=function(){
 const c=takeRouteT7B2('home');
 if(c&&(archiveReturn?.routeCache||c.editor&&refreshRecent885(c.shell))&&archiveReturn.list===c.shell.querySelector('#entries')&&reuseArchiveList()===c.shell.querySelector('#entries')){
  mountRouteT7B2(c);syncFab20();refreshCapsule41();return;
 }
 if(c&&diagOn57)diagCache57('page-shell:home','list-mismatch');
 if(archiveReturn?.ticket885)delete archiveReturn.ticket885;
 const r=homeBeforeT7B2();freshRouteT7B2(app.querySelector(':scope>.home56'));return r;
};
const calBeforeT7B2=renderCalendar;
renderCalendar=function(){const c=takeRouteT7B2('calendar');if(c){mountRouteT7B2(c);calendarScope57=selectedDate||day(month).slice(0,7);previousMonth54=month.getFullYear()*12+month.getMonth();return}const r=calBeforeT7B2();freshRouteT7B2(app.querySelector(':scope>.calendar-records32'));return r};
const saveBeforeT7B2=save;save=function(...a){invalidateRouteDataT7B2(a[0]&&archiveReturn?.opened===a[0]?'record':'save');return saveBeforeT7B2(...a)};
const writeBeforeT7B2=writeState58;writeState58=function(...a){invalidateRouteDataT7B2();return writeBeforeT7B2(...a)};
const lockBeforeT7B2=lockStartup39;lockStartup39=function(...a){clearRoutePagesT7B2();return lockBeforeT7B2(...a)};
window.addEventListener('resize',clearRoutePagesT7B2,{passive:true});window.addEventListener('languagechange',clearRoutePagesT7B2);window.addEventListener('pagehide',clearRoutePagesT7B2);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearRoutePagesT7B2()});document.fonts?.addEventListener?.('loadingdone',clearRoutePagesT7B2);
/* Settings: skip redundant *derived* decorations on a category/detail switch only.
   The existing registry, search, dependency and backup logic still run. A synchronous
   observer drain detects structural/disabled changes even before its callback fires. */
let decorT7B2=null,openingSettingsT7B2=0;
const controlSelectorT7B2='input,select,.pref32,.setting,.tool-setting';
function decorMutationT7B2(records){return records.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(n.matches(controlSelectorT7B2)||n.querySelector(controlSelectorT7B2))))}
function clearDecorT7B2(){decorT7B2?.observer.disconnect();decorT7B2=null}
function decorKeyT7B2(){return JSON.stringify([state.settings,uiLocale()])}
function recordDecorT7B2(){
 if(!sh55?.isConnected||view!=='settings'||modified58||decoratingTrial06||buildingSettingGroups)return;
 if(decorT7B2?.shell!==sh55){clearDecorT7B2();const d={shell:sh55,key:'',dirty:false,observer:null};d.observer=new MutationObserver(rs=>{if(decorMutationT7B2(rs))d.dirty=true});d.observer.observe(sh55,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','id','type','data-range32','data-pref41','data-pref43','data-choice32','data-bool32','data-colorpref32','data-pref49','data-setting','data-custom','data-shell44']});decorT7B2=d}
 const d=decorT7B2;d.observer.takeRecords();d.key=decorKeyT7B2();d.dirty=false;
}
const filterBeforeT7B2=filterModified58;
filterModified58=function(){
 const d=decorT7B2;
 if(d&&openingSettingsT7B2&&!modified58&&!decoratingTrial06&&d.shell===sh55&&sh55?.isConnected&&view==='settings'){
  if(decorMutationT7B2(d.observer.takeRecords()))d.dirty=true;
  if(!d.dirty&&d.key===decorKeyT7B2()&&!sh55.querySelector('.modified-hide58,.no-modified58'))return;
 }
 const r=filterBeforeT7B2();recordDecorT7B2();return r;
};
const openBeforeT7B2=openSettings55;
openSettings55=function(...a){openingSettingsT7B2++;try{return openBeforeT7B2(...a)}finally{openingSettingsT7B2--}};
const lockDecorBeforeT7B2=lockStartup39;lockStartup39=function(...a){clearDecorT7B2();return lockDecorBeforeT7B2(...a)};
window.addEventListener('pagehide',clearDecorT7B2);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearDecorT7B2()});
