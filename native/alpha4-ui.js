/* Android Alpha 4. Portable appearance settings; native launcher selection is device-local. */
function a4Definitions(){const a4Defs={
 page:[['pagePadA4','页面左右边距',8,30,13],['pageGapA4','模块上下间距',4,24,12],['titleSizeA4','记录标题默认字号',18,36,26],['editbarMinA4','顶部工具栏最小高度',36,72,44],['dateTapA4','点击日期修改','check',true],['savedA4','显示保存状态','check',true],['bodyAlignA5','正文对齐',[['left','左对齐'],['justify','两端对齐'],['center','居中对齐'],['right','右对齐']],'justify'],['vitalButtonA5','体征按钮位置',[['header','记录行编号旁'],['inline','正文右侧']],'header'],['rowSelectA5','选中行样式',[['inherit','跟随现有样式'],['fill','主题填充'],['outline','描边'],['both','填充与描边'],['side','侧边标记']],'inherit'],['rowSelectOpacityA5','选中背景透明度',0,30,6,'%']],
 context:[['ctxHeaderA4','分组标题样式',[['classic','经典样式'],['double','双层标题']],'double'],['ctxPaddingA3','资料卡片内边距',8,24,14],['ctxGapA3','资料胶囊间距',2,14,6],['ctxIconsA3','状态胶囊图标','check',false],['ctxNoteA3','备注入口样式',[['pill','胶囊'],['row','独立行']],'pill'],['ctxRadiusA4','资料卡片圆角',8,32,18],['ctxDetailA4','详情入口样式',[['light','轻量'],['button','按钮'],['arrow','仅箭头']],'light'],['ctxStartA5','资料默认展开','check',false],['ctxAlphaA5','资料卡片背景不透明度',40,100,100,'%']],
 rows:[['rowNumberA4','显示记录行编号','check',true],['rowLineA4','正文行高',110,220,160,'%'],['rowRadiusA4','记录行圆角',0,24,12],['rowHighlightA4','选中行高亮','check',true]],
 capsule:[],picker:[['pickerStyleA5','日期时间调节方式',[['wheel','滚轮式'],['arrows','上下箭头'],['plus','左右加减']],'wheel'],['pickerPreviewA5','显示日期时间预览','check',true],['pickerRowsA5','滚轮可见行数',[['3','3'],['5','5']],'3'],['pickerRowA5','滚轮行高',28,44,34],['pickerHapticA5','滚轮触觉反馈','check',false]],bar:[['rowBarIconA4','多选图标大小',14,28,20],['rowBarTextA4','多选文字大小',9,16,12],['rowBarGapA4','多选按钮间距',2,12,4]]};
for(const [prefix,title] of [['vital','体征'],['usage','物质'],['context','资料']]){
 a4Defs.capsule.push([prefix+'StyleA4',title+'胶囊外观',[['inherit','跟随现有样式'],['outline','描边'],['fill','主题填充'],['plain','无底板'],['glass','毛玻璃']],'inherit'],[prefix+'FontA4',title+'胶囊字号',10,18,12],[prefix+'IconA4',title+'胶囊图标大小',10,22,14],[prefix+'PadA4',title+'胶囊水平内边距',4,16,8],[prefix+'RadiusA4',title+'胶囊圆角',4,32,24],[prefix+'AlignA5',title+'胶囊对齐',[['inherit','跟随现有样式'],['left','左对齐'],['center','居中对齐'],['right','右对齐']],'inherit'],[prefix+'GapYA5',title+'胶囊纵向间距',0,16,5],[prefix+'AlphaA5',title+'胶囊背景不透明度',0,100,100,'%'],[prefix+'BorderA5',title+'胶囊描边粗细',0,3,1]);
}
a4Defs.capsule.push(['usageIconOnA4','物质胶囊显示图标','check',true],['vitalIconOnA4','体征胶囊显示图标','check',true],['usageDotA4','物质信息分隔符','check',false],['usageWrapA4','物质长文本',[['wrap','自然换行'],['ellipsis','单行省略']],'wrap']);
a4Defs.rows.push(['gripSizeA6','圆点直径',2,6,5],['gripGapA6','圆点间距',1,8,2],['gripAlphaA6','圆点不透明度',20,100,100,'%'],['gripNumberGapA6','把手与编号间距',2,20,8],['gripOffsetA6','把手与编号水平偏移',-12,12,0],['dividerStyleA6','分隔线样式',[['inset','内缩直线'],['full','通宽直线'],['short','短线居中'],['dash','虚线']],'inset'],['dividerInsetA6','分隔线两端留白',0,40,12],['dividerAlphaA6','分隔线不透明度',5,60,12,'%'],['dividerWidthA6','分隔线粗细',1,3,1],['dividerColorA7','分隔线颜色',[['fg','跟随文字颜色'],['accent','主题色'],['muted','次要文字颜色']],'fg']);
a4Defs.bar.push(['rowBarXA6','水平偏移',-32,32,0],['rowBarAlphaA6','工具栏背景不透明度',40,100,95,'%']);
a4Defs.more=[['batchXA6','多选水平偏移',-40,40,0],['topSizeA6','返回顶部按钮直径',32,64,46],['topIconA6','返回顶部箭头大小',14,28,20],['topRightA6','返回顶部右边距',8,32,12],['topBottomA7','返回顶部底部偏移',4,64,12],['topAlphaA6','返回顶部不透明度',30,100,100,'%'],['topThresholdA6','返回顶部显示阈值',100,800,240],['editorTopGapA6','顶部安全间距',8,100,72],['editorNeighborA6','保留相邻记录行','check',true],['unifiedLineA6','一体式工具栏分隔线','check',true]];
a4Defs.context.push(['ctxNotePosition125','备注胶囊位置',[['auto','自动排列'],['left','独立左侧'],['right','独立右侧']],'auto'],['ctxNoteFilled123','备注已填写样式',[['theme','主题色'],['preview','内容预览'],['dot','状态圆点']],'theme'],['ctxNoteFontA6','备注文字大小',10,20,12],['ctxNoteIconA6','备注图标大小',10,24,15],['ctxNoteHeightA6','备注入口高度',24,52,26],['ctxNoteLineA6','备注分隔线','check',true]);
for(let [prefix,title] of [['subinfo','物质资料'],['noteinfo','备注']]){a4Defs.capsule.push([prefix+'FontA4',title+'胶囊字号',10,20,12],[prefix+'IconA4',title+'胶囊图标大小',10,24,14],[prefix+'PadA4',title+'胶囊水平内边距',2,20,8],[prefix+'HeightA6',title+'胶囊高度',20,48,28],[prefix+'RadiusA4',title+'胶囊圆角',4,32,24],[prefix+'AlphaA5',title+'胶囊背景不透明度',0,100,100,'%'],[prefix+'BorderA5',title+'胶囊描边粗细',0,3,1],[prefix+'StyleA4',title+'胶囊外观',[['inherit','跟随现有样式'],['outline','描边'],['fill','主题填充'],['plain','无底板'],['glass','毛玻璃']],'inherit']);}
return a4Defs}
const a4Defs=a4Definitions();
function optsA4(s={}){let out={};for(let d of Object.values(a4Definitions()).flat()){let [k,l,t,m,v]=d;if(Array.isArray(t))out[k]=t.some(x=>x[0]===s[k])?s[k]:m;else if(t==='check')out[k]=typeof s[k]==='boolean'?s[k]:m;else out[k]=s[k]!==undefined&&s[k]!==null&&Number.isFinite(+s[k])?Math.min(m,Math.max(t,Math.round(+s[k]))):v}return out}
// Label dictionaries for new controls, including all three alternate UI languages.
const a4I18n={'备注胶囊位置':['Note chip position','備註膠囊位置','メモの配置'],'自动排列':['Automatic','自動排列','自動配置'],'独立左侧':['Own row, left','獨立靠左','別の行・左'],'独立右侧':['Own row, right','獨立靠右','別の行・右'],
'备注已填写样式':['Filled note style','備註已填寫樣式','記入済みメモの表示'],'主题色':['Theme color','主題色','テーマ色'],'内容预览':['Content preview','內容預覽','内容プレビュー'],'状态圆点':['Status dot','狀態圓點','状態ドット'],
 '记录页面布局':['Record page layout','記錄頁面佈局','記録画面レイアウト'],'资料卡片布局':['Context card layout','資料卡片佈局','資料カードの配置'],'应用图标':['App icon','應用程式圖示','アプリアイコン'],'未选择分组':['No group selected','未選擇分組','グループ未選択'],'物质分组':['Substance group','物質分組','物質グループ'],'双层标题':['Two-line title','雙層標題','2行タイトル'],'经典样式':['Classic','經典樣式','クラシック'],'轻量':['Minimal','輕量','シンプル'],'按钮':['Button','按鈕','ボタン'],'页面左右边距':['Page side padding','頁面左右邊距','左右の余白'],'模块上下间距':['Section spacing','模組上下間距','セクション間隔'],'记录标题默认字号':['Default title size','記錄標題預設字級','タイトルの既定サイズ'],'顶部工具栏最小高度':['Header minimum height','頂部工具列最小高度','ヘッダーの最小高さ'],'点击日期修改':['Tap date to edit','點擊日期修改','日付をタップして編集'],'显示保存状态':['Show save status','顯示儲存狀態','保存状態を表示'],'分组标题样式':['Group title style','分組標題樣式','グループタイトル形式'],'资料卡片圆角':['Context card radius','資料卡片圓角','資料カードの角丸'],'详情入口样式':['Details button style','詳情入口樣式','詳細ボタン形式'],'显示记录行编号':['Show row numbers','顯示記錄行編號','行番号を表示'],'正文行高':['Body line height','正文行高','本文の行の高さ'],'记录行圆角':['Row radius','記錄行圓角','行の角丸'],'选中行高亮':['Highlight active row','選中行高亮','選択行の強調'],'多选图标大小':['Selection icon size','多選圖示大小','複数選択アイコンサイズ'],'多选文字大小':['Selection text size','多選文字大小','複数選択文字サイズ'],'多选按钮间距':['Selection button spacing','多選按鈕間距','複数選択ボタン間隔'],'跟随现有样式':['Inherit style','沿用現有樣式','既存のスタイル'],'描边':['Outline','描邊','枠線'],'主题填充':['Theme fill','主題填滿','テーマ色で塗りつぶす'],'无底板':['No background','無底板','背景なし'],'物质胶囊显示图标':['Show substance icons','物質膠囊顯示圖示','物質アイコンを表示'],'体征胶囊显示图标':['Show vital icons','體徵膠囊顯示圖示','バイタルアイコンを表示'],'物质信息分隔符':['Substance separators','物質資訊分隔符','物質情報の区切り'],'物质长文本':['Long substance text','物質長文字','長い物質名'],'自然换行':['Wrap','自動換行','折り返し'],'单行省略':['Single-line ellipsis','單行省略','1行で省略'],'原版':['Original','原版','オリジナル'],'深色简约':['Dark minimal','深色簡約','ダーク'],'微玻璃':['Soft glass','微玻璃','ソフトガラス'],'淡紫填充':['Lavender','淡紫填滿','ラベンダー'],'浅色简约':['Light minimal','淺色簡約','ライト'],'黑白单色':['Monochrome','黑白單色','モノクロ'],'图标切换失败':['Icon change failed','圖示切換失敗','アイコンの変更に失敗'],'已应用图标':['Icon applied','已套用圖示','アイコンを適用しました'],'当前图标由系统启动器管理，刷新可能需要时间。':['The launcher may take time to refresh.','目前圖示由系統啟動器管理，重新整理可能需要時間。','ランチャーの更新には時間がかかる場合があります。']};
