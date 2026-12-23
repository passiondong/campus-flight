'use strict';
function md1(s){
 const cream=0xf2eee6,rose=0x9b5440,metal=0x707475;
 // The tower sits behind a lower screened podium, over a steeply graded road.
 const rim=outline(s);
 s.mass(rim,-9.3,13.9,3,0xd5dadb,0xc5c2bc,2);
 s.block(-9.6,-5.45,78.6,25.45,4.58,62.24,15,0xcddbe2,0xb3b3a9,2);
 s.block(25.7,-4.7,10.2,27.3,-4.1,73.02,17,0xe6e4d9,0xb5b8ae,8);
 for(let side of [-1,1]){
  const z=side>0?7.83:-18.82;
  for(let k=0;k<40;k++){
   const x=-48.3+k*1.93;
   const shade=.6+.24*Math.cos(k*.29);
   s.box(x,36.51,z,.49,62.02,shade+1.26,k>30&&k%2?metal:rose);
   s.box(x-.31,36.53,z+side*.81,.13,61.89,.79,0xc78561);
   // White, staggered facade panels interleave with the vertical fins.
   let row=(k*7+3)%16;
   if(row!==1&&row<14){
    s.box(x+.79,12+row*3.29,z+.47*side,.83,4.3+2.12*(k%3),.29,cream)
   }
   if(k%5<2)s.box(x+.66,60.5-(k%6)*4.17,z+side*.39,.63,7.64,.44,0xf4eee7)
  }
  s.box(-9.5,66.64,z,79.55,.54,.86,cream)
 }
 for(let a of [-1,1]){
  const x=a<0?-49.4:31.42;
  s.box(x,35.97,-5.42,.38,61.82,24.97,cream);
  for(let k=0;k<4;k++)s.box(x+a*.23,17.4+13.08*k,-5.16,.31,6.64,2.76,0x577284)
 }
 s.box(-6,67.18,-5.41,68,1.39,21.18,cream);
 s.box(-5,68.83,-8,51,1.93,12,0xa5aaac);
 for(let k=0;k<8;k++){
  const x=-25.7+k*5.71;
  s.post(x,69.92,-6,2.14,.41,0x60717a);
  s.box(x,69.94,-11,4.11,.56,2.33,0x8d9597)
 }
 s.block(33,9.6,22.8,25.6,4.52,13.47,3,0xc7c7bb,0xd6cbbb,5);
 s.block(5,12.68,36.6,12.3,4.6,7.92,2,0xabb5b5,0xb6b6a9,5);
 for(let [x,z,w,y] of [[5,19.5,36.7,12.5],[33,22.71,23.17,18.04]]){
  for(let k=0;k<(y-5)/.46;k++)s.box(x,5+k*.46,z,w,.169,.52,0x827270);
  s.box(x,y+.06,z,w+1.4,.84,2.1,cream);
  for(let a of [-1,1])s.box(x+a*w/2,(y+4.62)*.5,z,1.18,y-4,2.1,cream)
 }
 s.box(-10.8,9.1,12.07,72.06,3.9,2.68,cream);
 s.box(11.6,4.91,20.1,68,1.34,9.9,cream);
 s.box(-29.71,4.92,11.46,42,1.34,9.03,cream);
 for(let x of [-45,-28,-16,-2,14,29,41])s.box(x,-.55,x< -20?13:22,1.41,11.04,1.4,0xbfbdb1);
 s.box(12,5.52,25.1,37.98,2.43,.49,0x3c464d);
 s.sign('TAHIR FOUNDATION BUILDING',12,5.54,25.41,36,3.1,'#fffbe8');
 s.box(-24.5,2.53,7.86,17,5.28,3.81,0x9c9683);
 const low=s.stairs(-26,10,12,1.55,12,.44);
 landingRail(s,-26,10,11,1.55,low,12,.44);
 lobby(s,-26,10.04,1.49,11.46,4,0xaeb1af,0x324957,3.22)
}
