"""Cross-check Jiulonghu buildings using university and construction project pages.
Fields on each record distinguish known storeys, stated maximum height, and estimates.
"""
from check import *
from collections import Counter
edu='https://jbjsc.seu.edu.cn/'
tao=edu+'2017/0920/c18724a198638/page.htm'
civil='https://xxgk.seu.edu.cn/2015/0104/c10804a114263/page.htm'
lan='https://www.sbc-mcc.com/mtzx/xmdt/202507/t20250729_296751.html'
humanities=edu+'2026/0616/c18724a571843/page.htm'
canteen=edu+'2017/0920/c18724a198637/page.htm'
def update():
 d=read('seu');lookup={b['id']:b for b in d['b']}
 def official(bid,h,l,source,docurl,method):
  lookup[bid].update(h=h,l=l,s=source,sourceUrl=docurl,method=method)
 official(1056927538,87,18,5,humanities,'SEU completed projects, maximum of the stepped main tower')
 lookup[1056927538].update(n='人文社科综合楼',alias='人文社科科研楼 文科综合楼 文科新大楼 新大楼 Humanities')
 official(1056927550,60.8,18,4,lan,'Lan Yuan, 5 buildings. Published maximum 18 storeys, height inferred.')
 lookup[1056927550].update(zh='兰园宿舍组团 · 五栋',alias='兰园 学生公寓 Lan Yuan',planNote='Approximate five-block massing within one mapped envelope. Number of storeys refers to the tallest tower.')
 official(549677715,68.5,16,4,civil,'SEU north/south towers (16/14 storeys), lower 3-storey wing. Maximum height inferred.')
 lookup[549677715].update(zh='土木学院与交通学院',alias='土木交通学院 土木楼 交通楼 交通大楼 交通学院大楼 土木学院大楼 Civil Engineering Transportation',planNote='16-storey north and 14-storey south blocks, joined by a 3-storey gallery. Heights inferred.')
 lookup[549677715]['alias']+=' 中南楼 土木交通科研楼'
 official(1056927537,52.5,13,4,'https://seuef.seu.edu.cn/2021/0330/c22221a366808/page.htm','SEU 13-storey research tower and 4-storey podium. Height inferred.')
 lookup[1056927537].update(alias='生医楼 生医工大楼 生物科学与医学工程学院 生医学院 Biomedical Engineering')
 lookup[1056927536].update(alias='信息电子科研综合楼 信息楼 信息科学与工程学院 电子科学与工程学院 集成电路学院 电子信息楼')
 lookup[1056927534].update(alias='能源与环境学院 科远楼 能环楼 能环教学科研楼 能源楼',zh='科远楼 · 能环科研综合楼')
 for bid in [300162243,300162244]:
  lookup[bid].update(h=5.65,sourceUrl=edu+'2014/0325/c18724a202519/page.htm',method='Jiulonghu east entrance, approximate two side pavilions',alias='东大门 东门')
 official(630686661,11,2,5,'https://www.sohu.com/a/139934890_697085','Two storeys confirmed by SEU, height from 2017 campus report')
 official(1056927536,55.8,14,5,'https://radio.seu.edu.cn/2019/0130/c1589a262700/page.htm','SEU building height, 14-storey main buildings. Parapet 59.39 m.')
 official(1056927534,57,14,5,'https://power.seu.edu.cn/2020/1021/c9515a350637/page.htm','SEU 14/9 storeys and western podium of 3 storeys, official maximum height')
 for bid in (1056927515,1056927516,1056927517,1056927518):
  b=lookup[bid]
  official(bid,20.25,6,5,tao,'SEU Taoyuan 9–10 dormitories, official project height. Mapping to these wings is inferred.')
  b.update(n='桃园9–10舍 · '+{1056927515:'北一楼段',1056927516:'北二楼段',1056927517:'南一楼段',1056927518:'南二楼段'}[bid],k='res',alias='桃园9舍 桃园10舍 桃园九舍 桃园十舍 桃园九十舍')
 lookup[300020024].update(alias='圆形报告厅 大学生活动中心 焦厅 焦馆',zh='焦廷标馆 · 大学生活动中心')
 lookup[300020030].update(alias='焦廷标馆 大学生活动中心',zh='焦廷标馆西侧椭圆厅')
 lookup[300020023].update(alias='焦廷标馆 圆形报告厅')
 # This southwest dormitory parcel has two buildings labelled Taoyuan 4C.
 # The one in the Meiyuan group is shown with its inferred group name.
 lookup[630141871].update(n='梅园4C',zh='梅园 4 舍 · 据位置推定',mapName='桃园4C')
 for b in d['b']:
  if b['n'].startswith('教学楼') and b['n'][-1] in '12345678':
   c='一二三四五六七八'[int(b['n'][-1])-1]
   b.update(alias='教'+c+' 教'+b['n'][-1]+' 第'+c+'教学楼')
 print(Counter(b['s'] for b in d['b'] if b['i']))
 Path('web/seu.js').write_text('window.maps.seu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
