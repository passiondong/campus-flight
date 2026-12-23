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
    f.box(x,(h+cut)*.5,1.16,.26,h+1.26-cut,1.81,timber);
    for(let j=1;j<13;j++)if(5.36+j*.93<h&&x<33)f.box(x+1.48,5.36+j*.93,1.68,3.15,.106,.46,0xdeac72)
   }
   lobby(f,-17,.58,.061,6,3,rail,0x375358,3.26);
   f.box(-17,3.61,1.13,7.3,.87,.17,0x355359);
   f.sign('THE WAVE',-17,3.64,1.24,6.28,1.09);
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
