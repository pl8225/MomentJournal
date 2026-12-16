/* Official preferences are a partial patch. Never use the reset-all or import-replace paths. */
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
 for(const g of groups55)for(const n of g.nodes)for(const x of n.matches('select')?[n]:n.querySelectorAll('select')){
  const key=prefKey49(x);
  if(Object.hasOwn(recommended85,key))map.set(key,x)
 }
 return map
}
function display85(k,v,choices){
 const ctrl=choices.get(k);
 const option=ctrl&&[...ctrl.options].find(x=>x.value===String(v));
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
function previewOfficial85(undo,label){
 const owner=state,s=owner.settings,snap=owner.recommendUndo85,epoch=foreground63,patch={},old={};
 const target=undo?snap:recommended85;
 if(!target||startupLocked39||loadError)return;
 const normalized=sanitize({version:9,entries:[],settings:{...s,...target}}).settings;
 const lines=[],choices=choices85();
 for(const k of Object.keys(recommended85)){
  if(!Object.hasOwn(target,k)||s[k]===target[k]||normalized[k]!==target[k]||undo&&s[k]!==recommended85[k])continue;
  patch[k]=target[k];old[k]=s[k];
  lines.push('<div class="setting" data-diff85="'+k+'"><span>'+esc(tr(labels85[k]))+'</span><span data-user-text>'+esc(display85(k,s[k],choices))+' → '+esc(display85(k,target[k],choices))+'</span></div>')
 }
 const note=t=>'<p class="muted">'+esc(tr(t))+'</p>';
 openModal32(label,note('仅调整下列偏好，不改变数据、授权或备份策略。')+note('沿用当前动画总开关和系统减少动画偏好。')+
 (undo?note('保留后来手动调整的项目。'):snap?note('将替换上次撤销快照'):'')+
 (lines.length?lines.join('')+'<div class="modalrow"><button class="secondary" data-act="close">'+esc(tr('取消'))+'</button><button class="primary" id="commit85">'+esc(tr('确认'))+'</button></div>':note('没有需要更改的设置')));
 const ok=overlay.querySelector('#commit85');if(!ok)return;
 ok.onclick=()=>{
  if(!ok.isConnected||startupLocked39||document.hidden||foreground63!==epoch||state!==owner||s!==state.settings||snap!==state.recommendUndo85||Object.keys(old).some(k=>s[k]!==old[k])){
   toast(tr('设置已更改，请重新预览'));return
  }
  if(!flushWrite58()||loadError||mj25Conflict||typing58)return;
  state.settings={...s,...patch};
  if(undo)delete state.recommendUndo85;else state.recommendUndo85=old;
  if(!save()||!flushWrite58()){
   state.settings=s;if(snap)state.recommendUndo85=snap;else delete state.recommendUndo85;return
  }
  closeModal();applyTheme();rerenderSettings()
 }
}
