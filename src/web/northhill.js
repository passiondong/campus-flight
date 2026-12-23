'use strict';
// North Hill Food Court. Low roof on the slope, continuous stalls
// and open circulation aisles. Equipment and seating are illustrative.
function northFood(s){
 const blue=0x2f455a,grain=0xc09261,white=0xe8e3d4,yellow=0xe6b633;
 const h=s.b.h,p=outline(s);
 walkPlate(s,p,-3.7,.79,0x98999a,0xb6c0b9,0xa6a7a1);
 walkPlate(s,p,h-.72,h,blue,0x9b9e96,grain,false);
 const row=[];
 for(let i=0;i<7;i++){
  const x=-15.94+i*5.34;
  s.block(x,-4.49,5.31,2.41,.79,4.66,0,blue,blue);
  s.box(x,1.39,-3.12,5.13,1.26,.69,blue);
  s.box(x,2.06,-3,5.12,.092,.8,white);
  s.box(x,2.61,-3.26,4.36,.97,.071,0x282f39);
  s.box(x,3.62,-3.25,4.86,1.07,.38,[0xcf5340,0xd49938,0x518060][i%3]);
  s.sign(String(i+1).padStart(2,'0'),x-1.88,3.67,-3,1.07,.98);
  for(let j=0;j<6;j++){
   const t=x-1.12+.53*j;
   s.box(t,3.67,-3.026,.46,.58,.05,[0xffcd7c,0xdd9d47,0x74ad77,0xd4794a][(i+j)%4]);
   s.box(t,3.46,-2.988,.34,.081,.03,white)
  }
  for(let j of [-1,1]){
   commonTable(s,x+j*1.27,-.32,.79,row,0,4);
   commonTable(s,x+j*1.27,3.44,.79,row,0,4)
  }
  for(let j of [-1,1])for(let k of [-1,0,1])s.post(x+j*1.19,5.18,k*3,.2,.26,0xfff1d3)
 }
 bistroChairs(row);
 for(let i=0;i<5;i++){
  const x=-18.21+9.06*i;
  s.box(x,3.04,5.17,.48,4.59,.57,blue);
  s.box(x,1.61,5.17,.51,1.65,.62,yellow);
  s.box(x,5.07,0,.56,.64,11.23,blue)
 }
 for(let i of [-1,1]){
  const U=setAxis(s,i*18.56,1.62,-i*PI/2);
  U.stairs(0,.24,5.21,.79,9,.31,1.04);
  s.stairs(i*8.98,5.89,7.59,.79,8,.31,.8)
 }
 s.box(0,5.29,5.92,15.16,1.32,.44,blue);
 s.sign('NORTH HILL   •   FOOD COURT',0,5.27,6.23,14.23,1.35);
 for(let i of [-13,-7,7,13])roofUnit(s,i,-2.49,h+.12,3.41);
 for(let j=0;j<24;j++)s.box(-18.1+j*1.58,h+.018,0,.095,.061,11.05,white)
}
