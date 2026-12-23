"""Last pass over the vector data using campus-specific published evidence."""
from check import *
from collections import Counter
XDU_PLATES='https://news.xidian.edu.cn/info/2105/94684.htm'
# In the order of the illustrated plaques. Heights in metres, storeys above ground.
XDU={
 158043081:(24,5,'巨构 A 楼 · 西一楼'),158043076:(24,5,'巨构 B 楼 · 西二楼'),
 159349032:(24,5,'巨构 C 楼 · 西三楼'),158043082:(24,5,'巨构 E 楼 · 东三楼'),
 159349091:(24,5,'巨构 F 楼 · 东二楼'),158043092:(31,7,'巨构 G 楼 · 东一楼'),
 158043098:(34,7,'办公楼'),159349113:(16,3,'办公辅楼'),158043094:(26,4,'图书馆'),
 291295729:(23,5,''),158043090:(24,5,'就业指导服务中心'),290847631:(18,4,''),
 159348964:(18,3,''),290900532:(24,6,'丁香学生公寓 12 号楼'),
 291096994:(14,3,''),290855027:(23,6,'海棠学生公寓 7 号楼'),
 159349045:(17,3,''),290855030:(25,6,'竹园学生公寓 4 号楼')
}
def update(k):
 d=read(k)
 if k=='xdu':
  assert len(XDU)==sum(1 for b in d['b'] if b['id'] in XDU)
  for b in d['b']:
   if b['id'] in XDU:
    h,l,n=XDU[b['id']]
    b.update(h=h,l=l,s=5,zh=n,method='Xidian University building plaque, 2016',sourceUrl=XDU_PLATES)
   if b['id']==159349111:b.update(zh='巨构 D 楼 · 中心大教室')
  # The semicircular symbol south of the lawn is a paved fan of steps.
  for a in d['areas']:
   if a[0]=='water' and a[5]==3314:
    a[0]='square';a[4]='礼仪广场扇形台阶'
 print(k,Counter(b['s'] for b in d['b'] if b['i']))
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':
 for k in ['xdu']:update(k)

