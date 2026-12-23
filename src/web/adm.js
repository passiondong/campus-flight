'use strict';
// ADM uses the measured plan on each side, not a constant-width offset.
// The same triangles drive the visible surface, flight contacts and walking.
let admRidge=[];
function grassFaculty(s){
 const p=outline(s),P=i=>typeof i==='number'?p[i]:i;
 const steel=0xa1afb2,cream=0xf1f0e7,alu=0x6e7e83,slate=0x4e6066;
 const turf=0x78a348,edge=0x89918c;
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
  s.walls[2].tri(v(a,lo),v(b,lo),High,0xb9d1d9,[X,y,U,y,U,V1],s.i);
  s.walls[2].tri(v(a,lo),High,high,0xb9d1d9,[X,y,U,V1,X,Y],s.i);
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
  brace(s,pt(a,.37),pt(b,.37),.025,steel,4)
 }
 function wing(knots,name){
  const path=index=>new T.CatmullRomCurve3(knots.map(a=>make(a[2],a[index])),false,'catmullrom',.41);
  const A=path(0),B=path(1),n=(knots.length-1)*10;
  let a=A.getPoint(0),b=B.getPoint(0),q=0,r=0;
  const cap=(u,w)=>glassEdge(u,w,0,u.distanceTo(w),false,1,false);
  cap(a,b);
  for(let j=1;j<=n;j++){
   const t=j/n,u=A.getPoint(t),w=B.getPoint(t);
   const green=new T.Color(turf).multiplyScalar(.98+.034*Math.sin(.367*j)+.02*Math.cos(.821*j));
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
 for(let i=0;i<7;i++){
  const Q=rectangle(11+i*1.81,-10+i*.34,1.83,13.71-i*.195);
  walkPlate(s,Q,-1.41,-.28+(.12*i),0xbdb6a2,0xc9bda6,edge)
 }
 for(let [x,z] of [[-5,7.1],[4.65,10.76],[16.3,5.9]]){
  s.mass(s.ring(x,z,1.38,20),-.22,.51,0,edge,0x7f954d);
  planted.push([...s.pt(x,z),46,1,s.base+.28])
 }
 const entry=setAxis(s,-12.33,-5.71,-.737);
 lobby(entry,0,.33,-.49,8.81,4,steel,0x364e55,3.64);
 entry.box(0,3.77,1.21,9.28,.32,3.3,slate);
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
