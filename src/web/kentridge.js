'use strict';
// Distinctive façades around Kent Ridge's engineering and medical schools.
function e7(s){E7Lab.detail(s)}
function md6(s){
 const ivory=0xe5e3da,steel=0x536979,pane=0xbcdbe0;
 s.mass(outline(s),-8.82,17.82,4,0xe6eced,0xbfc5c2,2);
 s.block(0,-4.93,69.3,24.1,9,51.21,12,pane,0xb1babc,2);
 s.block(-3,-17,56,9,7,50,11,0xb3cbd1,0x8b9494,2);
 s.block(-4,-24.2,18.8,17.4,-7,66.4,15,0xbfc6c8,0xa4abad,5);
 s.block(1.1,11.1,50.4,13.7,12.4,47.1,11,pane,0xbbc0bd,2);
 for(let j=0;j<=12;j++){
  let y=9+j*4.27;
  s.box(0,y,-4.93,72,.25,26.8,0x829191);
  s.box(0,y,-17.4,70.8,.15,2.42,0xd6d9d2);
  s.box(1,y,18.14,51.86,.26,1.89,0x98acad)
 }
 // Four recessed aluminium screens and the stair flight behind them.
 for(let k=0;k<4;k++){
  let x=-8.9+k*10.5,z=20.11+(k%2)*1.09;
  s.box(x,34.5,z,10.3,55.6,1.51,k===1||k===3?0x654441:0x3b5765);
  for(let a of [-1,1])s.box(x+5.19*a,34.4,z+1.26,.48,60.01,3.84,ivory);
  for(let y=8;y<65;y+=.91){
   const d=k===0&&y<16||k===1&&y>51||k===2&&y<22||k===3&&y<27?-1.5:.27;
   s.box(x,y,z+2.45+d,10.2,.208,.51,0xb5c1c3)
  }
  for(let a of [-1,1])s.box(x+3.75*a,34,z+2.38,.103,58.63,.27,steel);
  for(let y of [[17,34,43],[25,51],[22,58],[27,51]][k])s.box(x,y,z+1.74,10.58,.64,2.8,ivory)
 }
 for(let j=0;j<4;j++)for(let i=0;i<14;i++){
  s.box(22.5+((j%2?-1:1)*(i-6.5)*.58),8.3+j*4.43+i*.316,22.7,.77,.38,.73,ivory)
 }
 s.box(-2.5,60.42,0,63,.58,34.8,0xe1e3e3);
 s.box(1,62,-.4,43,3.6,20,0xa7b1b2);
 for(let i=-3;i<=3;i++){
  s.post(i*5.9,64.13,4,2.38,.72,0x697c84);
  s.box(i*5.9,64.11,-5,4.17,.72,4.2,0x858e8e)
 }
 s.box(0,7.21,26.6,42,.78,8,0xced4ce);
 for(let i=-2;i<=2;i++)s.post(i*9,.4,29.45,.38,14.3,0x979c9d);
 s.sign('MD6',19.32,5.51,31.81,6.5,2.89)
}
