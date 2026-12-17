/* Trial06 B6: scoped UI repairs. Keep B1–B5 contracts, original storage and native bridge. */
const cssTrial06B6=document.createElement('style');cssTrial06B6.id='trial06-b6';cssTrial06B6.textContent=`
/* F01: keep the filter and view button as a single flex item; only the select shrinks. */
:root #app .home56 .compact-filters56:has(.filter-pair-b6){display:flex;flex-wrap:wrap;align-items:center}
:root #app .home56 .compact-filters56:has(.filter-pair-b6)>.chips{flex:0 1 auto;min-width:0;max-width:100%;max-height:none!important;flex-wrap:wrap!important;overflow:visible!important}
:root #app .home56 .compact-filters56:has(.filter-pair-b6)>.chips>.hr-capsule41{flex:0 1 auto!important;max-width:100%;min-width:0}
:root #app .home56 .compact-filters56>.filter-pair-b6{display:flex;align-items:center;gap:6px;flex:1 1 76px;min-width:76px;max-width:100%}
:root #app .home56 .filter-pair-b6>.group-strip{flex:1 1 0;min-width:0;width:0;margin:0!important}
:root #app .home56 .filter-pair-b6>.filter-menu56{flex:none}
:root #app .home56 .filter-pair-b6 .select-shell{min-width:0;width:100%;max-width:100%}
:root #app .home56 .filter-pair-b6 .select-trigger{min-width:0;width:100%;max-width:100%;gap:3px;padding-inline:clamp(3px,1vw,8px)}
:root #app .home56 .filter-pair-b6 .select-trigger>span{min-width:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:root #app .home56 .compact-filters56[data-cap-full-b5]:has(.filter-pair-b6)>.chips{flex-basis:100%}
/* F02: paint only during the approach to the original sticky boundary. Same page gradient. */
:root #app .settings-sticky-marker-b6{display:block;height:0;min-height:0;margin:0;padding:0;border:0;pointer-events:none;overflow-anchor:none}
:root[data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{background:var(--bg);opacity:var(--detail-opacity-b6,0);bottom:-12px;mask-image:linear-gradient(to bottom,#000 0,#000 calc(100% - 12px),transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 0,#000 calc(100% - 12px),transparent 100%)}
:root[data-glass41=on][data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{background:radial-gradient(ellipse at 12% 0%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 54%),radial-gradient(ellipse at 95% 60%,color-mix(in srgb,var(--accent) 5%,transparent),transparent 58%),var(--bg);background-attachment:fixed}
/* F03: only the affected select rows; retain hit targets, controls and unrelated preferences. */
:root #app .settings-shell .hr-cap-group42>.pref32:has(>.select-shell){padding-block:4px!important;min-height:40px;align-items:center;gap:8px}
:root #app .settings-shell .hr-cap-group42>.pref32:has(>.select-shell)>span{min-width:0;flex:1 1 0}
:root #app .settings-shell .hr-cap-group42>.pref32:has(>.select-shell)>.select-shell{flex:0 0 52%;width:52%;min-width:0;max-width:52%}
:root #app .settings-shell .hr-cap-group42>.pref32:has(>.select-shell)>.select-shell>.select-trigger{width:100%;min-width:0}
/* F04: recover header whitespace only. No control sizing or chart changes. */
:root #overlay .modal:has(>.ble18-modal){padding-block:12px!important}
:root #overlay .modal:has(>.ble18-modal)>.line:first-child{margin-bottom:6px!important}
:root #overlay .modal:has(>.ble18-modal)>.line:first-child>h2{margin-bottom:0!important}
:root #overlay #recordToggle19[data-recording-b6]{color:var(--accent)!important;background-color:color-mix(in srgb,var(--accent) 15%,var(--surface))!important;background-image:none!important;box-shadow:inset 0 0 0 1px var(--accent)!important}
:root #overlay #recordStatus19[data-recording-b6]{color:var(--accent)}
/* F05: don't let nav/floating controls flash while a search IME is visible. */
:root[data-select-edit-b5] #app>.nav:not(.nav-preview41),:root[data-select-edit-b5] #app>.scrolltop35,:root[data-select-edit-b5] #app>#activeHrCapsule41[data-float=true],:root[data-select-edit-b5] #app>.home-fab20{visibility:hidden!important;pointer-events:none!important;opacity:0!important}
/* CARD-01/03: large cards use a real last content row for the action (no absolute overlap). */
:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01):has(.large-tail-b6)>.entry-foot35{display:none}
:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01) .large-tail-b6{display:flex;align-items:flex-end;gap:6px;min-width:0}
:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01) .large-tail-b6>.entry-meta35{min-width:0;flex:1;padding:0}
:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01) .large-tail-b6 .summary-meta,:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01) .large-tail-b6 .tags{padding-inline-end:0}
:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01) .large-tail-b6>.entry-more19{position:static!important;inset:auto!important;margin:0 0 0 auto!important;align-self:flex-end;flex:none;transform:translateX(calc((var(--action-width22,40px) - 28px)/2))}
:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01) .large-preview-tail-b6>.entry-preview35{flex:1;min-width:0;margin-bottom:0!important}
:root #app .list.view-large .entry.standard-card21:not(.grid-card-trial01) .large-preview-tail-b6{align-items:flex-end}
/* CARD-06: explicit independent padding is not silently constrained by the inherited 4% cap. */
@supports (width:1cqi){:root[data-grid-own-trial06=on] #app .grid-section-trial01>.entry.grid-card-trial01{--grid-pad-b3:min(var(--grid-pad-trial06),max(4px,calc((100cqi - var(--grid-gap-x-trial06))*.07)))}:root[data-grid-own-trial06=on] #app .grid-section-trial01[data-single-trial01=full]>.entry.grid-card-trial01:last-child:nth-child(odd){--grid-pad-b3:min(var(--grid-pad-trial06),max(4px,14cqi))}}
/* CARD-05/06: opt-in min height, only non-fixed modes; existing grid geometry remains authoritative. */
:root[data-card-min-b6=on] #app .list:not(.view-grid) .entry.standard-card21{min-height:var(--card-min-b6)!important}
:root[data-card-min-b6=on] #app .grid-section-trial01:not([data-height-trial01=fixed])>.entry.grid-card-trial01{min-height:var(--card-min-b6)!important}
`;document.head.append(cssTrial06B6);
// Keep the original DOM and styles when not using the visible chips capsule.
const placeCapB6Base=placeCapsuleA3;placeCapsuleA3=function(){const r=placeCapB6Base(),f=app.querySelector('.compact-filters56');if(!f)return r;const cap=f.querySelector('.chips>.hr-capsule41[data-position=chips]:not([hidden])'),pair=f.querySelector(':scope>.filter-pair-b6');if(cap&&!pair){const g=f.querySelector(':scope>.group-strip'),b=f.querySelector(':scope>.filter-menu56');if(g&&b){const w=document.createElement('div');w.className='filter-pair-b6';g.before(w);w.append(g,b)}}else if(!cap&&pair){pair.before(...pair.children);pair.remove()}return r};
let detailFrameB6=0;
function detailRead107(){if(view!=='settings'||!sh55?.isConnected)return null;const detail=sh55.querySelector(':scope>.settings-detail55:not([hidden])');if(!detail||!detail.getClientRects().length||!state.settings.settingsDetailStickyTrial06)return null;const marker=detail.previousElementSibling;if(!marker?.classList.contains('settings-sticky-marker-b6'))return null;const z=state.settings.uiZoom/100||1,c=getComputedStyle(detail),top=parseFloat(c.top)*z,normal=marker.getBoundingClientRect().top+parseFloat(c.marginTop)*z;const distance=normal-top;const alpha=motion20()&&state.settings.settingsMotion56!==false?Math.max(0,Math.min(1,1-distance/(12*z))):Number(distance<=1);return {detail,marker,alpha:alpha.toFixed(3)}}
function detailWrite107(value){if(!value)return;const {detail,marker,alpha}=value;if(view!=='settings'||document.hidden||startupLocked39||!state.settings.settingsDetailStickyTrial06||!detail.isConnected||detail.hidden||detail.previousElementSibling!==marker||!sh55?.contains(detail)){cq107.stale++;return}setVar52(detail,'--detail-opacity-b6',alpha)}
function updateDetailPaintB6(){detailFrameB6=0;detailWrite107(detailRead107())}
function queueDetailPaintB6(){if(view!=='settings'||detailFrameB6)return;if(!cqLayout107()){detailFrameB6=requestAnimationFrame(updateDetailPaintB6);return}detailFrameB6=-1;cqPaint107(detailRead107,value=>{detailFrameB6=0;detailWrite107(value)},()=>{detailFrameB6=0;updateDetailPaintB6()})}
const syncDetailB6Base=syncSettingsDetailB4;syncSettingsDetailB4=function(){syncDetailB6Base();if(view==='settings'&&sh55?.isConnected){const d=sh55.querySelector(':scope>.settings-detail55');if(d&&!d.previousElementSibling?.classList.contains('settings-sticky-marker-b6')){const m=document.createElement('span');m.className='settings-sticky-marker-b6';m.setAttribute('aria-hidden','true');d.before(m)}}queueDetailPaintB6()};
window.addEventListener('scroll',queueDetailPaintB6,{passive:true});window.addEventListener('resize',queueDetailPaintB6,{passive:true});
const recordVisualB6Base=refreshRecording19;refreshRecording19=function(){const r=recordVisualB6Base();for(const id of ['recordToggle19','recordStatus19'])document.getElementById(id)?.toggleAttribute('data-recording-b6',!!hrSession19);return r};
/* Track the full pre-IME viewport per width; restore only after the viewport has recovered.
   A physical keyboard / unchanged viewport falls back to a short focus transition. */
