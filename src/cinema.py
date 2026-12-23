"""Render the short film using the same camera functions as the browser app."""
import sys,time,base64,subprocess,json
from pathlib import Path
from test import launch,sync_playwright
import imageio_ffmpeg as ff
film=[
 ('xdu','钟塔与礼仪广场','s',1,0,.95,'day',False),
 ('xdu','穿越钟塔连廊','f',1,.036,.482,'day',True),
 ('xdu','远望谷体育馆','f',5,.466,.959,'day',False),
 ('xdu','从东门飞入','f',3,.024,.416,'gold',False),
 ('seu','月牙湾与李文正图书馆','f',3,.016,.392,'day',False),
 ('seu','人文楼的临湖庭院','f',4,.045,.326,'day',False),
 ('seu','九龙湖游泳馆','f',6,.165,.62,'day',False),
 ('seu','雪中的钟山书院','s',5,.01,.85,'gold',True),
 ('nus','大学城 · Town Green','s',14,.012,1,'day',False),
 ('nus','雨季 · 飞向 COM3','f',4,.06,.461,'day',True),
 ('nus','大学文化中心 · Ho Bee Auditorium','f',3,.43,.69,'day',False),
 ('nus','大学城泳池','f',6,.116,.682,'gold',False),
 ('ntu','蜂巢 · The Hive','f',8,.025,.399,'day',False),
 ('ntu','雨中的云南园','s',4,.041,.91,'day',True),
 ('ntu','商学院 · Gaia','f',4,.323,.606,'day',False),
 ('ntu','艺术学院的草坡','f',1,.663,1,'gold',False)]
framesPerSecond=30;perShot=5
def capture(start=0,end=16,draft=False):
 temp=Path('qa/reel');temp.mkdir(exist_ok=True,parents=True)
 path=Path('release/CampusFlight.html').absolute().as_uri()
 w,h=(1280,720) if draft else (1920,1080)
 ffmpeg=ff.get_ffmpeg_exe()
 opts=[ffmpeg,'-nostdin','-loglevel','error','-f','image2pipe','-framerate',str(framesPerSecond),'-vcodec','mjpeg','-i','-','-an','-c:v','libx264','-threads','5','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-color_range','tv','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-preset','fast','-crf','16','-movflags','+faststart','-y']
 rate=framesPerSecond
 n=rate*perShot
 with sync_playwright() as p:
  b=launch(p)
  pg=b.new_page(viewport={'width':w,'height':h})
  pg.context.set_offline(True)
  pg.on('pageerror',lambda e: print('ERROR',e,e.stack,flush=True))
  prev=None
  for j in range(start,end):
   k,title,mode,i,lo,hi,lit,win=film[j];begin=time.time()
   if k!=prev:
    pg.goto('about:blank')
    pg.goto(path+'?q=2#'+k,timeout=90000)
    pg.wait_for_function("window.ready===true && D.k===location.hash.slice(1)",timeout=90000)
    pg.evaluate(Path('cinema.js').read_text(encoding='utf8'))
    prev=k
   proc=None
   if not draft:proc=subprocess.Popen([*opts,str(temp/(f'take-{j:02d}.mp4'))],stdin=subprocess.PIPE)
   try:
    for u in ([26,76,124] if draft else range(n)):
     t=u/(n-1);timing=.72*t+.28*(3*t*t-2*t*t*t)
     data=dict(t=lo+(hi-lo)*timing,seconds=(u+j*n)/rate,index=j,place=title,kind=mode,i=i,light=lit,win=win,progress=t,frame=u,rate=rate,first=u==0 or (draft and u==26),last=u==n-1)
     blob=base64.b64decode(pg.evaluate('d=>exposeFrame(d)',data))
     if u in [26,76,124]:(temp/f'{j:02d}-{u:03d}.jpg').write_bytes(blob)
     if proc:proc.stdin.write(blob)
   finally:
    if proc:
     proc.stdin.close()
     assert proc.wait()==0
   print('Rendered',j,k,title,'in',round(time.time()-begin,2),'s',flush=True)
  b.close()
def assemble():
 temp=Path('qa/reel')
 (temp/'cuts.txt').write_text(''.join(f"file 'take-{j:02d}.mp4'\n" for j in range(len(film))),encoding='ascii')
 subprocess.run([ff.get_ffmpeg_exe(),'-hide_banner','-loglevel','warning','-f','concat','-safe','1','-i',str(temp/'cuts.txt'),'-i',str(temp/'score.wav'),'-map','0:v:0','-map','1:a:0','-c:v','libx264','-crf','20','-preset','medium','-threads','7','-maxrate','13M','-bufsize','16M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-metadata','title=云游校园 · Campus Flight','-metadata','comment=© OpenStreetMap contributors, Mapzen, ESA WorldCover 2021. Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026). See SOURCES.md.','-y','release/CampusFlight.mp4'],check=True)
if __name__=='__main__':
 if '--join' in sys.argv:assemble()
 elif '--draft' in sys.argv:capture(draft=True)
 else:capture(*[int(a) for a in sys.argv[1:]])
