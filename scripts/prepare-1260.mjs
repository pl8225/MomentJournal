import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {frostTile62} from './frost-tile-62.mjs';
import {join} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));const p=s=>join(root,s);const read=s=>readFileSync(p(s),'utf8');
const buildCode=Number(read('android/app/build.gradle').match(/\bversionCode\s+(\d+)/)?.[1]);if(!Number.isSafeInteger(buildCode)||buildCode<1)throw Error('Missing versionCode');
let html=read('native/web-final.html');
const parts=html.match(/^([\s\S]*?)<script>\s*'use strict';([\s\S]*)<\/script>([\s\S]*)$/);if(!parts)throw Error('Unexpected HTML layout');let [,head,js,end]=parts;
const requireReplace=(a,b)=>{if(!js.includes(a))throw Error('Missing source anchor: '+a.slice(0,120));js=js.replaceAll(a,b)};
// All application persistence goes through native SQLite. Keep browser storage only for explicitly authorized migration and cleanup.
js=js.replace(/\blocalStorage\b/g,'MJStore253');
requireReplace("const native=()=>typeof Android!=='undefined'","const native=()=>false");
requireReplace('function exportFile(name,mime,content){','function exportFile(name,mime,content){if(window.MJAndroidNative){exportNative260(name,mime,content);return}');
requireReplace('navigator.bluetooth','(window.MJNativeBluetooth || navigator.bluetooth)');
requireReplace('|| navigator.bluetooth).getDevices()','|| navigator.bluetooth).getDevices([pref18.id])');
requireReplace('function support18(){if(!window.isSecureContext)','function support18(){if(window.MJAndroidNative)return window.MJNativeBluetooth?\'\':\'原生蓝牙组件未加载，请重新构建应用。\';if(!window.isSecureContext)');
requireReplace("supported?'Web Bluetooth · '+location.protocol", "supported?(window.MJNativeBluetooth?'Android 原生 BLE · 心率服务 180D':'Web Bluetooth · '+location.protocol)");
requireReplace("pref18.name=dev.name||'BLE'", "pref18.name=(dev.name&&dev.name!=='BLE'?dev.name:pref18.name)||'BLE'");
requireReplace("p.value='';startupLocked39=false;lock.remove();app.inert=false;overlay.inert=false;render();restoreBle18();if(loadError)toast('读取记录失败；未覆盖原有数据。')", "p.value='';finishUnlock252(lock)");
requireReplace("if(a==='entryshare19'&&m){let text=markdown(m);if(navigator.share)", "if(a==='entryshare19'&&m){shareRecord91(m);return true}if(false&&m){let text=markdown(m);if(navigator.share)");
// Native record sharing owns the complete scoped authentication path. The old
// outer password-only gate otherwise intercepts it before biometric approval.
requireReplace("['exportall','exportone','entryexport19','entryshare19','copy']", "['exportall','exportone','entryexport19','copy']");
requireReplace("if(op==='share'){if(navigator.share)", "if(op==='share'){if(window.MJAndroidNative){mj23Transfer(false,()=>shareNative260('Moment Journal',txt));return}if(navigator.share)");
requireReplace("window.open(url,'_blank','noopener,noreferrer')", "ND260.openExternal({url}).catch(()=>toast(tr('无法打开链接')))");
// Replace only the visible version, retain Web changelog history.
requireReplace('data-user-text>V1.26.0 Web Preview 25 Fix</p>', 'data-user-text>V1.26.0 Android Alpha Final · B05 / V104</p>');
requireReplace("modal('更新日志',`<h3>V1.26.0 Web Preview 25 Fix", "modal('更新日志',`<h3>V1.26.0 Android Alpha Final · B05 / V104</h3><p>正式版收尾：官方默认配置、编辑行定位与新增行定位修复。</p><h3>V1.26.0 Android Alpha 8 · Trial08 B04 / V103</h3><p>Alpha 8：智能渲染策略、列表模式菜单与采样清空保护。</p><h3>V1.26.0 Android Alpha 8 · Trial08 B02 / V101</h3><p>Alpha 8：扩展单列与按行网格虚拟化，修复兼容缓存并迁移渲染设置。</p><h3>V1.26.0 Android Alpha 8 · Trial08 B01 / V100</h3><p>修复筛选虚拟列表生命周期、持久渲染模式及采样调度。</p><h3>V1.26.0 Android Trial07 B46 / V99</h3><p>虚拟窗口测量、收藏局部缓存与工具栏优化。</p><h3>V1.26.0 Android Trial07 B45 / V98</h3><p>虚拟列表实验与日历收藏局部更新。</p><h3>V1.26.0 Android Trial07 B44 / V97</h3><p>列表实测高度提前复用与采样完善。</p><h3>V1.26.0 Android Trial07 B43 / V96</h3><p>交互生命周期采样与迟到点击去重。</p><h3>V1.26.0 Android Trial07 B42 / V95</h3><p>档案与日历共享实测渲染隔离及专项采样完善。</p><h3>V1.26.0 Android Trial07 B41 / V94</h3><p>长列表多选渲染隔离及采样配置记忆。</p><h3>V1.26.0 Android Trial07 B39 / V92</h3><p>扩展侧滑后页面控件点击恢复，降低交互追踪开销。</p><h3>V1.26.0 Android Trial07 B38 / V91</h3><p>扩展独立交互追踪及采样菜单。</p><h3>V1.26.0 Android Trial07 B37 / V90</h3><p>完善侧滑后首次触摸、返回顶部拖动及采样界面。</p><h3>V1.26.0 Android Trial07 B36 / V89</h3><p>重构性能采样界面及分析展示，保留原有采样核心。</p><h3>V1.26.0 Android Trial07 B34 / V88.5 Astra</h3><p>修复勾选设置入口及搜索，更新三个设置图标，优化横滑多选与心率记录时的首页切换。</p><h3>V1.26.0 Android Trial07 B23 / V77</h3><p>全屏阅读顶部资料区、实时查找及主题色高亮。</p><h3>V1.26.0 Android Trial07 B17 / V71</h3><p>横滑效果、备份管理、图标、高亮与物质分组搜索回归候选。</p><h3>V1.26.0 Android Trial07 B16.5 / V70.5</h3><p>授权、数据可靠性及体验专项，独立候选。</p><h3>V1.26.0 Android Trial07 B16 / V70</h3><p>保存与安全可靠性专项，独立测试版本。</p><h3>V1.26.0 Android Trial07 B15 / V69</h3><p>编辑工具栏位置重置、设置位置仅会话记忆、应用图标预览白边修复、分设置语义图标完善。</p><h3>V1.26.0 Android Trial07 B14 / V68</h3><p>原生异步保存、SQLite 原子事务与授权收尾。</p><h3>V1.26.0 Android Alpha 7 Fix 8</h3><p>全局玻璃材质统一。</p><h3>V1.26.0 Android Alpha 7 Fix 7</h3><p>设置性能测量与编辑页顶栏玻璃收敛。</p><h3>V1.26.0 Android Alpha 7 Fix 6</h3><p>设置页缓存失效域收窄与首开渲染优化。</p><h3>V1.26.0 Android Alpha 7 Fix 5</h3><p>原生构建守卫、窗口外观恢复、桌面图标比例与玻璃/动画一致性。</p><h3>V1.26.0 Android Alpha 7 Fix 4</h3><p>原生 Java 构建来源一致性、分隔线与设置依赖修复。</p><h3>V1.26.0 Android Alpha 7 Fix</h3><p>修复启动后全局窗口布局反复跳动。</p><h3>V1.26.0 Android Alpha 7</h3><p>恢复点、备份调度与组件完善（候选版）。</p><h3>V1.26.0 Android Alpha 6</h3><p>回归修复、预览与布局完善。</p><h3>V1.26.0 Android Alpha 5</h3><p>设置位置记忆、筛选入口、正文排版、滚轮选择器、悬浮按钮及玻璃安全区。</p><h3>V1.26.0 Android Alpha 4</h3><p>下拉控件、资料卡片、记录页 DIY、应用图标与安全区适配。</p><h3>V1.26.0 Android Alpha 3</h3><p>设置排版、记录行 DIY、多选、心率双击及备份列表修正（候选版）。</p><h3>V1.26.0 Android Alpha 2</h3><p>布局、设置搜索、多选工具栏、心率趋势与文件夹备份的修复和扩展（测试版）。</p><h3>V1.26.0 Android Alpha 1</h3><p>原生工程整合、文件读写、SQLite 与生物识别桥接。</p><h3>V1.26.0 Web Preview 25 Fix");
requireReplace("tr('Web 本地记录未加密。开启 JSON 加密后，所有 JSON 导出均使用安全密码；其他格式为明文。')", "tr('Android 本地数据库使用 Keystore 加密；应用锁尚未与数据库密钥绑定。开启 JSON 加密后导出使用安全密码，其他格式仍为明文。')");
requireReplace("tr('清理浏览器数据或更改文件地址可能丢失记录，请定期保存独立备份。时记不会上传记录或连接外部服务。')", "tr('卸载或清除应用数据会丢失本机记录及内部备份，请定期保存独立备份。时记不会上传记录。')");
requireReplace("tr('应用锁仅限制界面访问，不加密本地记录。')", "tr('应用锁保护界面访问，与当前设备密钥加密数据库相互独立。')");
requireReplace("tr('JSON 加密保护导出文件；开启应用锁或 JSON 加密时内部备份也加密。关闭保护不解密历史备份。其他格式与 Web 本地记录为明文。旧外部备份仍需原密码。')", "tr('JSON 加密保护导出文件；关闭保护不解密历史备份。Android 本地数据库始终使用设备密钥加密；其他导出格式为明文。旧外部备份仍需原密码。')");
requireReplace("tr('每五分钟至多更新一次浏览器内备份。仅在页面运行期间执行；清理浏览器数据会丢失备份。')", "tr('每五分钟至多更新一次内部备份，仅在应用运行期间执行。卸载或清除应用数据会丢失内部备份。')");
requireReplace("tr('保留最近三个明文自动恢复点；加密历史备份不会自动删除，请定期管理。浏览器空间有限。')", "tr('保留最近三个未使用便携密码加密的自动恢复点；加密历史备份不会自动删除，请定期管理。')");
// Alpha 3 Android-only corrections (keep the frozen standalone Web source untouched).
requireReplace("return {...optsA2(st),fab20:","return {...optsA2(st),...optsA3(st),...optsA4(st),fab20:");
requireReplace("hrCapPosition41:pick('hrCapPosition41',['top','chips','float'],'chips')","hrCapPosition41:pick('hrCapPosition41',['top','chips','float','module'],'chips')");
requireReplace("else if(s.hrCapPosition41==='top'){let w=", "else if(['top','module'].includes(s.hrCapPosition41)){let w=");
requireReplace("if(b.dataset.position==='top'){let w=b.closest('.hr-top41')", "if(['top','module'].includes(b.dataset.position)){let w=b.closest('.hr-top41')");
requireReplace("function zoom21(el,cx){chartSelected19=null;chartZoom19='small';el.dataset.chartKey='';updateTrend18();el.scrollLeft=viewSavedHr19?0:el.scrollWidth;overlay.querySelectorAll('[data-act^=\"chartzoom19:\"]').forEach(b=>b.classList.toggle('on',b.dataset.act==='chartzoom19:small'))}","function zoom21(el,cx){let reset=chartZoom19!=='small'||!!frozenChart49||chartSelected19!==null,ratio=Math.max(0,Math.min(1,(el.scrollLeft+cx-el.getBoundingClientRect().left)/Math.max(1,el.scrollWidth)));chartSelected19=null;if(reset){chartZoom19='small';frozenChart49=null;freezeEl49=null}else{freezeChart49(el);chartZoom19='large'}el.dataset.chartKey='';updateTrend18();el.scrollLeft=reset?(viewSavedHr19?0:el.scrollWidth):Math.max(0,ratio*el.scrollWidth-(cx-el.getBoundingClientRect().left));overlay.querySelectorAll('[data-act^=\"chartzoom19:\"]').forEach(b=>b.classList.toggle('on',b.dataset.act==='chartzoom19:'+chartZoom19))}");
requireReplace("['appearance','editor','home','stamps','tools','measure','bluetooth','data','about'].includes(x.position?.section)","['appearance','editor','home','stamps','tools','measure','bluetooth','data','about','motion','security'].includes(x.position?.section)");
// B5: replace only automatic triggers and informational metadata. Standalone Web remains frozen.
// Match ordinary text runs at once. The existing escaped markup parser handles
// every special character, recursive delimiter, HTML allow-list and fallback.
requireReplace("while(i<raw.length){let char=raw[i],done=false;if(char==='<'){openings.lastIndex=i;", "const plainRunT7B5=/[^<*~_`]+/y;while(i<raw.length){plainRunT7B5.lastIndex=i;const plain=plainRunT7B5.exec(raw);if(plain){out+=esc(plain[0]);i=plainRunT7B5.lastIndex;continue}let char=raw[i],done=false;if(char==='<'){openings.lastIndex=i;");
requireReplace("if(ok&&state.settings.backup32)queueMicrotask(()=>mj24Auto());", "if(ok)scheduleAutomaticT7B5();");
requireReplace("mj22AutoSnapshot=function(){return mj24Auto()};", "mj22AutoSnapshot=function(){scheduleAutomaticT7B5()};");
requireReplace("document.addEventListener('visibilitychange',()=>{if(!document.hidden)mj24Auto()});setInterval(()=>{mj24UpdateStatus();mj24Auto()},15000);", "setInterval(()=>{scheduleAutomaticT7B5();if(backupDetailsVisibleT7B5())mj24UpdateStatus()},15000);");
requireReplace("let old=null,plain=false,encrypted=false,invalid=false;try{old=mj24ReadLocal(MJ22_AUTO);let rows=mj25Keys().map(mj24ReadLocal).filter(Boolean);plain=rows.some(x=>!x.encrypted);encrypted=rows.some(x=>x.encrypted)}catch{invalid=true}", "const facts=backupFactsReadT7B5(),old=facts.autoAt===null?null:{obj:{at:facts.autoAt},encrypted:facts.autoEncrypted},plain=facts.plain,encrypted=facts.encrypted,invalid=!!facts.errors;");
// B6: skip only unprotected, not-due checks; protected reconciliation unchanged.
requireReplace("mj24LastTry=now;mj24Running=true;mj24UpdateStatus();", "mj24LastTry=now;if(skipLegacyNotDueT7B6(force,protectedNow,enabled,now))return false;mj24Running=true;mj24UpdateStatus();");
requireReplace("let signature=JSON.stringify(mj25Keys().map(k=>MJStore253.getItem(k)));\n  if(protectedNow&&mj24Reconciled!==signature){await mj24Reconcile(expected,epoch,material);mj24Reconciled=JSON.stringify(mj25Keys().map(k=>MJStore253.getItem(k)))}", "if(protectedNow){let signature=JSON.stringify(mj25Keys().map(k=>MJStore253.getItem(k)));if(mj24Reconciled!==signature){await mj24Reconcile(expected,epoch,material);mj24Reconciled=JSON.stringify(mj25Keys().map(k=>MJStore253.getItem(k)))}}");
// A legacy unprotected backup never uses the reconciliation signature. Keep the
// original CAS/retention path, verify the exact current row instead of scanning
// unrelated history again after a successful write. Protected path unchanged.
requireReplace("mj24Error='';mj24Reconciled=JSON.stringify(mj25Keys().map(k=>MJStore253.getItem(k)));return true;", "mj24Error='';if(protectedNow)mj24Reconciled=JSON.stringify(mj25Keys().map(k=>MJStore253.getItem(k)));else{mj24Reconciled=null;const verified=mj24ReadLocal(MJ22_AUTO);if(verified?.raw!==JSON.stringify({at,data:text}))throw Error('readback')}return true;");
// A single measured call instead of an unlabelled scroll in the go wrapper.
requireReplace("function go(v){view=v;entryId=null;preview=false;render();window.scrollTo(0,0)}", "function go(v){view=v;entryId=null;preview=false;render();routeResetScrollT7B6()}");
// B4: expose core archive DOM phases without changing their ordering.
const homeCoreStart=js.indexOf('function renderHome(){const reused=reuseArchiveList();');
if(homeCoreStart<0)throw Error('Missing archive core');
const homeCoreEnd=js.indexOf('\n',homeCoreStart);
const homeCore=js.slice(homeCoreStart,homeCoreEnd);
if(!homeCore.includes('app.innerHTML=`')||!homeCore.includes("`;if(reused)app.querySelector('#entries').replaceWith(reused);"))throw Error('Missing archive mount anchors');
js=js.slice(0,homeCoreStart)+homeCore.replace('app.innerHTML=`','homeShellMarkupT7B4(`').replace("`;if(reused)app.querySelector('#entries').replaceWith(reused);","`);if(reused)homeListMountT7B4(reused);")+js.slice(homeCoreEnd);
// B12: restore settings scroll synchronously after the final page mount, before paint.
requireReplace('requestAnimationFrame(()=>requestAnimationFrame(()=>{\n   if(view!==\'settings\'||visit!==settingsVisit42)return;', "{\n   if(view!=='settings'||visit!==settingsVisit42)return out;");
requireReplace('restorePending42=false;\n  }));\n }\n return out;', 'restorePending42=false;\n  }\n }\n return out;');
requireReplace('<input id="context58" maxlength="1000" value="${esc(e.context[k]||\'\')}">','<textarea id="context58" rows="3" maxlength="1000">${esc(e.context[k]||\'\')}</textarea>');
// B11 reading options. Capture them before the password dialog replaces the export modal.
requireReplace("<p class=\"muted\" id=\"mj22Hint\"></p>","<label id=\"mjB11ThemeRow\" class=\"field mj22-row\" hidden>${esc(tr('文档主题'))}<select id=\"mjB11Theme\">${[['current','当前主题'],['light','浅色阅读'],['dark','深色阅读'],['system','跟随系统']].map(([k,v])=>`<option value=\"${k}\">${esc(tr(v))}</option>`).join('')}</select></label><label id=\"mjB11TocRow\" class=\"pref32\" hidden><span>${esc(tr('目录与章节导航'))}</span><input id=\"mjB11Toc\" type=\"checkbox\" checked></label><p class=\"muted\" id=\"mj22Hint\"></p>");
requireReplace("sync=()=>{document.getElementById('mj22Dates').hidden", "sync=()=>{syncExportOptionsB11();document.getElementById('mj22Dates').hidden");
requireReplace("pdf:'使用浏览器打印，可另存为 PDF。'", "pdf:'打印使用浅色排版；通过系统打印服务保存 PDF。'");
requireReplace("let encrypted=form==='json'&&security21.encrypted;mj23Transfer", "let exportOpts=readExportOptionsB11(),encrypted=form==='json'&&security21.encrypted;mj23Transfer");
requireReplace("if(form==='pdf'){mj22Print(data);return}", "if(form==='pdf'){mj22Print(data,exportOpts);return}");
requireReplace('mj22HTML(obj,embed);if(form', 'mj22HTML(obj,embed,exportOpts);if(form');
requireReplace('function mj22XLSX(obj){let sheets=mj22Rows(obj.data);', 'function mj22XLSX(obj){let sheets=exXlsxRowsB11(obj.data);');
requireReplace('mj22TextReport(data)+(share?', 'mj22TextReport(data,exportOpts)+(share?');
// System print path for the report. The old browser printing fallback is not used by the new export dialog.
requireReplace('try{window.print()}catch(e){cleanup();throw e}', 'try{printNative260()}catch(e){cleanup();throw e}');
// Settings previews use the same path, stroke, color and group as the selected launcher resource.
const iconColors=read('native/launcher-res/values/mj_launcher_colors.xml');
const launcherGlyphs=Object.fromEntries(['original','dark','glass','lavender','light','mono','theme_classic','theme_midnight','theme_ocean','theme_forest','theme_rose','theme_paper','theme_mistteal','theme_dustrose','theme_graphite','theme_ambertea','theme_duskindigo','theme_morningmist'].map(id=>{
 const original=id==='original';
 const src=read(original?'native/launcher-res/mipmap-anydpi/mj_launcher_original.xml':'native/launcher-res/drawable/mj_launcher_'+id+'_fg.xml');
 const attr=name=>src.match(new RegExp('android:'+name+'="([^"]+)"'))?.[1];
 const [x,y,px,py,scale]=['translateX','translateY','pivotX','pivotY','scaleX'].map(name=>Number(attr(name)||0));
 const background=original?null:iconColors.match(new RegExp('name="mj_launcher_'+id+'_bg">([^<]+)<'))[1];
 const transform='translate('+x+' '+y+') translate('+px+' '+py+') scale('+scale+') translate('+(-px)+' '+(-py)+')';
 return [id,{background,transform,path:attr('pathData'),stroke:attr('strokeColor'),width:attr('strokeWidth')}];
}));
const boot="applyTheme();if(security21.appLock39===true&&security21.verifier)lockStartup39();else{render();restoreBle18();if(loadError)toast('读取记录失败；未覆盖原有数据。');}";
requireReplace(boot,read('native/security-ui.js')+'\n'+read('native/android-ui.js')+'\n'+read('native/alpha2-ui.js')+'\n'+read('native/folder-ui.js')+'\n'+read('native/alpha3-ui.js')+'\n'+'const launcherGlyphs16='+JSON.stringify(launcherGlyphs)+';\n'+read('native/settings-75.js')+'\n'+read('native/alpha4-ui.js')+'\n'+read('native/fix11-anim.js')+'\n'+read('native/trial06-b3.js')+'\n'+read('native/trial06-b4.js')+'\n'+read('native/trial06-b6.js')+'\n'+read('native/trial06-b8.js')+'\n'+read('native/trial06-b9.js')+'\n'+read('native/trial06-b11-export.js')+'\n'+read('native/trial06-b12.js')+'\n'+read('native/trial06-b13.js')+'\n'+read('native/trial07-b1.js')+'\n'+read('native/trial07-b2.js')+'\n'+read('native/trial07-b4.js')+'\n'+read('native/trial07-b5.js')+'\n'+read('native/trial07-b3-diagnostics.js')+'\n'+read('native/trial07-b6.js')+'\n'+read('native/trial07-b7.js')+'\n'+read('native/trial07-b8.js').replace('__FROST_TILE_62__',frostTile62())+'\n'+read('native/motion-62.js')+'\n'+read('native/settings-63.js')+'\n'+read('native/authorization-63.js')+'\n'+read('native/trial07-b10.js')+'\n'+read('native/trial07-b11.js')+'\n'+read('native/trial07-b12.js')+'\n'+read('native/trial07-b13.js')+'\n'+read('native/trial07-b14.js')+'\n'+read('native/trial07-b15.js')+'\n'+read('native/trial07-b17.js')+'\n'+read('native/trial07-b19.js')+'\n'+read('native/trial07-b20.js')+'\n'+read('native/reading-75.js')+'\n'+read('native/history-75.js')+'\n'+read('native/features-75.js')+'\n'+read('native/utility-75.js')+'\n'+read('native/widget-75.js')+'\n'+read('native/trial07-b22.js')+'\n'+read('native/trial07-b24.js')+'\n'+read('native/trial07-b25.js')+'\n'+read('native/trial07-b26.js')+'\n'+read('native/changelog-81.js')+'\n'+read('native/trial07-b27.js')+'\n'+read('native/trial07-b28.js').replace('__AVATAR82__',readFileSync(p('native/developer-avatar82.webp')).toString('base64'))+'\n'+read('native/official-85.js')+'\n'+read('native/trial07-b33.js')+'\n'+read('native/trial07-b34.js')+'\n'+read('native/trial07-b34-takeover.js')+'\n'+read('native/performance-885.js')+'\n'+read('native/analysis-885.js')+'\n'+read('native/panel-885.js')+'\n'+read('native/interaction-91.js')+'\n'+read('native/ui-91.js')+'\n'+read('native/menu-91.js')+'\n'+read('native/archive-94.js')+'\n'+read('native/diagnostic-config-94.js')+'\n'+read('native/lifecycle-96.js')+'\n'+read('native/virtual-98.js')+'\n'+"initializePreset104();prepareNextDiagnosticT7B6();if(!(security21.appLock39===true&&security21.verifier))startNextDiagnosticT7B6(false);"+boot.replace('lockStartup39()','lockStartup39(true)'));
// B10: keep the moving card as a single paint subtree through the return.
head=head.replace('viewport-fit=cover','viewport-fit=contain').replace("script-src 'unsafe-inline'","script-src 'self' 'unsafe-inline'");
head=head.replace('</head>','<style>.mj-locked252 #app,.mj-locked252 #overlay,.mj-background252 #app,.mj-background252 #overlay{visibility:hidden!important}.mj-background252{background:var(--bg)!important}.bio-button252{display:flex;gap:10px;justify-content:center;align-items:center}.bio-button252 svg{width:24px;height:24px}.security21 .approval63{width:100%;margin-block:8px 14px}.security21 #passError21{overflow-wrap:anywhere;color:var(--danger)}.security252 select:disabled,.security252 button:disabled{opacity:.45}</style></head>');
js="'use strict';\nconst MJ_BUILD_CODE="+buildCode+";\n"+read('native/data-bootstrap.js')+'\n'+read('native/defaults-85.js')+'\n'+'\n'+js;
mkdirSync(p('www/js'),{recursive:true});writeFileSync(p('www/js/app-alpha1.js'),js);writeFileSync(p('www/index.html'),head+'<script src="js/native-android.js"></script><script src="js/app-alpha1.js"></script>'+end);
console.log('Prepared Alpha Final Trial08 B05 Android payload (native bridge bundle still required).');
