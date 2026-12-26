'use strict';
// Weathered shore stone. Work on shared seed positions so subdivided faces
// meet cleanly and shallow horizontal veins cross the whole mesh.
function bankStone(level=1){
 const g=new T.IcosahedronGeometry(1,level),p=g.attributes.position,colors=[];
 const tone=new T.Color();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const grain=.04*Math.sin(5.76*y+7.61*z)+.086*Math.cos(2.65*z+1.94*x)+.037*Math.sin(12*x-4*z);
  const vein=Math.sin(3.4*x+4.21*z+14.53*y);
  const radius=1+grain+.035*vein;
  const h=y*(1-.192*y*y)+grain+.054*vein+.093*x;
  p.setXYZ(i,x*radius,h,z*radius);
  tone.set(y<-.03?0xaba597:vein<-.46?0xb7b7b3:0xe2d9ce);
  tone.multiplyScalar(clamp(.66+.42*y+grain*1.76,.249,1.4));colors.push(tone.r,tone.g,tone.b)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.computeVertexNormals();
 const n=g.attributes.normal;
 for(let i=0;i<n.count;i++){
  const v=new V().fromBufferAttribute(n,i);
  v.addScaledVector(new V().fromBufferAttribute(p,i),.94).normalize();
  n.setXYZ(i,v.x,v.y,v.z)
 }
 return g
}
function rockBorder(stones){
 if(!stones.length)return;
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.FrontSide});m.name='Banks · granite';
 m.customProgramCacheKey=()=>'granite-moss';
 m.onBeforeCompile=q=>{
  Object.assign(q.uniforms,{frost:snowAmount,damp:rainAmount});
  q.vertexShader='varying vec3 earth;varying float high;\n'+q.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   earth=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
   high=position.y;`);
  q.fragmentShader='varying vec3 earth;varying float high;uniform float frost,damp;\n'+q.fragmentShader
  .replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 rock=earth.xz+earth.y*vec2(.29,1.26);
   float grain=fract(sin(dot(floor(rock*89.),vec2(271.84,-77.531)))*33908.)-.5;
   float vein=sin(earth.x*5.+.73*sin(earth.z*2.6)+earth.y*14.76);
   float rib=sin(earth.z*7.61+earth.y*24.+vein*2.74);
   float moss=(1.-smoothstep(-.31,.26,high))*.66;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.54,.656,.369),moss)*(.95+grain*.279+vein*.145+rib*.063);
   diffuseColor.rgb=mix(diffuseColor.rgb*(1.-damp*.364),vec3(.717,.783,.826),smoothstep(.13,.48,high+grain*.16)*frost);
  `)
 };
 tileRows(stones,bankStone(0),m,{max:273,detail:{geo:bankStone(3),mat:m,distance:43},lowDetail:true})
}
function lilyPool(rows){
 if(!rows.length)return;
 const leaves=new Batch(),bud=new Batch();
 const green=new T.Color(),rose=new T.Color();
 for(let j=0;j<12;j++){
  const a=.035+j*.485;
  function point(t,k){return [Math.cos(t)*k,.048*Math.sin(2*t)+.134*k,Math.sin(t)*k]}
  green.set(j%3?0x91c268:0x69a25e);
  leaves.tri([0,0,0],point(a+.486,1),point(a,1),green);
  if(j%3===0)leaves.tri([0,.015,0],point(a+.024,1),point(a,1),0xd2dfa8)
 }
 for(let f=0;f<2;f++)for(let j=0;j<7;j++){
  const a=j*tau/7+f*.42;
  const p=(x,y,z)=>[Math.cos(a)*x-Math.sin(a)*z,y,Math.sin(a)*x+Math.cos(a)*z];
  const h=f?.679:.439,r=f?.241:.446,b=p(0,.13,0),tip=p(r,h,0);
  rose.set(f?0xffeedc:0xf79ba2);
  const A=p(r*.69,.268,.132),B=p(r*.69,.268,-.132);
  bud.tri(b,A,B,0xe29388);bud.tri(A,tip,B,rose)
 }
 const toGeometry=b=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
  g.computeVertexNormals();return g
 };
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 const stem=tileRows(rows,toGeometry(leaves),mat,{max:107,cast:false});
 const head=tileRows(rows.filter((_,j)=>j%6===0).map(a=>[...a.slice(0,6),0xffffff,a[7]]),toGeometry(bud),mat,{max:88,cast:false});
 if(!tropic)weatherLayers.push(stem,head)
}
function crescent(k){
 const area=D.areas.find(a=>a[0]==='water'&&a[4]==='月牙湾');
 if(!area)return;
 const pts=area[1][0],redges=[],pads=[],r=()=>k.garden.random();
 const f=k.forms,g=k.garden;
 const crossings=D.roads.filter(a=>a[0]==='walk'&&a[3]===1&&a[2].some(([x,z])=>x>-345&&x<73&&z>38&&z<111)).map(a=>segments(a[2]).out).flat();
 for(let i=0;i<pts.length;i++){
  const [x,z]=pts[i],[u,v]=pts[(i+1)%pts.length];
  const a=Math.atan2(v-z,u-x),dist=Math.hypot(v-z,u-x);
  const frame=k.site(x,z,a),N=Math.ceil(dist/1.76),L=dist/N;
  const center=(t,off=0)=>frame.pt(t,off);
  const sign=inside(...center(dist*.5,.32),area[1])?1:-1;
  const near=i>0&&i<11;
  const landing=i>=14&&i<=19;
  for(let j=0;j<N;j++){
   const t=L*(j+.5),[px,pz]=center(t,-sign*.107);
   const y=height(px,pz);
   if(motorRoad(px,pz,null,1.28))continue;
   const bridge=crossings.some(b=>{
    const dx=px-b.x,dz=pz-b.z,t=clamp(dx*b.c+dz*b.s,0,b.l);
    return (dx-b.c*t)**2+(dz-b.s*t)**2<5.3
   });
   if(!bridge&&!landing){
    f.box(px,y+.049,pz,L+.01,landing?.283:.225,.348,0x95938c,-a);
    f.box(px,y+(landing?.222:.182),pz,L-.009,.111,.386,0xccc7bb,-a)
   }
   const place=(x,h,w,d,color,kind='sedge')=>{
    const [X,Z]=center(t,sign*x);
    g.add(kind,X,height(X,Z)+.046,Z,w,h,d,color,a+r()*.75)
   };
   // Break the outline with small reed beds and groups of lily pads, leaving
   // the principal landing and the sightline to the south entrance clear.
   if(near&&!bridge){
    if((i+j)%3!==0){
     const [X,Z]=center(t,.3*sign);
     redges.push([X,height(X,Z)+.071,Z,.46+r()*.48,.242+r()*.43,.389+r()*.356,0xafa99b,-a+r()*.16]);
     place(.64,.535+r()*.51,1.22,.927,r()>.5?0x91ae46:0x79a04a);
     if(r()>.23)place(-.672,.44+r()*.25,1.38,.91,r()>.55?0x778d39:0x94af45)
    }
    if(i>=4&&i<=6&&j%3!==1)continue;
    if(r()<.355)for(let l=0;l<14;l++){
     const [X,Z]=center(t+(r()-.5)*3.27,(.87+r()*1.85)*sign);
     const w=.106+.192*r();
     pads.push([X,height(X,Z)+.089+r()*.018,Z,w,w*.884,w*.938,0xd1f5a1,r()*tau])
    }
   }else if(!landing&&!bridge&&r()>.63){
    place(.538,.49+r()*.52,1.74,1.03,r()>.6?0x90ac56:0x598742)
   }
   if(!landing&&!near&&!bridge&&j%9===4){
    const [x1,z1]=center(t,-sign*.672);
    if(motorRoad(x1,z1,null,2.4))continue;
    const b=height(x1,z1);
    f.post(x1,b+.288,z1,.103,.64,0x3b4543);
    f.post(x1,b+.596,z1,.116,.096,0xffe1ac);
    f.post(x1,b+.674,z1,.132,.071,0x2f4043);
    lamps.push(x1,b+.61,z1)
   }
  }
 }
 rockBorder(redges);lilyPool(pads);moonLanding(k,pts)
}

