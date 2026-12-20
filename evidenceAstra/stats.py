from pathlib import Path
import math,json,statistics as st,itertools
out=[]
for name in ['before','final']:
 data=json.loads(Path('evidenceAstra/'+name+'.json').read_text())
 for i in range(0,12,3):
  runs=data[i:i+3]
  f=sorted(x for r in runs for x in r['frames'])
  def consecutive(xs):
   return max([len(list(g)) for k,g in itertools.groupby(xs,lambda t:t>17) if k]+[0])
  def median(k,scale=1):
   return round(st.median(r[k] for r in runs)*scale,1)
  row=[name,runs[0]['count'],'开' if runs[0]['glass'] else '关',*(round(f[math.ceil(len(f)*q)-1],1) for q in [.5,.95,.99]),sum(x>17 for x in f),max(consecutive(r['frames']) for r in runs),median('LayoutCount'),median('LayoutDuration',1000),median('ScriptDuration',1000),sum(len(r['tasks']) for r in runs),median('heap',1/1048576),sum(len(r['calls'].get('paintRecordSelection57',[])) for r in runs)]
  out.append('|'+ '|'.join(map(str,row))+'|')
print(*out,sep='\n')
Path('evidenceAstra/table.txt').write_text('\n'.join(out),encoding='utf8')