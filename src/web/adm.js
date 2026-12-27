'use strict';
// ADM uses the measured plan on each side, not a constant-width offset.
// The same triangles drive the visible surface, flight contacts and walking.
let admRidge=[];
function grassFaculty(s){
 const p=outline(s),P=i=>typeof i==='number'?p[i]:i;
 const steel=0xa1afb2,cream=0xf1f0e7,alu=0x849497,slate=0x485557;
 const turf=0x87ad4b,edge=0x89918c;
 const floor=pt=>height(...s.pt(...pt))-s.base;
 const make=(elev,row)=>{
  const pt=P(row);return new V(pt[0],elev??floor(pt)+.083,pt[1])
 };
 const roofTris=[],studio=new RoomKit(s,'School of Art, Design & Media',128);
 studio.wallA=[];studio.wallB=[];
 function rampTriangle(A,B,C,col){
  const v=[A,B,C].map(a=>s.v(a.x,a.y,a.z));
  roofTris.push(v);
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
  if(a.y>base+.7)brace(s,[a.x,base,a.z],pt(a,-.52),j%4===0?.063:.034,j%4===0?steel:slate,4);
  for(let y of [-.46,3.39,7.24,11.09,14.94]){
   if(y+.51<Math.min(a.y,b.y))brace(s,[a.x,y,a.z],[b.x,y,b.z],.088,alu,5)
  }
  if(!guard||a.y<base+.71)return;
  if(j%2===0)brace(s,pt(a),pt(a,.85),.043,alu,5);
  brace(s,pt(a,.83),pt(b,.83),.047,steel,5);
  for(let y of [.31,.56])brace(s,pt(a,y),pt(b,y),.023,steel,4)
 }
 // Beside the grass, a stair follows the rising edge of the east lawn.
 // Intersect each ruled panel with a common sequence of contour heights.
 // This keeps consecutive treads flush even across irregular knot spacing.
 const tread=.146,tip=2.631,lip=.044;
 function nearEdge(a,b,d){return b.clone().lerp(a,d/b.distanceTo(a))}
 function roofWalk(a,b,u,w,j){
  const mix=(p,q,i)=>p.clone().lerp(q,i);
  const p=nearEdge(a,b,.456),q=nearEdge(a,b,2.413);
  const r=nearEdge(u,w,.456),t=nearEdge(u,w,2.413);
  let split=[0,1],lo=Math.min(b.y,w.y),hi=Math.max(b.y,w.y);
  for(let l=Math.ceil((lo-tip)/tread);tip+l*tread<hi;l++){
   const k=(tip+l*tread-b.y)/(w.y-b.y);
   if(k>.003&&k<.997)split.push(k)
  }
  split.sort((a,b)=>a-b);
  for(let k=1;k<split.length;k++){
   const low=split[k-1],high=split[k],points=[mix(p,r,low),mix(q,t,low),mix(q,t,high),mix(p,r,high)];
   const n=Math.ceil((lerp(b.y,w.y,(low+high)*.5)-tip)/tread);
   const H=tip+tread*n+lip;
   const plan=points.map(v=>[v.x,v.z]);
   walkPlate(s,plan,Math.min(b.y,w.y)-.087,H,0x87735b,n%3===0?0xbbae95:0xbfb199,edge);
   if(k>1){
    const [A,B]=points;
    s.f.bar(s.pt(A.x,A.z),s.pt(B.x,B.z),s.base+H+tread+.002,.019,.016,0xf4e5ce)
   }
  }
  const cover=(a,b,c,d,L,R,color)=>{
   s.tops.quad(v(a,a.y+L),v(b,b.y+L),v(c,c.y+R),v(d,d.y+R),color,1,1,s.i)
  };
  const u1=nearEdge(a,b,.507),u2=nearEdge(u,w,.507);
  const v1=nearEdge(a,b,2.296),v2=nearEdge(u,w,2.296);
  cover(b,w,u2,u1,.322,.322,0xc0c9c8);
  cover(b,w,w,b,.322,-.07,0xa1a6a4);
  cover(u1,u2,u2,u1,.322,-.043,0xa3aaa8);
  cover(v1,v2,t,q,.246,.246,cream);
  cover(q,t,t,q,.246,.002,edge);
  cover(v1,v2,v2,v1,.246,-.024,0xb7bcb0);
  // Every second post carries a continuous double grip over the nosings.
  for(const [e,f] of [[u1,u2],[v1,v2]]){
   if(j%2||j===140)brace(s,pt(e,.113),pt(e,1.158),.033,steel,6);
   brace(s,pt(e,1.156),pt(f,1.156),.046,0xb9c2c4,7);
   brace(s,pt(e,.865),pt(f,.865),.026,steel,5);
   if(e===u1)for(let h of [.513,.688])brace(s,pt(e,h),pt(f,h),.022,steel,4)
  }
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
   const main=name==='north',near=name==='south',rising=main&&j>60;
   if(rising){
    const m=nearEdge(a,b,2.371),M=nearEdge(u,w,2.371);
    rampTriangle(a,m,u,green);rampTriangle(m,M,u,green);
    roofWalk(a,b,u,w,j)
   }else{
    rampTriangle(a,b,u,green);rampTriangle(b,w,u,green)
   }
   (main?studio.wallA:studio.wallB).push(b);
   glassEdge(a,u,q,q+a.distanceTo(u),main?(t<.178||t>.347):near&&(t<.185||t>.55),j);
   glassEdge(b,w,r,r+b.distanceTo(w),main?(t<.135||t>.341&&!rising):near&&(t<.142||t>.288),j);
   if(main||near){
    for(let k of rising?[.024]:[.024,.976]){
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
 wing([[11,12,null],[10,13,3.08],[9,14,7.45],[7,15,13.21],[5,[-24,20],16.42],[85,42,18.19],[[ -32,-12],43,18.4],[67,44,18.21],[66,45,17.4],[65,46,15.43],[63,48,12.47],[61,50,8.9],[59,52,4.42],[57,53,3.231],[55,54,2.631]],'north');
 wing([[0,89,null],[1,87,3.53],[2,85,6.46],[3,[-33,10],9.97],[5,41,13.33],[15,40,14.98],[23,38,15.23],[25,37,14.13],[27,36,11.61],[28,35,9.07],[29,34,6.547],[30,33,2.611],[31,32,-.084]],'south');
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
 AdmCourt.court(s,studio);
 ModelSurface.greenRoof(roofTris)
}
