'use strict';
// Compact vehicles in local coordinates. The nose points along +X.
// Multiple paint colours share a single mesh. Fixed hardware is a second mesh.
class ModelParts extends Batch{
 geometry(){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.computeVertexNormals();
  return g
 }
 cuboid(x,y,z,w,h,d,c){
  let corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
  let a=corners.map(([u,v])=>[x+u*w/2,y-h/2,z+v*d/2]),b=corners.map(([u,v])=>[x+u*w/2,y+h/2,z+v*d/2]);
  this.loft(a,b,c);this.quad(...a,c);this.quad(...b.reverse(),c)
 }
 loft(a,b,c){
  for(let i=0;i<a.length;i++){
   let j=(i+1)%a.length;
   this.quad(a[i],b[i],b[j],a[j],Array.isArray(c)?c[i%c.length]:c)
  }
 }
}
function tire(trim,x,sign,r,w,half,steps){
 let z=half*sign;
 let at=(i,R,d)=>[x+R*Math.cos(i*tau/steps),r+R*Math.sin(i*tau/steps),z+sign*d];
 for(let i=0;i<steps;i++){
  let j=i+1;
  trim.quad(at(i,r,-w),at(j,r,-w),at(j,r,0),at(i,r,0),0x212528);
  if(steps>7){
   trim.quad(at(i,r,0),at(j,r,0),at(j,r*.63,.009),at(i,r*.63,.009),0x1c2125);
   trim.tri(at(i,r*.63,.009),at(j,r*.63,.009),[x,r,z+sign*.017],i%2?0x929697:0xc7ccc8)
  }else trim.tri(at(i,r,0),at(j,r,0),[x,r,z],0x25282b)
 }
}
function vehicleModel(shuttle=false,simple=false){
 const body=new ModelParts(),trim=new ModelParts(),light=new ModelParts();
 const paint=0xffffff,black=0x252d32,wind=0x385968,panel=0xf4f3ed;
 const ring=(x,X,w,h,a)=>[[x+a,h,-w],[X-a,h,-w],[X,h,-w+a],[X,h,w-a],[X-a,h,w],[x+a,h,w],[x,h,w-a],[x,h,-w+a]];
 function section(low,high,kit,col,top=false){
  kit.loft(low,high,col);
  if(top)for(let j=1;j<high.length-1;j++)kit.tri(high[0],high[j+1],high[j],typeof col==='number'?col:col[0])
 }
 let end=shuttle?4.55:2.18,half=shuttle?1.17:.91;
 if(shuttle){
  const bottom=ring(-end,end,half,.36,.24),belt=ring(-end,end,half,1.27,.24);
  section(bottom,belt,body,paint);
  const roof=ring(-end+.04,end-.12,half-.014,2.83,.24);
  section(belt,roof,trim,[black,wind,wind,wind,black,wind,0x3a505b,wind]);
  section(roof,ring(-end+.1,end-.22,half-.04,3.03,.19),trim,panel,true);
  trim.cuboid(-1,3.08,0,4.2,.29,1.61,0xc9cccc);
  trim.cuboid(-1,3.24,0,2.6,.07,1.23,0x757e7b);
  for(let side of [-1,1]){
   let ext=side*1.19;
   for(let i=0;i<7;i++)trim.cuboid(-3.61+1.18*i,2.15,ext,1.08,1.08,.035,i%2?0x384e5c:wind);
   trim.cuboid(-.08,1.27,ext,8.64,.18,.035,panel);
   if(side===(tropic?-1:1))for(let x of [3.53,-.53]){
    trim.cuboid(x,1.58,ext*1.027,1.09,2.49,.057,black);
    for(let dx of [-.245,.245])trim.cuboid(x+dx,1.65,ext*1.057,.41,1.95,.052,wind)
   }
   for(let x of [-2.72,2.68])tire(trim,x,side,.46,.28,1.203,12);
   trim.cuboid(4.21,2.42,side*1.3,.18,.42,.22,black)
  }
  trim.cuboid(4.45,2.64,0,.13,.34,1.85,0x1a2623);
  for(let j=-3;j<=3;j++)light.cuboid(4.53,2.68,j*.19,.05,.11,.151,0xffcc63);
  trim.cuboid(4.55,.62,0,.08,.22,1.09,black)
 }else{
  let lower=ring(-2.08,2.11,.84,.234,.21),side=ring(-2.16,2.165,.926,.49,.193),edge=ring(-2.13,2.153,.913,.818,.23);
  section(lower,side,body,0xcccccc);
  section(side,edge,body,paint);
  let middle=ring(-1.91,1.68,.84,.949,.18);
  section(edge,middle,body,paint,true);
  let roof=ring(-1.12,.59,.73,1.492,.167);
  section(ring(-1.73,1.39,.845,.94,.16),roof,trim,[0x26424e,wind,0x496975,wind,0x26424e,wind,0x405965,wind]);
  section(roof,ring(-1.01,.51,.66,1.563,.16),body,paint,true);
  for(let side of [-1,1]){
   for(let x of [-1.31,1.34])tire(trim,x,side,.335,.216,.946,simple?7:12);
   if(simple)continue;
   let Z=side*.93;
   trim.quad([-.38,.94,.853*side],[-.268,.94,.853*side],[-.246,1.49,.738*side],[-.35,1.49,.738*side],0x192326);
   trim.cuboid(.92,1.043,side*.931,.233,.135,.212,black);
   for(let x of [-1.186,-.087])trim.cuboid(x,.802,Z,.186,.04,.033,0xc0c8c9);
   trim.cuboid(0,.29,side*.877,1.96,.065,.058,0x232f33);
   trim.cuboid(1.998,.836,side*.546,.195,.054,.337,0xc9d2cc)
  }
  trim.cuboid(2.153,.551,0,.07,.296,.865,black);
  trim.cuboid(-2.151,.665,0,.06,.21,.63,black)
 }
 for(let sign of [-1,1]){
  let e=end*sign;
  for(let s of [-1,1]){
   let x=shuttle?e*1.006:e*.989,z=s*(shuttle?.81:.542);
   let kit=simple?trim:light;
   kit.cuboid(x,shuttle?.81:.742,z,.067,shuttle?.23:.136,shuttle?.396:.35,sign===1?0xfff6d3:0xf03520)
  }
  if(!simple)trim.cuboid(e,.534,0,.048,.12,.421,tropic?0xe8d37f:0x315ea2)
 }
 return {body:body.geometry(),trim:trim.geometry(),light:simple?null:light.geometry()}
}
