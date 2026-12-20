"""Summarize V124/V125 interleaved runs. Times are callback clocks, not display times."""
import sys,math,statistics,json,itertools
from pathlib import Path
root=Path(sys.argv[1])
def read(name):
 return json.loads((root/(name+'.json')).read_text('utf-8-sig'))
def dist(xs):
 a=sorted(x for x in xs if x is not None)
 if not a:return [0,None,None,None,None]
 return [len(a),*[round(x,3) for x in [statistics.median(a),a[math.ceil(.95*len(a))-1],a[math.ceil(.99*len(a))-1],max(a)]]]
def scrolling(rows):
 gaps=[];runs=[]
 for r in rows:
  d=[b-a for a,b in zip(r['times'],r['times'][1:])]
  gaps+=d
  runs.extend(len(list(g)) for slow,g in itertools.groupby(d,key=lambda t:t>24) if slow)
 return dict(ms=dist(gaps),slow=sum(runs),longest=max(runs,default=0),heapDelta=dist(r['perf']['JSHeapUsedSize'] for r in rows))
out={'order':'count,median,p95,p99,max. JS callbacks. Heap delta bytes, not retained memory.'}
for v in [124,125]:
 r=out[v]={};rows=[x for x in read('load') if x['v']==v]
 for op in ['calendar','settings','home']:
  items=[x for x in rows if x['op']==op]
  r[op]={k:dist(x['times'][i] for x in items) for i,k in enumerate(['first','second'])}
 scroll=[x for x in rows if x['op']=='scroll']
 r['scroll']=scrolling(scroll)
 for layout,glass,n,pins in sorted(set((x['layout'],x['glass'],x['n'],x['pins']) for x in scroll)):
  r[f'{layout}.{glass}.{n}.{pins}']=scrolling([x for x in scroll if x['layout']==layout and x['glass']==glass and x['n']==n and x['pins']==pins])
 for n in [5,21,49,120,1000]:
  for kind in ['rich','markdown']:
   a=[x for x in read('editor') if (x['n'],x['v'],x['format'])==(n,v,kind)]
   r[f'{kind}.{n}']={k:dist(x[k] for x in a) for k in ['sync','first','two','ready','layouts','exit']}
 for hz in [0,60,90,120]:
  a=[x for x in read('rail') if x['v']==v and (not hz or x['requestedHz']==hz)]
  r['rail'+str(hz)]={k:dist(x['command'].get(k) for x in a) for k in ['rangeReadMs','firstMoveToWriteMs','firstSetterMs','queueMax100','dispatchMax100']}
  r['rail'+str(hz)]['shortLong']=[sum(x['j']%2==j for x in a) for j in [0,1]]
 for mode in ['off','standard','target','deep']:
  a=[x for x in read('obs' if v==124 else 'obs125') if x['mode']==mode]
  r['sampling.'+mode]={k:dist(x[k] for x in a) for k in ['probeMs','sync','peak','reads']}
(root/'metrics.json').write_text(json.dumps(out,indent=1),'utf8')
