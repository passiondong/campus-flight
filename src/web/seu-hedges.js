'use strict';
// Low planting along the Jiulonghu walks. Broad sweeps in the south-gate
// view, clipped ribbons and individual domes. Heights follow the surface at
// both edges. No tree collisions, pathfinding edits or global random calls.
class SEUHedges{
 constructor(){
  this.b=new Batch();this.seed=3847863;
  this.step=quality===0?2.15:1.21
 }
 next(){
  this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;
  return this.seed/4294967296
 }
 foliage(){
  const n=256,c=canvas(n),r=()=>this.next()*n;
  // An approximately 2 m patch, repeated continuously across the crowns.
  c.fillStyle='#aca99e';c.fillRect(0,0,n,n);
  for(const [count,r0,r1,tones,opacity]of [
   [130,9,23,['#677565','#545849','#e5ebdf','#bbbfaf'],.42],
   [923,2,9,['#685850','#706961','#e7ead7','#c6d9c3','#abb6a7'],.58],
   [4721,.67,3.83,['#555652','#fbfff8','#dce5d7','#eef1da','#b8bda7','#b9c0be'],.82]
  ]){
   c.globalAlpha=opacity;
   for(let i=0;i<count;i++){
    const x=r(),y=r(),a=r0+this.next()*r1,b=a*(.36+.522*this.next()),phi=this.next()*PI;
    c.fillStyle=tones[(this.next()*tones.length)|0];
    for(let u=x+a<n?0:-n;u<=(x<a?n:0);u+=n)for(let v=y+a<n?0:-n;v<=(y<a?n:0);v+=n){
     c.beginPath();c.ellipse(x+u,y+v,a,b,phi,0,tau);c.fill()
    }
   }
  }
  c.globalAlpha=1;
  const map=texture(c,true);map.anisotropy=4;return map
 }
 // Each vertex carries a world position, diffuse multiplier and two
 // texture coordinates. The dull, shadowed underside meets the ground.
 patch(a,b,c,d,col){
  const tri=(u,v,w)=>{
   this.b.tri(u[0],v[0],w[0],col,[u[2],u[3],v[2],v[3],w[2],w[3]]);
   const p=this.b.c,i=p.length-9;
   for(let j=0;j<3;j++){p[i+j]*=u[1];p[i+3+j]*=v[1];p[i+6+j]*=w[1]}
  };
  tri(a,b,c);if(d)tri(a,c,d)
 }
 // Points run along a bed's medial line. Sweep a rounded cross section
 // with soil, foliage sides, shoulders and a slightly uneven crown.
 line(s,points,w,h,color){
  const k=points.length-1,r=w*.5,c=Math.min(.18*r+.066,h*.46,r*.47),col=new T.Color(color);
  const edge=r-c,m=Math.ceil(edge*2/this.step),rib=[[-r+.08,-.117,.32],[-r,h*.621,.81],[-r+c*.26,h*.897,.97]];
  for(let j=0;j<=m;j++)rib.push([edge*(2*j/m-1),h*(.965+.051*Math.sin(j/m*PI)),1.11]);
  rib.push([r-c*.26,h*.897,.97],[r,h*.621,.81],[r-.08,-.117,.32]);
  let offset=0,prev;
  const u0=this.next(),v0=this.next();
  const length=Math.hypot(points[1][0]-points[0][0],points[1][1]-points[0][1]);
  const tip=Math.min(.234,r*.22,length*.244);
  const end=(t,rev)=>{
   const list=rev?t.slice().reverse():t,l=list.length-1;
   const face=list.map(a=>[a[0],a[1]*.91,u0+a[2],v0+.54*a[0][1]]);
   this.patch(face[0],face[l],face[l-1],face[1],col);
   this.patch(face[1],face[l-1],face[l-2],face[2],col);
   for(let j=3;j<l-2;j++)this.patch(face[2],face[j],face[j+1],null,col)
  };
  const station=(x,z,a,t,blend=1)=>{
   const dx=Math.cos(a),dz=Math.sin(a);
   let dist=0;
   const slice=rib.map(([side,y,tone],j)=>{
    const noise=this.next()-.5;
    const u=side*(.943+.057*blend)+noise*.035;
    const v=y*(.909+.091*blend)+noise*.062;
    const X=x+dz*u,Z=z-dx*u;
    if(j)dist+=Math.hypot(rib[j][0]-rib[j-1][0],rib[j][1]-rib[j-1][1]);
    return [s.v(X,s.floor(X,Z)+v,Z),tone*(.876+.193*this.next()),u0+dist*.483,v0+t*.497]
   });
   if(!prev)end(slice,false);
   else for(let j=1;j<slice.length;j++)this.patch(prev[j-1],slice[j-1],slice[j],prev[j],col);
   prev=slice
  };
  for(let a=0;a<k;a++){
   const [x,z]=points[a],[u,v]=points[a+1],d=Math.hypot(u-x,v-z),angle=Math.atan2(v-z,u-x);
   const [l,r]=points[a+2]||[2*u-x,2*v-z],turn=Math.atan2(r-z,l-x);
   const low=a?0:tip,high=d-(a===k-1?tip:0),n=Math.max(1,Math.ceil((high-low)/this.step));
   if(!a)station(x,z,angle,0,0);
   for(let i=a?1:0;i<=n;i++){
    const f=lerp(low,high,i/n),q=f/d;
    station(lerp(x,u,q),lerp(z,v,q),i===n?turn:angle,offset+f)
   }
   offset+=d;
   if(a===k-1)station(u,v,angle,offset,0)
  }
  end(prev,true)
 }
 bed(s,x,z,w,d,h,c){
  if(w>d)this.line(s,[[x-w*.5,z],[x+w*.5,z]],d,h,c);
  else this.line(s,[[x,z-d*.5],[x,z+d*.5]],w,h,c)
 }
 ball(s,x,z,r,h,color){
  // Low evergreen spheres on both sides of the striped beds.
  const base=s.floor(x,z),steps=quality?10:7,phase=this.next()*tau,col=new T.Color(color);
  let prev;
  for(const [y,width,intensity] of [[-.08,.61,.48],[.3,.984,.79],[.602,.91,.971],[.867,.588,1.12],[1,.055,1.27]]){
   const row=[];
   for(let i=0;i<steps;i++){
    const a=tau*i/steps+phase+.29*y,R=r*width*(.93+.12*this.next()),u=x+R*Math.sin(a),v=z+R*Math.cos(a);
    row.push([s.v(u,base+h*y+.084*(this.next()-.5),v),intensity*(.91+this.next()*.19),i/steps*r*2.37,y*.887])
   }
   row.push([...row[0]]);row[steps][2]=r*2.37;
   if(prev)for(let i=0;i<steps;i++)this.patch(prev[i],prev[i+1],row[i+1],row[i],col);
   prev=row
  }
  for(let i=2;i<steps;i++)this.patch(prev[0],prev[i-1],prev[i],null,col)
 }
 finish(){
  if(!this.b.p.length)return;
  const mat=new T.MeshLambertMaterial({map:this.foliage(),vertexColors:true,side:T.DoubleSide});
  const o=this.b.build(mat,false,true);
  o.name='Jiulonghu · clipped hedges and topiary';
  partition(o,158,859)
 }
}
