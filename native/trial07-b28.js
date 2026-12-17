/* V82 / B28: approved About layout, local avatar, explicit portable settings restore.
 * Keep existing full restore and atomic transaction paths. Never import security
 * or device policies through the new optional merge-settings branch. */
function backupSettingInfo82(full,raw,extras){
 if(!full)return {};
 const d=defaults().settings,portable=new Set(portableSettingKeys80(d));
 const keys=Object.entries(mj22IsObj(raw)?raw:{}).filter(([k,v])=>Object.hasOwn(d,k)&&cfgValueOk(k,v,d)).map(([k])=>k);
 const rawPortableExtras82={};
 if(Array.isArray(extras?.quick?.fav))rawPortableExtras82.quick={fav:extras.quick.fav.filter(v=>typeof v==='string').slice(0,30)};
 if(Array.isArray(extras?.folds))rawPortableExtras82.folds=extras.folds.filter(v=>typeof v==='string').slice(0,100);
 if(['md','json','csv','xlsx','html','pdf'].includes(extras?.export))rawPortableExtras82.export=extras.export;
 return {settingCount82:keys.length,portableKeys82:keys.filter(k=>portable.has(k)),rawPortableExtras82};
}
function mergeSettings82(next,info){
 const d=defaults().settings,allowed=new Set(portableSettingKeys80(d));
 for(const k of info.portableKeys82||[]){if(allowed.has(k)&&Object.hasOwn(info.state.settings,k)&&cfgValueOk(k,info.state.settings[k],d))next.settings[k]=cfgClone(info.state.settings[k])}
 // State received from mj22Decode is already sanitized. Keep absent preferences
 // and record-linked keys from the normal merge; no resetting local defaults.
 return next;
}
words75([["开发时记的初衷，是想有一个适合自己长期使用的记录工具。不局限于日记，也可以记录生活中的各种细节。尽可能保留记录的自由，也重视个人数据的隐私。", "I started making Moment Journal because I wanted a tool I could use for years. It is not limited to journaling; it can also record the little details of everyday life. I want to keep recording as flexible as possible while respecting the privacy of personal data.", "開發時記的初衷，是想有一個適合自己長期使用的記錄工具。不侷限於日記，也可以記錄生活中的各種細節。盡可能保留記錄的自由，也重視個人資料的隱私。", "時記を作り始めたのは、自分で長く使える記録ツールが欲しかったからです。日記だけでなく、日々のさまざまなことも記録できます。できるだけ自由に記録できること、そして個人データのプライバシーを大切にしています。"], ["记录当下，留存感受。", "Record the present, keep the feelings.", "記錄當下，留存感受。", "今を記録し、感じたことを残す。"], ["请作者喝杯咖啡", "Buy the developer a coffee", "請作者喝杯咖啡", "開発者にコーヒーをおごる"], ["支持入口暂未开放", "Support is not available yet", "支援入口尚未開放", "支援窓口はまだ準備中です"], ["时记是一个独立开发的本地记录工具。如果它对你有所帮助，欢迎支持项目的持续开发与维护。", "Moment Journal is an independently developed local recording tool. If you find it useful, you are welcome to support its ongoing development and maintenance.", "時記是一個獨立開發的本機記錄工具。如果它對你有所幫助，歡迎支援專案的持續開發與維護。", "時記は個人開発のローカル記録ツールです。役に立ったと感じたら、開発とメンテナンスを支援していただけると嬉しいです。"]]);
words75([
 ['设置项','Settings included','設定項目','設定項目数'],
 ['同时恢复备份中的设置','Also restore settings from backup','同時還原備份中的設定','バックアップ内の設定も復元する'],
 ['仅添加不存在的记录，同时恢复可迁移设置。','Add new records only and restore portable settings.','僅新增不存在的記錄，同時還原可移轉設定。','存在しない記録のみ追加し、移行可能な設定も復元します。'],
 ['仅添加不存在的记录，保留本机设置。','Add new records only; keep local settings.','僅新增不存在的記錄，保留本機設定。','存在しない記録のみ追加し、現在の設定を保持します。'],
 ['合并记录，同时恢复可迁移设置。','Merge records and restore portable settings.','合併記錄，同時還原可移轉設定。','記録を統合し、移行可能な設定も復元します。'],
 ['记录时间，留存生活。','Record time, preserve life.','記錄時間，留存生活。','時間を記録し、日々を残す。'],

 ['开发者','Developer','開發者','開発者'],['独立开发者','Independent developer','獨立開發者','個人開発者'],['项目与支持','Project & support','專案與支援','プロジェクトとサポート'],
 ['问题反馈','Feedback','問題回饋','フィードバック'],['第三方组件与许可','Third-party components & licenses','第三方元件與授權','外部コンポーネントとライセンス'],
 ['项目仓库目前未公开。可通过开发者的 X 或 Telegram 联系反馈。','The project repository is currently private. Send feedback via the developer’s X or Telegram.','專案儲存庫目前未公開。可透過開發者的 X 或 Telegram 聯絡回饋。','リポジトリは現在非公開です。開発者の X または Telegram からご連絡ください。'],
 ['主要运行时组件','Main runtime components','主要執行階段元件','主な実行時コンポーネント'],
 ['以下列出主要直接依赖的许可信息，不代表时记本身已开源。完整第三方声明以各依赖随附的许可证为准。','Licenses of major direct dependencies are listed below. This does not mean Moment Journal is open source. Refer to the licenses supplied with each dependency for full notices.','以下列出主要直接相依套件的授權資訊，不代表時記本身已開源。完整第三方聲明以各相依套件隨附的授權條款為準。','主な直接依存関係のライセンスを記載します。時記自体がオープンソースであることを意味しません。詳細は各依存関係に付属するライセンスをご確認ください。'],
 ['记录保存在本机 Android SQLite 数据库中，数据库值使用 Android Keystore 管理的设备密钥加密。应用锁与当前普通版数据库密钥相互独立。','Records are stored in a local Android SQLite database. Values are encrypted with a device key managed by Android Keystore. App lock is separate from the standard database key.','記錄保存在本機 Android SQLite 資料庫中，資料庫值使用 Android Keystore 管理的裝置金鑰加密。應用鎖與目前普通版資料庫金鑰相互獨立。','記録は端末の Android SQLite データベースに保存され、値は Android Keystore 管理の端末鍵で暗号化されます。アプリロックは標準版のデータベース鍵とは独立しています。'],
 ['导出的文件可能包含敏感信息。加密 JSON 备份需使用对应密码恢复；其他导出格式为明文。卸载或清除应用数据会丢失本机数据，请定期保存独立备份。','Exports may contain sensitive information. Encrypted JSON backups require their password; other export formats are plaintext. Uninstalling or clearing app data removes local data. Keep separate backups.','匯出的檔案可能包含敏感資訊。加密 JSON 備份需使用對應密碼還原；其他匯出格式為明文。解除安裝或清除應用資料會遺失本機資料，請定期保存獨立備份。','エクスポートには機密情報が含まれる場合があります。暗号化 JSON の復元には対応するパスワードが必要です。他の形式は平文です。アンインストールやデータ消去に備え、独立したバックアップを保管してください。'],
 ['蓝牙用于连接心率设备；文件权限用于用户选择的导入导出位置。外部社交链接仅在点击时由系统打开，不携带记录内容。','Bluetooth connects heart-rate devices. File access is used for user-selected import/export locations. External social links open through the system on demand without journal content.','藍牙用於連接心率裝置；檔案權限用於使用者選取的匯入匯出位置。外部社群連結僅在點擊時由系統開啟，不攜帶記錄內容。','Bluetooth は心拍計の接続に使用し、ファイルアクセスは利用者が選択した入出力先に使用します。SNS リンクは操作時にシステムで開き、記録内容を渡しません。']
]);
const avatar82='data:image/webp;base64,__AVATAR82__';
const css82=document.createElement('style');css82.id='trial07-b28';css82.textContent=`
:root #app .about82-intro h3{font-size:1em;color:var(--accent);font-weight:550;margin:0 0 .65em}
:root #app .about82-intro p{margin:0;line-height:1.65}
:root #app .about82-caption{color:var(--muted);font-size:.87em;font-weight:500;margin:0 0 .8em;text-align:start}
:root #app .developer82{display:flex;align-items:center;gap:10px;padding:4px 0 14px;min-width:0;border-bottom:1px solid var(--border);margin-bottom:8px}
:root #app .developer82 img{display:block;width:calc(44px * var(--ui-scale,1));height:calc(44px * var(--ui-scale,1));object-fit:cover;border-radius:50%;flex:none;background:var(--soft)}
:root #app .developer82 strong{font-size:1.15em;line-height:1.35}
:root #app .developer82 small{display:block;font-size:.86em;color:var(--muted);margin-top:4px}
:root #app .about82-links .menuitem{display:flex;gap:14px;padding:10px 0;border-bottom:0!important;min-width:0}
:root #app .about82-links .menuitem>svg:first-child{width:1.4em;height:1.4em;flex:none;color:var(--fg)}
:root #app .about82-links .menuitem>svg:last-child{width:.86em;height:.86em;flex:none;color:var(--muted);margin-inline-start:auto}
:root #app .about82-links .menuitem .about82-external path{fill:none!important;stroke:currentColor!important;stroke-width:1.8!important;stroke-linecap:round;stroke-linejoin:round}
:root #app .about82-links .menuitem .about82-link-text{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:start;overflow-wrap:anywhere}
:root #app .about82-links .about82-link-text small{color:var(--muted);font-size:.83em;white-space:normal}
:root #app .about82-project .menuitem{padding:10px 0;min-height:44px;border-bottom:0!important}
:root #app .about82-project .menuitem>span{flex:1;text-align:start}
:root #overlay .restore-prefs82{margin:8px 0;gap:8px;min-height:42px}
:root #overlay .restore-prefs82 input{flex:none;width:auto;min-width:0;margin:0}

:root #app .about82-links .menuitem>svg:first-child,:root #app .about82-project .menuitem>svg:first-child,:root #app .support84 h3>svg,:root #app .ai-about-b2 .ai-symbol-b2{color:var(--accent)!important}
:root #app .about82-project .menuitem>svg:last-child{color:var(--muted)}
:root #app .support84 h3{display:flex;align-items:center;gap:10px;font-size:1.1em;margin:0 0 14px;text-align:start;color:var(--fg)}
:root #app .support84 h3 svg{width:1.15em;height:1.15em;flex:none}
:root #app .support84>p{color:var(--muted);line-height:1.65;margin:0 0 14px}
:root #app .support84 .primary{display:flex;justify-content:center;align-items:center;gap:8px;width:100%;min-height:48px;border-radius:var(--r);padding:12px;color:var(--accentfg);background:var(--accent)}
:root #app .support84 .primary svg{flex:none;color:inherit;stroke:currentColor}
:root #app .support84 .support-state84{text-align:center;font-size:.84em;margin:8px 0 0}
:root #app .mj22-footer{padding-bottom:22px}
`;document.head.append(css82);
// Preserve the approved layout, app logo/AI symbols and global card material.
function aboutLink82(action,glyph,name,sub){return `<button class="menuitem" type="button" data-act="${action}">${glyph}<span class="about82-link-text" data-user-text><span>${esc(name)}</span><small>${esc(sub)}</small></span><svg class="about82-external" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></button>`}
function aboutAction82(action,glyph,label){return `<button class="menuitem" type="button" data-act="${action}">${icon(glyph)}<span data-user-text data-about-label82="${esc(label)}">${esc(tr(label))}</span>${icon('next')}</button>`}
mj22About=function(){return `<div class="about-brand mj22-brand"><div class="logo">${icon('book')}</div><h2>${esc(tr('时记'))}</h2><p class="muted" data-user-text>Moment Journal</p><p class="muted" data-user-text>V1.26.0 Beta 3 · V107</p><p class="muted" data-user-text data-about-label82="记录时间，留存生活。">${esc(tr('记录时间，留存生活。'))}</p></div>
<div class="mj22-about-card about82-intro"><h3 data-user-text data-about-label82="关于时记">${esc(tr('关于时记'))}</h3><p data-user-text data-about-label82="开发时记的初衷，是想有一个适合自己长期使用的记录工具。不局限于日记，也可以记录生活中的各种细节。尽可能保留记录的自由，也重视个人数据的隐私。">${esc(tr('开发时记的初衷，是想有一个适合自己长期使用的记录工具。不局限于日记，也可以记录生活中的各种细节。尽可能保留记录的自由，也重视个人数据的隐私。'))}</p></div>
<div class="mj22-about-card about-meta about82-links"><h3 class="about82-caption" data-user-text data-about-label82="开发者">${esc(tr('开发者'))}</h3><div class="developer82"><img src="${avatar82}" alt="pl8225" width="44" height="44"><div><strong data-user-text>pl8225</strong><small data-user-text data-about-label82="独立开发者">${esc(tr('独立开发者'))}</small></div></div>
${aboutLink82('mj22github',icon('github'),'GitHub','pl8225 / MomentJournal')}${aboutLink82('social78:x',socialIcons78.x,'X','@pl8225_')}${aboutLink82('social78:telegram',socialIcons78.telegram,'Telegram','@pl8225')}</div>
<div class="mj22-about-card about82-project"><h3 class="about82-caption" data-user-text data-about-label82="项目与支持">${esc(tr('项目与支持'))}</h3>${aboutAction82('mj22changelog','history','更新日志')}${aboutAction82('mj22privacy','shield','隐私与数据说明')}${aboutAction82('feedback82','feedback87','问题反馈')}${aboutAction82('licenses82','file','第三方组件与许可')}</div>
<div class="mj22-about-card ai-about-b2"><h3 data-user-text data-about-label82="AI 辅助开发">${esc(tr('AI 辅助开发'))}</h3><div class="ai-grid-b2"><div><span class="ai-symbol-b2">${icon('chatB2')}</span><strong data-user-text>ChatGPT</strong><small data-user-text data-about-label82="设计与核心开发">${esc(tr('设计与核心开发'))}</small></div><div><span class="ai-symbol-b2">${icon('terminalB2')}</span><strong data-user-text>Codex</strong><small data-user-text data-about-label82="辅助开发">${esc(tr('辅助开发'))}</small></div></div></div><div class="mj22-about-card mj22-support support84"><h3>${icon('coffee')}<span data-user-text data-about-label82="支持开发">${esc(tr('支持开发'))}</span></h3><p data-user-text data-about-label82="时记是一个独立开发的本地记录工具。如果它对你有所帮助，欢迎支持项目的持续开发与维护。">${esc(tr('时记是一个独立开发的本地记录工具。如果它对你有所帮助，欢迎支持项目的持续开发与维护。'))}</p><button type="button" class="primary" data-act="support82">${icon('coffee')}<span data-user-text data-about-label82="请作者喝杯咖啡">${esc(tr('请作者喝杯咖啡'))}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 4h7v7M20 4l-9 9M10 5H5v15h15v-5"/></svg></button><p class="muted support-state84" data-user-text data-about-label82="支持入口暂未开放">${esc(tr('支持入口暂未开放'))}</p></div><footer class="mj22-footer muted"><p data-user-text data-about-label82="记录当下，留存感受。">${esc(tr('记录当下，留存感受。'))}</p><p data-user-text>© 2026 pl8225</p></footer>`};
const actionsBefore82=extraActions;extraActions=function(a){
 if(a==='mj22privacy'){modal('隐私与数据说明', ['记录保存在本机 Android SQLite 数据库中，数据库值使用 Android Keystore 管理的设备密钥加密。应用锁与当前普通版数据库密钥相互独立。','导出的文件可能包含敏感信息。加密 JSON 备份需使用对应密码恢复；其他导出格式为明文。卸载或清除应用数据会丢失本机数据，请定期保存独立备份。','蓝牙用于连接心率设备；文件权限用于用户选择的导入导出位置。外部社交链接仅在点击时由系统打开，不携带记录内容。'].map(s=>`<p>${esc(tr(s))}</p>`).join(''));return true}
 if(a==='feedback82'){modal('问题反馈',`<p>${esc(tr('项目仓库目前未公开。可通过开发者的 X 或 Telegram 联系反馈。'))}</p>${aboutLink82('social78:x',socialIcons78.x,'X','@pl8225_')}${aboutLink82('social78:telegram',socialIcons78.telegram,'Telegram','@pl8225')}`);return true}
 if(a==='support82'){modal('支持开发',`<p>${esc(tr('时记是一个独立开发的本地记录工具。如果它对你有所帮助，欢迎支持项目的持续开发与维护。'))}</p><p class="muted">${esc(tr('支持入口暂未开放'))}</p>`);return true}
 if(a==='licenses82'){modal('第三方组件与许可',`<p>${esc(tr('主要运行时组件'))}</p><div class="mj22-summary" data-user-text>${[['Capacitor Core / Android 8.5.3','MIT'],['Capacitor Community Bluetooth LE 8.4.0','MIT'],['FastDOM 1.0.12','MIT'],...(window.Motion?.animate?[['Motion 12.24.7','MIT']]:[]),['Bouncy Castle 1.79','Bouncy Castle License (MIT-style)'],['AndroidX AppCompat / Biometric / WorkManager','Apache-2.0']].map(([k,v])=>`<div><span>${esc(k)}</span><strong>${v}</strong></div>`).join('')}</div><p>${esc(tr('以下列出主要直接依赖的许可信息，不代表时记本身已开源。完整第三方声明以各依赖随附的许可证为准。'))}</p>`);return true}
 return actionsBefore82(a);
};

// The settings shell may be reused during a locale change. Refresh only About labels.
const aboutLocale82=new WeakMap(),showSettingsBefore82=showSettings55;
showSettings55=function(...args){const result=showSettingsBefore82(...args),brand=sh55?.querySelector('.mj22-brand');if(brand&&aboutLocale82.get(brand)!==uiLocale()){for(const n of brand.parentElement.querySelectorAll('[data-about-label82]'))n.textContent=tr(n.dataset.aboutLabel82);aboutLocale82.set(brand,uiLocale())}return result};
