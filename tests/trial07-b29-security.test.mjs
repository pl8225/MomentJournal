import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const base='android/app/src/',pkg='/java/com/qneruck/momentjournal/';
const gradle=read('android/app/build.gradle'),common=base+'vaultCommon'+pkg;
const vault=read(common+'Vault72Plugin.java');
test('ordinary and isolated registration boundaries',()=>{
 assert.doesNotMatch(read(base+'standard72'+pkg+'VaultEntry72.java'),/registerPlugin\(/);
 assert.deepEqual(readdirSync(base+'vaultAuthLab'+pkg),['VaultEntry72.java']);
 assert.deepEqual(readdirSync(common).sort(),['V1Envelope72.java','Vault72Plugin.java','VaultPassword72.java']);
 assert.match(read(base+'vaultAuthLab'+pkg+'VaultEntry72.java'),/registerPlugin\(Vault72Plugin.class\)/);
 assert.doesNotMatch(read(base+'vaultAuthLab'+pkg+'VaultEntry72.java'),/Portable72Plugin|Periodic72/);
 assert.match(gradle,/vaultLab72 && vaultAuthLab83/);
 assert.match(gradle,/applicationIdSuffix\(vaultAuthLab83 \? '\.authlab' : '\.vaultlab'\)/);
 assert.match(gradle,/minSdkVersion \(vaultEnabled \? 30/);
});
test('native strong per-operation authorization constraints retained',()=>{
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
