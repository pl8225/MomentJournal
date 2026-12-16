from pathlib import Path
import json,csv,re,sys
root=Path('evidence/b21')
v=sys.argv[1] if len(sys.argv)>1 else '74'
data=json.loads((root/f'settings-{v}.json').read_text('utf8'))
reg=Path('native/settings-75.js').read_text('utf8')
routes={i:s for s,ids in re.findall(r"^ \['(\w+)','[^']+','[^']+','[^']+','([^']+)'\]",reg,re.M) for i in ids.split()}
aliases=dict(re.findall(r"(\w+):'([^']+)'",reg.partition('const legacyKeys75=')[2].split(';')[0]))
adv=set(reg.partition("const advanced75=new Set('")[2].split("'")[0].split())
seen=set()
def write(g,x):
 key=aliases.get(x['key'],x['key']);found=key in data['defaults'];seen.add(key)
 category='已废弃候选，保留兼容' if key in ['contextStickyB4','contextFadeTrial06','contextFadeStrengthTrial06','contextFadeRangeTrial06'] else '旧入口保留，统一调度隐藏' if key in ['backup32','folderAutoA2'] else '低频高级' if x.get('advanced') or key in adv else '可合并导航，不合并字段' if g['id'] in ['settingslayout56','settingsnav','contextA4','context'] else '有效入口，待逐项设备验收' if g['id'] else '间接或动态字段，待复核'
 writer.writerow([g['sec'],routes.get(g['id'],''),g['id'],g['title'],x['label'],key,x.get('member',''),x.get('action',''),json.dumps(data['defaults'].get(key),ensure_ascii=False) if found else '',key in data['allow'],key in data['theme'],data['reload'].get(key)==data['defaults'].get(key) if found else '',category,' '.join(data['refs'].get(key,[])[:10])])
with (root/f'registry-{v}.csv').open('w',encoding='utf-8-sig',newline='') as f:
 writer=csv.writer(f,lineterminator='\n');writer.writerow(['运行分类','目标分类','稳定ID','页面','控件','配置字段','子键','操作','默认值','设置白名单','主题白名单','默认往返','审计判定','源码定位含定义及引用'])
 for g in data['groups']:
  assert g['id'] in routes,g['id']
  for x in g['rows'] or [dict(key='',label=g['title'])]:write(g,x)
 for k in sorted(set(data['defaults'])-seen):write(dict(sec='',title='',id=''),dict(key=k,label=''))
