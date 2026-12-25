'use strict';
// South elevation of SDE4, high eaves over a sequence of shaded studio terraces.
function solarRoof(s,x,z,y,w,d,cols,rows){
 const dx=w/cols,dz=d/rows;
 s.box(x,y-.11,z,w+.6,.20,d+.6,0x98a4aa);
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  let X=x-w*.5+i*dx+.046,Z=z-d*.5+j*dz+.045;
  let u=X+dx-.084,v=Z+dz-.08;
  let palette=[0x344964,0x304660,0x384d6b,0x314772,0x3b536d,0x385075];
  const col=palette[(i*23+j*17+i*j)%6];
  s.tops.quad(s.v(X,y+.1,Z),s.v(u,y+.1,Z),s.v(u,y+.024,v),s.v(X,y+.024,v),col,1,1,s.i)
 }
}
function sde4(s){
 const white=0xeeeae1,metal=0xc5cbc7,deck=0xbab4a8;
 // Some of the lower floors open onto a slope.
 s.block(0,-4,71,27,-6,10,2,0xe4f2ed,deck,2);
 s.block(0,-3.5,71,24,4,16.3,4,0xe5ebe5,deck,2);
 for(let y of [4.5,8.7,12.9,17.1,21.3]){
  s.box(0,y,-1,76.7,.41,32.1,metal);
  s.box(0,y+.14,14.9,76.7,.22,.61,white);
  for(let j=0;j<45;j++)s.post(-37.4+j*1.7,y+.71,14.62,.042,1.28,iron);
  s.box(0,y+1.31,14.62,75,.086,.08,iron);
  for(let j=0;j<4;j++){
   let x=-30+j*19;
   if((j+Math.round(y))%2)continue;
   s.box(x,y+.37,13.85,10,.53,.74,deck);s.box(x,y+.81,13.85,9.9,.54,.74,0x738e48)
  }
 }
 for(let j=0;j<8;j++){
  const x=-37.7+j*10.77;
  s.box(x,9.84,18.53,.51,30.3,.62,white);
  s.box(x,9.84,-18.23,.46,30.3,.5,metal);
  s.box(x,9.84,9,.37,30.3,.59,white);
  s.box(x,24.17,0,.44,1,37.3,metal)
 }
 for(let side of [-1,1]){
  s.box(side*38.34,9.88,-.09,.58,30,37.77,0xd4cdbc);
  for(let i=0;i<44;i++)s.box(side*38.7,10.5,-18.3+i*.85,.22,28.45,.21,0xe5e0d5);
  for(let y of [4.1,9.4,14.7,20])s.box(side*38.83,y,0,.12,.15,37.6,0xaca99e)
 }
 for(let j=0;j<4;j++){
  let x=-24+j*12;
  for(let i=0;i<24;i++){
   const X=x+i*.46,y=4.55+j*4.2+i*.175;
   s.box(X,y,12.2,.48,.28,2.6,deck);s.box(X,y+1.14,13.47,.49,.086,.08,metal);
   if(i%3===0)s.post(X,y+.56,13.47,.053,1.15,metal)
  }
 }
 s.box(0,24.62,0,78,.75,39.4,white);
 for(let j=0;j<4;j++)solarRoof(s,-28.2+j*18.8,0,25.04,18,35.8,15,20);
 s.box(-7,22.55,-18,16,3.8,3,0xbdbbb3);
 for(let k of [-1,1])s.box(k*39,24.98,0,.32,.51,39.4,pearl);
 for(let j=0;j<9;j++){
  let [x,z]=s.pt(-49+j*12.25,35+Math.cos(j)*6.2);
  if(j!==4&&j!==5)planted.push([x,z,87+(j*17)%53,1])
 }
}
function centralVerandas(b,id,walls,tops,f){
 const s=new Site(b,id,walls,tops,f,.327),white=0xeaece7,wood=0x91542f;
 // Local coordinates follow Kent Ridge Crescent and the main rectangular library block.
 for(let sign of [-1,1]){
  const x=-1+sign*29.3;
  for(let j=0;j<7;j++){
   let z=sign<0&&j===4?36.33:sign<0&&j===3?28.47:.15+j*8.38;
   s.box(x,9.77,z,.78,29.57,.76,white);
   s.box(x,20.52,z,1.46,.84,1.12,pearl);
   s.box(x,24.27,z,1.12,.34,1.21,0x9dacae);
   if(j%2===1){
    s.box(x+sign*.64,16.2,z,.12,6.75,2.76,j===1?0x205285:j===3?0xd78030:0x579797)
   }
  }
  for(let y of [4,8.24,12.35,16.46,20.56,24.6]){
   let w=y>20?7.75:5.55;
   s.box(x-sign*1.47,y,25.2,w,.46,52.7,white);
   if(y<24){
    s.box(x-sign*.32,y+.99,25,.11,.11,51,iron);
    for(let j=0;j<25;j++)s.post(x-sign*.32,y+.54,.5+j*2.05,.049,1,iron)
   }
  }
 }
 for(let y of [4.1,8.2,12.3,16.4,20.5,24.6])s.box(-1,y,51.55,54,.4,2.8,white);
 // Raised skylight and the service screen around the air handling equipment.
 s.box(-1,24.85,24.7,52,.58,51,0xb9b9b0);
 s.box(-2,25.91,22.7,28,2.17,19,0xadb2af);
 for(let i=-2;i<=2;i++)s.box(-2,27.08,22.7+i*3.3,26,.28,2.6,i%2?0x9aa9ae:0x829ca7);
 for(let x of [-17.3,13.3])for(let i=0;i<8;i++)s.box(x,25.35+i*.23,22.7,.3,.138,21,metallic);
 for(let z of [5.8,41]){
  for(let i=0;i<4;i++){
   let x=-17+i*9.6;
   s.box(x,25.67,z,6.7,1.28,3.2,0xcdcbc2);
   for(let j of [-1,1])s.post(x+1.67*j,26.36,z,1.24,.14,0x5f6764)
  }
 }
 // Full-height glass lift, external mullions, and book bridge entrance.
 s.block(29.2,14.65,5.56,6,-4,27.35,5,0x98b2c7,0xa6b7bd,2);
 for(let x of [26.7,31.7])for(let z of [11.6,17.7])s.box(x,10.4,z,.4,26.3,.4,white);
 for(let y=0;y<24;y+=4.11)s.box(29.4,y,14.6,5.95,.22,6.49,white);
 for(let j of [-1,1]){
  const x=-1+27.93*j;
  if(j>0){
   s.box(x,3.82,32.4,1.88,6.78,17,glass);
   for(let i=0;i<=8;i++)s.box(x+1.01*j,3.36,24.4+i*2,.18,7,.16,wood)
  }
  const door=setAxis(s,x,32.4,-j*PI*.5),step=.366,n=j<0?33:16;
  const z0=6.257,level=.384,low=z0+(n-.5)*step;
  const width=12.32;
  // Follow the falling terrain below the library datum. The mapped volume
  // still supplies wall collision, so record only the new, walkable entrance.
  const ground=height(...door.pt(0,low))-door.base;
  const h=(level-ground)/n;
  const rim=Math.min(-6.4,ground-1.11);
  const hold=recording;recording=b;
  recordStairs(door,0,z0,width,level,n,step,z0-.88,ground);
  if(j>0)door.box(0,1.91,1.012,16.3,3.7,.195,glass);
  door.box(0,4.14,4.21,20.23,.38,6.41,white);
  recording=hold;
  door.box(0,(level+rim)/2,3.443,16.28,level-rim,5.45,0xb7b1a2);
  door.box(0,4.127,7.455,20.34,1.21,.16,0x19405b);
  door.box(0,3.493,7.47,20.34,.068,.164,0xe18939);
  door.sign('CENTRAL LIBRARY',0,4.135,7.549,10.27,.973,'#fffffb');
  for(let i=-3;i<=3;i++){
   const x=i*2.01;
   if(j>0)door.box(x,1.96,1.19,.063,3.19,.155,iron);
   if(i%2)door.box(x-1,3.927,5.89,1.52,.053,.16,0xfff3bb)
  }
  for(let i=0;i<n;i++){
   const y=level-i*h,z=z0+i*step;
   door.box(0,(y+rim)/2,z,width,y-rim,step+.008,0xd2cec3);
   door.box(0,y-.028,z+step*.5+.009,width,.056,.023,i%11===0?0xe8ac5c:0x8b887d)
  }
  for(let x of [-5.98,-2.09,2.09,5.98]){
   for(let i=0;i<=n;i+=j<0?3:4)door.post(x,level-h*i+.431,z0+i*step,.046,1.01,iron);
   for(let yy of [.57,.93])brace(door,[x,level+yy,z0],[x,ground+yy,low+step*.5],.054,metallic);
   if(Math.abs(x)>3){
    door.box(x*1.214,1.99,6.88,.29,4.59,.29,white);
    door.box(x*1.217,level-.08,6.65,2.21,1.4,1.39,0xbcad98);
    for(let i=-2;i<=2;i++)door.post(x*1.217+i*.373,level+.77,6.65,.327,.46,i%2?0x537336:0x728c49)
   }
  }
 }
}
const metallic=0xc1c5c2;