for(let [zh,en,tw,ja] of [['体征','Vital','體徵','バイタル'],['物质','Substance','物質','物質'],['资料','Context','資料','資料']])for(let [z,e,t,j] of [['胶囊外观',' capsule style','膠囊外觀','カプセルの外観'],['胶囊字号',' text size','膠囊字級','文字サイズ'],['胶囊图标大小',' icon size','膠囊圖示大小','アイコンサイズ'],['胶囊水平内边距',' horizontal padding','膠囊水平內距','左右余白'],['胶囊圆角',' corner radius','膠囊圓角','角丸']])a4I18n[zh+z]=[en+e,tw+t,ja+j];
Object.assign(a4I18n,{'正文对齐':['Body alignment','正文對齊','本文の配置'],'两端对齐':['Justified','左右對齊','両端揃え'],'左对齐':['Left','左對齊','左揃え'],'右对齐':['Right','右對齊','右揃え'],'居中对齐':['Center','置中','中央揃え'],'体征按钮位置':['Vitals button position','體徵按鈕位置','バイタルボタン位置'],'记录行编号旁':['Row header','記錄行編號旁','行ヘッダー'],'正文右侧':['Body right','正文右側','本文右側'],'选中行样式':['Active row style','選中行樣式','選択行の外観'],'填充与描边':['Fill and outline','填色與描邊','塗りと枠線'],'侧边标记':['Side marker','側邊標記','側面マーカー'],'选中背景透明度':['Active row tint','選中背景透明度','選択行の色の濃さ'],'资料默认展开':['Expand context by default','資料預設展開','資料を既定で展開'],'资料卡片背景不透明度':['Context card opacity','資料卡片背景不透明度','資料カードの不透明度'],'日期时间选择器':['Date and time picker','日期時間選擇器','日付と時刻の選択'],'日期时间调节方式':['Date/time control','日期時間調節方式','日付と時刻の調整方法'],'滚轮式':['Wheel','滾輪式','ホイール'],'上下箭头':['Up/down arrows','上下箭頭','上下矢印'],'左右加减':['Minus/plus','左右加減','マイナス・プラス'],'显示日期时间预览':['Show date/time preview','顯示日期時間預覽','日付と時刻のプレビュー'],'滚轮可见行数':['Visible wheel rows','滾輪可見行數','表示行数'],'滚轮行高':['Wheel row height','滾輪行高','ホイール行の高さ'],'滚轮触觉反馈':['Wheel haptics','滾輪觸覺回饋','ホイールの触覚'],'全部设置':['All settings','全部設定','すべての設定']});
for(let [zh,en,tw,ja] of [['体征','Vital','體徵','バイタル'],['物质','Substance','物質','物質'],['资料','Context','資料','資料']])for(let [z,e,t,j] of [['胶囊对齐',' capsule alignment','膠囊對齊','カプセル配置'],['胶囊纵向间距',' capsule vertical gap','膠囊縱向間距','カプセルの縦間隔'],['胶囊背景不透明度',' capsule opacity','膠囊背景不透明度','カプセルの不透明度'],['胶囊描边粗细',' capsule border width','膠囊描邊粗細','カプセル枠線の太さ']])a4I18n[zh+z]=[en+e,tw+t,ja+j];
for(const [k,v] of Object.entries(a4I18n)){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
const cssA4=document.createElement('style');cssA4.textContent=`
/* Restrict the outer shell, never the trigger within it. Wrap whole control on narrow / zoomed views. */
:root .setting:has(>.select-shell),:root .pref32:has(>.select-shell){display:flex;flex-wrap:wrap;align-items:center;gap:8px}
:root .setting:has(>.select-shell)>div:first-child:not(.select-shell),:root .pref32:has(>.select-shell)>span:first-child{flex:1 1 105px;min-width:0}
:root .setting>.select-shell,:root .pref32>.select-shell{flex:0 1 auto;width:max-content;min-width:min(110px,100%);max-width:100%;margin-inline-start:auto}
:root .setting .select-shell>.select-trigger,:root .pref32 .select-shell>.select-trigger{width:100%;min-width:0;max-width:100%;height:auto;gap:8px}
:root .setting .select-trigger>span,:root .pref32 .select-trigger>span{white-space:normal;overflow-wrap:anywhere;overflow:visible;text-overflow:clip;flex:1 1 auto}
:root .select-trigger:disabled{opacity:.45;cursor:default}
/* A small transition below the true safe area; the top itself uses the native theme color. */
#app::before{content:none!important}
/* Viewport-sized glass backdrop. The scrolling body never repaints the fixed gradients. */
:root[data-glass41=on] body{background:transparent!important}
:root[data-glass41=on]::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:-1;background:linear-gradient(to bottom,var(--bg) 0,var(--bg) calc(var(--safeTopA2,0px) + 2px),transparent calc(var(--safeTopA2,0px) + 84px)),radial-gradient(ellipse at 12% 0%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 54%),radial-gradient(ellipse at 95% 60%,color-mix(in srgb,var(--accent) 5%,transparent),transparent 58%),var(--bg)!important;background-attachment:scroll!important}
/* Fixed inset covers only the actual overlap reported by Android, fades in the 6px of extra scroll clearance. */
#app::after{content:'';position:fixed;pointer-events:none;top:0;inset-inline:0;height:calc(var(--safeTopA2,0px) + 6px);z-index:45;background:linear-gradient(to bottom,var(--bg) 0,var(--bg) var(--safeTopA2,0px),transparent 100%)}
:root #app{padding-top:calc(var(--safeTopA2,0px) + 6px)}
:root .editor-shell>.editbar,:root .settings-shell>.settings-nav{top:calc(var(--safeTopA2,0px) + 6px)!important}
:root .a5-titleline{display:inline!important;max-width:100%;vertical-align:middle;min-width:0}
:root .a5-titlewords{min-width:0;overflow-wrap:anywhere}
:root .a5-titleline>.a3-dot{margin:0 0 0 6px!important;vertical-align:0.22em!important;flex:none!important}
:root .a5-titleline>.a3-dot[hidden]{display:none!important}
:root .settings-filter58{display:none!important}
.a5-search-row{display:flex;gap:8px;align-items:stretch;min-width:0}.a5-search-row>.searchbox{min-width:0;flex:1;margin-block:0!important}.a5-filter-button{flex:0 0 44px;display:grid;place-items:center;border:1px solid var(--border);border-radius:var(--r32,14px);color:var(--muted)}.a5-filter-button[aria-pressed=true]{background:var(--soft);color:var(--accent);border-color:var(--accent)}.a5-filter-chip{display:inline-flex;align-items:center;gap:6px;width:fit-content;font-size:.83em;margin-top:6px;color:var(--accent);background:var(--soft);padding:5px 10px;border-radius:999px}.a5-filter-chip[hidden]{display:none!important}.a5-filter-chip svg{width:14px;height:14px}
:root .journal-line.mj15-line.flow29.layout30{padding-inline:var(--rowPaddingA3)!important;box-sizing:border-box}
:root .journal-line .line-main{min-width:0;max-width:100%}
:root[data-vital-button-a5=header] .journal-line.layout30 .line-main{margin-inline:0!important;width:100%!important}
:root[data-vital-button-a5=header] .journal-line .row-head32 .row-side29{position:static!important;float:none!important;margin:0 0 0 auto!important;max-width:none!important}
:root[data-vital-button-a5=header] .row-head32 .row-side29 .line-add{min-width:30px!important;height:28px!important}
:root .editor-shell :is(.line-input,.line-preview,.rich-edit28){padding-inline:0!important;box-sizing:border-box;text-align:var(--bodyAlignA5,left)!important;text-justify:inter-character;text-align-last:auto;overflow-wrap:anywhere}
:root[data-body-align-a5=justify] .editor-shell :is(.line-input,.line-preview,.rich-edit28){text-align-last:left}
/* Selection changes paint only. The bulk-selection check mark remains independent. */
:root :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34){
  --row-tint:color-mix(in srgb,var(--accent) var(--rowSelectOpacityA5,6%),transparent);
  --row-edge:color-mix(in srgb,var(--accent) min(100%,calc(var(--rowSelectOpacityA5,6%) * 8)),transparent);
  --row-fill:color-mix(in srgb,var(--surface2) min(100%,calc(var(--rowSelectOpacityA5,6%) * 16.67)),transparent);
  --row-stroke:color-mix(in srgb,var(--border) min(100%,calc(var(--rowSelectOpacityA5,6%) * 16.67)),transparent);
  --row-side:transparent;
  background:var(--row-fill);
  border-color:var(--row-stroke);
  box-shadow:inset 3px 0 var(--row-side);
}
:root :is(.editor-shell,.a6-preview) .journal-line.chosen34{--row-fill:var(--row-tint);--row-stroke:var(--row-edge)}
:root[data-row-select-a5=fill] :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34){--row-fill:var(--row-tint);--row-stroke:transparent}
:root[data-row-select-a5=outline] :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34){--row-fill:transparent;--row-stroke:var(--row-edge)}
:root[data-row-select-a5=both] :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34){--row-fill:var(--row-tint);--row-stroke:var(--row-edge)}
:root[data-row-select-a5=side] :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34){--row-fill:transparent;--row-stroke:transparent;--row-side:var(--row-edge)}
:root[data-row-highlight-a4=false] :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34){--row-fill:transparent;--row-stroke:transparent;--row-side:transparent}
:root:not([data-row-highlight-a4=false]) :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34)>:is(.line-main,.row-side29,.row-head32,.row-meta30){background:transparent;border-color:transparent}
:root:not([data-row-highlight-a4=false]) :is(.editor-shell,.a6-preview) .journal-line:is(.selected,.chosen34) :is(.line-add,.row-menu32,.row-head32 button:not(.row-select34),.row-delete22,.grip32){background:transparent!important;box-shadow:none!important;border-color:transparent!important}
:root .home-fab20[data-reused-a5=true]:not(.drag20){animation:none!important}
:root .editor-shell .compact-context{background-color:color-mix(in srgb,var(--surface) var(--ctxAlphaA5),transparent)}
:root[data-glass41=on] .editor-shell .compact-context{background:linear-gradient(150deg,color-mix(in srgb,var(--glass-tint45) var(--ctxAlphaA5),transparent),color-mix(in srgb,var(--glass-surface45) var(--ctxAlphaA5),transparent))!important}
:root .editor-shell .compact-context .context-chip58>span,:root .context-summary .context-chip58 .a5-titlewords{background:transparent!important;border:none!important;box-shadow:none!important;backdrop-filter:none!important}

:root .editor-shell{padding-inline:var(--pagePadA4);--shell-pad43:var(--pagePadA4)}
:root .editor-shell>.editbar{min-height:var(--editbarMinA4);margin-bottom:var(--pageGapA4)!important}
:root .editor-shell>.datebar,:root .editor-shell>.tagline,:root .editor-shell>.compact-context{margin-bottom:var(--pageGapA4)}
:root .editor-shell>.tagline+.compact-context{margin-top:0}
:root .editor-shell .titleinput:not([data-custom-title-a4]){font-size:var(--titleSizeA4)}
:root[data-saved-a4=false] .editor-shell #saved{visibility:hidden}
:root .a4-context-header{display:flex;align-items:center;gap:8px;min-width:0;margin-bottom:6px}
:root .a4-context-header>.a4-group{display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-align:start;background:transparent!important;border:0!important;box-shadow:none!important;padding:4px 0}
.a4-group>svg{color:var(--accent);width:20px;height:20px;flex:none}.a4-group>span{min-width:0;display:flex;flex-direction:column;gap:3px;overflow-wrap:anywhere}.a4-group small{color:var(--muted);font-weight:400;font-size:.8em}
:root .a4-context-header>.a4-detail{display:flex;align-items:center;gap:6px;flex:none;width:auto!important;max-width:46%;padding-inline:8px}
:root[data-ctx-detail-a4=light] .a4-detail{background:transparent!important;box-shadow:none!important;border-color:transparent!important;color:var(--muted)}
:root .editor-shell .compact-context{border-radius:var(--ctxRadiusA4)!important;padding:var(--ctxPaddingA3)!important}
:root .editor-shell .context-chip58>span,:root .editor-shell .usage-chip .usage-text,:root .editor-shell .usage-chip .usage-text>*{background:transparent!important;box-shadow:none!important;border:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root .editor-shell .context-chip58>span{color:var(--fg)!important}
:root[data-ctx-note-a3=row] .symptom-btn32{border-top:1px solid var(--border)!important;border-radius:0!important;margin-top:8px;padding:9px 0!important}
:root[data-row-number-a4=false] .row-head32>small{display:none}
:root .editor-shell .journal-line{border-radius:var(--rowRadiusA4)}
:root .editor-shell .line-input,:root .editor-shell .line-preview{line-height:var(--rowLineA4)!important}
:root .selection-actions34{gap:var(--rowBarGapA4)!important;flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}
:root .selection-actions34 button{flex:1 1 58px;font-size:var(--rowBarTextA4)}
:root .selection-actions34 button svg{width:var(--rowBarIconA4);height:var(--rowBarIconA4)}
:root .hr-capsule41[data-fit-a4=compact]{gap:3px;padding-inline:6px}
:root .hr-capsule41,.hr-cap-text41{max-width:100%;white-space:normal!important;min-width:0;overflow-wrap:anywhere}
:root .hr-cap-text41{overflow:visible!important;text-overflow:clip!important}
:root .hr-capsule41{flex-shrink:1;overflow:hidden!important}
.a4-icon-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.a4-icon-grid button{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0;border:1px solid transparent;border-radius:14px;padding:8px 3px;font-size:.78em;overflow-wrap:anywhere}.a4-icon-grid svg{width:58px;height:58px;max-width:100%;border-radius:12px}.a4-icon-grid [aria-pressed=true]{border-color:var(--accent);background:var(--soft)}
.a4-sample{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.a4-date-button{display:flex;align-items:center;gap:5px;text-align:start;background:transparent!important;box-shadow:none!important;border:none!important;color:var(--muted)}
`;
const a4Selectors={vital:'.mini-vital.vital-unit36>span',usage:'.usage-chip',context:'.context-chip58'};
for(const [k,sel] of Object.entries(a4Selectors)){cssA4.textContent+=`\n:root ${sel}{font-size:var(--${k}FontA4)!important;padding-inline:var(--${k}PadA4)!important;border-radius:var(--${k}RadiusA4)!important;box-sizing:border-box}:root ${sel} svg{width:var(--${k}IconA4);height:var(--${k}IconA4);flex:none}`;for(let [mode,bg,border] of [['outline','transparent','var(--border)'],['fill',`color-mix(in srgb,var(--soft) var(--${k}AlphaA5),transparent)`,'transparent'],['plain','transparent','transparent']])cssA4.textContent+=`:root[data-${k}-style-a4=${mode}] ${sel}{background:${bg}!important;border:1px solid ${border}!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}`}
cssA4.textContent+=`:root[data-usage-icon-a4=false] .usage-chip>svg,:root[data-vital-icon-a4=false] .mini-vital svg{display:none!important}:root[data-usage-dot-a4=true] .usage-text>small::before{content:'· ';color:var(--muted)}:root[data-usage-wrap-a4=ellipsis] .usage-text{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}:root[data-usage-wrap-a4=ellipsis] .usage-text>*{display:inline;margin-inline-end:5px}`;
for(let [k,sel] of Object.entries(a4Selectors)){let container=k==='vital'?'.line-chips':k==='usage'?'.usage-chips':'.context-summary';cssA4.textContent+=`:root .editor-shell ${container}{row-gap:var(--${k}GapYA5)!important}:root .editor-shell ${sel}{border-width:var(--${k}BorderA5)!important}:root[data-${k}-style-a4=glass] .editor-shell ${sel}{background:linear-gradient(145deg,color-mix(in srgb,var(--surface2) var(--${k}AlphaA5),transparent),color-mix(in srgb,var(--bg) var(--${k}AlphaA5),transparent))!important;backdrop-filter:var(--glass-frost45,blur(8px));-webkit-backdrop-filter:var(--glass-frost45,blur(8px));box-shadow:inset 0 1px 0 #ffffff08!important;border-color:var(--border)!important}:root[data-${k}-style-a4=plain] .editor-shell ${sel}{border-color:transparent!important}`;for(let [v,align] of [['left','flex-start'],['center','center'],['right','flex-end']])cssA4.textContent+=`:root[data-${k}-align-a5=${v}] .editor-shell ${container}{justify-content:${align}!important}`}
document.head.append(cssA4);
function varsA4(){let s=state.settings,r=document.documentElement;for(let d of Object.values(a4Defs).flat()){let [k,l,t,m,v,unit]=d;if(typeof t==='number')r.style.setProperty('--'+k,s[k]+(unit||'px'));}for(let [k,v] of Object.entries({savedA4:s.savedA4,ctxDetailA4:s.ctxDetailA4,rowNumberA4:s.rowNumberA4,rowHighlightA4:s.rowHighlightA4,vitalStyleA4:s.vitalStyleA4,usageStyleA4:s.usageStyleA4,contextStyleA4:s.contextStyleA4,usageIconA4:s.usageIconOnA4,vitalIconA4:s.vitalIconOnA4,usageDotA4:s.usageDotA4,usageWrapA4:s.usageWrapA4,a4Inset:insetA2.top>0}))r.dataset[k]=String(v);r.style.setProperty('--dividerColorA7',s.dividerColorA7==='accent'?'var(--accent)':s.dividerColorA7==='muted'?'var(--muted)':'var(--fg)');r.style.setProperty('--bodyAlignA5',s.bodyAlignA5);r.dataset.bodyAlignA5=s.bodyAlignA5;r.dataset.vitalButtonA5=s.vitalButtonA5;r.dataset.rowSelectA5=s.rowSelectA5;for(let k of ['vital','usage','context']){r.dataset[k+'AlignA5']=s[k+'AlignA5']}}
const themeA4=applyTheme;applyTheme=function(){let x=themeA4();varsA4();return x};const insetBeforeA4=applyInsetsA2;applyInsetsA2=function(r){insetBeforeA4(r);varsA4()};
// Keep context detail expansion's existing DOM contract and event handler intact.
const contextBeforeA4=compactContext;compactContext=function(e){let h=contextBeforeA4(e);let classic=state.settings.ctxHeaderA4==='classic',label=e.group||tr('未选择分组');return h.replace(/<button type="button" class="context-quick context-disclosure"[\s\S]*?<\/button>/,`<div class="a4-context-header"><button type="button" class="a4-group" data-act="assigngroup">${icon('folder')}<span>${classic?esc(e.group||tr('选择物质分组')):esc(tr('物质分组'))+`<small data-user-text>${esc(label)}</small>`}</span></button><button type="button" class="secondary compact context-quick context-disclosure a4-detail" data-act="contexttoggle" aria-expanded="${contextOpen}"><span class="disclosure-label"><span>${esc(tr(contextOpen?'收起':'详情'))}</span>${disclosure57()}</span></button></div>`)};

const editorBeforeA4=editor;editor=function(){let out=editorBeforeA4(),e=current(),sh=app.querySelector('.editor-shell');if(!e||!sh)return out;let title=sh.querySelector('#title');if(title&&(e.titleStyle50?.size||e.titleStyle50?.level))title.dataset.customTitleA4='true';if(state.settings.dateTapA4){let b=sh.querySelector('.datebar [data-act=editdate]'),d=sh.querySelector('.datebar');if(b&&d){let span=d.querySelector('span');if(span){b.textContent=span.textContent;span.remove();b.classList.add('a4-date-button')}}}scheduleDock46();return out};
function contextPreviewA4(p){let e=document.createElement('div');e.className='a3-preview';p.prepend(e);function draw(){let s=state.settings;e.innerHTML=`<div class="editor-shell" style="padding:0"><div class="compact-context"><div class="a4-context-header"><span class="a4-group">${icon('folder')}<span>${esc(tr(s.ctxHeaderA4==='double'?'物质分组':'选择物质分组'))}${s.ctxHeaderA4==='double'?`<small>${esc(tr('未选择分组'))}</small>`:''}</span></span><span class="a4-detail">${esc(tr('详情'))} ›</span></div><div class="subchips"><span class="chip">＋ ${esc(tr('物质资料'))}</span></div><div class="context-summary">${[['进食','空腹','forkA3'],['地点','宿舍','placeA3'],['睡眠','6h','moon']].map(([a,b,i])=>`<button type="button" disabled class="context-chip58">${s.ctxIconsA3?icon(i):''}${esc(tr(a))} · <span>${esc(tr(b))}</span></button>`).join('')}</div><span class="chip symptom-btn32">${icon('file')} ${esc(tr('记录备注'))}</span></div></div>`}draw();p.addEventListener('input',draw);p.addEventListener('change',draw)}
function capsulePreviewA4(p){let e=document.createElement('div');e.className='a3-preview a4-sample';e.innerHTML=`<button type="button" class="mini-vital vital-unit36" disabled><span>${icon('heart')}<b>82</b><small>bpm</small></span></button><button type="button" class="usage-chip" disabled>${icon('flask')}<span class="usage-text"><strong>${esc(tr('物质资料'))}</strong><small>示例</small></span></button><button type="button" class="context-chip58" disabled>${esc(tr('睡眠'))} · 6h</button>`;p.prepend(e)}
function defsA4(ds){return ds.map(([k,l,t,m,v,u])=>[k,l,t,typeof t==='number'?m:undefined,u==='%'?'%':' px'])}
const iconPresetsA4=[['original','原版'],['dark','深色简约'],['glass','微玻璃'],['lavender','淡紫填充'],['light','浅色简约'],['mono','黑白单色']];
function iconPanelA4(panel){
 const grid=document.createElement('div'),themeGrid=document.createElement('div'),status=document.createElement('p'),follow=document.createElement('label');
 grid.className=themeGrid.className='a4-icon-grid';status.className='muted';
 status.textContent=tr('图标由系统启动器管理，切换后可能延迟刷新。');
 follow.className='pref32';follow.innerHTML=`<span>${esc(tr('应用图标跟随主题'))}</span><input type="checkbox" disabled>`;
 const followInput=follow.querySelector('input'),label=document.createElement('h3');label.textContent=tr('主题配套图标');
 const hint=document.createElement('p');hint.className='muted';hint.textContent=tr('自定义主题可手动选用任意图标。');
 panel.append(follow,grid,label,themeGrid,hint,status);
 let busy=false;
 const buttons=[];
 const refresh=()=>{for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.iconA4===launcherState67.icon));followInput.checked=launcherState67.follow;followInput.disabled=busy||!launcherState67.ready};
 const pick=async(id,followMode)=>{if(busy||!launcherState67.ready)return;busy=true;refresh();try{await setLauncher67(id,followMode);toast(tr('已应用图标'))}catch{toast(tr('图标切换失败'))}finally{busy=false;refresh()}};
 for(const [id,labelText] of [...iconPresetsA4,...Object.keys(themeNames).filter(k=>k!=='custom').map(k=>['theme_'+k,themeNames[k]])]){
  const glyph=launcherGlyphs16[id],button=document.createElement('button');if(!glyph)continue;
  button.type='button';button.dataset.iconA4=id;button.setAttribute('aria-pressed','false');
  const box=glyph.background?'18 18 72 72':'27 27 54 54';
  const bg=glyph.background?'<rect x="18" y="18" width="72" height="72" fill="'+glyph.background+'" stroke="none"/>':'';
  button.innerHTML='<span class="icon-preview-trial02b"><svg viewBox="'+box+'" aria-hidden="true">'+bg+'<path transform="'+glyph.transform+'" d="'+glyph.path+'" fill="none" stroke="'+glyph.stroke+'" stroke-width="'+glyph.width+'" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="icon-picked-trial02b" aria-hidden="true">'+icon('check')+'</span></span><span class="icon-label-trial02b">'+esc(tr(labelText))+'</span>';
  button.onclick=()=>pick(id,false);buttons.push(button);(id.startsWith('theme_')?themeGrid:grid).append(button);
 }
 followInput.onchange=()=>pick(followInput.checked?(themeLauncher67()||launcherState67.icon):launcherState67.icon,followInput.checked);
 panel.addEventListener('launcher67change',refresh);readLauncher67().then(refresh);refresh();
}

