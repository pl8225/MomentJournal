/* Official preferences use the same portable preset as defaults; preserve data and policy. */
words75([
 ['已开启','On','已開啟','オン'],['已关闭','Off','已關閉','オフ'],
 ['记录卡片布局','Entry layout','記錄卡片佈局','記録のレイアウト'],
 ['列表密度','List density','清單密度','一覧の密度'],
 ['紧凑日历','Compact calendar','精簡日曆','コンパクトなカレンダー'],
 ['记录标记','Entry markers','記錄標記','記録の目印'],
 ['默认编辑模式','Default editor','預設編輯模式','標準の編集モード'],
 ['正文行高','Body line height','正文行高','本文の行の高さ'],
 ['编辑行定位','Active line position','編輯列定位','編集行の位置'],
 ['记住设置位置','Remember settings position','記住設定位置','設定の位置を記憶'],
 ['动画速度','Animation speed','動畫速度','アニメーション速度'],
 ['应用官方推荐设置','Apply recommended settings','套用官方建議設定','公式の推奨設定を適用'],
 ['撤销上次推荐设置','Undo recommended settings','復原上次建議設定','推奨設定を元に戻す'],
 ['仅调整下列偏好，不改变数据、授权或备份策略。','Only the preferences below will change. Data, permissions and backups stay as they are.','僅調整下列偏好，不變更資料、授權或備份策略。','以下の設定だけを変更します。データ、権限、バックアップ設定は変わりません。'],
 ['保留后来手动调整的项目。','Later changes are preserved.','保留後續手動調整的項目。','後から変更した項目は維持します。'],
 ['没有需要更改的设置','Nothing to change','沒有需要變更的設定','変更する設定はありません'],
 ['将替换上次撤销快照','Replaces the previous undo snapshot','將取代上次復原快照','前回の復元用設定を置き換えます'],
 ['官方模板','Built-in templates','官方範本','公式テンプレート'],
 ['我的模板','My templates','我的範本','マイテンプレート'],
 ['另存为个人模板','Save a personal copy','另存為個人範本','自分用にコピー'],
 ['沿用当前动画总开关和系统减少动画偏好。','Your master animation switch and reduced motion preference are preserved.','沿用目前動畫總開關和系統減少動畫偏好。','アニメーションの有効設定と動きを減らす設定は維持します。'],
 ['设置收藏','Settings favorites','設定收藏','設定のお気に入り'],['设置折叠偏好','Settings fold preferences','設定摺疊偏好','設定の折りたたみ'],['默认导出格式','Default export format','預設匯出格式','標準のエクスポート形式'],['其他普通设置','Other preferences','其他一般設定','その他の設定'],
 ['设置已更改，请重新预览','Settings changed. Preview again.','設定已變更，請重新預覽','設定が変わりました。もう一度確認してください。']
].filter(([key])=>!UI_STRINGS[key]||!JA20[key]));
const labels85={
 glass41:'全局玻璃外观',glassRenderB9:'玻璃渲染模式',glassOpacity41:'玻璃不透明度',glassBlur41:'玻璃模糊强度',glassHighlight54:'表面高光强度',glassShadow54:'玻璃阴影强度',
 motion62:'新一代动画（实验）',animationSpeed:'动画速度',cardView:'记录卡片布局',homeDensity56:'列表密度',cardPad54:'卡片内边距',cardGap54:'卡片间距',cardRadius54:'卡片圆角',compactCalendar58:'紧凑日历',calendarMark54:'记录标记',scrollTopEnabled37:'返回顶部按钮',
 defaultEditorMode:'默认编辑模式',defaultRows:'默认记录栏',stampStyle:'时间戳格式',toolbarPosition:'工具栏位置',formatMode44:'格式面板',formatFold47:'更多格式',editorLocateA2:'编辑行定位',rowLineA4:'正文行高',settingsMode56:'设置显示方式',rememberSettings42:'记住设置位置'
};
// Some settings pages are lazy. Read mounted option labels once per preview.
function choices85(){
 const map=new Map();
 for(const g of groups55)for(const n of g.nodes)for(const x of n.matches('input,select')?[n]:n.querySelectorAll('input,select')){
  const key=prefKey49(x);
  if(Object.hasOwn(recommended85,key))map.set(key,x)
 }
 return map
}
function display85(k,v,choices){
 if(v&&typeof v==='object')return JSON.stringify(v);
 const ctrl=choices.get(k);
 const option=ctrl?.options&&[...ctrl.options].find(x=>x.value===String(v));
 if(option)return option.textContent;
 if(typeof v==='boolean')return tr(v?'已开启':'已关闭');
 if(k==='animationSpeed')return v+' ms';
 if(['rowLineA4','glassOpacity41','glassHighlight54','glassShadow54'].includes(k))return v+'%';
 if(['glassBlur41','cardPad54','cardGap54','cardRadius54'].includes(k))return v+' px';
 return String(v)
}
function officialButtons85(host){
 const bar=document.createElement('div');host.before(bar);
 for(const undo of [false,true]){
  if(undo&&!state.recommendUndo85)continue;
  const btn=document.createElement('button');btn.className='menuitem';btn.type='button';
  btn.id=undo?'undo85':'recommend85';
  const label=tr(undo?'撤销上次推荐设置':'应用官方推荐设置');
  btn.innerHTML=icon(undo?'undo':'settings')+esc(label);
  btn.onclick=()=>previewOfficial85(undo,label);bar.append(btn)
 }
}
// Keep local storage and the journal in one existing SQLite CAS transaction.
function commitPreset104(next,extra={}){
 try{
  if(!flushWrite58()||loadError||mj25Conflict||typing58)return false;
  const disk=MJStore253.getItem('momentJournal.v1');if(disk!==mj25Disk)return false;
  const rows=[{key:'momentJournal.v1',expected:disk,next:JSON.stringify(next)}];
  for(const [k,v] of Object.entries(extra)){
   const key=MJ22_KEYS[k];if(!key)continue;
   rows.push({key,expected:MJStore253.getItem(key),next:k==='export'?v:JSON.stringify(v)});
  }
  atomicWrite68(rows);state=next;mj25Disk=rows[0].next;clearAuxiliaryT7B6();invalidateRouteDataT7B2('preset');settingsCacheA5=null;markSaved58(true);mj22ApplyExtras(extra);scheduleAutomaticT7B5();return true;
 }catch(e){toast(tr('保存失败'));return false}
}
function presetExtras104(){return {quick:{fav:clonePreset104(quickData55.fav)},folds:[...advanced55],export:mj22Format()}}
function fullPresetExtras104(){return importSettingsExtras80(clonePreset104(recommendedExtras104))}
function previewOfficial85(undo,label){
 const owner=state,s=owner.settings,snap=owner.recommendUndo85,epoch=foreground63,patch={},old={},extras={},oldExtras={};
 const baseline=undo&&snap?.preset104!==1?legacyRecommended85:recommended85;
 const target=undo?snap:recommended85;
 if(!target||startupLocked39||loadError)return;
 const normalized=sanitize({version:9,entries:[],settings:{...s,...target}}).settings;
 const lines=[],choices=choices85(),allowed=new Set(safeKeys49());
 const beforeExtras=presetExtras104(),desiredExtras=undo?snap.extras104:recommendedExtras104;
 for(const k of Object.keys(baseline)){
  if(!allowed.has(k)||!Object.hasOwn(target,k)||equalPreset104(s[k],target[k])||!equalPreset104(normalized[k],target[k])||undo&&!equalPreset104(s[k],baseline[k]))continue;
  patch[k]=clonePreset104(target[k]);old[k]=clonePreset104(s[k]);
  const ctrl=choices.get(k), title=labels85[k]||ctrl?.closest('.pref32,.setting')?.querySelector('span')?.textContent||k;
  lines.push('<div class="setting" data-diff85="'+esc(k)+'"><span>'+esc(tr(title))+'</span><span data-user-text style="overflow-wrap:anywhere;min-width:0">'+esc(display85(k,s[k],choices))+' → '+esc(display85(k,target[k],choices))+'</span></div>')
 }
 for(const [k,label] of [['quick','设置收藏'],['folds','设置折叠偏好'],['export','默认导出格式']]){
  if(!desiredExtras||!Object.hasOwn(desiredExtras,k)||equalPreset104(beforeExtras[k],desiredExtras[k])||undo&&!equalPreset104(beforeExtras[k],recommendedExtras104[k]))continue;
  extras[k]=clonePreset104(desiredExtras[k]);oldExtras[k]=clonePreset104(beforeExtras[k]);
  lines.push('<div class="setting" data-diff85="extra-'+k+'"><span>'+esc(tr(label))+'</span><span data-user-text>'+esc(display85(k,beforeExtras[k],choices))+' → '+esc(display85(k,desiredExtras[k],choices))+'</span></div>')
 }
 const note=t=>'<p class="muted">'+esc(tr(t))+'</p>';
 openModal32(label,note('仅调整下列偏好，不改变数据、授权或备份策略。')+
 (undo?note('保留后来手动调整的项目。'):snap?note('将替换上次撤销快照'):'')+
 (lines.length?lines.join('')+'<div class="modalrow"><button class="secondary" data-act="close">'+esc(tr('取消'))+'</button><button class="primary" id="commit85">'+esc(tr('确认'))+'</button></div>':note('没有需要更改的设置')));
 const ok=overlay.querySelector('#commit85');if(!ok)return;
 ok.onclick=()=>{
  if(!ok.isConnected||startupLocked39||document.hidden||foreground63!==epoch||state!==owner||s!==state.settings||snap!==state.recommendUndo85||Object.keys(old).some(k=>!equalPreset104(s[k],old[k]))||Object.keys(oldExtras).some(k=>!equalPreset104(presetExtras104()[k],oldExtras[k]))){toast(tr('设置已更改，请重新预览'));return}
  const next={...state,settings:{...s,...patch}};
  if(undo)delete next.recommendUndo85;else next.recommendUndo85={...old,preset104:1,...(Object.keys(oldExtras).length?{extras104:oldExtras}:{})};
  if(!commitPreset104(next,importSettingsExtras80(extras)))return;
  closeModal();applyTheme();rerenderSettings()
 }
}
// Only an empty database receives the new preset automatically; existing installs retain all values.
function initializePreset104(){
 if(!freshDefaults104||loadError||startupLocked39)return;
 const extra=fullPresetExtras104();if(!commitPreset104({...state},extra))return;
 freshDefaults104=false;
}
