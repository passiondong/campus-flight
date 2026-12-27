'use strict';
// Wee Cho Yaw Plaza. Least squares, joint centre of both long OSM edges.
// t follows the arc to the south. q is the offset to the west of its datum.
const gaiaAxis=1.33268011;
function geodesicGaia(t,q){
 const R=327.225,u=t/R;
 return [(R+q)*Math.sin(u),(R+q)*Math.cos(u)-R]
}
function gaia(s){
 const G=geodesicGaia,amber=0xb77c47,pine=0xe3b378,oak=0xca915b,light=0xf3e9d6,alu=0xbec0bd,grey=0xb8b7ac;
 const floor=4.1,roof=floor*6,garnet=0x945442,steel=0x3e3936;
 s.base+=1.72;s.b.y+=1.72;
 const local=(t,q,k=0)=>{const j=setAxis(s,...G(t,q),k-t/327.225);j.base=s.base;return j};
 const range=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
 const line=(a,b,q,n=Math.ceil(Math.abs(a-b)/5.7))=>range(a,b,n).map(k=>G(k,q));
 const poly=(a,b,m,n)=>line(a,b,m).concat(line(b,a,n));
 const edge=(a,b,q,y,width,h,col)=>{
  const p=line(a,b,q);
  for(let j=0;j<p.length-1;j++){
   let [x,z]=p[j],[X,Z]=p[j+1];
   s.box((x+X)/2,y,(z+Z)/2,Math.hypot(X-x,Z-z)+.04,h,width,col,Math.atan2(Z-z,X-x))
  }
 };
 const glassRoof=new Batch(),timberStudy=new Batch();
 // Cut into the upper terrace: this keeps the full width of the mapped
 // drop-off lane clear. In local coordinates that lane runs near z = -29.
 const foot=outline(s),lip=14.65,half=6.25;
 const i=foot.findIndex(([x,z],k)=>z<-18&&x>half&&foot[(k+1)%foot.length][0]<-half);
 if(i>=0){
  const [x,z]=foot[i],[X,Z]=foot[(i+1)%foot.length];
  const curb=u=>[u,lerp(z,Z,(u-x)/(X-x))];
  foot.splice(i+1,0,curb(half),[half,-lip],[-half,-lip],curb(-half))
 }
 walkPlate(s,foot,-10.5,0,grey,0xcac7be,0x7f827b);
 const spans=[-84,-59.5,-42,-10.5,14,35,63,84];
 const crossings=level=>spans.filter(t=>level!==3&&level!==4||Math.abs(t)>72);
 // Rail infill is instanced at close range. Each bay has a simple solid
 // collision strip. Gaps follow the bridge schedule on the current floor.
 const rows=[],rail=(site,points,y)=>{
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[X,Z]=points[i],L=Math.hypot(X-x,Z-z);
   if(L<.1)continue;
   const a=Math.atan2(Z-z,X-x),u=(X+x)*.5,v=(Z+z)*.5;
   const [U,V]=site.pt(u,v),n=Math.ceil(L/3.65);
   for(let k=0;k<n;k++){
    const h=(k+.5)/n,[p,q]=site.pt(lerp(x,X,h),lerp(z,Z,h));
    rows.push([p,site.base+y,q,L/n,1,1,0xffffff,-site.angle-a])
   }
   recordBox(U,site.base+y+.54,V,L,1.08,.16,site.angle+a)
  }
 };
 const railKit=new ModelParts();
 railKit.cuboid(0,1.064,0,1,.088,.121,0x85523a);
 railKit.cuboid(0,.061,0,1,.11,.085,0xf0ede3);
 railKit.cuboid(-.49,.55,0,.019,.99,.055,light);
 const simple=railKit.geometry();
 for(let k=1;k<16;k++){
  const x=-.49+k/16;
  railKit.quad([x-.006,.095,0],[x+.006,.095,0],[x+.006,1.04,0],[x-.006,1.04,0],0xf5f1e7)
 }
 // The two galleries have an exposed timber frame below the skylights,
 // horizontal sun screens around the open courts and pale concrete cores.
 for(let side of [-1,1]){
  const east=side===-1,a=east?-100.18:-86.91,b=east?88.34:100.87;
  const outer=east?-19.69:28,inner=east?-6:10.22,porch=inner-side*2.63;
  const length=outer-inner,leave=east?10.49:11.04;
  // The lower passage from the drop-off is open on both sides.
  for(let [l,r] of [[a,-leave],[leave,b]]){
   const p=poly(l,r,Math.min(inner,outer),Math.max(inner,outer));
   facadeLoop(s,p,0,roof,6,0xaba6a3,2,2.37);recordPrism(s,p,0,roof)
  }
  const link=poly(-leave,leave,Math.min(inner,outer),Math.max(inner,outer));
  facadeLoop(s,link,floor+.13,roof,5,0xb4bfc0,2,2.4);
  recordPrism(s,link,floor+.13,roof);s.cap(link,floor+.12,pine);
  for(let i=1;i<=6;i++){
   const y=floor*i;
   walkPlate(s,poly(a,b,Math.min(inner,porch),Math.max(inner,porch)),y-.31,y,oak,light,pine);
   edge(a,b,outer+side*.74,y-.113,1.72,.235,0xc89364);
   edge(a,b,outer+side*1.58,y-.034,.12,.134,0xe2d9c7);
   edge(a,b,outer+side*.1,y-.424,.24,.398,steel);
   edge(a,b,inner-side*.27,y-.43,.66,.51,amber);
   edge(a,b,porch,y-.26,.37,.46,0xd29f71);
   edge(a,b,porch+side*.15,y-.58,.25,.29,steel);
   if(i<6){
    let start=a;
    // The half-turn stair on each end lands on one gallery only.
    const openings=east?[-87.73,...crossings(i)]:[...crossings(i),88.65];
    for(const end of openings){
     if(end-1.68>start+.1)rail(s,line(start,end-1.68,porch,Math.ceil((end-1.68-start)/3.4)),y);
     start=end+1.68
    }
    if(start<b)rail(s,line(start,b,porch),y)
   }
   for(let [u,v] of [[-54.25,-43.75],[43.75,57.75]]){
    for(let k=0;k<5;k++)edge(u,v,porch-side*.335,y-.48-k*.142,.17,.06,0x593e31)
   }
  }
  const along=range(east?-99.75:-85.75,east?85.75:99.75,53);
  for(let i=0;i<along.length;i++){
   const t=along[i],post=local(t,outer+side*.74);
   const col=[0x9f623d,0xb3754b,0xaa6941,0xa76b43][i%4],cut=Math.abs(t)<leave?floor:0;
   // One deep blade per structural bay. The light nose and dark reveal
   // stay distinct when looking almost parallel to the facade.
   const core=(east?[7,22,35,49]:[5,19,30,46]).includes(i);
   if(core){
    post.box(0,roof/2,side*.16,5.7,roof+.17,1.97,0xedece6);
    for(let k=0;k<6;k++){
     const dx=(k%2?.97:-.97)*side,y=(k+.56)*floor;
     post.box(dx,y,side*1.165,1.31,1.65,.102,0x464d4e);
     for(let n=-3;n<=3;n++)post.box(dx,y+n*.214,side*1.233,1.29,.093,.12,0xa6a6a0)
    }
   }else{
    post.box(0,(roof+cut)*.5,0,.43,roof-cut,1.54,col);
    post.box(0,(roof+cut)*.5,side*.773,.33,roof-cut,.058,0xd59c6d);
    ModelSurface.blades(timberStudy,post,0,(roof+cut)*.5,side*.022,.435,roof-cut,1.596,side,i%3?0xc08c65:0xba8153)
   }
   if(i<along.length-1)ModelSurface.facade(timberStudy,post,side,floor,outer,Math.abs(t+1.75)<leave,t,along[i+1]);
   const colln=local(t,porch);
   const postColour=[0xdca877,0xd6a272,0xdeaf82,0xe1ad7a][i%4];
   colln.box(0,roof*.5,0,.5,roof,.53,postColour);
   colln.box(0,.094,0,.544,.188,.581,0x979080);
   if(Math.abs(t)>leave+1){
    const node=local(t,inner);
    node.box(0,roof*.5,-.17*side,.34,roof,.4,amber);
    if(i<along.length-1){
     for(let n=0;n<4;n++)node.box(1.71,2.82+n*.181,-side*.27,3.51,.077,.23,0x966140);
     node.box(1.71,3.44,-side*1.23,2.04,.088,.22,0xfff5d5)
    }
   }
   for(let k=1;k<=2;k++){
    colln.box(0,k*floor-.483,side*1.29,.42,.412,2.66,pine);
    for(let j=0;j<4&&i<along.length-1;j++)
     colln.box(.44+j*.87,k*floor-.765,side*1.3,.251,.047,2.31,0xd7d4c9)
   }
  }
  // Rooftop photovoltaics are schematic rows. Mechanical rooms interrupt the rows.
  const full=poly(a-.24,b+.24,Math.min(outer+side*1.54,porch),Math.max(outer+side*1.54,porch));
  walkPlate(s,full,roof-.19,roof+.22,0x958e84,0xc3c1b8,pine);
  edge(a,b,outer+side*1.58,roof+.31,.29,.58,light);
  for(let k=0;k<39;k++){
   let t=lerp(a+2.9,b-2.9,k/38),z=(outer+inner)*.5;
   const pl=local(t,z);
   if([5,21,34].includes(k)){pl.block(0,0,3.71,10,roof+.26,1.27,0,grey,alu);continue}
   const w=east?4.19:4.65;
   pl.box(0,roof+.39,0,w+.12,.17,east?10.91:13.51,alu);
   let n=east?5:6;
   for(let j=0;j<n;j++){
    let q=(j-(n-1)*.5)*2.21;
    for(let sign of [-1,1])pl.box(sign*w*.25,roof+.52,q,w*.5-.06,.09,2.12,(j+k)%3?0x324552:0x425d6a)
   }
  }
  // Pale concrete end walls and a regular run of classroom doors along the atrium.
  for(let t of [a,b]){
   let tip=local(t,(outer+inner)*.5);
   tip.box(0,roof/2,0,.37,roof+.17,Math.abs(length)+.72,light);
   for(let i=0;i<2;i++)tip.box(0,roof-2.31,i*2.02-1,.46,1.43,1.71,0x526f75)
  }
  for(let t of [-78,-61,-39,-14,16,32,61,78]){
   let room=local(t,inner,side===1?PI:0);
   room.box(0,1.62,.18,2.55,3.23,.36,0xa36640);
   for(let d of [-1,1]){
    room.box(.58*d,1.37,.391,1.12,2.72,.079,0x3d5256);
    room.box(.19*d,1.03,.46,.047,.61,.07,light)
   }
   room.box(.03,3.02,.42,1.75,.29,.068,0xd5b387)
  }
 }
 // Retain the high east bank in two planted terraces instead of a tall
 // exposed foundation. Both ledges stop short of the drop-off lane.
 for(const [a,b] of [[-98,-13.5],[13.5,86]]){
  for(let j=0;j<2;j++){
   const q=-21.29-j*1.55,y=-1.65-j*1.89;
   const p=poly(a,b,q,j?q+1.575:-19.09);
   s.mass(p,-9,y+9,0,j?0xa29f8f:0xaeada4,0x5e773c);
   edge(a,b,q,y-.058,.14,.18,0xd4cdb9);
   curtainPlants(s,line(a,b,q+.53),y,2.74,j?.86:1.08,true);
   curtainPlants(s,line(a,b,q-.077),y+.04,2.23,.77)
  }
 }
 // Upper walkways span an otherwise unobstructed atrium.
 for(let t of spans){
  const a=local(t,2);
  for(let j=1;j<6;j++){
   if(!crossings(j).includes(t))continue;
   const y=j*floor;
   a.box(0,y-.55,0,3.37,.69,12,amber);
   deckSlab(a,0,0,3.56,11.6,y,.24,light);
   for(let u of [-1,1]){
    rail(a,[[u*1.67,-5.37],[u*1.67,5.59]],y)
   }
  }
 }
 const railMat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 tileRows(rows,simple,railMat,{cast:false,max:340,span:105,detail:{geo:railKit.geometry(),mat:railMat,distance:62}});
 // Keep both planted courts open to the sky. The central skylight is
 // carried by the third timber portal, with a shallow, two-sided ridge.
 // Two unglazed slots clear the existing fly-through at x=-18 and +37.
 for(let [a,b] of [[-82.25,-54.25],[-40.25,-22.75],[-15.75,33.25],[57.75,82.25]]){
  const points=range(a,b,Math.round((b-a)/3.5)),y=3*floor;
  const glazing=(t,q)=>{
   const [x,z]=G(t,q);
   return s.v(x,y+.31+.52*(1-Math.abs(q-2.1)/5.6),z)
  };
  for(let k=0;k<points.length;k++){
   const u=points[k],beam=local(u,2.1);
   beam.box(0,y-.376,0,.48,.776,11.32,0xe0af7f);
   for(let d of [-1,1]){
    brace(beam,[0,y+.825,0],[0,y+.31,d*5.56],.092,steel,4);
    beam.box(0,y+.142,d*5.38,.19,.37,.19,steel)
   }
   if(!k)continue;
   const v=points[k-1];
   for(let q of [-3.45,2.1])
    glassRoof.quad(glazing(v,q),glazing(u,q),glazing(u,q+5.55),glazing(v,q+5.55),0xa8c7ce);
   recordPrism(s,poly(v,u,-3.47,7.66),y-.77,y+.82)
  }
  for(let q of [-3.42,-.68,2.1,4.88,7.62])
   edge(a,b,q,y+.31+.52*(1-Math.abs(q-2.1)/5.6),.089,.123,steel)
 }
 const canopy=glassRoof.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.35,depthWrite:false}),false,false);
 canopy.name='Wee Cho Yaw Plaza • atrium roof';
 // Daylit stair bays at the ends. Treads are divided into two flights.
 for(let t of [-92.78,93.66]){
  let core=local(t,2,t<0?PI/2:-PI/2);
  core.mass(rectangle(0,1.46,15.56,1.07),0,roof,0,garnet,0x825f44);
  for(let i=0;i<6;i++){
   const y=i*floor;
   deckSlab(core,0,-1.1,15.37,3.71,y,.36,0xc2b8a8);
   for(let j=0;j<=5;j++)core.box(0,y+.45+j*.63,.91,15.44,.03,.074,0x75483b);
   if(i===5)break;
   deckSlab(core,3.83,-5.04,2.625,4.19,y+2.05,.29,light);
   deckSlab(core,-4.27,-5.07,3.62,4.35,y+4.1,.29,light);
   for(let half=0;half<2;half++){
    let v=-3.94-half*2.12,d=half===0?1:-1;
    for(let step=0;step<12;step++){
     let h=y+2.05*(half+(step+1)/12);
     const x=(step-5.5)*.423*d;
     core.box(x,h-.125,v,.44,.25,2.04,0xc99b6a);
     // Thin decks leave usable headroom under the return flights.
     const tread=rectangle(x,v,.44,2.04).map(p=>core.pt(...p));
     addShape(tread,core.base+h-.25,core.base+h,()=>core.base+h)
    }
    for(let j of [-1,1]){
     brace(core,[-2.54*d,y+2.05*half+1,v+j*.96],[2.54*d,y+2.05*(half+1)+1,v+j*.96],.042,0xdfdcd1);
     for(let i=0;i<10;i++)core.box((i-4.5)*.51*d,y+2.05*(half+i/10)+.6,v+j*.96,.043,1.01,.047,alu)
    }
   }
  }
 }
 // Curved study screens in the atrium retain an open sightline for both
 // the pedestrian start and the existing fly-through. Alternate open bays
 // have a low red ledge instead of a full-height wall.
 for(let [t,q,d] of [[-70,4.7,1],[-26,4.7,1],[25,-.76,-1],[72,-.76,-1]]){
  const screen=local(t,q);
  const z=x=>d*(.042*x*x-.31),pts=[];
  for(let j=0;j<=40;j++){
   const x=-5+.25*j,v=z(x),open=j>=12&&j<=27;
   const strut=(a,b)=>brace(screen,[x+.66*a/2.68,a,v],[x+.66*b/2.68,b,v],.062,j%2?0xf0c488:0xd2a36c,4);
   if(open){
    strut(.03,.99);strut(2.27,2.68)
   }else strut(.03,2.68);
   if(j%4===0)pts.push([x,v])
  }
  for(let j=1;j<pts.length;j++){
   const [x,Z]=pts[j-1],[X,V]=pts[j],u=(x+X)/2,v=(Z+V)/2,L=Math.hypot(X-x,V-Z)+.04;
   const a=Math.atan2(V-Z,X-x);
   screen.box(u+.66,2.705,v,L,.105,.225,0x96613c,a);
   screen.box(u+.25,.983,v,L,.093,.66,0x983d2a,a);
   recordBox(...screen.v(u+.25,.54,v),L,1.08,.355,screen.angle+a)
  }
 }
 const chairs=[];
 for(let t of [-80,-75.8,-71.6,-62,-36,-31.8,-27.6,-23.4,-19.2,19.5,23.7,27.9,32.1,71.3,75.5,79.7]){
  const a=local(t,2);
  for(let q of [-3.41,3.41]){
   if(q>0&&((t<-19&&t>-34)||(t<-63&&t>-78))||q<0&&((t>18&&t<33)||(t>65&&t<79)))continue;
   commonTable(a,0,q,.01,chairs,0,6,0xd3a669)
  }
 }
 bistroChairs(chairs);
 for(let t of [-48,50]){
  const court=local(t,2);
  const ring=court.ring(0,0,3.45,28,1.09);
  court.mass(ring,.011,.53,0,grey,0x647745);
  for(let i=0;i<32;i++){
   const a=tau*i/32;
   court.box(3.7*Math.cos(a),.63,3.94*Math.sin(a),.72,.14,.825,oak,a)
  }
  for(let [x,z,m] of [[-1.18,-1.13,77],[1.63,1.06,55],[1.64,-1.31,48],[-1.17,1.22,37]])planted.push([...court.pt(x,z),m,1,s.base+.55]);
  for(let j=0;j<4;j++)curtainPlants(court,court.ring(0,0,1.14+j*.52,21),.6,2.61,1.24,true)
 }
 // Compensate for the six-metre terrain rise beside the eastern driveway.
 // Both stairs meet the heightfield, independently of the timber canopy.
 const east=local(0,0,PI),west=local(0,0),run=.317,n=34,step=lip+run/2;
 const low=east.stairs(0,step,half*2,0,n,run,.44);
 landingRail(east,0,step,half*2-.24,0,low,n,run);
 const bottom=west.stairs(0,28.07,12.6,0,7,.36,.55);
 landingRail(west,0,28.07,12.34,0,bottom,7,.36);
 for(let d of [-1,1]){
  // End the side ledges with a rail rather than a drop into the stair cut.
  east.box(d*6.41,.45,17.21,.154,.98,5.09,0xaba69a);
  east.box(d*6.41,1.01,17.21,.183,.126,5.15,amber);
  balustrade(east,[[d*6.41,19.6],[d*10.18,19.6]],0,1.07,alu,true);
  west.box(d*9.26,1.89,27.79,.63,4.24,.61,amber);
  west.box(d*9.26,3.64,28.92,.47,.56,3.18,amber);
  planter(west,d*7.97,-1.72,29.44,2.68,3.11,2.07,0xc7c1b3,0x58703d,29)
 }
 const drive=D.b.find(b=>b.id===1148733066);
 if(drive){
  const shell=drive.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
  // The mapped roof is its own footprint. Drop the canopy to line up with
  // the lower road. Front and back rows sit entirely outside the carriageway.
  walkPlate(s,shell,1.08,1.39,oak,0xbab9ac,pine,false);
  for(let j=0;j<6;j++){
   const x=(j-2.5)*3.7;
   east.box(x,.83,26.78,.393,.548,14.13,amber);
   for(let z of [22.32,32.72]){
    if(z===22.32&&Math.abs(x)<6.6)continue;
    const g=height(...east.pt(x,z))-east.base;
    east.box(x,(g+.94)/2,z,.56,.94-g,.68,0xb67d4d);
    east.box(x,g+.19,z,.691,.73,.796,0xd4d2c8)
   }
  }
  for(let z of [22.32,32.72])east.box(0,.758,z,20.21,.664,.55,0xb47f53);
  for(let j=-5;j<=5;j++){
   const x=j*1.83;
   east.box(x,1.016,26.76,.071,.117,13.88,0xd7b386);
   if(j%2)for(let z of [23.5,27,30.5])east.box(x,.914,z,.156,.085,.58,0xffefd6)
  }
  east.box(0,1.253,34.18,22.04,.79,.38,0x80502e);
  east.sign('WEE CHO YAW PLAZA',0,1.25,34.397,15.47,.811,'#ffefd3');
  // Shallow stepped reflecting pool facing the lower sidewalk. Short
  // chords approximate the bow without any texture or water shader.
  const bed=(r,h,tint,bottom)=>{
   const front=range(-8.38,8.38,12).map(x=>[x,r+.009*x*x]);
   const p=[[-8.38,34.2],[8.38,34.2],...front.reverse()];
   east.mass(p,bottom,h-bottom,0,0x949a98,tint)
  };
  bed(43.2,-7.03,0x7d8987,-8.4);
  bed(42.88,-6.972,0x759c9c,-7.03);
  for(let i=6;i>=0;i--)bed(34.93+i*.81,-6.171-i*.11,i%2?0x9db3b0:0x9aafaa,i===6?-6.972:-6.281-i*.11);
  for(let d of [-1,1]){
   const x=d*9.54;
   const h=east.stairs(x,34.74,2.29,-6.36,11,.874,.56);
   planter(east,d*11.99,h-.57,38.6,2.55,7.71,1.35,0xa9a997,0x617b45,54)
  }
 }
 ModelSurface.cover(timberStudy,ModelSurface.timber(),'Glulam sun fins and grille panels');
 ModelSurface.gallery(s);
 west.box(0,3.83,29.85,21.44,1.36,.84,0x644c3b);
 west.box(0,3.91,29.16,21.74,.267,2.77,pine);
 west.sign('NANYANG  BUSINESS  SCHOOL',0,3.84,30.3,19.7,1.26);
 for(let t of [-12.79,12.79]){
  let j=local(t,10.19,PI);
  j.box(0,1.83,-.39,5.88,3.66,.87,0x65391f);
  lobby(j,0,.05,.01,5.64,3,oak,0x466569,3.21)
 }
}
