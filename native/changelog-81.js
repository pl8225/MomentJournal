/* Condensed, source-grounded historical release notes; independent candidate line. */
const changelog81=[
 ["V135","1.28.0",{"zh-CN":["编辑正文时点「新增一行」，光标直接进入新行；从其他位置新增不会主动拉起键盘。","记心情时可直接选择中间的 5 分；添加自定义感受后能在原位置继续输入。","心情日历的日期、评分说明和选中状态随界面语言显示。"],"zh-TW":["編輯內文時點「新增一行」，游標直接進入新行；從其他位置新增不會主動叫出鍵盤。","記心情時可直接選擇中間的 5 分；新增自訂感受後能在原位置繼續輸入。","心情日曆的日期、評分說明和選取狀態隨介面語言顯示。"],"en":["Add a row while writing to move the cursor straight into it. Adding from elsewhere does not request the keyboard.","Choose the midpoint score of 5 directly. After adding a custom feeling you can keep typing in the same field.","Mood calendar dates, score descriptions and selection feedback follow your interface language."],"ja":["本文の編集中に行を追加すると、その行にカーソルが移ります。それ以外の場所から追加してもキーボードは開きません。","気分スコアの中央の5点を直接選べます。自分の気持ちを追加した後も同じ欄で入力を続けられます。","気分カレンダーの日付、スコアの説明、選択状態の表示が画面の言語に合わせて切り替わります。"]}],
 ["V134","1.28.0",{"zh-CN":["在测量或物质记录里输入时，键盘不再把窗口挤成窄条，备注和保存按钮仍可使用。","使用 Esc 取消中文组字时，不再误关编辑窗口。"],"zh-TW":["在測量或物質紀錄中輸入時，鍵盤不再把視窗擠成窄條，備註和儲存按鈕仍可使用。","使用 Esc 取消中文組字時，不再誤關編輯視窗。"],"en":["The keyboard no longer squeezes measurement and substance forms into a strip. Notes and Save stay accessible.","Pressing Esc to cancel IME composition no longer dismisses the editing dialog."],"ja":["測定・物質の記録で入力中に画面が細くつぶれず、メモ欄と保存ボタンを操作できます。","変換を Esc で取り消しても、編集画面は閉じなくなりました。"]}],
 ["V133","1.28.0",{"zh-CN":["导出完整备份时，文件保存并校验后才会提示成功。","取消保存会保留备份窗口；写入失败时可直接重试。"],"zh-TW":["匯出完整備份時，檔案儲存並驗證後才會提示成功。","取消儲存會保留備份視窗；寫入失敗時可直接重試。"],"en":["Full backups now report success only after the file has been saved and verified.","Cancelling leaves the backup dialog open. If saving fails, you can retry."],"ja":["完全バックアップは、ファイルの保存と検証が終わってから完了を表示します。","保存をキャンセルしても画面は閉じません。書き込みに失敗した場合は再試行できます。"]}],
 ["V132","1.28.0",{"zh-CN":["修正编辑时保存提示让顶部栏和工具栏跳动的问题。"],"zh-TW":["修正編輯時儲存提示造成頂部列和工具列跳動的問題。"],"en":["Keep the editor header and toolbar steady during autosave."],"ja":["自動保存中に編集画面のヘッダーとツールバーが跳ねる問題を修正。"]}],
 ["V131","1.28.0",{"zh-CN":["改进心率采集和存档通信异常的恢复，避免重复或错误归档。","修正体征拖动、输入菜单避让、正文查找和心情热图的边界问题。"],"zh-TW":["改善心率採集和存檔通訊异常的恢復，避免重複或錯誤歸檔。","修正體徵拖動、輸入選單避讓、正文查找及心情熱圖的邊界問題。"],"en":["Improve recovery from heart recording and archive communication errors.","Fix edge cases in vital range gestures, input dialogs, editor find and mood heatmaps."],"ja":["心拍記録と保存時の通信エラーからの復旧を改善しました。","バイタル範囲操作、入力メニュー、本文検索、気分ヒートマップの境界条件を修正しました。"]}],
 ["V130","1.28.0",{"zh-CN":["心率采集写入加密检查点，异常退出后恢复到心率档案。"],"zh-TW":["心率採集寫入加密檢查點，異常退出後恢復至心率檔案。"],"en":["Checkpoint heart recordings in encrypted storage and recover interrupted sessions."],"ja":["心拍記録を暗号化保存し、中断した記録を復元します。"]}],
 ["V129","1.28.0",{"zh-CN":["优化心情胶囊、心情日历及体征双滑块交互。","增加顶部正文查找栏，编辑中保留查找会话。","改进输入型菜单的键盘避让候选机制，新建实际摄入默认口服。"],"zh-TW":["改善心情膠囊、心情日曆及體徵雙滑點操作。","新增頂部正文查找列，編輯中保留查找工作階段。","改善輸入選單的鍵盤避讓候選機制，新建實際攝入預設口服。"],"en":["Refine mood chips, mood calendar and vital-sign range controls.","Add a top find bar and keep the search session during editing.","Improve candidate keyboard avoidance for input dialogs; default new intakes to oral."],"ja":["気分チップ、気分カレンダー、バイタル範囲スライダーの操作を改善。","本文検索バーを上部に追加し、編集中も検索を保持。","入力メニューのキーボード回避を改善する候補実装。新規摂取の既定経路は経口。"]}],
 ["V128","1.28.0",{"zh-CN":["日历加入心情视图，再次轻点底部日历或心情即可切换，下次打开保留选择。","支持独立记心情、关联记录行、补记和按月回顾。","撤销与重做移至编辑页顶部，轻点空白可取消选行。"],"zh-TW":["日曆新增心情檢視與回顧，支援關聯記錄列。","復原與重做移到頂部，輕觸空白取消選取。"],"en":["Switch calendar views by tapping the active tab. Log moods independently or with a journal row.","Undo and redo moved to the top. Tap blank space to deselect rows."],"ja":["カレンダーに気分の記録と振り返りを追加。","元に戻す・やり直すを上部に移動。空白をタップして選択を解除。"]}],
 ["V125","1.27.1",{"zh-CN":["改进键盘展开时的定位和进出编辑动画。","更新提示更易阅读。修复备注圆点和文字显示，新增备注排列选项。"],"zh-TW":["改善鍵盤展開時的定位和進出編輯動畫。","更新提示更易閱讀。修正備註圓點和文字顯示，新增備註排列選項。"],"en":["Improved positioning as the keyboard opens and transitions into and out of editing.","Clearer update notes. Fixed note chip labels and dots and added alignment options."],"ja":["キーボード表示時の行位置と編集画面の切り替えを改善しました。","更新内容を読みやすくし、メモの文字と丸印の表示を修正しました。配置も選べます。"]}],
 ["V124","1.27.0",{"zh-CN":["恢复正式版本编号。测试版中忽略的更新不再影响正式版提醒。"],"zh-TW":["恢復正式版本編號。測試版中略過的更新不再影響正式版提醒。"],"en":["Restored regular version numbering. Updates ignored in the test build no longer affect release notifications."],"ja":["通常のバージョン番号に戻しました。テスト版で見送った更新は正式版の通知に影響しません。"]}],
 ["V123","1.0",{"zh-CN":["更新检查测试版；调整备注样式和采样箭头。"],"zh-TW":["更新檢查測試版；調整備註樣式與取樣箭頭。"],"en":["Update-check test build; note styles and sampling arrow."],"ja":["更新確認テスト版。メモ表示と矢印を調整。"]}],
 ["V122","1.26.10",{"zh-CN":["统一更新日志和性能采样箭头，优化备注胶囊与采样选项圆角。","新增 GitHub 版本检查与更新提醒。"],"zh-TW":["統一更新日誌與效能取樣箭頭，改善備註膠囊與選項圓角。","新增 GitHub 版本檢查與更新提醒。"],"en":["Refined disclosure arrows, note chips and sampling controls.","Added GitHub release checks and update reminders."],"ja":["展開矢印、メモチップ、計測項目の角丸を改善。","GitHub の更新確認と通知を追加。"]}],
 ["V121","1.26.9",{"zh-CN":["改进键盘展开时的定位响应、编辑进出动画和页面渲染。"],"zh-TW":["改善鍵盤展開時的定位反應、進出編輯器的動畫與頁面繪製。"],"en":["Improved keyboard positioning, transitions into and out of the editor, and page rendering."],"ja":["キーボード表示時の位置調整、編集画面への出入りのアニメーション、ページの描画を改善しました。"]}],
 ["V120","1.26.8",{"zh-CN":["减少输入法展开时编辑行重复定位。改善工具栏横滑响应和中篇记录打开速度。"],"zh-TW":["減少鍵盤展開時編輯列重複定位。改善工具列的滑動反應與中篇記錄開啟速度。"],"en":["Reduced competing scroll adjustments as the keyboard opens. Improved toolbar swipes and opening medium-length entries."],"ja":["キーボード表示時の編集行の重複した位置調整を抑えました。ツールバーの横スクロールと中程度の長さの記録の表示を改善しました。"]}],
 ["V119","1.26.7",{"zh-CN":["减少心率档案和回收站多选时的重复查找。","改善长记录的打开、输入和吸顶滚动，减少日历重复计算。"],"zh-TW":["減少心率檔案與資源回收筒多選時的重複查找。","改善長記錄的開啟、輸入及捲動，減少日曆重複計算。"],"en":["Reduced repeated lookups when selecting items in heart rate history and the recycle bin.","Improved long entry opening, typing and sticky scrolling, and reduced repeated calendar calculations."],"ja":["心拍数の履歴とごみ箱で複数選択時の重複処理を削減しました。","長い記録の表示、入力、スクロールを改善し、カレンダーの重複処理を減らしました。"]}],
 ["V118","1.26.6",{"zh-CN":["改善打开记录和返回档案的过渡，修复列表位置偏移。"],"zh-TW":["改善開啟記錄和返回檔案的過場，修正清單位置偏移。"],"en":["Smoother journal transitions and steadier list positions on return."],"ja":["記録を開くときの動きと、一覧に戻るときの位置ずれを改善しました。"]}],
 ["V117","1.26.5",{"zh-CN":["改进键盘展开及切换编辑行时的自动定位。"],"zh-TW":["改善鍵盤展開及切換編輯行時的自動定位。"],"en":["Improved row positioning when the keyboard opens or focus changes."],"ja":["キーボード表示時や編集行の切り替え時の自動位置調整を改善しました。"]}],
 ["V116","1.26.4",{"zh-CN":["改进连续切页、设置导航和弹窗的动画衔接。","减少瀑布流滚动和长正文打开时的重复布局，改善键盘遮挡时的行定位。"],"zh-TW":["改善連續切頁、設定導覽和彈窗的動畫銜接。","減少瀑布流捲動和開啟長文時的重複排版，改善鍵盤遮擋時的行定位。"],"en":["Smoother transitions when switching pages, navigating settings and dismissing dialogs.","Reduce repeated layout in masonry lists and long entries. Keep obscured rows visible as the keyboard opens."],"ja":["連続したページ切り替え、設定画面の移動、ダイアログを閉じる際の動きを改善しました。","一覧スクロールと長文表示時の再レイアウトを削減し、キーボードに隠れた行の位置調整を改善しました。"]}],
 ["V115","1.26.3",{"zh-CN":["重新设计编辑行定位。键盘展开时等待可视区域稳定，长行优先显示光标。","新增行时不强制弹出键盘，手动滑动可随时中断定位。","恢复记录遇到编号冲突时，保留回收站副本。导出文件改为分块读回校验。"],"zh-TW":["重新設計編輯行定位，等待鍵盤穩定後捲動，長行優先顯示游標。","新增行不強制喚起鍵盤，手動捲動可中斷定位。","還原記錄遇到編號衝突時，保留資源回收筒副本。匯出檔案改為分段讀回驗證。"],"en":["Rework editor positioning around keyboard changes and the caret in long rows.","New rows do not force the keyboard open. Drag to stop automatic scrolling.","Keep the recycled copy when record IDs conflict. Verify exported files in chunks."],"ja":["キーボードの表示が安定してから編集行を移動し、長い行ではカーソルを優先します。","行追加時にキーボードを強制表示せず、手動スクロールで移動を中断できます。","記録の ID が重複する場合はゴミ箱のコピーを保持します。書き出したファイルを分割して読み戻し、検証します。"]}],
 ["V114","1.26.2",{"zh-CN":["从记录返回档案或日历时，优先加载原卡片附近的内容，减少重复滚动。","减少页面切换时重复筛选、排序和查找卡片的开销。"],"zh-TW":["從記錄返回檔案或日曆時，優先載入原卡片附近的內容，減少重複捲動。","減少頁面切換時重複篩選、排序和尋找卡片的開銷。"],"en":["Render nearby cards first when returning to an archive or calendar entry.","Reduce redundant filtering, sorting and DOM queries on page changes."],"ja":["一覧やカレンダーに戻るとき、元のカード周辺を優先して表示します。","画面切替時の重複した絞り込み、並べ替え、カード検索を減らしました。"]}],
 ["V113","1.26.1",{"zh-CN":["仅阅读时，返回档案优先单独保存阅读位置，减少整份日记的重复写入。","优化键盘弹出时的记录行定位，减少先跳动再回滚的情况。","精简性能采样面板的慢回调比例计算。"],"zh-TW":["僅閱讀時，返回檔案優先單獨儲存閱讀位置，減少整份日記的重複寫入。","改善鍵盤彈出時的記錄行定位，減少畫面來回捲動。","精簡效能採樣面板的慢回呼比例計算。"],"en":["Save reading positions separately to avoid rewriting the journal after reading.","Reduce backtracking when the keyboard opens in the editor.","Skip unnecessary sorting in the live sampling panel."],"ja":["閲覧後は読んでいた位置を個別に保存し、日記全体の再書き込みを減らしました。","キーボード表示時のスクロールの揺れを抑えました。","計測パネルで不要な並べ替えを省きました。"]}],
 ["V112","1.26.0",{"zh-CN":["整理 1.26.0 正式版本，保留 RC1 的功能、外观与数据安全机制。","关于页支持开发入口跳转至项目支持页面；赞赏完全自愿。"],"zh-TW":["整理 1.26.0 正式版本，保留 RC1 的功能、外觀與資料安全機制。","關於頁支援開發入口連至專案支援頁面；贊賞完全自願。"],"en":["Prepare version 1.26.0 while preserving the RC1 features, appearance and data protection.","The About support button opens the project support page; donations are entirely optional."],"ja":["1.26.0 正式版を整理し、RC1 の機能、外観、データ保護を維持。","情報画面からプロジェクトの支援ページを開けます。支援は任意です。"]}],
 ["V111","RC1 · Trial08 B12",{"zh-CN":["补齐更新日志，冻结功能并整理正式候选版；保留现有性能采样面板与数据安全机制。"],"zh-TW":["補齊更新日誌，凍結功能並整理正式候選版；保留現有效能取樣面板與資料安全機制。"],"en":["Complete release history and freeze features for RC1; retain the sampling panel and data safety mechanisms."],"ja":["更新履歴を補完し、RC1として機能を凍結。計測画面とデータ保護機構を維持。"]}],
 ["V110","Beta 6 · Trial08 B11",{"zh-CN":["统一性能采样四分组界面，新增全部采样 ZIP 导出；批量插入虚拟列表节点，减少浮动控件重复几何读取。"],"zh-TW":["統一效能取樣四分組介面，新增全部取樣 ZIP 匯出；批次插入虛擬清單節點，減少浮動控制項重複幾何讀取。"],"en":["Unify the four-section sampling panel and add ZIP export; batch virtual-list insertion and reduce repeated floating-control geometry reads."],"ja":["計測画面を4区分に統合し、ZIP出力を追加。仮想リストの一括挿入と浮動コントロールの計測を改善。"]}],
 ["V109","Beta 5 · Trial08 B10",{"zh-CN":["回退至 V106 技术基线，移除 V107/V108 实验依赖；增加原生窗口帧采样、Perfetto 兼容时间线和系统追踪配置导出。"],"zh-TW":["回退至 V106 技術基線，移除 V107/V108 實驗依賴；新增原生視窗影格取樣、Perfetto 相容時間軸與系統追蹤設定匯出。"],"en":["Restore V106 architecture and remove V107/V108 experimental dependencies; add native window timing, Perfetto-compatible timeline and system-trace configuration export."],"ja":["V106の構成に戻し、V107/V108の実験依存を削除。ネイティブウィンドウ計測、Perfetto互換タイムライン、システムトレース設定の出力を追加。"]}],
 ["V108","Beta 4 · Trial08 B09 / Fix1",{"zh-CN":["实验性接入 TanStack Virtual Core、扩展 Motion 导航动画及轻量玻璃；Fix1 修正测试数据初始化。实验后来撤回。"],"zh-TW":["實驗性接入 TanStack Virtual Core、擴充 Motion 導覽動畫及輕量玻璃；Fix1 修正測試資料初始化。實驗後續撤回。"],"en":["Experiment with TanStack Virtual Core, extended Motion navigation and lighter glass; Fix1 normalizes test fixtures. Experiments later withdrawn."],"ja":["TanStack Virtual Core、Motionナビゲーション、軽量ガラスを試験。Fix1でテストデータを修正。後に実験を撤回。"]}],
 ["V107","Beta 3 · Trial08 B08 / Fix1",{"zh-CN":["实验性接入 FastDOM 与 Motion；Fix1 改善动画结束后的样式清理。实验后来撤回。"],"zh-TW":["實驗性接入 FastDOM 與 Motion；Fix1 改善動畫結束後的樣式清理。實驗後續撤回。"],"en":["Experiment with FastDOM and Motion; Fix1 improves animation style cleanup. Experiments later withdrawn."],"ja":["FastDOMとMotionを試験。Fix1でアニメーション後のスタイル復元を改善。後に実験を撤回。"]}],
 ["V106","Beta 2 · Trial08 B07",{"zh-CN":["增加编辑行即时可见性保护，减少输入法变化期间的遮挡和不必要定位；保留稳定后定位。"],"zh-TW":["新增編輯行即時可見性保護，減少輸入法變化期間的遮擋與不必要定位；保留穩定後定位。"],"en":["Add immediate editor visibility protection during keyboard changes; retain final positioning after stabilization."],"ja":["キーボード変化中の編集行の可視性を保護し、安定後の位置調整を維持。"]}],
 ["V105","Beta 1 · Trial08 B06",{"zh-CN":["完善首次编辑定位、键盘几何变化及旧位置恢复竞争保护；改善新增行动画。"],"zh-TW":["完善首次編輯定位、鍵盤幾何變化及舊位置恢復競爭保護；改善新增行動畫。"],"en":["Refine first edit positioning, keyboard geometry and restoration races; improve new-row animation."],"ja":["初回編集位置、キーボード形状、位置復元の競合を改善。行追加アニメーションを調整。"]}],
 ["V104","Alpha 8 · Trial08 B05",{"zh-CN":["更新官方推荐与默认配置，改善编辑定位安全区及连续新增行锚定。"],"zh-TW":["更新官方推薦與預設設定，改善編輯定位安全區及連續新增行錨定。"],"en":["Update recommended and default settings; improve editor safe-area positioning and repeated row insertion anchoring."],"ja":["推奨・既定設定を更新し、編集位置の安全領域と連続行追加のアンカーを改善。"]}],
 ["V103","Alpha 8 · Trial08 B04",{"zh-CN":["完善智能虚拟列表策略、高度预测、列表渲染模式菜单及采样清空确认；优化长正文阅读与编辑关联查询。"],"zh-TW":["完善智慧虛擬清單策略、高度預測、清單渲染模式選單及取樣清空確認；最佳化長正文閱讀與編輯關聯查詢。"],"en":["Refine smart virtualization, height estimates, render-mode selection and clear confirmation; optimize long reading and editor lookups."],"ja":["仮想リストの自動判定、高さ推定、描画モード、消去確認を改善。長文閲覧と編集時の関連検索を最適化。"]}],
 ["V102","Alpha 8 · Trial08 B03",{"zh-CN":["增加瀑布流虚拟渲染候选，改善网格测量、滚动锚点及采样几何读取调度。"],"zh-TW":["新增瀑布流虛擬渲染候選，改善網格測量、捲動錨點與取樣幾何讀取排程。"],"en":["Add experimental virtual masonry; refine grid measurement, scroll anchors and sampling geometry scheduling."],"ja":["段組み仮想描画を試験導入し、グリッド計測、スクロールアンカー、計測の読み取りを改善。"]}],
 ["V101","Alpha 8 · Trial08 B02",{"zh-CN":["扩展单列及按行网格虚拟化，完善列表渲染模式设置、缓存回退及工具栏滚动调度。"],"zh-TW":["擴充單列及按行網格虛擬化，完善清單渲染模式設定、快取回退及工具列捲動排程。"],"en":["Extend single-column and row-grid virtualization; refine render settings, cache fallback and toolbar scrolling."],"ja":["単列と行グリッドの仮想化を拡張し、描画設定、キャッシュのフォールバック、ツールバースクロールを改善。"]}],
 ["V100","Alpha 8 · Trial08 B01",{"zh-CN":["修复筛选后虚拟列表失效，完善列表渲染模式保存与解锁恢复。","减少滚动观察器计时器调度，细分工具栏响应采样。"],"zh-TW":["修復篩選後虛擬列表失效，完善渲染模式儲存與解鎖恢復。","減少滾動觀察器排程，細分工具列回應取樣。"],"en":["Restore virtual rendering after filtering; persist rendering mode and restore it after unlock.","Reduce scroll-observer timer churn and split toolbar response timing."],"ja":["絞り込み後の仮想描画を修正し、描画モードの保存とロック解除後の復元に対応。","スクロール監視のタイマー処理を削減し、ツールバーの計測を細分化。"]}],
 ["V99","Trial07 B46",{"zh-CN":["虚拟列表窗口与测量实验、收藏局部缓存、工具栏滑动调度及采样。"],"zh-TW":["虛擬列表視窗與測量實驗、收藏局部快取、工具列滑動及取樣。"],"en":["Virtual-window measurement experiment, local favorite cache, toolbar scheduling and diagnostics."],"ja":["仮想リスト計測、ツールバーと診断の改善。"]}],
 ["V98","Trial07 B45",{"zh-CN":["虚拟列表独立实验、日历收藏局部刷新及采样完善。"],"zh-TW":["虛擬列表獨立實驗、日曆收藏局部更新及取樣完善。"],"en":["Opt-in virtual list, local calendar favorite update and diagnostics."],"ja":["仮想リスト実験と計測改善。"]}],
 ["V97","Trial07 B44",{"zh-CN":["列表实测高度提前复用与采样完善。"],"zh-TW":["列表實測高度提前重用與取樣完善。"],"en":["Measured list height reuse and sampling improvements."],"ja":["リスト高さの再利用と計測改善。"]}],
 ["V96","Trial07 B43",{"zh-CN":["交互生命周期采样：点击、菜单、滚动、工具栏、导航与解锁桥接。","修正长阻塞后迟到的同手势兼容点击。"],"zh-TW":["互動生命週期取樣及延遲相容點擊修正。"],"en":["Interaction lifecycle sampling and late compatibility click deduplication."],"ja":["操作ライフサイクル計測と遅延クリック重複修正。"]}],
 ["V95","Trial07 B42",{"zh-CN":["普通档案与日历列表共享实测渲染隔离，适配日历侧滑几何复用。","增加按列表规模分析与高耗时探针保留。"],"zh-TW":["普通檔案與日曆列表共用實測渲染隔離。","增加按列表規模分析與高耗時探針保留。"],"en":["Share measured list rendering isolation between archive and calendar.","Add list-size analysis and bounded slow-probe retention."],"ja":["アーカイブとカレンダーで計測済み描画分離を共有。","一覧規模別分析と低速プローブの保持を追加。"]}],
 ["V94","Trial07 B41",{"zh-CN":["保留长档案列表多选期间的实测渲染隔离，减少屏幕外卡片参与布局绘制。","记忆采样模式、专项、追踪、监视器及实验标签；一次性启动采样仍需手动开启。"],"zh-TW":["保留長檔案列表多選期間的實測渲染隔離。","記憶取樣模式、專項、追蹤、監視器及實驗標籤。"],"en":["Keep measured rendering isolation in long flat archives during selection.","Remember sampling mode, scopes, tracing, monitor and experiment label."],"ja":["長いアーカイブの複数選択中も計測済み描画分離を維持。","計測モード、対象、追跡、モニター、ラベルを記憶。"]}],
 ["V93","Trial07 B40",{"zh-CN":["扩展档案分组、最近打开及筛选菜单侧滑后点击恢复。","减少侧滑首帧同步几何读取，下一帧重新验证。","新增控件结果观察、未知点击候选及采样完整性统计。"],"zh-TW":["擴展檔案分組、最近開啟及篩選選單側滑後點擊恢復。","減少側滑首幀同步幾何讀取，下一幀重新驗證。","新增控制項結果觀察、未知點擊候選及取樣完整性統計。"],"en":["Extend post-swipe recovery to archive grouping, recent and filter menus.","Reduce first-frame synchronous geometry reads; revalidate next frame.","Add observed control outcomes, unclassified tap candidates and sampling completeness."],"ja":["アーカイブのグループ・最近開いた項目・絞り込みのタップ復旧を拡張。","スワイプ直後の同期計測を減らし、次のフレームで再検証。","操作結果、未分類タップ候補、計測完全性の統計を追加。"]}],
 ["V92","Trial07 B39",{"zh-CN":["扩展侧滑后首次触摸恢复至档案及日历页面控件。","减少可选交互追踪的重复监听，完善轻微移动识别及缓冲区。","继承原签名云端构建修正，侧滑流畅度待真机确认。"],"zh-TW":["擴展側滑後首次觸控恢復至檔案及日曆頁面控制項。","減少互動追蹤的重複監聽，改善輕微移動辨識及緩衝區。","延續原簽名雲端建置修正，流暢度待實機確認。"],"en":["Extend post-swipe tap recovery to archive and calendar controls.","Reduce duplicate tracing work and improve small-motion detection and buffering.","Retain original-signature cloud build fixes; device smoothness pending."],"ja":["スワイプ後のタップ復旧をアーカイブとカレンダーの操作に拡張。","追跡の重複処理を削減し、微小移動とバッファーを改善。","元の署名でのクラウドビルド修正を継承。実機確認待ち。"]}],
 ["V91","Trial07 B38",{"zh-CN":["扩展可选交互追踪、菜单细节与云端构建支持。"],"zh-TW":["擴展可選互動追蹤、選單細節與雲端建置支援。"],"en":["Optional interaction tracing, sampling UI refinements and cloud build support."],"ja":["任意の操作追跡、計測画面の改善、クラウドビルド対応。"]}],
 ["V90","Trial07 B37",{"zh-CN":["修复编辑页返回顶部拖动路径，完善侧滑后首次触摸恢复及性能采样界面。"],"zh-TW":["修復編輯頁返回頂部拖動路徑，完善側滑後首次觸控恢復及效能取樣介面。"],"en":["Editor scroll-to-top drag wiring, post-swipe tap recovery and sampling UI refinements."],"ja":["編集画面の先頭ボタンドラッグ、スワイプ後のタップ復旧と計測画面を改善。"]}],
 ["V89","Trial07 B36",{"zh-CN":["重构性能采样页面、分析总览和对照分析，保留原采样引擎及导出格式。"],"zh-TW":["重構效能取樣頁面、分析總覽和對照分析，保留原取樣引擎及匯出格式。"],"en":["Redesigned sampling controls, overview and comparisons while preserving the sampling engine and export schema."],"ja":["計測操作・概要・比較の表示を再設計し、計測エンジンと出力形式を維持。"]}],
 ["V88.5","Trial07 B34 Astra",{"zh-CN":["改进档案切换、编辑器打开和返回。性能采样新增手势时序与本地对照。"],"zh-TW":["改善檔案切換、編輯器開啟和返回。效能取樣新增手勢時間與本機比較。"],"en":["Improved archive and editor navigation. Added gesture timing and local comparisons."],"ja":["アーカイブと編集画面の移動を改善。ジェスチャー計測と端末内比較を追加。"]}],
 ["V88", "Trial07 B34", {"zh-CN":["修复全局勾选设置入口与搜索，补齐勾选、多选、复选框和选中样式关键词。", "更新动画与交互、记录行多选工具栏、记录行拖动长按时间的设置图标。", "横滑多选只抑制同一次手势的兼容点击，下一独立触摸立即响应；弹窗多选复用同一手势反馈并减少整表刷新。", "复核心率采集期间的首页切换路径，复用胶囊节点并去除绘画后的二次挂载，未验真机流畅度。", "接续版：完善档案与正文横滑后的首次触摸处理，补充触摸与心率布局诊断、构建资源一致性守卫；真机待验，心率卡顿未确认解决。"], "zh-TW":["修正全域勾選設定入口與搜尋，補齊勾選、多選、核取方塊與選取樣式關鍵詞。", "更新動畫與互動、記錄列多選工具列、記錄列拖曳長按時間的設定圖示。", "橫滑多選只抑制同一次手勢的相容點擊，下一個獨立觸摸立即回應；彈窗多選沿用同一手勢回饋並減少整表重繪。", "複核心率擷取期間的首頁切換路徑，重用膠囊節點並移除繪製後的二次掛載，尚未驗證實機流暢度。", "接續版：完善檔案與正文橫滑後的首次觸摸處理，補充觸摸與心率佈局診斷、建置資源一致性檢查；實機待驗，心率卡頓尚未確認解決。"], "en":["Restore the global selection-setting entry and search, including check, multi-select, checkbox and style keywords.", "Update the icons for Interaction & motion, Record-row selection toolbar and Record-row drag hold time.", "Swipes suppress only their own compatibility click; the next independent touch responds immediately. Dialog selection now uses the same swipe feedback and updates fewer rows.", "Review archive navigation during heart-rate capture: reuse the capsule node and remove the post-paint second mount; real-device smoothness is not yet verified.", "Continuation: refine the first touch after archive and editor swipes, add touch and heart-layout diagnostics and build-asset consistency checks. Device verification pending; heart-rate navigation lag is not confirmed fixed."], "ja":["選択マーク設定の入口と検索を修正し、チェック・複数選択・チェックボックス・選択スタイルの語に対応。", "操作とアニメーション、記録行の複数選択ツールバー、記録行の長押しドラッグの設定アイコンを更新。", "横スワイプは同じ操作の互換クリックだけを抑え、次の独立したタッチは即座に反応。ダイアログ選択も同じスワイプ表示を使い、全行の再描画を減らしました。", "心拍記録中の記録画面切替経路を確認し、カプセルノードを再利用して描画後の再マウントを除去。実機の滑らかさは未確認です。", "継続版：記録一覧と本文のスワイプ後の最初のタッチ処理を改善し、タッチ・心拍レイアウト診断とビルド資産の整合性検証を追加。実機確認待ち、心拍記録時の遅延は未解決。"]}],
 ["V87", "Trial07 B33", {"zh-CN": ["回收站与心率档案支持横滑多选；统一勾选样式及自定义设置，默认极简勾号。", "改善心率记录时档案页切换、搜索菜单输入法定位及编辑定位。", "保留关于页更新日志，调整反馈图标与深度检查窗口层级。"], "zh-TW": ["資源回收筒與心率檔案支援橫滑多選；統一勾選樣式及自訂設定，預設極簡勾號。", "改善心率記錄時的檔案頁切換、搜尋選單輸入法定位及編輯定位。", "保留關於頁更新日誌，調整回饋圖示與深度檢查視窗層級。"], "en": ["Swipe-select in Trash and heart-rate archive; unified customizable selection indicators with minimal checkmark as default.", "Improve archive navigation during heart-rate capture, search picker placement and editor keyboard positioning.", "Keep changelog in About; refine feedback icon and integrity-check dialog layering."], "ja": ["ごみ箱と心拍記録でスワイプ複数選択。選択マークを統一し、初期値はシンプルなチェック。", "心拍記録中の画面切替、検索メニューと編集時のキーボード位置を改善。", "更新履歴をアプリ情報に集約し、フィードバックアイコンと整合性チェックのウィンドウ階層を調整。"]}],
 ["V86", "Trial07 B32", {"zh-CN":["新建直接进入空白编辑，移除模板入口并保留旧备份兼容。","优化横向滑动及惯性，改善设置分类选中框的连续过渡。"],"zh-TW":["新建直接進入空白編輯，移除範本入口並保留舊備份相容。","改善橫向滑動與慣性及設定分類選取框過渡。"],"en":["Open a blank editor directly; retire template controls while retaining legacy backup compatibility.","Improve horizontal scrolling, momentum and settings selection transitions."],"ja":["新規作成で空白の編集画面を直接開き、旧バックアップとの互換性を維持。","横スクロールの慣性と設定タブの選択アニメーションを改善。"]}],
 ["V85", "Trial07 B31", {"zh-CN":["新安装默认使用新版玻璃与动画。已有用户可预览并撤销官方推荐设置。","新增五种四语言官方模板，支持另存为个人模板。"],"zh-TW":["新安裝預設使用新版玻璃與動畫。可預覽並復原官方建議設定。","五款官方範本支援四種語言，可另存為個人範本。"],"en":["New installs use Prism and Motion 2.0. Preview and undo recommended settings.","Five built-in templates support four languages and personal copies."],"ja":["新規インストール時に新しいガラスとアニメーションを使用。推奨設定は確認して元に戻せます。","4言語対応の公式テンプレート5種類を自分用にコピーできます。"]}],
 ["V84", "Trial07 B30", {"zh-CN": ["普通版加入可选跨重启指纹授权，默认关闭，保留密码恢复。", "关于时记更新为开发初衷文案，图标跟随主题色，支持开发独立卡片移至底部。", "保留原签名、旧备份格式及历史功能，后台实验功能仍隔离。"], "zh-TW": ["一般版加入可選跨重啟指紋授權，預設關閉，保留密碼還原。", "關於時記更新為開發初衷文案，圖示跟隨主題色，支援開發獨立卡片移至底部。", "保留原簽章、舊備份格式及歷史功能，背景實驗功能仍隔離。"], "en": ["Optional biometric backup authorization across restarts in the standard build, off by default, with password fallback.", "Updated the About text, theme-colored icons and a separate support card at the bottom.", "Preserved signing, backup format and previous features; experimental background functions remain isolated."], "ja": ["標準版に再起動後の生体認証を追加（初期設定オフ）。パスワードによる復元は維持。", "開発の経緯を紹介する文面、テーマ色のアイコン、最下部の独立した支援カード。", "署名・従来のバックアップ形式・既存機能を維持。実験的なバックグラウンド機能は分離。"]}],
 ["V83", "Trial07 B29", {"zh-CN": ["修正 X 用户名与安全外链地址。", "新增独立指纹授权测试构建，与后台续写及周期快照隔离。", "强化实验授权并发保护与撤销设备密钥；普通版仍沿用原有密码路径。"], "zh-TW": ["修正 X 使用者名稱與安全外部連結。", "新增獨立指紋授權測試組建，隔離背景續寫及週期快照。", "強化實驗授權並行保護與撤銷裝置金鑰；一般版維持原密碼流程。"], "en": ["Correct the X handle and approved link.", "Add an isolated fingerprint authorization test build without background backup or periodic snapshots.", "Harden experimental authorization concurrency and device key retirement; standard builds retain password flows."], "ja": ["X のユーザー名と許可リンクを修正。", "バックグラウンド書き込みと定期スナップショットを分離した指紋認証テスト版を追加。", "実験版の同時認証制御と端末鍵の失効処理を強化。通常版は既存のパスワード方式を維持。"]}],
 ["V82", "Trial07 B28", {"zh-CN": ["完善关于页面，内置开发者头像与社交入口。", "导入预览显示备份实际包含的设置项。", "合并或仅导入新增时可选择同时恢复可迁移设置。", "完善导入方式提示与项目、隐私和第三方组件信息。"], "zh-TW": ["完善關於頁面，內建開發者頭像與社群入口。", "匯入預覽顯示備份實際包含的設定項目。", "合併或僅匯入新增時可選擇同時還原可移轉設定。", "完善匯入方式提示與專案、隱私及第三方元件資訊。"], "en": ["Complete the About page with an offline developer avatar and social links.", "Show actual settings included in the backup preview.", "Optionally restore portable settings while merging or importing new records.", "Clarify import modes and project, privacy and third-party component information."], "ja": ["アプリ情報に開発者のオフライン画像とSNSリンクを追加。", "バックアップに実際に含まれる設定項目数を表示。", "統合・新規追加時に移行可能な設定も復元できるように改善。", "インポート方式、プロジェクト、プライバシー、外部コンポーネント情報を明確化。"]}],
 [
  "V81",
  "Trial07 B27",
  {
   "zh-CN": [
    "阅读搜索框垂直对齐",
    "搜索保留时间戳及富文本原色，背景按对比度适配",
    "粗体滑块逐帧局部预览、松手应用与保存",
    "补全并精简历史版本日志"
   ],
   "en": [
    "Center reader search controls",
    "Preserve timestamp and rich-text colors with adaptive match backgrounds",
    "Preview bold strength locally while dragging and apply on release",
    "Expand and condense release history"
   ],
   "zh-TW": [
    "閱讀搜尋框垂直對齊",
    "搜尋保留時間戳及富文字原色，背景依對比度調整",
    "粗體滑桿逐幀局部預覽、放手套用與儲存",
    "補全並精簡歷史版本日誌"
   ],
   "ja": [
    "閲覧検索欄の縦位置を調整",
    "時刻と書式の文字色を保持し背景を調整",
    "太字スライダーは局所プレビューし指を離して反映・保存",
    "更新履歴を整理・補完"
   ]
  }
 ],
 [
  "V80",
  "Trial07 B26",
  {
   "zh-CN": [
    "审计368个设置字段，完善完整备份及独立设置导入导出",
    "旧备份缺失的普通设置保留本机值",
    "增强搜索高亮、统一格式图标",
    "新增粗体及高亮面板过渡",
    "修复行内代码格式叠加",
    "历史版本支持富文本与源码对比",
    "修复更新日志箭头同步及数据菜单逐级返回"
   ],
   "en": [
    "Audit 368 settings and improve full and settings-only transfers",
    "Keep local values for preferences absent from older backups",
    "Strengthen reader highlights and unify format icons",
    "Animate bold and highlight panels",
    "Fix inline code with mixed formatting",
    "Compare history as rich text or source",
    "Synchronize disclosure arrows and restore parent menus"
   ],
   "zh-TW": [
    "稽核368個設定欄位，完善完整備份及獨立設定匯入匯出",
    "舊備份缺少的一般設定保留本機值",
    "強化搜尋醒目提示、統一格式圖示",
    "新增粗體及醒目提示面板過渡",
    "修正行內程式碼格式疊加",
    "歷史版本支援富文字與原始碼對比",
    "修正日誌箭頭同步及資料選單逐層返回"
   ],
   "ja": [
    "368設定を確認し全体・設定のみの移行を改善",
    "旧バックアップにない通常設定を保持",
    "検索強調と書式アイコンを改善",
    "太字・強調パネルにアニメーション",
    "インラインコードと書式の併用を修正",
    "履歴をリッチテキストとソースで比較",
    "矢印と階層メニューの戻りを修正"
   ]
  }
 ],
 [
  "V79",
  "Trial07 B25",
  {
   "zh-CN": [
    "统一档案、日历、设置主页标题，修复设置子页",
    "粗体调节嵌入格式菜单，新增三种格式图标",
    "阅读资料支持三种样式及多物质换行",
    "实时查找减少闪烁并改进定位",
    "更新日志卡片和社交图标精简"
   ],
   "en": [
    "Unify home headers and fix settings subpages",
    "Embed bold controls and add three format icon styles",
    "Add three reader metadata styles and wrapping",
    "Reduce search flicker and improve navigation",
    "Simplify release cards and social icons"
   ],
   "zh-TW": [
    "統一檔案、日曆、設定首頁標題，修正設定子頁",
    "粗體調整嵌入格式選單，新增三種圖示",
    "閱讀資料支援三種樣式及多物質換行",
    "即時搜尋減少閃爍並改善定位",
    "精簡更新日誌卡片及社群圖示"
   ],
   "ja": [
    "各ホームの見出し統一と設定詳細の修正",
    "太字調整を内蔵し3種類の書式アイコンを追加",
    "閲覧情報3スタイルと折り返し",
    "検索のちらつきと位置移動を改善",
    "履歴カードとSNSアイコンを整理"
   ]
  }
 ],
 [
  "V78",
  "Trial07 B24",
  {
   "zh-CN": [
    "关于页新增 X 与 Telegram 入口（链接待配置）",
    "结构化版本日志",
    "粗体强度调节、普通版隐藏诊断",
    "格式选中态改用主题色",
    "返回顶部支持长按拖动及重置",
    "统一应用内颜色选择器"
   ],
   "en": [
    "Add X and Telegram placeholders in About",
    "Structure release history",
    "Add bold strength and hide diagnostics in normal builds",
    "Use theme color for selected formatting",
    "Drag and reset the back-to-top button",
    "Unify in-app color picker"
   ],
   "zh-TW": [
    "關於頁新增 X 與 Telegram 入口（連結待設定）",
    "結構化版本日誌",
    "粗體強度調整、一般版隱藏診斷",
    "格式選中態使用主題色",
    "返回頂部支援長按拖動及重設",
    "統一應用內選色器"
   ],
   "ja": [
    "概要にXとTelegramの入口を追加（リンク未設定）",
    "更新履歴を構造化",
    "太字強度調整と通常版の診断非表示",
    "書式選択にテーマ色",
    "先頭へ戻るボタンのドラッグとリセット",
    "色選択を統一"
   ]
  }
 ],
 [
  "V77",
  "Trial07 B23",
  {
   "zh-CN": [
    "阅读顶部资料采用统一胶囊与图标",
    "支持实时正文查找及前后匹配定位",
    "主题色高亮并兼容旧 WebView"
   ],
   "en": [
    "Unify reader metadata icons and chips",
    "Add live text search with match navigation",
    "Theme-based highlights with older WebView fallback"
   ],
   "zh-TW": [
    "閱讀頂部資料採用統一膠囊與圖示",
    "支援即時正文搜尋及前後定位",
    "主題色醒目提示並相容舊 WebView"
   ],
   "ja": [
    "閲覧上部の情報とアイコンを統一",
    "リアルタイム検索と一致箇所移動",
    "テーマ色の強調と旧WebView対応"
   ]
  }
 ],
 [
  "V76",
  "Trial07 B22",
  {
   "zh-CN": [
    "新增全屏阅读与连续阅读导航",
    "按字体字形检测提供粗体显示补偿",
    "空白行粗体待输入状态",
    "目录精确定位与单行历史差异"
   ],
   "en": [
    "Add full-screen reader and sequential navigation",
    "Compensate bold display when font glyphs require it",
    "Pending bold state in empty lines",
    "Precise contents navigation and single-line history diff"
   ],
   "zh-TW": [
    "新增全螢幕閱讀與連續閱讀導覽",
    "依字形偵測提供粗體顯示補償",
    "空白行粗體待輸入狀態",
    "目錄精確定位與單行歷史差異"
   ],
   "ja": [
    "全画面閲覧と連続閲覧",
    "字形検出による太字補正",
    "空行の太字入力待ち",
    "目次の正確な移動と一行の履歴差分"
   ]
  }
 ],
 [
  "V75",
  "Trial07 B21",
  {
   "zh-CN": [
    "设置按八类整理，搜索支持路径与同义词",
    "档案搜索支持正文定位与目录",
    "历史快照支持比较、保护、删除及部分恢复",
    "新增编辑默认值、模板映射及视觉预设",
    "备份检查与筛选统计完善",
    "桌面小组件提供新建入口"
   ],
   "en": [
    "Organize settings into eight categories with path and synonym search",
    "Locate archive matches and navigate headings",
    "Compare, protect, delete or partially restore snapshots",
    "Add editor defaults, template mapping and visual presets",
    "Improve backup checks and filter statistics",
    "Add a home-screen shortcut widget"
   ],
   "zh-TW": [
    "設定依八類整理，搜尋支援路徑與同義詞",
    "檔案搜尋支援正文定位與目錄",
    "歷史快照支援比較、保護、刪除及部分復原",
    "新增編輯預設、範本對應及視覺預設",
    "完善備份檢查與篩選統計",
    "桌面小工具提供新增入口"
   ],
   "ja": [
    "設定を8分類しパス・類義語検索に対応",
    "記録検索から本文と見出しに移動",
    "履歴の比較・保護・削除・部分復元",
    "編集の既定値とテンプレート・外観プリセット",
    "バックアップ確認と絞り込み統計",
    "新規作成ウィジェット"
   ]
  }
 ],
 [
  "V74",
  "Trial07 B20",
  {
   "zh-CN": [
    "分组资料显式载入改为完整替换",
    "记录资料与分组档案隔离",
    "修复局部粗体及应用内删除确认",
    "设置吸顶背景与关联详情折叠优化"
   ],
   "en": [
    "Explicit group loading replaces substances completely",
    "Separate record data from group profiles",
    "Fix partial bold and in-app deletion confirmation",
    "Improve sticky settings and related-detail folding"
   ],
   "zh-TW": [
    "分組資料明確載入改為完整替換",
    "記錄資料與分組檔案隔離",
    "修正局部粗體及應用內刪除確認",
    "最佳化設定吸頂背景及關聯詳情摺疊"
   ],
   "ja": [
    "グループ情報の明示読み込みを全置換に変更",
    "記録とグループの情報を分離",
    "部分太字とアプリ内削除確認を修正",
    "設定見出しと関連詳細の開閉を改善"
   ]
  }
 ],
 [
  "V73",
  "Trial07 B19",
  {
   "zh-CN": [
    "修整粗体及格式选中状态",
    "设置排序长按与多选行占位",
    "菜单标题、胶囊间距及资料预览对齐",
    "移除资料卡吸顶，保留正文工具栏",
    "分组资料独立保存及历史参考折叠"
   ],
   "en": [
    "Refine bold and selected format states",
    "Long-press settings sorting and stable row selection layout",
    "Align menu titles, chips and metadata previews",
    "Remove sticky metadata card while retaining the editor toolbar",
    "Separate group profile saving and fold historical references"
   ],
   "zh-TW": [
    "修整粗體及格式選中狀態",
    "設定排序長按與多選行佔位",
    "選單標題、膠囊間距及資料預覽對齊",
    "移除資料卡吸頂，保留正文工具列",
    "分組資料獨立儲存及歷史參考摺疊"
   ],
   "ja": [
    "太字と書式選択状態を調整",
    "設定並べ替えの長押しと複数選択時の行配置",
    "メニュー・チップ・情報プレビューを整列",
    "情報カードの固定を廃止し編集ツールバーを維持",
    "グループ資料保存と履歴参照を分離"
   ]
  }
 ],
 [
  "V72",
  "Trial07 B18 A–C",
  {
   "zh-CN": [
    "改进横滑、多级备份菜单及分组搜索",
    "加入十一套已确认配色",
    "强化文件夹写入核验及安全轮转",
    "隔离实验版研究跨重启授权及周期密文快照（普通版未启用）"
   ],
   "en": [
    "Improve swipe, backup menu hierarchy and group search",
    "Apply eleven approved palettes",
    "Strengthen folder write verification and rotation",
    "Study persistent authorization and encrypted periodic snapshots in the isolated lab only"
   ],
   "zh-TW": [
    "改善橫滑、多級備份選單及分組搜尋",
    "加入十一套已確認配色",
    "強化資料夾寫入核驗及安全輪替",
    "隔離實驗版研究跨重啟授權及週期密文快照（一般版未啟用）"
   ],
   "ja": [
    "スワイプ・バックアップ階層・グループ検索を改善",
    "承認済み11配色を追加",
    "フォルダー書き込み確認と世代管理を強化",
    "再起動をまたぐ認証と定期暗号化は隔離実験版のみ"
   ]
  }
 ],
 [
  "V71",
  "Trial07 B17",
  {
   "zh-CN": [
    "档案、日历与正文可独立选择横滑位移或扫光",
    "备份基础检查与深度检查明确区分",
    "完善备份菜单返回及副本图标",
    "高亮预览与正文配色统一，修正分组搜索聚焦"
   ],
   "en": [
    "Choose swipe movement or glow separately for archive, calendar and rows",
    "Separate basic and deep backup checks",
    "Improve backup menu return and copy icons",
    "Align highlight previews and fix group search focus"
   ],
   "zh-TW": [
    "檔案、日曆與正文可獨立選擇橫滑位移或掃光",
    "區分備份基礎與深度檢查",
    "完善備份選單返回及副本圖示",
    "統一醒目提示預覽與正文配色，修正分組搜尋焦點"
   ],
   "ja": [
    "一覧・カレンダー・本文ごとにスワイプ効果を選択",
    "バックアップ基本確認と詳細確認を区別",
    "戻りとコピーアイコンを改善",
    "強調プレビューを統一しグループ検索を修正"
   ]
  }
 ],
 [
  "V70.5",
  "Trial07 B16.5",
  {
   "zh-CN": [
    "完善密码会话内逐次授权及密码回退",
    "修正整库恢复偏好提交校验",
    "优化设置吸顶和搜索焦点",
    "隔离安全原型与性能评估，不启用生产密钥迁移"
   ],
   "en": [
    "Improve per-action authorization and password fallback within a session",
    "Fix preference commit validation during full restore",
    "Improve sticky settings and search focus",
    "Evaluate isolated security prototypes without production key migration"
   ],
   "zh-TW": [
    "完善密碼工作階段內逐次授權及密碼回退",
    "修正整庫復原偏好提交校驗",
    "最佳化設定吸頂及搜尋焦點",
    "隔離安全原型與效能評估，不啟用正式金鑰遷移"
   ],
   "ja": [
    "パスワードセッション内の都度認証と代替手段を改善",
    "全体復元時の設定コミット検証を修正",
    "設定固定見出しと検索フォーカスを改善",
    "本番鍵移行なしで隔離実験を評価"
   ]
  }
 ],
 [
  "V70",
  "Trial07 B16",
  {
   "zh-CN": [
    "保存回执丢失与授权失效路径修复候选",
    "文件夹手动迁移前后验证",
    "档案扫光、搜索跳位及撤销触摸回归",
    "长文、玻璃、档案性能专项测量（非全局提速结论）"
   ],
   "en": [
    "Fix candidates for lost save acknowledgements and expired authorization",
    "Verify manual folder migration",
    "Review archive glow, search movement and touch undo",
    "Measure long text, glass and archive performance without claiming a global speedup"
   ],
   "zh-TW": [
    "儲存回執遺失與授權失效路徑修正候選",
    "資料夾手動遷移前後驗證",
    "檔案掃光、搜尋跳位及復原觸控回歸",
    "長文、玻璃、檔案效能專項測量（非全域提速結論）"
   ],
   "ja": [
    "保存応答喪失と認証失効の修正候補",
    "手動フォルダー移行を検証",
    "一覧の光効果・検索位置・取り消しを確認",
    "長文・ガラス・一覧の性能を測定（全体高速化とはしない）"
   ]
  }
 ],
 [
  "V69",
  "Trial07 B15",
  {
   "zh-CN": [
    "编辑工具栏位置仅在本次编辑会话保留",
    "设置位置仅在当前运行会话记忆",
    "修复应用图标预览白边",
    "59个设置分组采用语义图标"
   ],
   "en": [
    "Keep toolbar position only in the current editing session",
    "Remember settings position only during the current run",
    "Fix white edges in icon previews",
    "Add semantic icons for 59 settings groups"
   ],
   "zh-TW": [
    "編輯工具列位置僅在本次編輯工作階段保留",
    "設定位置僅在目前執行階段記憶",
    "修正應用圖示預覽白邊",
    "59個設定分組採用語意圖示"
   ],
   "ja": [
    "編集ツールバー位置は編集中のみ保持",
    "設定位置は実行中のみ記憶",
    "アイコンプレビューの白縁を修正",
    "59設定グループに意味のあるアイコン"
   ]
  }
 ],
 [
  "V68",
  "Trial07 B14",
  {
   "zh-CN": [
    "原生异步保存及写入确认机制",
    "SQLite 原子批次恢复与安全配置",
    "强化授权与文件夹迁移删除核验",
    "收窄横滑样式影响范围",
    "部分确认弹窗统一为应用内样式"
   ],
   "en": [
    "Native asynchronous saving and acknowledgements",
    "Atomic SQLite batches for restore and protection settings",
    "Strengthen authorization and migration deletion checks",
    "Limit swipe styling scope",
    "Unify selected confirmations in-app"
   ],
   "zh-TW": [
    "原生非同步儲存及寫入確認機制",
    "SQLite 原子批次復原與安全設定",
    "強化授權及資料夾遷移刪除核驗",
    "縮小橫滑樣式影響範圍",
    "部分確認彈窗統一為應用內樣式"
   ],
   "ja": [
    "ネイティブ非同期保存と確認応答",
    "SQLiteの原子的な復元・保護設定",
    "認証と移行時削除確認を強化",
    "スワイプのスタイル影響を縮小",
    "確認ダイアログを一部統一"
   ]
  }
 ],
 [
  "V67",
  "Trial07 B13",
  {
   "zh-CN": [
    "优化工具栏横滑及撤销交互",
    "修复正文分隔线裁切和搜索菜单视口",
    "性能报告独立导出",
    "新增十二套主题配套桌面图标"
   ],
   "en": [
    "Improve toolbar scrolling and undo",
    "Fix row dividers and search viewport",
    "Export performance reports separately",
    "Add twelve theme-matched launcher icons"
   ],
   "zh-TW": [
    "最佳化工具列橫滑及復原互動",
    "修正正文分隔線裁切及搜尋選單視窗",
    "效能報告獨立匯出",
    "新增十二套主題配套桌面圖示"
   ],
   "ja": [
    "ツールバー横スクロールと取り消しを改善",
    "本文区切りと検索メニューの表示領域を修正",
    "性能レポートの単独出力",
    "12種のテーマ連動ランチャーアイコン"
   ]
  }
 ],
 [
  "V66",
  "Trial07 B12",
  {
   "zh-CN": [
    "统一前台自动 JSON 备份调度",
    "新备份加密与应用锁设置分离",
    "完善会话授权及密码回退",
    "跳过重复历史快照，修正时间戳删除样式",
    "整理设置入口及关于页署名"
   ],
   "en": [
    "Unify foreground automatic JSON backups",
    "Separate new-backup encryption from app lock",
    "Refine session authorization and password fallback",
    "Skip duplicate snapshots and fix timestamp deletion styles",
    "Reorganize settings entries and credits"
   ],
   "zh-TW": [
    "統一前景自動 JSON 備份排程",
    "新備份加密與應用鎖設定分離",
    "完善工作階段授權及密碼回退",
    "略過重複快照，修正時間戳刪除樣式",
    "整理設定入口及關於頁署名"
   ],
   "ja": [
    "前景の自動JSONバックアップを統一",
    "新規バックアップ暗号化とアプリロックを分離",
    "セッション認証を改善",
    "重複履歴と時刻削除の書式を修正",
    "設定入口とクレジットを整理"
   ]
  }
 ],
 [
  "V65",
  "Trial07 B11",
  {
   "zh-CN": [
    "新玻璃按钮与设置吸顶背景优化",
    "横滑起手、反向及弹窗关闭调整",
    "支持单份备份加密或解密副本导出",
    "有效授权会话可用于即时文件夹备份"
   ],
   "en": [
    "Refine glass buttons and sticky settings background",
    "Improve swipe start, reversal and modal dismissal",
    "Export encrypted or decrypted copies of individual backups",
    "Reuse valid authorization for immediate folder backup"
   ],
   "zh-TW": [
    "最佳化新玻璃按鈕及設定吸頂背景",
    "調整橫滑起手、反向及彈窗關閉",
    "支援單份備份加密或解密副本匯出",
    "有效授權工作階段可用於即時資料夾備份"
   ],
   "ja": [
    "ガラスボタンと設定固定背景を改善",
    "スワイプ開始・反転・閉じる動作を調整",
    "個別バックアップの暗号化・復号コピー出力",
    "有効な認証で即時フォルダーバックアップ"
   ]
  }
 ],
 [
  "V64",
  "Trial07 B10",
  {
   "zh-CN": [
    "收敛新玻璃重复高光、模糊与滚动遮罩",
    "调整正文工具栏及横滑动画",
    "菜单方向感知进出场",
    "本地即时备份支持有效会话授权"
   ],
   "en": [
    "Reduce redundant glass highlights, blur and scroll masks",
    "Refine editor toolbar and swipe animation",
    "Direction-aware menu transitions",
    "Allow valid session authorization for immediate local backup"
   ],
   "zh-TW": [
    "收斂新玻璃重複高光、模糊及捲動遮罩",
    "調整正文工具列及橫滑動畫",
    "選單依方向進出場",
    "本機即時備份支援有效工作階段授權"
   ],
   "ja": [
    "ガラスの重複光沢・ぼかし・スクロールマスクを削減",
    "本文ツールバーとスワイプを調整",
    "方向に沿うメニュー遷移",
    "有効な認証で即時ローカルバックアップ"
   ]
  }
 ],
 [
  "V63",
  "Trial07 B9",
  {
   "zh-CN": [
    "设置部分分组按需构建",
    "优化长正文预览与档案返回",
    "备份详情按需读取及授权专项",
    "保留旧动画与玻璃模式"
   ],
   "en": [
    "Build selected settings groups on demand",
    "Optimize long preview and archive return",
    "Load backup details on demand and refine authorization",
    "Retain legacy motion and glass modes"
   ],
   "zh-TW": [
    "設定部分分組按需建立",
    "最佳化長正文預覽及檔案返回",
    "備份詳情按需讀取及授權專項",
    "保留舊動畫及玻璃模式"
   ],
   "ja": [
    "一部設定をオンデマンド構築",
    "長文プレビューと一覧復帰を改善",
    "バックアップ詳細の遅延読み込みと認証",
    "従来アニメーションとガラスを維持"
   ]
  }
 ],
 [
  "V62",
  "Trial07 B8",
  {
   "zh-CN": [
    "新增可选新一代玻璃（实验）",
    "新增独立新动画模式（实验）",
    "统一材质角色与动画参数，保留旧模式"
   ],
   "en": [
    "Add optional experimental glass rendering",
    "Add independent experimental motion",
    "Unify material roles and animation parameters while retaining old modes"
   ],
   "zh-TW": [
    "新增可選新一代玻璃（實驗）",
    "新增獨立新動畫模式（實驗）",
    "統一材質角色與動畫參數，保留舊模式"
   ],
   "ja": [
    "選択式の新ガラス描画（実験）",
    "独立した新アニメーション（実験）",
    "材質と動作パラメーターを統一し旧モードを維持"
   ]
  }
 ],
 [
  "V61",
  "Trial07 B7",
  {
   "zh-CN": [
    "底栏几何批量读取并缓存",
    "合并设置总览冷构建重复刷新",
    "扩展性能诊断，未采用无稳定收益的返回实验"
   ],
   "en": [
    "Batch and cache bottom navigation geometry",
    "Coalesce redundant cold settings refreshes",
    "Extend diagnostics and discard inconclusive return experiments"
   ],
   "zh-TW": [
    "底欄幾何批次讀取並快取",
    "合併設定總覽冷建立重複更新",
    "擴充效能診斷，未採用無穩定收益的返回實驗"
   ],
   "ja": [
    "下部ナビの位置計測を一括化・キャッシュ",
    "設定初期構築の重複更新を統合",
    "診断を拡張し効果不明の復帰実験は不採用"
   ]
  }
 ],
 [
  "V60",
  "Trial07 B6",
  {
   "zh-CN": [
    "未到期普通备份资格快速检查",
    "五类辅助配置相同值去重",
    "缓存页面一次挂载",
    "新增下次启动自动性能采样"
   ],
   "en": [
    "Quick eligibility checks for non-due ordinary backups",
    "Deduplicate identical writes to five auxiliary keys",
    "Mount cached pages in one operation",
    "Add optional next-launch diagnostics"
   ],
   "zh-TW": [
    "未到期一般備份資格快速檢查",
    "五類輔助設定相同值去重",
    "快取頁面一次掛載",
    "新增下次啟動自動效能取樣"
   ],
   "ja": [
    "期限前バックアップの簡易チェック",
    "5補助設定の同値書き込みを削減",
    "キャッシュ画面を一括装着",
    "次回起動時の性能計測"
   ]
  }
 ],
 [
  "V59",
  "Trial07 B5",
  {
   "zh-CN": [
    "自动备份错开交互繁忙时段",
    "短时复用备份元信息",
    "隐藏备份详情按需读取",
    "正文普通文本批量解析与诊断扩展"
   ],
   "en": [
    "Defer automatic backups until interaction settles",
    "Reuse short-lived backup metadata",
    "Load hidden backup details on demand",
    "Batch plain-text parsing and extend diagnostics"
   ],
   "zh-TW": [
    "自動備份避開互動繁忙時段",
    "短時重用備份中繼資料",
    "隱藏備份詳情按需讀取",
    "正文一般文字批次解析與診斷擴充"
   ],
   "ja": [
    "操作が落ち着いてから自動バックアップ",
    "短時間のバックアップ情報再利用",
    "非表示詳細のオンデマンド読み込み",
    "本文解析の一括化と診断拡張"
   ]
  }
 ],
 [
  "V58",
  "Trial07 B4",
  {
   "zh-CN": [
    "扩展置顶折叠状态下的档案缓存",
    "缩小设置滚动位置扫描范围",
    "完善缓存拒绝原因及后台任务诊断"
   ],
   "en": [
    "Extend archive caching with collapsed pinned records",
    "Limit scanning for settings scroll position",
    "Improve cache rejection and background work diagnostics"
   ],
   "zh-TW": [
    "擴充置頂摺疊狀態下的檔案快取",
    "縮小設定捲動位置掃描範圍",
    "完善快取拒絕原因及背景工作診斷"
   ],
   "ja": [
    "固定項目折り畳み時の一覧キャッシュを拡張",
    "設定スクロール位置の走査範囲を縮小",
    "キャッシュ拒否とバックグラウンド診断を改善"
   ]
  }
 ],
 [
  "V57",
  "Trial07 B3",
  {
   "zh-CN": [
    "新增可选性能诊断及悬浮监视器",
    "记录导航、编辑、缓存及长任务的固定指标",
    "支持导出报告，不采集正文或密码"
   ],
   "en": [
    "Add optional performance diagnostics and monitor",
    "Record fixed navigation, editor, cache and long-task metrics",
    "Export reports without collecting journal text or passwords"
   ],
   "zh-TW": [
    "新增可選效能診斷及懸浮監視器",
    "記錄導覽、編輯、快取及長工作固定指標",
    "支援匯出報告，不收集正文或密碼"
   ],
   "ja": [
    "任意の性能診断とフローティングモニター",
    "画面・編集・キャッシュ・長時間処理の指標",
    "本文やパスワードを収集せず報告を出力"
   ]
  }
 ],
 [
  "V56",
  "Trial07 B2",
  {
   "zh-CN": [
    "主页切换避免完全空白入场",
    "有限条件复用档案与日历页面",
    "优化设置默认值重复检查"
   ],
   "en": [
    "Avoid fully blank home transitions",
    "Reuse archive and calendar pages under safe conditions",
    "Reduce repeated settings default checks"
   ],
   "zh-TW": [
    "首頁切換避免完全空白入場",
    "有限條件重用檔案與日曆頁面",
    "最佳化設定預設值重複檢查"
   ],
   "ja": [
    "ホーム遷移の完全な空白を回避",
    "安全条件で一覧とカレンダーを再利用",
    "設定既定値の重複確認を削減"
   ]
  }
 ],
 [
  "V55",
  "Trial07 B1",
  {
   "zh-CN": [
    "档案缓存卡片延迟布局",
    "设置重复状态写入去重",
    "备份概览复用键列表与读取结果",
    "桌面300条标准档案设置返回首帧代理279.8→45.0ms"
   ],
   "en": [
    "Defer layout of cached archive cards",
    "Deduplicate settings state writes",
    "Reuse backup overview reads",
    "Desktop first-rAF proxy for 300 cards from settings: 279.8→45.0ms"
   ],
   "zh-TW": [
    "檔案快取卡片延後配置",
    "設定重複狀態寫入去重",
    "備份概覽重用鍵列表與讀取結果",
    "桌面300條標準檔案設定返回首幀代理279.8→45.0ms"
   ],
   "ja": [
    "キャッシュ一覧カードのレイアウトを遅延",
    "設定の重複書き込みを削減",
    "バックアップ概要の読み込みを再利用",
    "デスクトップ300件の設定復帰rAF指標279.8→45.0ms"
   ]
  }
 ],
 [
  "V54",
  "Trial06 B13",
  {
   "zh-CN": [
    "备份设置三列概览与高级选项",
    "本地及文件夹备份统一折叠布局",
    "导出弹窗固定标题及底部操作",
    "真实样式示例预览与数值输入"
   ],
   "en": [
    "Three-column backup overview and advanced options",
    "Unify local and folder backup disclosure layouts",
    "Keep export dialog header and actions visible",
    "Styled export samples and numeric input"
   ],
   "zh-TW": [
    "備份設定三欄概覽與進階選項",
    "本機及資料夾備份統一摺疊配置",
    "匯出彈窗固定標題及底部操作",
    "真實樣式範例預覽與數值輸入"
   ],
   "ja": [
    "バックアップ3列概要と詳細設定",
    "ローカル・フォルダーの折り畳みを統一",
    "出力ダイアログの見出しと操作を固定",
    "出力例と数値入力"
   ]
  }
 ],
 [
  "V53",
  "Trial06 B12",
  {
   "zh-CN": [
    "导出弹窗开关、滚动及长输入适配",
    "设置与底栏跨页滚动位置恢复",
    "HTML/PDF精简与完整阅读",
    "备份状态概览与恢复预览信息"
   ],
   "en": [
    "Improve export switches, scrolling and long inputs",
    "Restore settings and navigation scroll positions",
    "Compact and full HTML/PDF reading modes",
    "Add backup overview and restore preview information"
   ],
   "zh-TW": [
    "匯出彈窗開關、捲動及長輸入適配",
    "設定與底欄跨頁捲動位置復原",
    "HTML/PDF精簡與完整閱讀",
    "備份狀態概覽與復原預覽資訊"
   ],
   "ja": [
    "出力ダイアログのスイッチ・スクロール・長文入力",
    "設定とナビのスクロール位置を復元",
    "HTML/PDFの簡易・完全表示",
    "バックアップ概要と復元プレビュー"
   ]
  }
 ],
 [
  "V52",
  "Trial06 B11",
  {
   "zh-CN": [
    "完善 HTML、Markdown、Excel 与打印导出",
    "保留富文本样式及完整归档载荷",
    "Excel长文本拆分避免静默截断",
    "增加文档主题和目录选项"
   ],
   "en": [
    "Improve HTML, Markdown, Excel and print exports",
    "Preserve rich formatting and full archival payload",
    "Split Excel long text to avoid silent truncation",
    "Add document theme and contents options"
   ],
   "zh-TW": [
    "完善 HTML、Markdown、Excel 與列印匯出",
    "保留富文字樣式及完整封存內容",
    "Excel長文字拆分避免無提示截斷",
    "增加文件主題及目錄選項"
   ],
   "ja": [
    "HTML・Markdown・Excel・印刷出力を改善",
    "書式と完全なアーカイブデータを保持",
    "Excel長文を分割し切り捨てを回避",
    "文書テーマと目次の選択"
   ]
  }
 ],
 [
  "V51",
  "Trial06 B10",
  {
   "zh-CN": [
    "从档案或日历卡片打开记录后按来源返回",
    "保留原卡片附近的滚动位置",
    "折叠与正文滚动回归（原源码及测试留存）"
   ],
   "en": [
    "Return to the archive or calendar that opened a record",
    "Restore position near the original card",
    "Disclosure and editor-scroll regression coverage"
   ],
   "zh-TW": [
    "從檔案或日曆卡片開啟記錄後依來源返回",
    "保留原卡片附近的捲動位置",
    "摺疊與正文捲動回歸（原始碼及測試留存）"
   ],
   "ja": [
    "記録を開いた一覧またはカレンダーに戻る",
    "元カード付近のスクロール位置を保持",
    "開閉と本文スクロールの回帰確認"
   ]
  }
 ],
 [
  "V50",
  "Trial06 B9",
  {
   "zh-CN": [
    "新增六套主题及三种玻璃渲染模式",
    "档案与日历支持八套可选独立视图布局",
    "信息卡编辑返回原入口",
    "分组改名与折叠状态联动"
   ],
   "en": [
    "Add six themes and three glass rendering modes",
    "Eight optional independent archive/calendar layouts",
    "Return from info-card editing to its origin",
    "Keep group folding state on rename"
   ],
   "zh-TW": [
    "新增六套主題及三種玻璃渲染模式",
    "檔案與日曆支援八套可選獨立檢視配置",
    "資訊卡編輯返回原入口",
    "分組改名與摺疊狀態連動"
   ],
   "ja": [
    "6テーマと3ガラス描画モード",
    "一覧・カレンダーの8独立レイアウト",
    "情報カード編集から元の入口に戻る",
    "グループ名変更時に折り畳み状態を維持"
   ]
  }
 ],
 [
  "V49",
  "Trial06 B8",
  {
   "zh-CN": [
    "设置底栏重复点击返回设置根页",
    "搜索键盘视口与吸顶渐变调整",
    "网格收藏与更多对齐",
    "物质分组独立折叠及信息卡关联详情"
   ],
   "en": [
    "Retap settings navigation to return to root",
    "Refine keyboard viewport and sticky gradient",
    "Align grid favorite and more controls",
    "Add independent group folding and linked info details"
   ],
   "zh-TW": [
    "設定底欄重複點擊返回設定根頁",
    "搜尋鍵盤視窗及吸頂漸層調整",
    "網格收藏與更多對齊",
    "物質分組獨立摺疊及資訊卡關聯詳情"
   ],
   "ja": [
    "設定ナビ再タップでトップへ",
    "キーボード表示と固定グラデーションを調整",
    "グリッドの操作位置を整列",
    "グループ折り畳みと関連情報"
   ]
  }
 ],
 [
  "V48",
  "Trial06 B7 Shield Test",
  {
   "zh-CN": [
    "关闭玻璃时采用独立遮挡层修复吸顶正文空白及穿透",
    "保留开启玻璃的原裁切路径",
    "核心修复获真机确认"
   ],
   "en": [
    "Fix non-glass sticky blank areas and bleed-through with a separate shield",
    "Retain existing clipping when glass is enabled",
    "Core fix confirmed on device"
   ],
   "zh-TW": [
    "關閉玻璃時採用獨立遮擋層修正吸頂正文空白及穿透",
    "保留開啟玻璃的原裁切路徑",
    "核心修正獲真機確認"
   ],
   "ja": [
    "ガラス無効時の固定本文の空白・透けを独立遮蔽で修正",
    "ガラス有効時の従来クリップを維持",
    "主要修正を実機確認"
   ]
  }
 ],
 [
  "Perf46",
  "Codex Phase 1–2",
  {
   "zh-CN": [
    "修复快速反向滑动的手势冲突与正文裁切滞后",
    "模拟器首次设置174.3→142.7ms，300行记录返回461.6→290.2ms（受控实验）",
    "关闭玻璃仍有真机异常，后由V48处理"
   ],
   "en": [
    "Fix rapid reverse gesture conflict and lagging content clipping",
    "Controlled emulator tests: settings 174.3→142.7ms, 300-line return 461.6→290.2ms",
    "Remaining non-glass device defect addressed in V48"
   ],
   "zh-TW": [
    "修正快速反向滑動的手勢衝突及正文裁切延遲",
    "模擬器首次設定174.3→142.7ms，300行記錄返回461.6→290.2ms（受控實驗）",
    "關閉玻璃仍有真機異常，後由V48處理"
   ],
   "ja": [
    "急な反転ジェスチャーと本文クリップ遅延を修正",
    "制御エミュレーター計測で設定174.3→142.7ms、300行復帰461.6→290.2ms",
    "実機のガラス無効時の残課題はV48で対応"
   ]
  }
 ],
 [
  "V46",
  "Trial06 B6",
  {
   "zh-CN": [
    "心率胶囊及分组选择宽度调整",
    "设置吸顶渐变与搜索菜单键盘适配",
    "心率广播菜单压缩留白并区分记录状态",
    "卡片最小高度及网格内距选项"
   ],
   "en": [
    "Refine heart chips and group selector widths",
    "Adjust sticky settings gradient and keyboard behavior",
    "Reduce heart broadcast menu whitespace and distinguish recording state",
    "Add card minimum height and grid padding controls"
   ],
   "zh-TW": [
    "心率膠囊及分組選擇寬度調整",
    "設定吸頂漸層與搜尋選單鍵盤適配",
    "心率廣播選單壓縮留白並區分記錄狀態",
    "卡片最小高度及網格內距選項"
   ],
   "ja": [
    "心拍チップとグループ選択幅を調整",
    "設定固定グラデーションとキーボード対応",
    "心拍メニューの余白と記録状態を改善",
    "カード最小高さとグリッド余白"
   ]
  }
 ],
 [
  "V45",
  "Trial06 B5",
  {
   "zh-CN": [
    "修整资料卡裁切与渐隐",
    "设置标题全宽吸顶背景",
    "心率胶囊改为长按拖动",
    "新增记录行排序长按时间",
    "缩小网格有效横向间距"
   ],
   "en": [
    "Refine metadata clipping and fade",
    "Full-width sticky settings background",
    "Long-press drag for floating heart chip",
    "Configurable row reorder hold time",
    "Reduce effective grid horizontal spacing"
   ],
   "zh-TW": [
    "修整資料卡裁切與漸隱",
    "設定標題全寬吸頂背景",
    "心率膠囊改為長按拖動",
    "新增記錄行排序長按時間",
    "縮小網格有效橫向間距"
   ],
   "ja": [
    "情報カードのクリップとフェード",
    "設定見出しの全幅背景",
    "心拍チップを長押しドラッグに",
    "行並べ替えの長押し時間設定",
    "グリッド横間隔を縮小"
   ]
  }
 ],
 [
  "V44",
  "Trial06 B4",
  {
   "zh-CN": [
    "资料卡连续收缩与工具栏协同",
    "设置详情标题吸顶",
    "网格间距独立设置及平滑回顶",
    "分组菜单搜索及心率胶囊自适应"
   ],
   "en": [
    "Continuous metadata collapse with toolbar",
    "Sticky settings detail header",
    "Independent grid spacing and smooth back-to-top",
    "Group menu search and responsive heart chips"
   ],
   "zh-TW": [
    "資料卡連續收縮與工具列協同",
    "設定詳情標題吸頂",
    "網格間距獨立設定及平滑回頂",
    "分組選單搜尋及心率膠囊自適應"
   ],
   "ja": [
    "情報カードとツールバーの連続収縮",
    "設定詳細見出し固定",
    "独立グリッド間隔と滑らかな先頭移動",
    "グループ検索と可変心拍チップ"
   ]
  }
 ],
 [
  "V43",
  "Trial06 B3",
  {
   "zh-CN": [
    "设置首次构建合并装饰扫描",
    "扩展档案返回缓存",
    "改善网格日期、字数与操作区",
    "调整置顶模块间距"
   ],
   "en": [
    "Coalesce initial settings decoration scans",
    "Extend archive return caching",
    "Improve grid dates, counts and actions",
    "Adjust pinned section spacing"
   ],
   "zh-TW": [
    "設定首次建立合併裝飾掃描",
    "擴充檔案返回快取",
    "改善網格日期、字數及操作區",
    "調整置頂模組間距"
   ],
   "ja": [
    "設定初回構築の装飾走査を統合",
    "一覧復帰キャッシュを拡張",
    "グリッドの日付・件数・操作を改善",
    "固定項目の間隔を調整"
   ]
  }
 ],
 [
  "V42",
  "Trial06 B2",
  {
   "zh-CN": [
    "安全条件下复用编辑后返回的档案列表",
    "批量测量初始编辑布局",
    "减少无效多选与导航几何读取"
   ],
   "en": [
    "Reuse archive list after editing under safe conditions",
    "Batch initial editor geometry measurements",
    "Reduce redundant selection and navigation geometry work"
   ],
   "zh-TW": [
    "安全條件下重用編輯後返回的檔案列表",
    "批次測量初始編輯配置",
    "減少無效多選與導覽幾何讀取"
   ],
   "ja": [
    "安全条件で編集後の一覧を再利用",
    "編集初期の位置計測を一括化",
    "複数選択とナビ位置の不要な処理を削減"
   ]
  }
 ],
 [
  "V41",
  "Trial06 B1",
  {
   "zh-CN": [
    "修复多选局部更新失效",
    "横滑后立即点击另一卡片的交互候选",
    "减少无关变动触发网格重排",
    "扩展安全档案列表复用"
   ],
   "en": [
    "Fix incremental selection updates",
    "Improve immediate tapping after a swipe",
    "Avoid grid relayout on unrelated changes",
    "Extend safe archive reuse"
   ],
   "zh-TW": [
    "修正多選局部更新失效",
    "橫滑後立即點擊另一卡片的互動候選",
    "減少無關變動觸發網格重排",
    "擴充安全檔案列表重用"
   ],
   "ja": [
    "複数選択の部分更新を修正",
    "スワイプ直後の別カードタップを改善",
    "無関係な変更でのグリッド再配置を削減",
    "安全な一覧再利用を拡張"
   ]
  }
 ],
 [
  "V38–V40",
  "Trial05",
  {
   "zh-CN": [
    "横滑释放后新点击正常响应的候选",
    "档案卡片与字数预览复用",
    "收窄布局变量作用范围",
    "活动编辑器行文本缓存",
    "桌面500条档案重绘反馈代理381.6→190.5ms（V37→V40）"
   ],
   "en": [
    "Improve new taps after swipe release",
    "Reuse archive cards and text counts",
    "Narrow layout variable scope",
    "Cache active editor line decoding",
    "Desktop 500-card redraw proxy 381.6→190.5ms (V37→V40)"
   ],
   "zh-TW": [
    "橫滑釋放後新點擊正常回應的候選",
    "檔案卡片及字數預覽重用",
    "縮小配置變數作用範圍",
    "活動編輯器行文字快取",
    "桌面500條檔案重繪回饋代理381.6→190.5ms（V37→V40）"
   ],
   "ja": [
    "スワイプ解放後の新規タップ改善",
    "一覧カードと文字数を再利用",
    "レイアウト変数の範囲を縮小",
    "編集中の行テキストをキャッシュ",
    "デスクトップ500件描画指標381.6→190.5ms（V37→V40）"
   ]
  }
 ],
 [
  "V37",
  "Trial04 Batch 4",
  {
   "zh-CN": [
    "正文裁切改为固定 SVG 引用",
    "保留原渐隐、圆角和玻璃",
    "模拟器300行滑动rAF P95 41.7→25.1ms"
   ],
   "en": [
    "Use a fixed SVG clipping reference",
    "Retain fade, corners and glass",
    "Emulator 300-line scroll rAF P95 41.7→25.1ms"
   ],
   "zh-TW": [
    "正文裁切改為固定 SVG 參照",
    "保留原漸隱、圓角及玻璃",
    "模擬器300行捲動rAF P95 41.7→25.1ms"
   ],
   "ja": [
    "本文クリップを固定SVG参照へ",
    "フェード・角丸・ガラスを維持",
    "エミュレーター300行スクロールrAF P95 41.7→25.1ms"
   ]
  }
 ],
 [
  "V36",
  "Trial04 Batch 3",
  {
   "zh-CN": [
    "页面与档案节点安全复用",
    "合并离开编辑时的必要保存",
    "收窄正文样式影响范围",
    "模拟器300行返回1279→967ms"
   ],
   "en": [
    "Safely reuse page and archive nodes",
    "Combine required saves on editor exit",
    "Narrow editor style invalidation",
    "Emulator 300-line return 1279→967ms"
   ],
   "zh-TW": [
    "頁面與檔案節點安全重用",
    "合併離開編輯時的必要儲存",
    "縮小正文樣式影響範圍",
    "模擬器300行返回1279→967ms"
   ],
   "ja": [
    "画面と一覧ノードを安全に再利用",
    "編集終了時の保存を統合",
    "本文スタイル更新範囲を縮小",
    "エミュレーター300行復帰1279→967ms"
   ]
  }
 ],
 [
  "V35",
  "Trial04 Batch 2",
  {
   "zh-CN": [
    "收藏局部刷新",
    "设置控件集中初始化与滑块逐帧合并",
    "减少编辑初次挂载的提前测量",
    "桌面玻璃滑块输入与提交99.4→15.3ms"
   ],
   "en": [
    "Update only changed favorites",
    "Batch settings initialization and slider updates",
    "Reduce premature editor measurement",
    "Desktop glass-slider input and commit 99.4→15.3ms"
   ],
   "zh-TW": [
    "收藏局部更新",
    "設定控制項集中初始化與滑桿逐幀合併",
    "減少編輯首次掛載的提前測量",
    "桌面玻璃滑桿輸入與提交99.4→15.3ms"
   ],
   "ja": [
    "お気に入りを部分更新",
    "設定初期化とスライダー更新を一括化",
    "編集初回の早過ぎる測定を削減",
    "デスクトップのスライダー入力・反映99.4→15.3ms"
   ]
  }
 ],
 [
  "V34",
  "Trial04 Batch 1",
  {
   "zh-CN": [
    "Markdown行高度批量测量",
    "合并滚动裁切读写",
    "桌面300行打开838→656ms，布局次数305→6"
   ],
   "en": [
    "Batch Markdown row height measurement",
    "Coalesce scrolling clip reads and writes",
    "Desktop 300-line open 838→656ms, layouts 305→6"
   ],
   "zh-TW": [
    "Markdown行高度批次測量",
    "合併捲動裁切讀寫",
    "桌面300行開啟838→656ms，配置次數305→6"
   ],
   "ja": [
    "Markdown行高さの一括測定",
    "スクロールクリップの読み書きを統合",
    "デスクトップ300行表示838→656ms、レイアウト305→6回"
   ]
  }
 ],
 [
  "Trial03",
  "Early experimental line",
  {
   "zh-CN": [
    "正文顶部逐行渐隐及裁切",
    "资料卡与工具栏吸顶协调",
    "统一玻璃材质与交互边界"
   ],
   "en": [
    "Refine per-row top fading and clipping",
    "Coordinate sticky metadata and toolbar",
    "Unify glass materials and interaction boundaries"
   ],
   "zh-TW": [
    "正文頂部逐行漸隱及裁切",
    "資料卡與工具列吸頂協調",
    "統一玻璃材質及互動邊界"
   ],
   "ja": [
    "本文上部の行ごとのフェードとクリップ",
    "情報カードと固定ツールバーの連携",
    "ガラス材質と操作境界を統一"
   ]
  }
 ],
 [
  "Trial02",
  "A / B1–B4",
  {
   "zh-CN": [
    "紧凑日历记录点、置顶及最近打开动画",
    "多选节点与折叠状态保持",
    "心率、血氧单值和区间预览",
    "柔和及自定义文字高亮",
    "菜单关闭按钮及关于页调整"
   ],
   "en": [
    "Compact calendar dots and pinned/recent animations",
    "Preserve selection nodes and fold state",
    "Single/range heart rate and oxygen previews",
    "Soft and custom text highlight",
    "Refine close buttons and About"
   ],
   "zh-TW": [
    "緊湊日曆記錄點、置頂及最近開啟動畫",
    "多選節點與摺疊狀態保持",
    "心率、血氧單值及區間預覽",
    "柔和及自訂文字醒目提示",
    "選單關閉按鈕及關於頁調整"
   ],
   "ja": [
    "コンパクトカレンダーの点と固定・最近項目のアニメーション",
    "複数選択と折り畳み状態を保持",
    "心拍・血中酸素の単値と範囲",
    "柔らかいカスタム強調",
    "閉じるボタンと概要を調整"
   ]
  }
 ],
 [
  "Trial01",
  "Early experimental line",
  {
   "zh-CN": [
    "独立网格排版实验",
    "调整网格正文预览",
    "保留原正式线及数据格式"
   ],
   "en": [
    "Independent grid layout experiment",
    "Adjust grid text previews",
    "Retain the original development line and data format"
   ],
   "zh-TW": [
    "獨立網格排版實驗",
    "調整網格正文預覽",
    "保留原正式線及資料格式"
   ],
   "ja": [
    "独立グリッドレイアウトの実験",
    "本文プレビューを調整",
    "元の開発系統とデータ形式を維持"
   ]
  }
 ],
 [
  "Alpha 7 Fix 22",
  "Codex",
  {
   "zh-CN": [
    "正文渐变随滚动平滑变化",
    "对齐卡片收藏及更多按钮"
   ],
   "en": [
    "Smooth reader edge fades",
    "Align card favorite and more actions"
   ],
   "zh-TW": [
    "正文漸層隨捲動平滑變化",
    "對齊卡片收藏及更多按鈕"
   ],
   "ja": [
    "本文のフェードを滑らかに調整",
    "カードの操作アイコンを整列"
   ]
  }
 ],
 [
  "Alpha 7 Fix 21",
  "Codex",
  {
   "zh-CN": [
    "优化标准卡片及更多按钮位置",
    "修正正文顶部渐变覆盖区域"
   ],
   "en": [
    "Refine standard cards and more actions",
    "Correct reader top fade bounds"
   ],
   "zh-TW": [
    "最佳化標準卡片及更多按鈕位置",
    "修正正文頂部漸層範圍"
   ],
   "ja": [
    "標準カードと操作ボタンを調整",
    "本文上部のフェード範囲を修正"
   ]
  }
 ],
 [
  "Alpha 7 Fix 20",
  "Codex",
  {
   "zh-CN": [
    "修复历史分组档案",
    "改善惯性滚动中的导航",
    "优化正文裁切与卡片间距"
   ],
   "en": [
    "Fix historical group profiles",
    "Improve navigation during momentum scrolling",
    "Refine reader clipping and card spacing"
   ],
   "zh-TW": [
    "修正歷史群組檔案",
    "改善慣性捲動中的導覽",
    "最佳化正文裁切與卡片間距"
   ],
   "ja": [
    "過去のグループ記録を修正",
    "慣性スクロール中の移動を改善",
    "本文のクリップとカード間隔を調整"
   ]
  }
 ],
 [
  "Alpha 7 Fix 19",
  "Codex",
  {
   "zh-CN": [
    "优化编辑工具栏吸顶",
    "修复悬浮按钮拖动及分组搜索"
   ],
   "en": [
    "Refine sticky editor toolbar",
    "Fix floating button dragging and group search"
   ],
   "zh-TW": [
    "最佳化編輯工具列吸頂",
    "修正懸浮按鈕拖曳及群組搜尋"
   ],
   "ja": [
    "編集ツールバーの固定表示を改善",
    "フローティングボタンとグループ検索を修正"
   ]
  }
 ],
 [
  "Alpha 7 Fix 18",
  "Codex",
  {
   "zh-CN": [
    "改善日历多选与编辑吸顶",
    "合并同名分组物质",
    "统一分隔线"
   ],
   "en": [
    "Improve calendar selection and editor docking",
    "Merge substances in same-name groups",
    "Unify dividers"
   ],
   "zh-TW": [
    "改善日曆多選與編輯吸頂",
    "合併同名群組物質",
    "統一分隔線"
   ],
   "ja": [
    "カレンダーの複数選択と編集固定表示を改善",
    "同名グループの物質を統合",
    "区切り線を統一"
   ]
  }
 ],
 [
  "Alpha 7 Fix 17",
  "Codex",
  {
   "zh-CN": [
    "整理备份管理与恢复菜单",
    "调整备份频率及危险操作分区"
   ],
   "en": [
    "Reorganize backup and recovery controls",
    "Refine scheduling and destructive action grouping"
   ],
   "zh-TW": [
    "整理備份管理與還原選單",
    "調整備份頻率及危險操作分區"
   ],
   "ja": [
    "バックアップと復元メニューを整理",
    "頻度と破壊的操作の区分を調整"
   ]
  }
 ],
 [
  "Alpha 7 Fix 16",
  "Codex",
  {
   "zh-CN": [
    "优化多选工具栏和视口",
    "调整卡片留白及日历",
    "完善图标预览"
   ],
   "en": [
    "Improve selection toolbar and viewport",
    "Refine card spacing and calendar",
    "Improve icon preview"
   ],
   "zh-TW": [
    "最佳化多選工具列及視窗",
    "調整卡片留白與日曆",
    "完善圖示預覽"
   ],
   "ja": [
    "複数選択ツールバーと表示範囲を改善",
    "カードとカレンダーの余白を調整",
    "アイコンプレビューを改善"
   ]
  }
 ],
 [
  "Alpha 7 Fix 15",
  "Codex",
  {
   "zh-CN": [
    "修复窗口与主题切换细节",
    "优化悬浮按钮定位",
    "改善多选及编辑工具栏"
   ],
   "en": [
    "Refine window and theme transitions",
    "Stabilize floating controls",
    "Improve selection and editor toolbar"
   ],
   "zh-TW": [
    "修正視窗與主題切換細節",
    "最佳化懸浮按鈕定位",
    "改善多選及編輯工具列"
   ],
   "ja": [
    "ウィンドウとテーマ切替を修正",
    "フローティング操作を安定化",
    "複数選択と編集ツールバーを改善"
   ]
  }
 ],
 [
  "Alpha 7 Fix 14",
  "Codex",
  {
   "zh-CN": [
    "修复编辑工具栏吸顶边界",
    "改善日历多选",
    "处理悬浮按钮避让"
   ],
   "en": [
    "Fix sticky editor boundaries",
    "Improve calendar selection",
    "Resolve floating control overlap"
   ],
   "zh-TW": [
    "修正編輯工具列吸頂邊界",
    "改善日曆多選",
    "處理懸浮按鈕避讓"
   ],
   "ja": [
    "編集ツールバーの固定境界を修正",
    "カレンダー複数選択を改善",
    "フローティング操作の重なりを調整"
   ]
  }
 ],
 [
  "Alpha 7 Fix 13",
  "Codex",
  {
   "zh-CN": [
    "完善设置导入校验及合并覆盖",
    "修复依赖项显示",
    "完善关闭动画与手势"
   ],
   "en": [
    "Validate settings imports and merge modes",
    "Fix dependent setting visibility",
    "Improve motion-off behavior and gestures"
   ],
   "zh-TW": [
    "完善設定匯入驗證及合併覆蓋",
    "修正相依項顯示",
    "完善關閉動畫與手勢"
   ],
   "ja": [
    "設定インポートの検証と統合方式を改善",
    "依存設定の表示を修正",
    "アニメーション無効時とジェスチャーを改善"
   ]
  }
 ],
 [
  "Alpha 7 Fix 12",
  "Codex",
  {
   "zh-CN": [
    "体征按钮横排",
    "调整顶栏及选中状态",
    "重新设计日期滚轮"
   ],
   "en": [
    "Align vital-sign controls horizontally",
    "Refine top bars and selection",
    "Redesign date wheel"
   ],
   "zh-TW": [
    "體徵按鈕橫排",
    "調整頂欄及選中狀態",
    "重新設計日期滾輪"
   ],
   "ja": [
    "バイタル操作を横並びに変更",
    "上部バーと選択状態を調整",
    "日付ホイールを再設計"
   ]
  }
 ],
 [
  "Alpha 7 Fix 11",
  "Codex",
  {
   "zh-CN": [
    "统一动画参数及手势",
    "优化胶囊与紧凑日历"
   ],
   "en": [
    "Unify motion tokens and gestures",
    "Refine capsules and compact calendar"
   ],
   "zh-TW": [
    "統一動畫參數及手勢",
    "最佳化膠囊與緊湊日曆"
   ],
   "ja": [
    "アニメーション設定とジェスチャーを統一",
    "カプセルとコンパクトカレンダーを改善"
   ]
  }
 ],
 [
  "Alpha 7 Fix 10",
  "Codex",
  {
   "zh-CN": [
    "修复顶栏接缝",
    "完善玻璃自定义参数"
   ],
   "en": [
    "Fix top bar seams",
    "Refine glass customization"
   ],
   "zh-TW": [
    "修正頂欄接縫",
    "完善玻璃自訂參數"
   ],
   "ja": [
    "上部バーの継ぎ目を修正",
    "ガラス効果のカスタマイズを改善"
   ]
  }
 ],
 [
  "Alpha 7 Fix 9",
  "Codex",
  {
   "zh-CN": [
    "玻璃高光改为纵向并跟随自定义参数"
   ],
   "en": [
    "Use vertical glass reflections driven by custom settings"
   ],
   "zh-TW": [
    "玻璃高光改為縱向並跟隨自訂參數"
   ],
   "ja": [
    "ガラス反射を縦方向に変更し設定と連動"
   ]
  }
 ],
 [
  "Alpha 7 Fix 8",
  "Codex",
  {
   "zh-CN": [
    "统一基础玻璃材质",
    "减少嵌套重复模糊"
   ],
   "en": [
    "Unify base glass materials",
    "Reduce redundant nested blur"
   ],
   "zh-TW": [
    "統一基礎玻璃材質",
    "減少巢狀重複模糊"
   ],
   "ja": [
    "基本ガラス素材を統一",
    "重複したぼかしを削減"
   ]
  }
 ],
 [
  "Alpha 7 Fix 7",
  "Codex",
  {
   "zh-CN": [
    "拆解设置页性能耗时",
    "收敛编辑页顶栏玻璃效果"
   ],
   "en": [
    "Profile settings performance",
    "Consolidate editor top-bar glass"
   ],
   "zh-TW": [
    "拆解設定頁效能耗時",
    "收斂編輯頁頂欄玻璃效果"
   ],
   "ja": [
    "設定画面の処理時間を分析",
    "編集上部バーのガラス効果を整理"
   ]
  }
 ],
 [
  "Alpha 7 Fix 6",
  "Codex",
  {
   "zh-CN": [
    "缩小设置缓存失效范围",
    "优化设置页预渲染"
   ],
   "en": [
    "Narrow settings cache invalidation",
    "Improve settings pre-rendering"
   ],
   "zh-TW": [
    "縮小設定快取失效範圍",
    "最佳化設定頁預先渲染"
   ],
   "ja": [
    "設定キャッシュの無効化範囲を縮小",
    "事前描画を改善"
   ]
  }
 ],
 [
  "Alpha 7 Fix 5",
  "Codex",
  {
   "zh-CN": [
    "增加构建守卫",
    "恢复原生窗口外观",
    "调整图标比例"
   ],
   "en": [
    "Add build guards",
    "Restore native window appearance",
    "Adjust icon proportions"
   ],
   "zh-TW": [
    "增加建置守衛",
    "還原原生視窗外觀",
    "調整圖示比例"
   ],
   "ja": [
    "ビルド検証を追加",
    "ネイティブウィンドウの外観を復元",
    "アイコン比率を調整"
   ]
  }
 ],
 [
  "Alpha 7 Fix 4",
  "Codex",
  {
   "zh-CN": [
    "修复原生源码与构建不一致",
    "完善数据库启动守卫",
    "统一分隔线"
   ],
   "en": [
    "Fix native source/build mismatch",
    "Improve database startup guard",
    "Unify dividers"
   ],
   "zh-TW": [
    "修正原生原始碼與建置不一致",
    "完善資料庫啟動守衛",
    "統一分隔線"
   ],
   "ja": [
    "ネイティブソースとビルドの不一致を修正",
    "DB 起動時の検証を改善",
    "区切り線を統一"
   ]
  }
 ],
 [
  "Alpha 7 Fix 3",
  "Codex",
  {
   "zh-CN": [
    "精调筛选行及心率胶囊文字",
    "改善设置缩放",
    "原生同步缺陷由 Fix 4 修正"
   ],
   "en": [
    "Refine filter rows and heart-rate labels",
    "Improve settings scaling",
    "Native sync issue addressed in Fix 4"
   ],
   "zh-TW": [
    "精調篩選列及心率膠囊文字",
    "改善設定縮放",
    "原生同步缺陷由 Fix 4 修正"
   ],
   "ja": [
    "フィルター行と心拍ラベルを調整",
    "設定の拡大縮小を改善",
    "ネイティブ同期の問題は Fix 4 で対応"
   ]
  }
 ],
 [
  "Alpha 7 Fix 2",
  "Codex",
  {
   "zh-CN": [
    "数据可靠性及性能修复候选",
    "调整原生与界面稳定性",
    "原生构建一致性由 Fix 4 修正"
   ],
   "en": [
    "Data reliability and performance candidate",
    "Refine native and UI stability",
    "Native build consistency addressed in Fix 4"
   ],
   "zh-TW": [
    "資料可靠性及效能修正候選",
    "調整原生與介面穩定性",
    "原生建置一致性由 Fix 4 修正"
   ],
   "ja": [
    "データ信頼性と性能改善の候補",
    "ネイティブと UI の安定性を調整",
    "ビルド整合性は Fix 4 で対応"
   ]
  }
 ],
 [
  "Alpha 7 Fix",
  "Codex",
  {
   "zh-CN": [
    "窗口切换与闪动修复候选"
   ],
   "en": [
    "Window transition and flicker fix candidate"
   ],
   "zh-TW": [
    "視窗切換與閃動修正候選"
   ],
   "ja": [
    "ウィンドウ切替とちらつき修正の候補"
   ]
  }
 ],
 [
  "Android Alpha 7",
  "V1.26.0",
  {
   "zh-CN": [
    "完善备份调度",
    "试验可选的后台本地加密恢复机制"
   ],
   "en": [
    "Refine backup scheduling",
    "Experiment with optional background encrypted local recovery"
   ],
   "zh-TW": [
    "完善備份排程",
    "試驗可選的背景本機加密還原機制"
   ],
   "ja": [
    "バックアップのスケジュールを改善",
    "任意のバックグラウンド暗号化ローカル復元を試験"
   ]
  }
 ],
 [
  "Android Alpha 6",
  "V1.26.0",
  {
   "zh-CN": [
    "优化窗口、趋势及预览",
    "完善应用锁相关身份验证流程"
   ],
   "en": [
    "Improve windows, trends and previews",
    "Refine authentication for app-lock operations"
   ],
   "zh-TW": [
    "最佳化視窗、趨勢及預覽",
    "完善應用程式鎖相關身分驗證流程"
   ],
   "ja": [
    "ウィンドウと傾向表示、プレビューを改善",
    "アプリロック操作の認証を改善"
   ]
  }
 ],
 [
  "Android Alpha 5",
  "V1.26.0",
  {
   "zh-CN": [
    "完善设置位置、记录行样式及滚轮"
   ],
   "en": [
    "Refine settings position, record row styles and wheels"
   ],
   "zh-TW": [
    "完善設定位置、記錄列樣式及滾輪"
   ],
   "ja": [
    "設定の位置、記録行スタイル、ホイールを改善"
   ]
  }
 ],
 [
  "Android Alpha 4",
  "V1.26.0",
  {
   "zh-CN": [
    "调整多选布局及设置分类",
    "完善图标与完整性校验"
   ],
   "en": [
    "Refine selection layout and settings categories",
    "Improve icons and integrity checks"
   ],
   "zh-TW": [
    "調整多選版面及設定分類",
    "完善圖示與完整性驗證"
   ],
   "ja": [
    "複数選択と設定分類を調整",
    "アイコンと整合性検証を改善"
   ]
  }
 ],
 [
  "Android Alpha 3",
  "V1.26.0",
  {
   "zh-CN": [
    "完善搜索、布局与胶囊",
    "优化备份列表排序"
   ],
   "en": [
    "Improve search, layouts and capsules",
    "Refine backup sorting"
   ],
   "zh-TW": [
    "完善搜尋、版面與膠囊",
    "最佳化備份清單排序"
   ],
   "ja": [
    "検索、レイアウト、カプセルを改善",
    "バックアップの並び順を調整"
   ]
  }
 ],
 [
  "Android Alpha 2",
  "V1.26.0",
  {
   "zh-CN": [
    "完善设置及多选",
    "优化系统文件选择器流程"
   ],
   "en": [
    "Improve settings and selection",
    "Refine system file-picker flow"
   ],
   "zh-TW": [
    "完善設定及多選",
    "最佳化系統檔案選擇器流程"
   ],
   "ja": [
    "設定と複数選択を改善",
    "システムファイル選択の流れを調整"
   ]
  }
 ],
 [
  "Android Alpha 1",
  "V1.26.0",
  {
   "zh-CN": [
    "Android 原生集成候选",
    "接入系统文件夹与分享",
    "接续原生存储、安全及蓝牙功能"
   ],
   "en": [
    "Android integration candidate",
    "Integrate system folders and sharing",
    "Continue native storage, security and Bluetooth features"
   ],
   "zh-TW": [
    "Android 原生整合候選",
    "接入系統資料夾與分享",
    "接續原生儲存、安全及藍牙功能"
   ],
   "ja": [
    "Android 統合候補",
    "システムフォルダーと共有を統合",
    "ネイティブ保存、セキュリティ、Bluetooth 機能を継承"
   ]
  }
 ],
 [
  "Web Preview 25 Fix",
  "V1.26.0",
  {
   "zh-CN": [
    "已加密本地备份可直接导出，无需重复加密"
   ],
   "en": [
    "Export existing encrypted local backups without re-encryption"
   ],
   "zh-TW": [
    "已加密本機備份可直接匯出，無需重複加密"
   ],
   "ja": [
    "暗号化済みローカルバックアップを再暗号化せずに出力"
   ]
  }
 ],
 [
  "Web Preview 25",
  "V1.26.0",
  {
   "zh-CN": [
    "完善安全策略及历史备份保留",
    "优化分享导出及多窗口冲突保护"
   ],
   "en": [
    "Refine security and backup retention",
    "Improve sharing and multi-window conflict protection"
   ],
   "zh-TW": [
    "完善安全策略及歷史備份保留",
    "最佳化分享匯出及多視窗衝突保護"
   ],
   "ja": [
    "セキュリティとバックアップ保持を改善",
    "共有と複数ウィンドウの競合保護を改善"
   ]
  }
 ],
 [
  "Web Preview 24",
  "V1.26.0",
  {
   "zh-CN": [
    "自动加密备份",
    "内部备份加解密迁移及状态提示"
   ],
   "en": [
    "Automatic encrypted backups",
    "Migrate internal backups and display status"
   ],
   "zh-TW": [
    "自動加密備份",
    "內部備份加解密遷移及狀態提示"
   ],
   "ja": [
    "自動暗号化バックアップ",
    "内部バックアップの移行と状態表示"
   ]
  }
 ],
 [
  "Web Preview 23",
  "V1.26.0",
  {
   "zh-CN": [
    "统一安全密码及 JSON 加密策略",
    "内部备份密码迁移"
   ],
   "en": [
    "Unify security passwords and JSON encryption policy",
    "Migrate internal backup passwords"
   ],
   "zh-TW": [
    "統一安全密碼及 JSON 加密策略",
    "內部備份密碼遷移"
   ],
   "ja": [
    "セキュリティパスワードと JSON 暗号化方針を統一",
    "内部バックアップのパスワード移行"
   ]
  }
 ],
 [
  "Web Preview 22",
  "V1.26.0",
  {
   "zh-CN": [
    "统一导入导出及完整备份",
    "完善文件校验和关于页面"
   ],
   "en": [
    "Unify data transfers and full backups",
    "Improve file verification and About page"
   ],
   "zh-TW": [
    "統一匯入匯出及完整備份",
    "完善檔案驗證及關於頁面"
   ],
   "ja": [
    "データ入出力と完全バックアップを統一",
    "ファイル検証と情報画面を改善"
   ]
  }
 ],
 [
  "Web Preview 1–21",
  "V1.26.0",
  {
   "zh-CN": [
    "逐步完善主题、玻璃外观及首页",
    "扩展设置、编辑器、搜索和心率交互"
   ],
   "en": [
    "Progressively improve themes, glass and home",
    "Extend settings, editing, search and heart-rate interaction"
   ],
   "zh-TW": [
    "逐步完善主題、玻璃外觀及首頁",
    "擴充設定、編輯器、搜尋和心率互動"
   ],
   "ja": [
    "テーマ、ガラス効果、ホームを段階的に改善",
    "設定、編集、検索、心拍操作を拡張"
   ]
  }
 ],
 [
  "V1.25.x",
  "Android",
  {
   "zh-CN": [
    "Android 原生功能探索及内部测试"
   ],
   "en": [
    "Early Android native exploration and internal testing"
   ],
   "zh-TW": [
    "Android 原生功能探索及內部測試"
   ],
   "ja": [
    "Android ネイティブ機能の初期検討と内部テスト"
   ]
  }
 ]
];
function renderChanges81(p){p.classList.add('changes-panel79');const el=document.createElement('div');el.className='changes78';p.append(el)}
function ensureChanges81(el){
 const lang=uiLocale();if(el.dataset.locale81===lang)return;
 const arrow='<svg class="change-arrow79" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 if(!el.children.length){const fragment=document.createDocumentFragment();for(const [v,b,localized] of changelog81){const d=document.createElement('details');d.open=v===changelog81[0][0];d.innerHTML=`<summary><div><strong data-user-text>${esc(v)}</strong>${v===changelog81[0][0]?` <small class="current-label79" data-user-text>${esc(tr('当前版本'))}</small>`:''}<br><small data-user-text>${esc(b)}</small></div>${arrow}</summary><ul data-user-text>${(localized[lang]||localized.en).map(i=>`<li data-user-text>${esc(i)}</li>`).join('')}</ul>`;fragment.append(d)}el.append(fragment)}
 else{[...el.children].forEach((d,i)=>{const row=changelog81[i],localized=row[2][lang]||row[2].en;[...d.querySelectorAll('li')].forEach((li,j)=>{li.textContent=localized[j]});const label=d.querySelector('.current-label79');if(label)label.textContent=tr('当前版本')})}
 el.dataset.locale81=lang;
}
// Historical cards are constructed only when needed; settings cache retains the
// same host and expanded card state on subsequent visits or language changes.
const showChanges81Base=showSettings55;showSettings55=function(...args){const r=showChanges81Base(...args);if(detail55==='changes78'||state.settings.settingsMode56==='classic'&&!detail55){const el=sh55?.querySelector('.changes78');if(el)ensureChanges81(el)}return r};
