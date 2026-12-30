"""Inspect the live scene, including elevations and the effective height source.
Usage in the project's test environment:
    from lab import *
    from metadata import collect
    collect(page,load)
"""
from pathlib import Path
import json
meta_script="""()=>{
 const props=b=>Object.fromEntries(['id','n','zh','h','l','s','method','sourceUrl','sourceLabel','k','y','x','z','tower','partOf','alias','p','a','i','manual','roofRGB','referenceUrl','designUrl','design','designModel','planNote','shelterType','osmEnvelope','valley'].filter(k=>b[k]!=null).map(k=>[k,b[k]]));
 const briefs=D.b.map(b=>({...props(b),detailed:!!b.detailed,inside:!!b.i,entryApprox:!!b.gateways?.some(g=>g.estimated),partCount:b.parts?.length||0,gates:b.gateways?.length||0}));
 const numbers=briefs.filter(b=>b.inside);
 const get=t=>({name:t.name,seconds:t.seconds,building:t.id});
 return {campus:school,border:D.border,footprints:briefs,flights:flybys[D.k].map(get),
  terrain:{center:[D.lon,D.lat],base:D.base,radius:D.r,resolution:D.g,metresPerDegree:[D.mx,D.my]},
  counts:{inCampus:numbers.length,all:D.b.length,nonBuildingSurroundings:D.backdrop.length,individual:numbers.filter(b=>b.detailed&&b.id!==1173229006&&b.id!==314372011&&b.id!==1148733066).length,
  subparts:D.b.reduce((a,b)=>a+(b.parts?.length||0),0),entrances:numbers.filter(b=>b.gates).length,
  stops:school.poi.length,shortFlights:flybys[D.k].length,
  streetPlates:streetPlates.filter(v=>!v.isStop).length,busPlates:streetPlates.filter(v=>v.isStop).length,
  roadNames:streetIndex(D.k).filter(t=>t.kind==='road').length,busPoints:streetIndex(D.k).filter(t=>t.kind==='bus').length,
  coveredStops:Object.keys(D.busShelters||{}).length,
  visibleTreeCandidates:visibleTrees.length,residents:residents.length,bikes:residents.filter(v=>v.bike).length,
  vehicles:traffic.length,valley:numbers.filter(b=>b.valley).length,streetActivities:{...Promenade.counts},shuttles:traffic.filter(v=>v.shuttle).length,paths:trails.length}
 }
}"""
def collect(page,load,path='web/index.html'):
 out={}
 for k in ['xdu','seu','nus','ntu','nwpu']:
  load(k,True,path)
  r=page.evaluate(meta_script)
  out[k]=r
  print(k,r['counts'],flush=True)
 Path('qa/scenes.json').write_text(json.dumps(out,ensure_ascii=False,indent=1),encoding='utf8')
 return out
