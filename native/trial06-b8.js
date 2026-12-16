/* B8: narrowly scoped UI changes. V48 editor shield and Perf46 remain untouched. */
const styleB8=document.createElement('style');styleB8.id='trial06-b8';styleB8.textContent=`
/* Preserve card hit targets while using the trailing padding more efficiently. */
:root #app .grid-card-trial01{--b8-action-shift:min(var(--grid-pad-b3,4px),max(0px,calc(var(--action-half22,20px) - 14px)));--b8-star-inset:max(0px,calc(var(--action-half22,20px) - var(--b8-action-shift) - 14px))}
:root #app .grid-card-trial01 .entryhead{grid-template-columns:minmax(0,1fr) calc(28px + var(--b8-star-inset))}
:root #app .grid-card-trial01 .entryhead .star{justify-self:end;margin-inline-end:var(--b8-star-inset)!important}
:root #app .grid-card-trial01>.grid-footer-b3{flex-wrap:nowrap;align-items:flex-end}
:root #app .grid-card-trial01>.grid-footer-b3>.entry-more19{margin-inline-end:calc(-1 * var(--b8-action-shift))!important;align-self:flex-end}
:root #app .grid-card-trial01>.grid-footer-b3 .grid-count-trial01{flex:1 1 0;min-width:0}
:root #app .grid-card-trial01>.grid-footer-b3>.entry-more19 svg{align-self:end;margin-bottom:calc((1.35 * 11px * var(--ui-scale,1) - 16px)/2)}
:root #app .scope-panel44 .info-detail-b8{margin-top:8px;border-top:1px solid var(--border);padding-top:5px;min-width:0}
:root #app .info-detail-b8>summary{color:var(--muted);cursor:pointer;padding:6px 0;overflow-wrap:anywhere}
:root #app .info-links-b8{display:flex;flex-wrap:wrap;gap:6px;min-width:0}
:root #app .info-links-b8>button{max-width:100%;white-space:normal;overflow-wrap:anywhere}
:root #app .info-detail-b8 dl{margin:6px 0;display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:3px 9px;font-size:.88em}
:root #app .info-detail-b8 dt{color:var(--muted)}:root #app .info-detail-b8 dd{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;min-width:0}
:root #app .scope-title44>small{flex:none;color:var(--muted)}
:root #app .scope-title44>.iconbtn{flex:none}
/* Use exactly the page's safe-area gradient, not a second discontinuous tint. */
:root[data-glass41=on][data-settings-detail-sticky-trial06=on] #app .settings-shell>.settings-detail55:not([hidden])::before{background:linear-gradient(to bottom,var(--bg) 0,var(--bg) calc(var(--safeTopA2,0px) + 2px),transparent calc(var(--safeTopA2,0px) + 84px)),radial-gradient(ellipse at 12% 0%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 54%),radial-gradient(ellipse at 95% 60%,color-mix(in srgb,var(--accent) 5%,transparent),transparent 58%),var(--bg);background-attachment:fixed}
`;document.head.append(styleB8);
/* F01: ignore intermediate viewport dimensions for a focused search picker. B5's settled
   pass still adapts the list to genuinely small viewports. No new scroll listener. */
const positionB8Base=positionSelectB5;positionSelectB5=function(settled){
 if(!settled&&popup?.menu?.dataset.searchTrial06==='true'&&popup.menu.contains(document.activeElement)&&document.activeElement.matches('input[type=search]'))return;
 return positionB8Base(settled);
};
/* F05: extend the existing B6 chrome lifetime to main page search inputs. */
const searchFocusB8Base=searchFocusB6;let pressSearchUntilB8=0;
function mainSearchB8(e){return (view==='settings'||view==='home')&&e instanceof HTMLInputElement&&e.isConnected&&app.contains(e)&&(e.id==='settingsSearch38'||e.id==='search'||e.type==='search')}
searchFocusB6=function(){return searchFocusB8Base()||mainSearchB8(document.activeElement)||performance.now()<pressSearchUntilB8};
document.addEventListener('pointerdown',e=>{if(mainSearchB8(e.target)){pressSearchUntilB8=performance.now()+450;searchChromeB6()}},true);
/* F02: reuse root navigation and return animation. Never recreate the settings shell. */
app.addEventListener('click',e=>{
 if(view!=='settings'||overlay.children.length||popup||!e.target.closest('.nav:not(.nav-preview41) [data-act=settings]'))return;
 e.preventDefault();e.stopImmediatePropagation();cancelTopTrial06();
 const alternate=['overview','directory'].includes(state.settings.settingsMode56);
 if(detail55||alternate&&!overviewRoot56||field55?.value.trim()){
  field55?.blur();sh55?.classList.remove('searching58');rootSettings56();syncClear58(field55);return;
 }
 scrollTopTrial06B4();
},true);
/* Shared group/substance info cards. Archive keeps existing filter and sorting semantics;
   calendar is informational and never resets selected date or selection scope. */
