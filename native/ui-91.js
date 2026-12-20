// Scoped presentation only. Existing handlers and original data attributes retained.
words75([['详细交互追踪','Detailed interaction tracing','詳細互動追蹤','詳細な操作追跡'],['实验功能：用于排查点击与手势，可能增加开销。','Experimental: diagnose taps and gestures; may add overhead.','實驗功能：排查點擊與手勢，可能增加開銷。','試験機能：タップやジェスチャーを調査。負荷が増える場合があります。'],['交互追踪摘要','Interaction trace summary','互動追蹤摘要','操作追跡の概要'],['自动分组','Auto grouping','自動分組','自動グループ'],['已识别触摸','Classified touches','已識別觸控','分類済みタッチ'],['未知触摸','Unknown touches','未知觸控','未分類タッチ']]);
words75([['未知点击候选','Unclassified tap candidates','未知點擊候選','未分類タップ候補'],['省略执行片段','Omitted spans','省略執行片段','省略スパン']]);
const controlsBase91=controls885;
controls885=function(p){controlsBase91(p);const c=p.querySelector('.perf-controls57'),trace=perfNode89('button','secondary perf-toggle57 trace-toggle91',null,c);trace.type='button';trace.dataset.trace91='toggle';perfText89('span','','详细交互追踪',trace);const b=perfNode89('b','',null,trace);const help=perfNote89(c,'实验功能：用于排查点击与手势，可能增加开销。');const live=perfNode89('p','muted perf-note89',null,p.querySelector('.perf-card89:last-child')||p);const base=p.paint885;function paint91(){base();trace.disabled=diagOn57;trace.setAttribute('aria-pressed',String(traceEnabled91));b.textContent=tr(traceEnabled91?'已开启':'已关闭');const a=traceSummary91(traceOrdered92());live.textContent=tr('交互追踪摘要')+' · '+tr('已识别触摸')+' '+a.known+' · '+tr('未知触摸')+' '+a.unknown+' · '+tr('丢弃')+' '+traceDropped91+' · '+tr('未知点击候选')+' '+a.unclassifiedTaps.length+' · '+tr('省略执行片段')+' '+diagRows57.reduce((n,o)=>n+(o.omittedSpans||0),0);const auto=p.querySelector('[data-p885=auto] .perf-choice-label90');if(auto)auto.textContent=tr('自动分组')};trace.onclick=()=>{if(!diagOn57){traceEnabled91=!traceEnabled91;paint91()}};p.paint885=paint91;
 const icons={standard:'frames',deep:'cache',target:'layout'};for(const [k,i] of Object.entries(icons)){const el=p.querySelector('[data-p885='+k+']');if(el&&!el.querySelector('svg'))el.prepend(perfIcon90(i))}
 const actions=p.querySelector('.perf-actions57'),records=actions.querySelector('[data-perf-action=records]');records.classList.add('perf-result-button89','trace-records91');p.querySelector('.perf-result89').append(records);const exportBtn=actions.querySelector('[data-perf-action=export]');actions.prepend(exportBtn);paint91();
};
const css91=document.createElement('style');css91.textContent=`
#app .perf-panel57.perf89{padding:10px 10px 16px;gap:14px}
#app .perf89 .perf-card89{padding:12px;gap:10px;border:1px solid var(--border);border-radius:var(--r32,14px);background:color-mix(in srgb,var(--surface) 30%,transparent)}
#app .perf89 .perf-card89+.perf-card89{border-top:1px solid var(--border)}
#app .perf89 .perf-stats57{gap:8px 12px}#app .perf89 .perf-stats57>div{padding:2px 0}
#app .perf89 .perf-controls57 .perf-toggle57{padding:8px 6px;min-height:48px;border-bottom:1px solid var(--border)!important;border-radius:0}
#app .perf89 .perf-three89 button{padding:8px 4px;min-height:48px;flex-direction:column;gap:4px}
#app .perf89 .perf-three89 button svg{height:19px;width:19px;color:var(--accent)}
#app .perf89 .perf-three89 button[aria-pressed=true]::after{content:none}
#app .perf89 .perf-result-button89{border-radius:var(--r32,12px);padding:10px 8px}
#app .perf89 .perf-actions57 [data-perf-action=export]{grid-column:1/-1;background:color-mix(in srgb,var(--accent) 18%,var(--surface))!important;color:var(--fg);font-weight:650;min-height:44px}
#app .perf89 .perf-actions57 :is([data-perf-action=refresh],[data-perf-action=clear]){background:none!important;box-shadow:none!important;border:0!important;min-height:44px}
#app .perf89 .perf-actions57 [data-perf-action=clear]{color:var(--danger)}
#app .perf89 .trace-records91{width:100%;min-height:44px;grid-template-columns:minmax(0,1fr) auto}
:root #app .recent-full-trial02{padding-inline:0!important}
`;document.head.append(css91);
