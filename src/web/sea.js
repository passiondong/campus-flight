'use strict';
// Sea Building / COM3. The upper research wing hugs the wooded valley.
// South of it the roof garden follows the drop-off on Research Link.
function seaLab(s){SeaTerrace.build(s)}
function seaWing(s,boundary,lo,top){
 const p=easedCorners(boundary,1.24,2),inner=edgeOffset(p,-.17);
 const white=0xe0dfd8,dark=0x3a4752,alum=0xa3a9a9,gold=0xbd9866;
 const slab=edgeOffset(p,.447),lip=edgeOffset(p,.937);
 facadeLoop(s,inner,lo,top,2,0x859bac,2,2.171);
 recordPrism(s,p,lo,top);
 s.cap(p,lo-.028,0xe8e7dd);s.cap(p,top,0x898f92);
 const belt=(q,w,y,h,col)=>s.belt(q,w,y,y+h,col);
 for(let i=0;i<2;i++){
  let y=lo+i*(top-lo)*.5;
  belt(slab,slab,y-.313,.43,dark);
  belt(inner,slab,y-.299,-.012,white);
  belt(p,p,y+.084,.654,i?gold:0x717b7e);
  belt(p,slab,y+.786,-.033,alum);
  belt(slab,slab,y+.754,.194,i?0xc29862:0x647276);
  belt(inner,p,y+.925,.02,dark);
  belt(p,p,y+3.47,.497,dark);
  belt(p,slab,y+3.393,.014,dark)
 }
 const l=segments(p.concat([p[0]]));
 for(let j=0;j<l.length;j+=1.567){
  const [x,z,a]=l.at(j);
  s.f.box(...s.v(x,(lo+top)/2,z),.082,top-lo,.388,dark,-s.angle+a);
  if(Math.floor(j/1.567)%4===0){
   s.f.box(...s.v(x,top-1.89,z),.135,3.554,.772,0x626461,-s.angle-a)
  }
 }
 // Broad silver cap and perimeter gutters, seen in the aerial view.
 s.cap(lip,top+.104,0xb9bec2);
 belt(lip,lip,top-.437,.477,0x384454);
 belt(p,lip,top-.445,.016,0x7c878e);
 belt(lip,lip,top+.031,.148,0xced1d2);
 belt(lip,edgeOffset(p,.638),top+.182,.006,0xd9dfe1);
 s.cap(edgeOffset(p,.438),top+.113,0xabb3b7)
}
// A single collision-bearing polygon can have several true holes. The
// stairwell and the skylit canteen must never cover each other in plan.
function seaPlate(s,rings,lo,hi,side,top,ceiling,solid=true){
 const q=rings.flat(),ps=rings.map(a=>a.map(p=>new T.Vector2(...p)));
 const triangles=T.ShapeUtils.triangulateShape(ps[0],ps.slice(1));
 const v=(i,y)=>s.v(q[i][0],y,q[i][1]);
 for(let [i,j,k]of triangles){
  s.tops.tri(v(i,hi),v(k,hi),v(j,hi),top,undefined,s.i);
  s.tops.tri(v(i,lo),v(j,lo),v(k,lo),ceiling,undefined,s.i);
  let tri=[q[i],q[j],q[k]];
  if(solid)addShape(tri.map(t=>s.pt(...t)),lo+s.base,hi+s.base,()=>s.base+hi);
  else recordPrism(s,tri,lo,hi)
 }
 for(let p of rings)s.belt(p,p,lo,hi,side)
}
