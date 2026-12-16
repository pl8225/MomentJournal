// CFG-001 / CFG-002 patch for native/web-final.html.
// Deterministic replacement of whole source lines plus one insertion before the boot line.
// Every anchor is asserted with split(needle).length-1 before touching the source.
import {readFileSync,writeFileSync,copyFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
const target=join(root,'native/web-final.html');
const read=p=>readFileSync(join(root,p),'utf8');
const block=read('scripts/cfg-patch/cfg-001-core.js')+'\n'+read('scripts/cfg-patch/cfg-002-deps.js');
const newImportPrefs=read('scripts/cfg-patch/cfg-001-import-prefs.js').replace(/\r?\n$/,'');
const newConfigPreview=read('scripts/cfg-patch/cfg-001-config-preview.js').replace(/\r?\n$/,'');
const boot="applyTheme();if(security21.appLock39===true&&security21.verifier)lockStartup39();else{render();restoreBle18();if(loadError)toast('读取记录失败；未覆盖原有数据。');}";
const resetButtonNeedle="let resetPos20=document.createElement('button');resetPos20.type='button';";
const resetButtonReplacement=resetButtonNeedle+"resetPos20.id='settingsFabReset20';";

let src=readFileSync(target,'utf8');
const original=src;
const count=needle=>src.split(needle).length-1;
const assertCount=(needle,n,label)=>{const c=count(needle);if(c!==n)throw Error(`${label}: expected ${n} occurrence(s), found ${c}`)};
const log=[];

// 1. FAB reset-position button gets a stable hook for the dependency registry.
assertCount(resetButtonNeedle,1,'reset button anchor');
src=src.replace(resetButtonNeedle,resetButtonReplacement);
log.push('settingsFabReset20 id added');

// 2. Shared core entry for the original importPrefs49 path.
const replaceWholeLine=(prefix,replacement,label)=>{const lines=src.split('\n');const hits=[];lines.forEach((l,i)=>{if(l.startsWith(prefix))hits.push(i)});if(hits.length!==1)throw Error(`${label}: expected 1 line starting with anchor, found ${hits.length}`);const i=hits[0];const cr=lines[i].endsWith('\r')?'\r':'';log.push(`${label}: line ${i+1} replaced (${lines[i].length} -> ${replacement.length+cr.length} chars)`);lines[i]=replacement+cr;src=lines.join('\n')};
replaceWholeLine('function importPrefs49(){',newImportPrefs,'importPrefs49');
replaceWholeLine('function mj22ConfigPreview(info,name){',newConfigPreview,'mj22ConfigPreview');

// 3. Shared core + dependency registry, installed after every render wrapper and before boot.
assertCount(boot,1,'boot line');
src=src.replace(boot,block+'\n'+boot);
log.push(`core block inserted before boot (${block.length} chars)`);

if(!src.includes('function applySettingsImport(')||!src.includes('function syncDeps('))throw Error('inserted block missing');
mkdirSync(join(root,'backups'),{recursive:true});
copyFileSync(target,join(root,'backups/web-final.pre-cfg-001-002.html'));
writeFileSync(target,src);
console.log('patched native/web-final.html');
for(const l of log)console.log(' - '+l);
console.log(`size: ${original.length} -> ${src.length} bytes; lines: ${original.split('\n').length} -> ${src.split('\n').length}`);
