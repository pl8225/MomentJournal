// CFG-001 / CFG-002 behavioural harness for the inserted block in native/web-final.html.
// It extracts the patched block, evaluates it with minimal stubs, and asserts import semantics,
// scoped replace, protected keys and dependency visibility (values preserved, search override).
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const html=readFileSync(join(root,'native/web-final.html'),'utf8');
const start=html.indexOf('/* CFG-001: shared settings-import core');
const end=html.indexOf("\napplyTheme();if(security21.appLock39===true",start);
assert.ok(start>0&&end>start,'patched CFG block not found');
const block=html.slice(start,end);

const defaultsSettings={
 fab20:true,fabStyle20:'glass',fabX20:1,fabY20:1,glass41:false,glassOpacity41:82,glassBlur41:10,
 theme:'dark',themePreset:'classic',customColors:{},radius32:16,uiZoom:100,homeOrder56:['title','new'],
 backup32:false,screenSecure:false,commonNames:[],passwordHash:'x',hrCap41:true
};
const protectedKey=/password|security|screenSecure|commonNames|floatX|floatY|skip|backup|lock|protect|encrypt/i;
const defaults=()=>({version:9,entries:[],settings:{...defaultsSettings}});
const safeKeys49=()=>Object.keys(defaultsSettings).filter(k=>!protectedKey.test(k));
const sanitize=x=>({settings:{...x.settings}});
const themeKeys32=['radius32','glass41','theme'];

function makeRow(key){
 const input={dataset:{pref49:key},id:''};
 return {dataset:{},hidden:false,input,querySelector:sel=>sel==='input,select'?input:null};
}
const rows=[makeRow('fabStyle20'),makeRow('glassOpacity41'),makeRow('glassBlur41')];
const resetButton={dataset:{},hidden:false};
const field={id:'settingsSearch38',value:''};
const sh={
 querySelectorAll(sel){
  if(sel==='.pref32,.setting,.tool-setting,.field')return rows;
  if(sel==='[data-dep-key]')return [...rows,resetButton].filter(n=>n.dataset.depKey);
  return [];
 },
 querySelector(sel){
  if(sel==='#settingsSearch38')return field;
  if(sel==='#settingsFabReset20')return resetButton;
  return null;
 }
};
const app={querySelector:sel=>sel==='.settings-shell'?sh:null,addEventListener(){}};

const state={settings:{...defaultsSettings,fab20:false,fabStyle20:'solid',glassOpacity41:55,glassBlur41:12,theme:'light',themePreset:'ocean',customColors:{bg:'#111111'},radius32:30,uiZoom:120,backup32:true,screenSecure:true,commonNames:['keep'],passwordHash:'secret',hrCap41:false}};
const view='settings';
const settingsQuery38='';
const prefKey49=x=>x.dataset.pref49||x.dataset.pref41||x.dataset.range32||'';
const noop=()=>{};
const documentStub={createElement:()=>({dataset:{},textContent:'',id:''}),head:{append:noop}};
const toast=noop,tr=s=>s;
let renderSettings=()=>{},showSettings55=()=>{};
const consoleStub={warn:noop,log:noop};
const factory=new Function('defaults','safeKeys49','themeKeys32','state','sanitize','prefKey49','app','view','settingsQuery38','document','console','requestAnimationFrame','toast','tr','renderSettings','showSettings55','mj22ConfigPreview',
 block+'\nreturn {applySettingsImport,cfgAllowedKeys,cfgValueOk,cfgImportDialog,syncDeps,CFG_DEP_RULES};');
const api=factory(defaults,safeKeys49,themeKeys32,state,sanitize,prefKey49,app,view,settingsQuery38,documentStub,consoleStub,noop,toast,tr,renderSettings,showSettings55,noop);

// merge: only allowlisted, type-matching keys apply; protected keys untouched.
const incoming={fabStyle20:'extended',glassOpacity41:70,backup32:false,screenSecure:false,commonNames:['x'],passwordHash:'pwn',fab20:'yes',radius32:'bad',unknownKey:1};
const before={...state.settings};
const merge=api.applySettingsImport(incoming,{mode:'merge'});
assert.deepEqual(merge.applied.sort(),['fabStyle20','glassOpacity41']);
assert.equal(merge.settings.fabStyle20,'extended');
assert.equal(merge.settings.glassOpacity41,70);
assert.equal(merge.settings.fab20,false);
assert.equal(merge.settings.radius32,30);
assert.equal(merge.settings.backup32,true);
assert.equal(merge.settings.screenSecure,true);
assert.deepEqual(merge.settings.commonNames,['keep']);
assert.equal(merge.settings.passwordHash,'secret');
assert.equal(merge.settings.unknownKey,undefined);
assert.deepEqual(state.settings,before,'applySettingsImport must not mutate state');

