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
// Edge bands step out at the transfers. The first two levels behind them
// are read as one tall glazed hall in both courtyard visualisations.
function sweptRange(s,p,lo,hi,n,grass=false){
 const tint=0xcedcea,white=0xf5f6f6,steel=0x78899a,finished=0xc6c3b8;
 const inner=edgeOffset(p,-.89),tier=edgeOffset(p,.09),small=edgeOffset(p,-.33);
 const lip=edgeOffset(p,.29),blade=edgeOffset(p,-.53),lobby=lo<0;
 const floor=(hi-lo)/n;
 addShape(p.map(([x,z])=>s.pt(x,z)),s.base+lo,s.base+hi);
 facadeLoop(s,inner,lo,hi,n,tint,2,2.417);
 if(lobby){
  const top=lo+3*floor;
  for(let i=0;i<inner.length;i++){
   const [x,z]=inner[i],[u,v]=inner[(i+1)%inner.length];
   const len=Math.hypot(x-u,z-v),num=Math.ceil(len/1.894),a=Math.atan2(v-z,u-x);
   for(let j=0;j<num;j++){
    const pt=s.v(lerp(x,u,j/num),top*.5,lerp(z,v,j/num));
    s.f.box(...pt,.092,top+.516,.319,0x49565e,-s.angle-a)
   }
  }
 }
 for(let f=0;f<n;f++){
  const y=lerp(lo,hi,f/n),w=lerp(lo,hi,(f+1)/n);
  if(lobby&&f<3){
   if(f===1){
    s.belt(inner,tier,y-.644,y-.637,steel);
    s.belt(tier,tier,y-.637,y-.159,0x87898a);
    s.belt(tier,inner,y-.159,y-.144,0x969999)
   }
   s.belt(inner,blade,w-.455,w-.445,0x777e83);
   s.belt(blade,blade,w-.445,w-.277,0x465764);
   s.belt(blade,inner,w-.277,w-.271,0x797f85);
   continue
  }
  const strong=f===0||f===n-1||lobby&&f===3;
  const top=y+(strong?1.423:1.117),band=strong?lip:f%2?small:tier;
  s.belt(inner,band,y-.168,y,steel);
  s.belt(band,band,y,top,white);
  s.belt(band,inner,top,top+.134,0xc5ccd1);
  s.belt(inner,small,w-.748,w-.691,steel);
  s.belt(small,small,w-.691,w-.362,white);
  s.belt(small,inner,w-.362,w-.316,steel);
  if(strong){
   const shadow=edgeOffset(p,.323);
   s.belt(shadow,shadow,y+.211,y+.269,0x8696a1)
  }
 }
 s.belt(inner,tier,hi-1.1,hi-.7,white);
 s.belt(tier,tier,hi-.7,hi+.274,white);
 s.belt(tier,inner,hi+.274,hi+.274,white);
 s.belt(inner,inner,hi,hi+.274,steel);
 s.cap(inner,hi,grass?0x83905b:finished);
 s.cap(p,lo-.13,0xd9dad9)
}
function engineeringWalk(k){
 if(InstituteSite.active)return;
 const b=D.b.find(b=>b.id==='seu-engineering'),s=k.site(b.x,b.z,b.azimuth);
 for(const [x,z,w,d,a] of [
  [-5,-10.7,33,38,0],[-10.47,19,10.37,35,.221],[22,11,52,9.16,-.457],
  [31,-8,37,7.85,-.09],[-42,-18,41.21,8.3,-.087],[-19,-36,10.4,47,.193],
  [25.21,112,18.94,22,.07]
 ]){
  const t=k.siteAt(s,x,z,a);
  k.pavement(t,0,0,w,d,0xddd8d0,.051+.012*a,2.046)
 }
 for(const [x,z,a] of [[-53,-7,.113],[-29,-29,-1.326],[24,31,.514],[41,23,-.911],[15.3,110,.13],[34.54,111,-.109]]){
  const t=k.siteAt(s,x,z,a);
  k.bench(t,0,0,0,0xb68758,3.148);
  k.lamp(t,2.193,-.933,4.118)
 }
}
function roofPlanting(s,x,z,y,scale){
 let [a,b]=s.pt(x,z);
 planted.push([a,b,scale,1,y+s.base+.08]);
 s.post(x,y+.18,z,.93,.33,0x626a3d)
}
function institutePaving(c){
 if(InstituteSite.active)return InstituteSite.ground(c);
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
 for(let [u,v,angle] of [[-38,14,.14],[32,27,.03],[22,49,1.1],[-42,-31,.34],[28,-4,1.22],[-48,43,-.79],[8,40,.39]]){
  let t=setAxis(s,u,v,angle),h=height(t.x,t.z)-t.base;
  t.box(0,h+.43,0,5.26,.28,1.17,0x9f7751);
  for(let j of [-1,1])t.box(j*1.75,h+.13,0,.64,.48,.79,0x999791);
  for(let j=-2;j<=2;j++)t.box(0,h+.577,j*.216,5.31,.04,.168,0xc79661)
 }
}
function engineering(s){
 if(InstituteSite.active)return InstituteSite.frame(s);
 const silver=0xc8cac8,white=0xe9e8e6,sand=0xcac3ac;
 const [n,south,w,e]=s.b.wings.map(p=>easedCorners(p,8.32,7));
 s.b.sourceLabel='工科综合科研楼 · 设计示意（主体高度有公开资料）';
 s.b.sourceUrl=s.b.designUrl;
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
 engineeringAtrium(s,cx,cz,links);
 // Internal paths and planted islands.
 for(let [xx,zz,rx,rz] of [[-39,-55,15,13],[33,43,15,10],[9,54,8,4],[-37,1,8,6]]){
  let y=height(...s.pt(xx,zz))-s.base;
  s.mass(s.ring(xx,zz,rx,24,rz/rx),y-.9,1.43,0,silver,0x729241);
  for(let j=0;j<6;j++)roofPlanting(s,xx+rx*Math.cos(j*1.08)*.56,zz+rz*Math.sin(j*1.08)*.68,y+.49,54+6*j)
 }
 for(let [xx,zz] of [[-63,-36],[64,48],[-24,57],[19,-51]])s.post(xx,8.06,zz,.69,21.63,pearl);
 // Reflect the recessed south lobby and a thin tensile canopy.
 for(const [x,z,r] of [[8.6,110.14,82],[11.56,117.3,66],[36.13,115.24,71]])planted.push([...s.pt(x,z),r,1]);
 const entrance=setAxis(s,23,101.823);
 const y=height(...entrance.pt(0,4.82))-s.base+.069;
 lobby(entrance,0,.21,y,15.7,6,silver,0x354759,4.896);
 entrance.box(0,5.21,2.084,19.08,.373,5.819,white);
 for(let q of [-1,1]){
  entrance.post(q*8.42,2.12,4.278,.187,5.956,0x838e93);
  brace(entrance,[q*6.831,7.633,-.239],[q*8.213,5.431,4.882],.062,silver)
 }
 entrance.box(0,5.026,5.021,18.899,.119,.094,0x808e9c);
 const face=setAxis(s,70.016,-22.772,PI+.60977);
 face.box(0,13.081,.036,13.594,1.333,.749,white);
 face.sign('工科综合科研楼',0,13.098,.474,8.816,1.08,'#73593c')
}