let searchFullB6=null,searchActiveB6=false,searchGraceB6=0,searchRestoreB6=0;
function searchGeometryB6(){const v=window.visualViewport;return {w:Math.round(innerWidth),h:Math.round(Math.min(innerHeight,v?.height||innerHeight))}}
function searchFocusB6(){return !!(popup?.menu?.dataset.searchTrial06==='true'&&popup.menu.contains(document.activeElement)&&document.activeElement.matches('input[type=search]'))}
function searchChromeB6(){const g=searchGeometryB6(),focus=searchFocusB6(),root=document.documentElement;clearTimeout(searchRestoreB6);if(!searchFullB6||searchFullB6.w!==g.w){searchFullB6=g;searchActiveB6=false}if(focus&&!searchActiveB6){searchActiveB6=true;searchGraceB6=performance.now()+450}if(!searchActiveB6&&!focus){searchFullB6=g;root.removeAttribute('data-select-edit-b5');return}if(g.h>searchFullB6.h)searchFullB6=g;const reduced=searchFullB6.h-g.h>Math.max(55,searchFullB6.h*.10);// Picker focus alone is not an IME transition. On a hardware keyboard or
 // slow IME the grace timer otherwise hides then flashes the navigation.
 const picker=popup?.menu?.dataset.searchTrial06==='true'&&popup.menu.contains(document.activeElement);
 if(reduced||focus&&!picker&&performance.now()<searchGraceB6){root.setAttribute('data-select-edit-b5','');if(!reduced)searchRestoreB6=setTimeout(searchChromeB6,Math.max(20,searchGraceB6-performance.now()+5));return}searchRestoreB6=setTimeout(()=>{const now=searchGeometryB6();if(searchFullB6.w===now.w&&searchFullB6.h-now.h<=Math.max(55,searchFullB6.h*.10)){restoreSearchChromeB6();if(!searchFocusB6()){searchActiveB6=false;searchFullB6=now}}},180)}
