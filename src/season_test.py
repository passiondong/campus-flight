"""Exercise seasons and campus changes repeatedly without reloading the browser."""
from test import *
import json,base64,io,sys
from PIL import Image,ImageStat
def inspect_seasons(root):
 result={};errors=[]
 with sync_playwright() as p:
  b=launch(p)
  try:
   g=b.new_page(viewport={'width':1280,'height':800})
   g.context.set_offline(True)
   g.on('pageerror',lambda e:errors.append(str(e)))
   g.goto((root/'CampusFlight.html').absolute().as_uri()+'?q=2#xdu',timeout=60000)
   g.wait_for_function("window.ready",timeout=60000)
   for j in range(2):
    for k in ['xdu','seu','nus','ntu']:
     if g.evaluate('D.k')!=k:g.evaluate('k=>load(k)',k)
     g.wait_for_function("window.ready&&D.k===location.hash.slice(1)",timeout=30000)
     g.evaluate("""()=>{manual();goto(cameraAtStop(school.poi[0],.22),0);step(0);visibility(true)}""")
     levels=[]
     for id_,light,white in [('summer','day',False),('winter','day',False),('winter','gold',True),('summer','night',False)]:
      g.locator('#'+id_).click()
      info=g.evaluate("""([light,white])=>{
       lights=light;snowOverride=white;weather();step(0);visibility(true);trackSun(true);
       reflectWater(performance.now(),true);drawScene();
       return {weather:[winter,tropic,snowOverride,lights],error:renderer.getContext().getError(),
        families:renderer.info.memory.geometries,textures:renderer.info.memory.textures,
        raw:renderer.domElement.toDataURL('image/jpeg',.92).split(',')[1]}
      }""",[light,white])
      data=base64.b64decode(info.pop('raw'))
      assert info['weather']==[id_=='winter',k in ['ntu','nus'],white,light] and info['error']==0,info
      im=Image.open(io.BytesIO(data))
      stats=ImageStat.Stat(im)
      info['average_rgb']=[round(v,2) for v in stats.mean]
      assert max(stats.stddev)>6
      if not j:Path('qa/weather-'+k+'-'+id_+'-'+light+'.jpg').write_bytes(data)
      levels.append(info)
     print(j,k,[(x['families'],x['textures']) for x in levels],flush=True)
     result[k+'-'+str(j)]=levels
     assert levels[0]['average_rgb']!=levels[1]['average_rgb']
   assert not errors,errors
   Path('qa/weather.json').write_text(json.dumps(result,indent=1),encoding='utf8')
  finally:b.close()
if __name__=='__main__':inspect_seasons(Path(sys.argv[1] if sys.argv[1:] else 'release'))