function makeIconGroup705(){
 const p=document.createElement('div');p.className='panel';iconPanelA4(p);
 sh55.querySelector('#settings-appearance').append(p);
 const nodes=[...p.children];nodes.forEach(n=>n.dataset.group55='iconsA4');
 return {sec:'appearance',id:'iconsA4',title:'应用图标',p,nodes,adv:[]};
}
function extendRows72(g,defs){let reset=g.p.querySelector('.card-reset47');for(let d of defsA4(defs)){let n=row54(g.p,d);n.dataset.group55=g.id;g.nodes.push(n)}if(reset){let b=reset.querySelector('button');b.dataset.resetCard47+=','+defs.map(x=>x[0]).join(',');g.p.append(reset)}}
const groupBeforeA4=setupGroups55;setupGroups55=function(){groupBeforeA4();addGroupA3('stamps','pickerA5','日期时间选择器',defsA4(a4Defs.picker),addPickerPreviewA4);addGroupA3('editor','pageA4','记录页面布局',defsA4(a4Defs.page));addGroupA3('editor','contextA4','资料卡片布局',defsA4(a4Defs.context),contextPreviewA4);addGroupA3('editor','capsuleDetailA4','胶囊精细外观',defsA4(a4Defs.capsule.filter(([k])=>!['noteinfoFontA4','noteinfoIconA4','noteinfoHeightA6'].includes(k))),capsulePreviewA4);for(let [id,defs] of [['rowlayoutA3',a4Defs.rows],['rowbarA3',a4Defs.bar]]){let g=groups55.find(x=>x.id===id);if(g)extendRows72(g,defs)}groups55.push(makeIconGroup705());wireNumbers49();wireControls54();enhanceSelects();bindResetsA3();};
// Make the selected option reflect native disabled state as well as text.
const syncBeforeA4=syncSelectLabel;syncSelectLabel=function(sel,b){syncBeforeA4(sel,b);b.disabled=sel.disabled};
// Nine categories, while retaining every original group ID, row DOM node, handler, and saved quick-link ID.