function restoreSearchChromeB6(){const root=document.documentElement;if(!root.hasAttribute('data-select-edit-b5'))return;root.removeAttribute('data-select-edit-b5');if(motion20()){const nav=app.querySelector(':scope>.nav:not(.nav-preview41)');if(nav&&getComputedStyle(nav).visibility==='visible')cqFadeNav107(nav,Math.min(180,state.settings.animationSpeed))}}
document.addEventListener('pointerdown',e=>{if(popup?.menu?.dataset.searchTrial06==='true'&&popup.menu.contains(e.target)&&e.target.matches('input[type=search]')){searchGraceB6=performance.now()+450;searchChromeB6()}},true);
// Replace B5 timer, retaining its existing listeners and positioning function.
suspendSearchChromeB5=function(){clearTimeout(searchChromeTimerB5);searchChromeB6()};
window.addEventListener('resize',searchChromeB6,{passive:true});window.visualViewport?.addEventListener('resize',searchChromeB6,{passive:true});document.addEventListener('focusin',searchChromeB6);document.addEventListener('focusout',()=>queueMicrotask(searchChromeB6));
const closeSearchB6Base=closeSelect;closeSelect=function(){if(searchFocusB6())document.activeElement.blur();const r=closeSearchB6Base();queueMicrotask(searchChromeB6);return r};
searchFullB6=searchGeometryB6();
/* Existing defaults/validation/reset pipeline. No forced changes to old saved settings. */
function prefsCardB6(st={}){return {cardMinEnabledB6:st.cardMinEnabledB6===true,cardMinHeightB6:st.cardMinHeightB6!=null&&Number.isFinite(+st.cardMinHeightB6)?Math.max(80,Math.min(280,Math.round(+st.cardMinHeightB6))):140}}
const cardDefsB6=[['cardMinEnabledB6','使用卡片最小高度','check'],['cardMinHeightB6','卡片最小高度',80,280,' px']];
for(const [k,v] of Object.entries({'卡片自适应高度':['Adaptive card height','卡片自適應高度','カード高さの自動調整'],'使用卡片最小高度':['Use minimum card height','使用卡片最小高度','最小カード高さを使う'],'卡片最小高度':['Minimum card height','卡片最小高度','カードの最小高さ']})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
const cfgCardB6Base=cfgValueOk;cfgValueOk=function(k,v,d){if(k==='cardMinHeightB6'&&(!Number.isInteger(v)||v<80||v>280))return false;return cfgCardB6Base(k,v,d)};
const themeCardB6Base=applyTheme;applyTheme=function(){const r=themeCardB6Base();const p=state.settings,root=document.documentElement;root.dataset.cardMinB6=p.cardMinEnabledB6?'on':'off';setVar52(root,'--card-min-b6',p.cardMinHeightB6+'px');queueDetailPaintB6();return r};
const groupsCardB6Base=setupGroups55;setupGroups55=function(){groupsCardB6Base();addGroupA3('editor','cardHeightB6','卡片自适应高度',cardDefsB6);wireNumbers49();wireControls54();enhanceSelects();bindResetsA3();markPrefs49()};
