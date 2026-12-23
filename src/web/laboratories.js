'use strict';
// Southern research precinct. U-shaped microelectronics block and the
// twin bars of the test centre share a pale skin, but have different glazing.
function labsPaving(c){
 // Ramp, maintenance lanes, planted courts. These surfaces are illustrative.
 for(let b of D.b){
  const test=b.id==='xdu-lab-test';
  if(!test&&b.id!=='xdu-lab-future')continue;
  c.save();c.translate(b.x,b.z);c.rotate(.48+(test?PI/2:0));
  const patch=(x,z,w,d,color)=>{c.fillStyle=color;c.fillRect(x-w*.5,z-d*.5,w,d)};
  const w=test?83.47:83.77,d=test?69.81:57.14;
  patch(0,0,w,d,'#b8b6ab');
  patch(0,0,w-1.9,d-1.9,'#cfc8b7');
  for(let i=-7;i<=7;i++)patch(i*5.19,0,.12,d-.9,'#9f9a94');
  for(let i=-4;i<=4;i++)patch(0,i*6.8,w-.9,.16,'#aaa799');
  if(test){
   for(let a of [-1,1]){
    patch(0,28.9*a,15.21,13.18,'#ddd5c9');
    for(let i of [-1,1]){
     patch(i*13.41,27.9*a,9.96,7.87,'#b4ae9e');
     patch(i*13.41,27.9*a,8.89,6.81,'#779958')
    }
   }
  }else{
   patch(0,17.54,18.88,27.6,'#d5ccc1');
   patch(0,29.96,19.32,10.32,'#d7cbbc');
   for(let i of [-1,1]){
    patch(i*14.45,13.65,9.43,16.51,'#778f51');
    patch(i*20.73,28.93,20.01,3.91,'#739158');
    patch(i*30.3,-28.65,20.2,1.33,'#909681')
   }
  }
  c.restore()
 }
}
function newResearch(s,test){
 const white=0xeeeae1,face=test?0xcdc9b8:0xd9b89f,warm=test?0xadb0aa:0xac8c79;
 const ink=0x384757,glass=0x526c82,trim=0x696e74,h=s.b.h;
 const wing=test?17.58:17.55,d=test?59.8:46.8,dx=test?29.14:28.525;
 const bottom=.63,step=(h-1.92-bottom)/11;
 function stoneWall(F,length,bays,inner=false){
  const margin=inner?.64:3.12,pitch=(length-2*margin)/bays;
  const skin=test&&inner?0xbbb9ab:face;
  F.box(0,h*.5,.02,length,h,.18,ink);
  for(let j=0;j<11;j++){
   const y=bottom+j*step;
   F.box(0,y+step*.5,.144,length-.14,step-.145,.086,j===2&&!test?0x7390a3:glass);
   F.box(0,y+.46,.227,length+.033,1.12,.149,j===2&&!test?ink:0x978c88);
   F.box(0,y+1.01,.29,length+.037,.124,.256,trim);
   if(test&&inner)F.box(0,y+.35,.33,length+.06,.15,.15,white)
  }
  for(let side of [-1,1]){
   let x=side*(length-margin)*.5;
   F.box(x,h*.5,.32,margin,h,.57,skin);
   if(!inner)F.box(x,h*.5,.61,.052,h,.023,warm)
  }
  for(let j=0;j<bays;j++){
   const x=(j+.5-bays/2)*pitch;
   F.box(x,h*.5,.24,.085,h,.13,ink)
  }
  for(let j=1;j<bays;j++){
   const x=(j-bays/2)*pitch,w=pitch*(test?(inner?.22:.44):inner?.43:.56);
   if(test){
    F.box(x,h/2,.31,w,h,.59,inner?white:skin);
    if(inner)F.box(x,h*.47,.64,.19,.93*h,.43,0xd9d9cf)
   }else{
    const y=bottom+step*2,y2=bottom+step*3;
    F.box(x,y/2,.33,w,y,.54,skin);
    F.box(x,(h+y2)/2,.33,w,h-y2,.54,skin);
    if(inner)F.box(x,(h+y2)/2,.67,.15,h-y2,.29,warm)
   }
  }
  for(let j=0;j<12;j++){
   let y=bottom+j*step;
   F.box(0,y,.603,length+.026,.039,.021,warm)
  }
  F.box(0,h-1.03,.39,length+.04,2.06,.59,skin);
  F.box(0,h+.09,.41,length+.19,.18,.81,white);
  F.box(0,-.14,.28,length+.23,1.09,.61,0x8d8c89)
 }
 for(let side of [-1,1]){
  const x=side*dx;
  s.block(x,0,wing,d,-2.6,h+2.6,0,face,test?0x8a9b59:0xb9b6ad);
  for(let j of [-1,1]){
   stoneWall(setAxis(s,x,j*d/2,j>0?0:PI),wing,4);
   stoneWall(setAxis(s,x+j*wing/2,0,j>0?-PI/2:PI/2),d,test?15:12,true);
   s.box(x+j*(wing/2-.81),h+.04,0,1.57,.14,d-.44,stone)
  }
  if(test){
   for(let j=-3;j<=3;j++)s.box(x,h+.053,7.44*j,wing-3.12,.114,.29,0xbdbb9b);
   const patch=rectangle(x,0,wing-3,d-3);
   s.belt(patch,patch,h,h+.41,0xb9bdb4);
   s.box(x,h+.245,-d*.29,10.21,.48,6.68,0x879953)
  }else{
   s.block(x,-12.97,10.74,14.3,h,2.61,0,0xaea4a0,0xb5b4ac);
   for(let j=-1;j<=1;j++)roofUnit(s,x+1.01*side,-12.96+4.61*j,h+2.64);
   for(let m of [-1,1])for(let j=0;j<3;j++)roofUnit(s,x+3.16*m,2.36+5.7*j,h+.05)
  }
 }
 const span=(dx-wing*.5)*2,z=test?3.905:-14.65,deep=test?18.29:17.5;
 const top=test?h-5.23:h-1.6,lo=test?7.87:-1.48;
 s.block(0,z,span,deep,lo,top-lo,test?8:11,test?0x92b2c2:0x849db1,0xd3d1c7,2);
 for(let side of [-1,1]){
  const F=setAxis(s,0,z+side*deep*.5,side<0?PI:0);
  F.box(0,top-.68,.43,span,1.37,1.12,white);
  let width=test?span-1.66:17.34,base=test?lo+.7:6.72;
  F.box(0,(base+top)/2,.47,width,top-base,.66,0x425a72);
  const n=test?14:7;
  for(let j=0;j<=n;j++){
   let x=(j/n-.5)*width;
   F.box(x,(base+top)/2,.81,j&&j<n?.43:1.26,top-base,1.58,test?0xcfcdc4:white);
   if(j<n)F.box(x+.45*width/n,(base+top-2)/2,.96,.17,top-base-3.16,.15,test?0x648595:0xd0d2d5)
  }
  for(let y of [base,top-.6])F.box(0,y,.93,width+1.31,1.42,1.31,white);
  if(test)continue;
  for(let a of [-1,1]){
   F.box(a*12.51,h*.5,.26,.54,h-1.58,.62,warm);
   F.box(a*11.29,h*.5,.26,.28,h-1.58,.62,face)
  }
  const high=side>0?.56:.23;
  const end=side>0?12.55:3.42;
  deckSlab(F,0,end/2-.41,span,end+2.32,high,1.88,0xd8cbbb);
  const low=F.stairs(0,end+.85,13.78,high,5,.41,.86);
  landingRail(F,0,end+.85,13.21,high,low,5,.41);
  lobby(F,0,.23,high,12.01,4,0x9a958c,0x425666,4.42);
  F.box(0,5.17,2.76,19.64,.68,6.12,0xc5b199);
  F.sign('未来信息科技创新研究大楼',0,5.18,5.86,12.84,.62);
  for(let x of [-9.18,9.18])F.box(x,2.72,5.18,.52,5.31,.42,face);
  if(side>0){
   for(let x of [-14.4,14.4]){
    planter(F,x,.56,9.62,7.98,4.71,.37,stone,0x618337,26);
    planted.push([...F.pt(x,9.7),46,1,F.base+1.07])
   }
  }
 }
 if(!test){
  const front=27.72;
  for(let x of [-19.63,19.63])planter(s,x,.04,front,17.32,2.64,.42,stone,0x588243,38);
  return
 }
 s.cap(rectangle(0,z,span,deep),lo,0xbfc1b9);
 s.box(0,top+.24,z,span-3.64,.48,deep-3.42,0x829361);
 for(let m=0;m<4;m++){
  const y=lo-.17;
  s.box(0,y,z-7.16+m*4.74,span,.37,.51,white)
 }
 deckSlab(s,0,z,39.88,34.86,.63,2.43,0xd4cabc);
 for(let side of [-1,1]){
  let F=setAxis(s,side*19.76,z,side*PI/2);
  lobby(F,0,.03,.63,8.97,3,0xbcb9b1,0x345062,4.18);
  F.sign('测试分析中心',0,5.86,.65,7.83,1.37);
  F.box(0,5.84,.51,9.36,2.31,.21,0x626969);
  F.box(0,4.81,2.17,11.86,.48,4.96,white);
  for(let u of [-10.7,10.7])planter(F,u,.63,2.39,6,2.73,.41,0xaba59e,0x5c8b48,16);
  let ends=setAxis(s,0,z+side*17.48,side<0?PI:0);
  ends.stairs(0,.13,35.41,.63,7,.38,.59);
  for(let i=0;i<3;i++)ends.box(0,.641,-1.85-i*.37,36,.023,.19,0x8c7972)
 }
 s.sign('测 试 分 析 中 心',0,8.58,z+10.86,14.5,1.19)
}
function inferredRoof(s){
 // Only its bright rectangular outline can be resolved in Sentinel-2.
 const sheet=0xe2e4df,slate=0xa1a7a6;
 s.block(0,0,98.79,58.58,-2.2,12.34,0,0xd0d0c9,slate);
 for(let j of [-1,1]){
  s.tops.quad(s.v(-49.91,10.33,29.83*j),s.v(49.91,10.33,29.83*j),s.v(49.91,12.41,0),s.v(-49.91,12.41,0),sheet);
  s.box(0,10.17,j*29.43,99.58,.47,.87,slate);
  for(let i=0;i<5;i++)recordPrism(s,rectangle(0,j*(i+.5)*5.92,99,5.93),10.11,12.41-i*.415);
  s.tops.tri(s.v(j*49.4,10.11,-29.3),s.v(j*49.4,10.11,29.3),s.v(j*49.4,12.41,0),0xcacdc8,undefined,s.i)
 }
 s.box(0,12.38,0,99.55,.29,.53,0xf1f1e9)
}
