"""Rebuild a silent gameplay reel from the current offline player.

python reel.py --preview                 # three frames per shot
python reel.py [--shots gate,dash,...]   # render all or selected clips
python reel.py --join                    # H.264 MP4 for downloads and Pages
"""
import argparse,base64,json,subprocess,time,shutil,sys
from pathlib import Path
from test import launch,sync_playwright
import imageio_ffmpeg as ff

rate=30
takes=[
 ("gate","",86/rate,"云游校园","从九曲桥出发，先去图书馆。","01    /    东南大学  /  九龙湖","SEU    南京"),
 ("hello","walk=library&avatar=1&player=fei&outfit=noir&tint=3",75/rate,"桥边见","选好角色和穿搭，和同学打个招呼。","02    /    李文正图书馆  /  南广场","F2    试衣间"),
 ("run","walk=lakeside&avatar=1&player=ku&outfit=varsity&tint=1",74/rate,"沿湖跑一程","轻按方向键起步，按住 Shift 加速。","03    /    九龙湖  /  湖岸步道","Shift    跑步"),
 ("approach","drive=sl63&player=zhan&outfit=varsity&tint=6",78/rate,"敞篷出发","沿着南工路开，随时停车换乘。","04    /    九龙湖  /  东门","F    上下车"),
 ("south","light=gold",70/rate,"从南门看向校内","越过门廊，沿中轴飞向双塔。","05    /    九龙湖  /  南门","W A S D    飞行"),
 ("xdu","#xdu",77/rate,"钟塔下的广场","越过扇形看台，远望山脊。","06    /    西安电子科技大学  /  南校区","XDU    西安"),
 ("museum","#xdu",76/rate,"看檐下的光","沿着铜色外墙，绕到博物馆入口。","07    /    南校区  /  博物馆","XDU    西安"),
 ("heritage","#ntu",80/rate,"树影下的红瓦","穿过云南园，走到华裔馆前。","08    /    南洋理工大学  /  云南园","NTU    新加坡"),
 ("hive","#ntu",77/rate,"在圆塔间穿行","到中庭乘电梯，看看楼上的教室。","09    /    学习中心  /  The Hive","NTU    新加坡"),
 ("lawn","light=gold#ntu",73/rate,"屋顶也有草坪","从斜坡向下望，水庭里有一排踏石。","10    /    艺术、设计与媒体学院  /  ADM","NTU    新加坡"),
 ("green","#nus",82/rate,"午后的大学城","穿过草坪，去教育资源中心。","11    /    新加坡国立大学  /  肯特岗","NUS    新加坡"),
 ("reading","walk=erccafe#nus",74/rate,"课间喝一杯","到咖啡柜台旁，找个空位坐下。","12    /    教育资源中心  /  ERC","X    互动"),
 ("arts","#nus",73/rate,"树梢上的蓝玻璃","登上坡道，从架空层走向文社学院。","13    /    文社学院  /  AS8","NUS    新加坡"),
 ("com3","#nus",72/rate,"沿着弧形连桥","楼下是庭院，楼上通往屋顶花园。","14    /    计算机学院  /  COM3","NUS    新加坡"),
 ("com1","walk=cblook#nus",85/rate,"窗边还有空位","下楼自习，或去编程机房。","15    /    计算机学院  /  COM1","X    入座"),
 ("biz","#nus",76/rate,"穿过白色斜柱","门厅里可以看到商学院的展墙。","16    /    商学院  /  Mochtar Riady Building","NUS    新加坡"),
 ("entry","walk=e4&avatar=1&player=ning&outfit=denim&tint=1#nus",96/rate,"走进 Engineering 4","穿过庭院，到门厅乘电梯。","17    /    工学院  /  E4","X    互动"),
 ("lift","walk=e4&avatar=1&player=ning&outfit=denim&tint=1#nus",100/rate,"下一站，七层","出电梯，沿着走廊直行。","18    /    E4  /  游戏楼层导览","04    →    07"),
 ("corridor","walk=e40706&avatar=1&player=ning&outfit=denim&tint=1#nus",108/rate,"到了，E4-07-06","走到门前，推门进去看看。","19    /    E4  /  七层走廊","室内为游戏创作"),
 ("desk","walk=office&avatar=1&player=ning&outfit=denim&tint=1#nus",77/rate,"窗边的工位","坐下办公，或在窗边放下卷帘。","20    /    E4  /  七层办公室","C    切换视角"),
 ("last","light=gold#seu",97/rate,"下一站，你来选","到四座校园，自由探索。","21    /    云游校园  /  九龙湖","CAMPUS FLIGHT")
]
temp=Path('qa/trailer-kent')
def shot_path(name):
 # COM1 and COM3 are reserved filenames on some Windows configurations.
 return temp/(('shot-' if name in ('com1','com3') else '')+name+'.mp4')