// Construction photos still show the frame. Keep the project's finished
// design mode. ACCTN's courtyard view shows the undersides of the skybridges,
// a tinted glass lantern over the atrium and a slim, asymmetric white crown.
function engineeringAtrium(s,cx,cz,links){
 const steel=0x5c686f,pearl=0xf8f8f5,sand=0xd2c1ac;
 const glass=new Batch(),luminaires=[];
 const pin=(t,x,y,z,w,d)=>luminaires.push([...t.v(x,y,z),w,.084,d,0xffebc8,-t.angle]);
 const profile=[[13.063,5.783],[15.46,7.581],[17.94,9.518],[20.518,11.653],[23.123,13.471],[25.84,15.092],[28.746,16.552],[31.781,17.727],[34.837,18.673],[37.919,19.293],[40.831,19.66]];
 const col=[0x93837f,0x9c8581,0xb2978e,0xc2a291,0xb19a95,0xb8a5a1,0xb6a8ad,0xa2a3b9,0xa9b8c7,0xc9d7dc];
 const n=48;
 for(let j=0;j<profile.length-1;j++){
  const [y,r]=profile[j],[hi,R]=profile[j+1];
  const point=(i,Y,radius)=>[cx+radius*Math.cos(i*tau/n),Y,cz+radius*Math.sin(i*tau/n)];
  for(let i=0;i<n;i++){
   const pos=(i,Y,R)=>s.v(...point(i,Y,R));
   const c=new T.Color(col[j]).multiplyScalar(.933+.08*Math.cos(.52*i+j*.251)+.034*Math.sin(7*i));
   glass.quad(pos(i,y,r),pos(i,hi,R),pos(i+1,hi,R),pos(i+1,y,r),c);
   brace(s,point(i,y,r+.043),point(i,hi,R+.043),.048,steel,4)
  }
  s.band(cx,cz,r-.019,r+.105,y-.068,y+.077,0x88807b,n);
  // Elevation-dependent solid volume leaves air around the tapered base.
  addShape(s.ring(cx,cz,(r+R)*.5,n).map(p=>s.pt(...p)),s.base+y,s.base+hi)
 }
 s.band(cx,cz,19.687,19.781,40.62,41.489,pearl,n);
 s.band(cx,cz,19.781,16.83,41.489,41.51,sand,n);
 s.cap(s.ring(cx,cz,16.88,n),41.43,0xa3af86);
 s.band(cx,cz,19.739,19.811,41.08,41.173,0x657481,n);
 for(let i=0;i<8;i++){
  const r=t=>Math.cos(t*PI/16)*7.2;
  s.band(1.4,-6.15,r(i),r(i+1),41.5+4.71*Math.sin(i*PI/16),41.5+4.71*Math.sin((i+1)*PI/16),i<4?0xb6bbc1:0xc8d3d6,28)
 }
 const x=-14.61,z=-18.76;
 // The observation deck is narrower on its west face, with a glazed slot
 // just below the coping. The inclined tip still tops out at 85 metres.
 const ring=(w,d)=>easedCorners(rectangle(x,z,w,d),Math.min(2.12,d*.41),7);
 const shaft=ring(7.53,6.48),base=ring(4.62,3.782),end=ring(3.522,2.69);
 s.belt(shaft,base,41.381,68.153,pearl);
 for(let j=0;j<shaft.length;j+=2){
  const [a,b]=shaft[j],[u,v]=base[j];
  brace(s,[a,41.41,b],[u,68.159,v],.039,0xc0c6c5,4)
 }
 const brim=ring(12.65,8.91),frame=ring(13.4,9.359);
 s.belt(base,brim,68.14,69.782,pearl);
 s.belt(brim,frame,69.782,70.031,pearl);
 s.belt(frame,frame,70.031,72.572,0x586981);
 for(let j=0;j<frame.length;j++){
  const [a,b]=frame[j],[u,v]=frame[(j+1)%frame.length],n=Math.ceil(Math.hypot(a-u,b-v)/1.418);
  for(let i=0;i<n;i++){
   const q=lerp(a,u,i/n),r=lerp(b,v,i/n);
   s.f.box(...s.v(q,71.271,r),.107,2.604,.123,0xbfc9ce,-s.angle)
  }
 }
 s.belt(frame,frame,72.572,72.884,pearl);s.cap(frame,72.884,0xd3d4d0);
 const tip=end.map(([a,b])=>s.v(a-.38,85-(a-x+1.761)*1.061,b+.124));
 for(let j=0;j<end.length;j++){
  const k=(j+1)%end.length;
  s.tops.quad(s.v(base[j][0],72.873,base[j][1]),s.v(base[k][0],72.873,base[k][1]),tip[k],tip[j],pearl);
  if(j>0&&k!==0)s.tops.tri(tip[0],tip[j],tip[k],0xd1d8d9)
 }
 const place=p=>p.map(q=>s.pt(...q));
 addShape(place(shaft),s.base+41.31,s.base+68.29);
 addShape(place(base),s.base+72.88,s.base+85);
 addShape(place(brim),s.base+69.481,s.base+72.885);
 addShape(place(frame),s.base+72.511,s.base+72.885,()=>s.base+72.885);
 // Slender downlights along the deep soffits and silver bridge shadow lines.
 for(const [x,z,u,v,width] of links){
  const a=Math.atan2(v-z,u-x),L=Math.hypot(u-x,v-z),t=setAxis(s,(x+u)/2,(z+v)/2,a);
  for(const q of [-1,1]){
   const edge=q*(width/2-.124),inside=q*(width/2-1.063);
   t.box(0,22.379,edge,L-4.78,.233,.366,pearl);
   t.box(0,22.307,inside,L-4.783,.138,.314,0xc1c2be);
   for(let j=0;j<L-6;j+=3.587)pin(t,j-L/2+3.11,22.198,inside,.326,.245);
   for(let j=0;j<L-4;j+=2.563)t.f.box(...t.v(j-L/2+2.27,27.26,edge*.96),.07,8.31,.069,steel,-t.angle)
  }
 }
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.233,roughness:.187,emissive:0xe3ae71});
 const dome=glass.build(mat,false,false);dome.name='工科楼 · 设计示意 · 中庭玻璃';
 dome.onBeforeRender=()=>{mat.emissiveIntensity=lights==='night'?.681:lights==='gold'?.309:.106};
 const led=new T.MeshLambertMaterial({emissive:0xffdc95});
 const spot=instances(luminaires,new T.BoxGeometry(),led,false);
 spot.onBeforeRender=()=>{led.emissiveIntensity=lights==='night'?3.38:lights==='gold'?.72:.246}
}

