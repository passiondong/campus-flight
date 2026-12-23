'use strict';
// SEU engineering centre. A rendering-based reconstruction of the intended form.
// The two faceted loops, their common atrium and observation spire are schematic.
function easedCorners(ps,r=5,steps=5){
 const out=[];
 for(let j=0;j<ps.length;j++){
  let [x,z]=ps[j];
  function tangent(p){
   let [u,v]=p,L=Math.hypot(x-u,z-v),t=Math.min(.39,r/Math.max(.01,L));
   return [lerp(x,u,t),lerp(z,v,t)]
  }
  let [x1,z1]=tangent(ps[(j-1+ps.length)%ps.length]),[x2,z2]=tangent(ps[(j+1)%ps.length]);
  for(let i=0;i<=steps;i++){
   let t=i/steps,u=1-t;
   out.push([x1*u*u+2*x*u*t+x2*t*t,z1*u*u+2*z*u*t+z2*t*t])
  }
 }
 return out
}
function edgeOffset(ps,amount){
 const sign=ps.reduce((sum,[x,z],i)=>{const [u,v]=ps[(i+1)%ps.length];return sum+x*v-z*u},0)>0?1:-1;
 return ps.map(([x,z],i)=>{
  const [a,b]=ps[(i-1+ps.length)%ps.length],[u,v]=ps[(i+1)%ps.length],s=Math.hypot(x-a,z-b),l=Math.hypot(x-u,z-v);
  const dx=(z-b)/s+(v-z)/l,dz=(a-x)/s+(x-u)/l,d=Math.max(.9,(dx*dx+dz*dz)*.5);
  return [x+sign*dx*amount/d,z+sign*dz*amount/d]
 })
}
function sweptRange(s,p,lo,hi,n,grass=false){
 const tint=0xc4d1df,white=0xf1f0e9,steel=0x909da1,finished=0xbfb8ab;
 let inner=edgeOffset(p,-.89),tier=edgeOffset(p,.09),small=edgeOffset(p,-.33);
 addShape(p.map(([x,z])=>s.pt(x,z)),s.base+lo,s.base+hi);
 facadeLoop(s,inner,lo,hi,n,tint,2,2.28);
 for(let f=0;f<n;f++){
  const y=lerp(lo,hi,f/n),w=lerp(lo,hi,(f+1)/n),upper=f===n-1;
  let top=upper?w-.41:y+1.01,band=f%4===0?tier:small;
  if(upper)top=y+1.01;
  s.belt(inner,band,y-.12,y,steel);
  s.belt(band,band,y,top,white);
  s.belt(band,inner,top,top+.27,white);
  s.belt(inner,small,w-.71,w-.67,steel);
  s.belt(small,small,w-.67,w-.38,white);
  s.belt(small,inner,w-.38,w-.31,steel)
 }
 s.belt(inner,tier,hi-1.1,hi-.7,white);
 s.belt(tier,tier,hi-.7,hi+.21,white);
 s.belt(tier,inner,hi+.21,hi+.21,white);
 s.belt(inner,inner,hi,hi+.21,steel);
 s.cap(inner,hi,grass?0x849452:finished);
 s.cap(p,lo-.13,0xd1cfc5)
}
function roofPlanting(s,x,z,y,scale){
 let [a,b]=s.pt(x,z);
 planted.push([a,b,scale,1,y+s.base+.08]);
 s.post(x,y+.18,z,.93,.33,0x626a3d)
}
function institutePaving(c){
 let b=D.b.find(b=>b.id==='seu-engineering');
 c.save();c.translate(b.x,b.z);c.rotate(b.azimuth);
 const R=([x,z],r,col,thick=0)=>{
  c.beginPath();c.arc(x,z,r,0,tau);
  if(thick){c.strokeStyle=col;c.lineWidth=thick;c.stroke()}
  else{c.fillStyle=col;c.fill()}
 };
 const path=[[-92,14],[-62,8],[-16,4],[16,-15],[39,-37],[51,-56]];
 road(c,path,12.71,'#c5c1b9');
 road(c,[[3,89],[1,51],[-14,16],[-26,-17],[-21,-55],[-4,-82]],11.21,'#d7d1c5');
 road(c,[[-45,66],[-22,42],[14,18],[44,16],[72,31]],8.42,'#bbb7ac');
 road(c,[[-83,-27],[-53,-18],[-37,-12],[-17,3]],6.23,'#d2cfc7');
 for(let line of [-24,-18,27,35])road(c,[[-61,line],[54,line-27]],.63,'#969586');
 const center=[-5,-10.7];
 R(center,18.6,'#aeaaa4');R(center,17.1,'#dad6cd');R(center,11.3,'#969a9c');
 for(let k=0;k<32;k++){
  let a=k*tau/32,point=d=>[-5+Math.cos(a)*d,-10.7+Math.sin(a)*d];
  road(c,[point(7.1),point(18.9)],.51,'#6d777e')
 }
 for(let [x,z,r] of [[-39,-55,16],[33,43,16],[9,54,9],[-37,1,10]]){
  R([x,z],r+2.53,'#8e9087');R([x,z],r+1.73,'#d4d1be');R([x,z],r,'#8da364')
 }
 c.restore()
}
function instituteCourt(s,x,z){
 const pale=0xe3e3df,bronze=0xaf7452,elev=height(...s.pt(x,z))-s.base;
 const n=48;
 s.mass(s.ring(x,z,5.87,n),elev-.74,14.13,3,0xc4d4d7,0x6c757c,2);
 for(let j=0;j<n;j++){
  let a=j*tau/n,c=Math.cos(a),m=Math.sin(a);
  s.box(x+c*5.93,elev+6.41,z+m*5.93,.18,13.58,.083,j%3?0xb6b1a8:0xce9b67,a);
  if(j%3===0){
   let i=3.22+a;
   const end=[x+10.13*Math.cos(i),elev+.48,z+10.13*Math.sin(i)];
   s.post(end[0],elev+.21,end[2],.18,1.41,0x60625f);
   s.post(end[0],elev+.97,end[2],.167,.25,0xffedb1)
  }
 }
 for(let h of [3.8,7.31,11.06]){
  s.band(x,z,5.84,6.21,h,h+.08,pale,n);
  s.band(x,z,6.21,6.21,h+.08,h+.35,bronze,n);
  s.band(x,z,6.21,5.84,h+.35,h+.41,pale,n)
 }
 for(let j of [0,PI]){
  let t=setAxis(s,x,z,j);
  t.box(0,3.83,6.03,5.28,.2,2.41,bronze);
  lobby(t,0,6.04,elev+.13,4.28,2,bronze)
 }
 for(let i=0;i<32;i++){
  const a=i*tau/32;
  for(let j of [-1,1]){
   const pt=(y,angle,r)=>[x+Math.cos(angle)*r,y,z+Math.sin(angle)*r];
   const row=[[11.44,6.06],[14.21,6.72],[19.1,10.82],[20.32,11.85],[24.6,14.32],[30.61,17.88],[36.27,18.93],[40.66,19.62]];
   for(let k=0;k+1<row.length;k++){
    const [h1,r1]=row[k],[h2,r2]=row[k+1];
    brace(s,pt(h1,a+j*k*.086,r1),pt(h2,a+j*(k+1)*.086,r2),.088,j===1?0xa77859:0xd0a275,4)
   }
  }
 }
 for(let [u,v,angle] of [[-38,14,.14],[32,27,.03],[22,49,1.1],[-42,-31,.34],[28,-4,1.22],[-48,43,-.79],[8,40,.39]]){
  let t=setAxis(s,u,v,angle),h=height(t.x,t.z)-t.base;
  t.box(0,h+.43,0,5.26,.28,1.17,0x9f7751);
  for(let j of [-1,1])t.box(j*1.75,h+.13,0,.64,.48,.79,0x999791);
  for(let j=-2;j<=2;j++)t.box(0,h+.577,j*.216,5.31,.04,.168,0xc79661)
 }
}
function engineering(s){
 const silver=0xc8cac8,white=0xe9e8e6,sand=0xcac3ac;
 const [n,south,w,e]=s.b.wings.map(p=>easedCorners(p,6.3));
 // Relieved lower storeys leave openings between the courtyards.
 const podium=(p,h)=>{
  const q=easedCorners(p,3.61,4);
  sweptRange(s,q,-3.59,h,Math.round(h/4)+1);
  s.cap(edgeOffset(q,-2.21),h+.02,0x77844a)
 };
 podium([[-93,-24],[-93,-74],[-52,-111],[-17,-111],[-14,-91],[-44,-91],[-69,-67],[-70,-45],[-57,-24]],18.57);
 podium([[-2,-90],[16,-72],[16,-42],[-1,-42]],18.53);
 podium([[34,-7],[54,-31],[85,-11],[84,39],[64,41],[63,6]],19.69);
 podium([[87,54],[87,76],[52,101],[-9,101],[-36,75],[-28,55],[4,77],[44,77],[63,61]],19.69);
 podium([[-92,-26],[-69,-21],[-67,13],[-42,42],[-56,53],[-94,26]],11.37);
 sweptRange(s,n,18.36,47.52,7,true);
 sweptRange(s,south,19.55,46.08,6,true);
 sweptRange(s,w,11.26,23.59,3);
 sweptRange(s,e,12.6,25.12,3,true);
 // Paved promenades break up the planted roof.
 s.cap(easedCorners([[-88,-73],[-53,-109],[-28,-109],[-21,-101],[-28,-91],[-47,-90],[-69,-70]],3),47.577,0xc7bda8);
 s.cap(easedCorners([[-22,83],[-1,98],[37,98],[37,80],[2,80],[-9,66]],1.9),46.14,0xbeb3a0);
 s.cap(easedCorners([[-93,-34],[-71,-30],[-68,15],[-79,19],[-93,14]],1.94),23.63,0x829658);
 for(let [x,z,h] of [[-87,-40,47.52],[-77,-31,47.52],[-45,-101,47.52],[-11,-90,47.52],[1,-66,47.52],[53,87,46.08],[72,55,46.08],[74,42,46.08],[75,9,46.08],[48,-17,46.08],[-26,64,46.08],[-28,56,46.08]]){
  roofPlanting(s,x,z,h,35);roofPlanting(s,x+3.2,z-1.06,h,48)
 }
 // Recessed columns and shallow taper at the corners.
 for(let [x,z,h] of [[-63,-19,18.6],[-72,-18,18.6],[-4,-55,18.6],[7,-48,18.6],[41,-15,19.7],[58,-14,19.7],[76,34,19.7],[71,55,19.7],[-29,67,19.7],[-88,7,11.6],[24,-44,13],[8,-55,13]]){
  s.post(x,h*.5-1.67,z,.64,h+3.53,silver);
  s.band(x,z,.62,1.32,h-1.93,h-.09,pearl,12)
 }
 const links=[[-67,-9,-14,-9,12.14],[-5,-12,39,-13,11.83],[-4,-14,4,-59,11.39],[-9,-4,-29,61,14.62]];
 for(let [x,z,u,v,width] of links){
  const a=Math.atan2(v-z,u-x),L=Math.hypot(u-x,v-z),t=setAxis(s,(u+x)/2,(v+z)/2,a);
  sweptRange(t,easedCorners(rectangle(0,0,L,width),2.83,3),22.47,32.56,2);
  deckSlab(t,0,0,L-.2,width-.71,32.61,.26,sand);
  for(let j of [-1,1]){
   t.box(0,33.04,j*(width/2-.2),L,.74,.44,0xd1cfc5);
   t.box(0,33.46,j*(width/2-.2),L,.1,.07,white)
  }
  if(L>53)planter(t,12,32.62,1.77,13,4.1,.55,white,0x779442,64)
 }
 // Bronze atrium. The structural top is 47.7 m, the observation crown 85 m.
 const cx=-5,cz=-10.7;
 instituteCourt(s,cx,cz);
 s.band(cx,cz,5.64,11.68,13.11,20.32,0x9a6644,48);
 s.band(cx,cz,11.67,17.69,20.32,30.58,0xb87b50,48);
 s.band(cx,cz,17.69,19.58,30.58,40.84,0xdd9c71,48);
 for(let i=0;i<44;i++){
  let a=tau*i/44;
  let point=(d,y)=>[cx+Math.cos(a)*d,y,cz+Math.sin(a)*d];
  brace(s,point(5.64,13.11),point(17.82,30.62),.083,0x6e5140,4);
  brace(s,point(17.82,30.62),point(19.66,40.89),.083,0xab6c4a,4)
 }
 for(let i=0;i<6;i++){
  let h=14+4.81*i,r=h<30.58?lerp(5.68,17.8,(h-13.11)/17.47):lerp(17.8,19.76,(h-30.58)/10.26);
  s.band(cx,cz,r,r+.12,h,h+.135,0x825137,48)
 }
 addShape(s.ring(cx,cz,18.64).map(p=>s.pt(...p)),s.base+18,s.base+41.5);
 s.band(cx,cz,19.72,20.11,40.62,41.44,white,48);
 s.band(cx,cz,20.11,16.83,41.44,41.51,sand,48);
 s.cap(s.ring(cx,cz,16.88,48),41.43,0x829455);
 for(let i=0;i<8;i++){
  let p=t=>Math.cos(t*PI/16)*7.2;
  s.band(1.4,-6.15,p(i),p(i+1),41.5+4.71*Math.sin(i*PI/16),41.5+4.71*Math.sin((i+1)*PI/16),i<4?0xc7b0ac:0xcebcbe,28)
 }
 let x=-14.61,z=-18.76;
 s.band(x,z,4.31,1.44,41.41,84.93,0xf4ece1,28);
 for(let j=0;j<16;j++){
  let a=j*tau/16,c=Math.cos(a),m=Math.sin(a);
  brace(s,[x+c*4.28,41.5,z+m*4.28],[x+c*1.46,84.88,z+m*1.46],.125,j%3?0x96806b:0xf8f1da,5)
 }
 addShape(s.ring(x,z,4).map(p=>s.pt(...p)),s.base+41.39,s.base+85);
 s.cap(s.ring(x,z,1.45,28),85,white);
 s.band(x,z,2.33,6.88,68.15,69.76,white);
 s.mass(s.ring(x,z,6.55),69.74,2.92,1,0xc8d5db,0xc8cac7,2);
 s.band(x,z,6.81,6.82,72.49,72.83,white);
 s.cap(s.ring(x,z,6.86),72.86,0xc7b8a5);
 addShape(s.ring(x,z,6.86).map(p=>s.pt(...p)),s.base+72.48,s.base+72.87,()=>s.base+72.87);
 // Internal paths and planted islands.
 for(let [xx,zz,rx,rz] of [[-39,-55,15,13],[33,43,15,10],[9,54,8,4],[-37,1,8,6]]){
  let y=height(...s.pt(xx,zz))-s.base;
  s.mass(s.ring(xx,zz,rx,24,rz/rx),y-.9,1.43,0,silver,0x729241);
  for(let j=0;j<6;j++)roofPlanting(s,xx+rx*Math.cos(j*1.08)*.56,zz+rz*Math.sin(j*1.08)*.68,y+.49,54+6*j)
 }
 for(let [xx,zz] of [[-63,-36],[64,48],[-24,57],[19,-51]])s.post(xx,8.06,zz,.69,21.63,pearl);
 lobby(s,23,101.98,.13,15.7,6,silver)
}
