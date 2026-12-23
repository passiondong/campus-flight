"""Inspect entrance approaches and approximate first person eye clearance."""
entries_js="""()=>{
 const out={count:0,claimed:0,fallback:[],bad:[],blocked:[],onRoad:[],views:[]};
 for(const [i,b] of D.b.entries())if(b.i&&b.gateways){
  out.count++;
  const v=entranceView(b);
  if(!v){out.fallback.push(i);continue}
  const {x,y,z}=v.p;
  out.claimed++;
  if(!freePoint(x,y,z))out.bad.push(i);
  if(motorRoad(x,z))out.onRoad.push(i);
  const a=Math.sin(v.yaw),u=-Math.cos(v.yaw);
  let nearest=1e4,gate;
  for(let g of b.gateways){
   let d=Math.hypot(g.xz[0]-x,g.xz[1]-z),err=Math.hypot(g.xz[0]-x-a*d,g.xz[1]-z-u*d);
   if(err<nearest){nearest=err;gate=g}
  }
  const dist=Math.hypot(x-gate.xz[0],z-gate.xz[1]);
  let blocked=false;
  for(let d=0;d<dist-.58;d+=.21){
   let X=x+a*d,Z=z+u*d,h=y+d*Math.tan(v.pitch);
   if(solidHeight(X,Z,h+.05)>h-.075||ceilingAt(X,Z,h)<h+.075){blocked=true;break}
  }
  if(blocked)out.blocked.push(i);
  out.views.push({i,eye:[x,y,z,v.yaw,v.pitch].map(v=>+v.toFixed(3))})
 }
 return out
}"""
def check_entries(keys=('xdu','seu','nus','ntu')):
 summary={}
 for k in keys:
  load(k,True)
  stats=page.evaluate(entries_js)
  print(k,{n:len(d) if type(d)==list else d for n,d in stats.items()},flush=True)
  summary[k]=stats
 Path('qa/entries.json').write_text(json.dumps(summary),encoding='utf8')
 return summary
