// Fix 6：设置页缓存失效域收窄（S03 / PERF-001 / PERF-003）
// 1) 去掉 revisionA5 —— 它在任何一次成功写入（包括记录自动保存）后自增，
//    使"改一条记录再回设置"必然全量重建；而 key 里已按值包含 settings/security/groups/templates。
// 2) 不再因页面隐藏清空缓存 —— 缓存复用前会用 key 比对，不会拿到陈旧配置。
// 3) folderInfo/backupAt 移出 key：备份状态改为复用后局部刷新（paintBackupA7），避免周期性备份导致整页重建。
import {readFileSync, writeFileSync} from 'node:fs';

const f = 'native/alpha4-ui.js';
let s = readFileSync(f, 'utf8');

const oldKey = "function cacheKeyA5(){return JSON.stringify([revisionA5,state.settings,security21,state.groups,state.templates,typeof folderInfoA2==='undefined'?null:folderInfoA2,typeof backupAt32==='undefined'?null:backupAt32,quickData55,settingsQuery38,modified58])}";
const newKey = "function cacheKeyA5(){return JSON.stringify([state.settings,security21,state.groups,state.templates,quickData55,settingsQuery38,modified58])}";
if (!s.includes(newKey)) {
  if (!s.includes(oldKey)) throw new Error('cacheKeyA5 anchor missing');
  s = s.split(oldKey).join(newKey);
}

const oldWrite = "const writeBeforeA5=writeState58;writeState58=function(){let ok=writeBeforeA5();if(ok)revisionA5++;return ok};";
const newWrite = "const writeBeforeA5=writeState58;writeState58=function(){return writeBeforeA5()};/* Fix 6: 不再因普通记录写入使设置缓存失效 */";
if (!s.includes('Fix 6: 不再因普通记录写入使设置缓存失效')) {
  if (!s.includes(oldWrite)) throw new Error('writeState58 wrapper anchor missing');
  s = s.split(oldWrite).join(newWrite);
}

const oldHidden = "document.addEventListener('visibilitychange',()=>{if(document.hidden)settingsCacheA5=null});";
const newHidden = "/* Fix 6: 页面隐藏不再丢弃设置快照（复用前仍会比对 key，不会拿到陈旧配置）；锁屏仍清空。 */";
if (!s.includes('Fix 6: 页面隐藏不再丢弃设置快照')) {
  if (!s.includes(oldHidden)) throw new Error('visibilitychange anchor missing');
  s = s.split(oldHidden).join(newHidden);
}

// 复用后局部刷新备份状态面板，替代"因 backupAt 变化而整页重建"
const oldReuse = "if(returningSettingsA5&&settingsCacheA5&&state.settings.rememberSettings42&&settingsCacheA5.state===state&&settingsCacheA5.key===cacheKeyA5()){let c=settingsCacheA5;reusedSettingsA5=true;app.replaceChildren(...c.nodes);overviewRoot56=c.root;detail55=c.detail;settingsAnchor=c.section;return}";
const newReuse = "if(returningSettingsA5&&settingsCacheA5&&state.settings.rememberSettings42&&settingsCacheA5.state===state&&settingsCacheA5.key===cacheKeyA5()){let c=settingsCacheA5;reusedSettingsA5=true;app.replaceChildren(...c.nodes);overviewRoot56=c.root;detail55=c.detail;settingsAnchor=c.section;try{typeof paintBackupA7==='function'&&paintBackupA7()}catch(e){}return}";
if (!s.includes('paintBackupA7()}catch(e){}return')) {
  if (!s.includes(oldReuse)) throw new Error('reuse branch anchor missing');
  s = s.split(oldReuse).join(newReuse);
}

writeFileSync(f, s, 'utf8');
console.log('settings cache invalidation narrowed');