// Alternative stage of exactly the same campus parcel. The November
// oblique view shows the exposed steel hub, concrete decks and incomplete
// curtain wall. No completed spire, planted roofs or finished paving here.
// The project view remains available at ?seuStage=design#seu.
const InstituteSite=(()=>{
 const active=typeof location!=='undefined'&&new URLSearchParams(location.search).get('seuStage')!=='design';
 const update='https://jbjsc.seu.edu.cn/2026/1201/c44715a591473/page.htm';
 const parcel=[[-99.3,-117.7],[1.82,-117.7],[23.2,-82.21],[54.4,-47.6],[91.1,-19.64],
  [91.1,95.7],[79.4,110.7],[-13.97,110.7],[-99.3,35.42]];
 const camp=[[-220,49],[-96,49],[-34,106.8],[-220,102.4]];
 function prepare(d){
  if(!active)return;
  const b=d.b.find(b=>b.id==='seu-engineering');
  if(!b)return;
  const s=new Site(b,0,null,null,null,b.azimuth),foot=parcel.map(p=>s.pt(...p));
  const south=[[-35,101],[86,101],[86,131],[-35,131]].map(p=>s.pt(...p));
  const west=camp.map(p=>s.pt(...p));
  d.trees=d.trees.filter(([x,z])=>x<-601||x>-253||z<182||z>454||!(inRing(x,z,foot)||inRing(x,z,south)||inRing(x,z,west)));
  Object.assign(b,{design:false,frameDate:'2026-11',zh:'工科综合科研大楼 · 2026 年 11 月施工外观',
   sourceLabel:'东南大学基建处 · 幕墙及钢结构施工，主体高度采用设计值',
   referenceNotes:'SEU November 2026 construction view. Roof framing, progress of cladding and interior clearances approximate.',
   alias:'新工科 工科综合科研楼 工科楼 施工现场 Engineering Research Complex',progressUrl:update,sourceUrl:update});
  delete b.tower
 }
 function switchStage(){
  const u=new URL(location.href);
  for(const k of ['flight','walk','tour','drive','start','goto'])u.searchParams.delete(k);
  u.searchParams.set('seuStage',active?'design':'202611');
  u.searchParams.set('walk','engfront');u.hash='seu';
  location.assign(u.href)
 }
 function ground(c){
  const b=D.b.find(b=>b.id==='seu-engineering');
  c.save();c.translate(b.x,b.z);c.rotate(b.azimuth);
  poly(c,[camp],'#b4aea2','#79776f',1.14);
  road(c,[[-206,54.11],[-179.79,47.81],[-139.64,47.38],[-91.78,51.492],[-37.89,99.72]],4.54,'#96948b');
  road(c,[[-164.214,51.6],[-164.214,98.48],[-74.235,101.14]],3.53,'#d2cbc0');
  poly(c,[parcel],'#b7aa93','#c1b6a5',1.42);
  road(c,[[-98,-113],[-94,29],[-12,106.25],[65,106.25],[86.1,85.41],[86.2,42]],6.36,'#ccc4b4');
  road(c,[[12.7,121.131],[12.7,101],[55.194,96.41]],7.45,'#b2aca3');
  road(c,[[-13.2,21.42],[-12.1,-34.76],[-54.37,-56]],15.93,'#9e9281');
  road(c,[[32.73,-54.86],[4.24,-23.72],[-13.69,-2.061],[-10.71,36.19]],9.56,'#c7bdab');
  road(c,[[-34.67,10.47],[-16.4,19.63],[54.04,40.67]],6.87,'#cabfab');
  poly(c,[[[-67,9],[-44,31],[-30,18],[-47,2]]],'#91867b');
  poly(c,[[[41,22],[56,40],[45,62],[15,65],[17,35]]],'#a39485');
  c.restore()
 }
 function frame(s){
  const slab=0xc5c2bb,metal=0x696d73,steel=0x87898b,rail=0xaa5638;
  // Fine members share the static mesh. Collision follows the recessed
  // body, slab noses, posts, deck and bridge envelope, not every mullion.
  function part(t,x,y,z,w,h,d,c,a=0){t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle-a)}
  function tier(ps,lo,hi,n,phase,plinth=false){
   const ring=easedCorners(ps,plinth?3.76:6.61,3),floor=(hi-lo)/n;
   const rim=edgeOffset(ring,.096),edge=edgeOffset(ring,.152),face=edgeOffset(ring,-.58),back=edgeOffset(ring,-3.192);
   const brow=edgeOffset(ring,-1.148),core=edgeOffset(ring,-3.615);
   recordPrism(s,ring,lo,hi+.41);
   s.belt(core,core,lo-.206,hi-.22,0x444749);
   s.cap(core,lo-.169,0x7a7773);
   const wall=(j,k)=>((j+phase*3+Math.floor(k/2)*2)%9);
   for(let k=0;k<n;k++){
    const y=lo+floor*k;
    // Broad grey shadows remain visible between bare slabs.
    s.belt(core,brow,y-.158,y-.156,0x73716e);
    s.belt(brow,rim,y-.16,y-.113,0x83807d);
    s.belt(rim,rim,y-.113,y+.242,slab);
    s.belt(rim,core,y+.242,y+.248,0xaaa6a0);
    for(let j=0;j<ring.length;j++){
     const h=(j+1)%ring.length;
     const num=wall(j,k),glazed=num<=3||plinth&&k===2;
     const trim=k>0&&num!==6&&num!==8&&(!plinth||phase!==2||k>2);
     const strip=(p,q,l,r,color,glass=false)=>{
      const vec=(a,k,y)=>s.v(a[k][0],y,a[k][1]);
      const A=vec(p,j,l),B=vec(p,h,l),C=vec(q,h,r),E=vec(q,j,r);
      const len=Math.hypot(A[0]-B[0],A[2]-B[2]);
      (glass?s.walls[2]:s.tops).quad(A,B,C,E,color,glass?Math.max(1,Math.round(len/2.1))*.25:1,.25,s.i)
     };
     if(glazed)strip(face,face,y+.22,y+floor-.14,num===4?0x99a5b3:0x97a8b4,true);
     else{
      strip(back,back,y+.234,y+.418,0x938a7e);
      strip(rim,rim,y+.941,y+1.011,k%2?rail:steel)
     }
     if(trim){
      const bottom=y-.362,top=y+(k===n-1?1.376:1.117);
      strip(rim,rim,y+.251,top,num===2?0xcbd2d3:0xf4f5f7);
      strip(face,rim,bottom,bottom+.035,steel);
      strip(rim,rim,bottom+.036,y-.116,0xe9eae7);
      strip(rim,edge,y-.119,y+.251,0xf4f6f5);
      strip(rim,face,top,top+.035,0x92979c)
     }
    }
   }
   s.cap(rim,hi,0xc5c2ba);
   s.belt(rim,rim,hi-.378,hi+.326,slab);
   s.belt(rim,face,hi+.326,hi+.333,0xd5d1cb);
   s.belt(face,face,hi+.33,hi,0x858178);
   for(let j=0;j<ring.length;j++){
    const i=(j+1)%ring.length,[x,z]=face[j],[u,v]=face[i];
    const angle=Math.atan2(v-z,u-x),len=Math.hypot(u-x,v-z);
    const bays=Math.max(1,Math.round(len/6.182));
    for(let c=0;c<bays;c++){
     const x0=lerp(x,u,c/bays),z0=lerp(z,v,c/bays),y=(hi+lo)*.5;
     const col=plinth?.574:.49;
     part(s,x0,y,z0,col,hi-lo,col,c%4?0xaba8a1:0x878988,angle);
     if(len<4.286)continue;
     for(const p of [.333,.667]){
      const t=(c+p)/bays;
      part(s,lerp(x,u,t),y,lerp(z,v,t),.093,hi-lo,.264,metal,angle)
     }
     if(!plinth&&len>7){
      part(s,x0,hi+.593,z0,.234,1.19,.241,steel,angle);
      part(s,lerp(x,u,(c+.5)/bays),hi+1.159,lerp(z,v,(c+.5)/bays),len/bays,.123,.128,metal,angle);
      part(s,lerp(x,u,(c+.5)/bays),hi-.037,lerp(z,v,(c+.5)/bays),len/bays,.236,.857,0xb9b3a8,angle)
     }
    }
   }
  }

  const [n,south,w,e]=s.b.wings;
  tier([[-93,-24],[-93,-74],[-52,-111],[-17,-111],[-14,-91],[-44,-91],[-69,-67],[-70,-45],[-57,-24]],-2.16,18.51,5,1,true);
  tier([[-2,-90],[16,-72],[16,-42],[-1,-42]],-2.16,18.53,5,1,true);
  tier([[34,-7],[54,-31],[85,-11],[84,39],[64,41],[63,6]],-2.16,19.52,5,3,true);
  tier([[87,54],[87,76],[52,101],[-9,101],[-36,75],[-28,55],[4,77],[44,77],[63,61]],-2.16,19.52,5,2,true);
  tier([[-92,-26],[-69,-21],[-67,13],[-42,42],[-56,53],[-94,26]],-2.16,11.38,3,1,true);
  tier(n,18.469,47.52,7,1);
  tier(south,19.46,46.08,6,2);
  tier(w,11.341,23.59,3,4);
  tier(e,12.6,25.12,3,3);
  for(const [x,z,h]of [[-72,-18,18.6],[-61,-18,18.6],[-4,-55,18.6],[7,-48,18.6],[41,-15,19.7],[58,-14,19.7],[76,34,19.7],[71,55,19.7],[-29,67,19.7],[-88,7,11.6],[24,-44,13],[8,-55,13]]){
   s.box(x,(h-2)*.5,z,1.43,h+2,1.52,slab)
  }
  // Unequal segments of the unglazed steel hub visible between the two
  // horseshoes. The diagonals on the outer parapets sit above the deck.
  for(const [x,z,u,v,d] of [[-71,-12,-8,-13,12.4],[-7,-13,42,-17,12.4],[-7,-13,-5,-51,10.71],[-9,-12,-27,62,13.13]]){
   const a=Math.atan2(v-z,u-x),L=Math.hypot(u-x,v-z),t=setAxis(s,(u+x)/2,(v+z)/2,a);
   const h=27.43,n=Math.ceil(L/7.713);
   t.box(0,h,0,L,.61,d,0xb8b5b0);
   for(const z of [-d/2,d/2]){
    for(const y of [h-4.52,h-.612])t.box(0,y,z,L,.583,.633,slab);
    for(let i=0;i<=n;i++){
     const x1=L*(i/n-.5),x2=x1+L/n;
     part(t,x1,h-2.36,z,.466,4.311,.429,slab);
     if(i<n)brace(t,[x1,h-(i%2?.71:4.48),z],[x2,h-(i%2?4.48:.71),z],.236,steel,4)
    }
    part(t,0,h+.4,z,L,.191,.27,0x575b60)
   }
   for(let i=0;i<=n;i++)part(t,L*(i/n-.5),h-4.482,0,.639,.616,d,slab)
  }
  const hub=s.ring(-7,-12,11.984,14);
  s.belt(hub,hub,26.8,27.875,steel);s.cap(hub,27.875,0x817c79);s.cap(hub,26.8,0x5a5551);
  recordPrism(s,hub,26.8,27.875);
  for(let j=0;j<14;j++){
   const [x,z]=hub[j],[u,v]=hub[(j+1)%14];
   part(s,x,28.425,z,.435,2.167,.43,metal);
   brace(s,[x,29.338,z],[u,29.338,v],.238,metal,4);
   if(j%2===0)brace(s,[x,29.338,z],[-7,28.886,-12],.194,metal,4)
  }
  // Steel roof trellises. The south-west run is still largely bare.
  for(const [x,z,u,v,d,y]of [
   [-82,-39,-82,-69,16.92,47.52],[-81,-69,-49,-99,15.28,47.52],[-48,-99,-23,-99,16.4,47.52],
   [-24,-99,5,-67,16.3,47.52],[5,-67,6,-44,14.29,47.52],
   [46,-20,73,-2,13.37,46.08],[74,1,74,71,16.49,46.08],[72,69,46,90,17.54,46.08],
   [43,90,15,90,17.04,46.08],[-4,89,-25,66,15.83,46.08]
  ]){
   const a=Math.atan2(v-z,u-x),L=Math.hypot(x-u,z-v),t=setAxis(s,(x+u)*.5,(z+v)*.5,a),n=Math.ceil(L/4.771);
   for(const q of [-1,1]){
    const h=q>0?2.84:1.93;
    part(t,0,y+h,q*d/2,L+.29,.368,.414,0xcac8c1);
    for(let i=0;i<=n;i++)part(t,L*(i/n-.5),y+h/2,q*d/2,.371,h,.394,0xb4b1ac)
   }
   for(let i=0;i<=n;i++){
    const x=L*(i/n-.5);
    brace(t,[x,y+1.908,-d*.5],[x,y+2.822,d*.5],.328,0xd7d5d1,4);
    if(i%2&&i<n)brace(t,[x,y+1.994,-d*.5],[x+L/n,y+2.858,d*.5],.147,steel,4)
   }
  }
  for(const [x,z,a,y,w,d]of [[-84,-42,0,47.52,8.2,10.21],[4,-65,0,47.52,6.69,11.74],[13,89,0,46.08,11.44,13.33],[74,6,0,46.08,7.67,10.75],[-18,77,.78,46.08,9.85,6.21]]){
   const t=setAxis(s,x,z,a);
   t.box(0,y+1.211,0,w,2.422,d,0xa8a6a0);
   t.box(0,y+2.54,0,w+.52,.245,d+.52,0xd1cfcb);
   part(t,-w*.23,y+1.114,d/2+.076,1.877,2.22,.146,0x45454a);
   for(let j=0;j<4;j++)part(t,w*.211,y+1.131+j*.178,d/2+.124,w*.327,.135,.21,0x696563)
  }
  // South face. Solid portions of curtain wall are separated by a
  // section of exposed floor plates and by the two construction hoists.
  for(const [x,z,a,L]of [[20.84,102.28,0,57.08],[68.93,89.95,-.6288,36.98]]){
   const t=setAxis(s,x,z,a);
   for(let j=0;j<10;j++){
    const y=3.02+j*4.298;
    if(j<2||j===7&&x<30)continue;
    const left=j<5?-2.679:-13.67;
    for(let u=left;u+2.326<L*.49;u+=2.392){
     if(x<30&&u>2&&u<10&&j<=4)continue;
     const d=1.23+.37*Math.cos(.79*j);
     part(t,u+1.151,y+.24,.32,2.379,d,.261,Math.abs(u-3)<3&&j>6?0xb7c0c7:0xf1f2f4);
     part(t,u+1.151,y+.225-d*.5,.493,2.392,.108,.166,0x8e979c)
    }
   }
  }
  for(const [x,y,h,z] of [[2.24,21.31,44.98,103.31],[35.51,22.313,46.33,103.31],[-44.91,16.02,34,-87.17]]){
   for(const a of [-1,1]){
    part(s,x+1.869*a,y,z,.173,h,.243,0x635e53);
    part(s,x+1.869*a,y,z+1.338,.122,h,.13,0x9a5539)
   }
   for(let i=0;i<h/2.432;i++){
    const Y=y-h*.5+i*2.432;
    part(s,x,Y,z+1.336,3.83,.151,.174,steel);
    brace(s,[x-1.877,Y,z+1.336],[x+1.869,Y+2.431,z+1.336],.08,metal,4)
   }
   const Y=height(...s.pt(x,z))-s.base;
   s.box(x,(h+Y)*.5,z+.516,3.745,h-Y,1.219,0x737275);
   s.box(x,h*.661,z+2.137,3.564,2.369,1.363,0x94654b);
   for(const a of [-1,1])part(s,x+a*.718,h*.68,z+2.86,1.221,.907,.073,0x374452)
  }
  for(const [x,z,a,y,L,d]of [[-47,39,.051,23.615,17.291,7.62],[-77.78,13.21,0,23.615,17.38,7.31],[15.89,-37.67,.389,25.164,15.814,6.217]]){
   const t=setAxis(s,x,z,a);
   for(let j=0;j<8;j++)part(t,0,y+.116,(j-3.5)*.85,L,.224,.716,j%2?0x787b82:0x8c8d8c)
  }
  yard(s,part)
 }

 function yard(s,part){
  const ground=(t,x,z)=>height(...t.pt(x,z))-s.base;
  // Keep both south and diagonal passages open, and all screens inside
  // the parcel. The campus road network follows the permanent plan.
  const panels=[
   [-98.41,-117.7,-31.41,-117.7],[-18.424,-117.7,.58,-117.7],[.58,-117.7,19.2,-84.11],
   [19.2,-84.11,38.86,-62.18],[49.36,-51.38,91.47,-18.23],
   [91.47,-18.23,91.47,39.584],[91.47,51.619,91.47,95.7],[91.47,95.7,79.4,110.7],
   [79.4,110.7,33.569,110.7],[13.215,110.7,-13.97,110.7],[-13.97,110.7,-99.3,35.42],
   [-99.3,35.42,-99.3,23.18],[-99.3,11.81,-99.3,-116.71]
  ];
  for(const [x,z,u,v]of panels){
   const L=Math.hypot(x-u,z-v),n=Math.ceil(L/3.253),t=setAxis(s,(x+u)/2,(v+z)/2,Math.atan2(v-z,u-x));
   for(let j=0;j<n;j++){
    const c=((j+.5)/n-.5)*L,h=ground(t,c,0),w=L/n;
    t.box(c,h+1.021,0,w+.016,2.371,.124,0x467c85);
    part(t,c,h+.141,.023,w+.032,.391,.307,0x79797b);
    part(t,c,h+2.22,0,w+.026,.112,.226,0x6688ad);
    part(t,c+w*.5,h+1.081,0,.138,2.311,.206,0xd4d9db);
    if(j%6===3)part(t,c,h+1.321,.082,w*.78,1.109,.057,0xd1dcd8)
   }
  }
  // Temporary low prefabricated buildings to the south-west. The
  // site is distinct from the adjacent laboratory complex.
  for(const [x,z,w,d,a]of [[-201.49,58.83,26.4,7.79,.041],[-176.3,75.089,38.5,8.167,1.598],
   [-201.2,89.93,32.729,7.676,.045],[-147.817,75.6,38,7.52,1.612],[-119.83,61.95,40.673,7.421,.035],
   [-119.99,79.17,41.57,7.743,.035],[-119.98,96.44,41.57,6.192,.035],[-88.83,89.71,26.18,7.366,1.614]]){
   const t=setAxis(s,x,z,a),y=ground(t,0,0)+.121,h=3.32;
   t.box(0,y+h*.5-.433,0,w,h+.862,d,0xcecec7);
   for(const q of [-1,1]){
    const pp=(x,v,y0)=>t.v(x*(w*.5+.335),y+h+y0,q*v*(d*.5+.446));
    t.tops.quad(pp(-1,1,0),pp(1,1,0),pp(1,0,.613),pp(-1,0,.613),0xd2d1c9,1,1,t.i);
    part(t,0,y+h+.024,q*(d/2+.39),w+.734,.233,.174,0x637994);
    const n=Math.round(w/3.336),L=w/n;
    for(let j=0;j<n;j++){
     const bx=L*(j+.5)-w*.5;
     part(t,bx-.591,y+1.774,q*(d/2+.031),1.317,1.067,.107,0x435260);
     part(t,bx+.825,y+1.161,q*(d/2+.069),.848,2.329,.162,0x6f777c)
    }
   }
   for(const q of [-1,1])part(t,q*(w/2+.022),y+h+.161,0,.132,.442,d,0xb7b9bb)
  }
  // Portable site cabins, steel bundles and partially installed rails
  // from the aerial. Their individual positions are illustrative.
  for(const [x,z,a,w] of [[-95.63,-51.71,Math.PI/2,17.71],[36.117,107.826,0,9.18],[-49.472,-113.92,0,16.26],[-55,68.51,.7219,13.7]]){
   const t=setAxis(s,x,z,a),y=ground(t,0,0);
   t.box(0,y+1.366,0,w,3.329,3.712,0xdddcd8);
   t.box(0,y+3.101,0,w+.443,.247,4.168,0x367aa5);
   const n=Math.round(w/3.16);
   for(let i=0;i<n;i++){
    const cx=w*((i+.5)/n-.5);
    part(t,cx-.711,y+1.126,1.881,.771,2.194,.071,0x737479);
    part(t,cx+.49,y+1.783,1.881,1.165,1.058,.069,0x40576a);
    part(t,cx+.49,y+1.783,1.92,.059,1.058,.069,0x989594)
   }
  }
  for(const [x,z,angle]of [[34,61,.09],[-55,-64,-.57],[-28,4,-1.526],[16,29,.414],[-39,-44,.17],[55,106,-.04],[-3,106,-.021],[-3.23,-98.243,.77]]){
   const t=setAxis(s,x,z,angle),y=ground(t,0,0);
   t.box(0,y+.246,0,6.624,.867,2.055,0x77787b);
   for(let j=-3;j<=3;j++)part(t,.117*(j%3),y+.774,j*.311,6.58,.263,.251,j%2?0x837571:0xa49590);
   for(const q of [-1,1])part(t,q*2.23,y+.917,0,.135,.061,2.147,0x505256)
  }
 }
 return {active,prepare,switchStage,ground,frame}
})();
