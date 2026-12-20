"""Retained JS durations, no cross-clock comparison or per-span summation across parents."""
import json,sys
from math import ceil
from pathlib import Path
from statistics import median
from collections import defaultdict
root=Path('results885')
def read(k):return json.loads((root/(k+'.json')).read_bytes())
def stats(values):
    a=sorted(x for x in values if isinstance(x,(float,int)))
    if not a:return '—'
    return '/'.join(str(round(x,1)) for x in (median(a),a[ceil(len(a)*.95)-1],a[-1]))
def compare(variant):
    groups=defaultdict(list)
    for run in ['1','2']:
        raw=read(variant+run)
        tasks=raw['report']['longTasks']
        assert not raw['errors'] and len(raw['log'])==len(raw['report']['operations'])
        for step,op in zip(raw['log'],raw['report']['operations']):
            k=step['scenario']
            if k in ['calendar','warm']:continue
            assert op['source']=='programmatic' and op['kind']==('nav:home' if k.startswith('home') else 'record:'+k.split('-')[0])
            overlap=any(t['start']<op['end'] and t['start']+t['durationMs']>op['start'] for t in tasks)
            row={'sync':step['ms'],'first':op['startToFirstRafMs'],'lt':overlap,'mounted':step['hit']}
            for name in ['renderHome','bottomLayout','editor','finishRecord']:
                v=[s['durationMs'] for s in op['spans'] if s['name']==name]
                row[name]=sum(v) if v else None
            groups[k].append(row)
            if k.startswith('back-'):groups[k.rsplit('-',1)[0]].append(row)
    return groups
print('## 桌面交错对照\n')
print('旧1 → 新1 → 新2 → 旧2，独立 Edge Chromium 会话。程序调用，合成 57 条，361×754 CSS px、DPR 3.5，Prism、Motion 2.0、100%、底栏 d。每批首次切换附 CDP 追踪，包含预热后的首次回访，心率以会话对象模拟。旧采样与新深度采样开销有差异。正文每行相同的合成 Markdown，修改组改标题后立即返回。每格为中位数/P95/最大值 ms，P95 最近秩，n 为总数，有效为取得首回调的次数。LT 按操作窗口相交计次，非因果。底栏为单操作同名调用合计，不与父跨度相加。\n')
print('|场景|版本|n/有效|同步|入口→首回调|renderHome|bottomLayout|editor|finishRecord|壳挂载|LT交叠|\n|---|---|---|---|---|---|---|---|---|---|---|')
groups=[compare(k) for k in ['old','new']]
for key in groups[0]:
    for version,g in zip(['88','88.5'],groups):
        rows=g[key]
        print('|'+key+'|'+version+'|'+str(len(rows))+'/'+str(sum(x['first'] is not None for x in rows))+'|'+'|'.join(stats(r[k] for r in rows) for k in ['sync','first','renderHome','bottomLayout','editor','finishRecord'])+'|'+str(sum(x['mounted'] for x in rows))+'|'+str(sum(x['lt'] for x in rows))+'|')
if not (root/'overhead.json').exists():sys.exit()
print('\n## 探针扰动\n')
print('每种组合交错 6 轮，标准与深度为全范围，专项仅路由、缓存、布局与帧。同步与首回调以外部脚本入口为起点，LT 是独立观察器在入口至第二回调的交叠。计数来自一轮日历与档案，堆差是该段 JS 堆使用量变化，包含 GC 波动，不能代表泄漏或占用上限。\n')
print('|模式|监视器|n|同步|首回调|回调间隔|LT总计|跨度/详情/帧/事件中位|堆差 KiB|丢弃|\n|---|---|---|---|---|---|---|---|---|---|')
data=read('overhead')
for mode in ['off','standard','deep','target']:
    for on in [False,True]:
        rows=[x for x in data if x['m']==mode and x['mon']==on]
        print('|'+mode+'|'+str(on)+'|'+str(len(rows))+'|'+'|'.join(stats(x[k] for x in rows) for k in ['sync','raf','gap'])+'|'+str(sum(x['lt'] for x in rows))+'|'+'/'.join(str(median(x[k] for x in rows)) for k in ['spans','detail','frames','events'])+'|'+stats((x['heapAfter']-x['heapBefore'])/1024 for x in rows)+'|'+str(sum(x['cuts'] for x in rows))+'|')