// replace: allowlisted keys without valid input fall back to defaults; protected keys stay.
const repl=api.applySettingsImport(incoming,{mode:'replace'});
assert.equal(repl.settings.fabStyle20,'extended');
assert.equal(repl.settings.glassOpacity41,70);
assert.equal(repl.settings.fab20,true);
assert.equal(repl.settings.fabX20,1);
assert.equal(repl.settings.radius32,16);
assert.equal(repl.settings.uiZoom,100);
assert.equal(repl.settings.themePreset,'classic');
assert.equal(repl.settings.theme,'dark');
assert.equal(repl.settings.backup32,true);
assert.equal(repl.settings.screenSecure,true);
assert.deepEqual(repl.settings.commonNames,['keep']);
assert.equal(repl.settings.passwordHash,'secret');

// theme scope: only the theme domain moves; behaviour settings keep their current values.
const theme=api.applySettingsImport({theme:'system',themePreset:'rose',radius32:8,fabStyle20:'extended',uiZoom:140,backup32:false},{mode:'replace',scope:'theme'});
assert.equal(theme.settings.theme,'system');
assert.equal(theme.settings.themePreset,'rose');
assert.equal(theme.settings.radius32,8);
assert.equal(theme.settings.glass41,false,'theme replace resets allowlisted theme keys');
assert.equal(theme.settings.fabStyle20,'solid');
assert.equal(theme.settings.uiZoom,120);
assert.equal(theme.settings.glassOpacity41,55);
assert.equal(theme.settings.backup32,true);
assert.ok(theme.applied.includes('radius32'));

// format gate: the four legacy formats pass; anything else is rejected.
for(const format of ['MomentJournalPrefs','MomentJournalPreferences','MomentJournalSettings','moment-journal-settings'])
 assert.equal(api.cfgImportDialog({format,version:1,settings:{}},format+'.json'),true,format);
assert.equal(api.cfgImportDialog({format:'MomentJournalTheme',version:1,settings:{}},'t.json'),false);
assert.equal(api.cfgImportDialog({format:'moment-journal-settings',version:2,settings:{}},'t.json'),false);

// dependency display: off hides style/position rows and the reset button, values untouched.
api.syncDeps();
assert.equal(rows[0].dataset.depKey,'fab20');
assert.equal(rows[0].dataset.depFor,'fabStyle20');
assert.equal(resetButton.dataset.depKey,'fab20');
assert.equal(rows[0].hidden,true,'FAB style hidden while FAB is off');
assert.equal(resetButton.hidden,true,'FAB reset position hidden while FAB is off');
assert.equal(rows[1].hidden,true,'glass opacity hidden while glass is off');
rows[0].input.value='solid';
rows[1].input.value='55';
assert.equal(rows[0].input.value,'solid','hidden rows keep their control values');
assert.equal(state.settings.fabStyle20,'solid','hiding must not rewrite settings');

// switching the master toggles back restores the dependent rows without resetting values.
state.settings.fab20=true;
state.settings.glass41=true;
api.syncDeps();
assert.equal(rows[0].hidden,false);
assert.equal(resetButton.hidden,false);
assert.equal(rows[1].hidden,false);
assert.equal(rows[2].hidden,false);
assert.equal(rows[1].input.value,'55','re-enabling restores the row without resetting its control value');

// search temporarily releases hidden rows so hits stay reachable.
state.settings.fab20=false;
state.settings.glass41=false;
field.value='样式';
api.syncDeps();
assert.equal(rows[0].hidden,false,'search reveals the hidden style row');
assert.equal(rows[1].hidden,false,'search reveals the hidden glass rows');
field.value='';
api.syncDeps();
assert.equal(rows[0].hidden,true);
assert.equal(rows[1].hidden,true);

console.log('CFG-001/CFG-002 behaviour harness: PASS');
