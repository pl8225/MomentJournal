/* B27: local reader geometry, foreground-preserving search and changelog.
 * No persistence format, native security or signing changes. */
const css81=document.createElement('style');css81.id='trial07-b27';css81.textContent=`
:root #overlay .reader-tools76 .searchbox{display:flex;align-items:center}
:root #overlay .reader-tools76 .searchbox input{appearance:none;-webkit-appearance:none;align-self:center;margin:0!important;line-height:1.4!important;padding:0!important;height:calc(36px * var(--ui-scale,1));min-height:36px;box-sizing:border-box}
:root #overlay .reader-tools76 .searchbox>svg,:root #overlay .reader-tools76 .searchbox>.clear58{align-self:center;margin-block:0!important}
:root #app .bold-menu78 input[type=range],:root #app .bold-menu78 input[type=range]::-webkit-slider-thumb,:root #app .bold-menu78 input[type=range]::-webkit-slider-runnable-track{transition:none!important;animation:none!important}
:root #app .bold-menu78 input[type=range]{touch-action:none}
:root #app .bold-menu78 output{font-variant-numeric:tabular-nums;min-width:4ch;text-align:end}
:root #app .changes78 .change-section81{margin-top:10px}
:root #app .changes78 .change-section81>h4{color:var(--accent);font-size:.9em;font-weight:600;margin:0}
:root #app .changes78 .change-section81>ul{margin-top:3px}
`;document.head.append(css81);
// Preserve originating foreground (including timestamp and custom rich ink).
// Use the strongest theme blend up to the approved target which still has
// sufficient contrast, or does not worsen a low-contrast user palette.
function rgbParts81(value){if(/^#[0-9a-f]{6}$/i.test(value))return [1,3,5].map(i=>parseInt(value.slice(i,i+2),16)).concat(1);const m=/^rgba?\(\s*(\d+(?:\.\d+)?)[, ]+\s*(\d+(?:\.\d+)?)[, ]+\s*(\d+(?:\.\d+)?)(?:\s*[,/]\s*([\d.]+))?\s*\)$/.exec(value);return m?[+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]:null}
function rgbHex81(value,base=null){const v=rgbParts81(value);if(!v||v[3]!==1&&!base)return null;const b=base?rgbParts81(base):v;return '#'+v.slice(0,3).map((n,i)=>Math.max(0,Math.min(255,Math.round(n*v[3]+b[i]*(1-v[3])))).toString(16).padStart(2,'0')).join('')}
function readerFill81(base,accent,ink){const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05),floor=Math.min(4.5,contrast(base,ink));function strongest(target,max){for(let i=max;i>=1;i--){let fill=blend(base,target,i/100);if(contrast(fill,ink)+.005>=floor)return fill}return base}let a=strongest(accent,60),n=strongest(accent,25);if(contrast(base,a)<1.15){const target=luminance(ink)>.18?'#000000':'#ffffff';let aa=strongest(target,42),nn=strongest(target,18);if(contrast(base,aa)>contrast(base,a)){a=aa;n=nn}}if(a===n&&a!==base)n=blend(base,a,.45);return [a,n]}
function syncReaderColors81(article=overlay.querySelector('.reader76 article')){const body=article?.querySelector('.reader-body76');if(!body)return;const p=paletteFor(state.settings.themePreset),rootStyle=getComputedStyle(document.documentElement),accent=rgbHex81(rootStyle.getPropertyValue('--accent').trim())||p.accent,bg=rgbHex81(rootStyle.getPropertyValue('--bg').trim())||p.bg;const cache=new Map(),baseFor=new WeakMap(),updates=[];
 // Separate style reads from writes; inherit actual alpha-composited backdrop.
 for(const node of [body,...body.querySelectorAll('.reader-row76,.line-preview,.line-preview *:not(.reader-match77)')]){const cs=getComputedStyle(node),parent=baseFor.get(node.parentElement)||bg,base=rgbHex81(cs.backgroundColor,parent)||parent,ink=rgbHex81(cs.color,base)||p.fg;baseFor.set(node,base);const key=base+'|'+ink;let pair=cache.get(key);if(!pair){pair=readerFill81(base,accent,ink);cache.set(key,pair)}updates.push([node,pair])}
 for(const [node,pair] of updates){node.style.setProperty('--reader-active81',pair[0]);node.style.setProperty('--reader-soft81',pair[1])}
}
const readerTheme81=applyTheme;applyTheme=function(...args){const r=readerTheme81(...args);syncReaderColors81();return r};
