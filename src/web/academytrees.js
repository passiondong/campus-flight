'use strict';
// A pair of individual, winter-green garden trees. The lobes and branches
// follow independent bent trunks, leaving a clear corridor along the centre.
function twinPine(s,x,z,sign){
 const heights=[.78,2.36,4.45,6.17,7.97,9.16,10.2];
 const points=heights.map((y,j)=>[x+sign*(Math.sin(j*1.13)*.58-.31*j),.77+(y-.77)*(sign===1?.955:1.04),z+.38*Math.cos(j*1.71)]);
 const bark=0x594b3c;
 for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1];
  brace(s,a,b,.054+(6-i)*.056,bark,8);
  for(let k=0;k<5;k++){
   const t=k*1.257+.27*i,r=.043+(6-i)*.055;
   const off=p=>[p[0]+r*Math.cos(t),p[1],p[2]+r*Math.sin(t)];
   brace(s,off(a),off(b),.021,0x7d7157,4)
  }
 }
 const layers=[];
 for(let i=0;i<17;i++){
  const j=1+Math.floor(i/3.4),t=sign*1.34+i*2.42,L=1.92+(5-j)*.44;
  const a=points[j],u=Math.cos(t),v=Math.sin(t),scale=1+.14*Math.cos(i*4);
  const b=[a[0]+.56*L*u,a[1]+scale*.62,a[2]+.56*L*v];
  brace(s,a,b,.148-.013*j,bark);
  for(let k of [-1,1]){
   let end=[b[0]+L*u*.41-k*.68*v,a[1]+scale*1.38+k*.23,b[2]+L*v*.44+k*.68*u];
   brace(s,b,end,.082-.005*j,bark,5);
   let [X,Z]=s.pt(end[0],end[2]);
   layers.push([X,end[1]+s.base+.38,Z,1.18*scale,.85+.29*Math.sin(i),1.26*scale,[0x497b48,0x4e7747,0x366849,0x43713a][(i+j)%4],t])
  }
 }
 const mat=new T.MeshLambertMaterial({vertexColors:true}),detail=canopyMesh(17,89);
 const group=tileRows(layers,clusterGeometry([[-.28,-.07,.13,.78,.71,.84,.93],[.28,.13,-.11,.85,.92,.79,1.13]]),mat,{cast:true,detail});
 treeParts.push({material:mat},{material:detail.mat});
 group.name='松氲苑';
 recordPrism(s,s.ring(x,z,.45,12),.45,5)
}
