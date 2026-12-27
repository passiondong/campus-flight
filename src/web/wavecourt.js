'use strict';
function waveFloor(s){
 const floor=.51,coat=0xc88b4c,sand=0xf0cc93;
 walkPlate(s,rectangle(0,0,69.4,38.08),-2.3,floor,0x9f9585,0xd9b780,0x998575);
 const g=new Batch(),hoops=[];
 for(let x of [-19.37,0,19.37]){
  const a=9.05,b=15.9,y=floor+.027;
  let pt=(u,v)=>s.v(x+v,y,u);
  g.quad(pt(-b,-a),pt(b,-a),pt(b,a),pt(-b,a),0xffffff);
  for(let side of [-1,1]){
   let [u,v]=s.pt(x,side*12.425);
   hoops.push([u,s.base+y,v,1,1,1,0xffffff,-s.angle-side*PI/2]);
   recordPrism(s,rectangle(x,side*14.37,.9,.66),y,y+3.11)
  }
 }
 const m=new T.MeshLambertMaterial({side:T.DoubleSide,map:courtLines('basketball',true),vertexColors:true});
 m.name='The Wave • courts';
 g.build(m,false,false);
 const hoopsLayer=instances(hoops,hoopModel(true),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false);
 hoopsLayer.name='The Wave • baskets';
 // Two partly extended banks of retractable seating in a game configuration.
 for(let side of [-1,1]){
  const bank=setAxis(s,side*34.66,0,side*PI/2);
  for(let nx of [-8.69,8.69]){
   for(let j=0;j<6;j++){
    let h=floor+(j+1)*.41,z=5.04-.82*j;
    bank.box(nx,h/2,z,11.89,h,.838,0x5c6976);
    for(let k=0;k<20;k++){
     let x=nx+(k-9.5)*.58;
     bank.box(x,h+.085,z,.495,.16,.47,0x394a85);
     bank.box(x,h+.275,z-.224,.483,.49,.066,j%2?0x3c5090:0x445999)
    }
   }
   bank.stairs(nx+6.53,.95,1.19,2.92,11,.44,.87);
   bank.stairs(nx-6.53,.95,1.19,2.92,11,.44,.87)
  }
  bank.box(0,4.78,-.41,37.93,.52,2.21,coat);
  balustrade(bank,[[-18.58,.57],[18.58,.57]],5.04,1.09,0x888682,true);
  for(let sign of [-1,1]){
   bank.block(sign*10.63,0,16.2,.83,.31,4.2,1,0xdbc196,coat,2);
   bank.block(sign*9.63,0,17.95,1.11,5.13,4.51,1,0xbdd4e3,coat,2)
  }
  for(let t of [-16,-11,-5,0,5,11,16])bank.box(t,7.41,.43,.17,4.8,.27,coat);
  for(let k=0;k<4;k++){
   let y=5.67+k;
   bank.box(0,y,.61,37.15,.1,.19,0x889b9e)
  }
  let out=setAxis(s,side*35.43,0,-side*PI/2);
  out.box(0,4.21,.27,7.79,.91,.32,0x354452);
  out.sign('THE WAVE',0,4.19,.51,6.85,1.16,'#f4e8d2');
  out.stairs(0,.17,5.09,floor,8,.451,2.33);
  for(let z of [-1.92,1.92])out.box(z,2.23,.3,.16,3.55,.21,sand);
  // Walkways on the sides of the opening stay clear of the approach from the stands.
  for(let sign of [-1,1]){
   out.box(2.33*sign,2.35,.157,.44,4.65,.68,0x827466);
   out.box(2.32*sign,1.03,.54,.58,2.06,.091,0xb18d67)
  }
 }
}
function theWave(s){
 gymTimberRoof(s);waveFloor(s);
 waveStreetFace(s);
 const timber=0xcc904f,strip=0xaa7041,grey=0x5d6970,rail=0xb6bcc1,wood=0xd6a463;
 for(let side of [-1,1]){
  const back=side===1;
  const z=side*18.87;
  const projection=e=>s.v(e,waveProfile(e)-1.16,z);
  for(let i=0;i<68;i++){
   let a=i-34,b=a+1;
   s.tops.quad(s.v(a,4.42,z),s.v(b,4.42,z),projection(b),projection(a),[0xca9059,0xc98e53,0xc28950][i%3],1,1,s.i);
   s.tops.quad(s.v(a,4.42,z-side*.44),s.v(b,4.42,z-side*.44),s.v(b,waveProfile(b)-1.26,z-side*.44),s.v(a,waveProfile(a)-1.26,z-side*.44),i%3?0xdbb16b:0xcd9c65,1,1,s.i);
   let h=waveProfile(a+.5)-1.16;
   s.box(a+.5,(h+4.4)*.5,z-side*.51,.064,h-4.45,.097,0xb58759);
   s.box(a+.5,(h+4.4)*.5,z+side*.07,.062,h-4.45,.15,strip);
   recordPrism(s,rectangle(a+.5,z,.999,1.08),4.45,h)
  }
  s.block(0,z,.01+68,.81,-1.91,6.38,0,0xb97e43,strip);
  s.box(0,4.74,z+side*.27,69.7,.4,2.82,timber);
  const f=setAxis(s,0,z,back?0:PI);
  f.box(0,4.61,1.11,70.2,.16,1.54,0x985c2c);
  balustrade(f,[[-33.9,1.58],[33.9,1.58]],4.93,1.04,grey,true);
  for(let x of [-26.5,-9.15,9.15,26.5]){
   f.block(x,.11,7.71,.32,5.3,2.76,1,0xb2c8cf,strip,2);
   f.block(x,-.49,7.71,.21,5.3,2.76,1,0xb2c8cf,strip,2);
   for(let k=0;k<5;k++)f.box(x+1.91*(k-2),6.65,.53,.18,2.93,.29,timber)
  }
  const inward=setAxis(f,0,-.64,PI);
  inward.box(0,8.61,.05,5.87,2.29,.15,0x24335d);
  inward.sign('00    •    00',0,8.56,.18,4.46,1.58,'#eac9a9');
  for(let x of [-27,-11,12,27]){
   inward.box(x,1.89,.05,3.91,2.88,.16,0x70513e);
   for(let j=0;j<9;j++)inward.box(x,.81+j*.28,.14,3.74,.139,.057,0x9ba0a0)
  }
  if(!back){
   // Sun-breakers facing the street, in front of the upper timber wall.
   for(let x=-33;x<=33;x+=3){
    const h=waveProfile(x)-1.35;
    let cut=x>=-20&&x<=-14?4.66:0;
    f.box(x,(h+cut)*.5,1.16,.213,h+1.26-cut,1.81,0xc58958);
    for(let j=1;j<13;j++)if(5.36+j*.93<h&&x<33)f.box(x+1.48,5.36+j*.93,1.68,3.15,.082,.537,0xc79563)
   }
   lobby(f,-17,.58,.061,6,3,rail,0x375358,3.26);
   // The entry sign is fixed to the outer gallery.
   deckSlab(f,-17,2.21,8.53,4.5,.061,1.5,0xd4cfc3);
   f.stairs(-17,4.56,7.16,.061,6,.41,1.8)
  }else{
   for(let x=-33;x<=33;x+=3){
    const h=waveProfile(x)-1.38;
    f.box(x,h*.5+.04,.61,.18,h,.36,wood);
    f.box(x,2.19,1.3,.27,4.37,.29,strip)
   }
   for(let j=0;j<5;j++){
    let z=1.06+j*.91,h=1.24-j*.34;
    f.box(0,h-1.06,z,74.41,2.12,.93,0xb1ada5)
   }
   for(let j of [-1,1])f.stairs(j*28,1.18,3.6,1.32,11,.39,1.3)
  }
 }
}

