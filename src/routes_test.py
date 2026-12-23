from PIL import Image,ImageDraw
def test_routes():
 import io,base64
 page.set_viewport_size(dict(width=784,height=472))
 for k in ['xdu','seu','nus','ntu']:
  load(k)
  n=page.evaluate("school.poi.length")
  contact=Image.new('RGB',(1200,205*((n+3)//4)),(25,37,42))
  for j in range(n):
   image,info=page.evaluate("""i=>{
    stopTour();winter=false;lights='day';let stop=school.poi[i];
    let data=[],ray=new T.Raycaster();
    for(let t of [1,.75,.5,.25,0]){
     let v=cameraAtStop(stop,t);goto(v,0);step(0);visibility(true);
     ray.setFromCamera({x:0,y:0},camera);let hit=ray.intersectObjects(targets,false)[0];
     let d=hit?.distance||1e9,o=hit&&D.b[hit.object.userData.ids[hit.faceIndex]];
     let target=new V(stop[1],height(stop[1],stop[2])+stop[6],stop[2]);
     data.push([+(d/v.p.distanceTo(target)).toFixed(2),o?.n||'-',+(v.p.y-safeTop(v.p.x,v.p.z)).toFixed(1)]);
    }
    renderer.render(scene,camera);
    return [renderer.domElement.toDataURL('image/jpeg',.89),[stop[0],data]]
   }""",j)
   im=Image.open(io.BytesIO(base64.b64decode(image.split(',')[1])))
   im.thumbnail((298,178))
   x=j%4*300;y=j//4*205;contact.paste(im,(x,y))
   ImageDraw.Draw(contact).text((x+6,y+180),k+' / '+str(j+1)+'   '+str(info[1][-1][0]),fill='white')
   if any(row[0]<.61 or row[2]<5 for row in info[1]):print('Review',k,j+1,info,flush=True)
  contact.save('qa/'+k+'-routes.jpg',quality=93)
  print(k,n,flush=True)
 page.set_viewport_size(dict(width=1440,height=900))

