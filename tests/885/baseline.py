import json, hashlib,sys
from pathlib import Path
from collections import Counter
from statistics import median
from math import ceil
def stats(values):
    v=sorted(x for x in values if x is not None)
    return dict(n=len(v),p50=median(v),p95=v[ceil(.95*len(v))-1],max=v[-1]) if v else dict(n=0)
def summary(path):
    d=json.loads(path.read_bytes())
    lt=d['longTasks']
    report=dict(sha256=hashlib.sha256(path.read_bytes()).hexdigest(),specialDropped=d['specializedV88']['dropped'],longTasks=stats([x['durationMs'] for x in lt]),first15s=sum(x['start']<15000 for x in lt))
    ops=d['operations']
    for key in sorted(set((x['kind'],x['meta']['heartRecording']) for x in ops)):
        if key[0] not in ['nav:home','record:back','record:open']:continue
        rows=[x for x in ops if (x['kind'],x['meta']['heartRecording'])==key]
        r=report[str(key)]=dict(n=len(rows),source=Counter(x['source'] for x in rows),cache=Counter(c['layer']+'/'+c['result'] for x in rows for c in x['cache']),overlap=sum(any(t['start']<x['end'] and t['start']+t['durationMs']>x['start'] for t in lt) for x in rows))
        for k in ['clickToFirstRafMs','startToFirstRafMs']:r[k]=stats([x.get(k) for x in rows])
        for k in ['renderHome','bottomLayout','finishRecord','editor']:
            groups=[[s['durationMs'] for s in x['spans'] if s['name']==k] for x in rows]
            r[k]=stats([sum(g) for g in groups if g])
            if k=='bottomLayout':r['bottomCalls']=stats(list(map(len,groups)))
    return report
print(json.dumps([summary(Path(x)) for x in sys.argv[1:]],indent=1))