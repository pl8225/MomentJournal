// Tiny deterministic grain tile. Encoded once by the web build, shared by all
// frost surfaces. No runtime canvas, file/network reads or SVG filter passes.
import {deflateSync} from 'node:zlib';
function word(n){
 const value=Buffer.alloc(4);
 value.writeUInt32BE(n>>>0);
 return value;
}
function chunk(type,data){
 const body=Buffer.concat([Buffer.from(type),data]);
 let crc=0xffffffff;
 for(const byte of body){
  crc^=byte;
  for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
 }
 return Buffer.concat([word(data.length),body,word(~crc)]);
}
export function frostTile62(){
 const size=64,stride=1+size*2,rows=Buffer.alloc(size*stride);
 let seed=0x62b8;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const index=y*stride+1+x*2;
  rows[index]=(seed>>>31)*255;
  rows[index+1]=(seed>>>28)&3;
 }
 const header=Buffer.concat([word(size),word(size),Buffer.from([8,4,0,0,0])]);
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
   chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]).toString('base64');
}
