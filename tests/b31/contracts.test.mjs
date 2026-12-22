import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
const source=path=>read(path,'utf8');
const vault='android/app/src/vaultCommon/java/com/qneruck/momentjournal/';
const java=source(vault+'Vault72Plugin.java'),dialog=source(vault+'VaultPassword72.java');
test('B31 original vault localization never accepts a purpose label from JS',()=>{
 const operations=[...java.matchAll(/case (\w+):return "([^"]+)";/g)];
 assert.equal(operations.length,15);
 for(const [,_,name] of operations)assert.ok(dialog.includes('case "'+name+'":return new String[]{'));
 const texts=[...dialog.matchAll(/case "([^"]+)":return new String\[\]\{(.*?)\}\[i\];/g)];
 assert.equal(texts.length,33);
 for(const [,key,t] of texts){
  const values=JSON.parse('['+t+']');assert.equal(values.length,3,key);
  assert.ok(values.every(v=>v.trim()!==''),key);
 }
 for(const guard of ['operation(r.purpose)','getCryptoObject().getCipher()!=r.cipher','setAllowedAuthenticators(STRONG)','setInvalidatedByBiometricEnrollment(true)','isUserAuthenticationRequirementEnforcedBySecureHardware()','targetDigest','owner()','epoch==r.generation'])assert.ok(java.includes(guard),guard);
 assert.ok(dialog.includes('FLAG_SECURE'));
 assert.ok(source('native/authorization-63.js').includes('language:uiLocale()'));
});
test('B31 staged recovery uses current session and policy inside transaction',()=>{
 const db=source('native/MomentDataPlugin.java');
 const body=db.slice(db.indexOf('private String commitBatch85'),db.indexOf('public synchronized String removeItem'));
 assert.match(body,/journalSession68\.equals[\s\S]+beginTransaction\(\)[\s\S]+securityExpected85[\s\S]+Transaction conflict[\s\S]+put\(k,v\)[\s\S]+setTransactionSuccessful\(\)/);
 assert.ok(source('native/web-final.html').includes('atomicWrite68(rows,expected);state=next'));
});
test('local build validates the expected Android identity in actual APK badging',()=>{
 const gradle=source('android/app/build.gradle'), batch=source('Build_Trial07.bat');
 const code=gradle.match(/\bversionCode\s+(\d+)/)?.[1], name=gradle.match(/\bversionName\s+"([^"]+)"/)?.[1];
 assert.deepEqual([code,name],['135','1.28.0']);
 for(const expected of ["versionCode='"+code+"'","versionName='"+name+"'"]){
  const line=batch.split(/\r?\n/).find(line=>line.includes('findstr /C:"'+expected+'"'));
  assert.ok(line?.includes('_badging.txt"') && line.endsWith('|| goto fail'));
 }
});
