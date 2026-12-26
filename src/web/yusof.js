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
   const a=(j+.5)*L/n;
   site.box(a,floor+count*2.765,.24,.151,count*5.53,.963,putty);
   for(let k=0;k<count;k++){
    const y=floor+(k+1)*5.53-.84;
    // Fan-shaped deep fin meeting each balcony soffit.
    const p=[[.65,-1.28],[.76,-.84],[.93,-.57],[1.36,-.29],[1.36,-.21],[.65,-.21]];
    for(let i of [-1,1]){
     const v=j=>site.v(a+.076*i,y+p[j][1],p[j][0]);
     site.tops.quad(v(0),v(1),v(2),v(5),putty,1,1,site.i);
     site.tops.quad(v(2),v(3),v(4),v(5),putty,1,1,site.i)
    }
    for(let j=0;j<3;j++){
     const v=(i,j)=>site.v(a+.077*i,y+p[j][1],p[j][0]);
     site.tops.quad(v(-1,j),v(1,j),v(1,j+1),v(-1,j+1),beige,1,1,site.i)
    }
   }
  }
 }
 function wing(x,z,w,d,y,n,style=2){
  if(x!==26.1&&x!==-11.29&&x!==13.9)s.block(x,z,w,d,-18,18+y,0,0xc1b5a1,gray);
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
 // The end tower overhangs a recessed staff entrance on the lower drive.
 s.block(13.9,-19.65,16.66,23.58,-16.8,11.36,0,putty,cream);
 for(let x of [7.23,13.82,20.36])s.box(x,-9.7,-34.72,.73,9.32,.77,cream);
 s.box(13.75,-7.67,-31.486,6.38,4.61,.14,0x948776);
 for(let i=-7;i<=7;i++)s.box(13.75+i*.417,-7.68,-31.591,.052,4.45,.086,0x81796e);
 wing(13.9,-21.58,17.24,27.94,plaza,3,2);
 wing(-48.35,-15.3,39.26,18.22,plaza,3,4);
 wing(-43.43,2.19,18.94,15.97,mid,2);
 wing(-23.98,1.41,8.86,12.83,plaza,3);
 wing(11.51,9.33,26.7,35.94,plaza,3,4);
 wing(33.37,28.33,27.82,32.66,ground,3,5);
 // Pillars straddle the mapped service drive. Its centre is traversable.
 for(let i=0;i<7;i++){
  let z=-21.4+i*3.69;
  s.post(31.81,ground+1.61,z,.38,8.02,cream);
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
  s.box(x,-.065,-19.34,.96,.313,22.8,cream);
  s.box(x,-.194,-19.49,.94,.061,21.47,0xac9575);
  for(let z of [-27.91,-17.98])brace(s,[x,plaza+.06,z],[x,-.22,z],.437,cream,18);
  if(i===6)continue;
  const r=(bay-.82)/2;
  const p=(a,z,y=0)=>[x+bay/2-r*Math.cos(PI*a),r*.96*Math.sin(PI*a)+y,z];
  for(let j=0;j<20;j++){
   const a=j/20,b=a+.05;
   const quad=(u,v,w,d,col)=>s.tops.quad(s.v(...u),s.v(...v),s.v(...w),s.v(...d),col,1,1,s.i);
   quad(p(a,-30.68),p(b,-30.68),p(b,-8.16),p(a,-8.16),cream);
   quad(p(a,-30.68,.18),p(b,-30.68,.18),p(b,-8.16,.18),p(a,-8.16,.18),0xe4dccc);
   quad(p(a,-30.68),p(b,-30.68),p(b,-30.68,.18),p(a,-30.68,.18),white);
   if(j%4===0)recordPrism(s,rectangle(p(a+.1,-19.42)[0],-19.42,1.32,22.54),Math.min(p(a,0)[1],p(a+.2,0)[1])-.04,p(a+.1,0)[1]+.67)
  }
  s.box(x+bay/2,1.78,-19.35,.096,.071,19.99,0xfff6be);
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
 const bottom=N.stairs(11.35,30.51,12.62,plaza,26,.314,.03);
 for(let i of [-1,1])planter(s,axis+i*11.52,plaza,-29.79,8.54,1.07,.83,putty,0x507737,38);
 yihEntrance(s,axis,plaza,bottom);
 terraceBorder(s,33.48,28.45,28.91,33.31,upper+.08,true);
 for(let j=0;j<4;j++)planter(s,21.43+7.82*j,upper+.1,41.59,4.35,1.26,.62,beige,0x548238,15);
 for(let x of [25.15,33.34,41.65])for(let z of [17.33,24.24,32.91])s.post(x,upper+1.66,z,.131,3.37,cream);
 solarRoof(s,33.38,25.09,upper+3.55,24.97,21.52,18,10);
 solarRoof(s,13.93,-21.67,roof+.4,16.31,24.3,12,11);
 solarRoof(s,-48.49,-15.25,roof+.4,38.1,16.76,29,8);
 solarRoof(s,-11.29,-3.75,roof+.4,24.4,8.57,18,4);
 for(let j=0;j<5;j++)roofUnit(s,6.3+j*3.6,7.43,roof+.14)
}

// Architectural cues from the 2025 refurbishment. Placement of the new
// marker, railings, window grilles and planting is estimated in site axes.
function yihEntrance(s,axis,plaza,bottom){
 const shell=0xf2e9d6,putty=0xd5b998,cream=0xeee5d5,lead=0x5d5c52;
 function ribs(f,x,z,w,y){
  const n=Math.round(w/.52);
  for(let i=0;i<n;i++){
   const px=x-w*.5+(i+.5)*w/n;
   // The expansion joints read as grooves only at walking range.
   f.tops.quad(f.v(px-.012,y-1.08,z),f.v(px+.014,y-1.08,z),f.v(px+.014,y-.093,z),f.v(px-.012,y-.093,z),0xbba786,1,1,f.i)
  }
 }
 const face=setAxis(s,0,0,PI),east=setAxis(s,0,0,-PI*.5),west=setAxis(s,0,0,PI*.5);
 for(let j=0;j<4;j++){
  const y=plaza+5.53*j;
  ribs(face,-13.9,36.664,19.42,y);ribs(east,21.58,23.635,30.09,y);
  ribs(west,-21.58,-4.165,30.09,y);
  ribs(face,48.35,25.517,41.4,y);
  if(j>0)ribs(face,11.29,9.52,29.22,y)
 }
 for(let j=0;j<3;j++){
  const y=plaza+5.53*j;
  ribs(face,-26.1,24.213,14.13,y);ribs(east,10.1,33.19,28.16,y);
  if(j===2)continue;
  for(let f=0;f<14;f++){
   const v=y+.293+f*.303;
   s.box(27.42,v,-23.813,9.92,.164,.146,f%2?0xc8b699:0xccbba1);
   s.box(32.831,v,-10.12,.147,.162,25.82,0xc8b79f)
  }
 }
 // The lower road passes beneath the screened projection of the east wing.
 for(let i=0;i<12;i++){
  let d=-22.24+i*2.04;
  s.post(31.16,-12.456,d,.096,1.31,0x8d8677);
  s.box(31.16,-11.88,d,.18,.1,.18,0xf7e6af);
  if(i%2===0)s.box(27.49,plaza-1.151,d,2.23,.079,.118,0xfff3c3)
 }
 const crest=setAxis(s,44.57,12.02,PI);
 crest.box(0,5.91,1.228,5.05,4.66,.56,0xcbbda8);
 for(const [j,name] of ['YUSOF','ISHAK','HOUSE'].entries())crest.sign(name,0,7.1-j*1.17,1.547,3.85,1.32,'#faf5e6');
 // Dual balustrades run continuously into the six vaulted bays.
 for(let i of [-1,1]){
  const x=axis+i*6.18;
  brace(s,[x,plaza+.961,-30.35],[x,bottom+.974,-38.72],.052,lead,8);
  brace(s,[x,plaza+.49,-30.35],[x,bottom+.51,-38.72],.029,lead);
  for(let k=0;k<=12;k++){
   const h=lerp(plaza,bottom,k/12);
   s.post(x,h+.391,-30.35-8.37*k/12,.043,1.14,lead)
  }
  const u=axis+i*6.586;
  for(let j=0;j<26;j++){
   const h=lerp(plaza,bottom,j/26);
   s.box(u,h-.054,-30.51-j*.314,.41,.729,.323,cream)
  }
  for(let j=0;j<8;j++){
   const a=axis+i*(6.98+j*1.158);
   SlopeGarden.tuft(s,a,plaza+.71,-29.804,1.83,1.17,j%3?0:2)
  }
 }
 // Garden beds either side of the ground approach, kept clear of the stair.
 const stone=0xc7bbb0,ground=(x,z)=>height(...s.pt(x,z))-s.base;
 function paint(x,z,a,b,offset,col){
  const p=(u,v)=>s.v(u,ground(u,v)+offset,v);
  s.tops.quad(p(x,z),p(a,z),p(a,b),p(x,b),col,1,1,s.i)
 }
 for(let j=0;j<34;j++){
  const z=-38.49-j*.77,w=lerp(5.73,1.57,clamp((j-1)/12,0,1));
  for(let i=-5;i<5;i++)paint(axis+i*w/5,z,axis+(i+1)*w/5,z-.768,.045,(i+j)%3===0?0xc5bbae:0xcac1b4);
  if(j>13)for(let d of [-1,1])paint(axis+w*d,z,axis+(w+.18)*d,z-.78,.055,0x9c8b7a)
 }
 SlopeGarden.bed(s,-18.11,-39.84,-15.8,-56.52,1.14,1.26,0);
 SlopeGarden.bed(s,-4.41,-34.87,-8.7,-47.61,1.25,1.4,0);
 SlopeGarden.bed(s,7.6,-48.1,14.6,-49.37,2.43,1.42,2);
 // Bronze letters and the address are on a low, pale ashlar wall.
 const mx=18.2,mz=-58.23,h=ground(mx,mz)+.204,marker=setAxis(s,mx,mz,PI+.187);
 marker.box(0,h-.14,0,8.52,2.14,.73,0xeee8dd);
 marker.box(0,h+.993,-.113,8.48,.194,.47,stone);
 for(let j=-6;j<=6;j++)marker.box(j*.651,h+.984,-.109,.611,.232,.523,0xe7e0cc);
 marker.box(0,h+.466,.368,8.13,1.089,.136,0xf1ede4);
 marker.sign('NUS',-3.119,h+.525,.462,1.17,.553,'#7f5932');
 marker.sign('YUSOF ISHAK HOUSE',.674,h+.62,.465,6.11,.671,'#93673c');
 marker.sign('31 LOWER KENT RIDGE ROAD, SINGAPORE 119078',.65,h+.195,.462,6.05,.266,'#7d5a41');
 marker.box(-2.496,h+.51,.444,.016,.702,.03,0xac9779);
 for(let j=0;j<24;j++){
  const x=j*.389-4.42,z=j%2?1:-.69;
  SlopeGarden.tuft(marker,x,ground(mx-x,mz-z)-.13,z,1.16,z>0?.43:1.66,1+j%2)
 }
 SlopeGarden.bed(s,10.86,-54.98,22.06,-55.88,2.99,1.52,0);
 SlopeGarden.bed(s,15.16,-55.81,20.4,-54.06,1,1.82,2);
 for(let i=0;i<3;i++){
  const x=12.1+i*5.11,z=-41.21,h=ground(x,z);
  s.post(x,h+2.3,z,.075,4.62,lead);
  s.post(x,h+4.48,z,.356,.182,lead);s.post(x,h+4.34,z,.274,.13,0xfffbda)
 }
}
