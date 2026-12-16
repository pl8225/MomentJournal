// Fix 11 收尾：把 UI-311 紧凑日历格的覆盖放到 alpha4 之后（运行时最后注入），
// 否则会被 web-final 运行时注入的 css58 旧 !important 规则压住。
import {readFileSync, writeFileSync} from 'node:fs';
const f = 'native/alpha4-ui.js';
let s = readFileSync(f, 'utf8');
if (s.includes('mj-cal-fix11')) { console.log('already applied'); process.exit(0); }
s += `
/* Alpha 7 Fix 11 / UI-311：紧凑日历日期格比例（运行时最后注入，覆盖 css58 的旧 !important 规则） */
const cssCalFix11=document.createElement('style');cssCalFix11.id='mj-cal-fix11';cssCalFix11.textContent=\`
:root .calendar.compact58 .calcell{height:auto!important;min-height:clamp(calc(38px * var(--ui-scale,1)),calc((100vw - 56px)/7),calc(52px * var(--ui-scale,1)))!important;aspect-ratio:1/1!important;padding-block:calc(5px * var(--ui-scale,1)) calc(13px * var(--ui-scale,1))!important;padding-inline:1px!important;align-content:center!important;line-height:1.12}
:root .calendar.compact58 .calcell i{bottom:3px!important;width:4px!important;height:4px!important;border-radius:50%!important}
:root[data-cal-mark54=count] .calendar.compact58 .calcell i{width:auto!important;height:auto!important;font-size:calc(var(--ui-scale,1)*9px)!important;background:none!important}
\`;document.head.append(cssCalFix11);
`;
writeFileSync(f, s, 'utf8');
console.log('calendar override appended to alpha4');