for(const [k,v] of Object.entries({'批量文本':['Bulk text','批次文字','一括テキスト'],'新名称':['New name','新名稱','新しい名前'],'暂无常用名称':['No frequent names','暫無常用名稱','よく使う名前がありません'],'名称已存在':['Name already exists','名稱已存在','名前は既にあります'],'最多保存 300 个名称':['Up to 300 names','最多儲存 300 個名稱','名前は最大300件です'],'日历与时间':['Calendar & time','日曆與時間','カレンダーと時刻'],'全部分类':['All categories','全部分類','すべての分類'],'记录卡片更多按钮':['Record card menu button','記錄卡片更多按鈕','記録カードのメニューボタン'],'方圆角':['Rounded square','圓角方形','角丸四角'],'圆形':['Circle','圓形','円形'],'无底板':['Plain','無底板','背景なし'],'独立一行':['Separate row','獨立一行','独立した行'],'紧凑同行':['Compact inline','緊湊同行','コンパクトな同一行'],'心率与体征':['Heart rate & vitals','心率與體徵','心拍数とバイタル'],'通用与关于':['General & about','一般與關於','一般とアプリ情報'],'主题、玻璃、导航、图标':['Theme, glass, navigation, icons','主題、玻璃、導覽、圖示','テーマ・ガラス・ナビ・アイコン'],'首页布局、多选、回收站':['Home, selection, trash','首頁佈局、多選、回收站','ホーム・複数選択・ゴミ箱'],'正文、资料、格式、工具栏':['Text, context, format, toolbar','正文、資料、格式、工具列','本文・資料・書式・ツールバー'],'日历、日期、时间戳':['Calendar, dates, timestamps','日曆、日期、時間戳','カレンダー・日付・時刻'],'设备、趋势、测量':['Device, trends, metrics','裝置、趨勢、測量','機器・トレンド・測定'],'动画、拖拽、快捷操作':['Animation, drag, shortcuts','動畫、拖曳、快捷操作','アニメーション・ドラッグ・操作'],'密码、锁定、加密':['Password, lock, encryption','密碼、鎖定、加密','パスワード・ロック・暗号化'],'导入、导出、文件管理':['Import, export, file management','匯入、匯出、檔案管理','インポート・エクスポート・ファイル管理'],'语言、配置、版本':['Language, settings, version','語言、設定、版本','言語・設定・バージョン'],'胶囊精细外观':['Detailed capsule appearance','膠囊精細外觀','カプセルの詳細な外観']})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
function categoryA4(g){return routes75.get(g.id)||oldCategoryA4(g.sec)}
function oldCategoryA4(k){return ({tools:'editor',measure:'bluetooth',stamps:'about'})[k]||k}
const openBeforeA4=openSettings55;openSettings55=function(sec,id='',target=null){let g=id&&groups55.find(x=>x.id===id);return openBeforeA4(g?.sec||oldCategoryA4(sec),id,target)};
function filterUIA5(){let box=field55?.closest('.searchbox'),old=sh55?.querySelector('.settings-filter58 input');if(!box||!old||sh55.querySelector('.a5-filter-button'))return;let row=sh55.querySelector('.settings-mode56');if(!row)return;row.classList.add('a6-mode-filter');let b=document.createElement('button');b.type='button';b.className='a5-filter-button secondary';b.title=tr('仅显示已修改项');b.setAttribute('aria-label',b.title);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';row.append(b);let chip=document.createElement('button');chip.type='button';chip.className='a5-filter-chip';chip.innerHTML=esc(tr('仅显示已修改项'))+' '+icon('x');row.after(chip);function sync(){b.setAttribute('aria-pressed',String(modified58));chip.hidden=!modified58;old.checked=modified58}b.onclick=()=>{old.checked=!modified58;old.dispatchEvent(new Event('change',{bubbles:true}));if(field55.value.trim())search55();sync()};chip.onclick=()=>{old.checked=false;old.dispatchEvent(new Event('change',{bubbles:true}));if(field55.value.trim())search55();sync()};sh55.addEventListener('click',()=>queueMicrotask(sync));sync()}
// Reuse the complete previously built settings page only on an unchanged return. Never reuse on explicit refresh, restore, lock or changed persisted data.
let settingsCacheA5=null,returningSettingsA5=false,revisionA5=0,reusedSettingsA5=false;
const writeBeforeA5=writeState58;writeState58=function(){return writeBeforeA5()};/* Fix 6: 不再因普通记录写入使设置缓存失效 */
function cacheKeyA5(){return JSON.stringify([state.settings,security21,state.groups,state.templates,quickData55,settingsQuery38,modified58,enabledOps63()])}
const navBeforeA5=go;go=function(v){if(view==='settings'&&v!=='settings'&&sh55?.isConnected&&!overlay.children.length&&!popup){/* go42 captures the position once before leaving. */settingsCacheA5={nodes:[...app.childNodes],key:cacheKeyA5(),state,root:overviewRoot56,detail:detail55,section:settingsAnchor,time:Date.now()}}let entering=v==='settings'&&view!=='settings';returningSettingsA5=entering;reusedSettingsA5=false;try{return navBeforeA5(v)}finally{returningSettingsA5=false;if(v==='settings')settingsCacheA5=null}};
/* Fix 6: 页面隐藏不再丢弃设置快照（复用前仍会比对 key，不会拿到陈旧配置）；锁屏仍清空。 */const lockCacheA5=lockStartup39;lockStartup39=function(...args){settingsCacheA5=null;return lockCacheA5(...args)};
const renderSettingsBeforeA4=renderSettings;renderSettings=function(){if(returningSettingsA5&&settingsCacheA5&&state.settings.rememberSettings42&&settingsCacheA5.state===state&&settingsCacheA5.key===cacheKeyA5()){let c=settingsCacheA5;reusedSettingsA5=true;app.replaceChildren(...c.nodes);overviewRoot56=c.root;detail55=c.detail;settingsAnchor=c.section;try{typeof paintBackupA7==='function'&&paintBackupA7()}catch(e){}return}settingsCacheA5=null;let wanted=detail55,sec=settingsAnchor,query=settingsQuery38;let ret=renderSettingsBeforeA4();if(!sh55)return ret;
 groups55.forEach(groupOptions75);let existing=[...sh55.querySelectorAll(':scope>.settings-section')],panels=new Map();for(let g of groups55){if(!panels.has(g.p))panels.set(g.p,[]);panels.get(g.p).push(g)}
 let next=new Map();for(let [k,title] of categoriesA4){let el=document.createElement('section');el.id='settings-'+k;el.className='settings-section';let h=document.createElement('div');h.className='settingsgroup';h.textContent=tr(title);el.append(h);next.set(k,el)}
 for(let [p,gs] of panels){let targets=new Set(gs.map(categoryA4));if(targets.size===1){let key=categoryA4(gs[0]);for(let g of gs)g.sec=key;(next.get(key)||next.get('about')).append(p);continue}let first=gs[0];for(let g of gs){let key=categoryA4(g),box=g===first?p:p.cloneNode(false);if(g!==first){box.removeAttribute('id');box.replaceChildren();for(let n of g.nodes)box.append(n)}g.p=box;g.sec=key;(next.get(key)||next.get('about')).append(box)} }
 // Retain any unclassified direct child (rare legacy notes); never discard a control silently.
 for(let old of existing){let dest=next.get(oldCategoryA4(old.id.slice(9)))||next.get('about');for(let n of [...old.children])if(!n.matches('.settingsgroup,.settings-list55'))dest.append(n);old.remove()}
 let anchor=sh55.querySelector(':scope>.settings-section');{let frag=document.createDocumentFragment();for(let el of next.values())frag.append(el);sh55.append(frag);}/* Fix 6: 分区一次性挂载 */
 categories56.splice(0,categories56.length,...categoriesA4);nav55.replaceChildren();for(let [key,title,desc,ic] of categoriesA4){let b=document.createElement('button');b.type='button';b.dataset.sectionNav=key;b.setAttribute('aria-label',tr(title));b.innerHTML=icon(ic)+esc(tr(title));nav55.append(b)}
 let selected=groups55.find(x=>x.id===wanted);detail55=selected?.id||'';settingsAnchor=selected?.sec||oldCategoryA4(sec);if(!next.has(settingsAnchor))settingsAnchor='appearance';layoutBackupA2();showSettings55();if(query){field55.value=query;search55()}markPrefs49();filterUIA5();return ret};
// In-app date/time picker: keep the original input and its value contract. The secondary dialog does not replace its parent modal.
let dateLayerA4=null;
function closeDateA4(){if(!dateLayerA4)return false;let d=dateLayerA4;dateLayerA4=null;d.layer.remove();if(d.button.isConnected)d.button.focus({preventScroll:true});return true}
function syncDateA4(input){let btn=input.parentElement?.querySelector('.a4-date-trigger');if(btn){let val=input.value?input.value.replace('T',' '):tr('请选择');if(btn.querySelector('span').textContent!==val)btn.querySelector('span').textContent=val;btn.disabled=input.disabled}}
function enhanceDatesA4(){for(let input of overlay.querySelectorAll('input[type=date],input[type=datetime-local],input[type=time]')){if(input.dataset.dateA4){syncDateA4(input);continue}input.dataset.dateA4='1';let wrap=document.createElement('div');wrap.className='a4-date-wrap';input.before(wrap);wrap.append(input);let b=document.createElement('button');b.type='button';b.className='a4-date-trigger secondary';b.innerHTML=icon('calendar')+'<span></span>'+icon('next');wrap.append(b);input.tabIndex=-1;input.setAttribute('aria-hidden','true');b.onclick=()=>openDateA4(input,b);input.addEventListener('input',()=>syncDateA4(input));input.addEventListener('change',()=>syncDateA4(input));syncDateA4(input)}}
function openDateA4(input,button){
 closeDateA4();
 if(!input.disabled)renderDateA4(input,button);
}
function addPickerPreviewA4(panel){
 const preview=document.createElement('div');
 preview.className='a4-date-demo';
 preview.setAttribute('aria-label',tr('预览'));
 const sample=document.createElement('input');
 sample.type='datetime-local';
 sample.value='2028-02-29T08:05';
 const draw=()=>renderDateA4(sample,null,preview);
 panel.append(preview);
 for(const field of panel.querySelectorAll('[data-pref49^=picker]')){
  field.addEventListener('input',draw);
  field.addEventListener('change',draw);
 }
 draw();
}
function renderDateA4(input,button,preview){let type=input.type,hasDate=type!=='time',hasTime=type!=='date',now=new Date(),initial=preview?.dataset.sampleDate||input.value||(type==='time'?localNow().split('T')[1]:type==='date'?day():localNow());let [d,t]=hasDate?initial.split('T'):['',initial],parts=d?.split('-').map(Number)||[],tp=t?.split(':').map(Number)||[];let year=parts[0]||now.getFullYear(),month=parts[1]||now.getMonth()+1,date=parts[2]||now.getDate(),hh=Number.isFinite(tp[0])?tp[0]:now.getHours(),mm=Number.isFinite(tp[1])?tp[1]:now.getMinutes(),ss=Number.isFinite(tp[2])?tp[2]:0;let seconds=hasTime&&(input.step==='1'||(t||'').split(':').length===3);
 let layer=document.createElement('div');layer.className='a4-date-layer';layer.dataset.pickerA5=state.settings.pickerStyleA5;layer.style.setProperty('--wheelRowA5',state.settings.pickerRowA5+'px');layer.innerHTML=preview?'<div class="a5-date-preview" aria-live="polite"></div><div class="a4-date-fields"></div><p role="status" hidden></p>':`<section class="modal a4-date-panel" role="dialog" aria-modal="true" aria-label="${esc(tr('选择日期与时间'))}"><div class="line"><h2>${esc(tr(hasDate&&hasTime?'日期时间':hasDate?'日期':'时间'))}</h2><button type="button" class="iconbtn" data-a4-date-close>${icon('x')}</button></div><div class="a5-date-preview" aria-live="polite"></div><div class="a4-date-fields"></div><p class="muted" role="status"></p><div class="modalrow"><button type="button" class="secondary" data-a4-date-now>${esc(tr('现在'))}</button>${!input.required?`<button type="button" class="secondary" data-a4-date-clear>${esc(tr('清空'))}</button>`:''}<button type="button" class="secondary" data-a4-date-close>${esc(tr('取消'))}</button><button type="button" class="primary" data-a4-date-ok>${esc(tr('确认'))}</button></div></section>`;
 if(preview){
  layer.className='a4-date-example';
  preview.replaceChildren(layer);
 }else{
  document.body.append(layer);
  dateLayerA4={layer,input,button};
 }
 let fields=layer.querySelector('.a4-date-fields'),error=layer.querySelector('[role=status]'),summary=layer.querySelector('.a5-date-preview');function summaryUpdate(){summary.hidden=!state.settings.pickerPreviewA5;summary.textContent=[hasDate?String(year).padStart(4,'0')+'-'+pad(month)+'-'+pad(date):'',hasTime?pad(hh)+':'+pad(mm)+(seconds?':'+pad(ss):''):''].filter(Boolean).join(' · ')};const maxDay=()=>{let y=Math.min(9999,Math.max(1,year));return month===2?(y%4===0&&(y%100!==0||y%400===0)?29:28):[4,6,9,11].includes(month)?30:31};function field(key,label,min,max,value,change){let l=document.createElement('label');l.className='a4-date-field';let caption=document.createElement('span');caption.textContent=tr(label);let row=document.createElement('div');let prev=document.createElement('button'),next=document.createElement('button'),n=document.createElement('input');for(let b of [prev,next]){b.type='button';b.className='secondary compact'}prev.textContent='−';next.textContent='+';n.type='number';n.inputMode='numeric';n.min=min;n.max=max;const format=v=>String(v).padStart(key==='year'?4:2,'0');n.value=format(value);n.dataset.partA4=key;n.setAttribute('aria-label',tr(label));function set(v){if(!Number.isFinite(v))return;v=Math.max(+n.min,Math.min(+n.max,Math.trunc(v)));n.value=format(v);change(v);if(preview)preview.dataset.sampleDate=valueA4();error.textContent='';summaryUpdate();n.dispatchEvent(new Event('a5wheelrefresh'))}prev.onclick=()=>set(+n.value-1);next.onclick=()=>set(+n.value+1);n.onchange=()=>set(+n.value);row.append(prev,n,next);if(state.settings.pickerStyleA5==='arrows'){row.className='a5-arrows';prev.textContent='⌄';next.textContent='⌃';row.replaceChildren(next,n,prev)}else if(state.settings.pickerStyleA5==='wheel'){row.className='a5-wheel';const count=Number(state.settings.pickerRowsA5),half=(count-1)/2;row.style.height=`calc(var(--wheelRowA5) * ${count})`;let track=document.createElement('div');track.className='a5-wheel-track';let nodes=[];const norm=v=>key==='year'?Math.max(+n.min,Math.min(+n.max,v)):+n.min+((v-+n.min)%(+n.max-+n.min+1)+(+n.max-+n.min+1))%(+n.max-+n.min+1);for(let i=-half-1;i<=half+1;i++){if(i===0){track.append(n);continue}let b=document.createElement('button');b.type='button';b.className='a5-wheel-value';b.dataset.delta=i;b.tabIndex=-1;b.onclick=()=>{if(!moved)set(norm(+n.value+i))};nodes.push(b);track.append(b)}row.replaceChildren(track);let offset=0,gesture=null,moved=false,raf=0;function paint(){for(let b of nodes){let i=+b.dataset.delta,v=+n.value+i;b.textContent=key==='year'&&(v<+n.min||v>+n.max)?'':String(norm(v)).padStart(key==='year'?4:2,'0')}track.style.transform=`translateY(${offset}px)`}function step(d){let old=+n.value;set(norm(old+d));if(+n.value!==old&&state.settings.pickerHapticA5&&navigator.vibrate)navigator.vibrate(5)}function moveBy(y){offset+=y;let h=state.settings.pickerRowA5;while(offset>=h){offset-=h;step(-1)}while(offset<=-h){offset+=h;step(1)}paint()}function snap(){let h=state.settings.pickerRowA5;if(Math.abs(offset)>=h/2)step(offset>0?-1:1);offset=0;paint()}function stop(){cancelAnimationFrame(raf);raf=0}row.addEventListener('wheel',e=>{e.preventDefault();stop();moveBy(-Math.sign(e.deltaY)*state.settings.pickerRowA5);snap()},{passive:false});row.addEventListener('pointerdown',e=>{if(e.button!==0)return;stop();moved=false;gesture={id:e.pointerId,start:e.clientY,last:e.clientY,at:performance.now(),v:0}});row.addEventListener('pointermove',e=>{let g=gesture;if(!g||e.pointerId!==g.id)return;let dy=e.clientY-g.last,t=performance.now();if(!moved&&Math.abs(e.clientY-g.start)>6){moved=true;row.setPointerCapture(e.pointerId);if(document.activeElement===n)n.blur()}if(moved){e.preventDefault();g.v=dy/(scale52(row)||1)/Math.max(12,t-g.at);moveBy(dy/(scale52(row)||1))}g.last=e.clientY;g.at=t});function finish(e){let g=gesture;if(!g||e.pointerId!==g.id)return;gesture=null;if(!moved)return;let velocity=e.type==='pointercancel'||performance.now()-g.at>100?0:Math.max(-1.2,Math.min(1.2,g.v)),last=performance.now();function inertia(t){if(!row.isConnected)return;let dt=Math.min(32,t-last);last=t;velocity*=Math.pow(.88,dt/16);moveBy(velocity*dt);if(Math.abs(velocity)>.04)raf=requestAnimationFrame(inertia);else snap()}if(Math.abs(velocity)>.12)raf=requestAnimationFrame(inertia);else snap();setTimeout(()=>moved=false,0)}row.addEventListener('pointerup',finish);row.addEventListener('pointercancel',finish);n.addEventListener('a5wheelrefresh',paint);paint()}l.append(caption,row);fields.append(l);return n}function clampDay(){date=Math.min(date,maxDay());let f=fields.querySelector('[data-part-a4=day]');if(f){f.max=maxDay();f.value=pad(date);f.dispatchEvent(new Event('a5wheelrefresh'))}}function draw(){fields.replaceChildren();if(hasDate){field('year','年',1,9999,year,v=>{year=v;clampDay()});field('month','月',1,12,month,v=>{month=v;clampDay()});field('day','日',1,maxDay(),date,v=>date=v)}if(hasTime){field('hour','时',0,23,hh,v=>hh=v);field('minute','分',0,59,mm,v=>mm=v);if(seconds)field('second','秒',0,59,ss,v=>ss=v)}summaryUpdate()}
 function valueA4(){
  const dt=String(year).padStart(4,'0')+'-'+pad(month)+'-'+pad(date);
  const tm=pad(hh)+':'+pad(mm)+(seconds?':'+pad(ss):'');
  return type==='date'?dt:type==='time'?tm:dt+'T'+tm;
 }
 draw();
 if(preview)return;
 function commit(value){if(!input.isConnected){closeDateA4();return}let old=input.value;input.value=value;if((value&&input.value==='')||!input.validity.valid){input.value=old;error.textContent=tr('日期或时间超出允许范围');return}input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));closeDateA4()}layer.querySelectorAll('[data-a4-date-close]').forEach(b=>b.onclick=closeDateA4);layer.querySelector('[data-a4-date-now]').onclick=()=>{let n=new Date();year=n.getFullYear();month=n.getMonth()+1;date=n.getDate();hh=n.getHours();mm=n.getMinutes();ss=n.getSeconds();draw()};let clear=layer.querySelector('[data-a4-date-clear]');if(clear)clear.onclick=()=>commit('');layer.querySelector('[data-a4-date-ok]').onclick=()=>{document.activeElement?.blur();commit(valueA4())};layer.addEventListener('click',e=>{if(e.target===layer)closeDateA4()});layer.querySelector('[data-a4-date-close]').focus({preventScroll:true})}
