/* V62. Only paint properties belong here. V48 owns clipping and hit testing.
 * CSS is emitted once, with one paint recipe per role, never per card.
 * The B9 selector, theme pipeline and slider values remain the source of truth. */
for(const [key,translations] of Object.entries({
 '新一代玻璃（实验）':['Next-gen glass (experimental)','新一代玻璃（實驗）','次世代ガラス（試験）'],
 '新一代玻璃会根据组件调整材质，保留全局参数，可随时切回原版。':['Next-gen glass adapts to each surface and keeps your settings. Switch back anytime.','新一代玻璃會根據元件調整材質，保留全域參數，可隨時切回原版。','次世代ガラスは設定を保ちながら各部の質感を調整します。いつでも元に戻せます。']
})){UI_STRINGS[key]=translations.slice(0,2);JA20[key]=translations[2]}

const glassRoot62=':root[data-glass41=on][data-glass-render-b9=prism]';
const materials62={
 card: {target:'#app :is(.entry,.panel:not(:has(>.mj22-brand),.b13-backup-page),.recent-card35,.recent-list35>a,.hero,.searchbox,.compact-context,.context-card,.theme-card,.group-card,.scope-panel44,.ble-card,.hr-trend,.stats32>div,.stat,.settings-list55,.settings-results38)',
        base:'var(--g62-card)',depth:'low'},
 more:{target:':not([data-card-more54=plain]) #app .entry-more19:not(:active)',base:'var(--g62-well)',depth:'inset'},
 control:{target:':is(#app,#overlay) :is(.select-trigger,.a4-date-trigger,.quick-grid56 button,.filter-menu56,.hr-stat21,.mini-vital>span,.usage-chip):not(.active,.on,.danger,:active)',
          base:'var(--g62-well)',depth:'inset'},
 floating:{target:'#app :is(.scrolltop35>span,.hr-capsule41[data-float=true],.selection-bar34,.batch32,.inline-format29.float-format44)',
           base:'var(--g62-float)',filter:'var(--g62-frost)',depth:'high'},
 rail:{target:':not([data-bottomshell44=none]) #app .nav',base:'var(--bottom-bg59,var(--bottom-bg44))',filter:'var(--bottom-filter44)',depth:'rail'},
 settings:{target:':not([data-settingsshell44=none]) #app .settings-nav',base:'var(--settings-bg44)',filter:'var(--settings-filter44)',depth:'settings'},
 header:{target:':not([data-editorshell44=none]) #app .editor-shell>.editbar',base:'var(--editor-bg44)',filter:'var(--g62-editor-filter)',depth:'header'},
 sticky:{target:['#app .editor-shell :is(.dock46,.compact-context[data-sticky-context-b4])','#app .editor-shell>.v12-toolbar','#app .context-sticky-b4'],
         base:'var(--dock-bg49)',filter:'var(--g62-frost)',depth:'mid'},
 dialog:{target:'#overlay .modalback>.modal',base:'var(--g62-dialog)',depth:'lift'},
 secondary:{target:['body :is(.a4-date-panel,.select-pop)','#overlay .modalback>.modal.mini-modal'],base:'var(--g62-upper)',depth:'lift'}
};
function materialRule62([role,{target,base,filter='none',depth}]){
 const selector=[target].flat().map(s=>glassRoot62+(s.startsWith(':not(')?'':' ')+s).join(',\n');
 return `${selector}{
  --g62-role:${role};--g62-base:${base};
  --g62-card:color-mix(in srgb,var(--surface54,var(--surface)) calc(var(--alpha54,100%)*var(--glass-ratio54)),transparent);
  background:var(--g62-${depth==='inset'?'sheen':'light'}),var(--g62-base)!important;
  box-shadow:var(--g62-${depth})!important;
  -webkit-backdrop-filter:${filter}!important;backdrop-filter:${filter}!important;
 }`;
}
const glassStyle62=document.createElement('style');
glassStyle62.id='mj-glass-62';
glassStyle62.textContent=`
@supports (color:color-mix(in srgb,white,black)){
${glassRoot62}{
 --g62-grain:none; /* V64: remove visible grain from all prism materials. */
 --g62-page:radial-gradient(ellipse at 12% 0%,color-mix(in srgb,var(--accent) 10%,transparent),transparent 54%),radial-gradient(ellipse at 95% 60%,color-mix(in srgb,var(--accent) 6%,transparent),transparent 58%),var(--bg);
 --g62-frost:blur(var(--glass-blur41)) saturate(1.16);
 --g62-tint:color-mix(in srgb,var(--surface) 93%,var(--accent));
 --g62-editor-filter:blur(min(56px,calc(var(--glass-blur41)*var(--g62-header-scale,1)))) saturate(1.1);
 --g62-well:color-mix(in srgb,var(--surface2) calc(var(--glass-opacity41)*.56),transparent);
 --g62-float:color-mix(in srgb,var(--g62-tint) calc(24% + var(--glass-opacity41)*.76),transparent);
 /* A solid, theme-derived diffuser below both translucent dialog coats.
    Even 0% glass cannot transmit letters from the document. */
 --g62-diffuser:color-mix(in srgb,var(--bg) 88%,var(--accent));
 --g62-dialog:color-mix(in srgb,var(--surface) var(--glass-opacity41),var(--g62-diffuser));
 --g62-upper:color-mix(in srgb,var(--surface) 68%,var(--g62-dialog));
 --g62-glint:color-mix(in srgb,var(--rim55) min(96%,calc(var(--shine54)*1.65)),transparent);
 --g62-side:color-mix(in srgb,var(--rim55) calc(var(--shine54)*.55),transparent);
 --g62-sheen:linear-gradient(160deg,var(--g62-side),transparent 42%);
 /* Broaden the incident light footprint with the selected frost radius,
    preserving the neutral surface colour. Grain is a single decoded tile. */
 --g62-radius:calc(34px + 2 * var(--glass-blur41));
 --g62-bloom:color-mix(in srgb,var(--rim55) calc(var(--shine54)*var(--g62-gain,2)),transparent);
 --g62-light:radial-gradient(ellipse calc(2.8 * var(--g62-radius)) var(--g62-radius) at 8% 0%,var(--g62-bloom),transparent),
    linear-gradient(155deg,color-mix(in srgb,var(--reflect55) calc(var(--shine-tint54)*.35),transparent),transparent 65%);
 --g62-edge:inset 0 1px var(--g62-glint);
 --g62-inset:inset 0 1px var(--g62-side);
 --g62-low:var(--g62-edge),0 4px 13px var(--shadow54);
 --g62-mid:var(--g62-edge),0 4px 12px var(--shadow54),0 1px 3px var(--shadow54);
 --g62-high:var(--g62-edge),0 8px 20px var(--shadow54),0 2px 6px var(--shadow54);
 --g62-lift:var(--g62-edge),0 18px 44px var(--shadow54),0 4px 12px var(--shadow54);
}
${glassRoot62}[data-clear62]{--g62-grain:none}
${Object.entries(materials62).map(materialRule62).join('\n')}
/* Keep the diffuse field in the same coordinates as the fixed V48 cover. */
${glassRoot62} body{background:var(--g62-page);background-attachment:fixed}
${glassRoot62} #app .editor-shell>.body-shield-b7,
${glassRoot62} #app .editor-shell>.body-shield-b7[data-rounded-b7]::before,
${glassRoot62} #app .editor-shell>.body-shield-b7[data-rounded-b7]::after{
 background:linear-gradient(to bottom,var(--bg) 0,var(--bg) calc(var(--safeTopA2,0px) + 2px),transparent calc(var(--safeTopA2,0px) + 84px)),var(--g62-page);background-attachment:fixed
}
${glassRoot62} #app :is(.settings-list55,.settings-results38){--g62-base:var(--g62-float)}
${glassRoot62} #app .panel :is(.stat,.stats32>div,.panel:not(.theme-card)){
 background:var(--g62-sheen),var(--g62-well)!important;box-shadow:var(--g62-inset)!important
}
${glassRoot62} #app .nav button{box-shadow:none!important}
${glassRoot62} #app :is(.compact-context[data-sticky-context-b4],.context-sticky-b4){--g62-base:var(--g62-card)}
${glassRoot62} #app :is(.entry,.recent-card35).selected57{--g62-base:color-mix(in srgb,var(--accent) 18%,var(--g62-card))}
${glassRoot62} #app .nav>.nav-slide43{background:var(--g62-sheen),color-mix(in srgb,var(--accent) 16%,var(--surface))!important;box-shadow:var(--g62-inset)}
${glassRoot62} #app .home-fab20{box-shadow:var(--g62-high)!important}
${glassRoot62} #overlay .modalback,${glassRoot62} body>.a4-date-layer{
 --g62-scrim:linear-gradient(160deg,transparent,color-mix(in srgb,var(--accent) 9%,transparent)),rgba(6,10,19,.43);
 background:var(--g62-scrim);
 backdrop-filter:none!important;-webkit-backdrop-filter:none!important
}
${glassRoot62} #overlay .modal :is(.ble-card,.entry,.panel,.hr-trend,.group-card,.stat,.searchbox,.context-card,.compact-context,.theme-card,.scope-panel44),
${glassRoot62} #app :is(.dock46>.v12-toolbar,.panel .stat,.panel .searchbox,.entry .chip){
 -webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:var(--g62-inset)!important
}
}`;
document.head.append(glassStyle62);
const themeBefore62=applyTheme;
applyTheme=function(){
 const result=themeBefore62(),s=state.settings,root=document.documentElement;
 if(s.glass41&&s.glassRenderB9==='prism'){
  // Honor independent shell controls, including a zero blur or disabled shadow.
  setVar52(root,'--g62-header-scale',String(s.editorShell44.blur/14));
  for(const [key,role,depth] of [['editor','header','mid'],['settings','settings','mid'],['bottom','rail','high']]){
   setVar52(root,'--g62-'+role,'var(--g62-'+(s[key+'Shell44'].shadow?depth:'inset')+')');
  }
  const light=luminance(paletteFor(s.themePreset).surface)>.5;
  setVar52(root,'--g62-gain',String((light?1.8:.8)/Math.sqrt(1+s.glassBlur41/32)));
  root.toggleAttribute('data-clear62',s.glassOpacity41===0||s.glassBlur41===0);
 }else if(root.hasAttribute('data-clear62')||root.style.getPropertyValue('--g62-gain')){
  root.removeAttribute('data-clear62');
  for(const k of ['gain','header-scale','header','settings','rail'])root.style.removeProperty('--g62-'+k);
 }
 return result;
};