for(const [k,v] of Object.entries({'关联详情':['Related details','關聯詳情','関連情報'],'关联物质':['Related substances','關聯物質','関連物質'],'所属分组':['Related groups','所屬分組','所属グループ'],'无关联详情':['No related details','無關聯詳情','関連情報なし'],'编辑分组档案':['Edit group profiles','編輯分組檔案','グループ資料を編集']})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
let calendarInfoB8=null;
const metaInfoB8Base=entryMetadata;entryMetadata=function(e){
 if(view!=='calendar'||multi32||!['normal','large','grid'].includes(state.settings.cardView))return metaInfoB8Base(e);
 const a=e.substances||[],v=e.vitals||[],chip=(t,k,label,cls)=>`<button type="button" class="${cls} scope-chip44" data-scope44="${t}" data-key44="${esc(k)}" data-user-text>${label}</button>`;
 return `<div class="summary-meta">${e.group?chip('group',e.group,icon('folder')+esc(e.group),'group-badge'):''}${a.slice(0,3).map(x=>substanceKey44(x)?chip('sub',substanceKey44(x),esc(substanceKey44(x)),'tag'):`<span class="tag">${esc(tr('物质档案'))}</span>`).join('')}${a.length>3?`<span class="tag">+${a.length-3}</span>`:''}${v.length?`<span class="group-badge vital-count">${icon('heart')}${v.length} ${esc(tr('次体征记录'))}</span>`:''}</div>`;
};
function sameInfoB8(a,b){return !!a&&!!b&&a.type===b.type&&a.key===b.key}
function infoModelB8(sc){
 const norm=s=>String(s||'').toLocaleLowerCase(), matches=p=>norm(substanceKey44(p))===norm(sc.key),groups=new Set(),profiles=new Map();
 const add=p=>{if(substanceKey44(p))profiles.set(profileContent20(p),p)};
 if(sc.type==='group'){
  for(const p of state.groupPresets[sc.key]||[])add(p);
 }else{
  for(const [g,ps] of Object.entries(state.groupPresets||{}))for(const p of ps)if(matches(p)){groups.add(g);add(p)}
  for(const e of state.entries)for(const p of e.substances||[])if(matches(p)){add(p)}
 }
 const edit=sc.type==='group'?state.groups.indexOf(sc.key):groups.size===1?state.groups.indexOf([...groups][0]):-1;
 return {groups:[...groups],profiles:[...profiles.values()],edit};
}
function decorateInfoB8(panel,sc){
 if(!panel||!sc||panel.querySelector('.info-detail-b8'))return;
 const model=infoModelB8(sc),head=panel.querySelector('.scope-title44'),close=head?.querySelector('button:last-child');
 if(model.edit>=0&&close){const edit=document.createElement('button');edit.type='button';edit.className='iconbtn';edit.setAttribute('aria-label',tr('编辑分组档案'));edit.title=tr('编辑分组档案');edit.innerHTML=icon('edit');if(!edit.innerHTML)edit.textContent='✎';edit.onclick=()=>editGroupFromInfoB9(model.edit);close.before(edit)}
 const detail=document.createElement('div');detail.className='info-detail-b8';const summary=document.createElement('button');summary.type='button';summary.className='info-summary74';summary.setAttribute('aria-expanded','false');summary.innerHTML=`<span class="info-arrow74" aria-hidden="true">▸</span><span>${esc(tr('关联详情'))}</span>`;detail.append(summary);
 const content=document.createElement('div');content.className='info-detail-content74';content.hidden=true;detail.append(content);
 function build74(){if(detail.dataset.built)return;detail.dataset.built='1';const links=document.createElement('div');links.className='info-links-b8';const names=sc.type==='group'?[...new Set(model.profiles.map(substanceKey44))]:model.groups;
 for(const name of names){const b=document.createElement('button');b.className='chip';b.type='button';b.textContent=name;b.onclick=()=>{const next={type:sc.type==='group'?'sub':'group',key:name};if(view==='calendar'){calendarInfoB8=next;mountCalendarInfoB8()}else startScope44(next.type,next.key)};links.append(b)}
 if(names.length){const label=document.createElement('p');label.className='muted';label.textContent=tr(sc.type==='group'?'关联物质':'所属分组');content.append(label,links)}
 if(sc.type==='sub')for(const p of model.profiles){const dl=document.createElement('dl');for(const [k,label] of [['cas','CAS'],['form','形态'],['detail','详情'],['note','备注']])if(p[k]){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=tr(label);dd.textContent=String(p[k]);dl.append(dt,dd)}if(dl.children.length)content.append(dl)}
 if(!content.children.length){const n=document.createElement('p');n.className='muted';n.textContent=tr('无关联详情');content.append(n)}
 }
 summary.addEventListener('click',ev=>{ev.preventDefault();const open=summary.getAttribute('aria-expanded')!=='true';summary.setAttribute('aria-expanded',String(open));build74();animateInfo74(content,open)});panel.append(detail);

}

function mountCalendarInfoB8(){
 if(view!=='calendar')return;const sh=app.querySelector('.calendar-records32');if(!sh)return;sh.querySelector('.calendar-info-b8')?.remove();if(!calendarInfoB8||multi32)return;
 const sc=calendarInfoB8,p=document.createElement('section');p.className='scope-panel44 calendar-info-b8';p.innerHTML=`<div class="scope-title44">${icon(sc.type==='group'?'folder':'tag')}<strong data-user-text>${esc(sc.key)}</strong><small>${esc(tr(sc.type==='group'?'物质分组':'物质'))}</small><button type="button" class="iconbtn" aria-label="${esc(tr('关闭'))}">${icon('x')}</button></div>`;
 p.querySelector('button').onclick=()=>{calendarInfoB8=null;p.remove()};sh.querySelector('.calendar-record-heading')?.before(p);decorateInfoB8(p,sc);
}
app.addEventListener('click',e=>{const b=e.target.closest('[data-scope44]');if(view!=='calendar'||multi32||!b)return;e.preventDefault();e.stopImmediatePropagation();const next={type:b.dataset.scope44,key:b.dataset.key44};calendarInfoB8=sameInfoB8(calendarInfoB8,next)?null:next;mountCalendarInfoB8()},true);
const calInfoB8Base=renderCalendar;renderCalendar=function(){const r=calInfoB8Base();mountCalendarInfoB8();return r};
const homeInfoB8Base=renderHome;renderHome=function(){const r=homeInfoB8Base();if(scope44)decorateInfoB8(app.querySelector('.scope-panel44'),scope44);return r};
const startInfoB8Base=startScope44;startScope44=function(type,key){if(sameInfoB8(scope44,{type,key})){scope44=null;query='';filter='all';renderHome();return}return startInfoB8Base(type,key)};
/* Keep contextual info valid after changing the calendar date or mutating a group. */
let calendarInfoScopeB8='';
const calendarMountB8Base=mountCalendarInfoB8;mountCalendarInfoB8=function(){
 const key=selectedDate||day(month).slice(0,7);if(calendarInfoScopeB8&&calendarInfoScopeB8!==key)calendarInfoB8=null;calendarInfoScopeB8=key;return calendarMountB8Base();
};
const infoGroupActionB8Base=extraActions;extraActions=function(a){
 if(a!=='savegroup'&&a!=='removegroupyes')return infoGroupActionB8Base(a);
 const previous=activeGroup,next=a==='savegroup'?val('groupName'):'';const r=infoGroupActionB8Base(a);
 if(previous&&!state.groups.includes(previous)){
  let changed=false;for(const sc of [scope44,calendarInfoB8])if(sc?.type==='group'&&sc.key===previous){if(next&&state.groups.includes(next))sc.key=next;else if(sc===scope44)scope44=null;else calendarInfoB8=null;changed=true}
  if(changed){const y=scrollY;render();scrollTo(0,y)}
 }
 return r;
};
/* CARD-08: independent, default-expanded group folds; do not alter date sorting,
   pin partition, or the logical selection scope for hidden groups. */
function prefsGroupFoldB8(st={}){return {foldGroupsB8:Array.isArray(st.foldGroupsB8)?[...new Set(st.foldGroupsB8.filter(x=>typeof x==='string'&&x.length<=80))].slice(0,500):[]}}
const foldCfgB8Base=cfgValueOk;cfgValueOk=function(k,v,d){if(k==='foldGroupsB8'&&(!Array.isArray(v)||v.length>500||v.some(x=>typeof x!=='string'||x.length>80)))return false;return foldCfgB8Base(k,v,d)};
styleB8.textContent+=`
:root #app .list.view-grid:has(>.group-fold-b8){display:flex;flex-direction:column;gap:var(--card-gap54,var(--gap32,12px));min-width:0}
:root #app .group-toggle-b8{display:flex;align-items:center;text-align:start;gap:7px;min-width:0;width:100%;background:transparent;color:var(--muted);padding:5px 0;margin:0}
:root #app .group-toggle-b8>span{flex:1;min-width:0;overflow-wrap:anywhere}
:root #app .group-toggle-b8>small{flex:none}
:root #app .group-fold-b8{display:grid;gap:var(--card-gap54,var(--gap32,12px));min-width:0;overflow-anchor:none}
:root #app .group-fold-b8[hidden]{display:none!important}
:root #app .group-toggle-b8[aria-expanded=true] .disclosure57{transform:rotate(90deg)}
`;
const groupListB8Base=renderList;renderList=function(list,group=true){
 if(view!=='home'||!groupMode||scope44||!list.length)return groupListB8Base(list,group);
 const grid=state.settings.cardView==='grid',p=gridPrefsTrial01(state.settings),folded=state.settings.foldGroupsB8||[],forced=pinForcedTrial02();
 const cards=items=>grid?`<div class="grid-section-trial01" data-height-trial01="${p.gridHeightTrial01}" data-single-trial01="${p.gridSingleTrial01}" data-dates-trial01="${p.gridDatesTrial01}">${items.map(gridCardTrial01).join('')}</div>`:items.map(card).join('');
 const pinned=list.filter(e=>e.pinned32),buckets=new Map();for(const e of list)if(!e.pinned32){let k=e.group||'';if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(e)}
 let i=0;return (pinned.length?pinnedArchiveMarkup(pinned.length,cards(pinned)):'')+[...buckets].map(([name,items])=>{const open=forced||!folded.includes(name),id='group-fold-b8-'+i++;return `<button type="button" class="daylabel group-toggle-b8" data-fold-group-b8="${esc(name)}" aria-controls="${id}" aria-expanded="${open}"${forced||multi32?' disabled':''}>${icon('folder')}<span data-user-text>${esc(name||tr('未分组'))}</span><small>${items.length}</small>${disclosure57()}</button><div class="group-fold-b8" id="${id}"${open?'':' hidden inert'}>${cards(items)}</div>`}).join('');
};
app.addEventListener('click',e=>{const b=e.target.closest('[data-fold-group-b8]');if(!b||view!=='home'||multi32||pinForcedTrial02())return;e.preventDefault();e.stopImmediatePropagation();const k=b.dataset.foldGroupB8,w=b.nextElementSibling;if(!w?.classList.contains('group-fold-b8'))return;const folded=new Set(state.settings.foldGroupsB8||[]),open=folded.has(k);if(open)folded.delete(k);else folded.add(k);state.settings.foldGroupsB8=[...folded];b.setAttribute('aria-expanded',String(open));w.inert=!open;if(open&&w.hidden){w.hidden=false;layoutGridTrial01();w.hidden=true}animateDisclosure57(w,open);queueGridTrial01();persistDisclosureTrial02B()},true);
const groupSelectionB8Base=selectionScope32;selectionScope32=function(){const list=groupSelectionB8Base();if(view!=='home'||!groupMode||scope44||pinForcedTrial02())return list;const folded=new Set(state.settings.foldGroupsB8||[]);if(!folded.size)return list;const recent=visibleRecentIdsB10();return list.filter(e=>e.pinned32||!folded.has(e.group||'')||recent.has(e.id))};
const groupPaintB8Base=paintRecordSelection57;paintRecordSelection57=function(id){const r=groupPaintB8Base(id);for(const b of app.querySelectorAll('[data-fold-group-b8]'))b.disabled=multi32||pinForcedTrial02();const p=app.querySelector('.calendar-info-b8');if(p){p.hidden=multi32;p.inert=multi32}return r};
