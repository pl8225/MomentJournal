import {readFileSync,writeFileSync,copyFileSync,existsSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url),p=s=>fileURLToPath(new URL(s,root)),read=s=>readFileSync(p(s),'utf8');
const cfg=JSON.parse(read('capacitor.config.json')),pkg=JSON.parse(read('package.json'));
if(cfg.appId!=='com.qneruck.momentjournal'||!pkg.dependencies?.['@capacitor-community/bluetooth-le']||!existsSync(p('android/gradlew.bat')))throw Error('Apply to working V1.25.1 Android project only.');
const main='android/app/src/main/java/com/qneruck/momentjournal/MainActivity.java', gradle='android/app/build.gradle',manifest='android/app/src/main/AndroidManifest.xml';
let m=read(main),g=read(gradle),xml=read(manifest),bat=read('Build_APK.bat');
if(!m.includes('extends BridgeActivity')||!bat.includes('native-build.mjs'))throw Error('Unexpected project structure');
if(!m.includes('registerPlugin(MomentSecurityPlugin.class)')){
 if(/super\.onCreate\s*\(/.test(m))m=m.replace(/super\.onCreate\s*\(/,'registerPlugin(MomentSecurityPlugin.class);\n        super.onCreate(');
 else if(/extends BridgeActivity\s*\{/.test(m))m=m.replace(/extends BridgeActivity\s*\{/,'extends BridgeActivity {\n    @Override public void onCreate(android.os.Bundle savedInstanceState) {\n        registerPlugin(MomentSecurityPlugin.class);\n        super.onCreate(savedInstanceState);\n    }');
 else throw Error('MainActivity needs manual review');
}
if(!g.includes('androidx.biometric:biometric:')){if(!/dependencies\s*\{/.test(g))throw Error('Missing dependencies block');g=g.replace(/dependencies\s*\{/,'dependencies {\n    implementation "androidx.biometric:biometric:1.1.0"\n');}
if(!/\bversionCode\s+\d+/.test(g))throw Error('Missing versionCode');
g=g.replace(/\bversionCode\s+(\d+)/,(_,n)=>'versionCode '+Math.max(3,Number(n))).replace(/\bversionName\s+['"][^'"]+['"]/,'versionName "1.25.2"');
if(!xml.includes('android.permission.USE_BIOMETRIC'))xml=xml.replace('</manifest>','    <uses-permission android:name="android.permission.USE_BIOMETRIC" />\n</manifest>');
if(!xml.includes('android.permission.USE_FINGERPRINT'))xml=xml.replace('</manifest>','    <uses-permission android:name="android.permission.USE_FINGERPRINT" android:maxSdkVersion="28" />\n</manifest>');
// Retain installed Capacitor version, BLE config, Gradle wrapper and Maven repositories.
const oldVersion=bat.match(/MomentJournal_V1\.25\.[012]-debug\.apk/g);if(!oldVersion)throw Error('Unexpected APK output name');bat=bat.replace(/MomentJournal_V1\.25\.[012]-debug\.apk/g,'MomentJournal_V1.25.2-debug.apk');
const files=[[main,m],[gradle,g],[manifest,xml],['Build_APK.bat',bat],['capacitor.config.json',JSON.stringify({...cfg,backgroundColor:'#151619'},null,2)+'\n']];
// New vector launcher icon; no change to appId or signing. Preserve original icon files.
const iconPath='android/app/src/main/res/drawable/mj_launcher.xml';
const icon=`<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
 <path android:fillColor="#151619" android:pathData="M0,0h108v108h-108z"/>
 <path android:fillColor="#363849" android:pathData="M30,17h48q13,0 13,13v48q0,13 -13,13h-48q-13,0 -13,-13v-48q0,-13 13,-13z"/>
 <path android:strokeColor="#B9B2EF" android:strokeWidth="4" android:strokeLineJoin="round" android:strokeLineCap="round" android:fillColor="#00000000" android:pathData="M39,32h30v45h-30q-4,0 -4,-4v-37q0,-4 4,-4z M35,68h34 M44,44h16 M44,54h11"/>
</vector>\n`;
xml=xml.replace(/android:icon="[^"]*"/,'android:icon="@drawable/mj_launcher"').replace(/android:roundIcon="[^"]*"/,'android:roundIcon="@drawable/mj_launcher"');files[2][1]=xml;
const styles='android/app/src/main/res/values/styles.xml';if(existsSync(p(styles))){let st=read(styles);st=st.replace(/(<item\s+name="windowSplashScreenAnimatedIcon">)[^<]*(<\/item>)/,'$1@drawable/mj_launcher$2').replace(/(<item\s+name="windowSplashScreenBackground">)[^<]*(<\/item>)/,'$1#151619$2'); // default Capacitor theme often uses android:background @drawable/splash; do not override unrelated themes
 if(!st.includes('windowSplashScreenAnimatedIcon')&&st.includes('Theme.SplashScreen'))st=st.replace(/(<style[^>]*parent="Theme\.SplashScreen"[^>]*>)/,'$1\n        <item name="windowSplashScreenAnimatedIcon">@drawable/mj_launcher</item>\n        <item name="windowSplashScreenBackground">#151619</item>');files.push([styles,st]);}
for(const [name,v] of files){if(!existsSync(p(name+'.pre-1.25.2.bak')))copyFileSync(p(name),p(name+'.pre-1.25.2.bak'));writeFileSync(p(name),v)}
mkdirSync(p('android/app/src/main/res/drawable'),{recursive:true});writeFileSync(p(iconPath),icon);copyFileSync(p('native/MomentSecurityPlugin.java'),p('android/app/src/main/java/com/qneruck/momentjournal/MomentSecurityPlugin.java'));
console.log('V1.25.2 applied. BLE, npm lock, Gradle mirrors and package ID retained.');
