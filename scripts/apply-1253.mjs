import {readFileSync,writeFileSync,copyFileSync,existsSync,mkdirSync,readdirSync,renameSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=new URL('../',import.meta.url),p=s=>fileURLToPath(new URL(s,root)),read=s=>readFileSync(p(s),'utf8');
const cfg=JSON.parse(read('capacitor.config.json')),pkg=JSON.parse(read('package.json'));
if(cfg.appId!=='com.qneruck.momentjournal'||!pkg.dependencies?.['@capacitor-community/bluetooth-le']||!existsSync(p('android/gradlew.bat')))throw Error('Apply to working V1.25.2 Android project only.');
if(cfg.server?.url||cfg.server?.allowNavigation?.length||cfg.server?.hostname&&cfg.server.hostname!=='localhost'||cfg.server?.androidScheme&&cfg.server.androidScheme!=='https')throw Error('Unsafe or changed WebView origin; manual review required.');
const j='android/app/src/main/java/com/qneruck/momentjournal/',main=j+'MainActivity.java',gradle='android/app/build.gradle',manifest='android/app/src/main/AndroidManifest.xml',res='android/app/src/main/res',iconPath=res+'/drawable/mj_launcher.xml';
let m=read(main),g=read(gradle),xml=read(manifest),bat=read('Build_APK.bat');
if(!m.includes('registerPlugin(MomentSecurityPlugin.class)')||!bat.includes('native-build.mjs'))throw Error('Apply V1.25.2 first.');
if(!m.includes('registerPlugin(MomentDataPlugin.class)'))m=m.replace('registerPlugin(MomentSecurityPlugin.class);','registerPlugin(MomentSecurityPlugin.class);\n        registerPlugin(MomentDataPlugin.class);');
if(!/\bversionCode\s+\d+/.test(g)||!g.includes('androidx.biometric:biometric:'))throw Error('Unexpected app Gradle configuration');
g=g.replace(/\bversionCode\s+(\d+)/,(_,n)=>'versionCode '+Math.max(4,Number(n))).replace(/\bversionName\s+['"][^'"]+['"]/,'versionName "1.25.3"');
if(!/MomentJournal_V1\.25\.[23]-debug\.apk/.test(bat))throw Error('Unexpected APK output name');bat=bat.replace(/MomentJournal_V1\.25\.[23]-debug\.apk/g,'MomentJournal_V1.25.3-debug.apk');
// Disable Android cloud backup of private journal files. Existing local data is untouched.
xml=xml.replace(/<application\b[^>]*>/,tag=>tag.includes('android:allowBackup=')?tag.replace(/android:allowBackup="[^"]*"/,'android:allowBackup="false"'):tag.replace(/\s*\/?>$/,end=>' android:allowBackup="false"'+(end.includes('/')?'/':'')+'>'));
if(!xml.includes('android:allowBackup="false"'))throw Error('Missing application element');
if(!xml.includes('@drawable/mj_launcher'))throw Error('Missing V1.25.2 icon');
const icon=`<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
 <path android:strokeColor="#B9B2EF" android:strokeWidth="5" android:strokeLineJoin="round" android:strokeLineCap="round" android:fillColor="#00000000" android:pathData="M33,22h45v64h-45q-7,0 -7,-7v-50q0,-7 7,-7z M26,74h52 M40,40h24 M40,55h17"/>
</vector>\n`;
const backupRoot='backups/update-1.25.3';function snapshot(name){if(!existsSync(p(name)))return;let dst=backupRoot+'/'+name;if(!existsSync(p(dst))){mkdirSync(path.dirname(p(dst)),{recursive:true});copyFileSync(p(name),p(dst))}}
const files=[[main,m],[gradle,g],[manifest,xml],['Build_APK.bat',bat],[iconPath,icon],['capacitor.config.json',JSON.stringify({...cfg,loggingBehavior:'none',android:{...cfg.android,webContentsDebuggingEnabled:false}},null,2)+'\n']];
for(const [name,v] of files){snapshot(name);mkdirSync(path.dirname(p(name)),{recursive:true});writeFileSync(p(name),v)}
snapshot(j+'MomentDataPlugin.java');copyFileSync(p('native/MomentDataPlugin.java'),p(j+'MomentDataPlugin.java'));
// Move misplaced backup files out of resource/source directories. No Android resource files are removed.
function moveOld(dir){for(const f of readdirSync(p(dir),{withFileTypes:true})){const name=dir+'/'+f.name;if(f.isDirectory())moveOld(name);else if(/\.pre-1\.25\.[123]\.bak$/.test(f.name)){let dst=backupRoot+'/misplaced/'+name;mkdirSync(path.dirname(p(dst)),{recursive:true});if(existsSync(p(dst)))dst+='.'+Date.now();renameSync(p(name),p(dst))}}}
moveOld('android/app/src/main');
console.log('V1.25.3 applied. Source backups are outside Android res. Existing package ID, Gradle mirrors, dependencies and BLE retained.');
