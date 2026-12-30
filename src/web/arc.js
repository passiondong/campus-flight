'use strict';
// On a campus slope, Learning Hub North opens up under its upper floor plate.
// Sources for proportions and internal openings: KIRK and DCA project galleries.
function outline(s){return s.b.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s])}
function shrink(p,k,x=0,z=0){return p.map(([a,c])=>[x+(a-x)*k,z+(c-z)*k])}
function smoothEdge(ps,ends,res=2.4){
 let out=[];
 for(let i=0;i<ends.length-1;i++){
  let seg=ps.slice(ends[i],ends[i+1]+1);
  if(ends[i+1]===ps.length)seg.push(ps[0]);
  const curve=new T.CatmullRomCurve3(seg.map(([x,z])=>new V(x,0,z)),false);
  const n=Math.ceil(curve.getLength()/res);
  for(let j=0;j<n;j++){const p=curve.getPointAt(j/n);out.push([p.x,p.z])}
 }
 return out
}
function annulus(s,outer,inner,lo,hi,edge,roof=edge,under=edge,deck=false){
 let rings=[outer,inner].map(ps=>ps.map(p=>new T.Vector2(...p)));
 let tri=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),p=outer.concat(inner);
 const vp=(i,y)=>s.v(p[i][0],y,p[i][1]);
 for(let [i,j,k] of tri){
  s.tops.tri(vp(i,hi),vp(k,hi),vp(j,hi),roof,undefined,s.i);
  s.tops.tri(vp(i,lo),vp(j,lo),vp(k,lo),under,undefined,s.i);
  const bound=[p[i],p[j],p[k]];
  if(deck)addShape(bound.map(t=>s.pt(...t)),lo+s.base,hi+s.base,()=>s.base+hi);
  else recordPrism(s,bound,lo,hi)
 }
 s.belt(outer,outer,lo,hi,edge);s.belt(inner,inner,lo,hi,edge)
}
function facadeLoop(s,p,y1,y2,levels,col,style=2,module=3.6){
 let total=0,lengths=[];
 p.forEach(([x,z],i)=>{let [a,c]=p[(i+1)%p.length];const d=Math.hypot(a-x,c-z);total+=d;lengths.push(d)});
 let sum=0,bays=Math.round(total/module)/4;
 p.forEach(([x,z],i)=>{
  const [a,c]=p[(i+1)%p.length],pt=s.v(x,y1,z),q=s.v(a,y1,c),r=s.v(a,y2,c),t=s.v(x,y2,z);
  const u=sum*bays/total,v=(sum+=lengths[i])*bays/total,h=levels/4;
  s.walls[style].tri(pt,q,r,col,[u,0,v,0,v,h],s.i);
  s.walls[style].tri(pt,r,t,col,[u,0,v,h,u,h],s.i)
 })
}
// A ramped apron joins the sloping campus to the open, level court.
// Use the exact same function for backfilled paving and the walking mesh.
const ArcCourt=(()=>{
 const X=-3.75,Z=-4.7,F=-.905,angle=2.31;
 const cx=X+Math.cos(angle)*3.819,cz=Z+Math.sin(angle)*3.819;
 const level=[F,6.49,12.88],gap=.444,r=3.081,inside=1.035;
 function pave(s){
  const count=64;
  const h=(u,v)=>{
   const d=Math.hypot(u-s.x-X,v-s.z-Z),k=clamp((d-10.14)/11.94,0,1);
   const terrain=height(u,v)+.056;
   return Math.max(terrain,lerp(F+s.base,terrain,k))
  };
  const path=(i,t)=>{
   const a=tau*i/count,[u,v]=s.pt(X+t*Math.cos(a),Z+t*Math.sin(a));
   return [u,h(u,v),v]
  };
  // The small jump at the edge is less than a pavement curb.
  const p=s.ring(X,Z,22.11,count);
  addShape(p.map(k=>s.pt(...k)),s.base-7,s.base+2.1,h);
  for(let i=0;i<count;i++){
   let last=0;
   for(let d of [3.03,3.09,6.381,6.466,7.238,7.312,9.861,10.14,11.9,13.72,15.61,17.44,19.61,22.11]){
    const colour=d-last<.14?0x8a8071:d<10?0xd8d4ca:d<=10.14?0xb2a997:i%3===0?0xc5c1ba:0xc9c6bd;
    const a=path(i,last),b=path(i+1,last),c=path(i+1,d),e=path(i,d);
    if(!last)s.tops.tri(a,c,e,colour,undefined,s.i);
    else s.tops.quad(a,b,c,e,colour,1,1,s.i);
    last=d
   }
  }
 }
 function railArc(s,y){
  // The inner opening stays clear at each stair landing.
  for(let i=0;i<72;i++){
   const a=angle+.185+(tau-.37)*i/72,b=angle+.185+(tau-.37)*(i+1)/72;
   const pt=(a,d,h)=>s.v(X+d*Math.cos(a),y+h,Z+d*Math.sin(a));
   for(let [lo,hi,d,c]of [[-.36,.896,7.114,0xe6e5e0],[.886,.924,7.101,0xaab1b4],[1.09,1.168,7.136,0x4a5050]]){
    s.tops.quad(pt(a,d,lo),pt(b,d,lo),pt(b,d,hi),pt(a,d,hi),c,1,1,s.i)
   }
   const xy=(theta,d)=>[X+d*Math.cos(theta),Z+d*Math.sin(theta)];
   const face=[xy(a,7.121),xy(b,7.121),xy(b,7.268),xy(a,7.268)];
   recordPrism(s,face,y,y+1.137);
   addShape([xy(a,7.136),xy(b,7.136),xy(b,12.895),xy(a,12.895)].map(v=>s.pt(...v)),s.base+y-.561,s.base+y,()=>s.base+y);
   if(i%2===0)s.f.post(...pt(a,7.126,.587),.034,1.161,0x525858);
   if(i%3===0){
    const mode=i%6===0?0x8a8e91:0xb6babc;
    s.f.box(...pt(a,7.109,.276),.034,1.19,.073,mode,-a);
    s.f.post(...pt(a,8.281,-.778),.104,.048,0xffefc6)
   }
  }
  const c=Math.cos(angle),v=Math.sin(angle);
  const landing=[[6.063,-1.327],[6.063,1.327],[12.94,1.327],[12.94,-1.327]].map(([a,b])=>[X+a*c-b*v,Z+a*v+b*c]);
  addShape(landing.map(p=>s.pt(...p)),s.base+y-.29,s.base+y,()=>s.base+y)
 }
 function stairs(s){
  const point=(a,d)=>[cx+Math.cos(a)*d,cz+Math.sin(a)*d];
  const v=(a,d,y)=>s.v(cx+Math.cos(a)*d,y,cz+Math.sin(a)*d);
  const ring=(a,b,d,e)=>[point(a,d),point(b,d),point(b,e),point(a,e)];
  function edge(a,b,d,h,k,colour){
   s.tops.quad(v(a,d,h-.24),v(b,d,k-.24),v(b,d,k+1.073),v(a,d,h+1.073),colour,1,1,s.i);
   s.tops.quad(v(a,d,h+.985),v(b,d,k+.985),v(b,d,k+1.058),v(a,d,h+1.058),0x323331,1,1,s.i);
   recordPrism(s,ring(a,b,d-.047,d+.047),Math.min(h,k)-.19,Math.max(h,k)+1.049)
  }
  for(let [j,y]of level.entries()){
   for(let i=0;i<8;i++){
    const a=angle-gap+2*gap*i/8,b=a+gap/4;
    const landing=ring(a,b,inside,i===0||i===7?3.76:3.693);
    if(j)walkPlate(s,landing,y-.228,y,0xe4e7e6,0xcec7b9,0xdedad2);
    edge(a,b,inside,y,y,0xd8d9d6)
   }
   if(j===2)break;
   const end=level[j+1],steps=Math.ceil((end-y)/.17);
   for(let i=0;i<steps;i++){
    const a=angle-gap-(tau-2*gap)*i/steps,b=a-(tau-2*gap)/steps;
    const h=lerp(y,end,(i+1)/steps),k=lerp(y,end,i/steps),tread=ring(a,b,inside,r);
    s.cap(tread,h,i%2?0xbeb8ad:0xb4b1ab);
    addShape(tread.map(p=>s.pt(...p)),s.base+h-.255,s.base+h,()=>s.base+h);
    s.tops.quad(v(a,r,h),v(a,inside,h),v(a,inside,k),v(a,r,k),0xa3a4a3,1,1,s.i);
    s.tops.quad(v(a,r,k-.232),v(b,r,h-.232),v(b,inside,h-.232),v(a,inside,k-.232),0xe8e6df,1,1,s.i);
    edge(a,b,r,k,h,0xfaf9f1);edge(a,b,inside,k,h,0xd9d8d4)
   }
  }
  recordPrism(s,s.ring(cx,cz,1.038,20),F,level[2]+1.08)
 }
 function fig(s,foliage){
  const x=-2.071,z=-6.845,b=F+.479,n=44,pearl=0xe8e4d9;
  s.mass(s.ring(x,z,2.332,n),F-.127,.517,0,pearl,0x766753);
  s.band(x,z,2.386,2.37,b-.133,b+.045,0xc29566,n);
  s.cap(s.ring(x,z,2.386,n),b+.041,0xc1996e);
  s.cap(s.ring(x,z,1.827,n),b+.073,0x496130);
  for(let i=0;i<32;i++){
   let a=tau*i/32,u=x+1.593*Math.cos(a),v=z+1.538*Math.sin(a);
   foliage.push([...s.v(u,b+.215,v),.429,.29+.121*Math.sin(i*6.415),.429,i%3?0x688839:0x84a137,a])
  }
  // Irregular forks leave a clear view under the crown and up the well.
  brace(s,[x,b,z],[x-.218,b+2.21,z+.175],.167,0x655038,9);
  for(let i=0;i<9;i++){
   const a=2.399963*i,r=1.601+.49*Math.sin(i*8.611),t=b+4.479+i*.399;
   const tip=[x+r*Math.cos(a),t,z+r*Math.sin(a)],elbow=[x-.215+r*.224*Math.cos(a),t*.701,z+r*.319*Math.sin(a)];
   brace(s,[x-.192,b+1.988,z+.151],elbow,.054,0x6c573c,6);
   brace(s,elbow,tip,.039,0x715838,6);
   for(let k=0;k<6;k++){
    let h=a+k*2.41;
    const w=[tip[0]+.788*Math.cos(h),t+.265+.53*Math.cos(h*.471),tip[2]+.749*Math.sin(h)];
    brace(s,tip,w,.023,0x826b46,4);
    foliage.push([...s.v(...w),.857+.2*Math.cos(i*19),.484+.236*Math.cos(h),.922,[0x6a9443,0x83a353,0x658d40,0x739746][(i+k)%4],h])
   }
  }
 }
 function commons(s){
  const r=new RoomKit(s,'The Arc · Learning Hub North',32),wood=0xbc8755;
  r.contains=p=>p.y<F+5.88&&Math.hypot(p.x-X,p.z-Z)<10.29;
  for(let [x,z,theta]of [[3.577,-4.387,-1.48],[-10.461,-8.482,1.109],[-4.423,-12.073,.054]]){
   const side=Math.sin(theta),face=-Math.cos(theta);
   const pt=(u,v)=>[x+u*Math.cos(theta)+v*side,z+u*Math.sin(theta)+v*face];
   const pad=(u,v,y,w,h,d,c)=>{
    const [a,b]=pt(u,v);
    r.box(a,F+y,b,w,h,d,c,-theta)
   };
   for(let i=-1;i<=1;i++){
    pad(i*1.095,0,.181,1.114,.289,.94,0x49372b);
    pad(i*1.095,.038,.389,1.096,.224,.986,0xece4d4);
    pad(i*1.095,-.355,.668,1.102,.427,.235,0x23303a);
    pad(i*1.095,-.359,.891,1.117,.063,.289,0x34414a);
    const [u,v]=pt(i*1.095,.244);
    r.action(u,F,v,1.359,'学习角 · 坐下',()=>Venues.sit(r.v(u,F+1.246,v),theta,true))
   }
   r.hit(x,F,z,3.3,.88,.964,false,theta);
   for(let i of [-1,1]){
    const [u,v]=pt(i*1.039,1.498);
    r.round(u,F+.704,v,.475,.088,0xe7dfca);
    r.round(u,F+.352,v,.049,.711,0x8d9091);
    r.round(u,F+.071,v,.225,.084,0xb6b1a7);
    r.hit(u,F,v,.812,.767,.816);
    if(i>0){
     r.round(u,F+.875,v,.074,.251,0xcbaf86);r.round(u,F+1.008,v,.079,.038,0x4b453e);
     for(let t of [-1,1])r.box(u+.142*t,F+.772,v+.165,.273,.042,.195,0xf5f0d8,-theta)
    }
   }
  }
  for(let j=0;j<4;j++){
   const x=5.421+j*2.62,z=-12.41;
   r.box(x,5.316,z,.121,.139,12.114,0x564230);
   for(let k=-1;k<=1;k++){
    r.box(x,5.147,z+k*3.924,.307,.119,2.212,0x514738);
    r.lamp(x,5.058,z+k*3.924,.181,.104,2.112,0xffebbf)
   }
  }
  for(let i=0;i<42;i++)r.wood(4.868+i*.254,5.562,-12.411,.093,.23,12.308,0x6a5944);
  // Timber enclosure around the study pod, facing the court.
  for(let i=0;i<40;i++){
   const a=PI*(1+i/40),u=5.3+Math.cos(a)*8.414,v=14.3+Math.sin(a)*6.85;
   const t=Math.atan2(.815*Math.cos(a),-Math.sin(a));
   r.wood(u,1.425,v,.669,7.394,.147,i%3?wood:0xc49868,-t);
   r.box(u,4.939,v,.679,.294,.339,0x604126,-t);
   if(i%4===0)r.lamp(u+.153*Math.cos(a),4.711,v+.158*Math.sin(a),.21,.084,.121)
  }
  // Warm, slatted returns around the spiral. Occasional dark glazed
  // bays face the sitting area. Two clear channels cross the courtyard.
  for(let i=0;i<30;i++){
   const a=1.979+i*.0533,q=12.949,u=X+q*Math.cos(a),v=Z+q*Math.sin(a);
   const t=-a-PI/2,light=i<7||i>17;
   const dc=Math.cos(a),ds=Math.sin(a);
   r.wood(u,2.232,v,.697,6.981,.237,light?i%4===0?0xb27b47:0xd8a064:0x34444a,t);
   if(i%3===0){
    r.box(u-dc*.144,2.259,v-ds*.144,.067,6.847,.211,light?0x745137:0x283031,t);
    r.box(u-dc*.361,5.39,v-ds*.361,1.835,.263,.545,0x513d2c,t);
    r.lamp(u-dc*.537,5.211,v-ds*.537,.227,.132,.189,0xffedc6)
   }
   if(!light)for(let h of [.394,2.825,4.74])r.box(u-dc*.16,h,v-ds*.16,.699,.089,.213,0x282d2b,t);
   if(i%2===0)r.hit(u,F-.74,v,1.514,7.439,.28,false,-t)
  }
  for(let j=0;j<2;j++){
   const a=j?3.06:4.712,y=level[j+1];
   const x=X+12.767*Math.cos(a),z=Z+12.767*Math.sin(a);
   r.box(x,y+1.6,z,3.158,3.176,.195,0x1c2b2f,-a-PI/2);
   for(let i of [-1,1]){
    const dx=.735*Math.sin(a)*i-.145*Math.cos(a),dz=-.735*Math.cos(a)*i-.145*Math.sin(a);
    r.box(x+dx,y+1.425,z+dz,1.412,2.72,.104,0x46636a,-a-PI/2);
    r.box(x+dx,y+1.422,z+dz,1.439,.055,.146,0xb5bebe,-a-PI/2)
   }
   r.label(j?'L2':'L1',x-.196*Math.cos(a),y+3.519,z-.196*Math.sin(a),1.62,.703,-a-PI/2,'#fff5de','#473a30');
  }
  for(let h of [6.49,12.88]){
   for(let i=0;i<38;i++){
    const a=i*tau/38;
    r.box(X+12.851*Math.cos(a),h+3.201,Z+12.851*Math.sin(a),.097,6.117,.163,0x334041,-a-PI/2);
    r.box(X+12.844*Math.cos(a),h+.162,Z+12.844*Math.sin(a),2.147,.343,.197,0x595753,-a-PI/2)
   }
  }
  for(let y of [5.693,12.358,19.092])for(let i=0;i<24;i++){
   const a=i*PI/12;
   r.lamp(X+8.28*Math.cos(a),y,Z+8.28*Math.sin(a),.217,.177,.212,0xffefd2)
  }
  r.box(4.868,2.178,7.131,6.820,1.69,.114,0x5b3c29);
  r.label('THE ARC',4.867,2.189,7.066,6.314,1.271,PI,'#fff5df',null,'LEARNING HUB NORTH');
  r.box(-11.676,1.69,-9.705,1.613,5.012,.217,0x36403d);
  r.label('LHN',-11.676,2.755,-9.58,1.529,1.421,0,'#ffffff','#394046','THE ARC');
  r.label('THE ARC',-11.676,2.74,-9.833,1.53,1.126,PI,'#ffffff','#35453f','LEARNING HUB NORTH');
  r.hit(-11.676,F,-9.701,1.609,5.006,.216);
  r.finish()
 }
 function trellis(s,bed,box,ground){
  // Diamond wires, open glazing and pockets of hanging growth visible
  // from the lower walk. Keep the node pattern legible at street level.
  for(let i=0;i<11;i++){
   const z=-20.05+i*3.991,y=ground(27,z),top=4.963+.246*Math.cos(i*.622);
   box(27.397,top,z,.689,.342,4.027,0xdbded3);
   box(27.469,top-.776,z,.795,1.344,4.035,0xe2c6a9);
   box(27.386,y+.402,z,.677,1.678,4.01,0x53584c);
   for(let j=0;j<4;j++){
    const v=z+(j-1.5)*1.002;
    box(27.079,(y+top)*.5,v,.159,top-y,.081,0x7b8276)
   }
   for(let j of [-1,1]){
    const a=[27.863,y+.317,z+j*1.994],b=[27.865,top-.091,z-j*1.994];
    brace(s,a,b,.062,0x6a7a31,5);
    for(let k=0;k<12;k++){
     const q=(k+.5)/12,h=lerp(a[1],b[1],q),v=lerp(a[2],b[2],q);
     bed.push([...s.v(27.941,h-.106*Math.sin(k*4.2),v),.264,.463+.181*Math.sin(k*9.107),.311,k%3?0x628939:0x8bab3c,k*.641])
    }
   }
   for(let j=0;j<6;j++){
    const v=z+(j-2.5)*.669;
    bed.push([...s.v(27.651,top+.189,v),.722,.369,.58,j%2?0x6f993b:0x5c8335,j]);
    if((i+j)%3===0)bed.push([...s.v(27.83,top-.472,v),.327,.816,.481,0x638535,j])
   }
  }
 }
 return {pave,stairs,railArc,fig,commons,trellis}
})();
function theArc(s){
 const outlineCurve=smoothEdge(outline(s),[0,10,13,26],1.74),voidX=-3.75,voidZ=-4.7;
 const inner=s.ring(voidX,voidZ,7.14,56);
 const eave=0x7c7161,satin=0xdddcd6,base=0xa59e94,terrace=0xcdcbc2;
 const roof=shrink(outlineCurve,1.071);
 ArcCourt.pave(s);
 const upper=shrink(outlineCurve,.945);
 const skirt=shrink(outlineCurve,.926);
 const basement=shrink(outlineCurve,.85);
 // Recess the service spaces and keep a through route across the ground plane.
 s.block(22,-1,10,49,-8,13.5,3,0xd6e8ea,terrace,2);
 s.block(-25,-10,14.2,12.3,-6,11.5,2,0xe5d5af,terrace,5);
 s.mass(s.ring(5.3,14.3,8.4,32,.81),-6.5,12,2,0xe1c697,terrace,8);
 for(let [x,z] of basement.filter((_,i)=>i%5===1))s.post(x,-1.1,z,.37,14.4,satin);
 for(let [x,z] of s.ring(voidX,voidZ,9.3,12))s.post(x,-1.12,z,.32,14.4,satin);
 annulus(s,outlineCurve,inner,5.75,6.49,eave,terrace,0xd6c3ac);
 annulus(s,roof,shrink(inner,1.02,voidX,voidZ),19.16,19.79,eave,0xced2ce,0xcab6a2);
 // Continuous double-storey screen, with repeating glass panels behind the metal fins.
 facadeLoop(s,upper,6.38,19.28,2,0xe6f1ef,2,3.2);
 facadeLoop(s,shrink(inner,1.83,voidX,voidZ),6.5,19.28,2,0xb1d4d5,2,2.9);
 arcLouvres(s,upper,outlineCurve,skirt,roof);ArcLight.court(s,outlineCurve);
 // Model the occupied ring as an annulus. The inner void remains navigable from above.
 const clear=s.ring(voidX,voidZ,12.84,56);
 const all=upper.concat(clear);
 const triangles=T.ShapeUtils.triangulateShape(upper.map(p=>new T.Vector2(...p)),[clear.map(p=>new T.Vector2(...p))]);
 for(let [i,j,k] of triangles)recordPrism(s,[all[i],all[j],all[k]],6.44,19.2);
 annulus(s,clear,inner,12.41,12.88,terrace,stone,0xd7d9d6);
 for(let y of [6.49,12.88]){
  ArcCourt.railArc(s,y);
  for(let [x,z] of s.ring(voidX,voidZ,10.2,12))s.post(x,y+3.26,z,.26,6.4,pearl)
 }
 for(let i=0;i<32;i++){
  let a=i*PI/16;
  if(Math.abs(a-2.31)>.23)s.post(voidX+7.18*Math.cos(a),13,voidZ+7.18*Math.sin(a),.023,13.1,0xa1a29f)
 }
 s.belt(roof,roof,19.79,19.962,0xb0a194);
 s.belt(inner,inner,19.79,20.3,iron);
 s.belt(upper,upper,19.8,20.22,0xd3d7d6);
 for(let l=0;l<4;l++){
  const x=8+l*4.4;
  s.box(x,20.3,16,3.65,1.05,11,0x949c9e);
  for(let i=-1;i<=1;i++){
   s.post(x,20.92,16+i*3.33,1.38,.2,0x56616b);
   s.post(x,21.04,16+i*3.33,.43,.16,stone)
  }
 }
 const ground=(x,z)=>height(...s.pt(x,z))-s.base;
 const bed=[],box=Nantah.facade(s);
 let save=seed;seed=7261;
 ArcCourt.stairs(s);ArcCourt.fig(s,bed);ArcCourt.commons(s);
 ArcCourt.trellis(s,bed,box,ground);
 for(let [u,v]of [[1,-28],[8,-29],[18,-34],[-20,-27],[-34,-30]]){
  let h=ground(u,v)+.68;
  for(let j=0;j<12;j++){
   let a=j*tau/12,[x,y,z]=s.v(u+1.74*Math.cos(a),h,v+1.22*Math.sin(a));
   bed.push([x,y,z,.846,.261+rand()*.324,.873,pick([0x76a145,0x5b9045,0x779340]),a])
  }
 }
 Understory.row(bed);seed=save;
  let west=outlineCurve.filter(([x,z])=>z< -19&&x> -30&&x< -5);
 for(let [x,z] of west.filter((p,i)=>i%4===0))s.post(x,1,z,.17,9.5,iron);
 for(let [x,z] of [[1,-28],[8,-29],[18,-34],[-20,-27],[-34,-30]]){
  const g=ground(x,z);
  s.mass(s.ring(x,z,2.3,18,.7),g-.58,1.2,0,0xd3d2c7,0x7da05e)
 }
}

