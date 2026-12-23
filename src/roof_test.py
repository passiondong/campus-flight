"""Traverse the modelled ADM main green roof in both directions."""
adm_trial="""()=>{
 let ridge=admRidge;
 let [x,y,z]=ridge[0],B=D.b.find(b=>b.id===49968559);
 goto(view(x,y+1.78,z,x,z-15,y+6),0);walkMode(true);
 let p=camera.position.clone(),start=p.clone(),maxStep=0,maxError=0,travelled=0,highest=0;
 let hits=[];
 for(let path of [ridge,ridge.slice().reverse()]){
  for(let i=1;i<path.length;i++){
   let a=path[i-1],b=path[i];
   let length=Math.hypot(b[0]-a[0],b[2]-a[2]);
   let n=Math.ceil(length/.12),delta=new V((b[0]-a[0])/n,0,(b[2]-a[2])/n);
   for(let j=1;j<=n;j++){
    let h=p.y,stuck=collide(p,delta);
    if(stuck){
     if(hits.length<4)hits.push({i,j,p:p.toArray(),target:b});
     continue
    }
    maxStep=Math.max(maxStep,Math.abs(p.y-h));highest=Math.max(highest,p.y-start.y);
    travelled+=length/n;
    maxError=Math.max(maxError,Math.hypot(p.x-lerp(a[0],b[0],j/n),p.z-lerp(a[2],b[2],j/n)))
   }
  }
 }
 walkMode(false);
 return {hits,maxStep,highest,maxError,travelled,back:start.distanceTo(p)}
}"""
def check_roof():
 r=page.evaluate(adm_trial)
 print(r,flush=True)
 Path('qa/adm-walk.json').write_text(json.dumps(r,indent=2),encoding='utf8')
 return r
