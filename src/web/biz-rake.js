'use strict';
// Shared tiered lecture seating. Two short treads per bank let the
// visitor keep walking between entrance floors. The two fan plans add
// seats at the shoulders rather than continuing through the walls.
const BizRake=(()=>{
 const {axis}=ArtsLink;
 const black=0x222429,dark=0x17191b,desk=0x747c7c,coal=0x3e4142,rim=0x5a5958,brown=0x7d5844,oak=0x9a6132;
 const wall=0x283645,plaster=0xcdc4b7,alloy=0x999b9c,gold=0xd9b577,stone=0xbab3ab,light=0xfef9e7;
 const width=(r,z)=>{
  if(r.fan)return Math.min(5.005+z*.992,9.503+r.D-z);
  return r.id===18?7.092:Math.min(8.634+.038*z,9.031)
 };
 const aisle=r=>r.id===18?3.296:r.id===19?4.568:5.892;
 function seat(r,x,y,z,side,edge,hasPad,n,special){
  const col=r.id===18?0x252d36:r.id===19?0x1e2933:0x1e2023;
  const phi=clamp(.0145*x,-.142,.142),c=Math.cos(phi),s=Math.sin(phi);
  function part(k,u,h,v,w,H,d,col,b=0){
   r.part(k,x+c*u+s*v,y+h,z-s*u+c*v,w,H,d,col,phi,b)
  }
  part('mould',0,.73,.188,.559,.579,1,col);
  part('felt',0,.467,-.071,.523,.109,.414,col,-.079);
  part('stone',0,.386,-.056,.528,.066,.41,dark,-.112);
  part('stone',0,.209,-.009,.109,.428,.083,rim);
  part('stone',0,.037,.006,.211,.061,.347,coal);
  for(let k of edge?[-1,1]:[1]){
   part('stone',k*.316,.503,-.029,.061,.341,.356,black);
   part('stone',k*.316,.673,-.062,.083,.064,.436,dark);
   part('stone',k*.316,.691,-.086,.079,.048,.383,rim);
   if(k>0&&(n%5||hasPad))part('stone',.324,.514,-.053,.045,.304,.372,desk)
  }
  if(hasPad){
   part('stone',.138,.754,-.353,.396,.043,.201,desk);
   if(n%3===1){
    part('stone',.134,.781,-.345,.28,.016,.185,0xe4e0d3);
    part('stone',.217,.796,-.35,.018,.012,.162,0xb6512d)
   }
  }
  if(side){
   const label=String.fromCharCode(65+special);
   r.action(x+.373*side,y,z-.049,.923,'入座 · LT'+r.id+'  '+label+' 排',()=>{
    const a=Math.atan2(-x,z-.541);
    Venues.sit(r.v(x,y+1.245,z-.078),r.site.angle+a,true);
    Object.assign(Venues.seat,{theatre:true,lectureRoom:r.id});
    pitch=Math.atan2(3.629-y-1.245,Math.hypot(x,z-.541))
   },-.093,.253)
  }else if(r.rand()<(special<r.N*.64?.121:.039)&&Math.abs(x)<9.64){
   r.crowd.push([x,y+.007,z-.062,1,Math.floor(r.rand()*4)])
  }
 }
 function bank(r,j,l,h,w,k){
  const z=l+r.dz*.5,c=aisle(r),a=k===0?0:c+.591;
  const size=k===0?2*c-1.172:w-a;
  if(size<.119)return;
  const centre=k===0?0:k*(a+.5*size);
  r.floor(centre,z,size+.017,r.dz+.014,h,r.dy+.117,0x6f6354,'carpet');
  const n=Math.max(0,Math.floor((size-(k?.359:.065))/.636)),d=n*.636;
  if(n<2)return;
  const mid=k===0?0:k*(a+.037+d/2);
  r.hit(mid,h-.031,z-.011,d+.018,1.064,.647);
  r.box(mid,h+.257,z+.019,d,.131,.084,coal);r.shade(mid,0,z,d,.63,.787,.431);
  for(let i=0;i<n;i++){
   const x=mid+(i-(n-1)/2)*.636,edge=i===0||i===n-1;
   const side=i===0&&k>=0?-1:i===n-1&&k<=0?1:0;
   const id=j*31+i+98;
   seat(r,x,h,z+.039-.084*(x/12)**2,side,i===0,!edge&&id%5===2,id,j)
  }
  if(k!==0&&size>d+.26)r.wood(k*(w-.065),h+.086,z,.118,.192,r.dz+.007,brown)
 }
 function row(r,j){
  const c=aisle(r),y=r.dy*(j+1),l=r.F+j*r.dz;
  const w=Math.min(width(r,l),width(r,l+r.dz))-.132;
  for(let dir of [-1,0,1])bank(r,j,l,y,w,dir);
  const colour=r.id===18?0x97644a:0xb37a54;
  for(let dir of [-1,1]){
   const x=dir*c;
   for(let i=0;i<2;i++){
    const h=y-(1-i)*r.dy*.5,z=l+(i+.5)*r.dz*.5;
    r.floor(x,z,1.194,r.dz*.5+.008,h,r.dy*.5+.102,colour,'wood');
    const v=z-.25*r.dz;
    r.box(x,h+.004,v+.06,1.179,.016,.094,rim);
    r.box(x,h+.015,v+.054,1.167,.011,.021,0xc6bead);
    if(j%2===0||i===0)r.lamp(x-.47*dir,h-.036,v,.118,.038,.028,0xffe1ac)
   }
  }
 }
 function landing(s,r){
  // Fill the side wedges and slopes, including the accessible cross
  // aisles on the same plane as the upper and lower doors.
  const {D,H,F,g}=r;
  r.floor(0,F*.5,width(r,0)*2+.039,F+.025,.003,.144,0x7b7165,'carpet');
  if(r.fan)for(let k of [-1,1]){
   const ps=[[4.993*k,0],[4.991*k,F],[k*(4.996+F),F]];
   seaPlate(s,[ps],-.172,.001,0x8b684f,0x746a59,0x86704f)
  }
  const a=width(r,D)-.021,b=width(r,H)-.001;
  r.floor(0,(H+D)*.5,a*2+.09,D-H+.017,g,.348,0x6b6254,'carpet');
  if(b-a>.15)for(let k of [-1,1]){
   const ps=[[a*k,H],[b*k,H],[a*k,D]];
   seaPlate(s,[ps],g-.228,g,brown,0x6e645a,brown)
  }
  for(let j=0;j<r.N;j++){
   const z=F+r.dz*j,h=r.dy*(j+1);
   const w=width(r,z+.5*r.dz);
   for(let k of [-1,1]){
    r.box(k*(w-.221),h-.011,z+.5*r.dz,r.fan?1.378:.54,.117,r.dz+.019,brown);
    r.hit(k*(w-.104),-.079,z+.5*r.dz,r.fan?1.112:.434,h+1.196,r.dz+.019);
    if(j%3===2){
     r.lamp(k*(w-.354),h+.256,z+.5*r.dz,.181,.111,.413,0xf4c88e)
    }
   }
  }
 }
 function walls(s,r){
  const n=r.ring.length,W=r.ring;
  for(let i=0;i<n-1;i++){
   // The LT18 left wall contains a rear side portal.
   const rear=r.id===19&&i===1||r.fan&&i===2||r.id===18&&i===1;
   if(rear&&r.id!==18)continue;
   const a=axis(...W[i],...W[i+1]),{w,t,q}=a;
   const end=r.id===18&&i===0?22.358:w;
   const count=Math.ceil(end/3.818);
   for(let j=0;j<count;j++){
    const x=(j+.5)*end/count,d=end/count;
    const z=a.p(x)[1];
    const h=clamp((z-r.F)/(r.H-r.F),0,1)*r.g;
    const cap=r.top-.418;
    r.part('fabric',...q(x,.5*(cap+h),-.191),d-.012,cap-h,.109,j%3===1?0x303e50:wall,-t);
    r.wood(...q(x,h+.649,-.298),d,1.344,.103,0x9f653f,-t);
    for(let m=0;m<14;m++){
     const u=x+d*((m+.489)/14-.5);
     r.box(...q(u,h+.649,-.359),.052,1.311,.037,black,-t)
    }
    for(let k=0;k<2;k++)r.wood(...q(x,h+.048+1.277*k,-.376),d,.079,.135,0x895635,-t);
    const l=h+1.301;
    const p=x-d*.343;
    r.wood(...q(p,(l+cap)/2,-.29),.312,cap-l,.211,oak,-t);
    r.box(...q(p,l+.9,-.442),.246,.751,.122,alloy,-t);
    r.part('lamp',...q(p,l+.899,-.514),.189,.677,.067,0xffe1a0,-t);
    r.wood(...q(x,cap-.056,-.229),d,.208,.36,oak,-t)
   }
  }
  if(r.id!==18){
   const a=r.fan?5.986:5.098;
   r.part('fabric',0,r.g+1.751,r.D-.209,a*1.686,3.542,.184,wall);
   r.wood(0,r.g+.659,r.D-.335,a*1.711,1.333,.149,oak);
   r.box(0,r.g+2.308,r.D-.34,2.312,1.31,.124,black);
   r.box(0,r.g+2.312,r.D-.41,2.181,1.178,.039,0x112031)
  }
 }
 function build(s,r){
  landing(s,r);walls(s,r);
  for(let j=0;j<r.N;j++)row(r,j);
  BizPodium.build(s,r)
 }
 return {build,width,aisle}
})();
