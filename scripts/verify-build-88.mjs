/* Local original build gate. No external dependency; uses the JDK already
   required for Gradle. Only extracts assets/public from our own build APK. */
import fs from 'node:fs';
import {verifyEntries} from './release-policy.mjs';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const sha=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const resolve=p=>path.resolve(root,p);
function files(dir){const out=[];for(const e of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,'en'))){const p=path.join(dir,e.name);if(e.isDirectory())out.push(...files(p));else if(e.isFile())out.push(p);else throw Error('Unexpected non-regular input: '+p)}return out}
function manifest(dir){return Object.fromEntries(files(dir).map(p=>[path.relative(dir,p).split(path.sep).join('/'),sha(p)]).sort(([a],[b])=>a<b?-1:a>b?1:0))}
function equal(a,b,label){for(const k of new Set([...Object.keys(a),...Object.keys(b)]))if(a[k]!==b[k])throw Error(`${label}: missing or different ${k}`)}
function sourceManifest(){const out={};for(const rel of ['native','scripts','tests','android/app/src/vaultCommon','android/app/src/vaultLab','android/app/src/vaultAuthLab','android/app/src/standard72','android/app/src/main/res','android/app/src/main/java','android/app/src/main/AndroidManifest.xml','android/app/src/test','android/app/src/androidTest','android/app/build.gradle','android/build.gradle','android/gradle.properties','android/variables.gradle','android/gradle/wrapper','android/settings.gradle','android/gradlew','android/gradlew.bat','capacitor.config.json','package.json','package-lock.json','MomentJournal_Recommended_Preset.json','Build_Trial07.bat','Build_APK.bat','.github/workflows/android.yml']){const p=resolve(rel);if(!fs.existsSync(p))throw Error('Missing build input '+rel);for(const f of fs.statSync(p).isDirectory()?files(p):[p])out[path.relative(root,f).split(path.sep).join('/')]=sha(f)}return Object.fromEntries(Object.entries(out).sort(([a],[b])=>a<b?-1:a>b?1:0))}
const digest=m=>createHash('sha256').update(JSON.stringify(m)).digest('hex');
const [mode,stampArg,apkArg,reportArg]=process.argv.slice(2);
if(!['stamp','seal','verify'].includes(mode)||!stampArg)throw Error('Usage: verify-build-88.mjs stamp <file> | seal <file> | verify <stamp> <apk> <report>');
const stamp=resolve(stampArg);
if(mode==='stamp'){
 const inputs=sourceManifest();fs.mkdirSync(path.dirname(stamp),{recursive:true});fs.writeFileSync(stamp,JSON.stringify({schema:1,sourceSha256:digest(inputs),inputs},null,2));console.log('Build source fingerprint: '+digest(inputs));
}else{
 const before=JSON.parse(fs.readFileSync(stamp,'utf8')),after=sourceManifest();equal(before.inputs,after,'Source changed since test start');
 if(before.sourceSha256!==digest(after))throw Error('Source fingerprint mismatch');
 const web=manifest(resolve('www'));
 if(mode==='seal'){for(const key of ['index.html','js/app-alpha1.js','js/native-android.js'])if(!web[key])throw Error('Missing generated Web resource: '+key);fs.writeFileSync(stamp,JSON.stringify({...before,web,webSha256:digest(web)},null,2));console.log('PASS: build inputs unchanged; sealed generated Web bytes.');process.exit(0)}
 if(!apkArg||!reportArg)throw Error('Missing APK or output report');
 if(!before.web||before.webSha256!==digest(web))throw Error('Generated Web bytes changed since build seal');equal(before.web,web,'Web seal mismatch');
 const android=manifest(resolve('android/app/src/main/assets/public'));
 for(const key of ['index.html','js/app-alpha1.js','js/native-android.js'])if(!web[key])throw Error('Missing required generated Web resource: '+key);
 for(const [k,v] of Object.entries(web))if(android[k]!==v)throw Error('Web → Android mismatch: '+k);
 for(const k of Object.keys(android))if(!web[k]&&!['cordova.js','cordova_plugins.js'].includes(k))throw Error('Unexpected Android asset: '+k);
 const apk=resolve(apkArg),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'mj-apk-gate-'));
 const jar=process.env.JAVA_HOME?path.join(process.env.JAVA_HOME,'bin',process.platform==='win32'?'jar.exe':'jar'):'jar';
 try{
  const allEntries=execFileSync(jar,['tf',apk],{encoding:'utf8',maxBuffer:16*1024*1024}).split(/\r?\n/);
  verifyEntries(allEntries);
  const entries=allEntries.filter(x=>x.startsWith('assets/public/')&&!x.endsWith('/'));
  if(entries.some(x=>x.includes('\\')||x.split('/').includes('..'))||entries.length!==new Set(entries).size)throw Error('Unsafe or duplicate APK asset path');
  execFileSync(jar,['xf',apk,'assets/public'],{cwd:tmp,stdio:'pipe'});
  const packaged=manifest(path.join(tmp,'assets','public'));
  equal(android,packaged,'Android → APK mismatch');
  const report={schema:1,sourceSha256:before.sourceSha256,webSha256:before.webSha256,apkSha256:sha(apk),web,android,apk:packaged,checkedAt:new Date().toISOString()};
  fs.mkdirSync(path.dirname(resolve(reportArg)),{recursive:true});fs.writeFileSync(resolve(reportArg),JSON.stringify(report,null,2));console.log('PASS: source fingerprint and all Web/Android/APK resource bytes match.');
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