def capture(choices,preview):
 temp.mkdir(parents=True,exist_ok=True)
 web=Path('release/CampusFlight.html').resolve().as_uri()
 src=Path('reel.js').read_text(encoding='utf8')
 exe=ff.get_ffmpeg_exe()
 w,h=(1024,576) if preview else (1920,1080)
 errors=[]
 def onerror(e):
  errors.append(str(e));print('Error',str(e)[:240],flush=True)
 with sync_playwright() as pl:
  b=launch(pl)
  try:
   for name,q,sec,title,tip,place,mark in takes:
    if choices and name not in choices:continue
    start=time.time()
    params=dict(id=name,rate=rate,total=round(sec*rate),title=title,tip=tip,place=place,mark=mark)
    tab=b.new_page(viewport=dict(width=w,height=h));tab.context.set_offline(True)
    tab.on('pageerror',onerror)
    tab.on('console',lambda msg:onerror(msg.text) if msg.type=='error' else None)
    tab.set_default_timeout(145000)
    url=web+'?q=2&'+('' if 'avatar='in q or 'drive='in q else 'avatar=0&')+q+('' if '#' in q else '#seu')
    print('Begin',name,flush=True)
    tab.goto(url)
    tab.wait_for_function('window.ready&&window.StreetLife?.active&&!loading')
    tab.wait_for_timeout(310)
    tab.evaluate(src,params)
    n=params['total'];checks=[int(n*x) for x in (.096,.48,.874)]
    proc=None
    if not preview:
     args=[exe,'-nostdin','-loglevel','error','-f','image2pipe','-vcodec','mjpeg','-framerate',str(rate),'-i','-','-an','-c:v','libx264','-preset','fast','-threads','5','-crf','16','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-y',str(shot_path(name))]
     proc=subprocess.Popen(args,stdin=subprocess.PIPE)
    try:
     for f in (checks if preview else range(n)):
      r=tab.evaluate("o=>window.take(o.f,o.m)",dict(f=f,m='both' if f in checks else 'frame'))
      jpg=base64.b64decode(r['data'])
      if f in checks:
       sub=temp/('draft' if preview else 'frames');sub.mkdir(exist_ok=True)
       (sub/(name+str(checks.index(f))+'.jpg')).write_bytes(jpg)
       (sub/(name+'-raw'+str(checks.index(f))+'.jpg')).write_bytes(base64.b64decode(r['preview']))
      if proc:proc.stdin.write(jpg)
     print('Done',name,round(time.time()-start,1),r['stat'],flush=True)
     if errors:raise RuntimeError(errors[0][:360])
    except Exception as e:
     print('Bad shot',name,str(e)[:440],flush=True)
     raise
    finally:
     if proc:
      proc.stdin.close()
      if proc.wait()!=0:raise RuntimeError('ffmpeg')
     tab.close()
  finally:b.close()
def join():
 filenames=[shot_path(t[0]) for t in takes]
 assert all(f.stat().st_size>20480 for f in filenames)
 playlist=temp/'order.txt';playlist.write_text(''.join("file '"+f.name+"'\n" for f in filenames),encoding='ascii')
 out=Path('release/CampusFlight.mp4')
 cmd=[ff.get_ffmpeg_exe(),'-loglevel','error','-f','concat','-safe','1','-i',str(playlist),'-map','0:v:0','-an','-c:v','libx264','-preset','veryslow','-b:v','854k','-maxrate','2180k','-bufsize','3590k','-vf','scale=1280:720:flags=lanczos','-threads','7','-pix_fmt','yuv420p','-passlogfile',str(temp/'pass'),'-y']
 assert sum(round(t[2]*rate)for t in takes)==1706
 # Allocate more bits to running, traffic and orbiting shots. The two-pass
 # output includes only gameplay frames and their title cards.
 subprocess.run(cmd+['-pass','1','-f','null','-'],check=True)
 cmd+=['-pass','2','-movflags','+faststart','-metadata','title=云游校园 · 四校漫游与 E4','-metadata','comment=© OpenStreetMap contributors, Mapzen, ESA WorldCover 2021. Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026). See SOURCES.md and STREET-ASSETS.md.','-y',str(out)]
 subprocess.run(cmd,check=True)
 print('Silent reel',out.stat().st_size,flush=True)
if __name__=='__main__':
 ap=argparse.ArgumentParser()
 ap.add_argument('--preview',action='store_true');ap.add_argument('--join',action='store_true');ap.add_argument('--shots',default='')
 a=ap.parse_args()
 if a.join:join()
 else:capture(set(a.shots.split(',')) if a.shots else None,a.preview)
