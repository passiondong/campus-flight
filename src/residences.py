"""Resolve four-corner dorm envelopes with roof returns visible on 3D-GloBFP
and the campus bird's-eye map. Keep source footprints in osmEnvelope."""
from check import *
sys.path.insert(0,'libs')
import shapely as sh
# building ID, number, opening along local +z or -z, number of wings
halls=[
 (290855033,1,1,3),(290855032,2,-1,3),(290855031,3,1,3),(290855030,4,-1,3),
 (290855029,5,1,3),(290855028,6,-1,2),(290855027,7,1,2),(290855026,8,-1,3),
 (-3866964,9,-1,2),(291096993,10,1,3),
 (290883463,11,-1,2),(290900532,12,-1,3),(290900534,13,1,2),
 (290900535,14,-1,3),(290900537,15,1,2)]
def pattern(w,d,wings,dorm):
 # Long residential blocks have a centre range. Full-size end wings turn
 # back into the courtyard. Negative z is the side with the common gallery.
 X,Z=w*.5,d*.5
 inner=17.2 if dorm>4 else 20.5
 ext=9.1 if dorm>4 else 3.2
 span=12.5 if dorm<5 else 14.41
 length=12.13 if dorm>10 else 11
 wing=[] if wings==2 else [(span,-Z+length),(span,Z-(13 if dorm in (12,14) else 2)),(-span,Z-(13 if dorm in (12,14) else 2)),(-span,-Z+length)]
 return [(-X,-Z),(X,-Z),(X,Z),(X-inner-ext,Z),(X-inner-ext,Z-10.66),(X-inner,Z-10.66),(X-inner,-Z+length),*wing,(-X+inner,-Z+length),(-X+inner,Z-10.66),(-X+inner+ext,Z-10.66),(-X+inner+ext,Z),(-X,Z)]
def prepare():
 d=read('xdu')
 lookup={b['id']:b for b in d['b']}
 for key,no,sgn,n in halls:
  b=lookup[key]
  orig=b.get('osmEnvelope',b['p'])
  a=-1.082
  if len(orig[0])==4:
   x,z=orig[0][0]
   u,v=orig[0][1]
   a=atan2(v-z,u-x)
   a=-1.082+((a+1.082+pi/4)%(pi*.5)-pi/4)
  if sgn==-1:a+=pi
  xy=[((u-b['x'])*cos(a)+(v-b['z'])*sin(a),(v-b['z'])*cos(a)-(u-b['x'])*sin(a)) for u,v in orig[0]]
  w=max(p for p,q in xy)-min(p for p,q in xy)
  h=max(q for p,q in xy)-min(q for p,q in xy)
  group='竹园' if no<=4 else '海棠' if no<=10 else '丁香'
  b.update(residence=no,alias=f'{group}{no}号楼 {group}{b["n"]} {group}{no}舍 {group}宿舍{no}',zh=f'{group}学生公寓 {no} 号楼',rotation=round(a,6))
  if len(orig[0])==4:
   b['osmEnvelope']=orig
   ps=[[round(b['x']+x*cos(a)-z*sin(a),2),round(b['z']+x*sin(a)+z*cos(a),2)] for x,z in pattern(w,h,n,no)]
   ring=sh.Polygon(ps)
   assert ring.is_valid,(key,ps)
   b['p']=[ps];b['a']=round(ring.area)
   b['planNote']='Courtyard approximation inside the OSM envelope based on 3D-GloBFP and Xidian campus map'
  print(b['zh'],round(a,3),b['a'])
 Path('web/xdu.js').write_text('window.maps.xdu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':prepare()
