'use strict';
const spineWhite=0xe7e5dd,spineRoof=0xa6aaa9,spineTrim=0xb7b8b1;
function roundLibrary(s,x,z,r,side,low,top){
 const rim=(d)=>Array.from({length:41},(_,i)=>{
  let a=PI*(i/40-.5);return [x+d*Math.cos(a)*side,z+d*Math.sin(a)]
 });
 const white=spineWhite,edge=spineTrim;
 const p=rim(r-2),flank=rim(r-4.35);
 s.mass(flank,low,top-8-low,Math.round((top-8-low)/4.55),0xe3e3de,0xb9bdbd,4);
 s.mass(p,top-8,8,2,0xeef2ee,spineRoof,4);
 for(let y of [top-8,top-4,top]){
  s.mass(rim(r-.62),y-.59,.76,0,white,edge);
  s.cap(rim(r-.62),y-.58,spineTrim)
 }
 for(let k=0;k<39;k+=2){
  let a=PI*((k+1)/40-.5),co=side*Math.cos(a),si=Math.sin(a);
  let high=top-8;
  s.box(x+(r-2.64)*co,(high+low)/2,z+(r-2.64)*si,1,high-low,.72,white,Math.atan2(si,co));
  for(let h of [top-5.9,top-2])s.box(x+(r-2.1)*co,h,z+(r-2.1)*si,.42,3.28,.35,white,Math.atan2(si,co))
 }
 for(let j=0;j<7;j++){
  let d=2.9+j*4.26,w=Math.sqrt(Math.max(0,(r-3.05)**2-(d+1.96)**2))*2;
  if(w<4.5)continue;
  solarRoof(s,x+side*d,z,top+.56,3.46,w,2,Math.round(w/2.12))
 }
}
function skylight(s,x0,x1,y){
 const field=new Batch(),white=0xe4dfce,tint=0x98bec1;
 const L=x1-x0,n=30,dx=L/n,ht=z=>y+1.84*(1-(z/18)**2);
 const point=(i,k)=>[x0+dx*i,ht(k*4.5),k*4.5];
 for(let j=0;j<n;j++){
  for(let k=-4;k<4;k++){
   let a=point(j,k),b=point(j+1,k),c=point(j+1,k+1),d=point(j,k+1);
   // Shallow cushions rise over a grid of perimeter beams.
   let vs=[a,b,c,d].map(u=>s.v(...u)),center=point(j+.5,k+.5);center[1]+=.28;
   let m=s.v(...center);
   for(let e=0;e<4;e++)field.tri(vs[e],vs[(e+1)%4],m,(e+j)%2===1?tint:0xb6d4d6,undefined,s.i);
   brace(s,a,d,j%3?.08:.18,white,5);
   if(j===n-1)brace(s,b,c,.19,white,5)
  }
 }
 for(let k=-4;k<=4;k++){
  let z=k*4.5;s.box((x1+x0)/2,ht(z),z,L,Math.abs(k)===4?.54:.22,.24,white)
 }
 for(let i=0;i<10;i++){
  let x=x0+dx*(i*3+1.5);
  for(let side of [-1,1]){
   let z=4.5*side;
   s.post(x,7.86,z,.37,6.65,white);
   s.post(x,5,z,.49,1.24,spineTrim);
   for(let j of [-1,1]){
    for(let k of [0,3]){
     let a=point(i*3+(j===1?3:0),side*k);
     brace(s,[x,10.94,z],a,.22,white,7)
    }
    brace(s,[x,10.94,z],[x+j*dx*1.5,ht(z),z],.15,white,5)
   }
  }
  let z=0;
  // Fine tie rods between the forked supports.
  for(let d of [-1,1])brace(s,[x,11.31,4.5*d],[x,ht(0),0],.106,0xb9bbae,5)
 }
 let gm=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.272,depthWrite:false,side:T.DoubleSide});
 gm.name='North Spine Plaza roof';gm.userData.translucent=true;field.build(gm,true,false);
 for(let j=-4;j<4;j++){
  let z=j*4.5,p=[[x0,z],[x1,z],[x1,z+4.5],[x0,z+4.5]];
  recordPrism(s,p,Math.min(ht(z),ht(z+4.5))-.21,Math.max(ht(z),ht(z+4.5))+.38)
 }
}
function northSpine(s){
 const white=spineWhite,trim=spineTrim,rail=0x576266,top=20.5,grey=0xaaa9a0;
 const low=-5.5;
 const tropical=courtNursery(s);
 // Lee Wee Nam Library at the northern head.
 roundLibrary(s,-114.6,.56,35.94,-1,low,top);
 s.block(-97.32,.4,34.61,66.4,low,25.8,5,white,spineRoof,4);
 s.block(-84.5,0,9.14,41,5,13,3,0xc1d4d3,spineRoof,2);
 for(let y of [4.75,8.8,12.85,16.9,20.4]){
  s.box(-97.4,y,.36,35.56,.65,68.11,white)
 }
 for(let z of [-22,16])solarRoof(s,-98,z,21,27.5,19.5,14,10);
 s.mass(s.ring(-99,0,7.8),20.5,2.6,0,trim,white);
 for(let j=0;j<10;j++)s.box(-105+j*1.34,23.21,0,.31,.43,6,grey);
 s.box(-79.34,10.83,0,.82,3.28,26.45,0x435561);
 s.sign('LEE WEE NAM LIBRARY',-78.89,11.15,0,22.95,2.34,'#fff9df',PI/2);
 s.sign('李 偉 南 圖 書 館',-78.86,9.84,0,7.68,1.28,'#ffedc5',PI/2);
 s.box(-79.14,6.59,0,1.27,3.88,9.9,0x314c57);
 for(let j of [-1,1]){
  s.box(-78.53,6.64,j*1.91,.22,3.45,3.74,0x5b7f89);
  s.box(-78.39,6.51,j*.4,.15,.93,.1,white);
  s.box(-78.44,6.59,j*4.13,.52,3.94,.55,white);
  if(j===1)s.box(-77.87,8.56,0,3.81,.25,13.72,trim)
 }
 // Central street and its inclined approaches.
 deckSlab(s,13.55,0,189,35.34,4.68,11,0xb7b1a6);
 for(let z of [-3,3,-9,9]){
  s.box(13.58,4.719,z,188.94,.038,.23,0xe0dbce);
  for(let i=0;i<36;i++)s.box(-78+i*5.22,4.722,z>0?z-1.48:z+1.48,.056,.05,3,0x969898)
 }
 const rotation=s.angle-PI/2;
 const stair=new Site(s.b,s.i,s.walls,s.tops,s.f,rotation);
 stair.stairs(0,108.22,24,4.68,31,.4,1.15);
 for(let j of [-1,0,1]){
  let z=j*10.8;
  brace(s,[108.1,5.71,z],[120.47,.71,z],.09,iron,6);
  for(let k=0;k<7;k++){
   let x=108.45+1.93*k;
   s.post(x,5.1-.77*k,z,.06,1.19,iron)
  }
 }
 for(let side of [-1,1]){
  let end=side<0?112.68:156.65,r=side<0?37.9:34.5;
  let start=-80.3,L=end-start,X=(end+start)/2,cz=(r+17)*side/2;
  let color=side<0?0xe6e8e5:0xe0e4dc;
  s.block(X,cz,L,r-17,low,10.16,2,color,trim,4);
  s.block(X,cz,L,r-17,4.66,15.63,4,color,spineRoof,4);
  for(let f=0;f<5;f++){
   let y=4.62+f*3.93,w=15.41+.31*f;
   s.box(X,y,side*(r-.4),L+.45,.92,1.81,white);
   s.box(X,y+.11,side*(17.01+w)*.5,L+.1,.65,17.1-w,white);
   if(f<4){
    s.box(X,y+.98,side*(w+.13),L,.73,.28,trim);
    s.box(X,y+1.44,side*(w+.13),L,.089,.24,rail)
   }
  }
  const sideRooms=Math.floor(L/13);
  for(let i=0;i<sideRooms;i++){
   let x=start+(i+.5)*L/sideRooms;
   s.box(x,12.48,side*(r+.01),.67,15.98,.74,white);
   brace(s,[x,4.99,side*13.89],[x,20.53,side*17.65],.39,white,5);
   if(i%3===0){
    s.box(x,14.92,side*15.68,.72,12.63,3.3,white);
    s.box(x,16.4,side*13.91,.65,2.8,.27,i%2===1?0x8f3028:0x437e8b)
   }
  }
  const total=side===1?6:5;
  for(let i=0;i<total;i++){
   let w=L/total,x=start+(i+.5)*w;
   solarRoof(s,x,side*(r-5.8),20.98,w-4,8.2,Math.floor(w/2.22),4);
   s.box(x,21,side*21,6.92,1.75,5,trim);
   for(let j=0;j<3;j++)s.post(x-2+j*2,22,side*21,.71,.31,rail)
  }
  // Fins and planters along the plaza. Keep the middle three metres clear.
  for(let j=0;j<14;j++){
   let x=-72+j*13.05,z=side*9.8;
   if(j%3!==0)spineGarden(s,tropical,x,z,j,side);
   if(j%3===0){
    for(let u of [-1,1]){
     s.post(x+u*2.4,5.23,z,.09,1.05,iron);
     s.post(x+u*2.4,5.71,z,.89,.09,0xddccac);
     for(let v of [-1,1]){
      s.post(x+u*2.4,4.94,z+v*1.22,.08,.46,iron);
      s.post(x+u*2.4,5.18,z+v*1.22,.31,.11,0xb06e4b)
     }
    }
   }
  }
 }
 // Lecture theatre near the south gate fills the far west corner.
 s.block(134.28,5,45.38,22,low,25.82,5,white,trim,4);
 for(let n=0;n<4;n++)s.box(134.32,5.1+n*4,4.7,46.1,.78,22.65,white);
 s.box(132,20.92,5,19,.99,12.45,grey);
 solarRoof(s,133.23,5,21.75,38,14,18,7);
 skylight(s,-74.7,99.7,18.9);
 tropical.bind();
 spineShops(s)
 s.b.zh='北区教学长廊 · 李伟南图书馆';s.b.alias='Lee Wee Nam Library'
}


