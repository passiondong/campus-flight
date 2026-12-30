"""Render the five campus car selectors with the offline WebGL player.
Run after the player build. Camera framing is shared across weather modes.
The size target is a soft per-image cap so detail survives busy tree lines.
"""
from pathlib import Path
import sys,base64,time
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parent))
from test import launch,sync_playwright
camera={
 'seu':[4.6,1.43,4.27,1.12,.31,43,.19],
 'xdu':[3.82,.87,5.87,.85,.68,41,.20],
 'nwpu':[-4.18,1.17,5.393,.891,.49,40,.197],
 'nus':[3.82,1.02,5.87,.98,.68,41,.20],
 'ntu':[-3.84,1.14,-6.71,.87,-.47,37,.20]
}
models=['sl63','sedan','sport','suv']
capture="""([s,t,[x,y,z,h,b,f,delta],limit])=>{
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
 const ctx=window.cover2D;
 ctx.drawImage(renderer.domElement,0,0,ctx.canvas.width,ctx.canvas.height);
 const pack=q=>ctx.canvas.toDataURL('image/webp',q).split(',')[1];
 let lo=.48,hi=.852,blob=pack(hi);
 if(blob.length*.75>limit){
  for(let i=0;i<5;i++){
   const q=(lo+hi)*.5;
   const data=pack(q);
   if(data.length*.75>limit)hi=q;
   else lo=q
  }
  blob=pack(lo)
 }
 return blob
}"""
def run(keys,dest=None):
 dest=Path(dest or here.parents[1]/'docs/gallery/garage');dest.mkdir(parents=True,exist_ok=True)
 errors=[];small='sample'in keys
 with sync_playwright() as pw:
  b=launch(pw)
  try:
   for school,framing in camera.items():
    if set(keys)&set(camera) and school not in keys:continue
    start=time.monotonic()
    page=b.new_page(viewport={'width':2048,'height':1024})
    page.context.set_offline(True)
    page.on('pageerror',lambda e:errors.append(str(e)[:200]))
    page.on('console',lambda m:errors.append(m.text[:235])if m.type=='error'else None)
    page.goto((here.parent/'release/CampusFlight.html').as_uri()+'?q=2&drive=sl63#'+school)
    page.wait_for_function('window.ready && Journey.ready && Journey.driving && !loading',timeout=120000)
    page.wait_for_timeout(475)
    page.evaluate("""()=>{window.ready=false;window.cover2D=canvas(1456,728);cover2D.imageSmoothingQuality='high'}""")
    for model in models:
     if set(keys)&set(models) and model not in keys:continue
     if model!='sl63':
      page.evaluate("""async type=>{
       await Journey.start(type,Journey.baseSlot(Motor.profiles[type]));
       if(Journey.selected!==type||!Journey.driving)throw Error('Could not select '+type)
      }""",model)
     for climate in (['summer']if small else ['summer','rain','winter']):
      for light in (['day','night']if small else ['day','gold','night']):
       blob=page.evaluate(capture,[climate,light,framing,74320 if model=='sl63'else 70320])
       out=dest/f'{school}-{model}-{climate}-{light}.webp'
       out.write_bytes(base64.b64decode(blob))
       assert out.stat().st_size>9500,out
     print(school,model,round(time.monotonic()-start,1),errors[:2],flush=True)
     assert not errors,errors[:2]
    page.close()
  finally:b.close()
if __name__=='__main__':run(sys.argv[1:])
