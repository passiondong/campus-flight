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
 ('gate','',3.67,'云游校园','从东门出发，沿着九龙湖走一圈。','01   /   东南大学     九龙湖校区','SEU   ·   南京'),
 ('approach','drive=sedan',3.4,'南工路上的第一程','从方向盘到轮胎，每次转弯都由你控制。','02   /   东门      南工路','W A S D    驾驶'),
 ('hello','drive=sedan&ride=shuttle',2.84,'去体育馆吗？','女篮队员纪遥要去打她的第一场首发。','03   /   九龙湖顺风车','X    交谈'),
 ('board','drive=sedan&ride=shuttle',4.3,'刚好顺路','四位乘客，四段可以连起来的校园故事。','04   /   九龙湖顺风车','J    接送记录'),
 ('dash','drive=sedan&camera=cockpit&dest=arena',3.86,'坐进驾驶位','看导航，留意后视镜。前面就是环岛。','05   /   东门      体育馆方向','C    切换视角'),
 ('chase','drive=suv&season=winter&light=gold&dest=arena',3.28,'雪落九龙湖','沿着路标驶向球场。','06   /   冬季      日落','K    辅助巡航'),
 ('ball','visit=hoops&avatar=1&player=maya',3.96,'罚球线前','按住蓄力，松手投篮。','07   /   九龙湖体育馆','R    慢动作回放'),
 ('swim','visit=lane&avatar=1',3.35,'第五泳道','游过五十米，试着刷新个人纪录。','08   /   九龙湖游泳馆','Shift    冲刺'),
 ('lunch','visit=lunch&avatar=1&player=ye',3.28,'六号桌的午餐','找师傅点餐，再把餐盘端到窗边。','09   /   梅园食堂','X    就餐'),
 ('cycle','ride=bike&avatar=1&player=lin',3.18,'换一辆自行车','沿树荫下的步道慢慢骑。','10   /   东门      南工路','Y    借还单车'),
 ('library','visit=north&avatar=1',3.55,'迟到的影集','穿过北门，把林夏的影集送回借还机。','11   /   李文正图书馆','J    借阅卡'),
 ('rain','drive=sedan&dest=library&camera=cockpit&season=rain&light=night',3.46,'夜色与阵雨','打开车灯，雨刷会自动工作。','12   /   南工路      夜行','U    调节雨刷'),
 ('xdu','#xdu',3.47,'钟塔前的广场','拉远镜头，让广场两侧的树列一起入画。','13   /   西安电子科技大学      南校区','XDU   ·   西安'),
 ('nus','#nus',3.37,'大学城的绿地','在肯特岗起伏的山坡上寻找新的取景点。','14   /   新加坡国立大学      肯特岗校区','NUS   ·   新加坡'),
 ('ntu','light=gold#ntu',3.51,'从天井上方飞过','暮色落在南大的圆塔之间。','15   /   南洋理工大学      云南园校区','NTU   ·   新加坡'),
 ('last','drive=sport&light=gold&dest=arena',4.46,'下一站，你来选','四座校园，十二个取景点。打开网页，自由探索。','16   /   云游校园      九龙湖','Z    校园采风册')
]
temp=Path('qa/trailer')
def capture(choices,preview):
 temp.mkdir(parents=True,exist_ok=True)
 web=Path('release/CampusFlight.html').resolve().as_uri()
 src=Path('reel.js').read_text(encoding='utf8')
 exe=ff.get_ffmpeg_exe()
 w,h=(1280,720) if preview else (1920,1080)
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
     if not preview:raise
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
 cmd=[ff.get_ffmpeg_exe(),'-loglevel','error','-f','concat','-safe','1','-i',str(playlist),'-map','0:v:0','-an','-c:v','libx264','-preset','medium','-crf','20','-maxrate','3100k','-bufsize','5100k','-threads','6','-pix_fmt','yuv420p','-movflags','+faststart','-metadata','title=云游校园 · 九龙湖','-metadata','comment=© OpenStreetMap contributors, Mapzen, ESA WorldCover 2021. Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026). See SOURCES.md and STREET-ASSETS.md.','-y',str(out)]
 subprocess.run(cmd,check=True)
 print('Silent reel',out.stat().st_size,flush=True)
if __name__=='__main__':
 ap=argparse.ArgumentParser()
 ap.add_argument('--preview',action='store_true');ap.add_argument('--join',action='store_true');ap.add_argument('--shots',default='')
 a=ap.parse_args()
 if a.join:join()
 else:capture(set(a.shots.split(',')) if a.shots else None,a.preview)
