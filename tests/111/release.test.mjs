import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('About changelog lists every V101–V125, V128–V135 once, current release first, all four locales',()=>{const s=read('native/changelog-81.js');const rows=vm.runInNewContext(s.slice(0,s.indexOf('function renderChanges81'))+';changelog81');assert.equal(rows[0][0],'V135');assert.equal(rows[0][1],'1.28.0');for(const n of [135,134,133,132,131,130,129,128,...Array.from({length:25},(_,i)=>125-i)]){const m=rows.filter(r=>r[0]==='V'+n);assert.equal(m.length,1);for(const lang of ['zh-CN','zh-TW','en','ja'])assert.ok(m[0][2][lang].every(x=>typeof x==='string'&&x.length>0));}assert.match(read('native/trial07-b28.js'),/data-user-text>V1\.28\.0<\/p>/);});
test('No withdrawn experimental dependencies in release',()=>{const p=JSON.parse(read('package.json'));for(const k of Object.keys({...p.dependencies,...p.devDependencies}))assert.doesNotMatch(k,/fastdom|motion|tanstack/i);});

test('Support routes directly to the repository and keeps all features independent',()=>{const a=read('native/trial07-b28.js');assert.match(a,/support82'\)\{mj22OpenLink\('https:\/\/github\.com\/pl8225\/MomentJournal\/blob\/HEAD\/SUPPORT\.md'\);return true/);assert.ok(a.includes('赞赏完全自愿，不影响任何功能的使用。'));assert.ok(!a.includes('支持入口暂未开放'));assert.match(read('SUPPORT.md'),/docs\/wechat-support\.webp/);});

test('V135 release draft, test branch, filenames and native stable update preferences agree',()=>{
 const version=JSON.parse(read('package.json')).version;
 const code=Number(read('android/app/build.gradle').match(/versionCode (\d+)/)[1]);
 const apk='MomentJournal-'+version+'-V'+code+'.apk';
 const wf=read('.github/workflows/android.yml'),notes=read('RELEASE_V135.md');
 for(const s of [notes,wf,read('scripts/build-gh-v'+code+'.sh'),read('Build_APK.bat'),read('Build_Trial07.bat')])assert.ok(s.includes(apk));
 assert.ok(notes.includes('v'+version)&&notes.includes('test-v'+code));
 assert.ok(wf.includes('test/v'+code)&&wf.includes('MomentJournal-'+version+'-original-signed'));
 const j=read('native/MomentDataPlugin.java');
 for(const key of ['"lastStable"','"ignoreStable"','"enabled"','"mj_release_122"'])assert.ok(j.includes(key));
 assert.doesNotMatch(j,/"(?:last|ignore)123"/);
 assert.ok(read('native/web-final.html').includes("appVersion:'"+version+"'"));
 assert.ok(read('native/perfetto-109.js').includes("build:'V"+code+"'"));
});
