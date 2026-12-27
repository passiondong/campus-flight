'use strict';
// Raised metal caps on the limestone side of the MRB entrance. Shapes
// are in local cap heights. Reuse the NUS lettering from Engineering.
const BizType=(()=>{
 function face(ch){
  if('NUSIEGR'.includes(ch))return EngineeringLawn.letter(ch);
  const shape=new T.Shape();
  const path=(p,points)=>{
   p.moveTo(...points[0]);for(let q of points.slice(1))q.length===2?p.lineTo(...q):p.bezierCurveTo(...q);
   p.closePath()
  };
  function hole(points){let p=new T.Path();path(p,points);shape.holes.push(p)}
  function trace(w,p){path(shape,p);return {w,shape}}
  if(ch==='J')return trace(.561,[[0,.344],[.193,.344],[.193,.096,.357,.077,.357,.302],[.357,1],[.556,1],[.556,.311],[.556,-.118,0,-.118,0,.344]]);
  if(ch==='7')return trace(.581,[[0,.818],[0,1],[.565,1],[.565,.843],[.296,.003],[.083,.003],[.363,.818]]);
  if(ch==='P'){
   hole([[.188,.519],[.299,.52],[.508,.526,.508,.834,.291,.834],[.188,.834]]);
   return trace(.643,[[0,0],[0,1],[.309,1],[.742,.999,.748,.364,.374,.346],[.192,.342],[.192,0]])
  }
  if(ch==='B'){
   hole([[.211,.575],[.298,.575],[.477,.575,.461,.826,.31,.826],[.211,.826]]);
   hole([[.211,.169],[.314,.169],[.505,.169,.485,.425,.305,.425],[.211,.425]]);
   return trace(.646,[[0,0],[0,1],[.332,1],[.635,1,.718,.654,.486,.526],[.753,.435,.673,0,.344,0]])
  }
  if(ch==='C')return trace(.597,[[.592,.73],[.382,.725],[.352,.921,.187,.868,.2,.502],[.193,.172,.343,.034,.399,.318],[.598,.301],[.533,-.19,-.01,-.11,0,.494],[-.013,1.075,.538,1.194,.592,.73]]);
  if(ch==='H')return trace(.609,[[0,0],[0,1],[.207,1],[.207,.612],[.4,.612],[.4,1],[.609,1],[.609,0],[.4,0],[.4,.428],[.207,.428],[.207,0]]);
  if(ch==='O'){
   hole([[.33,.837],[.173,.837,.16,.162,.329,.162],[.49,.162,.5,.837,.33,.837]]);
   return trace(.666,[[.326,1.011],[-.113,1.011,-.101,-.012,.326,-.012],[.762,-.012,.779,1.011,.326,1.011]])
  }
  if(ch==='L')return trace(.469,[[0,0],[0,1],[.211,1],[.211,.188],[.469,.188],[.469,0]]);
  if(ch==='M')return trace(.814,[[0,0],[0,1],[.253,1],[.409,.422],[.561,1],[.814,1],[.814,0],[.634,0],[.637,.595],[.483,0],[.339,0],[.175,.599],[.183,0]]);
  if(ch==='T')return trace(.542,[[0,.811],[0,1],[.542,1],[.542,.811],[.374,.811],[.374,0],[.169,0],[.169,.811]]);
  if(ch==='A'){
   hole([[.26,.363],[.398,.363],[.329,.763]]);
   return trace(.659,[[0,0],[.21,1],[.449,1],[.659,0],[.458,0],[.427,.194],[.23,.194],[.195,0]])
  }
  if(ch==='Y')return trace(.633,[[0,1],[.217,1],[.32,.623],[.413,1],[.633,1],[.42,.389],[.42,0],[.215,0],[.215,.389]]);
  if(ch==='D'){
   hole([[.215,.823],[.215,.182],[.286,.182],[.477,.182,.477,.823,.286,.823]]);
   return trace(.623,[[0,0],[0,1],[.271,1],[.731,1,.746,0,.265,0]])
  }
  if(ch==='F')return trace(.448,[[0,0],[0,1],[.448,1],[.448,.817],[.204,.817],[.204,.572],[.415,.572],[.415,.388],[.204,.388],[.204,0]]);
  if(ch==='W')return trace(.886,[[0,1],[.191,1],[.264,.354],[.349,1],[.525,1],[.615,.353],[.695,1],[.88,1],[.721,0],[.525,0],[.438,.603],[.347,0],[.154,0]]);
  if(ch==='Z')return trace(.624,[[.012,1],[.596,1],[.596,.827],[.237,.18],[.619,.18],[.619,0],[0,0],[0,.164],[.351,.827],[.012,.827]]);
  if(ch==='2')return trace(.652,[[.048,.776],[.069,1.053,.606,1.139,.623,.753],[.646,.571,.473,.401,.271,.198],[.631,.198],[.631,0],[.023,0],[.023,.178],[.362,.521,.424,.632,.414,.736],[.404,.877,.226,.852,.211,.719],[.048,.719]]);
  if(ch===' ')return {w:.328}
  throw Error(ch)
 }
 function raised(s,x,y,z,theta,rows,label='MRB · entrance',navy=false){
  const front=new Batch(),c=Math.cos(theta),sn=Math.sin(theta);
  for(let [str,width,h,oy,ox,deep=.122]of rows){
   const glyphs=Array.from(str,face),full=glyphs.reduce((v,g)=>v+g.w,0)+(glyphs.length-1)*.076;
   let shift=0;
   for(let g of glyphs){
    if(g.shape){
     let geo=new T.ExtrudeGeometry(g.shape,{curveSegments:8,depth:deep/h,bevelEnabled:true,bevelThickness:.009,bevelSize:.008,bevelSegments:1});
     const p=geo.attributes.position,n=geo.attributes.normal;
     function v(i){
      const u=ox+(shift+p.getX(i))*width/full,d=.014+p.getZ(i)*h;
      return s.v(x+c*u-sn*d,y+oy+p.getY(i)*h,z+sn*u+c*d)
     }
     for(let i=0;i<p.count;i+=3)front.tri(v(i),v(i+1),v(i+2),navy==='charcoal'?(n.getZ(i)>.41?0x29282c:0x161419):navy==='silver'?(n.getZ(i)>.494?0x939897:0x454945):navy==='orange'?(n.getZ(i)>.464?0xc64b26:0x772513):navy==='brass'?(n.getZ(i)>.484?0xb6a67e:0x685632):navy?(n.getZ(i)>.494?0x214473:0x141b2b):n.getZ(i)>.494?0xfffefa:n.getZ(i)>.022?0x939392:0x454849);
     geo.dispose()
    }
    shift+=g.w+.076
   }
  }
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.261,metalness:.278,emissive:navy==='charcoal'?0x090808:navy==='silver'?0x212526:navy==='orange'?0x571502:navy==='brass'?0x332514:navy?0x0b1425:0x383b3c,envMapIntensity:.721});
  front.build(m,true,true).name=label
 }
 return {raised}
})();