dateObs21.disconnect();new MutationObserver(()=>{enhanceDatesA4();if(dateLayerA4&&!dateLayerA4.input.isConnected)closeDateA4()}).observe(overlay,{childList:true,subtree:true});
const closeBeforeA4=closeModal;closeModal=function(...args){if(dateLayerA4)closeDateA4();return closeBeforeA4(...args)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dateLayerA4){e.preventDefault();e.stopImmediatePropagation();closeDateA4()}},true);
cssA4.textContent+=`.a4-date-wrap{min-width:0;flex:1}.a4-date-wrap>input{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important}.a4-date-trigger{width:100%;display:flex;align-items:center;gap:8px;justify-content:space-between;text-align:start;min-height:40px}.a4-date-trigger span{flex:1;min-width:0;overflow-wrap:anywhere}.a4-date-trigger svg{width:16px;height:16px;flex:none}.a4-date-layer{position:fixed;inset:0;z-index:2147482000;background:#0007;display:flex;align-items:center;justify-content:center;padding:calc(var(--safeTopA2) + 12px) 12px calc(var(--safeBottomA2) + 12px);box-sizing:border-box}.a4-date-panel{width:min(100%,390px);max-height:100%;overflow:auto}.a4-date-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px}.a4-date-field>span{display:block;color:var(--muted);font-size:.8em;margin-bottom:4px}.a4-date-field>div{display:flex;align-items:center;gap:2px}.a4-date-field input{width:100%;min-width:0;text-align:center;padding:5px 2px}.a4-date-field button{padding:4px;min-width:22px}.a4-date-panel .modalrow{flex-wrap:wrap;gap:6px}.a4-date-panel .modalrow button{min-width:0;padding:9px 10px}.a4-date-panel [data-a4-date-now],.a4-date-panel [data-a4-date-clear]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;color:var(--muted)}.a4-date-panel [data-a4-date-now]{color:var(--accent)}.a5-date-preview{text-align:center;color:var(--accent);font-variant-numeric:tabular-nums;padding:6px 0}.a5-date-preview[hidden]{display:none!important}.a4-date-demo{margin-block:10px 5px;padding:8px;min-width:0;border:1px solid var(--border);border-radius:12px}.a4-date-demo .a4-date-fields{grid-template-columns:repeat(auto-fit,minmax(min(100%,74px),1fr))!important}.a4-date-fields{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px 6px}.a4-date-field>span{text-align:center}.a4-date-field>.a5-arrows{flex-direction:column}.a5-arrows button{width:100%;min-height:30px}.a5-wheel{position:relative;display:block!important;overflow:hidden;touch-action:none;user-select:none;border-radius:10px;background:transparent!important;mask-image:linear-gradient(transparent,#000 20%,#000 80%,transparent)}.a5-wheel::before{content:'';position:absolute;inset-inline:1px;height:var(--wheelRowA5);top:50%;transform:translateY(-50%);border-radius:9px;background:var(--soft);pointer-events:none}.a5-wheel-track{position:absolute;inset-inline:0;top:calc(-1 * var(--wheelRowA5));display:flex;flex-direction:column;align-items:stretch;gap:0;will-change:transform}.a5-wheel-track>button,.a5-wheel-track>input{width:100%;height:var(--wheelRowA5)!important;min-height:var(--wheelRowA5)!important;flex:0 0 var(--wheelRowA5);padding:0!important;text-align:center;font-variant-numeric:tabular-nums;line-height:1;border:0!important;background:transparent!important;box-shadow:none!important}.a5-wheel-track>button{color:var(--muted);font-size:.88em}.a5-wheel-track>input{color:var(--accent);font-size:1.05em;appearance:textfield;-moz-appearance:textfield}.a5-wheel-track>input::-webkit-inner-spin-button,.a5-wheel-track>input::-webkit-outer-spin-button{appearance:none;margin:0}:is(.a4-date-layer,.a4-date-example)[data-picker-a5=plus] .a4-date-field>div{flex-wrap:wrap;justify-content:center}:is(.a4-date-layer,.a4-date-example)[data-picker-a5=plus] .a4-date-field input{flex:1 1 45px}:is(.a4-date-layer,.a4-date-example)[data-picker-a5=plus] .a4-date-field button{flex:0 0 22px}`;
for(const [k,v] of Object.entries({'选择日期与时间':['Choose date and time','選擇日期與時間','日付と時刻を選択'],'日期或时间超出允许范围':['Date or time outside allowed range','日期或時間超出允許範圍','日付または時刻が範囲外です'],'年':['Year','年','年'],'月':['Month','月','月'],'日':['Day','日','日'],'时':['Hour','時','時'],'分':['Minute','分','分'],'秒':['Second','秒','秒']})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
app.addEventListener('click',()=>queueMicrotask(()=>{if(overlay.children.length)enhanceDatesA4()}),true);overlay.addEventListener('click',()=>queueMicrotask(enhanceDatesA4),true);
cssA4.textContent+=`.mj-locked252 .a4-date-layer,.mj-background252 .a4-date-layer{visibility:hidden!important}`;
// Read-only integrity check, never writes or restores any data. Historical passwords are not replaced by the current password.
const backupButtonsBeforeA4=backupButtonsA3;backupButtonsA3=function(restore,...args){let check=restore.replace(':restore:',':checkA4:');return backupButtonsBeforeA4(restore,...args).replace('</summary>','</summary><button class="menuitem" data-act="'+esc(check)+'">'+icon('check')+' '+esc(tr('检查完整性'))+'</button>')};
async function checkBackupA4(a){let [kind,,id]=a.split(':'),root=overlay.querySelector('.modal');try{const source=await readCopy65(kind==='folderA2'?'folder':'local',id),raw=source.raw;if(!raw)throw Error('missing');if(root&&!root.isConnected||startupLocked39)return;let finish=async(info,guard)=>{await source.check();guard?.();if(!info.full)throw Error('not full');if(startupLocked39||document.hidden)return;toast(tr(info.verified?'完整性校验通过':'旧版备份结构有效（无校验和）'))};if(raw.format==='MomentJournalEncrypted'){backupPassword63('BACKUP_CHECK','检查完整性',raw,async(info,guard)=>{await finish(info,guard);guard();if(!startupLocked39)closeModal()})}else await finish(await mj22Decode(raw))}catch{toast(tr('校验失败，原备份未修改'))}}
const backupActionsBeforeA4=extraActions;extraActions=function(a){if(/^(folderA2|mj25local):checkA4:/.test(a)){checkBackupA4(a);return true}return backupActionsBeforeA4(a)};
for(const [k,v] of Object.entries({'检查完整性':['Check integrity','檢查完整性','整合性を確認'],'完整性校验通过':['Integrity check passed','完整性校驗通過','整合性の確認に成功'],'旧版备份结构有效（无校验和）':['Legacy structure valid (no checksum)','舊版備份結構有效（無校驗和）','旧形式の構造は有効（チェックサムなし）'],'校验失败，原备份未修改':['Check failed; backup unchanged','校驗失敗，原備份未修改','確認失敗。バックアップは変更されていません']})){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}

/* Alpha 6: shared visual rules, registered controls and targeted previews. No schema or encryption format changes. */
const a6Css=document.createElement('style');a6Css.textContent=`
:root .a6-mode-filter{display:flex!important;align-items:center;gap:8px;min-width:0}.a6-mode-filter>.a5-filter-button{align-self:stretch;min-height:40px;flex:0 0 42px}.a6-mode-filter>.select-wrap{min-width:0}
:root .a5-titlewords{display:inline!important;white-space:normal!important;overflow-wrap:anywhere}
:root .settings-detail55 h3[role=button]{cursor:pointer;min-height:32px;display:flex;align-items:center}
:root .grip-dots33{grid-template-columns:repeat(var(--gripColsA3,2),var(--gripSizeA6,4px))!important;gap:var(--gripGapA6,2px)!important;opacity:var(--gripAlphaA6,100%)}:root .grip-dots33 i{width:var(--gripSizeA6,4px)!important;height:var(--gripSizeA6,4px)!important}
:root .row-head32{gap:var(--gripNumberGapA6,8px)!important;align-items:center}
:root :is(.editor-shell,.a6-preview) .row-head32>.grip32{margin-inline-start:clamp(max(-12px,calc(3px - var(--rowPaddingA3,10px))),var(--gripOffsetA6,0px),12px)}
:root[data-row-divider-a3=true] .journal-line:has(+.journal-line)::after{content:'';position:absolute;pointer-events:none;left:var(--dividerInsetA6,12px);right:var(--dividerInsetA6,12px);bottom:calc(-1px - (var(--rowGapA3,6px) + var(--row-gap49,2px) + var(--dividerWidthA6,1px)) / 2);height:0;border-top:var(--dividerWidthA6,1px) solid color-mix(in srgb,var(--dividerColorA7,var(--fg)) var(--dividerAlphaA6,12%),transparent)}
:root[data-divider-style-a6=full] .journal-line::after{left:0!important;right:0!important}:root[data-divider-style-a6=short] .journal-line::after{left:36%!important;right:36%!important}:root[data-divider-style-a6=dash] .journal-line::after{border-top-style:dashed!important}
:root .editor-shell .selection-bar34{width:calc(100% - var(--rowBarMarginA3)*2)!important;max-width:calc(100% - var(--rowBarMarginA3)*2)!important;margin-inline:auto!important;left:auto!important;right:auto!important;translate:clamp(calc(-1 * var(--rowBarMarginA3)),var(--rowBarXA6),var(--rowBarMarginA3)) 0;box-sizing:border-box; background:color-mix(in srgb,var(--surface) var(--rowBarAlphaA6),transparent)!important}
:root .scrolltop35{width:max(48px,var(--topSizeA6))!important;height:max(48px,var(--topSizeA6))!important;right:max(var(--topRightA6),calc((100% - 850px)/2 + var(--topRightA6)),env(safe-area-inset-right))!important;padding:0!important}:root .scrolltop35>span{width:var(--topSizeA6)!important;height:var(--topSizeA6)!important;opacity:var(--topAlphaA6)}:root .scrolltop35 svg{width:var(--topIconA6)!important;height:var(--topIconA6)!important}
:root[data-ctx-detail-a4=arrow] .a4-detail .disclosure-label>span{display:none}:root[data-ctx-detail-a4=arrow] .a4-detail{background:transparent!important;border-color:transparent!important;box-shadow:none!important}
:root[data-ctx-note-a3=row] .symptom-btn32{display:flex!important;justify-content:flex-start!important;text-align:start!important;gap:8px;width:100%;min-height:var(--ctxNoteHeightA6);font-size:var(--ctxNoteFontA6)!important}:root[data-ctx-note-a3=row] .symptom-btn32 svg{width:var(--ctxNoteIconA6);height:var(--ctxNoteIconA6)}:root[data-ctx-note-a3=row] .symptom-btn32 svg:last-child:not(:first-child){margin-inline-start:auto}:root[data-ctx-note-line-a6=false] .symptom-btn32{border-top-color:transparent!important}
:root .calendar.compact58{gap:var(--cal-gap54,4px)!important;margin-block:5px!important}
.calendar-records32:has(.calendar.compact58)>.calendar-record-heading{margin-block:9px 3px}
.calendar-records32:has(.calendar.compact58)>.list>.daylabel:first-child{margin-block:3px 1px}
.calendar-records32:has(.calendar.compact58)>.list:has(>.daylabel:first-child)>article:nth-child(2){margin-top:-3px}:root .calendar.compact58 .calcell{min-height:36px!important;aspect-ratio:auto!important;padding:2px!important}:root .calendar.compact58+.stats{gap:5px!important;margin:4px 0!important}:root .calendar.compact58+.stats .stat{padding:5px 8px!important}:root .panel:has(>.calendar.compact58){padding-block:10px!important}:root .panel:has(>.calendar.compact58)>.line{margin-block:4px!important}
.a6-preview-title{font-size:.8em;color:var(--muted);margin-bottom:6px}.a6-preview{margin:8px 0;padding:8px;border:1px solid var(--border);border-radius:12px;min-width:0;contain:layout paint}.a6-preview .editor-shell{padding:0!important;min-height:0!important;margin:0!important;max-width:none!important}.a6-preview .line-editor{margin:0!important}.a6-preview .journal-line{overflow:hidden}:root .a6-preview .editor-shell .selection-bar34{position:absolute!important;bottom:var(--rowBarOffsetA3)!important;left:var(--rowBarMarginA3)!important;right:auto!important;margin:0!important;z-index:2}.a6-preview .a6-bar-viewport{height:310px;position:relative;overflow:hidden;border:1px solid var(--border);border-radius:12px;background:var(--bg);padding:8px}.a6-preview .selection-actions34 button{pointer-events:none}.a6-preview .selection-actions34{overflow:visible}.a6-preview .a6-sample-row{padding:12px;border:1px solid var(--border);border-radius:8px;margin:6px 0}.a6-preview .a6-sample-row:first-child{background:var(--soft);border-color:var(--accent)}.a6-preview .a6-bar-viewport .editor-shell{position:static!important}.a6-preview .selection-bar34{width:calc(100% - var(--rowBarMarginA3)*2)!important}
.a6-tabs{display:flex;overflow-x:auto;gap:6px;margin:6px 0;scrollbar-width:none}.a6-tabs button{flex:none;white-space:nowrap;padding:7px 10px;border-radius:10px;color:var(--muted)}.a6-tabs button[aria-selected=true]{background:var(--soft);color:var(--accent)}.a6-capsule-hidden{display:none!important}.a6-preview .mini-vital:disabled,.a6-preview button:disabled{opacity:1!important}
@media(max-width:340px){.a6-mode-filter{flex-wrap:wrap}.a6-mode-filter>label{flex-basis:100%}:root .pref32:has(>input[type=range]){flex-wrap:wrap}:root .pref32:has(>input[type=range])>span:first-child{flex-basis:100%;max-width:100%}}
`;for(let [k,sel] of [['subinfo','.compact-context .subchips .chip'],['noteinfo','.compact-context .symptom-btn32']]){a6Css.textContent+=`:root .editor-shell ${sel}{font-size:var(--${k}FontA4)!important;padding-inline:var(--${k}PadA4)!important;min-height:var(--${k}HeightA6)!important;border-radius:var(--${k}RadiusA4)!important;border-width:var(--${k}BorderA5)!important}:root .editor-shell ${sel} svg{width:var(--${k}IconA4);height:var(--${k}IconA4)}:root[data-${k}-style-a6=plain] .editor-shell ${sel},:root[data-${k}-style-a6=outline] .editor-shell ${sel}{background:transparent!important;box-shadow:none!important;backdrop-filter:none!important}:root[data-${k}-style-a6=plain] .editor-shell ${sel}{border-color:transparent!important}:root[data-${k}-style-a6=outline] .editor-shell ${sel}{border-color:var(--border)!important}:root[data-${k}-style-a6=fill] .editor-shell ${sel}{background:color-mix(in srgb,var(--soft) var(--${k}AlphaA5),transparent)!important}:root[data-${k}-style-a6=glass] .editor-shell ${sel}{background:color-mix(in srgb,var(--surface2) var(--${k}AlphaA5),transparent)!important;backdrop-filter:var(--glass-frost45);-webkit-backdrop-filter:var(--glass-frost45)}`}
document.head.append(a6Css);
const varsBeforeA6=varsA4;varsA4=function(){varsBeforeA6();let s=state.settings,r=document.documentElement;for(let k of ['dividerStyle','ctxNoteLine','unifiedLine'])r.dataset[k+'A6']=String(s[k+'A6']);for(let k of ['subinfo','noteinfo'])r.dataset[k+'StyleA6']=s[k+'StyleA4']};
// Scope the real card generator to static sample data. Remove all real action targets and editing access.
function sampleA6(){return {id:'a6-preview',group:tr('示例分组'),substances:[{id:'s',name:tr('示例物质')}],context:{food:'空腹',place:'宿舍',sleep:'6h'},body:'',vitals:[{id:'v',line:0,at:'2026-12-08T22:55:00',hrLow:82,hrHigh:82,spo2:98}],usages:[{id:'u',line:0,name:tr('示例物质')}],tags:[],date:'2026-12-08'}}
function inertSampleA6(e){for(let x of e.querySelectorAll('[data-act],[data-rowop34],[data-rowdone34],input,textarea,[contenteditable],button')){x.removeAttribute('data-act');x.removeAttribute('data-rowop34');x.removeAttribute('data-rowdone34');x.removeAttribute('contenteditable');x.tabIndex=-1;if(x.matches('input,textarea'))x.readOnly=true}e.inert=true}
function noteArrowA6(root){let b=root?.querySelector('.symptom-btn32');if(b&&state.settings.ctxNoteA3==='row'&&!b.querySelector('.a6-note-arrow')){let x=document.createElement('span');x.className='a6-note-arrow';x.style.marginInlineStart='auto';x.innerHTML=icon('next');b.append(x)}}
function contextSampleA6(e){let h=compactContext(e);return h.replace(/<\/section>$/,`<button class="chip symptom-btn32 note-filled122 note-${noteStyle123()}123">${noteMarkup123(tr('记录备注'))}</button></section>`)}
const editorBeforeNoteA6=editor;editor=function(){let r=editorBeforeNoteA6();noteArrowA6(app);return r};
function drawContextA6(el){let old=contextOpen;try{contextOpen=!!state.settings.ctxStartA5;el.innerHTML=`<div class="editor-shell">${contextSampleA6(sampleA6())}</div>`;noteArrowA6(el);arrangeNote125(el.querySelector(".compact-context"));inertSampleA6(el)}finally{contextOpen=old}}
function drawRowsA6(el){let e=sampleA6(),old=preview;try{preview=true;el.innerHTML=`<div class="editor-shell"><div class="line-editor">${[tr('记录当前状态与感受，示例文字自动换行。'),tr('记录后续变化。'),''].map((t,i)=>rowHtml(e,t,i)).join('')}</div></div>`;inertSampleA6(el)}finally{preview=old}}
function drawBarA6(el){let s=state.settings,keys=s.rowOrderA3.filter(k=>s.rowShownA3.includes(k));el.innerHTML=`<div class="a6-bar-viewport"><div class="editor-shell">${[1,2,3].map(n=>`<div class="a6-sample-row">${n} · 22:5${n}<br>${esc(tr('正文'))}</div>`).join('')}<div class="selection-bar34"><div class="selection-top34"><span>${esc(tr('已选'))} 1</span><button>${esc(tr('完成'))}</button></div><div class="selection-actions34" data-label="${s.rowBarLabelA3}">${keys.map(rowBtnA3).join('')}${keys.length<6?`<button>${icon('more')}<span>${esc(tr('更多'))}</span></button>`:''}${[['up','上移'],['down','下移']].map(([i,l])=>`<button>${icon(i)}<span>${esc(tr(l))}</span></button>`).join('')}</div></div></div></div>`;inertSampleA6(el)}
function drawCapsuleA6(el,type){let e=sampleA6(),h=type==='vital'?`<div class="line-chips">${miniVitals(e.vitals[0])}</div>`:type==='usage'?`<div class="usage-chips">${usageChip(e.usages[0])}</div>`:contextSampleA6(e);el.innerHTML=`<div class="editor-shell">${h}</div>`;if(['context','subinfo','noteinfo'].includes(type)){let card=el.querySelector('.compact-context');if(card){let selector=type==='context'?'.context-summary':type==='subinfo'?'.subchips':'.symptom-btn32';let target=card.querySelector(selector);if(target)card.replaceChildren(target)}}noteArrowA6(el);arrangeNote125(el.querySelector(".compact-context"));inertSampleA6(el)}
let previewFrameA6=0;function updatePreviewsA6(){if(previewFrameA6)return;previewFrameA6=requestAnimationFrame(()=>{previewFrameA6=0;if(view!=='settings'||!sh55?.isConnected)return;const candidates=state.settings.settingsMode56!=='classic'&&!settingsQuery38.trim()&&!modified58?groups55.filter(g=>g.id===detail55&&g.sec===settingsAnchor):groups55;for(let g of candidates){let e=g.p.querySelector(':scope>.a6-preview');if(!e||!e.getClientRects().length)continue;let f=e.querySelector('.a6-preview-body');if(!f)continue;let sig=JSON.stringify([state.settings,e.dataset.tab]);if(f._sig===sig)continue;f._sig=sig;if(g.id==='rowlayoutA3')drawRowsA6(f);else if(g.id==='rowbarA3')drawBarA6(f);else if(g.id==='contextA4')drawContextA6(f);else if(g.id==='capsuleDetailA4')drawCapsuleA6(f,e.dataset.tab||'vital');else if(g.id==='scrolltopA6'){f.innerHTML=`<div style="height:132px;position:relative;background:var(--bg);border-radius:10px"><button class="scrolltop35 visible37" style="position:absolute;bottom:var(--topBottomA7,12px)"><span>${icon('up')}</span></button></div>`;inertSampleA6(f)}}})}
function installPreviewA6(g){if(!g||g.p.querySelector(':scope>.a6-preview'))return;let old=g.p.querySelector(':scope>.a3-preview');if(old){g.nodes=g.nodes.filter(n=>n!==old);old.remove()}let e=document.createElement('section');e.className='a6-preview';e.dataset.group55=g.id;e.innerHTML=`<div class="a6-preview-title">${esc(tr('实时预览'))}</div><div class="a6-preview-body"></div>`;g.p.prepend(e);g.nodes.unshift(e)}
function capsuleTabsA6(g){if(!g||g.p.querySelector('.a6-tabs'))return;let tabs=document.createElement('div');tabs.className='a6-tabs';tabs.dataset.group55=g.id;let choices=[['vital','体征'],['usage','物质'],['subinfo','物质资料'],['context','状态资料'],['noteinfo','备注']];let e=g.p.querySelector('.a6-preview');e.before(tabs);g.nodes.unshift(tabs);function choose(k){e.dataset.tab=k;for(let b of tabs.children)b.setAttribute('aria-selected',String(b.dataset.tab===k));for(let n of g.nodes){let x=n.querySelector?.('[data-pref49]');if(!x)continue;let key=x.dataset.pref49;n.classList.toggle('a6-capsule-hidden',!key.startsWith(k));let words=n.querySelector('.a5-titlewords')||n.querySelector(':scope>span:first-child');if(words&&!words.dataset.shortA6){let full=words.textContent,def=a4Defs.capsule.find(d=>d[0]===key);if(def){n.dataset.fullLabelA6=def[1];let title=choices.find(([p])=>key.startsWith(p))?.[1];if(key.startsWith('context'))title='资料';if(title&&def[1].startsWith(title+'胶囊')){let short=def[1].slice((title+'胶囊').length);words.dataset.shortA6='1';words.textContent=short;n.setAttribute('aria-label',full);x.setAttribute('aria-label',full)}}}}updatePreviewsA6()};for(let [k,t] of choices){let b=document.createElement('button');b.type='button';b.dataset.tab=k;b.textContent=tr(t);b.onclick=()=>choose(k);tabs.append(b)}g.chooseA6=choose;choose('vital')}
function extendGroupA6(id,ds){let g=groups55.find(x=>x.id===id);if(!g)return;let foot=g.p.querySelector(':scope>.card-reset47'),keys=[];for(let d of defsA4(ds)){let n=row54(g.p,d);n.dataset.group55=id;g.nodes.push(n);keys.push(d[0])}if(foot){let b=foot.querySelector('button');b.dataset.resetCard47+=','+keys.join(',');g.p.append(foot)}}
const groupsBeforeA6=setupGroups55;setupGroups55=function(){groupsBeforeA6();let d=a4Defs.more;extendGroupA6('homeMulti57',d.filter(x=>x[0]==='batchXA6'));extendGroupA6('editing',d.filter(x=>x[0].startsWith('editor')));let work=groups55.find(g=>g.p.querySelector('.workspace-preview49'));if(work)extendGroupA6(work.id,d.filter(x=>x[0]==='unifiedLineA6'));addGroupA3('appearance','scrolltopA6','返回顶部按钮',defsA4(d.filter(x=>x[0].startsWith('top')&&!['topRightA6','topBottomA7'].includes(x[0]))));for(let id of ['rowlayoutA3','rowbarA3','contextA4','capsuleDetailA4','scrolltopA6'])installPreviewA6(groups55.find(g=>g.id===id));capsuleTabsA6(groups55.find(g=>g.id==='capsuleDetailA4'));wireNumbers49();wireControls54();enhanceSelects();bindResetsA3()};
// Category title is a back target, not the independent star. Search jumps activate the matching capsule tab.
const showBeforeA6=showSettings55;showSettings55=function(){let out=showBeforeA6();let h=back55?.querySelector('h3'),b=back55?.querySelector('button:not(.star55)');if(h&&b){h.setAttribute('role','button');h.tabIndex=0;h.onclick=()=>b.click();h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}}}updatePreviewsA6();return out};
const openBeforeA6=openSettings55;openSettings55=function(sec,id='',target=null){let g=groups55.find(x=>x.id===id);if(g?.chooseA6&&target){let x=target.querySelector?.('[data-pref49]')||target.closest?.('.pref32')?.querySelector('[data-pref49]'),k=x?.dataset.pref49;if(k){let t=['subinfo','noteinfo','context','vital','usage'].find(v=>k.startsWith(v));if(t)g.chooseA6(t)}}return openBeforeA6(sec,id,target)};
app.addEventListener('input',updatePreviewsA6);app.addEventListener('change',updatePreviewsA6);app.addEventListener('click',()=>queueMicrotask(updatePreviewsA6));
// Alpha 7 Fix: native layout observation is the sole source of residual inset updates.
// Do not query/refresh native windows from WebView resize, focus or visualViewport events.
// Explicit opt-in, password fallback. This does NOT unlock password-derived backup keys.
let sensitiveBusyA6=false;async function sensitiveNativeA6(enroll=false){let ns=window.MJSecurityNative;if(!ns||sensitiveBusyA6||document.hidden||startupLocked39)return false;sensitiveBusyA6=true;try{let a=await ns.available({weak:false});if(!a.available)return false;let r=await ns.authenticate({sensitive:true,enroll,weak:false,title:tr('验证身份'),subtitle:tr('验证身份以继续'),cancel:tr('使用应用密码')});return r?.verified===true&&r?.sensitive===true}catch{return false}finally{sensitiveBusyA6=false}}
function eligibleSensitiveA6(){return !!(security21.verifier&&security21.appLock39&&security21.bio252&&security21.bioSensitiveA6&&!security21.bioWeakA2&&window.MJSecurityNative)}
const toggleBeforeA6=mj23Toggle;mj23Toggle=function(key,input){if(key==='appLock39'&&input.checked===false&&security21.appLock39&&eligibleSensitiveA6()){input.checked=true;identityDialogA6('验证安全密码','关闭应用锁不会更改备份加密设置。已有加密备份仍需原密码。',async root=>{let next={...security21,appLock39:false,bioSensitiveA6:false,bioPreferA6:false,bio252:false,background252:false};mj23CommitSecurity(next);if(root.isConnected)closeModal();rerenderSettings()});return}return toggleBeforeA6(key,input)};
const commitBeforeA6=mj23CommitSecurity;mj23CommitSecurity=function(next,...args){if(next.verifier!==security21.verifier||!next.appLock39||next.bio252===false||next.bioWeakA2===true)next={...next,bioSensitiveA6:false,bioPreferA6:false};if(window.MJVault72&&(!next.bioSensitiveA6||next.salt!==security21.salt||next.verifier!==security21.verifier)){next={...next,vaultId72:null};revokeVault72()}const id=security21.vaultId72,result=commitBeforeA6(next,...args);if(id&&!security21.vaultId72)retire72(id);return result};

