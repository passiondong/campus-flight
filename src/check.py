import json,sys
from pathlib import Path
from math import *
def read(k):return json.loads(Path('web/'+k+'.js').read_text(encoding='utf8').split('=',1)[1].strip().removesuffix(';'))
if __name__=='__main__':
 for k in sys.argv[1:]:
  d=read(k)
  print(k)
  for b in sorted([i for i in d['b'] if i['i']],key=lambda b:-b['a'])[:28]:
   print(b['id'],b['n'],b['x'],b['z'],b['a'],len(b['p'][0]),len(b['p']),b['h'],b['s'])
  print([(a[0],a[2],a[4],a[5]) for a in d['areas'] if a[0] in ['water','track','square'] and a[5]>900])

