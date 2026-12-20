import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const base='android/app/src/',pkg='/java/com/qneruck/momentjournal/';
const gradle=read('android/app/build.gradle'),common=base+'vaultCommon'+pkg;
const vault=read(common+'Vault72Plugin.java');
test('ordinary and isolated fingerprint-only registration boundaries',()=>{
 assert.match(read(base+'standard72'+pkg+'VaultEntry72.java'),/SDK_INT >= 30\) activity.registerPlugin\(Vault72Plugin.class\)/);
 assert.deepEqual(readdirSync(base+'vaultAuthLab'+pkg),['VaultEntry72.java']);
 assert.deepEqual(readdirSync(common).sort(),['V1Envelope72.java','Vault72Plugin.java','VaultPassword72.java']);
 assert.match(read(base+'vaultAuthLab'+pkg+'VaultEntry72.java'),/registerPlugin\(Vault72Plugin.class\)/);
 assert.doesNotMatch(read(base+'vaultAuthLab'+pkg+'VaultEntry72.java'),/Portable72Plugin|Periodic72/);
 assert.match(gradle,/vaultLab72 && vaultAuthLab83/);
 assert.match(gradle,/applicationIdSuffix\(vaultAuthLab83 \? '\.authlab' : '\.vaultlab'\)/);
 assert.match(gradle,/minSdkVersion \(\(vaultAuthLab83 \|\| vaultLab72\) \? 30/);
});
test('native strong per-operation authorization constraints retained',()=>{
 assert.match(vault,/getPackageName\(\).equals\("com\.qneruck\.momentjournal"\)/);
 assert.match(vault,/com\.qneruck\.momentjournal\.authlab/);
 assert.match(vault,/setUserAuthenticationParameters\(0,KeyProperties.AUTH_BIOMETRIC_STRONG\)/);
 assert.match(vault,/setInvalidatedByBiometricEnrollment\(true\)/);
 assert.match(vault,/isUserAuthenticationRequirementEnforcedBySecureHardware\(\)/);
 assert.match(vault,/isInsideSecureHardware\(\)/);
 assert.match(vault,/result.getCryptoObject\(\).getCipher\(\)!=r.cipher/);
 assert.match(vault,/proofs.consume\(/);
 assert.match(vault,/validateOwner\(r\)/);
});
test('retirement is guarded and removes device alias, not password envelope',()=>{
 const retire=vault.slice(vault.indexOf('public void retire('),vault.indexOf('private org.json.JSONObject owner()'));
 assert.match(retire,/!id.equals\(owner\(\).optString/);
 assert.match(retire,/retired\(\).edit\(\).putBoolean\(id,true\).commit\(\)/);
 assert.match(retire,/ks.deleteEntry\(alias\(id\)\)/);
 assert.match(retire,/require\(!ks.containsAlias\(alias\(id\)\)\)/);
 assert.doesNotMatch(retire,/file\(id\)\.delete/);
 assert.match(vault,/if\(current!=null\)\{c.reject\("Unavailable","BUSY"\);return;\}/);
});
test('exact X update, no unrelated links changed',()=>{
 const x=read('native/trial07-b24.js'),about=read('native/trial07-b28.js'),data=read('native/MomentDataPlugin.java');
 assert.match(x,/x:'https:\/\/x.com\/pl8225_',telegram:'https:\/\/t.me\/pl8225'/);
 assert.match(about,/socialIcons78.x,'X','@pl8225_'/);
 assert.match(about,/socialIcons78.telegram,'Telegram','@pl8225'/);
 assert.match(data,/"https:\/\/x.com\/pl8225_".equals/);
 assert.doesNotMatch(data,/"https:\/\/x.com\/pl8225".equals/);
});

test('new optional authorization retains owner binding and revokes abandoned registration',()=>{
 const auth=read('native/authorization-63.js'),sec=read('native/security-ui.js');
 assert.match(sec,/!!security21.vaultId72,!eligibleSensitiveA6\(\),toggleVault72/);
 assert.match(auth,/enrolledId&&enrolledId!==security21.vaultId72\)retire72/);
 assert.match(vault,/!id.equals\(owner\(\).optString/);
 assert.match(vault,/for\(String id:stale\)/);
 assert.match(read('native/alpha4-ui.js'),/next.salt!==security21.salt\|\|next.verifier!==security21.verifier/);
});
test('about copy, support position, theme-aware icons',()=>{
 const s=read('native/trial07-b28.js');
 assert.match(s,/开发时记的初衷，是想有一个适合自己长期使用的记录工具。/);
 assert.doesNotMatch(s,/aboutAction82\('support82'/);
 assert.match(s,/ai-about-b2[\s\S]*support84[\s\S]*mj22-footer/);
 assert.match(s,/about82-links .menuitem>svg:first-child[^\n]*color:var\(--accent\)!important/);
});
