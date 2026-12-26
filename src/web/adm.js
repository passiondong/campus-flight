'use strict';
// ADM uses the measured plan on each side, not a constant-width offset.
// The same triangles drive the visible surface, flight contacts and walking.
let admRidge=[];
function grassFaculty(s){
 const p=outline(s),P=i=>typeof i==='number'?p[i]:i;
 const steel=0xa1afb2,cream=0xf1f0e7,alu=0x6e7e83,slate=0x4e6066;
 const turf=0x87ad4b,edge=0x89918c;
 const floor=pt=>height(...s.pt(...pt))-s.base;
 const make=(elev,row)=>{
  const pt=P(row);return new V(pt[0],elev??floor(pt)+.083,pt[1])
 };
 function rampTriangle(A,B,C,col){
  const v=[A,B,C].map(a=>s.v(a.x,a.y,a.z));
  s.tops.tri(...v,col,undefined,s.i);
  const [a,b,c]=v,dx=b[0]-a[0],dz=b[2]-a[2],du=c[0]-a[0],dv=c[2]-a[2];
  const det=dx*dv-dz*du;if(Math.abs(det)<.001)return;
  const dy=b[1]-a[1],dh=c[1]-a[1];
  const k=(dy*dv-dh*dz)/det,l=(dh*dx-dy*du)/det;
  addShape(v.map(q=>[q[0],q[2]]),s.base-9,Math.max(a[1],b[1],c[1]),(x,z)=>a[1]+(x-a[0])*k+(z-a[2])*l)
 }
 const v=(a,y=a.y)=>s.v(a.x,y,a.z);
 const pt=(a,d=0)=>[a.x,a.y+d,a.z];
 function glassEdge(a,b,q,r,guard,j,finish=true){
  const lo=-7.08;
  const high=v(a,a.y-.65),High=v(b,b.y-.65);
  const X=q/14.5,U=r/14.5,y=(lo+.34)/15.4,Y=(a.y-.31)/15.4,V1=(b.y-.31)/15.4;
  s.walls[2].tri(v(a,lo),v(b,lo),High,0x93bfc6,[X,y,U,y,U,V1],s.i);
  s.walls[2].tri(v(a,lo),High,high,0x93bfc6,[X,y,U,V1,X,Y],s.i);
  s.tops.quad(high,High,v(b),v(a),cream,1,1,s.i);
  if(!finish)return;
  brace(s,pt(a),pt(b),.096,edge,4);
  const base=floor([a.x,a.z])-.21;
  if(a.y>base+.7)brace(s,[a.x,base,a.z],pt(a,-.52),j%4===0?.122:.061,j%4===0?steel:slate,4);
  for(let y of [-.46,3.39,7.24,11.09,14.94]){
   if(y+.51<Math.min(a.y,b.y))brace(s,[a.x,y,a.z],[b.x,y,b.z],.119,alu,4)
  }
  if(!guard||a.y<base+.71)return;
  if(j%2===0)brace(s,pt(a),pt(a,.85),.043,alu,5);
  brace(s,pt(a,.83),pt(b,.83),.047,steel,5);
  for(let y of [.31,.56])brace(s,pt(a,y),pt(b,y),.023,steel,4)
 }
 function wing(knots,name){
  const path=index=>new T.CatmullRomCurve3(knots.map(a=>make(a[2],a[index])),false,'catmullrom',.41);
  const A=path(0),B=path(1),n=(knots.length-1)*10;
  let a=A.getPoint(0),b=B.getPoint(0),q=0,r=0;
  const cap=(u,w)=>glassEdge(u,w,0,u.distanceTo(w),false,1,false);
  cap(a,b);
  for(let j=1;j<=n;j++){
   const t=j/n,u=A.getPoint(t),w=B.getPoint(t);
   const green=new T.Color(turf).multiplyScalar(.983+.021*Math.sin(.169*j)+.008*Math.cos(.649*j));
   rampTriangle(a,b,u,green);rampTriangle(b,w,u,green);
   const main=name==='north',near=name==='south';
   glassEdge(a,u,q,q+a.distanceTo(u),main?(t<.178||t>.347):near&&(t<.185||t>.55),j);
   glassEdge(b,w,r,r+b.distanceTo(w),main?(t<.135||t>.341):near&&(t<.142||t>.288),j);
   if(main||near){
    for(let k of [.04,.96]){
     let m=a.clone().lerp(b,k),M=u.clone().lerp(w,k);
     brace(s,pt(m,.021),pt(M,.021),.117,0xc6c5a6,4)
    }
   }
   if(main){
    if(j===1)admRidge.push(s.v(...pt(a.clone().lerp(b,.5))));
    admRidge.push(s.v(...pt(u.clone().lerp(w,.5))))
   }
   q+=a.distanceTo(u);r+=b.distanceTo(w);a=u;b=w
  }
  cap(a,b)
 }
 admRidge=[];
 // The two lawns emerge from the ground at four tips and meet above the western lobby.
 wing([[11,12,null],[10,13,3.08],[9,14,7.45],[7,15,13.21],[5,[-24,20],16.42],[85,42,18.19],[[ -32,-12],43,18.4],[67,44,18.21],[66,45,17.4],[65,46,15.43],[63,48,12.47],[61,50,8.9],[59,52,4.42],[57,53,-.16],[55,54,null]],'north');
 wing([[0,89,null],[1,87,3.53],[2,85,6.46],[3,[-33,10],9.97],[5,41,13.33],[15,40,14.98],[23,38,15.23],[25,37,14.13],[27,36,11.61],[28,35,9.07],[29,34,5.43],[30,33,.54],[31,32,null]],'south');
 // Narrow perimeter step flights on the two secondary spurs.
 function stepWing(points,lo,hi){
  const n=68,U=points.map((p,i)=>new T.CatmullRomCurve3(p.map(a=>make(0,a)),false,'catmullrom',.42));
  for(let j=0;j<n;j++){
   const t=j/n,t1=(j+1)/n,a=U[0].getPoint(t),b=U[1].getPoint(t),c=U[1].getPoint(t1),d=U[0].getPoint(t1);
   let H=lerp(lo,hi,(j+1)/n);
   walkPlate(s,[a,b,c,d].map(v=>[v.x,v.z]),-4.61,H,0xbdbcb0,j%3?0xe5dfcd:0xccc8bb,edge);
   for(let [p,q] of [[a,d],[b,c]]){
    brace(s,[p.x,H+.86,p.z],[q.x,H+1.04,q.z],.064,steel,5);
    if(j%5===0)brace(s,[p.x,H,p.z],[p.x,H+.84,p.z],.056,steel,4)
   }
  }
 }
 stepWing([[73,75,77,79,81,[ -39,-8]],[72,70,69,68,67,[-24,-13]]],floor(p[72])+.15,14.36);
 stepWing([[21,20,19,18,17],[22,23,[-6,37],[-11,36],[-17,35]]],floor(p[22])+.11,13.61);
 // A level internal court. The trough is a dedicated plan polygon rendered
 // by the same reflection system as the large lakes.
 const fore=[[-20,3],[-9,-10],[6,-20],[19,-24],[33,-24],[43,-17],[34,1],[26,11],[15,17],[1,20.3],[-16,18.5],[-20.3,12]];
 walkPlate(s,fore,-6.16,-.67,0xb4b2ab,0xbdbdb4,slate);
 const island=[[-11.78,5.49],[-7.45,.43],[-1.75,-5.39],[7.41,-8.68],[19,-6.76],[30.35,-.7],[24.1,7.46],[13.6,12.66],[3.8,15.18],[-4.5,15.06],[-10.13,12.31]];
 walkPlate(s,island,-.69,-.18,edge,0xe5d9bb,edge);
 // NTU ADM, 2020 orientation and 2022 school brochure covers. Curved
 // seating facing the island, with a clear passage along the water.
 const arc=(r,t)=>[1.18+r*Math.cos(t),4.64+r*Math.sin(t)];
 for(let j=0;j<3;j++){
  const radius=8.94+.76*j;
  const arcRow=r=>Array.from({length:17},(_,k)=>arc(r,lerp(-1.14,.822,k/16)));
  const points=arcRow(radius).concat(arcRow(radius+.758).reverse());
  walkPlate(s,points,-.706,-.03+.154*j,0x9a907b,0xe2d8c4,slate)
 }
 for(let [x,z,h] of [[-6.92,6.53,64],[2.8,12.13,57],[16.3,5.9,71]]){
  s.mass(s.ring(x,z,1.21,20),-.214,.256,0xaaa698,0x718c42);
  planted.push([...s.pt(x,z),h,2,s.base+.034])
 }
 // Locate each low bubbler between the two banks of the existing
 // reflection polygon. Keep a single water surface and reflection pass.
 const pool=D.areas.find(a=>a[4]==='ADM reflecting pool');
 if(pool){
  const path=pool[1][0].map(([u,v])=>[u-s.x,v-s.z]);
  const bank=[[-10.9,-.72],[-13.36,2.16],[-15.07,5.22],[-15.47,8.59],[-14.84,11.62],[-12.47,14.34],[-9.21,15.92],[-5.45,17.12],[-1.43,17.73],[2.82,17.81],[6.91,17.18],[10.74,16.02],[14.31,14.52],[17.98,12.82],[21.44,10.96]];
  for(const [i,[x,z]] of bank.entries()){
   if(!inRing(x,z,path)||inRing(x,z,island))continue;
   const y=-.44,h=.42+.16*Math.sin(i*.84);
   s.band(x,z,.252,.181,y+.027,y+.031,0xa9ccca,12);
   s.band(x,z,.068,.028,y+.018,y+h,0xd8edeb,6);
   for(let j=0;j<5;j++){
    const a=2.4*j+i,r=.075+j*.008;
    s.tops.tri(s.v(x,y+h,z),s.v(x+r*Math.cos(a),y+h*.75,z+r*Math.sin(a)),s.v(x+1.62*r*Math.cos(a),y+.042,z+1.62*r*Math.sin(a)),0xc2dcde,undefined,s.i)
   }
  }
 }
 // Round red tables on the paved apron behind the curtain-wall return.
 for(let [x,z] of [[4.64,-10.24],[9.06,-12.34],[13.42,-13.51]]){
  const red=0xb44439;
  s.post(x,-.294,z,.07,.751,slate);
  s.post(x,.088,z,.617,.075,red);
  for(let i=0;i<4;i++){
   const t=i*PI*.5+.41,u=x+Math.cos(t)*.873,v=z+Math.sin(t)*.873;
   s.post(u,-.461,v,.043,.428,alu);s.post(u,-.228,v,.247,.072,red)
  }
 }
 const entry=setAxis(s,-12.33,-5.71,-.737);
 lobby(entry,0,.33,-.49,8.81,4,steel,0x364e55,3.64);
 // Slender tie rods suspend the projecting canopy over the pool edge.
 entry.box(0,3.77,1.21,9.28,.182,3.3,0x3f565e);
 for(let x of [-4.49,-3.11,-1.659,1.659,3.11,4.49]){
  brace(entry,[x,3.88,2.78],[x,5.84,-.234],.038,steel,5);
  entry.box(x,3.886,1.213,.069,.093,3.284,steel)
 }
 entry.sign('S C H O O L   O F   A R T,   D E S I G N   &   M E D I A',0,4.69,.62,12.41,1.33);
 for(let t of [-1,1])entry.post(t*4.09,1.67,2.3,.093,4.05,steel);
 const approach=setAxis(s,38.42,-9.42,-2.023);
 approach.stairs(0,-1.09,13.2,-.67,20,.338,2.1);
 for(let q of [-1,1]){
  let H=floor([46.1,-7.31]);
  brace(approach,[q*5.96,.32,-1.23],[q*5.96,H+.94,5.48],.065,steel);
  for(let j=0;j<6;j++)approach.post(q*5.96,.12+(H+.67)*j/5-.27,-1.22+j*1.31,.054,1.51,steel);
  planter(approach,q*7.8,-.62,-3.58,2.13,6.56,.74,cream,0x50703a,32)
 }
 for(let k=0;k<4;k++){
  const z=-16.94+k*.85;
  s.box(16.73,-.167+k*.124,z,14.09,.31,.85,k%2?0xb5a484:0xd5c7af)
 }
 const ramp=[[-14.9,-4.5],[-10.3,-8.63],[-3.69,-1.61],[-8.7,2.3]];
 walkPlate(s,ramp,-1,-.161,edge,0xd5cdb7,edge)
}
