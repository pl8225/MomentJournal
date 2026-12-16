import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {join,resolve,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../www/',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
createServer(async(req,res)=>{try{const p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);const f=resolve(base,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(resolve(base)+sep)){res.writeHead(403).end();return;}const data=await readFile(f);res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream','Cache-Control':'no-store'}).end(data);}catch{res.writeHead(404).end('Not found');}}).listen(8765,'127.0.0.1',()=>console.log('Preview: http://127.0.0.1:8765 (Ctrl+C to stop)'));
