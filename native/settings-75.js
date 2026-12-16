/* Stable page ids remain the routing, favourites and configuration keys. */
const sections75=[
 ['appearance','外观与显示','主题、字体、玻璃、卡片与导航','settings','theme size glass interface cards bottom settingsnav editbar dialogs pickerA5 iconsA4'],
 ['home','档案与日历','首页、档案布局、网格与日历','book','home56 browse renderMode101 calendar recordGridTrial01 gridSpacingTrial06 cardHeightB6 viewLayoutB9'],
 ['editor','记录与编辑','编辑、格式与资料卡片','file','basics editing rows layout pageA4 context contextA4 rowlayoutA3 format toolorder workspace editorAssistB4 highlightB3 timestamp timestampLook'],
 ['bluetooth','物质与测量','物质、胶囊、体征与蓝牙','heart','substances chips capsulesA3 capsuleDetailA4 ranges device hrcapsule'],
 ['motion','交互与动画','动画、多选、长按与快捷操作','list','motion homeMulti57 rowbarA3 rowDragB5 logoA3 scrolltopA6 deletion'],
 ['data','数据与备份','备份、导入导出与回收站','download','backup recoveryA7 trash'],
 ['security','安全与隐私','应用锁、生物识别与加密','lock','security'],
 ['about','通用与关于','日期、设置布局、配置与版本','book','date settingslayout56 detailStickyTrial06 config perfT7B3 about']
];
const routes75=new Map(sections75.flatMap(([sec,,,,ids])=>ids.split(' ').map(id=>[id,sec])));
const categoriesA4=sections75.map(row=>row.slice(0,4));
const legacyKeys75={motion18:'animations',motionSpeed18:'animationSpeed',respectMotion24:'respectReducedMotion',commonNames19:'commonNames',defaultRows19:'defaultRows',skipTrash22:'skipTrashConfirm',skipUnlinked25:'skipUnlinkedConfirm',skipUsage26:'skipUsageConfirm'};
const advanced75=new Set('gripGapA6 gripSizeA6 gripAlphaA6 gripNumberGapA6 gripOffsetA6 dividerInsetA6 dividerAlphaA6 dividerWidthA6 navOffsetA2 setNavGap43 rowBarOffsetA3 pickerHapticA5'.split(' '));

