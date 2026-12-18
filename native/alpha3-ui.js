/* Alpha 3 candidate: shared UI fixes, portable DIY settings. No change to cryptographic policy. */
function optsA3(s={}){const n=(k,a,b,d)=>s[k]!==null&&s[k]!==undefined&&Number.isFinite(+s[k])?Math.max(a,Math.min(b,Math.round(+s[k]))):d,e=(k,a,d)=>a.includes(s[k])?s[k]:d;let keys=['all','copy','cut','share','fold','delete'],order=Array.isArray(s.rowOrderA3)?s.rowOrderA3.filter(k=>keys.includes(k)):keys;return {logoHomeA3:s.logoHomeA3!==false,gripA3:e('gripA3',['4','6','9'],'4'),rowMinA3:n('rowMinA3',32,100,48),rowGapA3:n('rowGapA3',0,20,6),rowPaddingA3:n('rowPaddingA3',4,24,10),rowDividerA3:s.rowDividerA3===true,ctxGapA3:n('ctxGapA3',2,14,6),ctxPaddingA3:n('ctxPaddingA3',8,24,14),ctxIconsA3:s.ctxIconsA3===true,ctxNoteA3:e('ctxNoteA3',['pill','row'],'pill'),capsuleFitA3:e('capsuleFitA3',['auto','full','compact'],'auto'),vitalSizeA3:n('vitalSizeA3',20,40,26),usageSizeA3:n('usageSizeA3',20,44,28),rowBarHeightA3:n('rowBarHeightA3',44,76,54),rowBarOffsetA3:n('rowBarOffsetA3',0,32,8),rowBarRadiusA3:n('rowBarRadiusA3',8,40,24),rowBarMarginA3:n('rowBarMarginA3',8,32,12),rowBarLabelA3:e('rowBarLabelA3',['both','icon','text'],'both'),rowOrderA3:[...new Set([...order,...keys])],rowShownA3:Array.isArray(s.rowShownA3)?[...new Set(s.rowShownA3.filter(k=>keys.includes(k)))]:['all','copy','cut','delete']}}
const rowOpsA3={all:['check','全选'],copy:['copy','复制'],cut:['scissors','剪切'],share:['share','分享'],fold:['next','折叠'],delete:['trash','删除']};
const a3css=document.createElement('style');a3css.textContent=`
html,body{min-height:100%;background-color:var(--bg)}body{min-height:100dvh}#app{min-height:100dvh;box-sizing:border-box}html{scroll-padding-top:calc(var(--safeTopA2,0px) + 8px)}
:root .settings-hit38{display:grid!important;grid-template-columns:minmax(0,1fr)!important;text-align:start!important;gap:4px!important;align-items:start!important;min-width:0!important;white-space:normal!important;padding:12px!important}
:root .settings-hit38>span{display:block!important;min-width:0!important;width:100%!important;word-break:normal!important;overflow-wrap:anywhere!important;white-space:normal!important;line-height:1.4;max-height:2.8em;overflow:hidden}
:root .settings-hit38>small{display:block!important;min-width:0!important;width:100%!important;max-width:none!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;text-align:start!important}
:root .pref32[data-dirty49]>span:first-child::after,:root .setting[data-dirty49]>div:first-child::after{display:none!important}.a3-dot{display:inline-block!important;width:5px!important;height:5px!important;background:var(--accent)!important;border-radius:50%!important;vertical-align:middle!important;margin-inline-start:6px!important;flex:none!important;padding:0!important;box-shadow:none!important}.a3-dot[hidden]{display:none!important}
:root .setting,:root .pref32{align-items:center;min-width:0;column-gap:8px}.setting>div:first-child,.pref32>span:first-child{min-width:0;overflow-wrap:break-word}.setting>div:first-child>p{margin:4px 0 0}.setting select,.pref32 select{min-width:0;max-width:52%}.a2-order{align-items:center!important;grid-template-columns:32px minmax(0,1fr) 32px 32px 42px!important}.a2-order>*{align-self:center;margin:0!important}.a2-order button{display:flex!important;align-items:center;justify-content:center;padding:0!important}.a2-order input{justify-self:center}.a2-order .a2-grip svg{width:18px;height:18px}.module-row56 .grip56{display:flex;align-items:center;justify-content:center}
:root .editor-shell .context-summary .context-chip58 span{background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:0!important;color:var(--text)!important}.context-summary{gap:var(--ctxGapA3,6px)!important;flex-wrap:wrap}.context-chip58{max-width:100%;white-space:normal}.context-chip58 span{display:inline!important}.editor-shell .compact-context{padding:var(--ctxPaddingA3,14px)}
:root[data-ctx-note-a3=row] .symptom-btn32{display:flex;width:100%;justify-content:flex-start;border-radius:8px;background:transparent!important;box-shadow:none!important;border-color:transparent!important}
:root .journal-line{min-height:var(--rowMinA3,48px);margin-bottom:var(--rowGapA3,6px);padding-inline:var(--rowPaddingA3,10px)}
:root .grip-dots33{display:grid!important;grid-template-columns:repeat(var(--gripColsA3,2),3px)!important;gap:3px!important;place-content:center!important}:root .grip-dots33 i{width:3px!important;height:3px!important;margin:0!important}
:root .line-chips .mini-vital span{min-height:var(--vitalSizeA3,26px)}:root .usage-chips .usage-chip{min-height:var(--usageSizeA3,28px);max-width:100%;white-space:normal;overflow-wrap:anywhere}
:root .editor-shell .selection-bar34{border-radius:var(--rowBarRadiusA3,24px)!important;bottom:calc(var(--rowBarOffsetA3,8px) + max(env(safe-area-inset-bottom),var(--safeBottomA2,0px)));max-width:calc(100% - var(--rowBarMarginA3,12px)*2);box-sizing:border-box}.selection-actions34{display:flex!important;gap:4px!important}.selection-actions34 button{min-width:0;flex:1;min-height:var(--rowBarHeightA3,54px)!important;padding:3px!important}.selection-actions34 button span{white-space:normal;overflow-wrap:break-word;line-height:1.15}.selection-actions34[data-label=icon] button span{display:none}.selection-actions34[data-label=text] button svg{display:none}
:root .hr-capsule41{box-sizing:border-box;flex-shrink:0;max-width:100%;font-variant-numeric:tabular-nums;overflow:visible!important;white-space:nowrap}.hr-cap-text41{white-space:nowrap;font-variant-numeric:tabular-nums}
.home56 .hr-own-line{margin:6px 0 0}
.home56 .hr-own-line .hr-cap-text41{white-space:normal!important;overflow-wrap:anywhere}
.home56 .top>.hr-capsule41{min-width:0;max-width:42%;flex:0 1 auto}
.home56 .chips>.hr-capsule41{min-width:0;max-width:100%}
.hr-capsule41[data-fit-a4=compact] .hr-cap-text41{min-inline-size:5ch}
.compact-filters56 .chips{min-width:0;flex-shrink:1;flex-wrap:wrap;overflow:visible!important}.compact-filters56 .group-strip{min-width:100px}.top .hr-capsule41{margin-left:auto;align-self:center}.top:has(.hr-capsule41){flex-wrap:wrap;gap:8px}.top .brand{min-width:0}.hr-top41:empty{display:none!important}
.modal:has(.record-list19)>.pref32{margin:8px 0!important;padding:4px 0!important}.record-list19{margin-top:6px!important}.hr-group21{margin:8px 0 6px!important}.a3-backup-card{padding:12px;margin:8px 0;border:1px solid var(--border);border-radius:var(--r32,16px);background:var(--surface2)}.a3-backup-card h3{margin:0 0 5px!important;font-size:1em}.a3-backup-card details{margin:7px 0;color:var(--muted);overflow-wrap:anywhere}.a3-backup-card .line{margin:6px 0 0!important}.a3-backup-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.a3-backup-head>*{min-width:0}.a3-group-title{font-weight:600;color:var(--accent);margin:12px 0 6px}.a3-preview{padding:10px;border:1px solid var(--border);border-radius:12px;margin:8px 0}.a3-subgroup{padding-top:12px;border-top:1px solid var(--border);margin-top:12px}
`;document.head.append(a3css);
function varsA3(){const s=state.settings,r=document.documentElement;for(let k of ['rowMin','rowGap','rowPadding','ctxGap','ctxPadding','vitalSize','usageSize','rowBarHeight','rowBarOffset','rowBarRadius','rowBarMargin'])r.style.setProperty('--'+k+'A3',s[k+'A3']+'px');r.style.setProperty('--gripColsA3',s.gripA3==='9'?3:2);r.dataset.rowDividerA3=String(s.rowDividerA3);r.dataset.ctxNoteA3=s.ctxNoteA3}
const themeA3=applyTheme;applyTheme=function(){themeA3();varsA3()};