// The street-facing wall has two recessed tiers under a taller louvred screen.
// Timber all the way down to the roadway would obscure this rhythm in profile.
function waveStreetFace(s){
 const oak=new Batch(),edge=Nantah.facade(s),screen=0x8c9298,pale=0xd6a771;
 const beds=courtNursery(s),f=setAxis(s,0,-18.87,PI),box=Nantah.facade(f);
 for(let j=0;j<22;j++){
  let x=-31.5+j*3,y=waveProfile(x)-1.336;
  for(let k=0;k<2;k++){
   if(k===0&&x>-21&&x<-13)continue;
   let lo=k===0?.127:4.936,hi=k===0?4.306:7.884,h=hi-lo,w=2.945,z=.857;
   box(x,(hi+lo)/2,z,w,h,.118,0x342e29);
   box(x,lo+.552,z+.071,w,1.07,.071,k===0?0x5b3927:0x443021);
   for(let t of [-1,0,1]){
    box(x+t*.969,lo+h*.558,z+.125,.075,h*.838,.09,0x6b5245);
    box(x+t*.976+.214,lo+h*.568,z+.094,.377,h*.767,.04,(j+t+2)%5?0x564538:0x5d5d56)
   }
   box(x,hi-.146,z+.164,2.97,.087,.331,0x664939);
   if(k===1&&j%4===1){
    box(x,lo+.235,z+.411,2.57,.512,.63,0x724b36);
    for(let t of [-1,0,1])beds.shrub(-x+t*.817,lo+.572,-20.29,.689,.293,.344,t>0?0x799c4f:0x457136,t)
   }
  }
  if(j%2===0){
   let a=x-1.5;
   box(a,4.017,2.061,.275,8.912,.329,0xcc9258);
   ModelSurface.blades(oak,f,a,4.28,2.11,.283,8.27,.275,1,0xe4a365)
  }
  let b=x-1.5,q=waveProfile(b)-1.356;
  ModelSurface.blades(oak,f,b,(q+8.075)*.5,2.052,.231,q-8.061,.099,1,pale);
  // Subtle horizontal grain at the tall upper timber screen.
  let at=(u,h)=>f.v(u,h,.205);
  oak.quad(at(x-1.463,8.29),at(x+1.463,8.29),at(x+1.463,waveProfile(x+1.463)-1.18),at(x-1.463,waveProfile(x-1.463)-1.18),j%3?0xa36b48:0x9a6744,1.47,(y-8)/2.39)
 }
 for(let h of [4.57,8.089]){
  box(0,h,1.96,67.55,.391,.646,0xbf9058);
  box(0,h+.197,2.14,67.76,.071,.513,0xd5b791);
  box(0,h-.273,2.181,67.64,.109,.373,0x68462f)
 }
 box(-17,3.67,1.287,7.388,.828,.193,0x29383d);
 f.sign('THE  WAVE',-17,3.691,1.414,6.178,1.046);
 // Ribbed metal end cores. The V posts meet the pale, folded gable.
 for(let side of [-1,1]){
  let x=36.02*side;
  s.box(x,4.466,-17.025,6.223,10.26,5.91,screen);
  edge(x,9.832,-17.024,6.32,.528,5.992,0x737c82);
  for(let i=0;i<69;i++){
   let y=-.616+i*.154;
   edge(x,y,-20.013,6.25,.056,.055,i%12?0x71797e:0x49535b);
   edge(side*39.174,y,-17.017,.069,.059,5.93,i%12?0x6b7378:0x424c52)
  }
  for(let x of [32.928,39.169])edge(side*x,4.71,-20.083,.105,10.6,.147,0xabb3b4);
  brace(s,[side*39.283,-.51,-20.25],[side*32.41,waveProfile(32.41)-1.25,-20.25],.209,0xd2d4d4,8);
  edge(x,1.761,-20.045,.756,.55,.113,0x264472);
  edge(x,1.119,-20.046,.071,1.413,.061,0x4f5b61);
  // Outer gallery deck, vertical timber lining and edge planting.
  edge(side*37,4.36,-.171,4.436,.448,37.36,0x9f9584);
  for(let i=0;i<15;i++){
   const z=-13.22+i*2.194;
   edge(side*38.893,5.036,z,.053,1.27,.071,0x525c62);
   if(i%3!==1)beds.shrub(side*38.157,4.98,z,.462,.391,1.157,i%4?0x46803e:0x728f42,0)
  }
  for(let h of [4.667,5.615])edge(side*38.93,h,2.07,.135,.087,31.56,0x798186);
  for(let h of [1.671,7.83]){
   let a=h===1.671?14.417:9.7;
   for(let i=-a;i<a;i+=2.31){
    if(Math.abs(i)<2.91&&h<2)continue;
    edge(side*35.882,h,i,.124,1.74,2.29,0x4d392c)
   }
  }
 }
 ModelSurface.cover(oak,ModelSurface.timber(),'The Wave · laminated sun screens');
 beds.bind()
}
