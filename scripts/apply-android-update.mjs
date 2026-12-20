import {readFileSync,writeFileSync,copyFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url);const p=s=>fileURLToPath(new URL(s,root));
const read=s=>readFileSync(p(s),'utf8');
const put=(s,v)=>{if(!existsSync(p(s+'.pre-1.25.1.bak')))copyFileSync(p(s),p(s+'.pre-1.25.1.bak'));writeFileSync(p(s),v);};
if(!existsSync(p('android/gradlew.bat')))throw Error('Existing Android project required; extract into the existing starter directory.');
const pkg=JSON.parse(read('package.json')),cfg=JSON.parse(read('capacitor.config.json'));
if(cfg.appId!=='com.qneruck.momentjournal')throw Error('Unexpected appId; refusing to alter project.');
if(!/^8\./.test(pkg.dependencies?.['@capacitor/android']||''))throw Error('Expected Capacitor 8.');
pkg.dependencies['@capacitor-community/bluetooth-le']='8.4.0';pkg.devDependencies??={};pkg.devDependencies.esbuild='0.25.12';
// Keep the user's already working Capacitor versions and npm lockfile; npm install will update lock.
cfg.plugins??={};cfg.plugins.SystemBars={...cfg.plugins.SystemBars,insetsHandling:'native',initialViewportFitValueHint:'contain',style:'DARK'};
cfg.plugins.BluetoothLe={...cfg.plugins.BluetoothLe,displayStrings:{scanning:'正在搜索…',cancel:'取消',availableDevices:'可用心率设备',noDeviceFound:'未找到设备'}};
const manifest='android/app/src/main/AndroidManifest.xml';let xml=read(manifest);
if(!xml.includes('</manifest>'))throw Error('Unexpected manifest');
if(!xml.includes('xmlns:tools='))xml=xml.replace('<manifest','<manifest xmlns:tools="http://schemas.android.com/tools"');
const perms={ACCESS_COARSE_LOCATION:'android:maxSdkVersion="30"',ACCESS_FINE_LOCATION:'android:maxSdkVersion="30"',BLUETOOTH_SCAN:'android:usesPermissionFlags="neverForLocation" tools:targetApi="s"',BLUETOOTH_CONNECT:''};
for(const [name,attrs] of Object.entries(perms)){
 const existing=new RegExp('<uses-permission\\b(?=[^>]*android:name="android\\.permission\\.'+name+'")([^>]*)/>','g');
 xml=xml.replace(existing,'');
 xml=xml.replace('</manifest>',`    <uses-permission android:name="android.permission.${name}" ${attrs} />\n</manifest>`);
}
const gradle='android/app/build.gradle';let g=read(gradle);
if(!/\bversionCode\s+\d+/.test(g)||!/\bversionName\s+['"][^'"]+['"]/.test(g))throw Error('Unexpected Android app version syntax');
g=g.replace(/\bversionCode\s+(\d+)/,(_,n)=>'versionCode '+Math.max(2,Number(n))).replace(/\bversionName\s+['"][^'"]+['"]/, 'versionName "1.25.1"');
let bat=read('Build_APK.bat');
if(!bat.includes('scripts\\native-build.mjs')){
 if(!bat.includes('call npm run build || goto fail'))throw Error('Unexpected Build_APK.bat');
 bat=bat.replace('call npm run build || goto fail','call npm run build || goto fail\r\nnode scripts\\native-build.mjs || goto fail');
}
bat=bat.replaceAll('MomentJournal_V1.25.0-debug.apk','MomentJournal_V1.25.1-debug.apk');
put('package.json',JSON.stringify(pkg,null,2)+'\n');put('capacitor.config.json',JSON.stringify(cfg,null,2)+'\n');put(manifest,xml);put(gradle,g);put('Build_APK.bat',bat);
console.log('Update applied. Existing repositories, wrapper, package ID and data origin are unchanged.');
