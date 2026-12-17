// Exact version; no lifecycle scripts. Bundle only upstream virtual-core, not React.
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {execFileSync} from 'node:child_process';import {createHash} from 'node:crypto';import {fileURLToPath} from 'node:url';import {build} from 'esbuild';
const root=fileURLToPath(new URL('../',import.meta.url)),temp=fs.mkdtempSync(path.join(os.tmpdir(),'mj-cq108-')),dir=path.join(root,'node_modules/.mj-cq108'),version='3.13.12';
const sha=b=>createHash('sha256').update(b).digest('hex');
try{
 const npm=process.platform==='win32'?'npm.cmd':'npm';const result=JSON.parse(execFileSync(npm,['pack','@tanstack/virtual-core@'+version,'--ignore-scripts','--json','--registry=https://registry.npmjs.org','--fetch-retries=0','--fetch-timeout=45000'],{cwd:temp,encoding:'utf8',shell:process.platform==='win32'}))[0];
 const tar=path.join(temp,result.filename),bytes=fs.readFileSync(tar);if(result.integrity!=='sha512-'+createHash('sha512').update(bytes).digest('base64'))throw Error('TanStack tarball integrity mismatch');
 const entry=name=>execFileSync('tar',['-xOf',tar,'package/'+name],{maxBuffer:2*1024*1024});const meta=JSON.parse(entry('package.json'));if(meta.name!=='@tanstack/virtual-core'||meta.version!==version||meta.license!=='MIT')throw Error('TanStack metadata mismatch');
 const license=entry('LICENSE');if(!license.toString().includes('Permission is hereby granted'))throw Error('TanStack license mismatch');
 const esm=path.join(temp,'esm');fs.mkdirSync(esm);for(const f of ['index.js','utils.js'])fs.writeFileSync(path.join(esm,f),entry('dist/esm/'+f));
 const output=await build({stdin:{contents:'export {Virtualizer} from "./esm/index.js";',resolveDir:temp},bundle:true,write:false,format:'iife',globalName:'MJVirtualCore108',platform:'browser',target:'chrome100',minify:true,define:{'process.env.NODE_ENV':'"production"'},legalComments:'eof'});const bundle=output.outputFiles[0].contents;if(bundle.length<1000||bundle.length>100000)throw Error('TanStack bundle size unexpected');
 fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'virtual-core.js'),bundle);fs.writeFileSync(path.join(dir,'TANSTACK-LICENSE.txt'),license);fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify({version,integrity:result.integrity,sha256:sha(bundle),licenseSha256:sha(license)},null,2));console.log('CQ108 TanStack Virtual Core verified and bundled.');
}finally{fs.rmSync(temp,{recursive:true,force:true})}
