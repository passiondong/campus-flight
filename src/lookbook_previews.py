"""Build the portal wardrobe from the actual game models.

Run python lookbook_previews.py in src after building the offline player.
Useful options include --players ye kai --tints 0 3 --out qa/looks
Each sheet contains four complete looks. The portal requests two per collection.
"""
from pathlib import Path
from test import launch,sync_playwright
import argparse,base64
setup="""()=>{
  window.ready=false;
  const scene=new T.Scene(),renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  const camera=new T.PerspectiveCamera(26,.6,.015,25);
  PortraitStudio.lights(scene);
  const colors=PlayerStyle.colors;
  const shades=[['#486773','#b8dadb'],['#53566b','#d8e5f5'],['#764d4a','#f7dec1'],['#605069','#eddbf4'],['#385e5b','#d7eac9'],['#77585d','#f9dbd7'],['#685943','#f7e5ca'],['#555760','#dee5e1']];
  window.fashion=([id,color,tab,h,quality])=>{
   const w=h*.60;
   const g=canvas(w*4,h);
   const m=canvas(600,1000);
   const [dark,pale]=shades[color];
   const bg=m.createLinearGradient(0,0,130,1000);bg.addColorStop(0,dark);bg.addColorStop(.63,pale);bg.addColorStop(1,pale);
   m.fillStyle=bg;m.fillRect(0,0,600,1000);
   const rim=m.createRadialGradient(129,156,1,135,191,659);rim.addColorStop(0,'#fff8e94f');rim.addColorStop(1,'#fff8e900');
   m.fillStyle=rim;m.fillRect(0,0,600,1000);
   m.save();m.translate(310,923);m.scale(1,.163);
   for(const [x,y,r,op] of [[-5,0,287,'#0916204d'],[-72,-4,100,'#11172588'],[73,-12,103,'#11172588']]){
    const sh=m.createRadialGradient(x,y,.1,x,y,r);sh.addColorStop(0,op);sh.addColorStop(1,'#0d142000');
    m.fillStyle=sh;m.fillRect(x-r,y-r,r*2,r*2)
   }
   m.restore();
   const tex=texture(m);scene.background=tex;
   camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w*2,h*2);
   const face=['lin','jay','maya','kai'].includes(GuestIdentity.resolve(id))?1:-1;
   for(let i=0;i<4;i++){
    const o=[5,1,9,13][tab]+i,side=face*[.23,-.287,.44,-.48][i];
    const person={id:'preview',face:id,outfit:o,model:'walker',name:PlayerStyle.names[PlayerStyle.ids.indexOf(id)],
     x:0,z:0,y:0,pose:'idle',h:PI,self:true,step:1.21,accent:colors[color],shadow:false};
    const a=ActorArt.get('walker',person);
    scene.add(a.root);a.style(person);
    person.frameScale=clamp(a.legScale,.81,1.14);
    for(let j=0;j<11;j++)a.frame(.02,person);
    const ht=Wardrobe.models.get(id).joints.head[1]+.18*Wardrobe.models.get(id).faceScale;
    Object.assign(person,{studio:true,studioFocus:{x:.0031*side,y:.000089},headTurn:-.379*side,gallery:i!==2,galleryTime:[1.276,10.329,0,5.897][i]});
    for(let j=0;j<17;j++)a.frame(.025,person);
    a.mood.value.set(0,0,[.881,.678,.474,.745][i],.195);
    a.focus.value.set(.0032*side,.000078);a.root.updateMatrixWorld(true);
    let y=ht*.492,d=ht*.578/Math.tan(camera.fov*Math.PI/360);
    camera.position.set(d*Math.sin(side),y+.099,d*Math.cos(side));camera.lookAt(0,y,0);
    renderer.render(scene,camera);
    if(a.outfit!==o)throw Error('wrong outfit '+o+' → '+a.outfit);
    g.drawImage(renderer.domElement,i*w,0,w,h);
    ActorArt.release(a)
   }
   tex.dispose();scene.background=null;
   return g.canvas.toDataURL('image/webp',quality).split(',')[1]
  }

  return PlayerStyle.ids
}"""
def run(players,tints,out,software=False):
 out.mkdir(exist_ok=True,parents=True)
 with sync_playwright() as pl:
  browser=launch(pl,['--use-angle=swiftshader','--enable-unsafe-swiftshader'] if software else [])
  try:
   tab=browser.new_page(viewport={'width':900,'height':720},device_scale_factor=1)
   errors=[]
   tab.on('pageerror',lambda e:errors.append(str(e)))
   tab.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   tab.context.set_offline(True)
   tab.goto(Path('release/CampusFlight.html').resolve().as_uri()+'?q=1&walk=library#seu',timeout=120000)
   tab.wait_for_function('window.ready&&window.StreetLife?.active&&Wardrobe.ready',timeout=120000)
   ids=tab.evaluate(setup)
   assert all(p in ids for p in players)
   total=0
   for who in (players or ids):
    before=total
    for ink in (tints or range(8)):
     for line,prefix in enumerate(['style','daily','active','evening']):
      result=tab.evaluate('args=>fashion(args)',[who,ink,line,365,.804])
      data=base64.b64decode(result)
      assert data[8:12]==b'WEBP' and len(data)>7500 and not errors,errors[:2]
      (out/f'{prefix}-{who}-{ink}.webp').write_bytes(data)
      total+=len(data)
    print(who,total-before,flush=True)
   print('WebP bytes',total,flush=True)
  finally:
   browser.close()
if __name__=='__main__':
 parser=argparse.ArgumentParser()
 parser.add_argument('--software',action='store_true')
 parser.add_argument('--players',nargs='+',default=[])
 parser.add_argument('--tints',type=int,nargs='+',choices=range(8),default=[])
 parser.add_argument('--out',type=Path,default=Path('../docs/gallery/wardrobe'))
 args=parser.parse_args()
 run(args.players,args.tints,args.out,args.software)