function rowBtnA3(k){let [ic,l]=rowOpsA3[k];return `<button type="button" data-rowop34="${k}" class="${k==='delete'?'danger':''}" aria-label="${esc(tr(l))}">${icon(ic)}<span>${esc(tr(l))}</span></button>`}
const paintRowA3=paintRowSelect34;paintRowSelect34=function(changedIndex){paintRowA3(changedIndex);let b=app.querySelector('.selection-actions34');if(!b)return;let s=state.settings,keys=s.rowOrderA3.filter(k=>s.rowShownA3.includes(k)),sig=keys.join(',')+s.rowBarLabelA3;if(b.dataset.sigA3!==sig){b.dataset.sigA3=sig;b.dataset.label=s.rowBarLabelA3;b.innerHTML=keys.map(rowBtnA3).join('')+(keys.length<6?`<button type="button" data-act="rowMoreA3">${icon('more')}<span>${esc(tr('更多'))}</span></button>`:'');for(let [dir,label,ic] of [[-1,'上移','up'],[1,'下移','down']]){let x=document.createElement('button');x.type='button';x.className='move49';x.innerHTML=icon(ic)+`<span>${esc(tr(label))}</span>`;x.onclick=()=>moveSelected49(dir);b.append(x)}}b.dataset.label=s.rowBarLabelA3;let all=b.querySelector('[data-rowop34=all]'),yes=current()&&rowSelected34.size===lineText(current()).length;if(all){all.querySelector('span').textContent=tr(yes?'取消全选':'全选');all.setAttribute('aria-label',tr(yes?'取消全选':'全选'))}b.querySelectorAll('[data-rowop34]').forEach(x=>x.disabled=x.dataset.rowop34!=='all'&&!rowSelected34.size)};
const homePaintA3=paintRecordSelection57;paintRecordSelection57=function(changedId){homePaintA3(changedId);let b=app.querySelector('.batch32 [data-act=selectall32]');if(b){let list=selectionScope32(),all=list.length&&list.every(x=>chosen32.has(x.id));(b.querySelector('span')||b).textContent=tr(all?'取消全选':'全选');b.setAttribute('aria-label',tr(all?'取消全选':'全选'))}};
const actionsA3=extraActions;extraActions=function(a){if(a==='rowMoreA3'){let keys=state.settings.rowOrderA3.filter(k=>!state.settings.rowShownA3.includes(k));modal('批量操作',keys.map(k=>`<button class="menuitem" data-act="rowMoreA3:${k}">${icon(rowOpsA3[k][0])} ${esc(tr(rowOpsA3[k][1]))}</button>`).join(''));return true}if(a.startsWith('rowMoreA3:')){let k=a.split(':')[1];closeModal();if(rowOpsA3[k])rowOp34(k);return true}return actionsA3(a)};
// Retain native UI security boundaries. Only known non-security card reset callbacks are replaced.
function bindResetsA3(){const known=defaults().settings;for(let b of app.querySelectorAll('button[data-reset-card47]')){let keys=b.dataset.resetCard47.split(',');if(!keys.length||keys.some(k=>!Object.hasOwn(known,k)))continue;b.onclick=()=>{let origin=view,group=detail55;modal(tr('恢复默认'),`<p>${esc(tr('仅恢复此卡片的设置？'))}</p><div class="modalrow"><button class="secondary" data-act="close">${esc(tr('取消'))}</button><button class="primary" id="resetYesA3">${esc(tr('恢复默认'))}</button></div>`);document.getElementById('resetYesA3').onclick=()=>{if(view!==origin||detail55!==group)return;let old=state.settings,d=defaults().settings;state.settings={...old,...Object.fromEntries(keys.map(k=>[k,d[k]]))};if(!save()){state.settings=old;return}closeModal();applyTheme();rerenderSettings()}}}}
function markDotsA3(only=null){let rows=only instanceof Element?(only.matches('.setting,.pref32')?[only]:[...only.querySelectorAll('.setting,.pref32')]):app.querySelectorAll('.setting,.pref32');for(let r of rows){let label=r.querySelector(':scope > span:first-child,:scope > div:first-child');if(!label)continue;let title=label.querySelector(':scope>.a5-titleline');if(!title){let nodes=[...label.childNodes].filter(n=>!(n.nodeType===1&&n.matches('p,small,button,input,select,output,.a3-dot')));if(!nodes.some(n=>n.textContent.trim()))continue;title=document.createElement('span');title.className='a5-titleline';let words=document.createElement('span');words.className='a5-titlewords';for(let n of nodes)words.append(n);title.append(words);label.prepend(title)}let dot=title.querySelector('.a3-dot');if(!dot){dot=document.createElement('i');dot.className='a3-dot';dot.setAttribute('aria-hidden','true');title.append(dot)}dot.hidden=!r.hasAttribute('data-dirty49')}}
const markA3=markPrefs49;markPrefs49=function(...a){markA3(...a);if(view==='settings')markDotsA3(a[0])};
function addGroupA3(sec,id,title,defs,extra){let section=sh55.querySelector('#settings-'+sec);if(!section)return;let p=document.createElement('div');p.className='panel a3-settings';for(let d of defs)row54(p,d);if(extra)extra(p);reset54(p,defs.map(d=>d[0]).concat(id==='rowbarA3'?['rowOrderA3','rowShownA3']:[]));section.append(p);let nodes=[...p.children];groups55.push({sec,id,title,p,nodes,adv:[]});nodes.forEach(n=>n.dataset.group55=id)}
function rowOrderUIA3(p){let list=document.createElement('div'),preview=document.createElement('div');preview.className='a3-preview selection-actions34';list.className='a3-row-order';p.append(preview,list);function draw(){let s=state.settings;list.replaceChildren();preview.dataset.label=s.rowBarLabelA3;preview.innerHTML=s.rowOrderA3.filter(k=>s.rowShownA3.includes(k)).map(rowBtnA3).join('');preview.querySelectorAll('button').forEach(b=>b.disabled=true);let d=optsA3();list.toggleAttribute('data-dirty49',JSON.stringify(s.rowOrderA3)!==JSON.stringify(d.rowOrderA3)||JSON.stringify(s.rowShownA3)!==JSON.stringify(d.rowShownA3));s.rowOrderA3.forEach((k,i)=>{let r=document.createElement('div');r.className='a2-order';r.innerHTML=`<button class="a2-grip" type="button">${icon('gripA3')}</button><span>${esc(tr(rowOpsA3[k][1]))}</span><button type="button" ${i===0?'disabled':''}>↑</button><button type="button" ${i===s.rowOrderA3.length-1?'disabled':''}>↓</button><input type="checkbox" ${s.rowShownA3.includes(k)?'checked':''}>`;let [g,u,d]=r.querySelectorAll('button');function move(a,b){let [x]=s.rowOrderA3.splice(a,1);s.rowOrderA3.splice(b,0,x);save();draw()}u.onclick=()=>move(i,i-1);d.onclick=()=>move(i,i+1);r.querySelector('input').onchange=e=>{s.rowShownA3=e.target.checked?[...s.rowShownA3,k]:s.rowShownA3.filter(x=>x!==k);save();draw()};list.append(r);dragRowsA2(list,r,g,move)})}draw();p.addEventListener('input',()=>{preview.dataset.label=state.settings.rowBarLabelA3});p.addEventListener('change',()=>{preview.dataset.label=state.settings.rowBarLabelA3})}
paths.gripA3='<circle cx="9" cy="5" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="19" r="1"/>';
const groups72={
 rowlayoutA3:[['gripA3','拖拽把手样式',[['4','四点'],['6','六点'],['9','九点']]],['rowMinA3','空白行最小高度',32,100],['rowGapA3','记录行间距',0,20],['rowPaddingA3','记录行内边距',4,24],['rowDividerA3','显示记录行分隔线','check']],
 rowbarA3:[['rowBarHeightA3','按钮高度',44,76],['rowBarOffsetA3','底部偏移',0,32],['rowBarRadiusA3','工具栏圆角',8,40],['rowBarMarginA3','左右边距',8,32],['rowBarLabelA3','按钮显示方式',[['both','图标与文字'],['icon','仅图标'],['text','仅文字']]]],
 capsulesA3:[['vitalSizeA3','体征胶囊高度',20,40],['usageSizeA3','物质胶囊高度',20,44]],
 logoA3:[['logoHomeA3','点击顶部 Logo 返回首页','check']]
};
const setupA3=setupGroups55;setupGroups55=function(){setupA3();addGroupA3('editor','rowlayoutA3','正文记录行',groups72.rowlayoutA3);addGroupA3('editor','capsulesA3','胶囊外观',groups72.capsulesA3);addGroupA3('editor','rowbarA3','记录行多选工具栏',groups72.rowbarA3,rowOrderUIA3);addGroupA3('appearance','logoA3','快捷交互',groups72.logoA3);let g=groups55.find(x=>x.id==='hrcapsule');if(g){let select=g.p.querySelector('[data-pref41=hrCapPosition41]');if(select&&!select.querySelector('[value=module]')){let o=document.createElement('option');o.value='module';o.textContent=tr('独立模块');select.append(o);select.value=state.settings.hrCapPosition41}let r=row54(g.p,['capsuleFitA3','宽度适配',[['auto','智能适配'],['full','独立一行'],['compact','紧凑同行']]],refreshPreview41);r.dataset.group55=g.id;g.nodes.push(r)}let lock=app.querySelector('#appLock39')?.closest('.setting')?.firstElementChild;if(lock){let words=lock.querySelector('.a5-titlewords');if(words)words.textContent=tr('应用锁');else for(let n of lock.childNodes)if(n.nodeType===3&&n.textContent.trim()){n.textContent=tr('应用锁');break}}for(let grip of app.querySelectorAll('.a2-grip'))grip.innerHTML=icon('gripA3');wireNumbers49();wireControls54();enhanceSelects();bindResetsA3();markDotsA3()};
const renderSettingsA3=renderSettings;renderSettings=function(){let r=renderSettingsA3();bindResetsA3();markPrefs49();return r};
// Logo keeps ordinary navigation; save pending edits before returning home.
app.addEventListener('click',e=>{let l=e.target.closest('.top .brand .logo');if(!l||!state.settings.logoHomeA3)return;e.preventDefault();e.stopImmediatePropagation();if(!flushWrite58())return;if(view==='home')window.scrollTo({top:0,behavior:motion20()?'smooth':'instant'});else go('home')},true);
const capResizeA3=new ResizeObserver(()=>placeCapsuleA3());
let capShellA3;
function placeCapsuleA3(){
 const sh=app.querySelector('.home56'),b=sh?.querySelector('#activeHrCapsule41');
 if(sh!==capShellA3){
  capResizeA3.disconnect();
  capShellA3=sh;
  if(sh)capResizeA3.observe(sh);
 }
 if(!b||b.hidden||b.dataset.float==='true'){for(const row of sh?.querySelectorAll('.hr-own-line:empty')||[])row.remove();for(const module of sh?.querySelectorAll('[data-home-module56=heart]:empty')||[])module.remove();return}
 const pos=b.dataset.position,s=state.settings,top=sh.querySelector('.top'),chips=sh.querySelector('.chips');
 const compact=chips?.closest('.compact-filters56');if(compact)compact.toggleAttribute('data-cap-full-b5',pos==='chips'&&s.capsuleFitA3==='full');
 if(pos==='chips'&&chips){const old=b.closest('.hr-top41'),mod=old?.parentElement,f=chips.querySelector('[data-filter=favorite]');if(b.parentElement!==chips){if(f)f.after(b);else chips.append(b)}if(old&&!old.children.length)old.remove();if(mod?.dataset.homeModule56==='heart'&&!mod.children.length)mod.remove();return}
 const host=pos==='top'?top:chips;
 // The reserve covers translated labels, large numerals and the neighboring controls.
 // The shell width is independent of the capsule and its changing sample count.
 const width=parseFloat(getComputedStyle(sh).width),long=s.hrCapLabel41||s.hrCapDisplay41==='both',scale=Math.max(.75,(s.uiSize||15)/15)*(s.hrCapSize41==='large'?1.15:s.hrCapSize41==='small'?.88:1);
 // Reserve for the configured information type, not changing digits on every heartbeat.
 const threshold=(pos==='top'?(long?480:352):(long?600:480))*scale;
 const own=pos==='module'||s.capsuleFitA3==='full'||!host||
   (s.capsuleFitA3==='auto'&&width<threshold);
 let oldRow=b.closest('.hr-top41'),oldModule=oldRow?.parentElement;
 if(own){
  let row=oldRow||document.createElement('div');
  row.className='hr-top41 hr-own-line';
  if(b.parentElement!==row)row.append(b);
  if(pos==='module'||!host){
   let module=sh.querySelector('[data-home-module56=heart]');
   if(!module){
    module=document.createElement('div');
    module.className='home-module56';
    module.dataset.homeModule56='heart';
    let order=s.homeOrder56;
    let next=[...sh.querySelectorAll('[data-home-module56]')].find(n=>order.indexOf(n.dataset.homeModule56)>order.indexOf('heart'));
    if(next)next.before(module);else sh.append(module);
   }
   if(row.parentElement!==module)module.append(row);
  }else{
   const anchor=host.closest('.compact-filters56')||host;
   if(anchor.nextElementSibling!==row)anchor.after(row);
  }
 }else if(b.parentElement!==host){
  if(pos==='top')host.insertBefore(b,host.querySelector('.new56,.home-more33')||null);
  else{
   let favorite=host.querySelector('[data-filter=favorite]');
   if(favorite)favorite.after(b);else host.append(b);
  }
  if(oldRow&&!oldRow.children.length)oldRow.remove();
 }
 if(oldModule?.dataset.homeModule56==='heart'&&!oldModule.children.length)oldModule.remove();
}
const refreshCapA3=refreshCapsule41;
refreshCapsule41=function(){refreshCapA3();placeCapsuleA3()};
const archA3=hrArchive19;hrArchive19=function(){archA3();for(let c of overlay.querySelectorAll('.record-list19 .trash-row19')){let del=c.querySelector('[data-act^="hrdelete19:"]'),h=c.querySelector('h3');if(del&&h){let details=document.createElement('details');details.style.marginLeft='auto';details.innerHTML='<summary aria-label="更多">'+icon('more')+'</summary>';details.append(del);let row=document.createElement('div');row.className='a3-backup-head';h.before(row);row.append(h,details)}}};
// Backup cards: only derive dates and encryption state from recognized file payloads or provider metadata.
let backupFilterA3={folder:'all',local:'all'},backupSortA3={folder:'new',local:'new'},backupListEpochA3=0;
function backupDateA3(t){let d=new Date(t);return Number.isFinite(d.getTime())&&t>0?day(d)+' '+time(d,true):tr('时间未知')}
function backupListControlsA3(kind){return `<div class="line wrap32" style="margin:6px 0"><select id="backupFilterA3" aria-label="${esc(tr('筛选'))}">${[['all','全部'],['enc','已加密'],['plain','明文'],['unknown','未知']].map(([k,l])=>`<option value="${k}" ${backupFilterA3[kind]===k?'selected':''}>${esc(tr(l))}</option>`).join('')}</select><select id="backupSortA3" aria-label="${esc(tr('排序'))}">${[['new','最新优先'],['old','最早优先'],['size','按大小']].map(([k,l])=>`<option value="${k}" ${backupSortA3[kind]===k?'selected':''}>${esc(tr(l))}</option>`).join('')}</select></div>`}
function backupViewA3(rows,kind){return rows.filter(r=>backupFilterA3[kind]==='all'||backupFilterA3[kind]===r.enc).sort((a,b)=>backupSortA3[kind]==='size'?b.size-a.size:backupSortA3[kind]==='old'?a.at-b.at:b.at-a.at)}
function backupButtonsA3(restore,exp,del,dec=''){return `<div class="line wrap32"><button class="secondary compact" data-act="${esc(restore)}">${icon('history')} ${esc(tr('恢复'))}</button><button class="secondary compact" data-act="${esc(exp)}">${icon('download')} ${esc(tr('导出'))}</button></div><details><summary>${esc(tr('更多'))}</summary>${dec?`<button class="menuitem" data-act="${esc(dec)}">${esc(tr('解密备份'))}</button>`:''}<button class="menuitem danger" data-act="${esc(del)}">${icon('trash')} ${esc(tr('删除备份'))}</button></details>`}
function backupCardA3(r,buttons){return `<div class="a3-backup-card"><div class="a3-backup-head"><h3 data-user-text>${esc(backupDateA3(r.at))}</h3><span class="muted">${esc(tr(r.enc==='enc'?'已加密':r.enc==='plain'?'明文':'状态未知'))}</span></div><p class="muted" data-user-text>${esc(r.label)} · ${Math.max(0,r.size/1024).toFixed(1)} KB</p><details><summary>${esc(tr('备份详情'))}</summary><p data-user-text>${esc(r.name||r.label)}</p><p class="muted">${esc(tr(r.enc==='enc'?'内部信息需解密后读取':'恢复时校验数据完整性'))}</p></details>${buttons}</div>`}
function wireBackupControlsA3(kind,draw){for(let [id,key] of [['backupFilterA3',backupFilterA3],['backupSortA3',backupSortA3]]){let x=document.getElementById(id);if(x)x.onchange=()=>{key[kind]=x.value;draw()}}}
function drawFolderA3(){let rows=folderRowsA2,visible=backupViewA3(rows,'folder');modal('文件夹备份管理',`<p class="muted" data-user-text>${esc(folderInfoA2?.name||'')} · ${rows.length} ${esc(tr('份备份'))}</p>${backupListControlsA3('folder')}<div id="a3FolderCards">${visible.map(r=>backupCardA3(r,backupButtonsA3('folderA2:restore:'+r.index,'folderA2:export:'+r.index,'folderA2:delete:'+r.index))).join('')||'<p class="muted">暂无匹配备份</p>'}</div><div class="modalrow">${mj24Policy(security21)&&rows.some(r=>r.enc==='plain')?'<button class="secondary" data-act="folderA2:migrate">批量加密明文备份</button>':''}<button class="secondary" data-act="close">关闭</button></div>`);wireBackupControlsA3('folder',drawFolderA3)}
folderListA2=async function(){let epoch=++backupListEpochA3;modal('文件夹备份管理','<p class="muted">正在读取备份文件…</p>');let root=overlay.querySelector('.modal');try{let res=await ND260.listFolderBackups();if(!root?.isConnected||epoch!==backupListEpochA3)return;folderRowsA2=(res.rows||[]).map((r,index)=>({...r,index,at:Number(r.at)||0,size:Number(r.size)||0,label:'文件夹备份',enc:'unknown'}));drawFolderA3();root=overlay.querySelector('.modal');let rows=folderRowsA2;for(let r of rows){if(epoch!==backupListEpochA3||!root?.isConnected||startupLocked39)return;try{let a=await ND260.readFolderBackup({id:r.id}),raw=JSON.parse(a.content);r.enc=raw.format==='MomentJournalEncrypted'?'enc':(Array.isArray(raw.entries)||(raw.format==='MomentJournal'&&raw.exportType==='full-backup'&&Array.isArray(raw.data?.state?.entries)))?'plain':'unknown';r.label=r.enc==='unknown'?'未识别备份':'完整备份';let t=Date.parse(raw.exportedAt||'');if(r.enc==='plain'&&Number.isFinite(t))r.at=t}catch{r.enc='unknown'}}if(root?.isConnected&&epoch===backupListEpochA3)drawFolderA3()}catch{if(root?.isConnected){closeModal();toast(tr('文件夹授权失效或无法读取'))}}};
const oldLocalA3=mj22LocalBackup;mj22LocalBackup=function(){let rows=[];for(let key of mj25Keys()){try{let r=mj24ReadLocal(key);if(!r)continue;let k=key===MJ22_AUTO?'auto':key===MJ22_SAFE?'safe':key;rows.push({key:k,at:r.obj.at,size:new TextEncoder().encode(r.obj.data).length,label:key===MJ22_AUTO?'自动本地备份':key===MJ22_SAFE?'导入前安全快照':'历史恢复点',enc:r.encrypted?'enc':'plain'})}catch{rows.push({key:null,at:0,size:0,label:'无法读取的备份（已保留）',enc:'unknown'})}}modal('本地备份管理',backupListControlsA3('local')+backupViewA3(rows,'local').map(r=>backupCardA3(r,r.key?backupButtonsA3('mj25local:restore:'+r.key,'mj25local:export:'+r.key,'mj25local:delete:'+r.key,r.enc==='enc'&&!mj24Policy(security21)?'mj25local:decrypt:'+r.key:''):'')).join('')+`<button class="menuitem" data-act="nativeold260:list">${icon('history')} ${esc(tr('旧版原生备份'))}</button><div class="modalrow"><button class="secondary" data-act="close">${esc(tr('关闭'))}</button><button class="primary" data-act="mj22localnow">${esc(tr('立即备份'))}</button></div>`);wireBackupControlsA3('local',mj22LocalBackup)};
// Use sections within the existing registered group, preserving original controls and their IDs.
function splitSettingsA3(g,buckets){if(!g)return;let assigned=new Set(),sections=[];for(let [title,match] of buckets){let nodes=g.nodes.filter(n=>!assigned.has(n)&&match(n));if(!nodes.length)continue;let wrap=document.createElement('section');wrap.className='a3-subgroup';let h=document.createElement('h3');h.className='a3-group-title';h.textContent=tr(title);wrap.append(h);for(let n of nodes){assigned.add(n);n.removeAttribute('data-hide55');wrap.append(n)}sections.push(wrap)}let rest=g.nodes.filter(n=>!assigned.has(n));g.nodes=[...sections,...rest];for(let n of g.nodes){n.dataset.group55=g.id;g.p.append(n)}}
const compactContextA3=compactContext;compactContext=function(e){let raw=compactContextA3(e);if(state.settings.ctxIconsA3)raw=raw.replace(/(data-act="contextedit58:(food|place|sleep)">)/g,(_,a,k)=>a+icon(k==='food'?'forkA3':k==='place'?'placeA3':'moon')+' ');return raw};
// V106: bounded focus transaction with event-frame visibility guard and settled placement.
// Do not move focus, rewrite a selection, or guess the textarea caret coordinate.
let locateViewportHeight87=window.visualViewport?.height||innerHeight,locateClosing87=false;
let locateGeneration104=0,locateVerify104=0,locateSmooth104=false,locateNewFrame104=0;
let locateTask105=null,locateBaseline105=locateViewportHeight87,locateMin105=locateBaseline105;
const editorClipBounds105=new WeakMap();
let appendAnimations105=[],locateGuardFrame106=0;
function locateTrace105(stage,extra={}){if(typeof detail885==='function')detail885('editor','editor-locate106',{stage,...extra})}
function cancelAppend105(){for(const a of appendAnimations105)a.cancel();appendAnimations105=[]}
function locateViewport105(){const v=window.visualViewport;return {height:v?.height||innerHeight,offset:v?.offsetTop||0}}
function cancelLocate87(stop=true){
 if(locateTask105)locateSummary106(locateTask105,'superseded-or-user','cancel');locateTask105=null;
 cancelAnimationFrame(locateGuardFrame106);locateGuardFrame106=0;
 clearTimeout(locateTimerA2);clearTimeout(locateVerify104);cancelAnimationFrame(locateNewFrame104);
 locateTimerA2=locateVerify104=locateNewFrame104=0;locateUntilA2=0;locateGeneration104++;
 if(stop&&locateSmooth104)window.scrollTo({top:scrollY,behavior:'instant'});
 locateSmooth104=false;
}
function locateField104(el){return el?.closest('.journal-line')&&el.matches('textarea,input,[contenteditable]')?el:null}
function locateBounds104(row){
 const v=window.visualViewport,z=state.settings.uiZoom/100||1,offset=v?.offsetTop||0;
 const viewBottom=offset+(v?.height||innerHeight);
 let top=Math.max(offset,insetA2.top),bottom=Math.min(innerHeight,viewBottom);
 if(!v||v.height>=innerHeight-20)bottom-=insetA2.bottom;
 const shell=row.closest('.editor-shell');if(!shell)return null;
 const rr=row.getBoundingClientRect();
 const intersects=r=>r.right>rr.left&&r.left<rr.right&&r.height>0;
 for(const q of shell.querySelectorAll(':scope>.editbar,:scope>.dock46:not(.bottom46),:scope>.v12-toolbar.sticky-top,:scope>.format-stack43.top43,:scope>.compact-context[data-sticky-active-b4],:scope>.context-sticky-b4,:scope>.body-shield-b7:not([hidden])')){
  const r=q.getBoundingClientRect(),cs=getComputedStyle(q);if(!intersects(r)||cs.visibility==='hidden'||cs.display==='none')continue;
  const sticky=cs.position==='sticky',fixed=cs.position==='fixed';
  if(sticky&&Number.isFinite(parseFloat(cs.top)))top=Math.max(top,parseFloat(cs.top)*z+r.height);
  if((fixed||sticky)&&r.top<=top+12&&r.bottom>top)top=Math.max(top,r.bottom);
 }
 // The body clipping renderer publishes its actual edge in viewport coordinates.
 const body=row.closest('.line-editor'),clip=body&&editorClipBounds105.get(body);
 if(clip&&Math.abs(clip.y-scrollY)<2&&Math.abs(clip.bodyTop-body.getBoundingClientRect().top)<2)top=Math.max(top,clip.edge);
 for(const q of app.querySelectorAll('.dock46.bottom46,.selection-bar34:not([hidden])')){
  const r=q.getBoundingClientRect(),cs=getComputedStyle(q);if(!intersects(r)||cs.visibility==='hidden'||cs.display==='none')continue;
  if(r.top<bottom&&r.bottom>=bottom-100)bottom=Math.min(bottom,r.top);
  if((cs.position==='fixed'||cs.position==='sticky')&&Number.isFinite(parseFloat(cs.bottom)))bottom=Math.min(bottom,innerHeight-parseFloat(cs.bottom)*z-r.height);
 }
 if(bottom-top<24)return null;
 // Reduce discretionary margins before sacrificing actual usable space.
 const gap=Math.min(Math.max(0,state.settings.editorGapA2*z),Math.max(0,(bottom-top-48)/2));
 return {top,bottom,a:top+gap,b:bottom-gap,z};
}
function locateCaret104(el){
 if(!el.isContentEditable)return null;const sel=getSelection();
 if(!sel?.rangeCount||!el.contains(sel.focusNode))return null;
 const c=document.createRange();c.setStart(sel.focusNode,sel.focusOffset);c.collapse(true);
 const r=c.getBoundingClientRect(),e=el.getBoundingClientRect();
 return r.height>0&&r.top>=e.top-2&&r.bottom<=e.bottom+2?r:null;
}
function locateDelta104(rect,bounds,mode){
 let {a,b,top,bottom}=bounds;
 if(rect.height>b-a){a=top+2;b=bottom-2}
 // For a row larger than the viewport, never center the whole row blindly.
 if(rect.height>b-a){if(rect.bottom<=a)return rect.bottom-a-16;if(rect.top>=b)return rect.top-b+16;return 0}
 if(mode==='top')return rect.top-a;
 if(mode==='center')return (rect.top+rect.bottom-a-b)/2;
 if(mode==='bottom')return rect.bottom-b;
 if(rect.top<a)return rect.top-a;if(rect.bottom>b)return rect.bottom-b;return 0;
}
function locateMove104(delta,smooth=false){
 if(!Number.isFinite(delta)||Math.abs(delta)<=2)return false;
 const max=Math.max(0,document.scrollingElement.scrollHeight-document.scrollingElement.clientHeight),target=Math.max(0,Math.min(max,scrollY+delta));
 if(Math.abs(target-scrollY)<=1)return false;
 locateSmooth104=smooth;window.scrollBy({top:target-scrollY,behavior:smooth?'smooth':'instant'});return true;
}
// The guard uses physical bounds, not discretionary spacing or alignment.
function locatePhysical106(rect,bounds){
 const {top,bottom}=bounds;
 if(rect.height>bottom-top-4)return locateDelta104(rect,{...bounds,a:top+2,b:bottom-2},'smart');
 if(rect.top<top-.5)return rect.top-top-3;
 if(rect.bottom>bottom+.5)return rect.bottom-bottom+3;
 return 0;
}
function locateValid105(t){return !!t&&t===locateTask105&&t.id===locateGeneration104&&view==='editor'&&current()?.id===t.entry&&t.el===document.activeElement&&t.el.isConnected&&state.settings.editorLocateA2!=='off'&&!locateClosing87&&!document.hidden}
function locateMeasure106(t){
 syncDock46Now();const row=t.el.closest('.journal-line'),bounds=locateBounds104(row);if(!bounds)return null;
 let rect=row.getBoundingClientRect();if(rect.height>bounds.bottom-bounds.top-4)rect=locateCaret104(t.el)||t.el.getBoundingClientRect();
 return {row,bounds,rect,geometry:locateViewport105()};
}
function locateObserve106(t,m,source){
 const now=performance.now(),{bounds,rect,geometry}=m;
 // Sampled DOM geometry, not proof of what the Android compositor displayed.
 const hidden=Math.max(0,rect.height-Math.max(0,Math.min(rect.bottom,bounds.bottom)-Math.max(rect.top,bounds.top))),full=rect.height>0&&hidden>=rect.height-.5;
 if(t.lastObserved!==null&&t.wasHidden)t.hiddenMs+=now-t.lastObserved;
 if(full&&!t.wasHidden)t.fullEpisodes++;
 t.wasHidden=full;t.lastObserved=now;t.maxHidden=Math.max(t.maxHidden,hidden);t.maxHiddenRatio=Math.max(t.maxHiddenRatio,rect.height?hidden/rect.height:0);
 const direction=Math.abs(scrollY-t.sampleY)>1?Math.sign(scrollY-t.sampleY):0;
 if(direction){if(t.direction&&direction!==t.direction)t.reversals++;t.direction=direction;t.sampleY=scrollY}
 locateTrace105('observe',{task:t.id,source,height:geometry.height,offset:geometry.offset,top:bounds.top,bottom:bounds.bottom,rowTop:rect.top,rowBottom:rect.bottom,scrollY,hiddenPx:Math.round(hidden),full,guardMoves:t.guardMoves,placementMoves:t.placementMoves});
}
function locateSummary106(t,reason,stage='finish'){
 const now=performance.now();locateTrace105(stage,{task:t.id,reason,guardMoves:t.guardMoves,placementMoves:t.placementMoves,checks:t.checks,durationMs:Math.round(now-t.started),maxHiddenPx:Math.round(t.maxHidden),maxHiddenRatio:Math.round(t.maxHiddenRatio*1000)/1000,fullEpisodes:t.fullEpisodes,observedFullMs:Math.round(t.hiddenMs+(t.wasHidden&&t.lastObserved!==null?now-t.lastObserved:0)),observedReversals:t.reversals,appReversals:t.appReversals});
}
function finishLocate105(t,reason){if(t!==locateTask105)return;clearTimeout(locateTimerA2);clearTimeout(locateVerify104);cancelAnimationFrame(locateGuardFrame106);locateGuardFrame106=0;locateTimerA2=locateVerify104=0;locateUntilA2=0;locateTask105=null;locateSmooth104=false;locateSummary106(t,reason)}
function scheduleLocate105(t,delay=100){
 if(!locateValid105(t))return;clearTimeout(locateTimerA2);clearTimeout(locateVerify104);locateVerify104=0;
 locateTimerA2=setTimeout(()=>{locateTimerA2=0;checkLocate105(t)},Math.max(0,Math.min(delay,t.deadline-performance.now())));
}
function locateMove106(t,delta,smooth,phase){
 if(!Number.isFinite(delta)||Math.abs(delta)<=2)return false;
 if(!smooth&&locateSmooth104){window.scrollTo({top:scrollY,behavior:'instant'});locateSmooth104=false}
 if(!locateMove104(delta,smooth))return false;
 const dir=Math.sign(delta);if(t.appDirection&&dir!==t.appDirection)t.appReversals++;t.appDirection=dir;
 if(phase==='guard')t.guardMoves++;else t.placementMoves++;
 t.lastScroll=performance.now();t.waitUntil=Math.max(t.waitUntil,t.lastScroll+(smooth?300:80));
 locateTrace105('move',{task:t.id,phase,delta:Math.round(delta),smooth,guardMoves:t.guardMoves,placementMoves:t.placementMoves});return true;
}
// Ignore a transient, severely collapsed visual viewport during IME opening.
// Confirm on animation frames, bounded even when split-screen really is tiny.
function transientIme113(t,now){
 if(t.imeUntil113 && now<t.imeUntil113 && locateViewport105().height<t.startHeight113*.45){
  scheduleGuard106(t,'ime-recheck');return true;
 }
 return false;
}
function guardLocate106(t,m,now){
 if(now>=t.deadline||now<t.recoverUntil||t.guardMoves>=6)return false;
 if(locateMove106(t,locatePhysical106(m.rect,m.bounds),false,'guard')){scheduleLocate105(t,100);return true}return false;
}
function scheduleGuard106(t,source){
 if(!locateValid105(t)||performance.now()>=t.deadline)return;
 t.guardSource=source;if(locateGuardFrame106)return;
 // Coalesce notifications in one frame, never debounce the protection phase.
 locateGuardFrame106=requestAnimationFrame(()=>{
  locateGuardFrame106=0;if(!locateValid105(t))return;
  if(transientIme113(t,performance.now()))return;
  const m=locateMeasure106(t);if(!m)return;
  locateObserve106(t,m,t.guardSource);guardLocate106(t,m,performance.now());
 });
}
function checkLocate105(t){
 if(!locateValid105(t)){finishLocate105(t,'invalid');return}
 const now=performance.now(),expired=now>=t.deadline;
 if(!expired&&transientIme113(t,now)){scheduleLocate105(t,t.imeUntil113-now);return}
 const m=locateMeasure106(t);
 if(!m){if(expired)finishLocate105(t,'no-space');else scheduleLocate105(t,100);return}
 const {row,bounds,rect,geometry}=m;locateObserve106(t,m,'settle');
 const signature=[geometry.height,geometry.offset,bounds.top,bounds.bottom].map(v=>Math.round(v)).join(':');
 if(signature!==t.signature){t.signature=signature;t.changed=now}
 const quiet=now-Math.max(t.changed,t.lastScroll)>=85;
 if(expired){finishLocate105(t,'deadline');return}
 if(now<t.recoverUntil){scheduleLocate105(t,Math.max(90,t.recoverUntil-now));return}
 if(guardLocate106(t,m,now))return;
 if(!quiet||now<t.waitUntil){scheduleLocate105(t,90);return}
 let which=t.initial&&t.force?state.settings.editorLocateA2:'smart';if(rect.height>bounds.bottom-bounds.top-4)which='smart';
 let delta;
 if(which==='smart'){
  delta=locatePhysical106(rect,bounds);
  // Explicit neighbor preference remains opt-in and applies only at settled placement.
  if(t.force&&t.initial&&state.settings.editorNeighborA6){const prev=row.previousElementSibling,reserve=Math.max(state.settings.editorTopGapA6*bounds.z,prev?.matches('.journal-line')?Math.min(prev.getBoundingClientRect().height,96):0);bounds.a=Math.max(bounds.a,Math.min(bounds.top+reserve,bounds.b-rect.height));delta=locateDelta104(rect,bounds,'smart')}
 }else delta=locateDelta104(rect,bounds,which);
 const smooth=t.initial&&t.force&&state.settings.editorSmoothA2&&motion20()&&locatePhysical106(rect,bounds)===0;
 t.checks++;t.initial=false;
 if(t.placementMoves<2&&locateMove106(t,delta,smooth,'placement')){scheduleLocate105(t,smooth?320:100);return}
 clearTimeout(locateVerify104);locateVerify104=setTimeout(()=>{locateVerify104=0;checkLocate105(t)},Math.max(0,t.deadline-performance.now()));
}
function locateRequest104(force=false){
 const el=locateField104(document.activeElement),mode=state.settings.editorLocateA2;
 if(view!=='editor'||!el||mode==='off'||locateClosing87)return;
 const existing=locateTask105,now=performance.now();
 // Focusin and click may be one gesture. Typing must not restart an active IME transaction.
 if(locateValid105(existing)&&existing.el===el&&(!force||now-existing.started<180)){scheduleGuard106(existing,force?'same-focus':'input');return}
 cancelLocate87();locateFocusA2=el;const id=++locateGeneration104,entry=current()?.id;
 const t=locateTask105={id,entry,el,force,initial:true,startHeight113:locateViewport105().height,started:now,deadline:now+(force?1800:650),changed:now,lastScroll:now,waitUntil:now+(force?120:60),signature:'',guardMoves:0,placementMoves:0,checks:0,recoverUntil:0,maxHidden:0,maxHiddenRatio:0,fullEpisodes:0,hiddenMs:0,lastObserved:null,wasHidden:false,sampleY:scrollY,direction:0,reversals:0,appDirection:0,appReversals:0};
 locateUntilA2=Date.now()+(force?1800:650);
 locateTrace105('start',{task:id,force,mode,height:locateViewport105().height,scrollY});scheduleLocate105(t,force?120:90);
}
function beginLocate105(){
 locateClosing87=false;const h=locateViewport105().height;
 locateBaseline105=Math.max(locateBaseline105,h);locateMin105=Math.min(locateMin105,h);locateA2(true);
}
function viewportChanged105(source){
 const h=locateViewport105().height,old=locateViewportHeight87;locateViewportHeight87=h;
 if(view!=='editor'){locateBaseline105=locateMin105=h;return}
 locateBaseline105=Math.max(locateBaseline105,h);locateMin105=Math.min(locateMin105,h);
 if(h>old+1&&locateBaseline105-locateMin105>=80&&h>=locateBaseline105-32&&h-locateMin105>=48){locateClosing87=true;cancelLocate87();locateMin105=h;locateTrace105('keyboard-close',{height:h});return}
 const t=locateTask105;if(locateValid105(t)){
  const now=performance.now();t.changed=now;
  if(h<old-2){
   t.recoverUntil=0;
   if(t.initial&&!t.imeUntil113&&h<t.startHeight113*.45){
    t.imeUntil113=Math.min(t.deadline,now+80);
    locateTrace105('viewport-hold',{task:t.id,height:h});
   }
  }else if(h>old+2&&h-locateMin105>=24){
   // If the temporary collapse was filtered, protect the real viewport now.
   t.recoverUntil=t.imeUntil113&&now<=t.imeUntil113?0:now+160;
  }
  scheduleGuard106(t,source);scheduleLocate105(t,100);
 }
}
app.addEventListener('focusin',e=>{if(locateField104(e.target))beginLocate105()});
app.addEventListener('focusout',e=>{if(e.target===locateFocusA2)cancelLocate87()});
app.addEventListener('input',e=>{if(e.target===locateFocusA2&&!e.isComposing&&!locateClosing87)locateA2(false)});
app.addEventListener('compositionend',e=>{if(e.target===locateFocusA2&&!locateClosing87)locateA2(false)});
window.visualViewport?.addEventListener('resize',()=>viewportChanged105('viewport-resize'),{passive:true});
window.visualViewport?.addEventListener('scroll',()=>viewportChanged105('viewport-scroll'),{passive:true});
window.addEventListener('resize',()=>viewportChanged105('window-resize'),{passive:true});
window.addEventListener('scroll',()=>{const t=locateTask105;if(t&&locateValid105(t)){t.lastScroll=performance.now();scheduleGuard106(t,'window-scroll');scheduleLocate105(t,100)}},{passive:true});
app.addEventListener('touchmove',()=>cancelLocate87(),{passive:true});
app.addEventListener('wheel',()=>cancelLocate87(),{passive:true});
app.addEventListener('pointerdown',e=>{cancelLocate87();if(!e.target.closest('.add-line[data-act="newline"]'))cancelAppend105();if(locateField104(e.target.closest('textarea,input,[contenteditable]')))locateClosing87=false},true);
app.addEventListener('click',e=>{const field=locateField104(e.target.closest('textarea,input,[contenteditable]'));if(field&&field===document.activeElement)beginLocate105()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelLocate87();cancelAppend105()}});
function newRowAnchor104(){
 cancelLocate87();const button=app.querySelector('.add-line[data-act="newline"]');
 const positions=new Map();
 if(motion20()){const body=app.querySelector('.line-editor');let node=button?.previousElementSibling||body?.lastElementChild,limit=32;while(node&&limit--){if(node.matches('.journal-line')){const r=node.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)positions.set(node.dataset.line,r.top)}node=node.previousElementSibling}}
 cancelAppend105();return {entry:current()?.id,y:scrollY,buttonTop:button?.getBoundingClientRect().top,positions};
}
function newRowLocate104(anchor,index){
 if(view!=='editor'||current()?.id!==anchor.entry)return;
 const row=app.querySelector('.journal-line[data-line="'+index+'"]'),button=app.querySelector('.add-line[data-act="newline"]');
 if(!row||!button)return;
 const id=locateGeneration104;
 function correct(first){
  if(id!==locateGeneration104||view!=='editor'||current()?.id!==anchor.entry||!row.isConnected||!button.isConnected)return;
  const bounds=locateBounds104(row);if(!bounds)return;const rr=row.getBoundingClientRect(),br=button.getBoundingClientRect();
  const combined={top:rr.top,bottom:br.bottom,height:br.bottom-rr.top};
  let delta=0;
  if(combined.height<=bounds.bottom-bounds.top-4){
   // If both fit, don't scroll just to recenter. Otherwise preserve the old button position when feasible.
   if(combined.bottom>bounds.bottom-4||(first&&anchor.y>1&&Number.isFinite(anchor.buttonTop)&&anchor.buttonTop>=bounds.top&&anchor.buttonTop<bounds.bottom&&br.top>anchor.buttonTop+2)){delta=Number.isFinite(anchor.buttonTop)?Math.max(br.top-anchor.buttonTop,combined.bottom-bounds.bottom+4):combined.bottom-bounds.bottom+4;delta=Math.min(delta,combined.top-bounds.top-4)}
   else if(combined.top<bounds.top+4)delta=combined.top-bounds.top-4;
  }else delta=locateDelta104(rr,bounds,'smart');
  if(state.settings.scrollNew49)locateMove104(delta,false);
 }
 // Anchor the button before paint, then animate only row presentation (FLIP).
 // No moving hit target and no second asynchronous native smooth-scroll request.
 syncDock46Now();correct(true);syncDock46Now();
 if(state.settings.scrollNew49)correct(false);
 if(motion20()&&typeof row.animate==='function'){
  const timing=motionEnabled62()?timing62('route'):{duration:Math.min(720,Math.max(0,state.settings.animationSpeed||260)),easing:'ease-out'};
  const z=state.settings.uiZoom/100||1;
  for(const [i,y] of anchor.positions||[]){const item=app.querySelector('.journal-line[data-line="'+i+'"]');if(!item)continue;const dy=(y-item.getBoundingClientRect().top)/z;if(Math.abs(dy)>1&&Math.abs(dy)<innerHeight)appendAnimations105.push(item.animate([{transform:`translateY(${dy}px)`},{transform:'translateY(0)'}],timing))}
  appendAnimations105.push(row.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],timing));
  for(const a of appendAnimations105)a.id='append105';
  const active=appendAnimations105;Promise.allSettled(active.map(a=>a.finished)).then(()=>{if(appendAnimations105===active)appendAnimations105=[]});
 }
 locateTrace105('append',{animated:motion20(),anchorDelta:Math.round(button.getBoundingClientRect().top-(anchor.buttonTop??button.getBoundingClientRect().top))});
}

