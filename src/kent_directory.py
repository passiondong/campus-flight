"""Build the Kent Ridge directory from the same stops the game uses.

The tiny vector inset uses the game's attributed road and footprint data.
No network, live tiles or user content is needed to rebuild this page.
"""
from pathlib import Path
import ast,json,re,math
SRC=Path(__file__).resolve().parent
WEB=SRC/'web'
def read(p):return p.read_text(encoding='utf8')
def compact(o):return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
def payload(name):
 return json.JSONDecoder().raw_decode(read(WEB/name).split('=',1)[1].lstrip())[0]

def inset():
 d=payload('nus.js')
 def inmap(p):return -985<p[0]<962 and -1375<p[1]<950
 def path(r,closed=True):
  if len(r)<2 or not any(inmap(p)for p in r):return ''
  pts=[]
  for x,z in r:
   q=(int(round(x)),int(round(z)))
   if not pts or abs(pts[-1][0]-q[0])+abs(pts[-1][1]-q[1])>3:pts.append(q)
  if len(pts)<(3 if closed else 2):return ''
  first=pts[0];v=['M%d %d'%first+'l']
  for a,b in zip(pts,pts[1:]):v.append('%d %d'%(b[0]-a[0],b[1]-a[1]))
  return ' '.join(v).replace(' -','-')+('z'if closed else'')
 groups={k:[]for k in ('grounds','campus','field','water','halls','roads','artery')}
 for poly in d['border']:
  for ring in poly:groups['campus'].append(path(ring))
 for kind,rings,*_ in d['areas']:
  key={'wood':'grounds','grass':'field','pitch':'field','pool':'water','water':'water'}.get(kind)
  if key:
   for ring in rings:groups[key].append(path(ring))
 for b in d['b']:
  if b.get('a',0)<160:continue
  for r in b['p']:groups['halls'].append(path(r))
 for t,w,p,_,label,kind,*more in d['roads']:
  if t!='road' or kind=='service'and not label:continue
  groups['artery'if w>12 else'roads'].append(path(p,False))
 return ''.join('<path class="'+k+'" d="'+''.join(lines)+'"/>'for k,lines in groups.items())
def roster():
 txt=read(WEB/'scenic-start.js').split('\n  nus:{',1)[1].split('\n  }',1)[0]
 names={k:label for k,label in re.findall(r"""\b([a-z0-9]+):\[\s*["'](.+?)["'],""",txt)}
 names.update(music="路边弹唱 · Town Green",read="长椅阅读 · Town Green",run="慢跑社 · Town Green")
 aliases={}
 for line in read(WEB/'search.js').splitlines():
  if not re.match(r"""^\s*\[['"][a-z0-9]+['"],""",line):continue
  try:row=ast.literal_eval(line.strip().rstrip(','))
  except (SyntaxError,ValueError):continue
  if isinstance(row,list)and row[0]in names and all(isinstance(x,str)for x in row):
   aliases[row[0]]=' '.join(row[1:])
 return {k:[v,aliases.get(k,'')] for k,v in names.items()}
# @ reuses a scene from the before/after slider. All files show game
# renders. Ordinary keys resolve to their own image in gallery/kent/.
images={
 "tembusu": "@tembusu",
 "hallwalk": "@hallwalk",
 "stagewalk": "@stagewalk",
 "forumwalk": "@forumwalk",
 "southdining": "@southdining",
 "acacia": "@acacia",
 "grovewalk": "@grovewalk",
 "captcourt": "@captcourt",
 "captlift": "@captlift",
 "pinewalk": "@pinewalk",
 "northhall": "@northhall",
 "rc4fair": "@rc4fair",
 "engsign": "@engsign",
 "msl": "@msl",
 "md1": "@md1",
 "s9look": "@s9look",
 "frontier": "@frontier",
 "frbridge": "@frbridge",
 "sciword": "@sciword",
 "s16": "@s16",
 "lt27": "@lt27",
 "fosbanner": "@fosbanner",
 "shelfwalk": "@msrear",
 "tahirwalk": "~kent/tahirwalk",
 "lectwalk": "~kent/lectwalk",
 "faceng": "@faceng",
 "techno": "@techno",
 "com1": "@com1",
 "ccschool": "@ccschool",
 "seaarrival": "@com3",
 "com3": "~kent/the-terrace",
 "erccafe": "@erccafe",
 "music": "~song-nus",
 "tpwater": "@tpwater",
 "riady": "@riady",
 "clfoyer": "@clfoyer",
 "as8": "@as8",
 "deck": "@deck",
 "mrb": "@mrb",
 "kgpool": "@kgpool",
 "sderain": "@sderain",
 "ysthall": "~three/hall",
 "ucc": "@ucc",
 "usfront": "@usfront",
 "university": "@university"
}
def build(dest):
 areas=payload('kent-catalogue.js');points=roster()
 paths={}
 links={'lt28road':'lt28road'}
 keys=[]
 for rid,_,_,groups in areas:
  for primary,_,_,s in groups:
   assert s.split()[0]==primary
   keys+=s.split()
   ref=images.get(primary)
   if ref and ref.startswith('@'):
    path='heritage/nus-'+ref[1:]+'-after'
    links[primary]=ref[1:]
   elif ref and ref.startswith('~'):path=ref[1:]
   else:path='kent/'+primary
   f='gallery/'+path+'.webp'
   if not (dest/f).is_file():raise ValueError('Missing stop preview: '+f)
   paths[primary]=f
 assert len(keys)==len(set(keys)) and set(points)==set(keys),set(points)^set(keys)
 table={'groups':areas,'stops':points,'pictures':paths,'pairs':links}
 src=SRC/'portal'
 data=read(src/'kent.html').replace('/*STYLES*/',read(src/'kent.css')).replace('<!--INSET-->',inset()).replace('/*BEHAVIOUR*/',read(src/'kent.js')).replace('/*STOPS*/{}',compact(table))
 (dest/'kent.html').write_text(data,encoding='utf8',newline='\n')
 print('Kent Ridge',len(areas),'areas',len(paths),'topics',len(keys),'stops',len(data.encode('utf8')),'bytes')
if __name__=='__main__':build(SRC.parent/'docs')
