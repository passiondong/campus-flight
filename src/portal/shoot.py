"""Capture the optional offline car and weather previews. Run from src/."""
from pathlib import Path
import sys,base64,time
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parent))
from test import launch,sync_playwright
camera={
 'seu':[4.6,1.43,4.27,1.12,.31,43,.19],
 'xdu':[3.82,.87,5.87,.85,.68,41,.20],
 'nus':[3.82,1.02,5.87,.98,.68,41,.20],
 'ntu':[-3.84,1.14,-6.71,.87,-.47,37,.20]
}
def run(keys):
 dest=Path('qa/garage'); dest.mkdir(parents=True,exist_ok=True)
 errors=[]
 with sync_playwright() as pw:
  b=launch(pw)
  try:
   for school,framing in camera.items():
    if set(keys)&set(camera) and school not in keys:continue
    models=['sl63','sedan','sport','suv']
    for model in models:
     if set(keys)&set(models) and model not in keys:continue
     start=time.monotonic()
     page=b.new_page(viewport={'width':2048,'height':1024})
     page.context.set_offline(True)
     page.on('pageerror',lambda e:errors.append(str(e)[:200]))
     page.goto(Path('release/CampusFlight.html').resolve().as_uri()+'?q=2&drive='+model+'#'+school)
     page.wait_for_function('window.ready && Journey.ready && Journey.driving && !loading',timeout=120000)
     page.wait_for_timeout(360)
     page.evaluate("""()=>{window.ready=false;window.cover2D=canvas(1728,864);cover2D.imageSmoothingQuality='high'}""")
     for climate in ['summer','rain','winter']:
      for light in ['day','gold','night']:
       blob=page.evaluate("""([s,t,[x,y,z,h,b,f,delta]])=>{
        lights=t;shower=s==='rain';winter=s==='winter';snowOverride=false;
        weather();StreetFX.refresh();Journey.wantLamps=t!=='day'||winter||shower;
        Journey.updateDisplay(.05);
        const group=Journey.display.root;
        const from=group.localToWorld(new V(x,y,z)),to=group.localToWorld(new V(0,h,b));
        camera.position.copy(from);camera.fov=f;camera.lookAt(to);camera.near=.048;
        camera.setViewOffset(innerWidth,innerHeight,-innerWidth*delta,0,innerWidth,innerHeight);
        camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
        sky.position.copy(from);visibility(true);trackSun(true);followTraces();
        Journey.onFrame(.034);
        for(const p of StreetLife.people)if(p.rig&&p.walker&&Math.hypot(p.x-from.x,p.z-from.z)<2.76)p.rig.root.visible=false;
        reflectWater(performance.now(),true);drawScene();
        const gl=renderer.getContext().getError();if(gl)throw Error('WebGL '+gl);
        cover2D.drawImage(renderer.domElement,0,0,1728,864);
        return cover2D.canvas.toDataURL('image/webp',.765).split(',')[1]
       }""",[climate,light,framing])
       out=dest/f'{school}-{model}-{climate}-{light}.webp'
       out.write_bytes(base64.b64decode(blob))
       assert out.stat().st_size>12000,out
     print(school,model,round(time.monotonic()-start,1),errors[:2],flush=True)
     page.close()
     assert not errors,errors[:2]
  finally:b.close()
if __name__=='__main__':run(sys.argv[1:])
