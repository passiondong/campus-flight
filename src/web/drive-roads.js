'use strict';
// Build a navigable spine from the same centre lines used to paint the roads.
// This is game routing, not a legal traffic map. Select the side of the lane by campus.
class StreetCourse {
 constructor() {
  this.grid=new Map();this.edges=[];this.nodes=[];this.blockers=new Map();
  this.side=tropic?-1:1;
  const junction=new Map();
  const node=(x,z)=>{
   const key=Math.round(x*1000+.000001)*10000000+Math.round(z*1000+.000001);
   let id=junction.get(key);
   if(id===undefined){
    id=this.nodes.length;this.nodes.push({x,z,id,links:[],connected:[],component:-1});junction.set(key,id)
   }
   return this.nodes[id]
  };
  const link=(a,b,len,e)=>{
   if(e.one>=0)a.links.push({n:b,l:len,e});
   if(e.one<=0)b.links.push({n:a,l:len,e});
   a.connected.push(b);b.connected.push(a)
  };
  const lim=D.r-63;
  for(const [index,[mode,w,line,flag,name,kind]] of D.roads.entries()){
   const [one,minor,extra]=SEUWays.route(D,index)||StreetJunctions[D.k][index]||D.valley?.junctions[index]||[0,0,null],ps=Curbside.line(index,extra||line);
   if(D.valley?.decks[index]||mode!=='road'||w<2.95||ps.length<2)continue;
   // Leave space for the offset of the outer lane at the two short SEU
   // streets that end at the south map limit. Otherwise a route can end
   // outside obstacle()'s valid region even though its centreline is inside.
   const bound=D.valley&&(index===637||index===639)?D.r-64-w*.5:lim;
   let roadway=segments(ps);
   const lake=flag===1&&northLakeBridge(ps);
   for(const v of roadway.out){
    const {x,z,l,c,s,t}=v;
    if(l<.03||Math.abs(x)>D.r*2||Math.abs(z)>D.r*2)continue;
    let many=Math.ceil(l/8),length=l/many;
    for(let j=0;j<many;j++){
     let start=j*length,ax=x+start*c,az=z+start*s,bx=x+(j+1)*length*c,bz=z+(j+1)*length*s;
     if(Math.max(Math.abs(ax),Math.abs(az),Math.abs(bx),Math.abs(bz))>bound)continue;
     const a=node(ax,az),b=node(bx,bz);
     if(a===b)continue;
     const e={a,b,w,c,s,name,kind,one,index,minor,r:w*.5,l:length,t:t+start,length:roadway.length,bridge:flag===1,lake};
     this.edges.push(e);link(a,b,length*(name?1:kind==="service"?2.1:1.18)*(w<4.5?1.3:1)*(minor?5:1),e);
     this.put(this.grid,(ax+bx)*.5,(az+bz)*.5,e.r+length*.5+8,e)
    }
   }
  }
  // The undirected components are useful for spawn placement even on divided roads.
  this.sizes=[];
  for(let root of this.nodes){
   if(root.component>=0)continue;
   const id=this.sizes.length,list=[root];root.component=id;
   for(let n of list)for(let q of n.connected)if(q.component<0){q.component=id;list.push(q)}
   this.sizes.push(list.length)
  }
  this.major=this.sizes.indexOf(Math.max(...this.sizes));
  const prop=(x,z,r,label,base,top)=>this.put(this.blockers,x,z,r+3.64,{x,z,r,label,base,top});
  for(let [x,z,size,deck,,,,high] of visibleTrees){
   const base=deck??height(x,z);
   prop(x,z,.18+.0017*size,'树木',base,base+(high??size*(tropic?.121:.108)))
  }
  for(let [x,z,a] of D.gardens?.benches||[]){
   for(let d of [-.72,0,.72])prop(x+Math.cos(a)*d,z+Math.sin(a)*d,.37,'座椅')
  }
  for(let [x,z,a,occupied] of streetData[D.k].parking)if(occupied){
   for(let d of [-1.39,0,1.39])prop(x+Math.cos(a)*d,z+Math.sin(a)*d,.91,'停放车辆')
  }
  for(let j=0;j<lamps.length;j+=3){
   const p=lampFeet[j];
   if(!p?.paired)prop(p?.x??lamps[j],p?.z??lamps[j+2],.12,'路灯')
  }
 }
 put(grid,x,z,r,v){
  for(let i=Math.floor((x-r)/20);i<=Math.floor((x+r)/20);i++)
   for(let j=Math.floor((z-r)/20);j<=Math.floor((z+r)/20);j++){
    const id=i*1024+j;
    if(!grid.has(id))grid.set(id,[]);
    grid.get(id).push(v)
   }
 }
 at(grid,x,z){return grid.get(Math.floor(x/20)*1024+Math.floor(z/20))}
 near(x,z,wide=false,component=-1,preferred=''){
  let best=Infinity,result=null;
  const list=wide?this.edges:this.at(this.grid,x,z)||[];
  for(const e of list){
   const {c,s,a,b,l}=e;
   if(component>=0&&a.component!==component)continue;
   const t=clamp((x-a.x)*c+(z-a.z)*s,0,l);
   const X=a.x+c*t,Z=a.z+s*t;
   const d2=(X-x)**2+(Z-z)**2;
   const score=d2+(preferred&&preferred!==e.name?90000:0);
   if(score<best){
    best=score;
    result={x:X,z:Z,d:Math.sqrt(d2),e,u:(z-Z)*c-(x-X)*s,t,n:t<l*.5?a:b}
   }
  }
  return result
 }
 surface(x,z,edge=null,heading){
  const deck=SeaDrive.level(x,z,heading);
  if(deck!==null)return deck;
  const grade=Liangjiang.grade(x,z)??SEUAvenues.grade(x,z);
  if(grade!==null)return grade;
  const g=height(x,z),p=edge||this.near(x,z);
  if(!p||p.d>p.e.r+1.5)return g+.012;
  const {t,d,e}=p;
  if(e.bridge&&!SeaDrive.has(D.roads[e.index]?.[2])&&d<e.r+.25)return g+roadLift(t+e.t,e.length,e.lake);
  return g+.059+(e.w>=6.5?clamp((d-e.r+.16)/.31,0,1)*.079:0)
 }
 // Check the car footprint against solid volume, bounds, water, props and parked cars.
 obstacle(x,z,h,car,ignoreProps=false){
  const spec=car.spec,w=spec.w*.958,len=spec.end-.13,s=Math.sin(h),c=Math.cos(h);
  if(Math.max(Math.abs(x),Math.abs(z))>D.r-64)return '场景边界';
  if(!ignoreProps){
   const props=this.at(this.blockers,x,z);
   if(props)for(const p of props){
    const a=p.x-x,b=p.z-z;
    const i=Math.max(0,Math.abs(a*c+b*s)-w),j=Math.max(0,Math.abs(a*s-b*c)-len);
    if(i*i+j*j>=p.r*p.r)continue;
    if(p.base!=null){
     const bed=SeaDrive.level(x,z,h)??height(x,z);
     if(p.base>bed+spec.view+.62||p.top<bed+.045)continue
    }
    return p.label
   }
  }
  for(let q=0;q<9;q++){
   const u=q<3?len:q<6?-len:0,v=(q%3-1)*w;
   const X=x+u*s+v*c,Z=z-u*c+v*s,deck=SeaDrive.level(X,Z,h),base=deck??height(X,Z);
   const y=solidHeight(X,Z,base+spec.view+.42);
   const grade=Liangjiang.grade(X,Z);
   if(y>base+.37&&(grade===null||y>grade+.231)){
    const p=this.near(X,Z);
    if(!p||!p.e.bridge||p.d>p.e.r-.18||y>this.surface(X,Z,p)+.27)return '建筑或台阶'
   }
   const cell=surfaceCells.get(cellAt(X,Z));
   if(deck===null&&cell)for(let lake of cell.water){
    if(grade!==null||!inside(X,Z,lake))continue;
    const p=this.near(X,Z);
    if(!p||p.d>p.e.r-.12)return '水岸'
   }
   if(q===1||q===4){
    if(Math.abs(base-(SeaDrive.level(x,z,h)??height(x,z)))>.57*len)return '陡坡'
   }
  }
  return ''
 }
 park(x,z,aim,spec,prefer='',lane=1){
  let best=Infinity,slot;
  const hasAim=Number.isFinite(aim);
  for(const e of this.edges){
   const {c,s,a,l}=e;
   if(!e||e.w<4.2||e.bridge||this.sizes[a.component]<10)continue;
   const t=clamp((x-a.x)*c+(z-a.z)*s,0,l);
   for(let sign of [1,-1]){
    if(e.one&&sign!==e.one)continue;
    const h=Math.atan2(c*sign,-s*sign),u=lane*this.side*sign*this.offset(e,c*sign);
    const X=a.x+c*t-u*s,Z=a.z+s*t+u*c;
    let cost=Math.hypot(X-x,Z-z);
    if(prefer&&prefer!==e.name)cost+=180;
    if(this.sizes[a.component]<45)cost+=25;
    if(hasAim)cost+=Math.abs(Motor.turn(h,aim))*9;
    if(cost>=best)continue;
    if(this.obstacle(X,Z,h,{spec}))continue;
    best=cost;slot={x:X,z:Z,h,e}
   }
  }
  return slot
 }
 offset(e,heading=e.c){
  // The north ring passes a projecting entrance. Both streams move
  // south together to retain clearance at the wall and at the meeting line.
  if(D.k==='xdu'&&e.index===21){
   const x=(e.a.x+e.b.x)*.5;
   const shift=.347*clamp(Math.min(x-67,160-x)/25,0,1);
   return e.r*.43+(heading>0?shift:-shift)
  }
  // Separate one-way links can each carry two lanes. Keep the trip
  // line off the dashed divider on the approaches and on the bridges.
  // These divided streets have a painted lane line down each one-way
  // carriageway. Share its lane offset with parked starts and the navigator.
  // Nanyang's outer Jurong links and the Valley ramps have tighter edges.
  if(e.one&&e.name&&e.w>=6.5&&e.w<=8&&
     (D.k!=='ntu'||e.name.startsWith('Nanyang'))&&
     (D.k!=='seu'||e.w<=7))return e.w*.226;
  if(D.k==='seu'&&e.one===1){
   if(e.name==='吉印大道'&&e.w===8.236||e.name==='东南大学路'&&e.w===7.697||
    e.name==='秣周东路'&&e.w===9.8)return e.w*.226;
   if(e.name==='苏源大道'&&e.w===12.704)return -e.w*.065
  }
  return e.one?.12:Math.min(1.66,Math.max(.33,e.r-.99),e.r*.43)
 }
 // Blend adjacent lane offsets and round corners with a quadratic fillet.
 // The display and the steering controller use exactly the same trajectory.
 lanes(vertices,end){
  const points=[],features=[],corners=[];
  for(let i=0;i<vertices.length-1;i++){
   const a=vertices[i],b=vertices[i+1],l=Math.hypot(b.x-a.x,b.z-a.z);
   if(l<.1)continue;
   const e=b.edge,c=(b.x-a.x)/l,s=(b.z-a.z)/l;
   const u=this.offset(e,c)*this.side;
   corners.push({a,b,c,s,u,l,e})
  }
  if(!corners.length)return null;
  function append(x,z,e){
   let last=points.at(-1);
   if(last&&Math.hypot(x-last[0],z-last[1])<.103)return;
   points.push([x,z]);features.push(e)
  }
  let first=corners[0],last=corners.at(-1);
  append(first.a.x-first.u*first.s,first.a.z+first.u*first.c,first.e);
  for(let i=1;i<corners.length;i++){
   const p=corners[i-1],q=corners[i],dot=p.c*q.c+p.s*q.s;
   const f=Math.max(.87,1+dot);
   const x=p.b.x-(p.u*p.s+q.u*q.s)/f,z=p.b.z+(p.u*p.c+q.u*q.c)/f;
   if(dot>.98){append(x,z,p.e);continue}
   const d=Math.min(5.9,.56*p.l,.56*q.l,Math.max(.36,5.2*Math.sqrt(Math.max(0,(1-dot)/f))));
   for(let t=0;t<=1;t+=.2){
    append(x+d*(q.c*t*t-p.c*(1-t)**2),z+d*(q.s*t*t-p.s*(1-t)**2),t<=.5?p.e:q.e)
   }
  }
  const x=last.b.x-last.u*last.s,z=last.b.z+last.u*last.c;
  append(x,z,last.e);
  const path=segments(points);
  for(const [i,e] of path.out.entries()){
   e.road=features[i+1];e.name=e.road.name||'校内道路'
  }
  return {points,length:path.length,edges:path.out,at:path.at,dest:{x,z,e:last.e},target:end}
 }
 // Check a candidate against *rendered* thresholds and custom structures. In
 // several campuses a road segment and a reconstructed podium share a footprint.
 // Prefer a detour. When none exists, the last clear kerb is the walking transfer.
 route(start,end){
  const avoid=new Set(),spec=start.spec||Motor.profiles.sedan;
  let best=null,score=Infinity;
  for(let pass=0;pass<7;pass++){
   const r=this.solve(start,end,avoid);
   if(!r?.edges?.length||typeof height!=='function')return best||r;
   let bad=null,cut=r.length;
   for(let i=0;i<r.length;i+=1.21){
    const [x,z]=r.at(i),[a,b]=r.at(Math.min(r.length,i+1.27));
    if(!this.obstacle(x,z,Math.atan2(a-x,z-b),{spec}))continue;
    bad=r.edges.find(e=>e.t+e.l>i+1.21)||r.edges.at(-1);
    cut=Math.max(0,i-4.23);break
   }
   if(bad){
    avoid.add(bad.road);
    r.shortened=true;
    const p=r.at(cut);
    r.dest={x:p[0],z:p[1],e:bad.road};
    r.edges=r.edges.filter(e=>e.t<cut);
    if(r.edges.length)r.edges.at(-1).l=cut-r.edges.at(-1).t;
    r.points=r.edges.map(e=>[e.x,e.z]);r.points.push(p.slice(0,2));
    r.length=cut
   }
   const walk=Math.hypot(r.dest.x-end.x,r.dest.z-end.z),value=walk*12+r.length+(r.shortened?90:0);
   if(value<score){best=r;score=value}
   if(!bad||avoid.size<pass+1||!r.edges.length)break
  }
  return best
 }
 solve(start,end,avoid){
  const begin=this.near(start.x,start.z,true);
  if(!begin)return null;
  const dest=this.near(end.x,end.z,true,begin.n.component);
  if(!dest)return null;
  const past=[],cost=new Float64Array(this.nodes.length);
  cost.fill(Infinity);
  const heap=[];
  function push(n,d){
   let i=heap.length;
   while(i>0&&heap[(i-1)>>1].d>d){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}
   heap[i]={n,d}
  }
  function pop(){
   const min=heap[0],end=heap.pop();
   if(!heap.length)return min;
   let i=0;
   for(;;){
    let j=2*i+1;
    if(j>=heap.length)break;
    if(j+1<heap.length&&heap[j+1].d<heap[j].d)j++;
    if(heap[j].d>=end.d)break;
    heap[i]=heap[j];i=j
   }
   heap[i]=end;return min
  }
  const seed=(n,l,sign)=>{
   const e=begin.e,angle=Math.abs(Motor.turn(start.h,Math.atan2(e.c*sign,-e.s*sign)));
   const d=l+Math.max(0,angle-1.19)*24;
   cost[n.id]=d;push(n,d)
  };
  if(begin.e.one<=0)seed(begin.e.a,begin.t,-1);
  if(begin.e.one>=0)seed(begin.e.b,begin.e.l-begin.t,1);
  // Two opposite carriageways need not be directly connected. Consider the closest
  // reachable kerb in both directions instead of forcing a full lap for a few metres.
  let goal=null,best=Infinity,fallback=null,bestWalk=Infinity;
  while(heap.length){
   const {n,d}=pop();if(d>cost[n.id])continue;
   if(d>best)break;
   const walk=Math.hypot(n.x-end.x,n.z-end.z);
   const dist=Math.max(0,walk-dest.d);
   if(walk<bestWalk){fallback=n;bestWalk=walk}
   if(dist<14){
    const score=d+dist*15+dist*dist*.26;
    if(score<best){goal=n;best=score}
   }
   for(const edge of n.links){
    const p=past[n.id]?.n||begin,q=edge.n;
    if(q===p||avoid.has(edge.e))continue;
    const ax=n.x-p.x,az=n.z-p.z,dist=Math.hypot(ax,az);
    const dot=dist>.2?(ax*(q.x-n.x)+az*(q.z-n.z))/(dist*edge.e.l):1;
    const v=d+edge.l+(dot<-.66?230:Math.max(0,.97-dot)*6.2);
    if(v>=cost[q.id])continue;
    cost[q.id]=v;past[q.id]={n,e:edge.e};push(q,v)
   }
  }
  goal=goal||fallback;
  if(!goal)return null;
  const vertices=[];
  for(let n=goal;n;){
   const p=past[n.id];
   vertices.push({x:n.x,z:n.z,edge:p?.e||begin.e});n=p?.n
  }
  vertices.push({x:begin.x,z:begin.z});
  return this.lanes(vertices.reverse(),end)||{points:[[goal.x,goal.z]],length:0,dest:goal,edges:[],target:end}
 }
}