/* Alpha 7 device-recovery controls and additional layout options. */
const a7Style=document.createElement('style');a7Style.textContent=`
.a7-backup-hidden{display:none!important}#backupResultsA7{white-space:pre-line}#backupUnifiedStatusA7 .compact{margin:3px 4px 3px 0}
#settings-data .backup-page17{display:grid;gap:10px;min-width:0;padding:0;border:0;background:none;box-shadow:none}
#settings-data .backup-page17[data-hide55]{display:none}
.backup-card17{display:grid;gap:7px;min-width:0;margin:0}
.backup-card17>.backup-title17{display:flex;align-items:center;gap:8px;margin:0;color:var(--fg)}
.backup-card17>.backup-title17:first-child>svg,.backup-card17 .backup-action17 svg{color:var(--accent);width:19px;height:19px;flex:none}
.backup-title17>span{min-width:0;overflow-wrap:anywhere}
.backup-title17>small{background:var(--soft);color:var(--accent);padding:3px 6px;border-radius:7px;font-weight:500}
.backup-card17 p{margin:0;overflow-wrap:anywhere}
.backup-actions17{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,124px),1fr));gap:6px}
.backup-card17 .backup-action17{display:flex;justify-content:flex-start;align-items:center;gap:7px;min-width:0;min-height:44px;margin:0;padding:8px;background:var(--surface2);border-radius:10px;text-align:start;white-space:normal;overflow-wrap:anywhere}
.backup-action17 span{min-width:0}
.backup-location17{display:grid;gap:5px;border-top:1px solid var(--border);padding-top:7px}
.backup-location17 .backup-action17{background:none;padding-inline:0}
.backup-card17 .backup-frequency-idle17>span{color:var(--muted)}
.backup-heading-toggle17{flex:none;margin:0 0 0 auto!important;padding:0!important;border:0!important;min-width:0}
.backup-heading-toggle17>span:first-child:not(.pref-dot49){position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
.backup-card17 #backupResultsA7{white-space:pre-line}
.backup-card17 #backupUnifiedStatusA7 button{margin:4px 4px 0 0;max-width:100%;white-space:normal}
.backup-danger17{padding-top:5px;border-top:1px solid var(--border)}
.a7-recovery-notice{padding:10px;border:1px solid var(--border);border-radius:12px;background:var(--surface2)}
.a7-recovery-notice strong{display:flex;align-items:center;gap:7px;color:var(--accent);font-weight:600}
.a7-recovery-notice strong svg{width:20px;height:20px;flex:none}
.a7-recovery-notice p{margin:5px 0 0;white-space:normal;overflow-wrap:anywhere}
.a7-recovery-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,46%);align-items:center;gap:8px;padding-block:7px;min-height:44px}
.a7-recovery-row>span{min-width:0;white-space:normal;overflow-wrap:anywhere}
.a7-recovery-row>.select-shell{width:100%;min-width:0}
.a7-recovery-row .select-trigger{width:100%;white-space:normal}
.a7-recovery-row .select-trigger span{min-width:0;white-space:normal;overflow-wrap:anywhere}
.a7-recovery-row input[type=checkbox]{justify-self:end}
.a7-recovery-enable{border-bottom:1px solid var(--border);margin-top:5px}
.a7-recovery-modal .modalrow{flex-wrap:wrap;gap:7px}
`;document.head.append(a7Style);
const a7Strings={
 '按实际记录的单种或多种物质自定义归档。删除分组不删除记录。':['Organize entries by one or more substances. Removing a group keeps its entries.','按實際記錄的單種或多種物質自訂歸檔。刪除分組會保留記錄。','記録した物質で分類します。グループを削除しても記録は残ります。'],
 '没有匹配的分组':['No matching groups','沒有相符的分組','一致するグループがありません'],
 '暂无物质分组':['No substance groups yet','暫無物質分組','物質グループはまだありません'],
 '{n} 篇记录':['Entries: {n}','{n} 篇記錄','{n} 件の記録'],
 '{n} 项':['Profiles: {n}','{n} 項','{n} 件'],
 '把手与编号水平偏移':['Handle and row number offset','把手與編號水平偏移','ハンドルと行番号の横方向オフセット'],
 '正文预览':['Body preview','正文預覽','本文プレビュー'],
 '合并导入保留同名分组中的不同资料，内容相同的条目只保留一份。':['Merging keeps distinct profiles in groups with the same name and skips identical copies.','合併匯入保留同名分組中的不同資料，內容相同的項目只保留一份。','統合では同名グループの異なる資料を残し、同じ内容の資料は重複させません。'],
 '数据导入与导出':['Data import and export','資料匯入與匯出','データのインポートとエクスポート'],
 '应用内部备份':['In-app backups','應用程式內部備份','アプリ内バックアップ'],
 '用于本机数据恢复':['Restore data on this device','用於本機資料復原','この端末のデータ復元用'],
 '文件夹备份':['Folder backups','資料夾備份','フォルダーへのバックアップ'],
 '可选择独立的备份文件夹':['Choose a separate backup folder','可選擇獨立的備份資料夾','別のバックアップフォルダーを選択できます'],
 '统一自动备份':['Unified auto backups','統一自動備份','統合自動バックアップ'],
 '测试':['Test','測試','試験機能'],
 '仅限当前设备恢复':['Restore on this device only','僅限目前裝置復原','この端末でのみ復元'],
 '暂无后台恢复点':['No background recovery points yet','暫無背景復原點','バックグラウンド復元ポイントはまだありません'],
 '每15分钟':['Every 15 minutes','每15分鐘','15分ごと'],
 '每小时':['Every hour','每小時','1時間ごと'],
 '每6小时':['Every 6 hours','每6小時','6時間ごと'],
 '每天':['Daily','每天','毎日'],
 '每周':['Weekly','每週','毎週'],
 '{n} 个':['{n}','{n} 個','{n} 件'],
 '统一自动备份（测试）':['Unified auto backups (test)','統一自動備份（測試）','統合自動バックアップ（テスト）'],
 '仅在内容变化时备份':['Only back up changed content','僅在內容變化時備份','変更時のみバックアップ'],
 '自动明文保留数量':['Plain auto backups to retain','自動明文保留數量','平文自動バックアップの保持数'],
 '等待备份':['Waiting for backup','等待備份','バックアップ待ち'], '内容未变化':['No changes','內容未變化','変更なし'],
 '未选择':['Not selected','未選擇','未選択'], '历史清理未完成':['Retention cleanup incomplete','歷史清理未完成','履歴の整理が未完了'],
 '立即备份至所选位置':['Back up to selected locations now','立即備份至所選位置','選択した場所へ今すぐバックアップ'],
 '请查看各位置备份结果':['Check each destination result','請查看各位置備份結果','保存先ごとの結果を確認してください'],
 '设备恢复点（后台）':['Device recovery points (background)','裝置復原點（背景）','端末復元ポイント（バックグラウンド）'],
 '后台恢复点设置':['Background recovery settings','背景復原點設定','バックグラウンド復元設定'],
 '管理设备恢复点':['Manage device recovery points','管理裝置復原點','端末復元ポイントを管理'],
 '设备恢复点不是便携 JSON 备份。仅保存已写入数据库的记录和设置，使用当前设备密钥；卸载或密钥丢失后无法恢复。':['Device recovery points are not portable JSON backups. Saved records and settings use the device key; uninstalling or losing the key makes them inaccessible.','裝置復原點不是可攜 JSON 備份。僅儲存已寫入資料庫的記錄與設定，使用目前裝置金鑰；解除安裝或遺失金鑰後無法復原。','端末復元ポイントは移行用JSONではありません。保存済みの記録と設定を端末鍵で保護します。アンインストールや鍵の紛失後は復元できません。'],
 '由 Android 调度，时间可能延后；不会自动导出到文件夹。':['Scheduled by Android; timing may vary. Does not export to a folder.','由 Android 排程，時間可能延後；不會自動匯出到資料夾。','Androidが実行時刻を決定します。フォルダへは自動出力しません。'],
 '启用后台恢复点':['Enable background recovery points','啟用背景復原點','バックグラウンド復元を有効化'],
 '保留数量':['Retention count','保留數量','保持数'], '执行频率':['Frequency','執行頻率','実行間隔'],
 '等待系统调度':['Waiting for Android','等待系統排程','Androidの実行待ち'], '无新变化':['No new changes','無新變化','変更なし'],
 '调度或备份失败':['Scheduling or backup failed','排程或備份失敗','実行登録または保存に失敗'],
 '后台组件不可用，请重新构建应用。':['Background component unavailable. Rebuild the app.','背景元件不可用，請重新建置應用程式。','バックグラウンド機能が利用できません。再ビルドしてください。'],
 '返回顶部底部偏移':['Back-to-top bottom offset','返回頂部底部偏移','上に戻るボタンの下余白'],'分隔线颜色':['Divider color','分隔線顏色','区切り線の色'],'跟随文字颜色':['Inherit text color','沿用文字顏色','文字色に合わせる'],'次要文字颜色':['Muted text','次要文字顏色','補助文字色'],'设备恢复点已删除':['Recovery point deleted','裝置復原點已刪除','復元ポイントを削除しました']
};for(let [k,v] of Object.entries(a7Strings)){UI_STRINGS[k]=v.slice(0,2);JA20[k]=v[2]}
function nativeRecoverySettingsA7(){
 if(!ND260?.recoveryInfoA7||!ND260?.configureRecoveryA7){toast(tr('后台组件不可用，请重新构建应用。'));return}
 modal('后台恢复点设置','<p class="muted">'+esc(tr('等待系统调度'))+'</p>');let loading=overlay.querySelector('.modal');
 ND260.recoveryInfoA7().then(info=>{if(!loading?.isConnected||startupLocked39)return;let status=({scheduled:'等待系统调度',saved:'已创建备份',unchanged:'无新变化',error:'调度或备份失败',disabled:'已关闭',never:'暂无后台恢复点'})[info.status]||'等待系统调度';
 const renderRow=(label,id,value,options)=>'<label class="a7-recovery-row"><span>'+esc(tr(label))+'</span><select id="'+id+'" aria-label="'+esc(tr(label))+'">'+options.map(([key,text])=>'<option value="'+key+'"'+(Number(key)===Number(value)?' selected':'')+'>'+esc(text)+'</option>').join('')+'</select></label>';
 const notice='<div class="a7-recovery-notice"><strong>'+icon('databaseBackup')+esc(tr('仅限当前设备恢复'))+'</strong><p>'+esc(tr('设备恢复点不是便携 JSON 备份。仅保存已写入数据库的记录和设置，使用当前设备密钥；卸载或密钥丢失后无法恢复。'))+'</p><p>'+esc(tr('由 Android 调度，时间可能延后；不会自动导出到文件夹。'))+'</p></div>';
 const enabled='<label class="a7-recovery-row a7-recovery-enable"><span>'+esc(tr('启用后台恢复点'))+'</span><input id="recoveryEnabledA7" type="checkbox"'+(info.enabled?' checked':'')+'></label>';
 const frequency=renderRow('执行频率','recoveryMinutesA7',info.minutes,Object.entries(backupFrequencyLabelsA2).map(([value,label])=>[value,tr(label)]));
 const retain=renderRow('保留数量','recoveryRetainA7',info.retain,Array.from({length:20},(_,i)=>[i+1,tr('{n} 个').replace('{n}',String(i+1))]));
 modal('后台恢复点设置',notice+enabled+frequency+retain+'<p class="muted" role="status">'+esc(tr(status))+(info.lastAt?' · '+esc(formatModified18(info.lastAt)):'')+'</p><div class="modalrow"><button class="secondary" data-act="close">'+esc(tr('取消'))+'</button><button class="primary" id="recoveryApplyA7">'+esc(tr('确认'))+'</button></div>');
 const root=overlay.querySelector('.modal'),b=root.querySelector('#recoveryApplyA7');
 root.classList.add('a7-recovery-modal');
 b.onclick=async()=>{if(b.disabled||!root.isConnected||startupLocked39)return;b.disabled=true;try{let opts={enabled:root.querySelector('#recoveryEnabledA7').checked,minutes:Number(root.querySelector('#recoveryMinutesA7').value),retain:Number(root.querySelector('#recoveryRetainA7').value)};await ND260.configureRecoveryA7(opts);if(root.isConnected)nativeRecoverySettingsA7()}catch{toast(tr('调度或备份失败'))}finally{b.disabled=false}};
 }).catch(()=>{if(loading?.isConnected){closeModal();toast(tr('调度或备份失败'))}})
}
function listRecoveryA7(){try{let rows=result253('listRecoveryA7');modal('管理设备恢复点',`<p class="muted">${esc(tr('设备恢复点不是便携 JSON 备份。仅保存已写入数据库的记录和设置，使用当前设备密钥；卸载或密钥丢失后无法恢复。'))}</p>${rows.length?rows.map(r=>`<div class="a3-backup-card"><h3 data-user-text>${esc(backupDateA3(r.at))}</h3><div class="line wrap32"><button class="secondary compact" data-act="recoveryA7:restore:${r.id}">${esc(tr('恢复'))}</button><button class="secondary compact" data-act="recoveryA7:export:${r.id}">${esc(tr('导出'))}</button><button class="secondary compact danger" data-act="recoveryA7:delete:${r.id}">${esc(tr('删除'))}</button></div></div>`).join(''):'<p class="muted">'+esc(tr('暂无本地备份'))+'</p>'}<div class="modalrow"><button class="secondary" data-act="close">${esc(tr('关闭'))}</button></div>`)}catch{toast(tr('本地备份无法读取，原文件已保留'))}}
function recoveryActionA7(op,key){if(!/^\d+$/.test(key))return;try{if(op==='restore'){let raw=JSON.parse(result253('readRecoveryA7',key));mj22Receive(raw,'Moment Journal');return}if(op==='export'){let protect=mj24Policy(security21);mj23Transfer(protect,async p=>{let raw=result253('readRecoveryA7',key);await mj23WriteJSON('MomentJournal-recovery-'+key+'.json',raw,p,protect)});return}if(op==='delete'){let ask=()=>{modal('删除备份',`<p>${esc(tr('彻底删除所选文件，不能撤销。'))}</p><div class="modalrow"><button class="secondary" data-act="close">${esc(tr('取消'))}</button><button id="recoveryDeleteA7" class="secondary danger">${esc(tr('删除'))}</button></div>`);overlay.querySelector('#recoveryDeleteA7').onclick=()=>{try{if(result253('deleteRecoveryA7',key)!==true)throw Error('delete');listRecoveryA7();toast(tr('设备恢复点已删除'))}catch{toast(tr('删除失败，原文件已保留'))}}};if(security21.verifier)mj23Password('验证安全密码','执行此操作需要验证安全密码。',ask);else ask()}}catch(e){mj23Error(e)}}
const recoveryActionsBeforeA7=extraActions;extraActions=function(a){if(a==='recoveryA7:settings'){nativeRecoverySettingsA7();return true}if(a==='recoveryA7:list'){listRecoveryA7();return true}if(a.startsWith('recoveryA7:')){let [,op,k]=a.split(':');recoveryActionA7(op,k);return true}return recoveryActionsBeforeA7(a)};
const groupBeforeA7=setupGroups55;setupGroups55=function(){groupBeforeA7();let sec=sh55.querySelector('#settings-data');if(sec){let p=document.createElement('div');p.className='panel';p.innerHTML=`<p class="muted">${esc(tr('设备恢复点不是便携 JSON 备份。仅保存已写入数据库的记录和设置，使用当前设备密钥；卸载或密钥丢失后无法恢复。'))}</p><button type="button" class="menuitem" data-act="recoveryA7:settings">${icon('clock')} ${esc(tr('后台恢复点设置'))}</button><button type="button" class="menuitem" data-act="recoveryA7:list">${icon('history')} ${esc(tr('管理设备恢复点'))}</button>`;sec.append(p);let nodes=[...p.children];groups55.push({sec:'data',id:'recoveryA7',title:'设备恢复点（后台）',p,nodes,adv:[]});nodes.forEach(n=>n.dataset.group55='recoveryA7')}};
const showBeforeA7=showSettings55;showSettings55=function(){let r=showBeforeA7();paintBackupA7();return r};
/* Fix 6: 设置首帧只做布局；预览在空闲帧补算，避免与首开渲染抢同一帧（不把成本转移到启动） */
let fix6PreviewTask=0;
function fix6SchedulePreviews(){
  if(fix6PreviewTask)cancelAnimationFrame(fix6PreviewTask);
  fix6PreviewTask=requestAnimationFrame(()=>{fix6PreviewTask=requestAnimationFrame(()=>{
    fix6PreviewTask=0;try{if(view==='settings'&&typeof updatePreviewsA6==='function')updatePreviewsA6()}catch(e){}
  })});
}
const fix6Show=showSettings55;showSettings55=function(){let r=fix6Show();fix6SchedulePreviews();return r};app.addEventListener('change',()=>queueMicrotask(paintBackupA7));


