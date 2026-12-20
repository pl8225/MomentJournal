/* No separate persistence layer. Saved views never apply credential or policy fields. */
words75([
 ['纯阅读模式','Read only','純閱讀模式','閲覧モード'],['上一条','Previous','上一條','前の記録'],['下一条','Next','下一條','次の記録'],
 ['复制到其他记录','Copy to entry','複製至其他記錄','他の記録にコピー'],
 ['仅追加所选正文，保留原记录和测量资料。','Append selected text only. Source and measurements stay unchanged.','僅附加所選正文，保留原記錄及測量資料。','本文だけを追記します。元の記録と測定は変更しません。'],
 ['筛选统计','Filtered statistics','篩選統計','絞り込みの統計'],['收藏筛选','Saved filters','收藏篩選','絞り込みを保存'],
 ['界面预设','Display presets','介面預設','画面プリセット'],['保存当前','Save current','儲存目前','現在の設定を保存'],
 ['预设名称','Preset name','預設名稱','プリセット名'],['应用此预设？','Apply preset?','套用此預設？','この設定を適用しますか？'],
 ['删除此预设？','Delete preset?','刪除此預設？','この設定を削除しますか？'],
 ['无可用目标','No destination','沒有可用目標','対象なし'],['记录日期','Date','記錄日期','記録日'],
 ['粗体诊断','Bold diagnostics','粗體診斷','太字の診断']
]);
const visualKeys75='theme themePreset customColors uiZoom uiSize font glass41 glassOpacity41 glassBlur41 glassHighlight54 glassShadow54 glassRenderB9 radius32 spacing32 border32 cardRadius54 cardAlpha54 nav32 motion62 animationSpeed'.split(' ');
function presetsPrefs75(st){
 const entries=k=>Array.isArray(st[k])?st[k].filter(x=>typeof x?.name==='string'&&x.data&&typeof x.data==='object'&&!Array.isArray(x.data)).slice(0,20):[];
 return {views75:entries('views75'),filters75:entries('filters75')}
}
function showPresets75(visual){
 const key=visual?'views75':'filters75',s=state.settings,title=visual?'界面预设':'收藏筛选';
 const set=s[key];
 openModal32(title,'<form class="line" id="preset75"><input maxlength="48" required style="min-width:0;flex:1" placeholder="'+esc(tr('预设名称'))+'"><button class="primary compact">'+esc(tr('保存当前'))+'</button></form><div id="saved75"></div>');
 const form=document.getElementById('preset75'),box=document.getElementById('saved75');
 if(visual)officialButtons85(form);
 const valid=()=>form.isConnected&&state.settings===s&&s[key]===set&&!startupLocked39;
 function update(next){
  if(!valid())return;
  s[key]=next;
  if(save()&&flushWrite58())showPresets75(visual);else s[key]=set
 }
 form.onsubmit=e=>{
  e.preventDefault();const name=form.elements[0].value.trim();
  if(!name||set.some(x=>x.name===name))return toast(tr('名称已存在'));
  if(set.length>=20)return toast('20 / 20');
  const data=visual?Object.fromEntries(visualKeys75.filter(k=>Object.hasOwn(s,k)).map(k=>[k,cfgClone(s[k])])):{query,filter,groupFilter,scope:cfgClone(scope44),adv:cfgClone(adv32)};
  update([...set,{name,data}])
 };
 for(const item of set){
  const line=document.createElement('div'),apply=document.createElement('button'),remove=document.createElement('button');
  line.className='line';apply.className='menuitem';apply.dataset.userText='';apply.textContent=item.name;
  remove.className='iconbtn danger';remove.innerHTML=icon('trash');remove.setAttribute('aria-label',tr('删除'));
  remove.onclick=async()=>{if(await confirmInline68('删除此预设？',item.name,true))update(set.filter(x=>x!==item))};
  apply.onclick=async()=>{
   const d=item.data;
   if(!visual){
    if(!valid())return;
    const str=v=>typeof v==='string'?v:'';
    query=str(d.query);filter=str(d.filter)||'all';groupFilter=str(d.groupFilter)||'all';
    const sc=d.scope;
    scope44=sc&&typeof sc.key==='string'&&typeof sc.type==='string'?{type:sc.type==='group'?'group':'sub',key:sc.key,month:str(sc.month),sort:sc.sort==='updated'?'updated':'date'}:null;
    adv32=Object.fromEntries(['from','to','group','tag','term','cas'].map(k=>[k,str(d.adv?.[k])]));
    closeModal();renderHome();return
   }
   if(!await confirmInline68('应用此预设？',item.name,true)||!valid())return;
   const safe=sanitize({entries:[],settings:d,version:9}).settings;
   const next={...s};for(const k of visualKeys75)if(Object.hasOwn(d,k)&&Object.hasOwn(safe,k)&&cfgValueOk(k,d[k],defaults().settings))next[k]=safe[k];
   state.settings=next;if(!save()||!flushWrite58()){state.settings=s;return}
   closeModal();applyTheme();rerenderSettings()
  };
  line.append(apply,remove);box.append(line)
 }
}
function stats75(){
 const entries=visibleEntries(),groups=new Map(),dates=new Map();
 for(const e of entries){
  const label=e.group||tr('未分组'),v=groups.get(label)||[0,0];v[0]++;v[1]+=e.vitals?.length||0;groups.set(label,v);
  dates.set(e.date,(dates.get(e.date)||0)+1)
 }
 openModal32('筛选统计','<p>'+esc(tr('记录'))+' '+entries.length+' · '+esc(tr('测量'))+' '+entries.reduce((n,e)=>n+e.vitals.length,0)+'</p>'+
 [...groups].map(([g,[n,m]])=>'<div class="setting"><span data-user-text>'+esc(g)+'</span><small>'+n+' · '+esc(tr('测量'))+' '+m+'</small></div>').join('')+
 '<h3>'+esc(tr('记录日期'))+'</h3>'+[...dates].sort(([a],[b])=>b.localeCompare(a)).map(([d,n])=>'<div class="setting"><span data-user-text>'+esc(d)+'</span><small>'+n+'</small></div>').join(''))
}
function read75(e=current(),list=null){
 if(!e||!state.entries.includes(e))return;
 if(!list){
  const filtered=visibleEntries();list=filtered.includes(e)?filtered:sorted(state.entries.filter(x=>x.group===e.group));
 }
 const i=list.indexOf(e);
 openModal32('纯阅读模式','<article class="preview32" data-user-text style="overflow-wrap:anywhere"><h2>'+esc(e.title||tr('未命名记录'))+'</h2><small>'+esc(e.date)+'</small>'+formatPreview(e.body.replace(/\u2028/g,'\n'))+'</article><div class="modalrow"><button class="secondary" id="prev75">'+esc(tr('上一条'))+'</button><small>'+(i+1)+' / '+list.length+'</small><button class="secondary" id="next75">'+esc(tr('下一条'))+'</button></div>');
 for(const [id,to] of [['prev75',i-1],['next75',i+1]]){
  const b=document.getElementById(id);b.disabled=!list[to];b.onclick=()=>{if(b.isConnected&&!startupLocked39)read75(list[to],list)}
 }
}
function copyRows75(){
 const source=current();if(!source||!rowSelected34.size)return;
 const lines=source.body.split('\n'),ids=[...rowSelected34].sort((a,b)=>a-b);
 if(ids.some(i=>!Number.isInteger(i)||i<0||i>=lines.length))return;
 const body=ids.map(i=>lines[i]).join('\n'),list=state.entries.filter(x=>x!==source);
 openModal32('复制到其他记录','<p>'+esc(tr('仅追加所选正文，保留原记录和测量资料。'))+'</p><div id="targets75"></div>');
 const box=document.getElementById('targets75');if(!list.length)box.textContent=tr('无可用目标');
 for(const e of list){
  const b=document.createElement('button');b.className='menuitem';b.dataset.userText='';b.textContent=e.date+' · '+(e.title||tr('未命名记录'));
  b.onclick=async()=>{
   const old=e.body;
   if(!await confirmInline68('复制到其他记录',b.textContent,true)||!box.isConnected||startupLocked39||current()!==source||e.body!==old||!state.entries.includes(e)||!flushWrite58())return;
   const at=e.updated;e.body=old?old+'\n'+body:body;e.updated=Date.now();
   if(!save()||!flushWrite58()){e.body=old;e.updated=at;return}
   closeModal();toast(tr('已保存'))
  };
  box.append(b)
 }
}
function fontProbe75(){
 const field=app.querySelector('.rich-edit28'),strong=app.querySelector('.rich-edit28 :is(strong,b)');
 if(!field)return toast(tr('富文本'));
 const c=getComputedStyle(field),bold=strong?getComputedStyle(strong):null;
 function pixels(text,weight){
  const canvas=document.createElement('canvas');canvas.width=260;canvas.height=64;
  const ctx=canvas.getContext('2d');ctx.font=weight+' 34px '+c.fontFamily;ctx.fillText(text,2,45);
  const d=ctx.getImageData(0,0,260,64).data;let sum=0;for(let i=3;i<d.length;i+=4)sum+=d[i];return Math.round(sum/255)
 }
 openModal32('粗体诊断','<p data-user-text>Markdown **…** × '+(current().body.match(/\*\*[^*\n]+\*\*/g)||[]).length+' · strong/b × '+app.querySelectorAll('.rich-edit28 :is(strong,b)').length+'</p><p data-user-text>'+esc(c.fontFamily)+' · '+c.fontWeight+' → '+(bold?.fontWeight||'—')+'</p>'+['时记测试','Moment'].map(t=>'<p data-user-text>'+t+'　<strong>'+t+'</strong><br>Canvas 400 / 700 · '+pixels(t,'400')+' / '+pixels(t,'700')+' px</p>').join(''))
}
