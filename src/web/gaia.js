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
 const lower=0,floor=4.1,roof=floor*6,concrete=0xc6c4ba,garnet=0x945442;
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
 const glassRoof=new Batch();
 // One foundation aligned on the upper plaza, with an exposed base on the lower road.
 let foot=outline(s);
 walkPlate(s,foot,-10.5,0,grey,0xcac7be,0x7f827b);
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
   edge(a,b,outer+side*.67,y-.13,1.59,.29,i<4?light:grey);
   edge(a,b,inner-side*.27,y-.43,.66,.51,amber);
   edge(a,b,porch,y-.28,.35,.44,oak);
   if(i<6){
    balustrade(s,line(a,b,porch,33),y+.01,1.04,alu,true,true);
    edge(a,b,porch,y+1.08,.082,.097,amber)
   }
  }
  const along=range(a+.65,b-.65,53);
  for(let i=0;i<along.length;i++){
   const t=along[i];
   const post=local(t,outer+side*.74);
   const col=i%4===1?0x9f623d:0xae7146,cut=Math.abs(t)<10.46?floor:0;
   post.box(0,(roof+cut)*.5,0,.39,roof-cut,1.09,col);
   for(let k of [-1,1]){
    if(i===0&&k<0||i===along.length-1&&k>0)continue;
    post.box(k*1.17,(roof+cut)*.5,side*.05,.117,roof-cut,.78,0xd3975e)
   }
   if(Math.abs(t)>11.4&&i%6===2){
    post.box(0,roof*.5,side*.34+length*-.49,1.69,roof+.17,Math.abs(length)+.48,0xe1dccf)
   }
   const colln=local(t,porch);
   if(i%2===0){
    const postColour=[0xcf995f,0xc38954,0xd19b68,0xcc955e][i/2%4];
    colln.box(0,roof*.5,0,.57,roof,.57,postColour);
    for(let y of [2.44,2.7])colln.box(0,y,0,.58,.036,.58,amber);
    for(let u of [-1,1]){
     colln.box(u*.2,3.1,-side*.293,.042,6.17,.015,0xb98250)
    }
    colln.box(0,.176,0,.601,.352,.601,0x686356)
   }
   if(Math.abs(t)>11.02){
    const node=local(t,inner);
    if(i<along.length-1){
     for(let n=0;n<4;n++)node.box(1.71,2.82+n*.181,-side*.27,3.51,.077,.23,0x966140);
     node.box(1.71,3.44,-side*1.23,2.04,.088,.22,0xfff5d5)
    }
    node.box(0,roof*.5,-.17*side,.34,roof,.4,amber)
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
 // Upper walkways span an otherwise unobstructed atrium.
 for(let t of [-88,-66,-37,-10,14,37,66,88]){
  const a=local(t,2);
  for(let j=1;j<6;j++){
   if((j===3||j===4)&&Math.abs(t)<72)continue;
   const y=j*floor;
   a.box(0,y-.55,0,3.37,.69,12,amber);
   deckSlab(a,0,0,3.56,11.6,y,.24,light);
   for(let u of [-1,1]){
    balustrade(a,[[u*1.67,-5.04],[u*1.67,5.04]],y,1.05,alu,true);
    a.box(u*1.67,y+1.06,0,.129,.081,10.23,oak)
   }
  }
 }
 // Where the courtyards break the roof there is a clear path down to the trees.
 for(let [a,b] of [[-87.21,-31.2],[-15.35,37.13],[54.86,88.67]]){
  let points=range(a,b,Math.ceil((b-a)/2.54));
  for(let k=0;k<points.length;k++){
   const u=points[k];
   let beam=local(u,2);
   beam.box(0,roof-.39,0,k%2?.14:.55,k%2?.31:.91,11.71,k%2?0x788288:pine);
   if(!k)continue;
   const pt=(t,q)=>s.v(...[G(t,q)[0],roof+.07,G(t,q)[1]]);
   let v=points[k-1];
   glassRoof.quad(pt(v,-3.57),pt(u,-3.57),pt(u,7.78),pt(v,7.78),0x9bc6d6);
   recordPrism(s,poly(v,u,-3.53,7.65),roof-.65,roof+.11)
  }
  for(let q of [-1.88,.04,2,3.96,5.88])edge(a,b,q,roof+.09,.092,.21,0x636e73)
 }
 const canopy=glassRoof.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.47,depthWrite:false}),false,false);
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
   deckSlab(core,3.83,-5.04,2.54,4.17,y+2.05,.29,light);
   deckSlab(core,-3.69,-5.07,2.58,4.23,y+4.1,.29,light);
   for(let half=0;half<2;half++){
    let v=-3.94-half*2.12,d=half===0?1:-1;
    for(let step=0;step<12;step++){
     let h=y+2.05*(half+(step+1)/12);
     core.box((step-5.5)*.423*d,h-.126,v,.44,.25,2.04,0xc99b6a)
    }
    for(let j of [-1,1]){
     brace(core,[-2.54*d,y+2.05*half+1,v+j*.96],[2.54*d,y+2.05*(half+1)+1,v+j*.96],.042,0xdfdcd1);
     for(let i=0;i<10;i++)core.box((i-4.5)*.51*d,y+2.05*(half+i/10)+.6,v+j*.96,.043,1.01,.047,alu)
    }
   }
  }
 }
 for(let t of [-58.5,-4.02,18.12,52.38]){
  const baffle=local(t,4.84);
  for(let j=0;j<15;j++){
   const x=(j-7)*.377;
   baffle.box(x,1.38,0,.082,2.75,.26,j%2?0xb88454:0xc9945e,-.13+j%2*.26)
  }
  baffle.box(0,2.76,0,5.49,.08,.24,0x775335)
 }
 const chairs=[];
 for(let t of [-80,-75.8,-71.6,-56,-51.8,-47.6,-43.4,-19.5,19.5,23.7,27.9,32.1,71.3,75.5,79.7]){
  const a=local(t,2);
  for(let q of [-3.41,3.41])commonTable(a,0,q,.01,chairs,0,6,0xd3a669)
 }
 bistroChairs(chairs);
 for(let t of [-23.13,45.92]){
  const court=local(t,2);
  const ring=court.ring(0,0,3.45,28,1.09);
  court.mass(ring,.011,.53,0,grey,0x647745);
  for(let i=0;i<32;i++){
   const a=tau*i/32;
   court.box(3.7*Math.cos(a),.63,3.7*Math.sin(a),.78,.14,.692,oak,a)
  }
  for(let [x,z,m] of [[-1.18,-1.13,77],[1.63,1.06,55],[1.64,-1.31,48],[-1.17,1.22,37]])planted.push([...court.pt(x,z),m,1,s.base+.55]);
  for(let j=0;j<4;j++)curtainPlants(court,court.ring(0,0,1.14+j*.52,21),.6,2.61,1.24,true)
 }
 // The west entrance negotiates the steeper slope via broad stairs.
 const east=local(0,-19.34,PI),west=local(0,27.62);
 east.stairs(0,.46,17.9,0,30,.324,2.1);
 west.stairs(0,.66,17.8,0,9,.38,1.81);
 for(let x of [-9.26,9.26]){
  west.box(x,1.81,.42,.63,4.6,.61,amber);
  east.box(x,1.59,.24,.76,4.17,.7,amber);
  east.box(x,-2.53,4.81,.53,5.28,10.41,light);
  for(let j=0;j<3;j++)east.box(x,-1.3,2.89+j*4,.61,10.03,.63,oak)
 }
 // The small mapped polygon over the driveway is integrated into this entrance.
 const drive=D.b.find(b=>b.id===1148733066);
 if(drive){
  const shell=drive.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
  walkPlate(s,shell,3.79,4.21,oak,0xbab9ac,pine,false);
  for(let j=0;j<8;j++)east.box(-8.37+2.39*j,3.62,7.45,.32,.46,15.26,amber);
  const banner=local(0,-34.21,PI);
  banner.box(0,3.87,.28,22.41,1.76,.79,0x80502e);
  banner.sign('WEE CHO YAW PLAZA',0,3.87,.76,18.4,1.57,'#ffefd3')
 }
 west.box(0,3.83,2.23,21.44,1.36,.84,0x644c3b);
 west.sign('NANYANG  BUSINESS  SCHOOL',0,3.84,2.72,19.7,1.26);
 for(let t of [-12.79,12.79]){
  let j=local(t,10.19,PI);
  j.box(0,1.83,-.39,5.88,3.66,.87,0x65391f);
  lobby(j,0,.05,.01,5.64,3,oak,0x466569,3.21)
 }
}
