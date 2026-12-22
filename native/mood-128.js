/* V128: calendar views share one route and the same selected day. */
paths.mood128='<circle cx="12" cy="12" r="9"/><path d="M8 14q4 5 8 0M9 9v1m6-1v1"/>';
words75([['心情','Mood','心情','気分'],['记心情','Log mood','記心情','気分を記録'],['心情日历','Mood calendar','心情日曆','気分カレンダー'],['本月心情','Mood logs this month','本月心情','今月の気分記録'],['日均分','Daily mean','日均分','日平均点'],['早午晚','Morning / noon / evening','早午晚','朝・昼・晩'],['表情','Faces','表情','表情'],['热力图','Heatmap','熱力圖','ヒートマップ']]);
// Presentation strings only. Never translate user-authored mood tags or journal text.
words75([
 ['这一天还没到','This day hasn’t arrived yet.','這一天還沒到','この日はまだ先です'],
 ['这一天还没有心情记录','No moods logged for this day.','這一天還沒有心情記錄','この日の気分はまだ記録されていません'],
 ['这一天没有关联日记','No journal entries linked to this day.','這一天沒有關聯日記','この日にリンクした日記はありません'],
 ['心情视图','Mood view','心情檢視','気分の表示'],
 ['三段从左到右分别对应上午、下午和晚上。','The three segments show morning, afternoon and evening, from left to right.','三段從左到右分別對應上午、下午和晚上。','左から順に午前・午後・夜を表します。'],
 ['日期下的表情表示当天评分。','A face under the date shows the day’s score.','日期下顯示當天評分對應的表情。','日付の下の表情でその日のスコアを示します。'],
 ['颜色越深，当天评分越高；数字表示当天评分。','A deeper theme color means a higher daily score. The number is the day’s score.','主題色越深，當日評分越高。數字為當日評分。','テーマ色が濃いほどその日のスコアが高く、数字は当日のスコアを示します。']
]);
function calendarIcon129(name){return icon(name)}
function historyTop128(){
 return state.settings.historyPosition128==='toolbar'||state.settings.historyPosition128==='hidden'?'<span class="eyebrow">记录</span>':'<span class="undo128">'+['undo','redo'].map(k=>'<button class="iconbtn" type="button" data-act="'+k+'" aria-label="'+esc(tr(toolDefs[k][1]))+'">'+icon(k)+'</button>').join('')+'</span>'
}
function moodChips128(e,line,reading=false){
 const items=e.moods128?.filter(x=>x.line===line)||[];
 if(!items.length)return '';
 return '<div class="mchips128">'+items.map(x=>{
 const grade=moodGrade129(x.score), face='<svg aria-hidden="true" viewBox="0 0 24 24">'+moodFace129(grade)+'</svg>', tone=' style="--tone:'+moodTone129(grade)+'"';
 const label=esc([x.time,x.orphan?'原行已删除':'',x.tags.join('、'),x.score==null?'':x.score+' 分'].filter(Boolean).join(' · '));
 return reading?'<details><summary'+tone+'>'+face+label+'</summary><span data-user-text>'+esc([x.date,x.energy?'精力'+x.energy:'',...(x.activities||[]),x.note].filter(Boolean).join(' · '))+'</span></details>':'<button type="button" data-medit128="'+esc(x.id)+'" data-user-text'+tone+'>'+face+label+'</button>'
 }).join('')+'</div>';
}
const styleMood128=document.createElement('style');
styleMood128.textContent=`
#app .undo128{display:inline-flex;align-items:center;gap:2px;margin-right:auto}
#app .editbar .undo128 button{width:38px;height:38px;min-width:32px;padding:6px}
#app .undo128 button:disabled{opacity:.33}
#app .editbar:has(.undo128) #saved[data-dirty128="false"]{display:none}
#app .editbar:has(.undo128) #saved[data-dirty128="true"]{font-size:11px;overflow-wrap:anywhere;color:var(--danger)}
#app .editbar:has(.undo128){gap:3px;justify-content:flex-start}
.mchips128{display:flex;gap:5px;flex-wrap:wrap;min-width:0;margin-top:6px}
.mchips128 :is(button,summary),#app .mquick128{display:inline-flex;align-items:center;gap:5px;min-height:30px;background:var(--soft);color:var(--accent);border:1px solid var(--border);border-radius:var(--noteinfoRadiusA4,18px);padding:4px 10px;font-size:var(--ctxNoteFontA6,13px);text-align:left;overflow-wrap:anywhere;max-width:100%}
.mchips128 :is(svg,details),#app .mquick128 svg{max-width:100%}.mchips128 svg,#app .mquick128 svg,.entry-dates svg{flex:none;width:16px;height:16px}
#app .modes128{margin-inline-start:auto;display:inline-flex;background:var(--surface2);border-radius:22px;padding:3px;gap:1px;white-space:nowrap}
#app .modes128 button{font-size:13px;border-radius:18px;padding:6px 12px;color:var(--muted)}
#app .modes128 .on{background:var(--soft);color:var(--accent)}
#app .top:has(.modes128),#app .top:has(.mquick128){display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px}
#app .mquick128{margin-inline-start:auto;white-space:nowrap}
/* Shared calendar geometry uses the existing record calendar classes; only mood content is styled here. */
:root{--mood-c0:#ea97ac;--mood-c1:#edae8a;--mood-c2:#bcb8e5;--mood-c3:#8ad3c3;--mood-c4:#e8cc79;--mood-cX:var(--muted)}
:root[data-theme=light]{--mood-c0:#ac3d61;--mood-c1:#a3552d;--mood-c2:#6757ad;--mood-c3:#15766d;--mood-c4:#916109}
.mchips128 :is(button,summary){color:var(--fg);background:color-mix(in srgb,var(--tone,var(--accent)) 12%,var(--surface));border-color:color-mix(in srgb,var(--tone,var(--accent)) 42%,var(--border))}
.mchips128 :is(button,summary)>svg{color:var(--tone,var(--accent))}
#app .mcal128{padding-bottom:max(110px,calc(var(--navHeightA2,60px) + var(--navOffsetA2,7px) + max(env(safe-area-inset-bottom,0px),var(--safeBottomA2,0px)) + var(--rail-lift329,0px) + 48px))}
.mcal128 .calcell[data-a=day]{position:relative}
.mcal128 .calcell[data-a=day] .mood-mark129{position:absolute;bottom:3px;left:10%;right:10%;height:calc(11px * var(--ui-scale,1));display:flex;justify-content:center;align-items:center;line-height:1;pointer-events:none}
.mcal128 .mood-mark129 svg{width:calc(13px * var(--ui-scale,1));height:calc(13px * var(--ui-scale,1));color:var(--tone)}
.mcal128 .mood-mark129 .score{font-size:calc(9px * var(--ui-scale,1))}
.mcal128 .mood-mark129 .strips{display:flex;gap:2px;width:90%;justify-content:center}
.mcal128 .mood-mark129 .strips span{position:static!important;transform:none!important;flex:1;height:3px!important;width:auto!important;margin:0;border-radius:3px}
.mcal128 .mood-mark129 .strips span.hollow{border:1px solid currentColor;background:transparent!important}
.mcal128 .calcell.sel .mood-mark129 svg{color:currentColor}
/* Mood heat color is independent of record-calendar count/dot/none preference. */
#app .mcal128 .calendar .calcell.heat.has:not(.sel){background:color-mix(in srgb,var(--accent) var(--alpha),transparent)}
.mcal128 .legend{display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:calc(11px * var(--ui-scale,1));color:var(--muted);margin:10px 0 0}
.mcal128 .legend span{display:flex;align-items:center;gap:3px}
.mcal128 .legend .sw{display:inline-block;width:7px;height:7px;border-radius:3px}
.mcal128 .legend svg{width:15px;height:15px}
#overlay .modal.m128box{width:min(100%,480px);padding:16px;overflow:auto;max-height:88dvh}
@media(max-width:365px){#app .editbar .undo128 button{width:31px;min-width:29px;padding:4px}#app .editbar:has(.undo128) .iconbtn{max-width:36px}}
`;
document.head.append(styleMood128);
const baseCal128=renderCalendar,baseHome128=renderHome;
renderHome=function(...args){
 const r=baseHome128.apply(this,args);
 const h=app.querySelector('.shell .top');
 if(h&&state.settings.homeMood128!==false&&!h.querySelector('.mquick128'))h.insertAdjacentHTML('beforeend','<button type="button" class="mquick128" data-quick128>'+icon('mood128')+esc(tr('记心情'))+'</button>');
 return r
};
renderCalendar=function(...args){
 if(!moodMode128()){
  const r=baseCal128.apply(this,args);
  const h=app.querySelector('.shell .top');
  if(h&&!h.querySelector('.modes128'))h.insertAdjacentHTML('beforeend','<div class="modes128"><button class="on" aria-pressed="true">'+esc(tr('记录'))+'</button><button data-switch128 aria-pressed="false">'+esc(tr('心情'))+'</button></div>');
  return r
 }
 archiveDisconnect94();
 app.innerHTML='<div class="shell mcal128">'+header('日期回顾')+'<div class="panel" id="mcalpanel129"></div><div id="mcal128"></div></div>'+nav();
 titleRoot78();const h=app.querySelector('.shell .top');
 h?.insertAdjacentHTML('beforeend','<div class="modes128"><button data-a="records" aria-pressed="false">'+esc(tr('记录'))+'</button><button class="on" aria-pressed="true">'+esc(tr('心情'))+'</button></div>');
 moodUI128('calendar')
};
function switch128(to){
 if(view!=='calendar'||multi32||to===moodMode128())return;
 state.settings.calendarMood128=to;
 if(!save()){state.settings.calendarMood128=!to;return toast('视图偏好保存失败')}
 render();window.scrollTo(0,0)
}
function moodRefresh128(owner){
 if(view!=='editor'||owner!==current())return;
 app.querySelectorAll('.mchips128').forEach(x=>x.remove());
 for(const line of new Set((owner.moods128||[]).map(x=>x.line))){
  const target=line==null?app.querySelector('.compact-context'):app.querySelector('.journal-line[data-line="'+line+'"] .line-main');
  if(target)target.insertAdjacentHTML(line==null?'afterend':'beforeend',moodChips128(owner,line))
 }
 historyButtons()
}
const extra128=extraActions;
extraActions=function(a,...args){
 if(a==='mood128'&&view==='editor'){moodUI128('editor');return true}
 return extra128.call(this,a,...args)
};
function blankEditorTap129(target){
 return !!target?.closest&&!target.closest('button,a,input,textarea,select,label,[contenteditable],summary,details,[role=button],.toolbar,.editbar,.row-head32,.row-meta30,.compact-context,.mchips128,.line-input,.rich-edit28,[data-act]')&&([document.body,document.documentElement,app].includes(target)||!!target.closest('.editor-shell'));
}
let tap128=null;
window.addEventListener('pointerdown',e=>{
 tap128=view==='editor'&&e.isPrimary?{x:e.clientX,y:e.clientY,blank:blankEditorTap129(e.target),entry:current()?.id}:null;
 if(e.target.closest?.('.undo128 button'))e.preventDefault();
},true);
window.addEventListener('pointercancel',()=>tap128=null,true);
window.addEventListener('click',e=>{
 const b=e.target.closest?.('button'),p=tap128;tap128=null;
 if(!overlay.children.length&&b&&app.contains(b)){
  if(view==='calendar'&&!multi32&&b.matches('.nav [data-act=calendar],[data-switch128]')){
   e.preventDefault();e.stopImmediatePropagation();switch128(!moodMode128());return
  }
  if(b.matches('[data-quick128],[data-medit128]')){
   e.preventDefault();e.stopImmediatePropagation();moodUI128(view==='editor'?'editor':'quick',b.dataset.medit128);return
  }
 }
 if(view!=='editor'||overlay.children.length||!p?.blank||p.entry!==current()?.id||Math.hypot(e.clientX-p.x,e.clientY-p.y)>8||!blankEditorTap129(e.target))return;
 // A grip/button press can be re-targeted when keyboard collapse moves the
 // document. Do not interpret that same contact as an intentional blank tap.
 if(rowMode34||app.querySelector('.journal-line.selected')||wholeRow38!=null){
  clearRowSelect34();clearSingle55();formatState32()
 }
},true);
function moodUI128(source,editingId){
 const owner=source==='editor'?current():null;
 let today=day(),now=new Date();const initialLine=owner&&app.querySelector('.journal-line.selected')?selectedLine23():null;
 let root=null,modal=null;const calPanel=source==='calendar'?app.querySelector('#mcalpanel129'):null;
 const sheetCSS="\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}:host{display:block;min-width:0;--panel:var(--surface);--line:var(--border);--weak:var(--muted);--a:var(--accent);--input:var(--surface2);--c0:#ea97ac;--c1:#edae8a;--c2:#bcb8e5;--c3:#8ad3c3;--c4:#e8cc79;--cX:var(--muted);color:var(--fg);line-height:1.45;font-variant-numeric:tabular-nums}\n:host-context([data-theme=light]){--c0:#ac3d61;--c1:#a3552d;--c2:#6757ad;--c3:#15766d;--c4:#916109}\nbutton,input,textarea,select{font:inherit;color:inherit}button{padding:0;cursor:pointer;border:none;background:none;user-select:none;touch-action:manipulation}button:active{opacity:.68}button:focus-visible{outline:2px solid var(--a);outline-offset:1px}button:disabled{opacity:.35;cursor:default}h1,h2,p{margin:0}h1{font-size:24px;line-height:1.15;letter-spacing:-.5px}h2{font-size:17px}small,.muted{font-size:12px;color:var(--muted)}.row,.between,.icon,.tool,.chip,.logo{display:flex;align-items:center;gap:7px}.between{justify-content:space-between}.row.wrap{flex-wrap:wrap}.fill{flex:1;min-width:0}.icon,.tool,.chip,.logo{justify-content:center}.icon{width:35px;height:36px;border-radius:50%}.icon:hover,.fillbg{background:var(--input)}.tool,.chip{border-radius:20px;border:1px solid var(--line);font-size:13px;min-height:34px;padding:6px 12px}.accent{color:var(--a)}.logo{width:40px;height:42px;border-radius:14px;color:var(--a);background:var(--soft)}svg{height:19px;width:19px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;flex:none}.chip svg,.tool svg{width:16px;height:16px}\nmain{max-width:456px;margin:auto;padding:18px 14px 32px;background:radial-gradient(ellipse 85% 38% at 0 0,color-mix(in srgb,var(--a) 7%,transparent),transparent)}header{margin-bottom:16px}.segment{display:flex;border-radius:30px;background:var(--input);padding:3px}.segment button{border-radius:24px;font-size:13px;padding:7px 13px;color:var(--muted)}.segment button.on,.chip.on,.tool.on{background:var(--soft);color:var(--a);font-weight:600}.card{background:var(--panel);border:1px solid var(--line);border-radius:20px;overflow:hidden}.cal{padding:10px 12px 12px}.month{font-size:17px;font-weight:650;display:flex;gap:4px;align-items:center}.month svg{width:15px}.calhead{margin-bottom:9px}.calhead .chip{min-height:30px;padding:3px 11px;color:var(--a)}.grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;touch-action:pan-y}.wd{color:var(--muted);font-size:12px;text-align:center;padding:1px 0 6px}.cell{position:relative;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:3px;height:46px;border-radius:12px;font-size:14px;line-height:1.1}.cell.has{background:color-mix(in srgb,var(--tone) 10%,transparent)}.cell.future{color:var(--weak)}.cell.now:after{content:'';position:absolute;top:5px;right:5px;width:4px;height:4px;border-radius:50%;background:var(--a)}.cell.selected{box-shadow:inset 0 0 0 1.5px var(--a);background:var(--soft);font-weight:650;color:var(--a)}.cell svg{width:17px;height:17px;color:var(--tone);stroke-width:1.8}.strips{display:flex;gap:2px;width:76%;margin-top:3px;justify-content:center}.strips span{height:5px;border-radius:6px;flex:1}.hollow{border:1px solid var(--muted);background:none}.marker{width:5px;height:5px;border-radius:50%;background:var(--a)}.spacer{height:5px}.cell.heat.has{background:color-mix(in srgb,var(--a) var(--alpha),transparent)}.cell.heat.selected{box-shadow:inset 0 0 0 2px var(--a)}.score{font-size:11px;opacity:.9}.cell.stripe{height:46px}.cell.stripe.has:not(.selected){background:color-mix(in srgb,var(--muted) 5%,transparent)}.cell.journal{height:37px}.legend{display:flex;gap:7px;font-size:11px;color:var(--muted);align-items:center;justify-content:center;margin:12px 0 1px;flex-wrap:wrap}.legend span{display:flex;align-items:center;gap:4px}.sw{width:7px;height:7px;border-radius:3px;display:inline-block}.legend svg{width:15px;height:15px}.stats{border-top:1px solid var(--line);margin:13px 0 0;padding:11px 0 1px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;color:var(--muted);font-size:12px}.stats b{font-size:15px;color:var(--fg);font-weight:600;margin-left:3px}.stats button{margin-left:auto;display:flex;align-items:center;gap:2px;color:var(--a)}.stats svg{width:13px}.sectionhead{margin:18px 2px 10px}.sectionhead small{display:block;margin-top:2px}.add{border:none;background:var(--soft);color:var(--a);min-height:37px;font-weight:600}.entry{width:100%;text-align:left;padding:13px 12px;display:flex;gap:11px;align-items:center}.entry+.entry{border-top:1px solid var(--line)}.entry .badge{display:grid;place-items:center;border-radius:14px;width:39px;height:40px;color:var(--tone);background:color-mix(in srgb,var(--tone) 11%,transparent)}.entry .badge svg{width:24px;height:24px}.entry .name{font-weight:600;font-size:15px}.entry p{font-size:13px;color:var(--muted);margin-top:4px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}.entry>svg{color:var(--muted);width:16px}.entry time{font-size:12px;color:var(--muted)}.entry:hover{background:var(--input)}.empty{padding:26px 12px;text-align:center;color:var(--muted);font-size:14px}.empty button{margin:12px auto 0}.foot{margin:20px auto 0;text-align:center;font-size:12px;color:var(--muted)}.foot button{color:var(--a);padding:7px}.foot p{margin-top:4px}\ndialog{background:var(--panel);color:var(--fg);padding:0;max-width:440px;width:100%;max-height:93dvh;border:1px solid var(--line);border-radius:24px;margin:auto;overscroll-behavior:contain}dialog::backdrop{background:#05061088;backdrop-filter:blur(5px)}dialog[open]{animation:appear .18s ease-out}.sheetBody{padding:4px 18px 20px;overflow-wrap:anywhere}.sheetHead{position:sticky;top:0;padding:15px 18px 10px;background:var(--panel);z-index:1}.sheetHead h2{font-size:18px}.sheetHead .icon{width:30px;height:30px;color:var(--muted);background:var(--input)}.sheetBody p{font-size:14px;margin:7px 0 12px;color:var(--muted)}.sheetBody h3{font-size:14px;margin:16px 0 7px}.sheetBody .chip{min-height:36px}.sheetBody .chip.on{border-color:var(--a)}.sheetBody .pick{min-height:43px;flex:1;border-radius:12px;display:grid;place-items:center;padding:5px 0;color:var(--tone);font-size:12px;border:1px solid var(--line);gap:4px}.pick svg{width:23px;height:23px}.pick.on{background:color-mix(in srgb,var(--tone) 15%,transparent);border-color:var(--tone)}input,textarea,select{border-radius:12px;border:1px solid var(--line);background:var(--input);padding:9px;min-width:0;max-width:100%}textarea{width:100%;resize:vertical}input[type=range]{width:100%;accent-color:var(--a);margin:8px 0;padding:0;height:26px}.primary{font-size:15px;font-weight:600;border-radius:23px;min-height:44px;color:var(--bg);background:var(--a);flex:1}.wide{width:100%;display:block}.danger{color:var(--c0);min-height:40px;padding:6px 10px}.opt{padding:13px 0;width:100%;text-align:left;border-bottom:1px solid var(--line)}.opt small{display:block;margin-top:3px}.opt.on{color:var(--a)}.opt>svg{opacity:0}.opt.on>svg{opacity:1}.listline{width:100%;padding:12px 0;text-align:left;border-top:1px solid var(--line)}.listline:first-child{border:0}.sumbox{border:1px solid var(--line);background:var(--input);padding:12px;border-radius:14px;font-size:14px}.sumbox strong{display:block;color:var(--a);font-size:17px}.source{font-size:13px;margin:6px 0 0;color:var(--muted)}.saved{animation:appear .2s ease-out}#notice{position:fixed;bottom:15px;left:50%;transform:translateX(-50%);background:var(--fg);color:var(--bg);padding:8px 16px;border-radius:20px;font-size:13px}#notice:empty{display:none}\n@keyframes appear{from{opacity:.45;transform:translateY(6px)}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}@media(max-width:480px){dialog{margin:auto auto 0;border-radius:24px 24px 0 0}.sheetBody{padding-bottom:max(17px,env(safe-area-inset-bottom))}main{padding-top:15px}}@media(max-width:365px){main{padding-inline:9px}.cal{padding-inline:9px}.grid{gap:3px}.cell{height:42px}.stats{gap:6px;font-size:11px}.stats b{font-size:13px}.segment button{padding:6px 9px}.row{gap:5px}.legend{gap:5px}.sheetBody{padding-inline:13px}.sheetBody .chip{padding:5px 9px}}@media(min-width:481px){main{padding-top:32px}}\n\nmain{max-width:none;padding:4px 0 10px;background:none}.sheetBody{padding:5px 0 8px}.sheetBody select{min-width:0;width:100%;max-width:100%;padding:9px;background:var(--input);border:1px solid var(--line);border-radius:13px}.sheetBody input{min-width:0;max-width:100%}.card{border-radius:var(--r,20px)}.row{min-width:0}.entry .name{overflow-wrap:anywhere;min-width:0}.entry time{white-space:nowrap}.entry small{overflow-wrap:anywhere}.pick{min-width:0}.segment button{white-space:nowrap}#head{flex-wrap:wrap;gap:6px}#detail .between{flex-wrap:wrap}.daily{margin:10px 0;display:flex;align-items:center;justify-content:space-between;padding:9px 12px;color:var(--a);background:var(--soft);border-radius:15px;width:100%;text-align:left;overflow-wrap:anywhere}.daily svg{flex-shrink:0}.summaryline{margin-top:8px;color:var(--muted);font-size:13px}.sheetBody button{overflow-wrap:anywhere}.sheetBody .wrap{flex-wrap:wrap}\n:host-context([data-motion=off]) *{animation:none!important;transition:none!important}\n";
 function mount(host){
  const s=host.attachShadow({mode:'open'});
  s.innerHTML='<style>'+sheetCSS+'</style><div id="inside"></div>';
  s.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;e.stopPropagation();act(b.dataset)});
  return s.getElementById('inside')
 }
 const el=k=>modal?.querySelector('#'+k)||root?.querySelector('#'+k);
 const rows=[],refs=new Map(),byDay=new Map(),summaries=new Map();
 function index(){
  rows.length=0;refs.clear();byDay.clear();summaries.clear();
  function add(x,j){
   const i=String(rows.length);
   rows.push({...x,id:i,entry:j?esc(j.title||tr('未命名记录')):''});refs.set(i,{item:x,owner:j});
   if(x.daily)summaries.set(x.date,rows.at(-1));
   else{
    if(!byDay.has(x.date))byDay.set(x.date,[]);
    byDay.get(x.date).push(rows.at(-1))
   }
  }
  if(source==='calendar')for(const x of state.moods128||[])add(x,null);
  for(const j of owner?[owner]:source==='calendar'?state.entries:[])for(const x of j.moods128||[])add(x,j)
 }
 const sheetBox=()=>overlay.querySelector('#mhost128')?.closest('.modal');
 const composingFields=new WeakSet();
 let blockDayClick=0,deleteReturn=null;
 function openSheet(title,content){
  if(!modal?.isConnected){
   openModal32(title,'<div id="mhost128"></div>');
   const host=overlay.querySelector('#mhost128');host.closest('.modal').classList.add('m128box');
   modal=mount(host)
  }
  const box=sheetBox();
  box.querySelector('h2').textContent=title;box.setAttribute('aria-label',title);
  modal.innerHTML='<div class="sheetBody">'+content+'</div>';box.scrollTop=0
 }
 function close(){closeModal();modal=null;draft=null;deleteReturn=null}

