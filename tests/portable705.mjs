// Test-only process. No Android scheduling, keystore or production storage.
import {readFileSync,existsSync,openSync,closeSync,writeFileSync,fsyncSync,mkdtempSync,renameSync} from 'node:fs';
import {createHash,createHmac,randomBytes,webcrypto} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const self=fileURLToPath(import.meta.url);
const sha=s=>createHash('sha256').update(s).digest('hex');
const mac=(key,s)=>createHmac('sha256',key).update(s).digest('hex');
function durable(path,text,exclusive=false){
 const fd=openSync(path,exclusive?'wx':'w',0o600);
 try{writeFileSync(fd,text);fsyncSync(fd)}finally{closeSync(fd)}
}
const src=readFileSync('native/web-final.html','utf8').split('\n')
 .filter(l=>/^(const subtle21=|async function mj24(Material|Key|Decrypt|Encrypt)\(|function mj23NeedCrypto\()/.test(l)).join('\n');
const api=vm.runInNewContext(src+'\n;({mj24Material,mj24Decrypt,mj24Encrypt})',
 {crypto:webcrypto,TextEncoder,TextDecoder,Uint8Array,btoa,atob,JSON,Error});
async function work({dir,policy,active,key,secret,abortAt}){
 if(!key||!secret||!active.allowed)return 'pending';
 if(policy!==active.policy)return 'stale';
 const source=readFileSync(dir+'/input','utf8');
 if(sha(source)!==active.rev)return 'changed';
 const id=sha([active.target,policy,active.rev].join(':'));
 const journal=dir+'/'+id+'.phase',file=dir+'/'+id+'.json';
 const stage=(phase,hash)=>{
  const data=JSON.stringify({id,hash,phase});
  durable(journal+'.tmp',JSON.stringify([data,mac(secret,data)]));
  renameSync(journal+'.tmp',journal);
  if(abortAt===phase)process.exit(72);
 };
 const k=await api.mj24Material(key);
 if(existsSync(journal)){
  const [data,tag]=JSON.parse(readFileSync(journal,'utf8'));
  if(mac(secret,data)!==tag||JSON.parse(data).id!==id)return 'blocked';
  if(existsSync(file)&&sha(readFileSync(file))!==JSON.parse(data).hash)return 'changed';
  if(!existsSync(file)&&JSON.parse(data).phase!=='prepared')return 'missing';
 } else if(existsSync(file))return 'unknown';
 if(!existsSync(file)){
  const text=await api.mj24Encrypt(source,k);
  stage('prepared',sha(text));
  if(abortAt==='full')return 'retry';
  durable(file,text,true);
  if(abortAt==='written')process.exit(72);
 }
 const text=readFileSync(file,'utf8');
 let restored;
 try{restored=await api.mj24Decrypt(JSON.parse(text),k)}catch{return 'pending'}
 if(restored!==source||sha(readFileSync(dir+'/input'))!==active.rev)return 'changed';
 const r=JSON.parse(restored);
 if(r.exportType!=='full-backup'||!Array.isArray(r.data?.state?.entries))return 'invalid';
 stage('verified',sha(text));
 return 'verified'; // actual restore is checked separately by the browser
}
if(process.argv[2]==='child'){
 const input=JSON.parse(readFileSync(0,'utf8'));
 process.stdout.write(await work(input));
}else{
 const dir=mkdtempSync('output/isolated705-'),source=readFileSync(process.argv[2],'utf8');
 durable(dir+'/input',source,true);
 const active={target:randomBytes(16).toString('hex'),rev:sha(source),allowed:true,policy:2};
 const id=sha([active.target,2,active.rev].join(':')),file=dir+'/'+id+'.json',journal=dir+'/'+id+'.phase';
 const args={active,dir,policy:2,key:'test-only-705',secret:randomBytes(32).toString('hex')};
 function run(label,patch,expected){
  const r=spawnSync(process.execPath,[self,'child'],{input:JSON.stringify({...args,...patch}),encoding:'utf8'});
  assert.equal(r.status===72?'interrupted':r.stdout,expected,r.stderr||label);
  console.log('PASS',label)
 }
 run('permission lost',{active:{...active,allowed:false}},'pending');
 run('no key',{key:null},'pending');
 run('old policy',{policy:1},'stale');
 run('new source revision',{active:{...active,rev:'new'}},'changed');
 run('no space injection',{abortAt:'full'},'retry');
 run('stop after staged signature',{abortAt:'prepared'},'interrupted');
 run('stop after write before verification',{abortAt:'written'},'interrupted');
 const copy=readFileSync(file,'utf8');
 run('different password',{key:'wrong'},'pending');
 run('restart verification',{abortAt:'verified'},'interrupted');
 run('idempotent reuse',{},'verified');
 assert.equal(readFileSync(file,'utf8'),copy);
 run('journal authentication',{secret:'wrong'},'blocked');
 durable(file,copy+' ');
 run('replacement rejected',{},'changed');
 assert.equal(readFileSync(dir+'/input','utf8'),source);
 durable(dir+'/verified-test.json',copy,true);
 console.log(dir+'/verified-test.json');
}