/* Alpha 7 Fix 2: 首开设置性能（跳过离屏分区布局/绘制）+ 触摸目标下限 */
const cssFix2=document.createElement('style');cssFix2.id='fix2-style';cssFix2.textContent=`
/* 分区级 content-visibility：实测把首次进入设置从 ~506ms 降到 ~222ms（MuMu/CDP 量化）。
   保留完整 DOM、全部控件与搜索索引，只跳过离屏分区的布局与绘制。 */
#app .settings-section{content-visibility:auto;contain-intrinsic-size:auto 1200px}
/* 触摸目标：下拉触发器与"仅显示已修改"筛选按钮不低于 44px */
:root .select-trigger{min-height:44px}
:root .a5-filter-button{min-height:44px;min-width:44px}
/* 行头小号文本跟随 UI 缩放，且不换行顶高 */
:root .row-head32 small{font-size:calc(10px * var(--ui-scale,1));white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
`;document.head.append(cssFix2);

/* Alpha 7 Fix 3: 首页筛选/胶囊行的布局收敛（不再依赖临时补丁叠 !important 之外的隐式拉伸） */
const cssFix3=document.createElement('style');cssFix3.id='fix3-style';cssFix3.textContent=`
/* 1) 筛选行：所有子项按中心对齐并禁止隐式拉伸。标签较多时原来的 flex 行会把高度撑到数百 px。 */
.home56 .compact-filters56{align-items:center!important}
.home56 .compact-filters56>.chips{align-items:center!important;max-height:46px!important;height:auto!important;overflow-x:auto!important;overflow-y:hidden!important;flex-wrap:nowrap!important}
.home56 .compact-filters56>.chips>*{height:auto!important;align-self:center!important;flex:none!important}
.home56 .compact-filters56>.chips svg{width:16px!important;height:16px!important}
/* 2) 心率胶囊：允许收缩，文本单行省略而不是被父级硬裁。保留完整文案与 title。 */
:root .hr-capsule41{flex:0 1 auto!important;min-width:0!important;overflow:hidden!important}
:root .hr-capsule41 .hr-cap-text41{overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;min-width:0}
`;document.head.append(cssFix3);