for(const [zh,en,tw,ja] of [
 ['外观与显示','Appearance & display','外觀與顯示','外観と表示'],['档案与日历','Archive & calendar','檔案與日曆','記録とカレンダー'],
 ['物质与测量','Substances & readings','物質與測量','物質と測定'],['交互与动画','Interaction & motion','互動與動畫','操作とアニメーション'],
 ['数据与备份','Data & backups','資料與備份','データとバックアップ'],['安全与隐私','Security & privacy','安全與隱私','セキュリティとプライバシー'],
 ['主题、字体、玻璃、卡片与导航','Themes, fonts, glass, cards and navigation','主題、字體、玻璃、卡片與導覽','テーマ、文字、ガラス、カード、ナビ'],
 ['首页、档案布局、网格与日历','Home, layout, grid and calendar','首頁、檔案佈局、網格與日曆','ホーム、レイアウト、グリッド、カレンダー'],
 ['编辑、格式与资料卡片','Editing, formatting and details','編輯、格式與資料卡片','編集、書式、詳細'],
 ['物质、胶囊、体征与蓝牙','Substances, chips, vitals and Bluetooth','物質、膠囊、體徵與藍牙','物質、チップ、バイタル、Bluetooth'],
 ['动画、多选、长按与快捷操作','Motion, selection, long press and shortcuts','動畫、多選、長按與快捷操作','動き、複数選択、長押し、ショートカット'],
 ['备份、导入导出与回收站','Backup, transfer and trash','備份、匯入匯出與資源回收桶','バックアップ、転送、ゴミ箱'],
 ['应用锁、生物识别与加密','Lock, biometrics and encryption','應用鎖、生物辨識與加密','ロック、生体認証、暗号化'],
 ['日期、设置布局、配置与版本','Dates, settings layout, preferences and version','日期、設定佈局、配置與版本','日付、設定画面、設定管理、バージョン']
]){UI_STRINGS[zh]=[en,tw];JA20[zh]=ja}
function groupOptions75(g){
 featureRows75(g);
 if(g.id==='editing'&&!g.p.querySelector('[data-pref49=versionLimit75]'))historyRows75(g);
 for(const n of g.nodes){
  if(!n.matches('.setting,.pref32')||g.adv.includes(n))continue;
  const x=n.querySelector('input,select');
  if(x&&advanced75.has(prefKey49(x)))g.adv.push(n)
 }
}
const aliases75=[
 '虚拟列表 性能 卡顿 渲染 rendering performance virtual list',
 '透明 不透明 透明度 opacity transparency','模糊 毛玻璃 磨砂 blur frost','玻璃 glass','吸顶 置顶 sticky','键盘 输入法 ime keyboard',
 '边框 框线 border','高光 反光 highlight','物质 资料 substance','导航 导航栏 navigation navbar','新建 新增 添加 create',
 '定位 跟随 光标 cursor','面容 人脸 指纹 生物识别 biometrics fingerprint','底栏 底部导航栏 bottom','趋势 心率 曲线 heart',
 '应用锁 进入时需要密码 启动密码 软件锁 lock','截屏 截图 录屏 任务预览','全选 多选 取消全选','备份 恢复 文件夹 backup','历史 快照 版本 snapshot history','设置导航栏 设置布局 设置显示方式 目录 总览','字体 字号 字体大小 font','圆角 radius','备份 backup','日历 calendar','动画 animation motion','分隔线 分割线 divider'
].map(x=>x.split(' '));
let returnSearch75=null;
function foldSearch75(v){return String(v||'').normalize('NFKC').toLocaleLowerCase().trim()}
function searchRows75(){
 const rows=[],seen=new Set();
 for(const g of groups55){
  const path=categoryName55(g.sec)+' / '+tr(g.title);
  const add=(node,title,extra='')=>{
   if(!title||seen.has(node))return;
   seen.add(node);
   rows.push({g,path,title,node:node===g?null:node,body:foldSearch75([title,path,g.title,extra].join(' '))})
  };
  add(g,tr(g.title),(g.id==='settingsnav'?'设置显示方式 '+tr('设置显示方式'):'')+(g.id==='selection87'?' 勾选 多选 复选框 选中样式 选中标记 checkbox check selection indicator':''));
  const selector='.setting,.pref32,.tool-setting,.field,.menuitem,.module-row56';
  for(const n of g.nodes)for(const r of [n,...n.querySelectorAll(selector)]){
   if(!r.matches(selector)||r.closest('.a6-preview-body,.workspace-preview49,.render-hidden103')||r.querySelector('[data-bool32=backup32],[data-pref49=folderAutoA2]'))continue;
   const fields=[...r.querySelectorAll('input,select,textarea')];
   const title=(r.dataset.fullLabelA6||r.querySelector(':scope>span,:scope>label,:scope>div>strong')?.textContent||fields[0]?.getAttribute('aria-label')||r.textContent).trim().replace(/\s+/g,' ').slice(0,85);
   add(r,title,fields.map(x=>[prefKey49(x),x.getAttribute('aria-label'),...[...x.querySelectorAll('option')].map(o=>o.textContent)].join(' ')).join(' '));
  }
 }
 return rows
}
const index75=new WeakMap();
function runSearch75(){
 const q=foldSearch75(field55.value);settingsQuery38=field55.value;results55.replaceChildren();results55.hidden=!q;
 quickRender55();sh55.classList.toggle('searching58',!!q);syncClear58(field55);
 if(overviewBox56)overviewBox56.hidden=!!q||!overviewRoot56;
 if(!q){returnSearch75=null;showSettings55();return}
 const words=q.split(/\s+/).map(w=>[w,...aliases75.filter(s=>s.includes(w)).flat()]);
 if(!index75.has(sh55))index75.set(sh55,searchRows75());
 const found=[];
 for(const row of index75.get(sh55)){
  const {node,g,title,body}=row;
  if(node&&!node.isConnected)continue;
  if(modified58&&!(node?[node]:g.nodes).some(n=>n.matches('[data-dirty49]')||n.querySelector('[data-dirty49]')))continue;
  if(!words.every(set=>set.some(w=>body.includes(w))))continue;
  const t=foldSearch75(title);
  found.push({...row,rank:t===q?100:t.startsWith(q)?90:t.includes(q)?80:words.some(set=>set.some(w=>t.includes(w)))?60:body.includes(q)?40:20})
 }
 const frag=document.createDocumentFragment();
 for(const {node,g,path,title} of found.sort((a,b)=>b.rank-a.rank)){
  const b=document.createElement('button'),s=document.createElement('span'),small=document.createElement('small');
  b.type='button';b.className='settings-hit38';s.textContent=title;small.textContent=path;markText58(s,q);markText58(small,q);b.append(s,small);
  b.onclick=()=>{const saved={query:field55.value,y:scrollY,shell:sh55};const disabled=node?.closest('.a7-backup-hidden');
   const target=disabled?g.p.querySelector('[data-pref49=backupUnifiedA7]')?.closest('.setting,.pref32')||g.p:node;
   openSettings55(g.sec,g.id,target);if(disabled)toast(tr('请先启用相关选项'));returnSearch75=saved};
  frag.append(b)
 }
 if(!found.length){const n=document.createElement('p');n.textContent=tr('没有匹配的设置');frag.append(n)}
 results55.append(frag);
}