const two=x=>String(x).padStart(2,'0');
const fmt=(y,m,d)=>y+'-'+two(m)+'-'+two(d);
const asDate=k=>new Date(k+'T12:00:00');
let dayLabel,weekdayLabel;
const pretty=k=>(dayLabel??=new Intl.DateTimeFormat(uiLocale(),{month:'long',day:'numeric'})).format(asDate(k));
const week=k=>(weekdayLabel??=new Intl.DateTimeFormat(uiLocale(),{weekday:'long'})).format(asDate(k));
const grades=['很差','偏低','一般','不错','很好'];
const grade=moodGrade129;
const period=t=>+t.slice(0,2)<12?0:+t.slice(0,2)<18?1:2;
function stats(a){
 let nums=a.map(r=>r.score).filter(Number.isFinite);
 return {n:a.length,scored:nums.length,avg:nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:null,min:nums.length?Math.min(...nums):null,max:nums.length?Math.max(...nums):null}
}
function tidy(v){return v==null?'—':Number(v.toFixed(1)).toString()}
function slices(a){return [0,1,2].map(i=>stats(a.filter(x=>period(x.time)===i)))}
function days(k){let d=asDate(k),y=d.getFullYear(),m=d.getMonth();return [...Array(new Date(y,m,1).getDay()).fill(null),...Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>fmt(y,m+1,i+1))]}
function shift(k,delta){let d=asDate(k),a=new Date(d.getFullYear(),d.getMonth()+delta,1);return fmt(a.getFullYear(),a.getMonth()+1,Math.min(d.getDate(),new Date(a.getFullYear(),a.getMonth()+1,0).getDate()))}
function onDay(k){return (byDay.get(k)||[]).sort((a,b)=>a.time.localeCompare(b.time)||Number(a.id)-Number(b.id))}
function monthRows(k){return rows.filter(r=>!r.daily&&r.date.slice(0,7)===k.slice(0,7))}
function summary(k){let a=monthRows(k),all=rows.filter(x=>x.date.slice(0,7)===k.slice(0,7)),b=[...new Set(all.map(x=>x.date))].map(date=>summaryValue(date)).filter(Number.isFinite);return {count:a.length,days:new Set(all.map(x=>x.date)).size,scoreDays:b.length,avg:b.length?b.reduce((x,y)=>x+y,0)/b.length:null}}

