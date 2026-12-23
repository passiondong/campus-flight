'use strict';
// The three decks share a horizontal water datum. Cut the swimming areas
// out of the deck so neither camera collision nor a floor hides the water.
function uscPools(s){
 const y=-2.54,lip=0xe1ded4,wall=0xbfbeb8,white=0xf0f2ef;
 const shade=0x204778,cream=0xebece5;
 function platform(x1,x2,z1,z2){
  const p=rectangle((x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1);
  walkPlate(s,p,-9.12,y,wall,lip,wall)
 }
 function tank(x,z,w,d,lanes,indoor){
  const half=w/2,end=d/2;
  recordPrism(s,rectangle(x,z,w,d),-9.13,y-.16);
  for(let side of [-1,1]){
   s.box(x+side*(half+.15),y-.067,z,.3,.22,d,white);
   s.box(x,y-.07,z+side*(end+.15),w,.22,.31,white);
   s.box(x+side*(half+.63),y+.022,z,.15,.041,d,0x918f89);
   for(let j=0;j<=4;j++){
    const Z=z+(j/4-.5)*d;
    s.box(x+side*(half+.37),y+.034,Z,.74,.035,.12,shade)
   }
  }
  if(!lanes)return;
  for(let j=0;j<=10;j++){
   let u=x-half+j*2.5;
   const tint=(j===0||j===10)?0x369282:(j>3&&j<7)?0xe4c940:j%2?0x1768ab:0x3889cb;
   for(let k=0;k<50;k++){
    let col=k<5||k>=45?0xcf5141:k===14||k===35?0xf3f4f4:tint;
    s.box(u,y-.114,z-24.5+k,.092,.105,1.01,col)
   }
   if(j===10)continue;
   for(let m of [-1,1]){
    let Z=z+m*25.63;
    s.box(u+1.25,y+.318,Z,.46,.63,.5,shade);
    s.box(u+1.25,y+.661,Z,.73,.121,.77,white);
    s.box(u+1.25,y+.745,Z,.68,.054,.65,0x3467b7);
    s.box(u+1.25,y+.43,Z-m*.33,.55,.066,.051,0xeaf3f4);
    s.box(u+1.25,y+.032,Z+m*.99,.29,.044,1.09,tint)
   }
  }
  for(let Z of [z-20,z+20]){
   for(let i of [-1,1])s.post(x+i*13.32,y+2.46,Z,.068,4.91,0x95a5ab);
   s.box(x,y+4.89,Z,26.65,.045,.053,0x67777a);
   for(let j=0;j<34;j++){
    const X=x-12.3+j*.724;
    s.tops.tri(s.v(X,y+4.88,Z),s.v(X+.627,y+4.88,Z),s.v(X+.31,y+4.48,Z),j%2?0xfff3de:indoor?0x2c7ab0:0xf07b38,undefined,s.i)
   }
  }
 }
 platform(-1.46,4.03,-33.76,27.93);
 platform(29.03,36.36,-33.76,27.93);
 platform(4.03,29.03,-33.76,-28.46);
 platform(4.03,29.03,21.54,27.93);
 tank(16.53,-3.46,25,50,true,true);
 platform(36.36,43.08,-36.46,21.7);
 platform(68.08,72.08,-36.46,21.7);
 platform(43.08,68.08,-36.46,-32.11);
 platform(43.08,68.08,17.89,21.7);
 tank(55.58,-7.11,25,50,true,false);
 platform(36.36,43.08,21.7,38.5);
 platform(68.28,72.08,21.7,38.5);
 platform(43.08,68.28,21.7,24.12);
 platform(43.08,68.28,34.42,38.5);
 platform(29.03,36.36,27.93,38.5);
 tank(55.68,29.27,25.2,10.3,false,false);
 balustrade(s,[[36.51,-36.35],[71.82,-36.35],[71.82,38.29],[29.26,38.29]],y,1.12,0x506979,true);
 for(let i=0;i<3;i++){
  const h=y+.47+i*.41;
  s.box(-1.95-i*.83,(h-5)/2,-3.38,.84,h+5,50,wall);
  for(let j=0;j<39;j++){
   let col=j%6===0?0x5d5856:j%4===0?0xf6e6a9:j%2?0xeab44d:0xe28934;
   s.box(-1.95-i*.83,h+.013,-27.73+j*1.28,.84,.081,1.26,col)
  }
 }
 // Freestanding white end supports and repeated longitudinal roof beams.
 for(let u of [-5.33,31.71]){
  for(let i=0;i<=7;i++){
   let z=-30.28+7.92*i;
   s.box(u,2.16,z,.72,9.84,1.11,cream)
  }
  s.box(u,5.86,-2.68,1.57,1.78,57.57,cream)
 }
 for(let i=0;i<8;i++){
  let z=-30.28+i*7.92;
  s.box(13.31,6.33,z,36.98,.87,.64,white);
  for(let j=0;j<6;j++)s.box(-2+j*6.13,5.81,z,2.16,.121,.21,0xfff8cb)
 }
 s.box(13.62,1.97,-32.69,35.73,10.44,.86,white);
 s.box(16.53,1.77,-32.16,12.4,3.93,.25,0x233348);
 s.sign('N U S     |     5 0  m',16.53,1.79,-32,10.6,1.68);
 s.box(14.81,2.18,28.56,35.22,9.81,1.48,lip);
 for(let j=0;j<3;j++)lobby(s,4.25+10.21*j,29.32,y,5.86,2,0x776d66,0x3c5261);
 for(let i=0;i<4;i++){
  const x=46.6+i*6.24;
  s.post(x,y+1.91,37.31,.084,3.82,0x788b93);
  s.box(x,y+3.6,37.24,6.31,.21,2.24,i%2?0x3f7fa3:0x4b95b6);
  s.box(x,y+.43,37.23,5.65,.14,.61,0x9b7654);
  for(let t of [-1,1])s.box(x+t*2.17,y+.2,37.23,.18,.41,.52,0x889393)
 }
}
