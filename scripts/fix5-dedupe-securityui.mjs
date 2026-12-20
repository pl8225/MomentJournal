import {readFileSync, writeFileSync} from 'node:fs';
const f = 'native/security-ui.js';
const lines = readFileSync(f, 'utf8').split('\n');
// 删除第 27–38 行（1-based）的重复 Fix5 块，保留 16–26 行的那一份
const start = 26, end = 38; // 0-based [26,38)
const block = lines.slice(start, end).join('\n');
if (!block.includes('fix5NativeKey')) throw new Error('unexpected block at 27-38');
lines.splice(start, end - start);
writeFileSync(f, lines.join('\n'), 'utf8');
console.log('duplicate block removed');
