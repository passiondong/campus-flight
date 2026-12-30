"""Rebuild a silent gameplay reel from the current offline player.

python reel.py --preview                 # three frames per shot
python reel.py [--shots changan,sail,...]   # render all or selected clips
python reel.py --join                    # H.264 MP4 for downloads and Pages
"""
import argparse,base64,json,subprocess,time,shutil,sys
from pathlib import Path
from test import launch,sync_playwright
import imageio_ffmpeg as ff

rate=30
takes=[
 ("changan","#nwpu",92/rate,"云游校园","从长安校区东门出发，秦岭就在校园身后。","01    /    西北工业大学  /  东祥路校门","NWPU    西安"),
 ("sail","light=gold#nwpu",85/rate,"启真湖上的风帆","绕过湖心喷泉，从南侧走进图书馆。","02    /    长安校区  /  启真湖","NWPU    西安"),
 ("atrium","walk=nwstairs&avatar=1&player=lin&outfit=tennis&tint=0#nwpu",89/rate,"上楼找个靠窗的座位","走上扶梯，松开方向键随梯上行。","03    /    长安校区  /  图书馆","W    前进"),
 ("waterline","#nwpu",82/rate,"湖面上的黑天鹅","木栈台上有长椅，可以坐下来看看水面。","04    /    长安校区  /  启翔湖","X    互动"),
 ("xdu","#xdu",86/rate,"钟塔下的广场","越过扇形看台，远望山脊。","05    /    西安电子科技大学  /  南校区","XDU    西安"),
 ("museum","light=gold#xdu",74/rate,"檐下的光","沿着铜色外墙，绕到博物馆入口。","06    /    南校区  /  博物馆","XDU    西安"),
 ("gate","#seu",77/rate,"沿着九曲桥","跟着波纹铺地，去湖对岸。","07    /    东南大学  /  九龙湖","SEU    南京"),
 ("run","walk=lakeside&avatar=1&player=jay&outfit=varsity&tint=1#seu",84/rate,"沿湖跑一程","轻按方向键起步，按住 Shift 加速。","08    /    九龙湖  /  湖岸步道","Shift    跑步"),
 ("approach","drive=sl63&player=ning&outfit=denim&tint=6#seu",91/rate,"敞篷出发","沿着南工路开，随时停车换乘。","09    /    九龙湖  /  东门","F    上下车"),
 ("valley","light=night#seu",78/rate,"天黑以后","穿过连桥，在镜池前看灯光亮起。","10    /    江宁无线谷  /  紫金山实验室","SEU    南京"),
 ("heritage","#ntu",82/rate,"树影下的红瓦","穿过云南园，走到华裔馆前。","11    /    南洋理工大学  /  云南园","NTU    新加坡"),
 ("hive","#ntu",79/rate,"在圆塔间穿行","到中庭乘电梯，看看楼上的教室。","12    /    学习中心  /  The Hive","NTU    新加坡"),
 ("gaia","light=gold#ntu",80/rate,"木格栅下的长廊","穿过连廊，找一张临窗的自习桌。","13    /    商学院  /  Gaia","NTU    新加坡"),
 ("green","#nus",82/rate,"午后的大学城","穿过草坪，去教育资源中心。","14    /    新加坡国立大学  /  肯特岗","NUS    新加坡"),
 ("lunch","walk=flavours#nus",78/rate,"课间吃点东西","挑一份午餐，找个空位坐下。","15    /    李棕中心  /  Flavours","X    互动"),
 ("entry","walk=e4&avatar=1&player=ning&outfit=denim&tint=1#nus",96/rate,"走进 Engineering 4","穿过庭院，到门厅乘电梯。","16    /    工学院  /  E4","X    互动"),
 ("lift","walk=e4&avatar=1&player=ning&outfit=denim&tint=1#nus",100/rate,"下一站，七层","出电梯，沿着走廊直行。","17    /    E4  /  游戏楼层导览","04    →    07"),
 ("corridor","walk=e40706&avatar=1&player=ning&outfit=denim&tint=1#nus",108/rate,"到了，E4-07-06","走到门前，推门进去看看。","18    /    E4  /  七层走廊","室内为游戏创作"),
 ("desk","walk=office&avatar=1&player=ning&outfit=denim&tint=1#nus",77/rate,"窗边的工位","坐下办公，或在窗边放下卷帘。","19    /    E4  /  七层办公室","C    切换视角"),
 ("last","light=gold#seu",86/rate,"下一站，你来选","五座校园，步行、驾车或自由飞行。","20    /    云游校园  /  九龙湖","CAMPUS FLIGHT"),
]
temp=Path('qa/trailer-five')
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
  b=launch(pl,['--enable-unsafe-swiftshader'])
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
 cmd=[ff.get_ffmpeg_exe(),'-loglevel','error','-f','concat','-safe','1','-i',str(playlist),'-map','0:v:0','-an','-c:v','libx264','-preset','veryslow','-b:v','1006k','-maxrate','2180k','-bufsize','3590k','-vf','scale=1280:720:flags=lanczos','-threads','7','-pix_fmt','yuv420p','-passlogfile',str(temp/'pass'),'-y']
 assert sum(round(t[2]*rate)for t in takes)==1706
 # Allocate more bits to running, traffic and orbiting shots. The two-pass
 # output includes only gameplay frames and their title cards.
 subprocess.run(cmd+['-pass','1','-f','null','-'],check=True)
 cmd+=['-pass','2','-movflags','+faststart','-metadata','title=云游校园 · 五校漫游与 E4','-metadata','comment=© OpenStreetMap contributors and Overture Maps contributors / ODbL, Mapzen, ESA WorldCover 2021. Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026). See SOURCES.md and STREET-ASSETS.md.','-y',str(out)]
 subprocess.run(cmd,check=True)
 print('Silent reel',out.stat().st_size,flush=True)
if __name__=='__main__':
 ap=argparse.ArgumentParser()
 ap.add_argument('--preview',action='store_true');ap.add_argument('--join',action='store_true');ap.add_argument('--shots',default='')
 a=ap.parse_args()
 if a.join:join()
 else:capture(set(a.shots.split(',')) if a.shots else None,a.preview)
