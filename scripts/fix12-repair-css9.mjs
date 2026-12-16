import {readFileSync, writeFileSync} from 'node:fs';
const f = 'native/alpha4-ui.js';
const lines = readFileSync(f, 'utf8').split('\n');
const idx = lines.findIndex(l => l.includes('Fix12: 顶栏必须完全不透明'));
if (idx < 0) throw new Error('broken line not found');
const css = ':root .editor-shell>.editbar{background-color:var(--mj-mat-bg-solid,var(--bg))!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';
lines[idx] = css + '\n`;document.head.append(cssFix9);';
writeFileSync(f, lines.join('\n'), 'utf8');
console.log('repaired line', idx + 1);
