'use strict';
// Three rows of freestanding letters, laid out on a circular plinth.
// The kerning follows the 2026 NTU entrance photograph. All glyphs here
// are built from outlines, so even the returns are visible at eye height.
function hubEntrance(s,r,leaves){
 const X=7.136,Z=25.683,t=.444,C=Math.cos(t),S=Math.sin(t);
 const U=(x,z)=>[X+x*C-z*S,Z+x*S+z*C];
 const top=height(...s.pt(X,Z))-s.base+.754;
 function outline(letter){
  const shape=new T.Shape();
  const line=(p,pts)=>{
   p.moveTo(...pts[0]);for(let a of pts.slice(1)){
    if(a.length===2)p.lineTo(...a);else p.bezierCurveTo(...a)
   }
   p.closePath()
  };
  const hole=(a)=>{let q=new T.Path();line(q,a);shape.holes.push(q)};
  let w=.762;
  if(letter==='U'){
   line(shape,[[0,1],[.164,1],[.164,.351],[.164,.072,.602,.072,.602,.351],[.602,1],[.766,1],[.766,.354],[.766,-.135,0,-.135,0,.354]])
  }else if(letter==='O'){
   w=.836;
   line(shape,[[0,.434],[0,.583],[0,1.156,.836,1.156,.836,.583],[.836,.434],[.836,-.155,0,-.155,0,.434]]);
   hole([[.171,.434],[.171,.04,.665,.04,.665,.434],[.665,.582],[.665,.955,.171,.955,.171,.582]])
  }else if(letter==='B'){
   w=.716;
   line(shape,[[0,0],[0,1],[.361,1],[.735,1,.778,.651,.56,.532],[.812,.47,.813,0,.373,0]]);
   hole([[.164,.587],[.338,.587],[.559,.587,.572,.856,.343,.856],[.164,.856]]);
   hole([[.164,.146],[.364,.146],[.596,.146,.614,.448,.344,.448],[.164,.448]])
  }else if(letter==='N'){
   w=.78;
   line(shape,[[0,0],[0,1],[.171,1],[.619,.302],[.619,1],[w,1],[w,0],[.614,0],[.164,.698],[.164,0]])
  }else if(letter==='I'){
   w=.17;line(shape,[[0,0],[0,1],[w,1],[w,0]])
  }else if(letter==='V'){
   w=.819;line(shape,[[0,1],[.184,1],[.412,.24],[.642,1],[w,1],[.496,0],[.329,0]])
  }else if(letter==='A'){
   w=.9;
   line(shape,[[0,0],[.362,1],[.541,1],[.9,0],[.719,0],[.641,.234],[.256,.234],[.177,0]]);
   hole([[.304,.376],[.593,.376],[.451,.813]])
  }else if(letter==='T'){
   w=.768;line(shape,[[0,1],[w,1],[w,.841],[.469,.841],[.469,0],[.298,0],[.298,.841],[0,.841]])
  }else if(letter==='H'){
   w=.774;
   line(shape,[[0,0],[0,1],[.163,1],[.163,.602],[.605,.602],[.605,1],[w,1],[w,0],[.605,0],[.605,.456],[.163,.456],[.163,0]])
  }
  return {shape,w}
 }
 // Combine the contours into one draw. The sides have satin bronze edges.
 const letters=new Batch();
 const radius=6.518,base=.76;
 const face=(x,v=0)=>[Math.sin(x/radius)*(radius+v),base+(radius+v)*Math.cos(x/radius)-radius];
 const lamp=(x,y,z,w,h,d,col,a)=>r.part('lamp',x,y,z,w,h,d,col,-a);
 for(let [word,y0,size] of [['UOB',1.86,.752],['INNOVATION',.984,.733],['HUB',.065,.744]]){
  const list=[...word].map(outline);
  let x=-size*(list.reduce((a,p)=>a+p.w,0)+.131*(list.length-1))*.5;
  for(let {shape,w}of list){
   let d=new T.ExtrudeGeometry(shape,{depth:.228,curveSegments:9,bevelEnabled:true,bevelThickness:.009,bevelSize:.009,bevelSegments:1});
   let p=d.attributes.position,N=d.attributes.normal;
   const point=i=>{
    const [u,v]=face(x+size*p.getX(i),size*p.getZ(i));
    const [a,b]=U(u,v);return s.v(a,top+y0+size*p.getY(i),b)
   };
   for(let i=0;i<p.count;i+=3){
    let k=N.getZ(i);
    const col=k>.892?0xfff8e3:k>.37?0xf4e3ba:k>-.52?0xb29976:0x7d715e;
    letters.tri(point(i),point(i+1),point(i+2),col,undefined,s.i)
   }
   x+=size*(w+.131);d.dispose()
  }
 }
 let letterMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 letterMat.name='UOB · halo lettering';
 letterMat.customProgramCacheKey=()=> 'uob_daylight';
 letterMat.onBeforeCompile=q=>{
  q.uniforms.evening=Venues.night;q.uniforms.gold=Venues.gold;
  q.fragmentShader='uniform float evening,gold;\n'+q.fragmentShader.replace('#include <opaque_fragment>',
  'float cover=smoothstep(.6,.92,diffuseColor.r);float t=max(evening,gold*.77);outgoingLight=outgoingLight*.59+diffuseColor.rgb*mix(vec3(.29+.32*t),mix(vec3(.524),vec3(2.3,1.9,1.26),t),cover);\n#include <opaque_fragment>')
 };
 const letterMesh=letters.build(letterMat,false,false);
 letterMesh.name='Innovation Hub · 2026';
 for(let j of [0,1,2]){
  const w=j===1?2.842:1.158;
  for(let k=-4;k<4;k++){
   const a=face(k*w/4,-.085),b=face((k+1)*w/4,-.085);
   s.f.bar(s.pt(...U(...a)),s.pt(...U(...b)),s.base+top+.191+.886*j,.055,.058,0x382e22)
  }
 }
 for(let x of [-.831,.831,-1.757,1.757,-2.59,2.59]){
  let [u,v]=U(...face(x,-.103)),l=Math.abs(x)<1?2.368:1.461;
  r.box(u,top+l/2-.011,v,.061,l,.063,0x332f27,-t+x/radius)
 }
 const body=(m,a)=>[...Array.from({length:25},(_,j)=>U(...face((j-12)*m/12,a))),...Array.from({length:17},(_,j)=>U((8-j)*m*.123,-.76-.49*Math.sin(PI*j/16)))];
 // Keep the pedestrian route to the right of the sign clear.
 let outer=body(2.997,.314),foot=body(2.934,.241);
 s.mass(foot,top-1.34,1.34,0,0xb2a789,0xf1e5c7);
 s.mass(outer,top-.532,.532,0,0xe9d9c3,0xe6dcc6);
 const path=(a,b,bias)=>[a[0]+(b[0]-a[0])*bias,a[1]+(b[1]-a[1])*bias];
 let center=U(0,-.648);
 const trough=body(2.842,-.203).map(q=>path(q,center,.053));
 s.mass(trough,top,.093,0,0x938069,0x53442c);
 for(let j=0;j<24;j++){
  let [x,z]=foot[j],[u,v]=foot[j+1],a=Math.atan2(v-z,u-x);
  let m=Math.hypot(x-u,z-v);
  lamp(.5*(x+u),top-.584,.5*(z+v),m+.016,.081,.064,0x1557ed,a);
  if(j%4===0)r.box(x,top-.253,z,.008,.471,.106,0x978871,-a);
  let k=(j*1.17)%1;
  leaves(path(trough[j],center,.114+k*.081),top+.222,.381+.102*k,346+j);
  leaves(path(trough[40-j%16],center,.174),top+.223,.375+k*.09,495+j)
 }
 const [a,b]=U(0,.287);
 r.hit(a,top,b,5.626,1.812,.78,false,t);
 // These street lamps flank the planted beds in the south approach.
 for(const [x,z]of [[2.517,24.671],[13.913,29.018],[-4.662,21.266],[18.743,29.871]]){
  const y=height(...s.pt(x,z))-s.base;
  r.round(x,y+2.42,z,.061,4.97,0x393732);
  r.round(x,y+.169,z,.14,.426,0x333333);
  r.round(x,y+4.811,z,.266,.187,0x5f5241);
  r.round(x,y+5.042,z,.403,.082,0x3b3831);
  r.part('tablet',x,y+4.942,z,.377,.143,.377,0xfdeacd);
  lamp(x,y+4.932,z,.63,.124,.627,0xffedc7,0);
  r.hit(x,y,z,.154,4.78,.154)
 }
}