// Hanging climbers, palms and curved timber seating at the atrium gardens.
function spineGarden(s,plants,x,z,j,side){
 let keep=seed;seed=20733+133*j+19*side;
 let lo=4.759,y=5.19,k=2.24,r=1.34,n=23,wall=0x935d40;
 const ring=(q)=>s.ring(x,z,q,n,r/k);
 s.belt(ring(k),ring(k),lo,y,wall);
 s.belt(ring(k+.13),ring(k+.13),y,y+.109,0xbe9464);
 s.cap(ring(k+.13),y+.105,0x956d4a);
 s.cap(ring(k-.215),y+.129,0x574f3a);
 recordPrism(s,ring(k),lo,y+.105);
 const green=()=>pick([0x33632f,0x487837,0x65933f,0x608032,0x78a642,0x437c31]);
 for(let i=0;i<15;i++){
  let a=i*tau/15;
  plants.shrub(x+1.39*Math.cos(a),y+.41,z+.741*Math.sin(a),.709,.36+.27*rand(),.68,green(),a)
 }
 if(j%3===1){
  // A planted cable trellis reaching the white roof truss, open at eye level.
  for(let i=0;i<9;i++){
   let a=i/9*tau,u=x+1.49*Math.cos(a),v=z+.91*Math.sin(a);
   let hx=x+.47*Math.cos(a),hz=z+.482*Math.sin(a);
   brace(s,[u,y+.1,v],[hx,19.69,hz],.022,0x627062,4);
   let count=10+Math.floor(rand()*7);
   for(let k=0;k<count;k++){
    let f=(k+.165)/16,h=lerp(y+.2,19.58,f),m=.42+rand()*.23-.15*f;
    if(rand()<.11&&f>.24)continue;
    plants.shrub(lerp(u,hx,f)+(rand()-.5)*.22,h,lerp(v,hz,f),m,.62+rand()*.25,m,green(),a+k*.713)
   }
  }
  s.band(x,z,.57,.57,19.41,19.718,0x77766c,14)
 }else{
  plants.palm(x+.13,y,z,6.437+.47*rand(),2.98);
  plants.palm(x-1.09,y,z+.19,5.53+rand()*.42,2.43,-.59);
  plants.palm(x+1.1,y,z-.23,4.624,1.924,.51)
 }
 seed=keep
}
function spineShops(s){
 const box=Nantah.facade(s);
 for(let d of [-1,1]){
  for(let [j,x]of [-45.32,-18.44,8.29,34.96,61.83,88.21].entries()){
   let y=4.72,v=d*15.619;
   box(x,8.49,v,19.65,1.053,.61,j%2?0x515b5e:0x8c644a);
   box(x,7.934,v,19.97,.112,.91,0xc2c2ae);
   box(x,8.966,v,19.97,.118,1.12,0x9c9283);
   for(let i=-4;i<=4;i++){
    let u=x+i*2.17;
    box(u,y+1.671,v,.104,3.43,.22,0x2b393d);
    box(u+1,7.691,v,1.56,.039,.449,0xf8e5b2);
    if((i+1)%4===0)box(u+.21,y+1.21,v,.164,2.4,.223,0x293738)
   }
   for(let k of [-1,1]){
    let u=x+k*8;
    box(u,6.06,d*14.652,1.34,2.497,.252,0x2a3234);
    box(u,6.396,d*14.491,1.12,1.416,.153,j%2?0x9b745a:0x75888a);
    for(let n=0;n<4;n++)box(u,6.23+n*.23,d*14.402,.622+(n%2)*.21,.055,.051,0xd9d4b8)
   }
  }
 }
 // Fans under the white trusses. Hubs and blades share the static detail pass.
 for(let x of [-49,-13,22,56,89]){
  s.post(x,18,0,.059,5.02,0x686864);
  s.post(x,15.493,0,.23,.394,0x5c6063);
  for(let j=0;j<6;j++){
   let a=j*PI/3+x*.25;
   box(x+1.85*Math.cos(a),15.45,1.85*Math.sin(a),3.634,.065,.241,0x46494a,a)
  }
 }
}
