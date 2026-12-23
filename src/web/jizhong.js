'use strict';
function classWalk(x,z){
 if(D.k!=='seu')return false;
 let r=Math.hypot(x-731,z-1.65);
 if(r>.1&&r<36||Math.abs(x-880)<19&&Math.abs(z+10)<37)return true;
 let X=(x-251)*.99795-(z+104)*.06396,Z=(z+104)*.99795+(x-251)*.06396;
 if(Math.abs(X-1)<7.5&&Z>-78&&Z<135)return true;
 if(X> -15.6&&X<23&&Z> -69&&Z<94){
  return (X<1?[77.4,35,-7.8,-54.3]:[54.38,9.9,-33.5,-76.3]).some(v=>Math.abs(v-Z)<7.63)
 }
 let a=(x+496.2)*.9985-(z-6.9)*.055,b=(z-6.9)*.9985+(x+496.2)*.055;
 return Math.abs(a-26)<11&&b>26&&b<64||Math.abs(a+26)<9&&b> -18&&b<68
}
function lessonGround(c){
 c.save();c.translate(251,-104);c.rotate(-.064);
 c.fillStyle='#d3d1c6';c.fillRect(-2.47,-67,6.81,203.4);
 for(let [i,x,z,w] of Object.values(teachingSEU)){
  let sign=i%2?-1:1,gate=x-w*.5*sign;
  c.fillStyle='#d8d4ca';c.fillRect(Math.min(gate,0),z-5.55,Math.abs(gate),11.1);
  c.fillStyle='#b8b3ac';
  for(let j=-2;j<=2;j++)c.fillRect(Math.min(gate,0),z+j*2.16,Math.abs(gate),.49)
 }
 for(let j=-3;j<=6;j++)for(let side of [-1,1]){
  const z=j*21.6+1.18;
  if((side<0?[77.4,35,-7.8,-54.3]:[54.38,9.9,-33.5,-76.3]).every(v=>Math.abs(v-z)>7.42)){
   const X=1+side*7.46;
   planted.push([251+X*.998+z*.064,-104-X*.064+z*.998,58,1])
  }
 }
 c.restore();
 c.save();c.translate(-496.2,6.9);c.rotate(-.055);
 c.fillStyle='#c9c6ba';c.fillRect(-31,-26,10,89);c.fillRect(-73,24,127,13);
 c.fillRect(11,29,32,19);c.fillRect(19.7,46,14,20);
 c.fillStyle='#95a259';
 for(let j of [3,43.3])c.fillRect(j,38,7.47,12.6);
 c.restore()
}
function jizhongHall(s){
 const cream=0xddd7c8,slate=0x687782,panel=0xb2bbb8;
 // The east complex is arranged around two internal light wells.
 const part=(x,z,w,d,levels,ht)=>{
  let t=setAxis(s,x,z);
  t.block(0,0,w,d,-1.73,ht+1.73,levels,0xebe0d3,0x858581,0);
  for(let sign of [-1,1]){
   for(let k=0;k<=levels;k++)t.box(0,k*ht/levels,sign*d*.5,w+.9,.61,1.12,cream);
   const bays=Math.round(w/4.61);
   for(let j=0;j<=bays;j++){
    let u=w*(j/bays-.5);
    t.box(u,ht*.51,sign*d*.5,.86,ht+1.41,.96,cream);
    if(j%3===0)t.box(u,ht+.78,sign*d*.5,1.24,1.52,1.62,0xb1b3ad)
   }
   t.box(0,ht+1.67,sign*d*.5,w+2.43,.67,1.41,slate);
   t.box(sign*w*.5,ht+1.67,0,.94,.69,d+1.76,slate)
  }
  t.box(0,ht+.21,0,w-3.5,.54,d-3.6,panel);
  for(let i=-1;i<=1;i++)roofUnit(t,w*.24*i,0,ht+.49)
 };
 part(26.95,-13.17,84.03,25.75,5,20.18);
 part(26.53,23.44,84.32,13.66,5,20.18);
 part(-67.1,13.58,60.23,20.85,4,17.72);
 part(-52.1,-20.51,30.16,47.57,4,17.77);
 for(let x of [-7.67,26.46,61.63])part(x,8.24,x===26.46?9.46:14.25,16.89,4,17.75);
 const hall=setAxis(s,78.1,2.48,-PI/2);
 part(78.19,2.42,18.9,22.95,3,13.99);
 hall.box(0,6.45,9.22,12.45,13.31,1.62,0x4a6372);
 hall.box(0,4.65,12.34,15.84,.48,5.86,cream);
 lobby(hall,0,10.12,.08,8.62,4);
 const arch=setAxis(s,0,10.05,-PI/2);hallSpan(arch,-37.06,-15.29,4.03,14.8,5.16);
 for(let i of [-1,1])for(let u of [4.1,9.34]){
  s.box(26.4+i*u,4.02,32.73,1.16,10.23,1.05,0xece6db);
 }
 s.box(26.4,8.72,31.66,22.4,1.05,5.83,cream);
 s.box(26.4,6.98,31.53,20.74,2.68,.55,0x775039);
 s.sign('纪　忠　楼',26.4,7.13,31.92,14.47,2.79,'#f2dca4');
 lobby(s,26.4,30.91,1.8,11.4,5,cream);
 s.stairs(26.4,32.06,17.3,1.8,11,.48,1.4);
 for(let e of [-1,1])planter(s,26.4+e*13.31,.07,36.1,5.74,4.82,.69,stone,0x648647,37);
 lobby(s,-63,24.61,.02,7,3,cream)
}
