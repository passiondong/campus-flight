"""Architectural references for the NTU sports hall."""
from check import *
def update():
 d=read('ntu')
 b=next(b for b in d['b'] if b['id']==480561924)
 b.update(zh='波浪体育馆',alias='The Wave 体育馆 大跨度木拱 体育中心 NTU Sports Hall Singapore',
  method='Three levels, envelope estimated. Seven arches and 72 m structural span. Courts are a possible sports configuration.',
  sourceUrl='https://www.binderholz.com/en-us/mass-timber-solutions/ntu-sports-hall-singapore-republic-of-singapore/',
  referenceUrl='https://www3.ntu.edu.sg/CorpComms2/Documents/2017/04_Apr/TheAtlast_170426_The%20Wave.pdf',
  span=72,arches=7)
 Path('web/ntu.js').write_text('window.maps.ntu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
