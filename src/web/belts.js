'use strict';
// Seat coordinates follow the driver's and passenger's fitted poses. A continuous
// strip runs from the shoulder guide past the hip clasp, across the lap to the reel.
class Webbing{
 constructor(seat,hip){
  this.seat=seat;this.base=hip;
  this.surface=new T.BufferGeometry();
  this.cloth=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.734,metalness:.11,vertexColors:true,envMapIntensity:.44});
  this.mesh=new T.Mesh(this.surface,this.cloth);this.mesh.name='3 point restraint';
  this.mesh.receiveShadow=true;
  seat.display.body.add(this.mesh);
  this.update()
 }
 update(){
  const {visitor,person,car}=this.seat;
  const sport=car.type==='sport'||car.type==='sl63';
  const cold=!!person.cold;
  if(cold===this.cold)return;
  this.cold=cold;
  const [x,y,z]=this.base;
  const sign=visitor?-1:1;
  const p=(r,h,f)=>{
   if(sport){
    f-=Math.max(0,h-224)*.081;
    if(!visitor)h*=.969
   }
   return new V(x+sign*r*.001,y+h*.001,z+f*.001)
  };
  const upper=visitor?(cold?[72,112,153,163,169]:[30,79,121,138,129]):[55,105,138,153,156];
  const hip=visitor&&!cold?129:155;
  const pts=[
   p(362,sport?610:684,-247),p(234,567,-139),p(142,501,-45),
   p(126,466,upper[0]),p(95,413,upper[1]),p(60,364,upper[2]),
   p(27,313,upper[3]),p(-7,254,upper[4]),p(-53,189,hip+8),p(-91,138,hip+6),
   p(-128,112,hip+1),p(-169,89,hip-12),p(-201,58,86),p(-221,33,24)
  ];
  const lap=[pts.at(-1),p(-178,85,107),p(-127,113,hip+11),p(-45,111,hip+29),
   p(37,107,hip+25),p(129,106,hip),p(174,92,90),p(211,62,19),p(228,21,-78)];
  const xyz=[],rgb=[],indices=[];
  const dark=new T.Color(0x242a32),edge=new T.Color(0x444b4e),stitch=new T.Color(0x686c6a);
  const strip=(nodes,count,lap)=>{
   const spline=new T.CatmullRomCurve3(nodes,false,'centripetal');
   const stops=[-.023,-.0213,-.0197,-.0185,0,.0185,.0197,.0213,.023];
   const m=stops.length;
   let across=new V(-sign,0,0);
   for(let j=0;j<=count;j++){
    const t=j/count,center=spline.getPoint(t),axis=spline.getTangent(t);
    const front=lap?new V(0,.817,.576):new V(0,.239,1);
    let width=front.cross(axis).normalize();
    if(!lap&&j===0)width.set(sign,0,0);
    if(across.dot(width)<0&&j)width.negate();
    across.copy(width);
    const top=new V().crossVectors(axis,width).normalize();
    const offset=xyz.length/3;
    for(let i=0;i<m;i++){
     const v=stops[i],p=center.clone().addScaledVector(width,v).addScaledVector(top,.0022*(1-v*v/.000529));
     xyz.push(p.x,p.y,p.z);
     const col=(i===2||i===6)?stitch:(i<2||i>6)?edge:dark;
     const factor=1-.071*(j%2);
     rgb.push(col.r*factor,col.g*factor,col.b*factor);
     if(j>0&&i>0){let k=offset+i;indices.push(k-m-1,k-m,k,k,k-1,k-m-1)}
    }
   }
  };
  strip(pts,91,false);strip(lap,63,true);
  const geo=this.surface;
  geo.dispose();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere()
 }
 dispose(){this.mesh.removeFromParent();this.surface.dispose();this.cloth.dispose()}
}
