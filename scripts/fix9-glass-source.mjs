// Fix 9：直接修改源规则（不再新增覆盖层）
// a) 方向性亮带：把 155deg 的对角渐变改为 180deg 纵向渐隐，且强度改由 --shine54（=玻璃高光 DIY）驱动，
//    高光为 0 时渐变自然消失，不再产生斜向条纹。
// b) 编辑页顶栏接缝：full-bleed 规则里的 margin-inline:calc(-1 * --shell-pad43) 才是 -2px 的真来源，
//    改为 0，避免顶栏横向渗出形成矩形接缝。
import {readFileSync, writeFileSync} from 'node:fs';

const f = 'native/web-final.html';
let s = readFileSync(f, 'utf8');
let changed = 0;

// a1) 控件/卡片上的对角亮带
const diag1 = 'background-image:linear-gradient(155deg,color-mix(in srgb,var(--fg) 4%,transparent),transparent)';
const vert1 = 'background-image:linear-gradient(180deg,color-mix(in srgb,var(--fg) var(--shine54,8%),transparent),transparent 62%)';
const n1 = s.split(diag1).length - 1;
s = s.split(diag1).join(vert1);
changed += n1;

// a2) dock 的对角亮带（用 glassOpacity 计算的版本）
const diag2 = 'background-image:linear-gradient(155deg,color-mix(in srgb,var(--fg) calc(var(--glass-opacity41) * .045),transparent),transparent 65%)';
const vert2 = 'background-image:linear-gradient(180deg,color-mix(in srgb,var(--fg) calc(var(--shine54,8%) * .6),transparent),transparent 65%)';
const n2 = s.split(diag2).length - 1;
s = s.split(diag2).join(vert2);
changed += n2;

// b) 顶栏横向渗出
const bleed = 'margin-inline:calc(-1 * var(--shell-pad43))';
const n3 = s.split(bleed).length - 1;
s = s.split(bleed).join('margin-inline:0');
changed += n3;

if (!changed) throw new Error('no glass source rule changed');
writeFileSync(f, s, 'utf8');
console.log(`source rules updated: diagonal=${n1 + n2}, bleed=${n3}`);
