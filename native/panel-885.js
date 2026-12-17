words75([
 ['采样模式','Sampling mode','取樣模式','計測モード'],['标准采样','Standard','標準取樣','標準'],['深度采样','Deep','深度取樣','詳細'],['专项采样','Targeted','專項取樣','個別'],
 ['停止采样后可切换模式','Stop to change mode','停止取樣後可切換模式','停止後にモード変更可'],
 ['触摸与侧滑','Touch & swipe','觸控與側滑','タッチとスワイプ'],['页面切换采样','Routes','頁面切換取樣','画面遷移'],
 ['缓存与渲染','Cache & rendering','快取與繪製','キャッシュと描画'],['编辑器采样','Editor','編輯器取樣','エディター'],
 ['布局与动画','Layout & motion','佈局與動畫','レイアウトと動き'],['数据保存采样','Saving','資料儲存取樣','保存'],
 ['心率与悬浮控件','Heart & floating controls','心率與浮動控制項','心拍とフローティング操作'],['长任务与帧间隔','Long tasks & rAF','長任務與幀間隔','長いタスクと rAF'],
 ['实验标签','Experiment label','實驗標籤','実験ラベル'],['按条件自动分组','Auto group','依條件自動分組','自動分類'],
 ['性能分析总览','Analysis','效能分析總覽','分析'],['采样对照分析','Compare','取樣對照分析','比較'],['样本不足','Insufficient samples','樣本不足','サンプル不足'],
 ['丢弃或截断','Dropped or truncated','捨棄或截斷','欠損または切り捨て'],['慢回调','Slow callbacks','慢回呼','遅いコールバック'],
 ['外壳命中','Shell hits','外殼命中','シェル再利用'],['点击中位数','Click median','點擊中位數','クリック中央値'],
 ['同设备同版本，仅比较单项变化。标签不会修改设置。','Compare one change on the same device and build. Labels never alter settings.','同裝置同版本，僅比較單項變化。標籤不會修改設定。','同じ端末とバージョンで一条件を比較。ラベルは設定を変更しません。'],
 ['仅为时间关联，需结合追踪核实。','Time overlap only. Verify with a trace.','僅為時間關聯，需結合追蹤核實。','時間の重なりです。トレースで確認してください。'],
 ['复查外壳失效条件','Check shell invalidation','檢查外殼失效條件','再利用条件を確認'],['检查重复底栏布局','Check repeated rail layout','檢查重複底欄佈局','下部バーの再計算を確認'],
 ['打开超过 80 ms，检查编辑器挂载','Open >80 ms. Inspect editor mount','開啟超過 80 ms，檢查編輯器掛載','80 ms 超。エディター構築を確認'],
 ['松手时段与长任务重叠','Release overlaps a long task','放開時段與長任務重疊','指を離した後の長いタスク'],
 ['分发超过 32 ms，检查主线程','Dispatch >32 ms. Inspect main thread','分發超過 32 ms，檢查主執行緒','配信が 32 ms 超。メインスレッドを確認'],
 ['回位中断或缺失','Return interrupted or missing','回位中斷或缺失','復帰が中断または不明'],
 ['无匹配对照','No matched pairs','無匹配對照','該当する比較なし'],
 ['仅分析保留样本。回调间隔不代表屏幕帧率。','Retained samples only. Callback intervals are not display FPS.','僅分析保留樣本。回呼間隔不代表螢幕幀率。','保持サンプルのみ。コールバック間隔は画面 FPS と異なります。']
]);
words75([
 ['采样控制','Sampling controls','取樣控制','計測操作'],['采样配置','Sampling configuration','取樣設定','計測設定'],['采样结果','Sampling results','取樣結果','計測結果'],
 ['开始采样','Start sampling','開始取樣','計測開始'],['停止采样','Stop sampling','停止取樣','計測停止'],['正在采样','Sampling in progress','正在取樣','計測中'],['未开始采样','Not sampling','未開始取樣','未計測'],
 ['推荐日常测试：记录主要操作和活动帧间隔。','Recommended for everyday tests: key operations and active callback intervals.','推薦日常測試：記錄主要操作及活動影格間隔。','日常テスト向け：主な操作と活動中のコールバック間隔を記録。'],
 ['记录更详细的内部阶段，适合定位卡顿。','Record detailed internal stages to investigate delays.','記錄更詳細的內部階段，適合定位卡頓。','内部処理を詳しく記録し、遅延の原因を調べます。'],
 ['仅采集选定范围，至少保留一项。','Record selected scopes only; keep at least one.','僅取樣選定範圍，至少保留一項。','選択した範囲のみ計測。最低一項目が必要です。'],
 ['高级实验设置','Advanced experiment settings','進階實驗設定','詳細な実験設定'],['A 组','Group A','A 組','グループ A'],['B 组','Group B','B 組','グループ B'],
 ['比较玻璃、心率等已记录条件时，保持自动分组（或同一标签），仅改变一个条件。A/B 标签用于其他记录条件完全相同的实验。组间不要清空。','For recorded conditions such as glass or heart recording, keep Auto (or the same label) and change just one condition. Use A/B labels only when all other recorded conditions match. Do not clear between groups.','比較玻璃、心率等已記錄條件時，保持自動分組（或同一標籤），僅改變一個條件。A/B 標籤用於其他記錄條件完全相同的實驗。組間不要清空。','ガラスや心拍記録など記録済みの条件を比較する時は、自動分類（または同じラベル）で一条件だけ変更します。A/B は他の記録条件が一致する実験用です。途中で消去しないでください。'],
 ['查看响应、活动帧间隔及排查线索','View responses, active callback intervals and investigation clues','檢視回應、活動影格間隔及排查線索','応答、活動中の間隔、調査の手掛かりを表示'],['比较同条件下的单项变化','Compare one change under matched conditions','比較同條件下的單項變化','一致する条件で一項目の変化を比較'],
 ['先停止再导出；锁定或退出前完成导出。','Stop before export; export before locking or exiting.','先停止再匯出；鎖定或退出前完成匯出。','停止してからエクスポートし、ロックや終了の前に完了してください。'],
 ['活动期间帧回调','Active frame callbacks','活動期間影格回呼','活動中のフレームコールバック'],['中位间隔','Median interval','中位間隔','間隔の中央値'],['P95 间隔','P95 interval','P95 間隔','P95 間隔'],['最大间隔','Maximum interval','最大間隔','最大間隔'],['不超过 24 ms','At most 24 ms','不超過 24 ms','24 ms 以下'],['超过 24 ms','Over 24 ms','超過 24 ms','24 ms 超'],['有效样本','Valid samples','有效樣本','有効サンプル'],['保留样本','Retained samples','保留樣本','保持サンプル'],['丢弃','Dropped','捨棄','欠損'],['截断','Truncated','截斷','切り捨て'],['排查线索','Investigation clues','排查線索','調査の手掛かり'],['未发现当前规则标记的线索（不代表无故障）。','No clues flagged by current rules (not proof of absence of faults).','未發現目前規則標記的線索（不代表無故障）。','現在の規則で指摘なし（不具合がないことを保証しません）。'],
 ['操作响应','Operation response','操作回應','操作応答'],['中位耗时','Median duration','中位耗時','時間の中央値'],['P95 耗时','P95 duration','P95 耗時','P95 時間'],['最大耗时','Maximum duration','最大耗時','最大時間'],['长任务交叠','Long-task overlap','長任務交疊','長いタスクとの重なり'],['原始技术详情','Raw technical details','原始技術詳情','技術詳細'],['缓存明细','Cache details','快取明細','キャッシュ詳細'],['全部分组','All cohorts','全部分組','全グループ'],['按操作汇总（可能混合运行条件）','By operation (may mix runtime conditions)','按操作彙總（可能混合執行條件）','操作別集計（実行条件が混在する場合あり）'],['至少需要每组 5 个有效样本；建议重复 10–15 次。','At least 5 valid samples per group; repeat 10–15 times if possible.','至少需要每組 5 個有效樣本；建議重複 10–15 次。','各群で有効サンプル5件以上。10〜15回の繰り返しを推奨。'],['没有符合条件的成对分组。请确认同一操作、输入方式、采样配置及其他条件一致。','No matched pair. Keep operation, input, sampling configuration and other conditions identical.','沒有符合條件的成對分組。請確認同一操作、輸入方式、取樣設定及其他條件一致。','一致する組がありません。操作、入力、計測設定、他の条件をそろえてください。'],['对照条件','Compared condition','對照條件','比較条件'],['耗时差（后组减前组）','Duration difference (second minus first)','耗時差（後組減前組）','時間差（後群－前群）'],['样本不足，仅供查看，不作性能判断。','Insufficient samples; inspect only, no performance conclusion.','樣本不足，僅供檢視，不作效能判斷。','サンプル不足。参考表示のみ、性能判断不可。'],
 ['心率采集状态','Heart recording state','心率取樣狀態','心拍記録状態'],['玻璃效果','Glass effect','玻璃效果','ガラス効果'],['访问状态','Visit state','存取狀態','アクセス状態'],['正文长度分组','Text length group','正文長度分組','本文長の分類'],['是否修改正文','Content edited','是否修改正文','本文編集の有無'],['来源页面','Source page','來源頁面','移動元画面'],['点击至首回调','Click to first callback','點擊至首次回呼','クリックから最初のコールバック'],['入口至首回调','Entry to first callback','入口至首次回呼','処理開始から最初のコールバック'],['松手至回位首回调','Release to return callback','放開至回位首次回呼','指を離してから復帰コールバック'],['真实点击','Trusted click','真實點擊','実入力クリック'],['真实输入','Trusted input','真實輸入','実入力'],['程序触发','Programmatic','程式觸發','プログラム実行'],['合成输入','Synthetic input','合成輸入','合成入力'],
 ['进入档案','Open archive','進入檔案','アーカイブを開く'],['进入日历','Open calendar','進入日曆','カレンダーを開く'],['进入设置','Open settings','進入設定','設定を開く'],['打开记录','Open record','開啟記錄','記録を開く'],['返回记录列表','Return from record','返回記錄列表','記録から戻る'],['切换编辑模式','Switch editor mode','切換編輯模式','編集モード変更'],['档案横滑','Archive swipe','檔案側滑','アーカイブスワイプ'],['日历横滑','Calendar swipe','日曆側滑','カレンダースワイプ'],['提交选择','Commit selection','提交選取','選択確定'],['开始回位','Start return','開始回位','復帰開始'],['回位完成','Return finished','回位完成','復帰完了'],['采样已停止后可查看完整结果。','Stop sampling to inspect full results.','取樣停止後可檢視完整結果。','停止後に全結果を確認できます。'],['已停止采样','Sampling stopped','已停止取樣','計測停止済み'],['打开设置项目','Open setting','開啟設定項目','設定項目を開く'],['底栏触摸','Navigation touch','底欄觸控','ナビゲーションタッチ'],['记录卡片触摸','Record card touch','記錄卡片觸控','記録カードタッチ'],['记录卡片横滑','Record card swipe','記錄卡片側滑','記録カードスワイプ'],['正文行触摸','Editor row touch','正文列觸控','本文行タッチ'],['正文行横滑','Editor row swipe','正文列側滑','本文行スワイプ'],['回收站触摸','Trash touch','資源回收筒觸控','ごみ箱タッチ'],['回收站横滑','Trash swipe','資源回收筒側滑','ごみ箱スワイプ'],['心率档案触摸','Heart archive touch','心率檔案觸控','心拍アーカイブタッチ'],['心率档案横滑','Heart archive swipe','心率檔案側滑','心拍アーカイブスワイプ'],['首次访问','First visit','首次存取','初回アクセス'],['重复访问','Repeat visit','重複存取','再アクセス']
]);
words75([
 ['采样内首次访问','First sampled visit','取樣內首次存取','計測内の初回アクセス'],['采样内重复访问','Repeat sampled visit','取樣內重複存取','計測内の再アクセス'],
 ['合成点击','Synthetic click','合成點擊','合成クリック'],['侧滑后可能缺失点击','Possible missing tap after swipe','側滑後可能缺失點擊','スワイプ後のクリック欠落候補'],
 ['回位被取消或打断','Cancelled or interrupted return','回位被取消或打斷','キャンセルまたは復帰中断'],['回位完成事件缺失或超时','Missing or timed-out return','回位完成事件缺失或逾時','復帰完了の欠落またはタイムアウト'],
 ['此处首次指本次采样中的首次，不代表应用冷启动。','First means first in this sample, not a cold start.','此處首次指本次取樣中的首次，不代表應用程式冷啟動。','初回は今回の計測内を指し、コールド起動ではありません。'],
 ['已选专项','Selected scopes','已選專項','選択した範囲'],['尚缺有效样本（前组 / 后组）','More valid samples needed (first / second)','尚缺有效樣本（前組 / 後組）','不足サンプル数（前群 / 後群）'],['可能缺失点击仅为线索，不代表按钮一定故障。','Missing-click candidates are clues, not confirmed failures.','可能缺失點擊僅為線索，不代表按鈕一定故障。','クリック欠落候補は手掛かりであり、故障の確定ではありません。']
]);
// Fixed local SVG paths; no external assets or runtime icon fetches.
const perfIcons90={touch:'<path d="M9 13V5a2 2 0 0 1 4 0v6l1-1a2 2 0 0 1 3 1 2 2 0 0 1 3 2v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-3-5a2 2 0 0 1 3-2l1 1"/>',routes:'<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',cache:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',editor:'<path d="m15 4 5 5M4 20l1-6L16 3l5 5L10 19l-6 1Z"/>',layout:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',save:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',heart:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',frames:'<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 4V2m0 12 4-3"/>'};
function perfIcon90(k){const el=document.createElementNS('http://www.w3.org/2000/svg','svg');el.setAttribute('viewBox','0 0 24 24');el.setAttribute('aria-hidden','true');el.setAttribute('fill','none');el.setAttribute('stroke','currentColor');el.setAttribute('stroke-width','1.7');el.setAttribute('stroke-linecap','round');el.setAttribute('stroke-linejoin','round');el.innerHTML=perfIcons90[k];return el}
// V90 presentation layer. The report, cohort matching and export remain owned by Astra.
const perfModeHelp89={standard:'推荐日常测试：记录主要操作和活动帧间隔。',deep:'记录更详细的内部阶段，适合定位卡顿。',target:'仅采集选定范围，至少保留一项。'};
const perfAxis89={heart:'心率采集状态',glass:'玻璃效果',visit:'访问状态',size:'正文长度分组',edited:'是否修改正文',route:'来源页面',label:'实验标签'};
const perfKind89={'nav:home':'进入档案','nav:calendar':'进入日历','nav:settings':'进入设置','record:open':'打开记录','record:back':'返回记录列表','record:mode':'切换编辑模式','settings:detail':'打开设置项目','input:nav':'底栏触摸','input:record':'记录卡片触摸','swipe:record':'记录卡片横滑','swipe:calendar':'日历横滑','input:row':'正文行触摸','swipe:row':'正文行横滑','input:trash':'回收站触摸','swipe:trash':'回收站横滑','input:heart-archive':'心率档案触摸','swipe:heart-archive':'心率档案横滑'};
const perfClock89={'click→RAF':'点击至首回调','entry→RAF':'入口至首回调','release→returnRAF':'松手至回位首回调'};
const perfSource89={'trusted-click':'真实点击','synthetic-click':'合成点击',trusted:'真实输入',programmatic:'程序触发',synthetic:'合成输入'};
function perfNode89(tag,cls,text,host){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;if(host)host.append(e);return e}
const perfNum89=(n,unit='')=>Number.isFinite(n)?String(n)+unit:'—';
const perfPct89=n=>Number.isFinite(n)?Math.round(n*100)+'%':'—';
function perfText89(tag,cls,key,host){const e=perfNode89(tag,cls,tr(key),host);e.dataset.perfText89=key;return e}
function perfHeading89(host,key){return perfText89('h3','perf-heading89',key,host)}
function perfNote89(host,key){return perfText89('p','muted perf-note89',key,host)}
function perfMetric89(host,label,value){const e=perfNode89('div','perf-metric89',null,host);perfNode89('small','muted',tr(label),e);perfNode89('strong','',value,e);return e}
function perfCard89(host,title){const e=perfNode89('section','perf-card89',null,host);if(title)perfHeading89(e,title);return e}
function perfDisclosure89(host,label,render){const d=perfNode89('details','perf-disclosure89',null,host);perfNode89('summary','',label,d);d.addEventListener('toggle',()=>{if(d.open&&!d.dataset.loaded){d.dataset.loaded='1';render(d)}});return d}
function perfRaw89(host,value){perfNode89('pre','perf-raw89',JSON.stringify(value,null,2),host)}
function perfKindText89(k){return tr(perfKind89[k]||k)}
function perfGroup89(host,c,raw=false){
 const x=c.response,k=c.key,card=perfCard89(host);
 perfHeading89(card,perfKindText89(k.kind));
 perfNode89('p','muted perf-note89',tr(perfClock89[k.clock]||k.clock)+' · '+tr(perfSource89[k.source]||k.source),card);
 perfNode89('p','perf-note89',tr('有效样本')+' '+x.n+'/'+c.total+(x.insufficient?' · '+tr('样本不足'):''),card);
 const g=perfNode89('div','perf-metrics89',null,card);for(const [label,v] of [['中位耗时',x.p50],['P95 耗时',x.p95],['最大耗时',x.max]])perfMetric89(g,label,perfNum89(v,' ms'));
 perfNode89('p','muted perf-note89',tr('长任务交叠')+' '+perfPct89(c.overlapRate)+' · '+tr('慢回调')+' '+perfPct89(c.frames.slowRatio)+' · '+tr('外壳命中')+' '+c.shellHits+'/'+c.shellChecks,card);
 if(c.commit.n||c.returnStart.n||c.finish.n){const gg=perfNode89('div','perf-metrics89',null,card);for(const [label,v] of [['提交选择',c.commit.p50],['开始回位',c.returnStart.p50],['回位完成',c.finish.p50]])perfMetric89(gg,label,perfNum89(v,' ms'))}
 perfDisclosure89(card,tr('原始技术详情')+(raw?' · #'+c.id:''),d=>perfRaw89(d,c));
}
function perfPair89(host,p,cohorts){
 const from=cohorts[p.from],to=cohorts[p.to];if(!from||!to)return;
 const card=perfCard89(host);perfHeading89(card,perfKindText89(from.key.kind));
 perfNode89('p','muted perf-note89',tr(perfAxis89[p.axis]||p.axis)+' · '+tr(perfClock89[from.key.clock]||from.key.clock)+' · '+tr(perfSource89[from.key.source]||from.key.source),card);
 const name=v=>typeof v==='boolean'?tr(v?'已开启':'已关闭'):p.axis==='label'&&['A','B'].includes(v)?tr(v+' 组'):p.axis==='label'&&v==='auto'?tr('按条件自动分组'):p.axis==='visit'&&v==='first'?tr('采样内首次访问'):p.axis==='visit'&&v==='repeat'?tr('采样内重复访问'):String(v??'—');
 const max=Math.max(0,from.response.p50??0,to.response.p50??0);
 for(const c of [from,to]){const row=perfNode89('div','perf-pair-row89',null,card);perfNode89('span','',name(c.key[p.axis]),row);perfNode89('strong','',perfNum89(c.response.p50,' ms'),row);
  const bar=perfNode89('div','perf-bar89',null,card);if(Number.isFinite(c.response.p50)&&max>0){const fill=perfNode89('span',c===to?'perf-bar-second89':'',null,bar);fill.style.width=Math.max(0,Math.min(100,c.response.p50/max*100))+'%'}
  perfNode89('small','muted',tr('有效样本')+' '+c.response.n+'/'+c.total+' · '+tr('P95 耗时')+' '+perfNum89(c.response.p95,' ms'),card);
 }
 if(p.axis==='visit')perfNote89(card,'此处首次指本次采样中的首次，不代表应用冷启动。');
 if(p.insufficient){perfNote89(card,'样本不足，仅供查看，不作性能判断。');perfNode89('p','muted perf-note89',tr('尚缺有效样本（前组 / 后组）')+' '+Math.max(0,5-from.response.n)+' / '+Math.max(0,5-to.response.n),card)}
 const signed=n=>Number.isFinite(n)?(n>0?'+':'')+n+' ms':'—';
 perfNode89('p','perf-note89',tr('耗时差（后组减前组）')+' · P50 '+signed(p.deltaP50)+' / P95 '+signed(p.deltaP95),card);
 perfDisclosure89(card,tr('原始技术详情'),d=>perfRaw89(d,{comparison:p,from,to}));
}
function summary885(compare){
 const r=diagReport57(),a=r.analysis;diagRefreshUI57();
 openModal32(tr(compare?'采样对照分析':'性能分析总览'),'<div class="perf-records57 analysis885 perf-analysis89"></div>');
 const box=overlay.querySelector('.analysis885');if(!box)return;
 if(diagOn57)perfNote89(box,'采样已停止后可查看完整结果。');
 if(!compare){
 const frame=perfCard89(box,'活动期间帧回调'),metrics=perfNode89('div','perf-metrics89',null,frame);
 for(const [label,v] of [['中位间隔',a.frames.p50],['P95 间隔',a.frames.p95],['最大间隔',a.frames.max]])perfMetric89(metrics,label,perfNum89(v,' ms'));
 if(Number.isFinite(a.frames.slowRatio)){const bar=perfNode89('div','perf-bar89 perf-ratio89',null,frame);const good=perfNode89('span','',null,bar);good.style.width=(1-a.frames.slowRatio)*100+'%';const bad=perfNode89('span','perf-bar-second89',null,bar);bad.style.width=a.frames.slowRatio*100+'%';perfNode89('p','perf-note89',tr('不超过 24 ms')+' '+perfPct89(1-a.frames.slowRatio)+' · '+tr('超过 24 ms')+' '+perfPct89(a.frames.slowRatio),frame)}
 perfNode89('p','muted perf-note89',tr('保留样本')+' '+a.frames.n+' · '+tr('长任务')+' '+(r.capabilities.longTasks?r.longTasks.length:'—')+' · '+tr('丢弃')+' '+a.cuts+' · '+tr('截断')+' '+a.omitted,frame);
 perfNote89(frame,'仅分析保留样本。回调间隔不代表屏幕帧率。');
 }
 if(compare){
  perfNote89(box,'同设备同版本，仅比较单项变化。标签不会修改设置。');
  if(!a.comparisons.length){const empty=perfCard89(box,'无匹配对照');perfNote89(empty,'没有符合条件的成对分组。请确认同一操作、输入方式、采样配置及其他条件一致。');perfNote89(empty,'比较玻璃、心率等已记录条件时，保持自动分组（或同一标签），仅改变一个条件。A/B 标签用于其他记录条件完全相同的实验。组间不要清空。')}
  perfNote89(box,'至少需要每组 5 个有效样本；建议重复 10–15 次。');
  for(const p of a.comparisons)perfPair89(box,p,a.cohorts);
  perfDisclosure89(box,tr('全部分组')+' · '+a.cohorts.length,d=>a.cohorts.forEach(c=>perfGroup89(d,c,true)));
 }else{
  const clues=perfCard89(box,'排查线索');perfNote89(clues,'仅为时间关联，需结合追踪核实。');
  const labels={shellMiss:'复查外壳失效条件',repeatLayout:'检查重复底栏布局',editorTail:'打开超过 80 ms，检查编辑器挂载',releaseLT:'松手时段与长任务重叠',touchDelay:'分发超过 32 ms，检查主线程',clickDelay:'分发超过 32 ms，检查主线程',interrupted:'回位中断或缺失'};
  if(!Object.keys(a.rules).length&&!['missingClick','cancelledReturn','unknownReturn'].some(k=>a.interaction90?.[k]?.length))perfNote89(clues,'未发现当前规则标记的线索（不代表无故障）。');
  for(const [key,ids] of Object.entries(a.rules)){if(key==='interrupted')continue;perfDisclosure89(clues,tr(labels[key]||key)+' · '+ids.length,h=>perfRaw89(h,{rule:key,ids}));}
  const hints=a.interaction90||{};
  for(const [key,label] of [['missingClick','侧滑后可能缺失点击'],['cancelledReturn','回位被取消或打断'],['unknownReturn','回位完成事件缺失或超时']]){const ids=hints[key]||[];if(ids.length)perfDisclosure89(clues,tr(label)+' · '+ids.length,h=>{if(key==='missingClick')perfNote89(h,'可能缺失点击仅为线索，不代表按钮一定故障。');perfRaw89(h,ids)})}
  perfHeading89(box,'操作响应');perfNote89(box,'按操作汇总（可能混合运行条件）');
  if(!a.overview.length)perfNote89(box,'无采样记录');
  a.overview.forEach(c=>perfDisclosure89(box,perfKindText89(c.key.kind)+' · '+tr(perfSource89[c.key.source]||c.key.source)+' · '+perfNum89(c.response.p50,' ms')+' · '+c.response.n+'/'+c.total,d=>perfGroup89(d,c)));
  perfDisclosure89(box,tr('缓存明细'),d=>perfRaw89(d,a.cache));
 }
}
function controls885(p){
 // Move existing controls, not their handlers or state. The next-launch wrapper
 // still appends its original button into .perf-controls57 after this function.
 p.classList.add('perf89');
 const [privacy,controls,monitorHint,stats,actions,reportHint]=[...p.children];
 const start=p.querySelector('[data-perf-toggle=sampling]');const dashboard=perfCard89(p,'采样控制');dashboard.append(stats,start,privacy);
 const stateLabel=perfNode89('p','perf-status89',null,dashboard);dashboard.insertBefore(stateLabel,stats);
 const config=perfCard89(p,'采样配置'),host=perfNode89('div','perf885',null,config);
 const group=(parent,name,items,change,cls)=>{
  const section=perfNode89('div','perf-choice89',null,parent);perfHeading89(section,name);
  const grid=perfNode89('div','perf-options89 '+cls,null,section);
  for(const [key,label] of items){const b=perfNode89('button','secondary',null,grid);b.type='button';b.dataset.p885=key;b.dataset.title885=label;if(perfIcons90[key])b.append(perfIcon90(key));perfNode89('span','perf-choice-label90',tr(label),b);b.onclick=()=>{change(key);paint()}}
  return section;
 };
 const modes=group(host,'采样模式',[['standard','标准采样'],['deep','深度采样'],['target','专项采样']],k=>{if(!diagOn57)mode885=k},'perf-three89');
 const hint=perfNode89('p','muted perf-note89',null,modes);
 const scopes=group(host,'专项采样',scopes885.map((k,i)=>[k,['触摸与侧滑','页面切换采样','缓存与渲染','编辑器采样','布局与动画','数据保存采样','心率与悬浮控件','长任务与帧间隔'][i]]),k=>{if(diagOn57)return;if(!scopesOn885.has(k))scopesOn885.add(k);else if(scopesOn885.size>1)scopesOn885.delete(k)},'perf-two89');
 config.append(controls,monitorHint);
 const advanced=perfNode89('details','perf-disclosure89 perf-advanced89',null,config);perfText89('summary','','高级实验设置',advanced);
 const tags=group(advanced,'实验标签',[['auto','按条件自动分组'],['A','A 组'],['B','B 组']],k=>{if(k!==label885){label885=k;if(diagOn57)segment885('label')}},'perf-three89');
 perfNote89(advanced,'比较玻璃、心率等已记录条件时，保持自动分组（或同一标签），仅改变一个条件。A/B 标签用于其他记录条件完全相同的实验。组间不要清空。');perfNote89(advanced,'同设备同版本，仅比较单项变化。标签不会修改设置。');
 const cqSection=perfNode89('div','perf-choice89',null,advanced);
 perfHeading89(cqSection,'Core Quality · V108');
 const cqGrid=perfNode89('div','perf-options89 perf-two89',null,cqSection);
 const cqBtns=['FastDOM','Motion'].map((name,i)=>{const b=perfNode89('button','secondary',name,cqGrid);b.type='button';b.dataset.p885='cq107-'+name;b.onclick=()=>{if(diagOn57)return;const x=window.MJCQ107.status();window.MJCQ107.setMode(i===0?!x.layout:x.layout,i===1?!x.motion:x.motion);paint()};return b});
 const cqNewBtns=[['virtual','TanStack Virtual'],['glass','轻量玻璃']].map(([key,name])=>{const b=perfNode89('button','secondary',name,cqGrid);b.type='button';b.dataset.p885='cq108-'+key;b.onclick=()=>{if(diagOn57)return;window.MJCQ108.setMode(key,!window.MJCQ108.status()[key]);paint()};return [key,b]});
 const cqHint=perfNode89('p','muted perf-note89',null,cqSection);
 const cqNewHint=perfNode89('p','muted perf-note89',null,cqSection);
 const result=perfCard89(p,'采样结果');const buttons=perfNode89('div','perf-result89',null,result);
 for(const [key,label,desc] of [['analysis','性能分析总览','查看响应、活动帧间隔及排查线索'],['compare','采样对照分析','比较同条件下的单项变化']]){const b=perfNode89('button','secondary perf-result-button89',null,buttons);b.type='button';b.dataset.p885=key;perfText89('span','',label,b);perfText89('small','muted',desc,b);b.onclick=()=>summary885(key==='compare')}
 const live=perfNode89('p','muted perf-note89',null,result);result.append(actions,reportHint);perfNote89(result,'先停止再导出；锁定或退出前完成导出。');
 // Preserve the legacy b element and data attributes for the original refresh path.
 start.classList.add('perf-start89');
 const startText=start.querySelector('span');
 for(const [el,key] of [[privacy,'仅在本次运行中采样；关闭后保留数字报告，锁定应用或退出时清空。'],[monitorHint,'帧回调估计（开启监视器会增加少量开销）'],[reportHint,'报告不包含日记内容、标识或密码。帧回调不是实际屏幕显示时间。']])el.dataset.perfText89=key;
 for(const [k,key] of [['operations','已采集操作'],['longtasks','长任务'],['avg','点击中位数'],['p95','P95响应']])p.querySelector('[data-perf-stat='+k+']').previousElementSibling.dataset.perfText89=key;
 for(const [k,key] of [['refresh','刷新采样统计'],['records','查看采样记录'],['export','导出性能采样'],['clear','清空采样记录']])p.querySelector('[data-perf-action='+k+']').dataset.perfText89=key;
 let frameCache103=null;
 function paint(){
  for(const el of p.querySelectorAll('[data-perf-text89]')){const t=tr(el.dataset.perfText89);if(el.textContent!==t)el.textContent=t}
  for(const [sel,key] of [['[data-perf-toggle=monitor] span','悬浮性能监视器'],['[data-perf-toggle=next-launch] span','下次启动自动采样'],['[data-perf-toggle=next-launch]+small','一次性采样：退出后重新打开应用；如启用应用锁，则解锁后开始。']]){const el=p.querySelector(sel);if(el&&el.textContent!==tr(key))el.textContent=tr(key)}
  stateLabel.textContent=tr(diagOn57?'正在采样':sample885.segments.data.length?'已停止采样':'未开始采样');startText.textContent=tr(diagOn57?'停止采样':'开始采样');
  modes.firstChild.textContent=tr(diagOn57?'停止采样后可切换模式':'采样模式');hint.textContent=tr(perfModeHelp89[mode885]);scopes.hidden=mode885!=='target';scopes.firstChild.textContent=tr('专项采样')+' · '+tr('已选专项')+' '+scopesOn885.size+'/8';
  for(const b of p.querySelectorAll('[data-title885]')){const k=b.dataset.p885;const label=b.querySelector('.perf-choice-label90');if(label.textContent!==tr(b.dataset.title885))label.textContent=tr(b.dataset.title885);b.disabled=diagOn57&&(modes.contains(b)||scopes.contains(b));b.setAttribute('aria-pressed',String(scopes.contains(b)?scopesOn885.has(k):modes.contains(b)?k===mode885:k===label885))}
  const cq=window.MJCQ107.status();cqBtns.forEach((b,i)=>{const available=i===0?cq.fastdomAvailable&&!cq.layoutFailed:cq.motionAvailable&&!cq.motionFailed;b.disabled=diagOn57||!available;b.setAttribute('aria-pressed',String(available&&(i===0?cq.layout:cq.motion)))});cqHint.textContent='Session A/B · FastDOM: '+(cq.layoutFailed?'fallback':!cq.fastdomAvailable?'unavailable':cq.layout?'ON':'OFF')+' · Motion: '+(cq.motionFailed?'fallback':!cq.motionAvailable?'unavailable':cq.motion?'ON':'OFF');
  const cqNew=window.MJCQ108.status();for(const [k,b] of cqNewBtns){const ok=cqNew[k+'Available']&&(k!=='virtual'||!cqNew.virtualFailed);b.disabled=diagOn57||!ok;b.setAttribute('aria-pressed',String(ok&&cqNew[k]))}cqNewHint.textContent='TanStack: '+(cqNew.virtualFailed?'fallback':!cqNew.virtualAvailable?'unavailable':cqNew.virtual?'ON':'OFF')+' · 轻量玻璃: '+(cqNew.glass?'ON':'OFF')+' · 单列索引 · 轻量玻璃仅视觉优先模式 · 重启恢复默认';
  const data=sample885.frames.data,last=data.at(-1),prev=frameCache103;const f=prev&&prev.data===data&&prev.last===last&&prev.length===data.length?prev.stats:frames885(data.map(x=>x.interval));frameCache103={data,last,length:data.length,stats:f};const rows=diagRows57.filter(x=>x.cache.some(c=>c.layer==='page-shell:home'));
  const drop=diagDropped57+diagTasksDropped57+diagWorkDropped58+diag88Dropped+['frames','details','segments','gestures'].reduce((n,k)=>n+sample885[k].dropped,0)+diagRows57.reduce((n,r)=>n+r.omittedSpans+(r.omittedCache||0)+(r.omittedCss||0),0);
  live.textContent=tr('慢回调')+' (>24 ms) '+(f.n?perfPct89(f.slowRatio):'—')+' · '+tr('外壳命中')+' '+rows.filter(x=>x.cache.some(c=>c.layer==='page-shell'&&c.result==='mounted')).length+'/'+rows.length+' · '+tr('丢弃或截断')+' '+drop;
 }
 p.paint885=paint;paint();
}
const panelStyle885=document.createElement('style');
panelStyle885.textContent=`
.perf89{display:grid;gap:12px}.perf89 .perf-card89,.perf-analysis89 .perf-card89{min-width:0;border:1px solid var(--border);border-radius:var(--r,14px);padding:12px;display:grid;gap:9px;background:color-mix(in srgb,var(--surface) 30%,transparent)}
.perf89 .perf-heading89,.perf-analysis89 .perf-heading89{font-size:1em;font-weight:650;margin:0;overflow-wrap:anywhere}.perf89 .perf-note89,.perf-analysis89 .perf-note89{font-size:.83em;line-height:1.45;margin:0;white-space:normal;overflow-wrap:anywhere}.perf89 .perf-status89{font-weight:650;margin:0;color:var(--accent)}
.perf89 .perf885,.perf89 .perf-choice89,.perf89 .perf-result89{display:grid;gap:8px;min-width:0}.perf89 .perf-options89{display:grid;gap:6px}.perf89 .perf-three89{grid-template-columns:repeat(3,minmax(0,1fr))}.perf89 .perf-two89{grid-template-columns:repeat(2,minmax(0,1fr))}.perf89 .perf-options89 button{min-width:0;padding:9px 5px;min-height:44px;height:auto;white-space:normal;overflow-wrap:anywhere;font-size:.85em;line-height:1.3}
:is(#app,#overlay) .perf89 button[data-p885][aria-pressed=true]{background:color-mix(in srgb,var(--accent) 22%,var(--surface))!important;color:var(--fg)!important;box-shadow:none!important;border-color:var(--accent)!important;outline:0!important;font-weight:650}
.perf89 button[data-p885][aria-pressed=true]::before{content:'✓ ';color:var(--accent)}.perf89 button:disabled{opacity:.65}.perf89 [hidden]{display:none!important}
:is(#app,#overlay) .perf89 .perf-start89{background:var(--accent)!important;color:var(--accentfg)!important;justify-content:center;min-height:46px;font-weight:650}.perf89 .perf-start89 b{display:none}.perf89 .perf-controls57 .perf-toggle57{min-height:44px}.perf89 .perf-toggle57[aria-pressed=true] b{color:var(--accent)}.perf89 .perf-controls57 .perf-toggle57 b::after{content:'';display:inline-block;width:24px;height:13px;border-radius:20px;margin-inline-start:6px;vertical-align:middle;background:radial-gradient(circle at 7px 50%,var(--muted) 4px,transparent 4.5px),var(--surface2);border:1px solid var(--border)}.perf89 .perf-controls57 .perf-toggle57[aria-pressed=true] b::after{background:radial-gradient(circle at 17px 50%,var(--accentfg) 4px,transparent 4.5px),var(--accent)}
.perf89 .perf-stats57{margin:0}.perf89 .perf-actions57{grid-template-columns:repeat(2,minmax(0,1fr))}.perf89 .perf-actions57 button,.perf89 .perf-result-button89{min-width:0;height:auto;white-space:normal;overflow-wrap:anywhere}.perf89 .perf-result-button89{display:grid;gap:4px;justify-items:start;text-align:start;padding:10px}.perf89 .perf-result-button89 small{font-size:.75em;line-height:1.35;white-space:normal}
.perf-disclosure89{min-width:0;border:1px solid var(--border);border-radius:var(--r,12px);padding:9px;overflow-wrap:anywhere}.perf-disclosure89>summary{cursor:pointer;font-size:.9em;font-weight:600;list-style:revert}.perf-disclosure89[open]>summary{margin-bottom:9px}.perf-disclosure89[open]{display:grid;gap:8px}.perf-raw89{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;font-size:.72em;line-height:1.4;font-variant-numeric:tabular-nums}
.perf-analysis89{display:grid;gap:10px;max-height:62vh;padding:1px 3px 5px 1px;overscroll-behavior:contain}.perf-metrics89{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.perf-metric89{min-width:0;padding:7px 5px;border:1px solid var(--border);border-radius:var(--r,10px)}.perf-metric89 small,.perf-metric89 strong{display:block;overflow-wrap:anywhere}.perf-metric89 small{font-size:.73em;line-height:1.35}.perf-metric89 strong{font-size:.94em;margin-top:4px;font-variant-numeric:tabular-nums}.perf-pair-row89{display:flex;justify-content:space-between;align-items:center;gap:6px;overflow-wrap:anywhere;font-size:.9em}.perf-bar89{height:8px;border-radius:99px;background:var(--surface2);display:flex;overflow:hidden}.perf-bar89 span{height:100%;background:var(--accent);display:block}.perf-bar89 .perf-bar-second89{background:color-mix(in srgb,var(--muted) 75%,var(--accent))}
@media(max-width:340px){.perf89 .perf-three89{grid-template-columns:repeat(3,minmax(0,1fr))}.perf-metrics89{grid-template-columns:repeat(2,minmax(0,1fr))}.perf89 .perf-card89,.perf-analysis89 .perf-card89{padding:8px}}

/* V90 compact layout; keep inherited theme/material and touch targets. */
#app .perf-panel57.perf89{gap:8px;padding:8px;min-width:0}
#app .perf89 .perf-card89{border:0;border-radius:0;padding:8px 2px;background:none;gap:8px}
#app .perf89 .perf-card89+.perf-card89{border-top:1px solid var(--border)}
#app .perf89 .perf-stats57{gap:6px}
#app .perf89 .perf-stats57>div{border:0;background:none;padding:4px 6px}
#app .perf89 .perf-controls57{gap:2px}
#app .perf89 .perf-controls57 .perf-toggle57{background:transparent!important;border:0!important;box-shadow:none!important;padding:6px 2px}
#app .perf89 .perf-controls57 .perf-toggle57 b{font-size:0;line-height:0;flex:none}
#app .perf89 .perf-controls57 .perf-toggle57 b::after{margin:0;width:34px;height:20px;background:radial-gradient(circle at 10px 50%,var(--muted) 6px,transparent 6.5px),var(--surface2)}
#app .perf89 .perf-controls57 .perf-toggle57[aria-pressed=true] b::after{background:radial-gradient(circle at 24px 50%,var(--accentfg) 6px,transparent 6.5px),var(--accent)}
#app .perf89 .perf-options89 button{display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:none!important;outline:0!important;border:1px solid var(--border)!important}
#app .perf89 .perf-options89 button[aria-pressed=true]{border-color:var(--accent)!important;background:color-mix(in srgb,var(--accent) 14%,var(--surface))!important}
#app .perf89 .perf-options89 button::before{content:none}
#app .perf89 .perf-options89 button[aria-pressed=true]::after{content:'✓';color:var(--accent);margin-inline-start:auto;flex:none}
#app .perf89 .perf-two89 button{justify-content:flex-start;padding:7px;min-height:48px;text-align:start}
#app .perf89 .perf-two89 button svg{width:19px;height:19px;flex:none;color:var(--muted)}
#app .perf89 .perf-two89 button[aria-pressed=true] svg{color:var(--accent)}
#app .perf89 .perf-choice-label90{min-width:0;overflow-wrap:anywhere}
#app .perf89 .perf-disclosure89{border:0;border-top:1px solid var(--border);border-radius:0;padding:8px 0}
#app .perf89 .perf-result-button89{padding:9px 2px;background:none!important;border:0!important;box-shadow:none!important;border-bottom:1px solid var(--border)!important;border-radius:0;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center}
#app .perf89 .perf-result-button89 small{grid-row:2;grid-column:1}
#app .perf89 .perf-result-button89::after{content:'›';grid-column:2;grid-row:1/3;color:var(--muted);font-size:1.4em}
#overlay .perf-analysis89{max-height:min(62vh,calc(100dvh - 180px));overflow-y:auto;min-height:0;padding:2px 5px 12px 2px}
#overlay .perf-analysis89 .perf-card89{padding:9px;gap:7px;border-color:color-mix(in srgb,var(--border) 70%,transparent)}
#overlay .perf-analysis89 .perf-metric89{border:0;background:none;padding:5px 2px}
#overlay .perf-analysis89 .perf-disclosure89{border:0;border-bottom:1px solid var(--border);border-radius:0;padding:9px 2px}
#overlay .perf-analysis89 .perf-disclosure89>summary{overflow-wrap:anywhere;line-height:1.45}
`;
document.head.append(panelStyle885);
// A cached settings shell may be painted before insertion; refresh after final
// mount as well. No background timer and no work on non-settings routes.
const perfRenderSettings90=renderSettings;
renderSettings=function(...args){const r=perfRenderSettings90.apply(this,args);if(detail55==='perfT7B3'||state.settings.settingsMode56==='classic'){const p=app.querySelector('.perf-panel57');if(p&&!p.closest('[hidden]'))diagRefreshUI57()}return r};
// Final route statistics can land after the settings shell is mounted. Refresh
// once when that operation completes, outside its timing window. Coalesce only
// the already completed operations; do not install a recurring timer.
let perfRefreshQueued90=false;
const perfFinishOp90=diagFinish57;
diagFinish57=function(op,status){const r=perfFinishOp90(op,status);if(view==='settings'&&(detail55==='perfT7B3'||state.settings.settingsMode56==='classic')&&!perfRefreshQueued90){perfRefreshQueued90=true;queueMicrotask(()=>{perfRefreshQueued90=false;if(view==='settings'&&(detail55==='perfT7B3'||state.settings.settingsMode56==='classic')){const p=app.querySelector('.perf-panel57');if(p&&!p.closest('[hidden]'))diagRefreshUI57()}})}return r};
