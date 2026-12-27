'use strict';
// White freestanding letters with a tangerine heart for the i. The
// original paths are drawn to the proportions in SNAS's exterior photos.
const ScienceLetters=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;
 const x=89.639,z=-74.388,theta=-2.164,sn=Math.sin(theta),c=Math.cos(theta),h=1.845;
 function form(ch){
  if(ch==='S')return EngineeringLawn.letter('S');
  const shape=new T.Shape();
  function trace(p,pts){
   p.moveTo(...pts[0]);
   for(const q of pts.slice(1))if(q.length===2)p.lineTo(...q);else p.bezierCurveTo(...q);
   p.closePath()
  }
  const path=(w,pts)=>{trace(shape,pts);return {w,shape}};
  if(ch==='c')return path(.566,[[.513,.537],[.403,.615,.217,.555,.217,.369],[.21,.156,.404,.123,.535,.197],[.566,.042],[.291,-.106,0,.047,.006,.375],[.001,.679,.243,.825,.555,.719]]);
  if(ch==='i')return path(.217,[[0,.001],[0,.712],[.216,.712],[.216,.001]]);
  if(ch==='n')return path(.647,[[0,0],[0,.715],[.186,.715],[.197,.624],[.346,.811,.637,.779,.637,.449],[.637,0],[.424,0],[.424,.417],[.424,.616,.209,.588,.209,.417],[.209,0]]);
  if(ch==='e'){
   const p=new T.Path();
   trace(p,[[.196,.444],[.426,.444],[.427,.626,.221,.655,.196,.444]]);shape.holes.push(p);
   return path(.632,[[.631,.303],[.201,.303],[.206,.164,.399,.124,.564,.212],[.594,.068],[.299,-.088,.005,.02,.004,.367],[0,.618,.154,.74,.342,.74],[.598,.74,.647,.491,.631,.303]])
  }
  return path(.347,[[.17,0],[.046,.083,-.045,.192,.022,.262],[.083,.328,.144,.283,.17,.237],[.234,.331,.341,.304,.341,.215],[.342,.126,.25,.061,.17,0]])
 }
 function build(s,r){
  const b=new Batch(),chars=Array.from('Science',form);
  const width=chars.reduce((n,g)=>n+g.w,0)+.484,low=at(x,z)+.247;
  const xy=(a,v)=>[x+a*c-v*sn,z+a*sn+v*c];
  function draw(g,a,y,color,deep=.244){
   const d=new T.ExtrudeGeometry(g.shape,{depth:deep,curveSegments:13,bevelEnabled:true,bevelSize:.009,bevelThickness:.01,bevelSegments:2});
   const p=d.attributes.position,n=d.attributes.normal;
   const v=i=>{const [u,v]=xy(a+h*p.getX(i),h*(p.getZ(i)-.119));return s.v(u,low+p.getY(i)*h+y,v)};
   for(let i=0;i<p.count;i+=3){
    let k=n.getZ(i)>.497?color:color===white?0xbdbebc:0xcb5f21;
    b.tri(v(i),v(i+1),v(i+2),k)
   }
   d.dispose()
  }
  let u=-h*width*.5;
  for(let [i,g]of chars.entries()){
   draw(g,u,0,white);
   if(i===2){
    draw(form('heart'),u-.071*h,.793*h,0xfa8029,.191);
    const [m,n]=xy(u+g.w*h*.5,0);s.post(m,low+1.384,n,.033,.273,steel)
   }
   u+=h*(g.w+.081)
  }
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.562,metalness:.13,emissive:0x272926});
  b.build(mat,true,true).name='S16 approach · Science';
  s.box(x,low-.234,z,width*h+.35,.45,.624,0x858679,theta);
  r.hit(x,low,z,width*h+.04,1.317,.586,false,theta);
  r.shade(x,0,z,width*h,.58,.94,.51,theta)
 }
 return {build}
})();
