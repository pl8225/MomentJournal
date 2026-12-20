// Exercise the actual B10 wrapper and unchanged V1 crypto using Node WebCrypto.
// Storage, envelope, and UI are test doubles; no Android hardware is implied.
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../native/web-final.html',import.meta.url),'utf8');
const wrapper=readFileSync(new URL('../native/trial07-b10.js',import.meta.url),'utf8').split('const localNow64Base=mj22LocalNow;')[1];
const helper=html.split('\n').filter(l=>l.startsWith('const subtle21=')||/^async function mj24(Material|Key|Decrypt|Encrypt)\(/.test(l)||/^function mj24(ReadLocal|SameSecurity|SessionReady)\(/.test(l)||/^const mj24(Policy|SecRaw|Identity)=/.test(l)||l.startsWith('function mj23NeedCrypto(')).join('\n');
async function fixture(kind='same'){
 const logs=[],rows=new Map(),writes=[];const root={querySelector:()=>null};
 const s={salt:'synthetic',verifier:'verified',guard:true,encrypted:true,appLock39:true};
 const ctx=vm.createContext({crypto:webcrypto,TextEncoder,TextDecoder,Uint8Array,btoa,atob,Date,JSON,Error,console,security21:s,secKey21:'security',MJ22_AUTO:'auto',mj24Epoch:1,mj24Running:false,backupBusyA7:false,folderBusyA2:false,mj22Busy:false,mj25Conflict:false,loadError:false,startupLocked39:false,foreground63:1,state:{},mj24Session:null,mj24Reconciled:null,mj24Error:'',backupAt32:0,
 document:{hidden:false,body:{classList:{contains:()=>false}}},overlay:{children:[root],querySelector:sel=>['#b13LocalCards','.modal'].includes(sel)?root:null},
 localStorage:{getItem:k=>rows.get(k)??null},MJStore253:{getItem:k=>rows.get(k)??null},mj22LocalNow:()=>logs.push('password fallback'),mj24UpdateStatus:()=>{},mj22LocalBackup:()=>{},toast:t=>logs.push(t),tr:s=>s,flushWrite58:()=>true,mj22Snapshot:()=>({records:['synthetic']}),mj22Envelope:async(type,data)=>({type,data}),mj22Decode:async obj=>({full:obj.type==='full-backup'}),
 mj25Put:(k,next,expected)=>{assert.equal(rows.get(k)??null,expected);writes.push(next);rows.set(k,next)}});
 rows.set('security',JSON.stringify(s));vm.runInContext(helper+'\nconst localNow64Base=mj22LocalNow;'+wrapper,ctx);
 const material=await ctx.mj24Material('test-password');ctx.mj24Session={identity:vm.runInContext('mj24Identity(security21)',ctx),material};
 if(kind!=='empty'){
  const data=kind==='plain'?JSON.stringify({legacy:true}):await ctx.mj24Encrypt('old snapshot',kind==='other'?await ctx.mj24Material('other-password'):material);
  rows.set('auto',JSON.stringify({at:1,data}));
 }
 return {ctx,rows,writes,logs,material};
}
test('authorized session writes a compatible encrypted V1 backup without password UI',async()=>{const f=await fixture();await f.ctx.mj22LocalNow();assert.equal(f.writes.length,1);assert.equal(f.logs.includes('password fallback'),false);assert.equal(f.material.extractable,false);const obj=JSON.parse(f.rows.get('auto'));assert.deepEqual(JSON.parse(await f.ctx.mj24Decrypt(JSON.parse(obj.data),f.material)),{type:'full-backup',data:{records:['synthetic']}});assert.equal(f.ctx.mj24Running,false)});
test('old password and plaintext legacy backups are not replaced',async()=>{for(const kind of ['other','plain']){const f=await fixture(kind),old=f.rows.get('auto');await f.ctx.mj22LocalNow();assert.equal(f.writes.length,0);assert.equal(f.rows.get('auto'),old);assert.equal(f.ctx.mj24Running,false)}});
test('missing session falls back to original verification',async()=>{const f=await fixture('empty');f.ctx.mj24Session=null;await f.ctx.mj22LocalNow();assert.deepEqual(f.logs,['password fallback']);assert.equal(f.writes.length,0)});
test('background, lock, policy and CAS changes during crypto prevent commit',async()=>{for(const mutate of [f=>{f.ctx.document.hidden=true},f=>{f.ctx.startupLocked39=true},f=>{f.rows.set('security','{}')},f=>{f.rows.set('auto','concurrent update')}]){const f=await fixture('empty'),encrypt=f.ctx.mj24Encrypt;f.ctx.mj24Encrypt=async(...args)=>{const txt=await encrypt(...args);mutate(f);return txt};await f.ctx.mj22LocalNow();assert.equal(f.writes.length,0);assert.equal(f.ctx.mj24Running,false)}});