const paths={"book": "<path d=\"M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-2Zm0 0a2 2 0 0 1 2-2h14\"/><path d=\"M9 7h7m-7 4h5\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 3v4m10-4v4M3 10h18\"/>", "star": "<path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z\"/>", "back": "<path d=\"m15 18-6-6 6-6\"/>", "next": "<path d=\"m9 18 6-6-6-6\"/>", "more": "<circle cx=\"5\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/>", "tag": "<path d=\"M20 13 13 20 3 10V3h7l10 10Z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1\"/>", "file": "<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 13h8m-8 4h8\"/>", "edit": "<path d=\"m14 5 5 5M4 20l4-1L21 6l-5-5L3 14Z\"/>"};
paths.x='<path d="M6 6l12 12M6 18 18 6"/>';paths.down='<path d="m6 9 6 6 6-6"/>';paths.check='<path d="m5 12 4 4 10-10"/>';paths.sliders='<path d="M3 7h7m4 0h7M3 17h11m4 0h3"/><circle cx="12" cy="7" r="2.3"/><circle cx="16" cy="17" r="2.3"/>';
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+(paths[k]||moodFace129(k))+'</svg>';
const esc=s=>String(s).replace(/[&<>"']/g,z=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[z]));
const color=moodTone129;

 let sel=source==='calendar'?(selectedDate||((day(month).slice(0,7)===today.slice(0,7))?today:day(month).slice(0,7)+'-01')):(owner?.date<=today?owner.date:today);
 let mode=state.settings.moodStyle128||'stripe',mood=true,light=document.documentElement.dataset.theme==='light',draft=null;
 function dailyOf(k){return summaries.get(k)}
 function summaryValue(k){return dailyOf(k)?.score??stats(onDay(k)).avg}
const options={stripe:['早午晚','三段从左到右分别对应上午、下午和晚上。'],face:['表情','日期下的表情表示当天评分。'],heat:['热力图','颜色越深，当天评分越高；数字表示当天评分。']};
const btn=(a,label,cls='chip',attr='')=>'<button type="button" class="'+cls+'" data-a="'+a+'" '+attr+'>'+label+'</button>';
const ico=(a,k,title)=>btn(a,icon(k),'icon','aria-label="'+title+'"');
function bar(rs){
 return '<span class="strips">'+slices(rs).map(v=>v.n&&!v.scored?'<span class="hollow"></span>':'<span style="background:'+(v.n?color(grade(v.avg)):'var(--border)')+'"></span>').join('')+'</span>'
}
function cell(k){
 if(k==null)return '<div></div>';
 const a=onDay(k),s=stats(a),daily=dailyOf(k),num=+k.slice(-2),has=s.n||daily; if(daily?.score!=null){s.avg=daily.score;s.scored=1}const g=grade(s.avg);
 let mark='',kind=mood?mode:'journal';
 if(mode==='stripe'&&daily&&!s.n)mark=icon(g);
 else if(mode==='stripe')mark=has?bar(a):'<span class="spacer" style="margin-top:3px"></span>';
 else if(mode==='face')mark=has?icon(g):'<span style="height:17px"></span>';
 else mark='<span class="score">'+(has?s.scored?tidy(s.avg):'···':'&nbsp;')+'</span>';
 const info=has?s.n+'次心情，'+(daily?'已小结，':'')+(s.scored?'评分'+tidy(s.avg):'未评分'):'未记录心情';
 return btn('day','<span>'+num+'</span><span class="mood-mark129">'+mark+'</span>','calcell '+kind+(has?' has':'')+(k===today?' today':'')+(sel===k?' sel':'')+(k>today?' future':''),'data-key="'+k+'" aria-label="'+pretty(k)+' '+info+'" aria-pressed="'+(sel===k)+'" title="'+info+'" style="--tone:'+color(g)+';--alpha:'+(s.scored?5+s.avg*(light?4:3.2):0)+'%"')
}
function legend(){
 if(!mood)return '';
 let html=mode==='heat'?'<span>低</span>'+[6,13,20,27,34].map(v=>'<i class="sw" style="width:19px;background:color-mix(in srgb,var(--accent) '+v+'%,transparent)"></i>').join('')+'<span>高　··· 仅记感受</span>':grades.map((t,i)=>'<span>'+(mode==='face'?'<span style="color:'+color(i)+'">'+icon(i)+'</span>':'<i class="sw" style="background:'+color(i)+'"></i>')+t+'</span>').join('');
 return '<div class="legend">'+html+'</div>'
}
function draw(){
 if(!root)return;today=day();
 selectedDate=sel;month=new Date(+sel.slice(0,4),+sel.slice(5,7)-1,1);
 const daily=dailyOf(sel);

 const m=summary(sel),date=asDate(sel),group=onDay(sel),s=stats(group);
 // The header, month controls, day grid and three columns match the record calendar.
 const dt=new Date(+sel.slice(0,4),+sel.slice(5,7)-1,1);
 const weekday=new Intl.DateTimeFormat(uiLocale(),{weekday:'short'});
 const ctrl=(a,n,label)=>btn(a,calendarIcon129(n),'iconbtn','aria-label="'+esc(tr(label))+'" title="'+esc(tr(label))+'"');
 const stat=(value,label)=>'<div class="stat"><b>'+esc(value)+'</b><small>'+esc(tr(label))+'</small></div>';
 calPanel.innerHTML='<div class="line">'+ctrl('prev','back','上个月')+btn('jump','<span>'+esc(new Intl.DateTimeFormat(uiLocale(),{year:'numeric',month:'long'}).format(dt))+'</span>'+calendarIcon129('next'),'month-select25','aria-label="'+esc(tr('选择月份'))+'"')+ctrl('next','next','下个月')+'</div><div class="calendar'+(state.settings.compactCalendar58?' compact58':'')+'" id="grid">'+Array.from({length:7},(_,i)=>'<small>'+weekday.format(new Date(2023,0,1+i))+'</small>').join('')+days(sel).map(cell).join('')+'</div><div class="stats">'+stat(m.days,'记录天数')+stat(m.count,'本月心情')+stat(tidy(m.avg),'日均分')+'</div><div class="line">'+btn('today',esc(tr('回到今天')))+btn('options',icon('sliders')+esc(tr(options[mode][0])))+'</div>'+legend();

 const sub=s.n+' 次'+(s.scored?' · 当次均分 '+tidy(s.avg)+(s.min!==s.max?' · '+s.min+'–'+s.max:''):' · 未评分');
 const isFuture=sel>today;
 let main='<div class="between sectionhead"><div><h2>'+pretty(sel)+' <small>'+week(sel)+'</small></h2>'+(mood&&s.n?'<small>'+sub+'</small>':'')+'</div>'+(mood?(isFuture?'':btn('add',icon('plus')+(sel===today?'记心情':'补记心情'),'chip add')):btn('mood','查看心情','chip accent'))+'</div>';
 let content=mood?group.map(r=>btn('edit','<span class="badge" style="--tone:'+color(grade(r.score))+'">'+icon(grade(r.score))+'</span><span class="fill"><span class="between"><span class="name">'+(esc(r.tags.join('、'))||grades[grade(r.score)])+(r.score==null?'':' <span style="color:'+color(grade(r.score))+'"> '+r.score+'</span>')+'</span><time>'+r.time+'</time></span>'+(r.note?'<p>'+esc(r.note)+'</p>':'')+(r.energy||r.entry||r.activities?.length?'<small>'+[esc((r.activities||[]).join('、')),r.energy?'精力'+esc(r.energy):'',r.entry?'《'+r.entry+'》':''].filter(Boolean).join(' · ')+'</small>':'')+'</span>'+icon('next'),'entry','data-id="'+r.id+'"')).join('') : '';
 if(!isFuture)main+=btn('daily',daily?'一天小结 · '+esc([daily.tags.join('、'),daily.score==null?'':daily.score+' 分'].filter(Boolean).join(' '))+icon('next'):'给这一天写个小结'+icon('plus'),'daily');
 el('detail').innerHTML=main+'<div class="card saved">'+(content||'<div class="empty">'+esc(tr(mood?isFuture?'这一天还没到':'这一天还没有心情记录':'这一天没有关联日记'))+'</div>')+'</div>'+(mood?'<div class="between" style="margin:12px 1px">'+btn('month','本月回顾 '+icon('next'),'tool accent')+btn('help','怎么看日历？','muted')+'</div>':'');
}
function syncOptions(){
 modal.querySelectorAll('button[data-a=pref],button[data-a=hist]').forEach(b=>{
  const {a,key}=b.dataset;
  const on=a==='hist'?(state.settings.historyPosition128||'top')===key:key==='homeMood128'?state.settings[key]!==false:state.settings[key]===true;
  b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))
 })
}
function showOptions(){
 openSheet('日历显示','<h3>'+esc(tr('心情视图'))+'</h3>'+Object.entries(options).map(([k,v])=>btn('mode','<span>'+esc(tr(v[0]))+'<small>'+esc(tr(v[1]))+'</small></span>'+icon('check'),'between opt '+(mode===k?'on':''),'data-mode="'+k+'" aria-pressed="'+(mode===k)+'"')).join('')+'<h3>显示与编辑</h3>'+[['homeMood128','档案页快捷记录',state.settings.homeMood128!==false],['cardMood128','档案卡片显示心情次数',state.settings.cardMood128===true]].map(([k,t,on])=>btn('pref','<span>'+t+'</span>'+icon('check'),'between opt '+(on?'on':''),'data-key="'+k+'"')).join('')+'<h3>撤销与重做</h3><div class="row wrap">'+[['top','顶部'],['toolbar','工具栏'],['hidden','隐藏']].map(([k,t])=>btn('hist',t,'chip '+((state.settings.historyPosition128||'top')===k?'on':''),'data-key="'+k+'"')).join('')+'<p>跟随时记主题。再点一次底部当前页，可切换记录与心情。</p>'+btn('close','完成','primary wide'));syncOptions()
}
function report(year=false){
 const prefix=sel.slice(0,year?4:7),all=rows.filter(x=>x.date.startsWith(prefix)),a=[...new Set(all.map(x=>x.date))].sort(),values=a.map(summaryValue).filter(Number.isFinite);
 const mean=values.length?tidy(values.reduce((v,x)=>v+x,0)/values.length):'—';
 const counts=new Map();
 for(const x of all)for(const t of [...x.tags,...(x.activities||[])])counts.set(t,1+(counts.get(t)||0));
 const tags=[...counts.entries()].sort((x,y)=>y[1]-x[1]).slice(0,8).map(([k,n])=>esc(k)+' × '+n).join('　');
 const dist=grades.map((g,i)=>'<span style="color:'+color(i)+'">'+g+' '+values.filter(v=>grade(v)===i).length+'</span>').join(' ');
 openSheet(prefix+' 心情回顾','<div class="sumbox"><strong>'+a.length+' 天　'+all.filter(x=>!x.daily).length+' 次</strong>有评分的 '+values.length+' 天 · 日均分 '+mean+'</div><p>'+dist+'</p><p>'+tags+'</p>'+btn(year?'month':'year',year?'查看本月':'查看全年')+'<p>每天优先用小结评分，否则取当天评分的平均值。未打分的日期不计入均分。小结单独保留，不计入次数。</p>'+a.reverse().map(k=>{let r=onDay(k),v=summaryValue(k);return btn('go','<span>'+pretty(k)+' · '+r.length+' 次</span><span style="width:66px">'+bar(r)+'</span><span class="row">'+(v!=null?tidy(v)+' 分':'仅感受')+icon('next')+'</span>','between listline','data-key="'+k+'"')}).join(''))
}
const words=['平静','放松','开心','满足','期待','紧张','焦虑','低落','难过','烦躁','疲惫','麻木','轻松','说不清'];
const energies=['很低','偏低','一般','充足','很足'];
function picks(a,k){return a.map(t=>btn(k,esc(t),'chip','data-value="'+esc(t)+'"')).join('')}
function form(r,daily=false){
 today=day();now=new Date();
 draft=r?{...r,tags:r.tags.slice()}:{date:sel,daily,line:initialLine,activities:[],time:sel===today?two(now.getHours())+':'+two(now.getMinutes()):'12:00',tags:[],score:null,energy:'',note:'',entry:''};
 const linked=refs.get(draft.id)?.owner||owner;const text=draft.daily?'一天小结':draft.id!=null?'编辑心情':sel===today?'记心情':'补记心情';
 const rel=linked?'<select id="rel" aria-label="关联记录行" style="margin-top:10px"><option value="">关联整篇</option>'+lineText(linked).map((t,i)=>'<option value="'+i+'" '+(i===draft.line?'selected':'')+'>第 '+(i+1)+' 行 · '+esc(t.slice(0,20))+'</option>').join('')+'</select>':'';
 openSheet(text,rel+'<div class="row" style="margin-top:8px"><input aria-label="记录日期" id="date" class="fill" type="date" min="1900-01-01" max="'+today+'" value="'+draft.date+'"><input aria-label="记录时间" id="time" type="time" value="'+draft.time+'"></div>'+((r?.entry&&source==='calendar')?btn('excerpt',icon('book')+r.entry+icon('next'),'tool accent','style="margin-top:10px" data-id="'+r.id+'"'):'')+'<div class="between" style="margin:15px 0 8px"><b>当时感觉怎么样？</b>'+btn('clear','未评分','accent','id="score"')+'</div><div class="row">'+grades.map((t,i)=>btn('rate',icon(i)+t,'pick','data-n="'+i+'" style="--tone:'+color(i)+'"')).join('')+'</div><input type="range" id="range" aria-label="心情评分" min="0" max="10" step="0.5" value="'+(draft.score??5)+'"><div class="between muted"><span>0</span><span>可只选感受，不打分</span><span>10</span></div><h3>感受 <small>可多选</small></h3><div class="row wrap" id="moodWords128">'+picks([...new Set([...words,...draft.tags])],'word')+'</div><div class="row" style="margin-top:8px"><input id="other" maxlength="28" placeholder="自定义感受" class="fill">'+btn('custom','加入')+'</div><details '+(draft.note||draft.energy||draft.activities?.length?'open':'')+' style="margin:14px 0"><summary class="accent">精力、活动与随记</summary><h3>活动</h3><div class="row wrap">'+picks(['学习','工作','运动','音乐','散步','休息','社交','独处'],'activity')+'</div><h3>精力</h3><div class="row wrap" style="margin:10px 0">'+picks(energies,'energy')+'</div><textarea id="note" aria-label="心情随记" maxlength="360" rows="2" placeholder="当时发生了什么？">'+esc(draft.note)+'</textarea></details><div class="row">'+(draft.id!=null?btn('delete','删除','danger'):'')+btn('save','保存心情','primary','id="save"')+'</div><small id="error"></small>');
 if(draft.daily){el('time').hidden=true;el('date').disabled=true}
 if(el('rel'))el('rel').onchange=e=>{draft.orphan=false;draft.line=e.target.value===''?null:Number(e.target.value)};
 // A range starts at visual 5 even when the journal has no rating yet. A tap
 // on that same step produces no input/change (and touch may omit click).
 const range=el('range');let midpointTap=null;
 range.oninput=()=>{midpointTap=null;draft.score=Number(range.value);sync()};
 range.onpointerdown=e=>{
  midpointTap=null;if(draft.score!=null||!e.isPrimary||e.button!==0)return;
  const box=range.getBoundingClientRect();
  if(Math.abs(e.clientX-(box.left+box.width/2))<=box.width*.025)midpointTap={id:e.pointerId,x:e.clientX,y:e.clientY}
 };
 range.onpointermove=e=>{if(midpointTap?.id===e.pointerId&&Math.hypot(e.clientX-midpointTap.x,e.clientY-midpointTap.y)>8)midpointTap=null};
 range.onpointercancel=range.onlostpointercapture=()=>{midpointTap=null};
 range.onpointerup=e=>{
  const t=midpointTap;midpointTap=null;
  if(t&&t.id===e.pointerId&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<=8&&draft.score==null&&Number(range.value)===5){draft.score=5;sync()}
 };
 for(let k of ['date','time','note'])el(k).oninput=e=>{draft[k]=e.target.value;sync()};
 const other=el('other');
 for(const field of [other,el('note')]){
  field.addEventListener('compositionstart',()=>composingFields.add(field));
  field.addEventListener('compositionend',()=>composingFields.delete(field));
  field.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&(e.isComposing||e.keyCode===229||composingFields.has(field)))e.stopPropagation()
  })
 }
 modal.querySelector('button[data-a=custom]').addEventListener('pointerdown',e=>{
  // Keep the active input and IME open for an ordinary tap. Let the
  // platform finish active composition instead of hijacking that gesture.
  if(e.isPrimary&&e.button===0&&other.getRootNode().activeElement===other&&!composingFields.has(other))e.preventDefault()
 });
 sync()
}
function addCustom(){
 const other=el('other'),wordsBox=el('moodWords128');
 if(!other||!wordsBox||composingFields.has(other))return;
 const t=other.value.trim();
 if(!t||draft.tags.includes(t)||draft.tags.length>=16)return;
 const box=sheetBox(),top=other.getBoundingClientRect().top;
 draft.tags.push(t);
 wordsBox.innerHTML=picks([...new Set([...words,...draft.tags])],'word');
 other.value='';sync();
 // Only the chip list grew or shrank. Keep the existing input at the same
 // screen position even when a new chip wraps; don't reopen the sheet.
 const delta=other.getBoundingClientRect().top-top;
 if(box&&Math.abs(delta)>1&&box.offsetHeight){
  const z=box.getBoundingClientRect().height/box.offsetHeight||1;
  box.scrollTop+=delta/z
 }
}
function valid(d){return !!(d.date&&d.date<=today&&d.date>='1900-01-01'&&d.time&&(d.tags.length||d.score!=null))}
function sync(){
 el('save').disabled=!valid(draft);el('error').textContent=draft.date>today?'请选择今天或过去的日期。':'';
 el('score').textContent=draft.score==null?'未评分':draft.score+' 分 ×';el('score').disabled=draft.score==null;
 el('range').value=draft.score??5;el('range').style.opacity=draft.score==null ? .4 : 1;
 modal.querySelectorAll('[data-n],[data-value]').forEach(n=>{let d=n.dataset,on=d.a==='rate'?+d.n===grade(draft.score):d.a==='word'?draft.tags.includes(d.value):d.a==='activity'?draft.activities?.includes(d.value):draft.energy===d.value;n.classList.toggle('on',on);n.setAttribute('aria-pressed',on)})
}
function commit(remove){
 const ref=refs.get(draft.id),j=ref?.owner||owner,box=j||state;
 if(j&&!state.entries.includes(j))return;
 const prev=box.moods128||[],stamp=box.updated,undo=owner?[past.slice(),future.slice(),historyBase]:null;
 if(ref&&!prev.includes(ref.item))return toast('记录已变化，请重新打开');
 const fresh={...draft,id:ref?.item.id||id(),updated:Date.now()};
 const clean=cleanMoods128([fresh],!!j)[0];
 if(!remove&&!clean)return toast('请检查日期、时间和感受');
 box.moods128=prev.filter(x=>x!==ref?.item);
 if(!remove)box.moods128.push(clean);
 if(j)j.updated=Date.now();
 if(!save()){
  box.moods128=prev;if(j)j.updated=stamp;
  if(owner){[past,future,historyBase]=undo;historyButtons()}
  toast('心情保存失败，请重试');return
 }
 sel=draft.date;close();
 if(owner)moodRefresh128(owner);
 if(root){index();draw()}
 toast(remove?'心情已删除':'心情已记录')
}
function act(d){
 const r=rows.find(x=>x.id===d.id);
 switch(d.a){
 case 'records':return switch128(false);
 case 'mood':return;
 case 'prev':case 'next':{let k=shift(sel,d.a==='next'?1:-1);if(k.slice(0,4)>='1900'&&k.slice(0,4)<='2100')sel=k;break}
 case 'jump':return openSheet('选择月份','<input type="month" class="wide" id="ym" min="1900-01" max="2100-12" value="'+sel.slice(0,7)+'"><p></p>'+btn('confirm','查看','primary wide'));
 case 'confirm':{let v=el('ym').value;if(!/^\d{4}-(0[1-9]|1[012])$/.test(v)||v<'1900-01'||v>'2100-12')return;sel=v===today.slice(0,7)?today:v+'-01';close();break}
 case 'today':sel=day();break;
 case 'day':sel=d.key;break;
 case 'go':sel=d.key;close();break;
 case 'month':case 'year':return report(d.a==='year');
 case 'options':return showOptions();
 case 'mode':mode=d.mode;state.settings.moodStyle128=mode;save();close();break;
 case 'pref':state.settings[d.key]=d.key==='homeMood128'?state.settings[d.key]===false:!state.settings[d.key];save();return syncOptions();
 case 'hist':state.settings.historyPosition128=d.key;save();return syncOptions();
 case 'help':return openSheet('心情日历怎么看？','<h3>早午晚</h3><p>从左到右是 0–12 时、12–18 时、18–24 时。同一时段多次评分取平均。灰色短线表示未记，空心短线表示只记了感受。只有小结时显示一张表情。</p><h3>表情与热力图</h3><p>优先显示一天小结的评分，否则取当天已评分心情的平均值。省略号表示只记了感受。0 分正常参与计算。</p><p>今天有小点，选中的日期有描边。左右滑动日期区切月。点一条心情可以修改、删除或打开关联日记。</p>'+btn('close','知道了','primary wide'));
 case 'excerpt':{const j=refs.get(d.id)?.owner;if(!j)return;close();const y=scrollY;openEntry(j.id);cardOriginB10={route:'calendar',id:j.id,y,offset:null};return}
 case 'close':return close();
 case 'daily':return form(dailyOf(sel),true);
 case 'add':return form();
 case 'edit':return form(r);
 case 'rate':draft.score=[1,3.5,5,7,9][+d.n];return sync();
 case 'clear':draft.score=null;return sync();
 case 'custom':return addCustom();
 case 'word':draft.tags=draft.tags.includes(d.value)?draft.tags.filter(t=>t!==d.value):draft.tags.concat(d.value).slice(0,16);return sync();
 case 'activity':{const a=draft.activities||[];draft.activities=a.includes(d.value)?a.filter(t=>t!==d.value):a.concat(d.value);return sync()}
 case 'energy':draft.energy=draft.energy===d.value?'':d.value;return sync();
 case 'save':if(valid(draft)&&!composingFields.has(el('note')))commit(false);return;
 case 'delete':{
  const trigger=modal.querySelector('button[data-a=delete]');
  deleteReturn={scroll:sheetBox().scrollTop,expanded:modal.querySelector('details').open,focus:trigger===trigger.getRootNode().activeElement};
  return openSheet('删除这次心情？','<p>只删除本条，保留正文和其他记录。</p><div class="row">'+btn('cancelDelete','取消','chip')+btn('yes','确认删除','danger')+'</div>')
 }
 case 'cancelDelete':{
  const prev=deleteReturn;deleteReturn=null;
  form(draft);
  if(prev){
   modal.querySelector('details').open=prev.expanded;
   if(prev.focus)modal.querySelector('button[data-a=delete]').focus({preventScroll:true});
   sheetBox().scrollTop=prev.scroll
  }
  return
 }
 case 'yes':return commit(true);
 default:return
 }
 draw()
}
index();
if(source!=='calendar'){form(rows.find(x=>refs.get(x.id).item.id===editingId));return}
root=mount(document.getElementById('mcal128'));
root.innerHTML='<main><section id="detail" aria-live="polite"></section></main>';
const moodAction=e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;e.stopPropagation();
 if(b.dataset.a==='day'&&e.detail!==0&&Date.now()<blockDayClick)return;
 act(b.dataset)
};
app.querySelector('.mcal128>.top')?.addEventListener('click',moodAction);
calPanel.addEventListener('click',moodAction);
draw();
let swipe=null;
calPanel.addEventListener('pointerdown',e=>{
  if(e.isPrimary&&e.target.closest('button[data-a=day]'))blockDayClick=0
 },{passive:true});
 calPanel.addEventListener('touchstart',e=>{
  swipe=e.touches.length===1&&e.target.closest('.calendar')?e.touches[0]:null;
  if(swipe)blockDayClick=0
 },{passive:true});
 calPanel.addEventListener('touchend',e=>{
  if(!swipe)return;
  const start=swipe;swipe=null;
  const end=Array.from(e.changedTouches).find(t=>t.identifier===start.identifier);
  if(!end||e.touches.length)return;
  const dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){blockDayClick=Date.now()+220;act({a:dx<0?'next':'prev'})}
 },{passive:true});
calPanel.addEventListener('touchcancel',()=>swipe=null);
}
