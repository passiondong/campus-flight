'use strict';
function eastPavilion(s){
 const brick=0xc8bca5,cap=0xece9de,blue=0x49717f;
 let dir=s.b.id===300162243?1:-1;
 s.block(.68,-.42,13.21,7.88,-1.62,5.86,1,0xb9c8d3,brick,2);
 for(let j=0;j<6;j++){
  let x=-7.52+3.01*j;
  for(let e of [-1,1]){
   s.box(x,2.04,e*4.29,.66,5.31,.68,cap);
   s.box(x,.43,e*4.29,.88,1.28,.87,brick)
  }
 }
 s.box(0,4.44,0,19.23,.57,11.64,brick);
 s.box(0,5.21,0,18.94,.89,11.43,cap);
 s.box(0,5.57,0,19.93,.21,12.32,0xada28f);
 s.box(0,5.71,0,16.6,.19,9.92,0xb1bec0);
 for(let e of [-1,1]){
  s.box(0,3.38,e*4.8,14.59,1.73,.53,0x6a6259);
  s.sign(dir>0?'东 南 大 学':'SOUTHEAST UNIVERSITY',0,3.43,e*5.081,dir>0?8.12:13.84,1.63,'#f5d183',e<0?PI:0)
 }
 lobby(s,.12,3.58,.11,4.36,2);
 for(let u=0;u<6;u++){
  const x=-dir*(9.61+u*1.44);
  s.post(x,.91,1.48,.112,2.48,iron);
  s.box(x,1.78,1.48,1.5,.114,.138,0x60686a)
 }
}
function eastIsland(c){
 c.save();c.translate(731,1.65);
 const ring=(r,col)=>{
  c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=col;c.fill()
 };
 ring(33.1,'#cec5b4');ring(28.1,'#98928c');ring(17.2,'#dfd9cc');ring(15.46,'#759145');
 for(let j=0;j<4;j++){
  c.rotate(PI/2);c.fillStyle='#d4cbba';c.fillRect(-1.46,0,2.92,17.28)
 }
 ring(8.48,'#c4b499');ring(7.11,'#9e8e77');ring(5.39,'#636f3f');
 c.restore();
 c.save();c.translate(880,-9.67);c.rotate(-.05);
 c.fillStyle='#c6bda8';c.fillRect(-15,-31,29,64);c.fillStyle='#9e988e';c.fillRect(-19,-11,37,22);c.restore()
}
function eastCircle(f){
 const top=(x,z)=>height(x,z);
 for(let j=0;j<72;j++){
  let a=j*tau/72,c=Math.cos(a),s=Math.sin(a);
  for(let [rad,h,w,col] of [[16.17,.25,.55,stone],[8.23,.23,.22,stone],[5.57,.44,.4,0x756c5d]]){
   let x=731+c*rad,z=1.65+s*rad;
   f.box(x,top(x,z)+h*.26,z,rad*tau/72+.03,h,w,col,-a-PI/2)
  }
  if(j%18<=1||j%18>16)continue;
  for(let v of [9.54,11.96,14.38]){
   let x=731+c*v,z=1.65+s*v;
   f.box(x,top(x,z)+.45,z,v*.092,1.16,2.48,j%3?0x557333:0x64853b,-a-PI/2)
  }
 }
 const h=height(731,1.65);
 f.post(731,h+.42,1.65,5.51,1.01,0x677c3d);
 f.post(731,h+1.29,1.65,3.91,1.39,0x4c733c);
 planted.push([731,1.65,68,1,h+1.84])
}