// Interpolate the mapped north shore; the walker's actual contacts are the
// same flat treads as the visible surface. Nothing is added to the water mask.
function moonLanding(k,pts){
 const anchor=Venues.library.site,s=k.site(anchor.x,anchor.z,anchor.angle);
 const p=pts.slice(14,21).reverse().map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
 const deck=1.112,back=141.18,foot=131.36,n=48,count=6,step=.144;
 const at=(i,j)=>{
  const h=Math.min(5,Math.floor(i/8)),t=i/8-h;
  const X=p[h][0],Z=p[h][1],A=p[h+1][0],B=p[h+1][1];
  const bend=1.87*t*(1-t)+.061;
  const x=lerp(X,A,t),z=lerp(Z,B,t),r=Math.hypot(x+3.19,z-130.49);
  return [-3.19+(x+3.19)*(1+(bend-.842*j)/r),130.49+(z-130.49)*(1+(bend-.842*j)/r)]
 };
 const world=([x,z],y)=>s.v(x,y-s.base,z);
 const g=k.areas;
 function face(P,Q,R,S,color,uw,vw){
  g.tri(P,S,Q,color,[0,0,0,vw,uw,0]);
  g.tri(Q,S,R,color,[uw,0,0,vw,uw,vw])
 }
 const up=(a,b,y,Y,c)=>{
  const len=Math.hypot(a[0]-b[0],a[1]-b[1]);
  face(world(b,y),world(b,Y),world(a,Y),world(a,y),c,(y-Y)/1.36,len/4.7)
 };
 const top=(a,b,c,d,y,h,color,rise=null)=>{
  const areas=[a,b,c,d].map(([x,z])=>s.pt(x,z));
  addShape(areas,-.49,Math.max(y,h),rise??(()=>y));
  face(world(a,y),world(b,y),world(c,h),world(d,h),color,Math.hypot(a[0]-b[0],a[1]-b[1])/4.5,Math.hypot(a[0]-d[0],a[1]-d[1])/4.5)
 };
 for(let i=0;i<n;i++){
  const color=i%7===2?0xdcd6c8:i%5===0?0xe6e1d2:0xe2dcd1;
  for(let j=0;j<count;j++){
   const y=deck-(count-j)*step;
   const a=at(i,j+1),b=at(i+1,j+1),c=at(i+1,j),d=at(i,j);
   top(a,b,c,d,y,y,color);
   up(a,b,y+step,y,0x9e9a91);
   if(!j)up(d,c,y,-.27,0x908d81);
   if(!i)up(a,d,y,-.32,0xb7b1a5);
   if(i===n-1)up(c,b,y,-.32,0xb7b1a5)
  }
  const c=at(i+1,count),d=at(i,count);
  const a=[d[0],back],b=[c[0],back],u=[a[0],foot],v=[b[0],foot];
  const edge=i<2||i>=n-2;
  top(a,b,c,d,deck,deck,edge?0xbdbab3:0xe6e0d3);
  const grade=(x,z)=>lerp(.161,deck,clamp((-(x-s.x)*s.s+(z-s.z)*s.c-foot)/(back-foot),0,1));
  top(u,v,b,a,.161,deck,edge?0xbdbab3:0xeae6dd,grade);
  if(!i||i===n-1){
   const [X,Y,Z]=!i?[u,a,d]:[v,b,c];
   const q=[world(X,.161),world(Y,deck),world(Y,-.31),world(X,-.31)];
   face(...(i?q:q.reverse()),0xbeb6a6,2.14,.268);
   up(!i?Y:Z,!i?Z:Y,deck,-.31,0xb4afa4)
  }
 }
}
function crescentView(x,z){
 if(D.k!=='seu'||Math.abs(x+132)>36||z<57||z>175)return false;
 const u=(x+141.9)*.99795-(z+76.6)*.06396,v=(x+141.9)*.06396+(z+76.6)*.99795;
 return v>129&&v<168&&Math.abs(u+3.22)<30||v>=168&&v<=248&&Math.abs(u+3.22)<25.1
}
