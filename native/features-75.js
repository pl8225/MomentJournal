/* Preferences are additive, never transfer per-group references in a UI preset. */
words75([
 ['默认新建记录分组','Default group','預設新增記錄分組','新規記録のグループ'],
 ['沿用当前筛选','Current filter','沿用目前篩選','現在の絞り込み'],['上次使用','Last used','上次使用','前回の選択'],
 ['新建记录日期','New entry date','新增記錄日期','新規記録の日付'],['当前日期','Today','目前日期','今日'],
 ['日历选中日期','Selected calendar date','日曆所選日期','カレンダーの選択日'],
 ['分组默认模板','Group templates','分組預設範本','グループのテンプレート'],
 ['自动载入分组物质资料','Copy group substances on creation','自動載入分組物質資料','作成時にグループの物質をコピー'],
 ['打开记录时的位置','Open entry at','開啟記錄時的位置','記録を開く位置'],['恢复上次编辑位置','Last reading position','恢復上次編輯位置','前回の位置'],
 ['默认导出格式','Default export format','預設匯出格式','既定の出力形式'],['默认导出内容','Default export fields','預設匯出內容','既定の出力項目'],
 ['仅正文','Body only','僅正文','本文のみ'],['常规字段','Standard fields','一般欄位','標準項目'],
 ['保存与备份状态','Save and backup status','儲存與備份狀態','保存とバックアップの状態'],
 ['备份异常提醒','Backup warnings','備份異常提醒','バックアップ警告'],
 ['文件夹访问','Folder access','資料夾存取','フォルダアクセス'],['可访问','Available','可存取','利用可能'],
 ['最近内部备份','Latest internal backup','最近內部備份','最新の内部バックアップ'],['最近文件夹写入','Last folder write','最近資料夾寫入','フォルダへの最終書き込み'],
 ['本次运行最后检查','Last check this session','本次執行最後檢查','今回の最終確認'],
 ['尚无结果','No result','尚無結果','未確認'],['未授权','Not authorized','未授權','未承認'],
 ['后台续写','Background delivery','背景續寫','バックグラウンド書き込み'],['独立周期快照','Periodic snapshots','獨立週期快照','定期スナップショット'],
 ['请检查保存或备份状态','Check save or backup status','請檢查儲存或備份狀態','保存状態を確認してください'],
 ['正在读取','Checking','正在讀取','確認中'],['本地保存','Local save','本機儲存','ローカル保存'],
 ['顶部','Top','頂部','先頭'],['底部','Bottom','底部','末尾']
]);
function featurePrefs75(st){
 return {
  groupDefault75:typeof st.groupDefault75==='string'&&(/^(filter|none|last)$/.test(st.groupDefault75)||/^g:.{1,80}$/.test(st.groupDefault75))?st.groupDefault75:'filter',
  groupLast75:typeof st.groupLast75==='string'?st.groupLast75.slice(0,80):'',
  groupTemplates75:Array.isArray(st.groupTemplates75)?st.groupTemplates75.filter(x=>Array.isArray(x)&&x.length===2&&typeof x[0]==='string'&&typeof x[1]==='string').map(x=>x.slice()):[],
  calendarNew75:st.calendarNew75===true,copyGroup75:st.copyGroup75!==false,
  bottomOpen75:st.bottomOpen75===true,backupWarn75:st.backupWarn75!==false,
  defaultFormat75:['md','json','xlsx','html','csv','pdf'].includes(st.defaultFormat75)?st.defaultFormat75:'last',
  defaultFields75:st.defaultFields75==='body'?'body':'standard'
 }
}
function remapGroup75(s,from,to){
 if(!from||from===to)return s;
 const next={...s};
 if(s.groupDefault75==='g:'+from)next.groupDefault75=to?'g:'+to:'none';
 if(s.groupLast75===from)next.groupLast75=to;
 next.groupTemplates75=(s.groupTemplates75||[]).filter(([g])=>g!==from||to).map(([g,t])=>[g===from?to:g,t]);
 return next
}
function newGroup75(){
 const s=state.settings,k=s.groupDefault75;
 const name=k==='last'?s.groupLast75:k==='filter'?(groupFilter.startsWith('g:')?groupFilter.slice(2):''):k?.startsWith('g:')?k.slice(2):'';
 return state.groups.includes(name)?name:''
}
function options75(g,defs){
 for(const d of defs){const n=row54(g.p,d);g.nodes.push(n)}
 reset54(g.p,defs.map(d=>d[0]));g.nodes.push(g.p.lastElementChild)
}
function featureRows75(g){
 if(g.id==='config'&&!g.p.querySelector('[data-act=views75]')){
  g.p.insertAdjacentHTML('beforeend',button32('views75','界面预设','menuitem','settings'));g.nodes.push(g.p.lastElementChild)
 }
 if(g.id==='basics'&&!g.p.querySelector('[data-pref49=groupDefault75]')){
  options75(g,[['groupDefault75','默认新建记录分组',[['filter','沿用当前筛选'],['none','未分组'],['last','上次使用'],...state.groups.map(k=>['g:'+k,k])]],['calendarNew75','日历选中日期','check'],['copyGroup75','自动载入分组物质资料','check']]);
 }
 if(g.id==='editing'&&!g.p.querySelector('[data-position75]')){
  const old=g.p.querySelector('[data-bool32=restorePos32],[data-pref49=restorePos32]');
  if(!old)return;
  const row=old.closest('.setting,.pref32'),select=document.createElement('select');
  if(!row)return;
  select.dataset.position75='';select.setAttribute('aria-label',tr('打开记录时的位置'));
  for(const [v,t] of [['top','顶部'],['last','恢复上次编辑位置'],['bottom','底部']])select.add(new Option(tr(t),v));
  select.value=state.settings.restorePos32?'last':state.settings.bottomOpen75?'bottom':'top';
  select.onchange=()=>{state.settings.bottomOpen75=select.value==='bottom';old.checked=select.value==='last';old.dispatchEvent(new Event('change',{bubbles:true}))};
  old.hidden=true;old.style.setProperty('display','none','important');row.append(select);
  const label=row.querySelector(':scope>span');if(label)label.textContent=tr('打开记录时的位置')
 }
}
let checked75=null;
function verification75(result){checked75={at:Date.now(),result}}
async function health75(){
 openModal32('保存与备份状态','<div id="health75" role="status">'+esc(tr('正在读取'))+'</div>'+button32('close','关闭'));
 const box=document.getElementById('health75'),owner=state;
 const fmt=n=>Number.isFinite(+n)&&+n>0?formatModified18(+n):tr('尚无结果');
 const lines=[],add=(k,v)=>lines.push([tr(k),v]);
 let warn=false;
 try{
  const r=await ND260.backupFolderInfo();add('文件夹访问',tr(r.available?'可访问':'尚未选择文件夹或授权失效'));add('最近文件夹写入',fmt(r.lastAt));warn=!r.available&&['both','external'].includes(state.settings.folderModeA2)
 }catch{warn=true;add('文件夹访问',tr('文件夹授权失效或无法读取'))}
 for(const [bridge,label] of [[window.MJPortable72,'后台续写'],[window.MJPeriodic72,'独立周期快照']]){
  if(!bridge)continue;
  try{const r=await bridge.status();if(r.enabled&&['waiting','spent','stale'].includes(r.state))warn=true;
   add(label,r.enabled?(r.state||'—')+(Number.isInteger(r.remaining)?' · '+r.remaining+'/3':''):tr('未授权'))}
  catch{warn=true;add(label,tr('尚无结果'))}
 }
 if(!box.isConnected||startupLocked39||owner!==state||document.hidden)return;
 const facts=backupFactsReadT7B5(),bad=loadError||saved58Dirty||mj25Conflict;
 add('本地保存',tr(bad?'保存异常':writePending58?'保存中…':'已保存'));
 add('最近内部备份',fmt(facts.at));
 add('本次运行最后检查',checked75?fmt(checked75.at)+' · '+tr(checked75.result):tr('尚无结果'));
 box.replaceChildren();
 if(state.settings.backupWarn75&&(bad||warn||facts.errors||folderErrorA2||mj24Error)){const note=document.createElement('p');note.className='danger';note.textContent=tr('请检查保存或备份状态');box.append(note)}
 for(const [k,v] of lines){const r=document.createElement('div');r.className='setting';const label=document.createElement('span'),value=document.createElement('small');label.textContent=k;value.textContent=v;r.append(label,value);box.append(r)}
}
function backupRows75(group,p){
 if(p.querySelector('[data-health75]'))return;
 const block=document.createElement('div');block.className='backup-card17';block.dataset.group55=group.id;
 const b=document.createElement('button');b.type='button';b.dataset.health75='';b.className='menuitem';b.textContent=tr('保存与备份状态');b.onclick=health75;block.append(b);
 row54(block,['backupWarn75','备份异常提醒','check']);
 row54(block,['defaultFormat75','默认导出格式',[['last','上次使用'],...['md','json','csv','xlsx','html','pdf'].map(f=>[f,f==='md'?'Markdown':f.toUpperCase()])]]);
 row54(block,['defaultFields75','默认导出内容',[['standard','常规字段'],['body','仅正文']]]);
 group.nodes.push(block);p.append(block)
}
