'use strict';
// Four changes in elevation, a six-bay vaulted plaza, a naturally lit
// stair and an open upper terrace. The façade fins taper at the floor line.
function ishakHouse(s){
 const cream=0xf5eddc,putty=0xdac7aa,beige=0xd2bf9e,gray=0xadaea6,dark=0x686052,white=0xfbf7f2;
 const ground=-9.92,plaza=-4.39,mid=1.14,upper=6.67,roof=12.2;
 const N=setAxis(s,0,0,PI);
 function finRow(x,z,x1,z1,floor,count,freq=1.29){
  const L=Math.hypot(x1-x,z1-z),n=Math.max(2,Math.round(L/freq));
  const site=setAxis(s,x,z,Math.atan2(z1-z,x1-x));
  for(let j=0;j<n;j++){
   const a=(j+.42)*L/n;
   site.box(a,floor+count*2.765,.27,.124,count*5.53,.86,putty);
   for(let k=0;k<count;k++){
    const y=floor+(k+1)*5.53-.84;
    site.tops.quad(site.v(a,y-1.06,.61),site.v(a,y-.31,1.13),site.v(a,y,1.19),site.v(a,y,.51),cream,1,1,site.i)
   }
  }
 }
 function wing(x,z,w,d,y,n,style=2){
  if(x!==26.1&&x!==-11.29)s.block(x,z,w,d,-18,18+y,0,0xc1b5a1,gray);
  s.block(x,z,w,d,y,n*5.53,n,0xe6dcca,0xc9c7bd,style);
  for(let i=0;i<=n;i++){
   const h=y+i*5.53;
   s.box(x,h-.54,z,w+2.21,1.08,d+2.21,cream);
   s.box(x,h-.011,z,w+2.3,.156,d+2.3,white)
  }
  const u=x-w*.5,v=z-d*.5;
  finRow(x+w*.5,v,u,v,y,n);
  finRow(u,z+d*.5,x+w*.5,z+d*.5,y,n);
  finRow(u,v,u,z+d*.5,y,n);
  finRow(x+w*.5,z+d*.5,x+w*.5,v,y,n)
 }
 wing(13.9,-21.58,17.24,27.94,ground,4);
 wing(-48.35,-15.3,39.26,18.22,plaza,3,4);
 wing(-43.43,2.19,18.94,15.97,mid,2);
 wing(-23.98,1.41,8.86,12.83,plaza,3);
 wing(11.51,9.33,26.7,35.94,plaza,3,4);
 wing(33.37,28.33,27.82,32.66,ground,3,5);
 s.block(26.63,-10.42,12.98,25.81,-15.66,5.74,0,0xcabfa2,putty);
 for(let i=0;i<7;i++){
  let z=-21.4+i*3.69;
  s.post(30.92,ground+2.76,z,.38,5.65,cream);
  s.box(27.28,ground+5.23,z,12.13,.49,.61,white)
 }
 wing(26.1,-10.1,11.96,26,plaza,2,5);
 walkPlate(s,[[32.25,-13.79],[47.55,-13.79],[51.51,-3.98],[47.82,2.43],[32.25,1.51]],ground-.53,ground,beige,cream,beige);
 walkPlate(s,[[32.25,-13.79],[47.55,-13.79],[51.51,-3.98],[47.82,2.43],[32.25,1.51]],plaza-.67,plaza,cream,0xcabda8,putty);
 for(let z of [-12,-.61])for(let x of [35.3,41.2,47.1])s.post(x,-9.92,z,.36,10.91,white);
 s.block(32.1,7.5,9.23,12.48,-13.91,14.66,2,0xe5d5b8,putty,4);
 // Deep entrance, open between the shaded wings.
 deckSlab(s,-11.54,-16.9,32.58,26.92,plaza,11.91,cream);
 wing(-11.29,-3.77,27.11,9.27,upper,1);
 s.block(-10.88,1.88,16.85,7.31,-7.91,3.52,0,beige,white);
 s.block(-7.41,13.87,10.07,2.06,1.21,5.36,1,0xe9e0ce,gray,2);
 for(let x of [-24.41,1.65]){
  s.block(x,-9.21,5.6,11.94,plaza,5.53,1,0xc7ccbf,cream,2);
  lobby(N,-x,15.23,plaza,4.92,2,putty,0x41636c,4.05)
 }
 const axis=-11.35,bay=5.17;
 for(let i=0;i<=6;i++){
  const x=axis+(i-3)*bay;
  for(let z of [-27.91,-17.98]){
   s.post(x,plaza+2.14,z,.399,4.45,cream);
   s.post(x,plaza+4.29,z,.47,.34,beige)
  }
  s.box(x,-.012,-19.34,.77,.41,22.8,white);
  if(i===6)continue;
  const r=(bay-.48)/2;
  const p=(a,z,y=0)=>[x+bay/2-r*Math.cos(PI*a),r*.96*Math.sin(PI*a)+y,z];
  for(let j=0;j<20;j++){
   const a=j/20,b=a+.05;
   const quad=(u,v,w,d,col)=>s.tops.quad(s.v(...u),s.v(...v),s.v(...w),s.v(...d),col,1,1,s.i);
   quad(p(a,-30.68),p(b,-30.68),p(b,-8.16),p(a,-8.16),cream);
   quad(p(a,-30.68,.18),p(b,-30.68,.18),p(b,-8.16,.18),p(a,-8.16,.18),0xe4dccc);
   quad(p(a,-30.68),p(b,-30.68),p(b,-30.68,.18),p(a,-30.68,.18),white);
   if(j%4===0)recordPrism(s,rectangle(p(a+.1,-19.42)[0],-19.42,1.32,22.54),Math.min(p(a,0)[1],p(a+.2,0)[1])-.04,p(a+.1,0)[1]+.67)
  }
  s.box(x+bay/2,1.32,-19.35,.137,.067,18.5,0xfff4b0);
  for(let z of [-24.1,-14.4])s.post(x+bay/2,1.8,z,.031,.93,gray)
 }
 // The broad upper stair meets an open terrace, framed by plants.
 const t=setAxis(s,axis,0,PI),seat=[];
 for(let x of [-16.53,-6.17]){
  s.post(x,5.14,-2.97,.078,1.06,gray);
  s.post(x,4.61,-2.97,.34,.36,gray);
  for(let i=0;i<7;i++){
   const a=tau*i/7;
   s.box(x+1.71*Math.cos(a),4.68,-2.97+1.71*Math.sin(a),3.02,.067,.29,white,a+.08)
  }
 }
 for(let j=0;j<12;j++)t.box(0,5.49,-.65+j*.77,26.88,.25,.117,putty);
 for(let x of [-19.31,-3.26]){
  s.post(x,.42,-6.47,.43,10.37,cream);
  s.post(x,2,1.52,.42,7.54,cream)
 }
 recordStairs(t,0,-4.14,9.25,mid,32,.307,0,plaza);
 for(let j=0;j<32;j++){
  const v=lerp(mid,plaza,j/32);
  t.box(0,(v-5)/2,-4.14+j*.307,9.24,v+5,.311,0xe0d5c4);
  t.box(0,v-.016,-4+j*.307,4.55,.067,.042,gray)
 }
 for(let i of [1,-1]){
  brace(t,[i*4.49,mid+.86,-4.19],[i*4.49,plaza+.89,5.67],.052,dark);
  for(let j=0;j<9;j++){
   const h=lerp(mid,plaza,j/8);
   t.post(i*4.49,h+.43,-4.13+1.2*j,.052,1.02,dark);
   planter(t,i*5.37,h-.46,-4.13+1.2*j,1.31,1.22,.83,putty,0x436837,8)
  }
 }
 deckSlab(s,-11.57,9.71,16.44,10.93,mid,6.4,cream);
 for(let j=0;j<5;j++)for(let i of [-1,1])commonTable(s,axis+i*7.78,-25+j*3.62,plaza,seat,0,4);
 bistroChairs(seat);
 // The raised podium is approached from the west and by steps to the north.
 N.stairs(10.91,30.51,12.62,plaza,26,.314,.03);
 for(let i of [-1,1])planter(s,axis+i*11.52,plaza,-29.79,8.54,1.07,.83,putty,0x507737,38);
 s.sign('YUSOF ISHAK HOUSE',13.96,1.97,-36.76,14.85,1.37,'#ffeac7',PI);
 terraceBorder(s,33.48,28.45,28.91,33.31,upper+.08,true);
 for(let j=0;j<4;j++)planter(s,21.43+7.82*j,upper+.1,41.59,4.35,1.26,.62,beige,0x548238,15);
 for(let x of [25.15,33.34,41.65])for(let z of [17.33,24.24,32.91])s.post(x,upper+1.66,z,.131,3.37,cream);
 solarRoof(s,33.38,25.09,upper+3.55,24.97,21.52,18,10);
 solarRoof(s,13.93,-21.67,roof+.4,16.31,24.3,12,11);
 solarRoof(s,-48.49,-15.25,roof+.4,38.1,16.76,29,8);
 solarRoof(s,-11.29,-3.75,roof+.4,24.4,8.57,18,4);
 for(let j=0;j<5;j++)roofUnit(s,6.3+j*3.6,7.43,roof+.14)
}
