import fs from 'node:fs';
import {pathToFileURL} from 'node:url';

export function verifyEntries(names){
 const forbidden=/(^|\/)(?:\.git|node_modules|evidenceAstra|tests?|__pycache__|\.env(?:\.[^/]*)?|local\.properties)(\/|$)|\.(?:jks|keystore|p12|pfx|key|pem|db|sqlite3?|log|tmp|apk|aab|bak)$/i;
 for(const name of names){
  if(!name)continue;
  if(name.startsWith('/')||name.includes('\\')||name.split('/').includes('..')||forbidden.test(name))
   throw Error('Unexpected release entry: '+name);
 }
}
export function verifyOriginal(badging,signers){
 const expected='d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023';
 const matches=signers.split(/\r?\n/).filter(x=>/^Signer #\d+ certificate SHA-256 digest:/.test(x));
 if(matches.length!==1||matches[0]!=='Signer #1 certificate SHA-256 digest: '+expected)
  throw Error('Expected one original signing certificate');
 if(!/^package: name='com\.qneruck\.momentjournal' versionCode='122' versionName='1\.26\.10'/m.test(badging)
   ||/^application-debuggable\b/m.test(badging))throw Error('Unexpected package identity or debuggable build');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 verifyOriginal(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8')));
 console.log('PASS original signer and package policy');
}