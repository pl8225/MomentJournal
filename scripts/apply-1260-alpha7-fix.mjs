import {readFileSync,writeFileSync,copyFileSync,existsSync,mkdirSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url)),p=s=>join(root,s),read=s=>readFileSync(p(s),'utf8');
const cfg=JSON.parse(read('capacitor.config.json')),pkg=JSON.parse(read('package.json'));
const j='android/app/src/main/java/com/qneruck/momentjournal/',main=j+'MainActivity.java',gradle='android/app/build.gradle',manifest='android/app/src/main/AndroidManifest.xml';
if(cfg.appId!=='com.qneruck.momentjournal'||!/^8\./.test(pkg.dependencies?.['@capacitor/android']||'')||!pkg.dependencies?.['@capacitor-community/bluetooth-le']||!pkg.devDependencies?.esbuild||!existsSync(p('android/gradlew.bat')))throw Error('Requires the existing working V1.25.3 Capacitor Android project. Do not apply to an empty folder.');
if(cfg.server?.url||cfg.server?.allowNavigation?.length||cfg.server?.hostname&&cfg.server.hostname!=='localhost'||cfg.server?.androidScheme&&cfg.server.androidScheme!=='https')throw Error('Unsafe WebView origin; manual review required.');
const m=read(main),xml=read(manifest);let g=read(gradle),bat=read('Build_APK.bat');
if(!m.includes('registerPlugin(MomentSecurityPlugin.class)')||!m.includes('registerPlugin(MomentDataPlugin.class)')||!g.includes('androidx.biometric:biometric:')||!xml.includes('android:allowBackup="false"'))throw Error('V1.25.3 native plugins/manifest required. Apply the previous updates first.');
if(!existsSync(p(j+'MomentDataPlugin.java'))||!existsSync(p(j+'MomentSecurityPlugin.java')))throw Error('Missing V1.25.3 native source');
if(!/\bversionCode\s+\d+/.test(g)||!/\bversionName\s+['"](?:1\.25\.3|1\.26\.0-alpha\.(?:[1234567]|7\.fix))['"]/.test(g))throw Error('Unexpected installed project version');
// BLOCKED_VERSION_GUARD: 已进入 fix.N（N>=2）的工程禁止再运行本脚本，否则会把旧的 native Java/资源覆盖回去。
if(/\bversionName\s+['"]1\.26\.0-alpha\.7\.fix\.\d+['"]/.test(g)||/\bversionName\s+['"]1\.26\.0-alpha\.(?:8|9|1\d)/.test(g))throw Error('Refusing to overwrite: project is already at a later fix/alpha build. Use Build_APK.bat only.');
const already=/\bversionName\s+['"]1\.26\.0-alpha\.7\.fix['"]/.test(g);
if(!already)g=g.replace(/\bversionCode\s+(\d+)/,(_,n)=>'versionCode '+Math.max(12,Number(n)+1)).replace(/\bversionName\s+['"][^'"]+['"]/,'versionName "1.26.0-alpha.7.fix"');
// Add a pinned AndroidX WorkManager dependency for opt-in device-local recovery.
const workDependency = /androidx\.work:work-runtime(?:-ktx)?:([^'"\s]+)/;
const workMatch=g.match(workDependency);
if(workMatch && !/^2\.(?:[89]|1[0-9])\./.test(workMatch[1]))throw Error('Unsupported existing WorkManager version; review dependencies');
if(!workMatch){if(!/\bdependencies\s*\{/.test(g))throw Error('Cannot find Gradle dependencies block');g=g.replace(/\bdependencies\s*\{/,`dependencies {\n    implementation "androidx.work:work-runtime:2.9.1"\n`);}
// Keep the existing build environment, Gradle mirrors, signing and other dependencies unchanged.
if(!bat.includes('scripts\\native-build.mjs')&&!bat.includes('scripts\\native-build-1260.mjs'))throw Error('Unexpected Build_APK.bat');
if(!/MomentJournal_V1\.25\.3-debug\.apk|MomentJournal_V1\.26\.0-alpha\.(?:[1234567]|7\.fix)-debug\.apk/.test(bat))throw Error('Unexpected output filename');
bat=bat.replace('node scripts\\native-build.mjs','node scripts\\native-build-1260.mjs').replace(/MomentJournal_V1\.(?:25\.3|26\.0-alpha\.(?:[1234567]|7\.fix))-debug\.apk/g,'MomentJournal_V1.26.0-alpha.7.fix-debug.apk');
// Avoid the old split Web build overriding generated payload. Leave standalone build scripts unchanged.
bat=bat.replace(/^call npm run build \|\| goto fail\r?\n/m,'');
// Keep MainActivity enabled. Only its launcher filter moves to one of six aliases.
const keys=['original','dark','glass','lavender','light','mono'];
let nextXml=xml;
if(!xml.includes('android:name=".LauncherIcon_original"')){
  const activities=[...xml.matchAll(/<activity\b[^>]*>[\s\S]*?<\/activity>/g)];
  const activity=activities.find(x=>/android:name\s*=\s*["'](?:\.MainActivity|com\.qneruck\.momentjournal\.MainActivity)["']/.test(x[0]));
  if(!activity)throw Error('MainActivity manifest entry not found');
  const filters=[...activity[0].matchAll(/<intent-filter\b[^>]*>[\s\S]*?<\/intent-filter>/g)].filter(x=>x[0].includes('android.intent.action.MAIN')&&x[0].includes('android.intent.category.LAUNCHER'));
  if(filters.length!==1)throw Error('Expected exactly one launcher filter; manual review required');
  const target=activity[0].match(/android:name\s*=\s*["']([^"']+)["']/)[1];
  const aliases=keys.map(k=>`<activity-alias android:name=".LauncherIcon_${k}" android:targetActivity="${target}" android:enabled="${k==='original'}" android:exported="true"${` android:icon="@mipmap/mj_launcher_${k}"`}>
        <intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter>
    </activity-alias>`).join('\n    ');
  nextXml=xml.replace(activity[0],activity[0].replace(filters[0][0],'')+'\n    '+aliases);
}else if(keys.some(k=>!xml.includes(`android:name=".LauncherIcon_${k}"`)))throw Error('Partial launcher alias configuration; manual review required');
nextXml=nextXml.replace(/<activity-alias\b[^>]*android:name="\.LauncherIcon_original"[^>]*>/,tag=>/android:icon=/.test(tag)?tag.replace(/android:icon="[^"]*"/,'android:icon="@mipmap/mj_launcher_original"'):tag.slice(0,-1)+' android:icon="@mipmap/mj_launcher_original">');
let files=[[gradle,g],[manifest,nextXml],['Build_APK.bat',bat],[j+'MomentDataPlugin.java',read('native/MomentDataPlugin.java')],[j+'MomentSecurityPlugin.java',read('native/MomentSecurityPlugin.java')]];
for(const dir of readdirSync(p('native/launcher-res'))){for(const name of readdirSync(p('native/launcher-res/'+dir))){files.push(['android/app/src/main/res/'+dir+'/'+name,read('native/launcher-res/'+dir+'/'+name)])}}
for(const [name] of files){let dst=p('backups/update-1.26.0-alpha.7.fix/'+name);if(existsSync(p(name))&&!existsSync(dst)){mkdirSync(dirname(dst),{recursive:true});copyFileSync(p(name),dst)}}
for(const [name,value] of files){mkdirSync(dirname(p(name)),{recursive:true});writeFileSync(p(name),value)}
console.log('Alpha 7 Fix patch applied. Existing app ID, database, signing, dependencies and Gradle mirrors retained. Run Build_APK.bat.');