/* Alpha 7 Fix 3: 大字号/窄屏下"设置显示方式"标签被压成两行 —— 标签不换行，控件按内容收缩 */
const cssFix3b=document.createElement('style');cssFix3b.id='fix3b-style';cssFix3b.textContent=`
:root .settings-shell .a6-mode-filter>span:first-child{white-space:nowrap!important;flex:0 0 auto!important}
:root .settings-shell .a6-mode-filter>.select-shell{flex:0 1 auto!important;min-width:0!important}
:root .settings-shell .a6-mode-filter>.select-trigger{min-width:0!important}
`;document.head.append(cssFix3b);

/* Alpha 7 Fix 4: 预览容器不裁切行下间隙中的分隔线（UI-312） */
const cssFix4=document.createElement('style');cssFix4.id='fix4-style';cssFix4.textContent=`
.a6-preview .journal-line{overflow:visible}
.a6-preview .line-editor{overflow:visible}
`;document.head.append(cssFix4);

/* Alpha 7 Fix 8：统一玻璃材质。必须在所有运行时样式之后注入，否则会被 css42/css45 覆盖。 */
const cssFix8=document.createElement('style');cssFix8.id='mj-material-fix8';cssFix8.textContent=`
:root{--mj-mat-opacity:var(--glass-opacity41,82%);--mj-mat-bg:color-mix(in srgb,var(--surface) var(--mj-mat-opacity),transparent);--mj-mat-blur:blur(var(--glass-blur41,10px)) saturate(1.06);--mj-mat-edge:color-mix(in srgb,var(--border) 88%,var(--accent) 12%);--mj-mat-shine:inset 0 1px 0 color-mix(in srgb,var(--fg) var(--shine54,8%),transparent);--mj-mat-shadow:0 4px 16px var(--shadow54,rgba(0,0,0,.16))}
:root[data-glass41=on] :is(.panel,.entry,.hero,.compact-context,.context-card,.recent-card35,.recent-list35>a,.searchbox,.ble-card,.theme-card,.scope-panel44,.hr-trend,.modal,.sheet,.select-pop,.settings-nav,.stats32>div,.stat) {
  background-color:var(--mj-mat-bg)!important;background-image:none!important;border-color:var(--mj-mat-edge)!important;
  box-shadow:var(--mj-mat-shine),var(--mj-mat-shadow)!important;
  backdrop-filter:var(--mj-mat-blur)!important;-webkit-backdrop-filter:var(--mj-mat-blur)!important}
:root[data-glass41=on] :is(.chip,.tool,.mini-vital>span,.usage-chip,.hr-capsule41,.select-trigger,.menuitem,.group-badge,.context-summary span,.selection-actions34 button,.fmt-key27,.fmt-option27){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:root[data-glass41=off] :is(.panel,.entry,.hero,.compact-context,.context-card,.recent-card35,.recent-list35>a,.searchbox,.ble-card,.theme-card,.scope-panel44,.hr-trend,.modal,.sheet,.select-pop,.settings-nav),:root:not([data-glass41]) :is(.panel,.entry,.searchbox,.modal,.sheet,.select-pop){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}

`;document.head.append(cssFix8);

/* Alpha 7 Fix 9: UI-319 / UI-320 / UI-325. Appended last so it wins over cssA4/cssFix2..cssFix8.
   Only overrides; no DOM or logic change. All colours come from var()/color-mix. */
const cssFix9=document.createElement('style');cssFix9.id='mj-ui-fix9';cssFix9.textContent=`
:root{--capPadBlockA8:3px}

/* ---------- UI-314: "新增体征"按钮 = 横向一行（心形 + 加号），行内与行头两处上下文 ----------
   根因：.row-head32 button{display:grid;place-items:center} 命中心形与 +（两个网格项各占一行），
   而 .line-add{display:flex} 优先级更低，所以行头里被拆成上下两个"控件"。此处强制回横排。 */
:root :is(.editor-shell,.a6-preview) .journal-line .line-add,
:root :is(.editor-shell,.a6-preview) .row-head32 .row-side29 .line-add{display:inline-flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:center!important;gap:2px!important;width:auto!important;min-width:28px!important;min-height:28px!important;padding:1px 4px!important;box-sizing:border-box;line-height:1!important;white-space:nowrap!important;vertical-align:middle!important}
:root :is(.editor-shell,.a6-preview) .journal-line .line-add{height:30px!important}
:root :is(.editor-shell,.a6-preview) .row-head32 .row-side29 .line-add{height:28px!important}
:root :is(.editor-shell,.a6-preview) :is(.journal-line,.row-head32) .line-add>svg{display:block!important;flex:none!important;width:16px!important;height:16px!important;margin:0!important}
:root :is(.editor-shell,.a6-preview) :is(.journal-line,.row-head32) .line-add>span{display:inline-block!important;flex:none!important;margin:0!important;line-height:1!important;font-size:calc(11px * var(--ui-scale,1))!important}

/* ---------- UI-319: 资料卡片备注独立行（分隔线 + ctxGapA3 间距 + 卡片内距 + 垂直居中） ---------- */
:root[data-ctx-note-a3=row] :is(.editor-shell,.a6-preview,.a3-preview) .compact-context:has(>.symptom-btn32){padding-bottom:min(var(--ctxPaddingA3,14px),var(--ctxGapA3,6px))!important}
:root[data-ctx-note-a3=row] :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32{display:flex!important;align-items:center;justify-content:flex-start!important;text-align:start;box-sizing:border-box;width:calc(100% + 2 * var(--ctxPaddingA3,14px))!important;align-self:stretch!important;min-height:var(--ctxNoteHeightA6,26px);height:auto;margin:var(--ctxGapA3,6px) calc(-1 * var(--ctxPaddingA3,14px)) 0!important;padding:0 var(--ctxPaddingA3,14px)!important;gap:8px;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;font-size:var(--ctxNoteFontA6,12px)!important;line-height:1.2}
:root[data-ctx-note-a3=row] :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32{position:relative}
:root[data-ctx-note-a3=row]:not([data-ctx-note-line-a6=false]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32::before{content:'';position:absolute;inset-inline:var(--ctxPaddingA3,14px);top:0;border-top:1px solid color-mix(in srgb,var(--border) 55%,transparent);pointer-events:none}
:root[data-ctx-note-a3=row] :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32 svg{width:var(--ctxNoteIconA6,15px);height:var(--ctxNoteIconA6,15px);flex:none;display:block;align-self:center}
:root[data-ctx-note-a3=row] :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32>.a6-note-arrow{margin-inline-start:auto;display:inline-flex;align-items:center;flex:none}

/* ---------- UI-320: 五类胶囊 + 心率胶囊统一基线/中心线 ---------- */
:root :is(.editor-shell,.a6-preview,.a3-preview) :is(.mini-vital,.mini-vital>span,.usage-chip,.context-chip58,.compact-context .subchips .chip){display:inline-flex!important;align-items:center!important;line-height:1!important;vertical-align:middle!important}
:root:not([data-ctx-note-a3=row]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32{display:inline-flex!important;align-items:center!important;line-height:1!important;vertical-align:middle!important}
:root :is(.editor-shell,.a6-preview,.a3-preview,.hr-preview41) .hr-capsule41{display:inline-flex!important;align-items:center!important;line-height:1!important;vertical-align:middle!important}
:root :is(.editor-shell,.a6-preview,.a3-preview) :is(.mini-vital>span,.usage-chip,.context-chip58,.compact-context .subchips .chip){padding-block:var(--capPadBlockA8)!important}
:root:not([data-ctx-note-a3=row]) :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32{padding-block:var(--capPadBlockA8)!important}
:root :is(.editor-shell,.a6-preview) :is(.line-chips,.usage-chips,.context-summary,.subchips){align-items:center!important}
:root :is(.editor-shell,.a6-preview,.a3-preview) .line-chips .mini-vital svg{width:var(--vitalIconA4,14px);height:var(--vitalIconA4,14px);flex:none}
:root :is(.editor-shell,.a6-preview,.a3-preview) .usage-chip svg{width:var(--usageIconA4,14px);height:var(--usageIconA4,14px);flex:none}
:root :is(.editor-shell,.a6-preview,.a3-preview) .context-chip58 svg{width:var(--contextIconA4,14px);height:var(--contextIconA4,14px);flex:none}
:root :is(.editor-shell,.a6-preview,.a3-preview) .compact-context .subchips .chip svg{width:var(--subinfoIconA4,16px);height:var(--subinfoIconA4,16px);flex:none}
:root :is(.editor-shell,.a6-preview,.a3-preview) :is(.mini-vital,.usage-chip,.context-chip58) :is(strong,b,small){align-self:center;line-height:1}
/* 实时预览：与真实组件同一套规则（.a6-preview 前缀等值副本） */
:root .a6-preview :is(.mini-vital,.mini-vital>span,.usage-chip,.context-chip58,.compact-context .subchips .chip){display:inline-flex;align-items:center;line-height:1;vertical-align:middle}
:root .a6-preview :is(.mini-vital>span,.usage-chip,.context-chip58,.compact-context .subchips .chip){padding-block:var(--capPadBlockA8)}
:root .a6-preview .line-chips .mini-vital svg{width:var(--vitalIconA4,14px);height:var(--vitalIconA4,14px);flex:none}
:root .a6-preview .usage-chip svg{width:var(--usageIconA4,14px);height:var(--usageIconA4,14px);flex:none}
:root .a6-preview .context-chip58 svg{width:var(--contextIconA4,14px);height:var(--contextIconA4,14px);flex:none}
:root .a6-preview .compact-context .subchips .chip svg{width:var(--subinfoIconA4,16px);height:var(--subinfoIconA4,16px);flex:none}
:root .a6-preview :is(.line-chips,.usage-chips,.context-summary,.subchips){align-items:center}
:root .a6-preview[data-tab=noteinfo] .compact-context>.symptom-btn32,:root .a6-preview[data-tab=subinfo] .compact-context .subchips .chip{align-items:center;line-height:1;vertical-align:middle}

/* ---------- UI-324：编号 / 四点把手 / 正文首行同一基线（文本走 baseline，图标控件走 center） ---------- */
:root :is(.editor-shell,.a6-preview) .journal-line .row-head32{align-items:baseline!important;padding-block:0!important}
:root :is(.editor-shell,.a6-preview) .journal-line .row-head32>small{align-self:center!important;line-height:1!important;font-variant-numeric:tabular-nums}
:root :is(.editor-shell,.a6-preview) .journal-line .row-head32>:is(.grip32,.row-menu32,.row-side29){align-self:center!important}
:root :is(.editor-shell,.a6-preview) .journal-line .row-head32>.grip32{display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;padding-block:0!important}
:root :is(.editor-shell,.a6-preview) .journal-line .row-head32 .grip-dots33{align-self:center!important}
:root :is(.editor-shell,.a6-preview) .journal-line>.line-main{align-items:baseline!important;padding-block:0!important}
:root :is(.editor-shell,.a6-preview) .journal-line>.line-main :is(.line-input,.line-preview,.rich-edit28){padding-block:0!important;margin:0!important}

/* ---------- UI-319/UI-320 收口：备注独立行内距 + 胶囊区统一间距/不换行 ---------- */
:root[data-ctx-note-a3=row] :is(.editor-shell,.a6-preview,.a3-preview) .compact-context>.symptom-btn32{padding-block:var(--capPadBlockA8)!important;line-height:1.2!important}
:root :is(.editor-shell,.a6-preview,.a3-preview) :is(.line-chips,.usage-chips,.context-summary,.subchips){align-items:center!important;row-gap:var(--ctxGapA3,6px)!important}
:root :is(.editor-shell,.a6-preview,.a3-preview) :is(.usage-chip,.context-chip58,.mini-vital>span,.compact-context .subchips .chip){display:inline-flex!important;align-items:center!important;line-height:1!important;white-space:nowrap!important;vertical-align:middle!important}
:root :is(.editor-shell,.a6-preview,.a3-preview) :is(.usage-chip,.context-chip58,.mini-vital>span,.compact-context .subchips .chip)>svg{flex:none!important;align-self:center!important;display:block}
`;document.head.append(cssFix9);

/* Alpha 7 Fix 11 / UI-311：紧凑日历日期格比例（运行时最后注入，覆盖 css58 的旧 !important 规则） */
const cssCalFix11=document.createElement('style');cssCalFix11.id='mj-cal-fix11';cssCalFix11.textContent=`
:root .calendar.compact58 .calcell{height:auto!important;min-height:34px!important;aspect-ratio:1/1!important;padding-block:2px!important;padding-inline:1px!important;align-content:center!important;line-height:1.12}
:root .calendar.compact58 .calcell i{bottom:2px!important;width:4px!important;height:4px!important;border-radius:50%!important}
:root[data-cal-mark54=count] .calendar.compact58 .calcell i{width:auto!important;height:auto!important;font-size:calc(var(--ui-scale,1)*9px)!important;background:none!important}
`;document.head.append(cssCalFix11);

cssA4.textContent+=`
:root .a4-icon-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
:root .a4-icon-grid>button{position:relative;display:grid;grid-template-rows:auto minmax(2.6em,auto);justify-items:center;align-items:center;gap:8px;padding:10px 4px;border:1px solid var(--border);border-radius:var(--r32);background:var(--surface);min-height:96px}
:root .a4-icon-grid .icon-preview-trial02b{position:relative;display:block;width:min(58px,100%);aspect-ratio:1;border-radius:22%;overflow:visible}
:root .a4-icon-grid .icon-preview-trial02b>svg{display:block;width:100%;height:100%;border-radius:22%;background:transparent}
:root .a4-icon-grid .icon-label-trial02b{text-align:center;line-height:1.3;overflow-wrap:anywhere}
:root .a4-icon-grid .icon-picked-trial02b{display:none;position:absolute;right:-3px;bottom:-3px;background:var(--accent);color:var(--accentfg);width:18px;height:18px;border:1px solid var(--surface);border-radius:50%;align-items:center;justify-content:center}
:root .a4-icon-grid .icon-picked-trial02b>svg{width:12px;height:12px;border-radius:0}
:root .a4-icon-grid [aria-pressed=true]{border-color:var(--accent);background:var(--soft)}
:root .a4-icon-grid [aria-pressed=true] .icon-picked-trial02b{display:flex}
`;
