"""Summarize paired synthetic observations. Values are milliseconds, not frame rates."""
from collections import defaultdict
from statistics import median
from pathlib import Path
import sys,json
data=json.loads(Path(sys.argv[1]).read_text('utf8'))
assert not data['errors']
pairs=defaultdict(dict)
for r in data['runs']:
 group=pairs[r['records'],r['task']].setdefault(r['cycle'],{})
 assert r['version'] not in group
 group[r['version']]=r
print('records task pairs sync62 sync63 raf2_62 raf2_63 paired_delta_raf2 faster63 nodes62 nodes63')
for (count,task),by_cycle in pairs.items():
 rows=list(by_cycle.values())
 assert all(set(d)=={'V62','V63'} for d in rows)
 def med(k):
  return [round(median(d[v][k] for d in rows),1) for v in ['V62','V63']]
 delta=[d['V63']['second']-d['V62']['second'] for d in rows]
 print(count,task,len(rows),*med('sync'),*med('second'),round(median(delta),1),sum(x<0 for x in delta),*med('nodes'))
