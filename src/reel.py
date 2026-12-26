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
 ("gate","",3.6,"云游校园","从九曲桥出发，去图书馆前走一走。","01   /   东南大学     九龙湖校区","SEU    ·    南京"),
 ("hello","walk=library&avatar=1&player=fei&outfit=noir&tint=3",3.2,"和菲菲打个招呼","十二位角色，十六种穿搭。先向路过的同学挥挥手。","02   /   李文正图书馆南广场","F2    试衣间"),
 ("run","walk=lakeside&avatar=1&player=ku&outfit=varsity&tint=1",3.4,"沿湖跑一程","轻按方向键起步，按住 Shift 加速。","03   /   九龙湖    ·    湖岸步道","Shift    跑步"),
 ("jiao","walk=jiao&avatar=1&player=hong&outfit=noir&tint=7",3,"红墙下的午后","从街角绕到台阶前，抬头看银色的折面。","04   /   九龙湖    ·    焦廷标馆","W A S D    漫步"),
 ("court","game=warriors&leg=1",3.6,"桃园主场","坐在场边看一场五对五。","05   /   九龙湖    ·    模拟比赛","C    切换机位"),
 ("approach","drive=sl63&player=zhan&outfit=varsity&tint=6",3.4,"敞篷出发","沿着南工路穿过校园，随时停车换乘。","06   /   九龙湖    ·    东门","F    上下车"),
 ("chase","drive=suv&season=winter&light=gold&dest=arena",3,"雪落九龙湖","雪天慢行，转过环岛就能看见体育馆。","07   /   九龙湖    ·    冬季日落","K    辅助巡航"),
 ("xdu","#xdu",2.64,"钟塔前的广场","越过扇形看台，从钟塔远眺山脊。","08   /   西安电子科技大学     南校区","XDU    ·    西安"),
 ("ntu","light=gold#ntu",3,"从天井上方飞过","沿着圆塔的轮廓，看看楼群里的空中花园。","09   /   南洋理工大学     云南园校区","NTU    ·    新加坡"),
 ("nus","#nus",3,"午后的大学城","草坪以北，教育资源中心的露台已有同学落座。","10   /   新加坡国立大学     肯特岗校区","NUS    ·    新加坡"),
 ("song","walk=music#nus",3.14,"草坪上的弹唱","听一会儿吉他，和弹唱社的同学聊聊。","11   /   大学城    ·    Town Green","X    互动"),
 ("read","walk=read#nus",3.14,"长椅读书会","翻过一页，听听这本书里的故事。","12   /   大学城    ·    草坪边的长椅","X    互动"),
 ("entry","walk=e4&avatar=1&player=ning&outfit=denim&tint=1#nus",3.5,"走进 Engineering 4","沿庭院小径直行，进门厅后可以乘电梯。","13   /   工学院    ·    E4","X    互动"),
 ("lift","walk=e4&avatar=1&player=ning&outfit=denim&tint=1#nus",4.05,"下一站，七层","电梯上行，出门沿走廊直走。","14   /   E4    ·    游戏内楼层导览","01    →    07"),
 ("corridor","walk=e40706&avatar=1&player=ning&outfit=denim&tint=1#nus",3.9,"到了，E4-07-06","走到门前，推门进去看看。","15   /   E4    ·    七层走廊","室内为游戏创作"),
 ("desk","walk=office&avatar=1&player=ning&outfit=denim&tint=1#nus",3.59,"窗边的工位","坐下办公，或在窗边放下卷帘。","16   /   E4    ·    办公室","C    切换视角"),
 ("last","light=gold#seu",3.82,"下一站，你来选","选个角色，去四座校园自由探索。","17   /   云游校园    ·    九龙湖","CAMPUS FLIGHT")
]
temp=Path('qa/trailer-district')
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
    url=web+'?q=2&'+q+('' if '#' in q else '#seu')
    print('Begin',name,flush=True)
    tab.goto(url)
    tab.wait_for_function('window.ready&&window.StreetLife?.active&&!loading')
    tab.wait_for_timeout(310)
    tab.evaluate(src,params)
    n=params['total'];checks=[int(n*x) for x in (.096,.48,.874)]
    proc=None
    if not preview:
     args=[exe,'-nostdin','-loglevel','error','-f','image2pipe','-vcodec','mjpeg','-framerate',str(rate),'-i','-','-an','-c:v','libx264','-preset','fast','-threads','5','-crf','16','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-y',str(temp/(name+'.mp4'))]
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
 filenames=[temp/(t[0]+'.mp4') for t in takes]
 assert all(f.stat().st_size>20480 for f in filenames)
 playlist=temp/'order.txt';playlist.write_text(''.join("file '"+f.name+"'\n" for f in filenames),encoding='ascii')
 out=Path('release/CampusFlight.mp4')
 cmd=[ff.get_ffmpeg_exe(),'-loglevel','error','-f','concat','-safe','1','-i',str(playlist),'-map','0:v:0','-an','-c:v','libx264','-preset','slow','-b:v','1580k','-maxrate','3350k','-bufsize','5120k','-threads','7','-pix_fmt','yuv420p','-passlogfile',str(temp/'pass'),'-y']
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
