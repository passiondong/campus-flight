from pathlib import Path
import json
orbit_verify="""()=>{
 const data={planned:0,points:0,edge:[],failures:[],worst:999,maxTilt:0,open:0};
 const targets=[
  ...school.poi.map(stop=>({title:stop[0],x:stop[1],z:stop[2],bearing:rad*stop[4],stop})),
  ...D.b.filter(b=>b.i).map(b=>({b,x:b.x,z:b.z,title:buildingCode(b),bearing:.4}))];
 for(let box of targets){
  const trip=orbitPath(box);
  if(!trip){data.edge.push(box.title);continue}
  data.planned++;
  const n=Math.ceil(trip.ring.r*tau/.65);
  const first=trip.sample(0);let last=first,bad=false,low=Infinity;
  for(let i=0;i<=n;i++){
   const v=trip.sample(i/n),{x,y,z}=v.p,gap=y-solidHeight(x,z);
   if(![x,y,z,v.pitch,v.yaw].every(Number.isFinite)||gap<2.3||Math.max(Math.abs(x),Math.abs(z))>D.r-60)bad=true;
   data.maxTilt=Math.max(data.maxTilt,Math.abs(last.pitch-v.pitch));last=v;data.points++;
   low=Math.min(low,gap)
  }
  if(bad)data.failures.push({title:box.title,low});
  data.worst=Math.min(data.worst,low);
  if(last.p.distanceTo(first.p)>.001)data.open++;
 }
 return data
}"""
def test_orbits(path='release/CampusFlight.html'):
 out={}
 for k in ['xdu','seu','nus','ntu']:
  load(k,True,path)
  out[k]=page.evaluate(orbit_verify);print(k,str(out[k])[:570],flush=True)
 Path('qa/orbits.json').write_text(json.dumps(out,ensure_ascii=False,indent=1),encoding='utf8')
 return out
