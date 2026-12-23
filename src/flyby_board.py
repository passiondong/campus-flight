from PIL import Image
import io,base64
def sample_board(codes=['xdu','seu','nus','ntu']):
 page.set_viewport_size(dict(width=800,height=488))
 for k in codes:
  load(k,True);print(k,flush=True)
  cnt=page.evaluate('flybys[D.k].length')
  contact=Image.new('RGB',(1120,348*cnt),(21,34,39))
  for n in range(cnt):
   for j in range(8):
    s=page.evaluate("""([n,t])=>{
     const v=flightCurve(flybys[D.k][n])(t);
     goto(v,0);step(0);visibility(true);trackSun();reflectWater(performance.now(),true);renderer.render(scene,camera);
     return renderer.domElement.toDataURL('image/jpeg',.92)
    }""",[n,(j+.4)/8])
    im=Image.open(io.BytesIO(base64.b64decode(s.split(',')[1])))
    im.thumbnail((278,172));contact.paste(im,((j%4)*280,n*348+(j//4)*174))
  contact.save('qa/'+k+'-fly.jpg',quality=93)
 page.set_viewport_size(dict(width=1440,height=900))