const renderA3Final=renderSettings;renderSettings=function(){let r=renderA3Final();splitSecurity63();return r};
function splitSecurity63(){let g=groups55.find(x=>x.id==='security');if(g){for(let n of [...g.p.children])if(n.matches('h3.security252-row')||(n.matches('h3')&&n.textContent.trim()===tr('安全密码'))){n.remove();g.nodes=g.nodes.filter(x=>x!==n)}splitSettingsA3(g,[['安全密码',n=>n.matches('h3')||n.matches('[data-act=setpass21]')||/尚未设置安全密码|已设置安全密码|^设置密码$|^修改密码$/.test(n.textContent.trim())],['应用访问保护',n=>!!n.querySelector('#appLock39,#bio252,#autoBio252,#bioSensitiveA6,#vaultId72,#bioOps63,#bioPreferA6,#background252,#delay252')||/生物识别安全等级|立即锁定|应用锁保护界面/.test(n.textContent)],['数据加密',n=>!!n.querySelector('#encrypt21')||/数据库|数据完整性|存储副本|JSON 加密|Web Crypto/.test(n.textContent)],['界面隐私保护',n=>!!n.querySelector('#privacy252,#screen252')],['危险操作',n=>/移除密码|移除安全密码/.test(n.textContent)]]);showSettings55();if(field55?.value.trim())search55();markPrefs49()}}

paths.forkA3='<path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18M17 3c-3 4-3 8 0 10h2V3M19 13v8"/>';paths.placeA3='<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>';