// Finely perforated aluminium screen in front of the double-height curtain wall.
// Mipmaps collapse the perforations to their physical open area at a distance.
function arcLouvres(s,glass,edge,skirt,roof){
 const panels=new Batch(),rail=Nantah.facade(s),col=0xaf9d89;
 const ctx=canvas(256,512);
 ctx.fillStyle='#fffef8';ctx.fillRect(0,0,256,512);
 ctx.globalCompositeOperation='destination-out';
 for(let j=0;j<64;j++){
  for(let i=0;i<16;i++){
   let x=i*16+(j%2?8:0),y=j*8+1;
   ctx.fillRect(x,y,12.92,3.84);
   if(x>242)ctx.fillRect(x-256,y,12.92,3.84)
  }
 }
 ctx.globalCompositeOperation='source-over';
 const map=new T.MeshLambertMaterial({map:texture(ctx,true),vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false});
 map.emissive.setHex(0x685e50);ArcLight.fins(map);
 map.name='The Arc · ventilated sun screen';
 const bronze=0x959490,shade=0x9e9284,edgeTint=0xaea392;
 for(let j=0;j<edge.length;j++){
  let n=(j+1)%edge.length;
  let [a,b]=edge[j],[c,d]=edge[n],len=Math.hypot(c-a,d-b),ang=Math.atan2(d-b,c-a);
  const v=(t,y,r=.995)=>s.v(lerp(a,c,t)*r,y,lerp(b,d,t)*r);
  let [x,z]=glass[j];
  rail(a*.995,12.87,b*.995,.066,12.932,.131,bronze,ang);
  if(j%6===0)s.post(x,12.8,z,.13,13.5,0xe3dfd7);
  if(j%3===0)rail(x*.978,5.725,z*.978,.47,.078,.122,0xfff1cc,ang);
  for(let i=0;i<2;i++){
   let lo=6.49+i*6.35,hi=lo+6.27;
   let k=j%5===1?0xf2eee8:j%5===0?0xd9d8d0:0xe5e4de;
   panels.quad(v(0,lo),v(1,lo),v(1,hi),v(0,hi),k,len/.87,(hi-lo)/1.891);
   s.tops.quad(v(0,lo,.987),v(1,lo,.987),v(1,lo+1.14,.987),v(0,lo+1.14,.987),shade,1,1,s.i);
   s.tops.quad(v(0,hi-1.02,.987),v(1,hi-1.02,.987),v(1,hi,.987),v(0,hi,.987),edgeTint,1,1,s.i);
   s.tops.quad(v(0,hi,1.001),v(1,hi,1.001),v(1,hi+.082,1.001),v(0,hi+.082,1.001),bronze,1,1,s.i);
   for(let y of [lo+1.12,hi-.976]){
    rail((a+c)*.499,y,(b+d)*.499,len+.03,.048,.085,col,ang)
   }
  }
  let w=(t,y)=>[lerp(a,c,t)*1.085,y,lerp(b,d,t)*1.085];
  // Sloped apron, a thin dark band and deep champagne soffit.
  s.tops.quad(v(0,5.81,1.002),v(1,5.81,1.002),s.v(...w(1,5.365)),s.v(...w(0,5.365)),0xbdab99,1,1,s.i);
  s.tops.quad(s.v(...w(0,5.365)),s.v(...w(1,5.365)),s.v(...w(1,5.201)),s.v(...w(0,5.201)),0x817365,1,1,s.i);
  s.tops.quad(v(0,5.7,.96),v(1,5.7,.96),s.v(...w(1,5.201)),s.v(...w(0,5.201)),0xbeae97,1,1,s.i);
  for(let h of [5.609,19.026]){
   let y=h>10?19.16:5.75;
   s.tops.quad(v(0,y-.021,.946),v(1,y-.021,.946),v(1,y-.021,1.07),v(0,y-.021,1.07),j%3?0xbaab95:0xc0b099,1,1,s.i);
   brace(s,[a*.946,y-.035,b*.946],[a*1.07,y-.035,b*1.07],.032,shade,4)
  }
 }
 for(let y of [6.45,12.7,18.9])s.belt(skirt,edge,y,y+.08,0xb7a89c);
 const o=panels.build(map,false,false);o.userData.translucent=true;
 s.belt(shrink(roof,1.0007),shrink(roof,1.0007),19.16,19.363,0x625142)
}
