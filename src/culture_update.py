"""Sources for the Kent Ridge cultural precinct and UHall."""
from check import *
def update():
 d=read('nus')
 for b in d['b']:
  if b['id']==54583930:
   b.update(zh='大学文化中心',alias='University Cultural Centre UCC Ho Bee Auditorium Hall 礼堂 大礼堂 音乐厅 剧场 NUS Museum 国大博物馆 何美礼堂',
    h=22.3,s=4,stageHeight=11.5,stageWidth=15.9,performanceArea=[14,13.4],places=[913,329,365],
    method='3 levels in OSM. Main volume from relative scale of stage and gallery levels. Stage house and lower annexes have separate estimated heights. Seating is schematic.',
    sourceUrl='https://uci.nus.edu.sg/wp-content/uploads/2026/01/Rate-sheet_UCC-HBA-n-Tech-Specs.pdf',
    referenceUrl='https://viracon.com/project/cultural-centre-national-university-of-singapore-nus/')
  if b['id']==111973157:
   b.update(zh='杨秀桃音乐学院',alias='YST Conservatory of Music 杨秀桃音乐学院 YSTCM 音乐厅',
    h=22.8,s=4,method='Approximate height and cladding inferred from the Morrow project gallery and published architectural site plan.',
    sourceUrl='https://morrow.sg/yong-siew-toh-conservatory-of-music/')
  if b['id'] in (140087580,140087584):
   b.update(referenceUrl='https://crisp.nus.edu.sg/monthly_scenes/Calendar/2016/coverpage.html',
    method='OSM 5 levels. 7 levels overall in the 2007 yearbook. Height above the upper ground datum, excluding the circular roof tower. Tower position estimated.')
 Path('web/nus.js').write_text('window.maps.nus='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
