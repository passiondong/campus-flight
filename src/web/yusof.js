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
   site.box(a,floor+count*2.765,.24,.164,count*5.53,1.114,0xe4d2af);
   for(let k=0;k<count;k++){
    const y=floor+(k+1)*5.53-.84;
    // Fan-shaped deep fin meeting each balcony soffit.
    const p=[[.738,-1.72],[.88,-1.099],[1.112,-.663],[1.372,-.299],[1.372,-.204],[.738,-.204]];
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
 const places=new RoomKit(s,'YIH · Commons',29,true);
 commonsStair(s,t,axis,plaza,mid,places);
 deckSlab(s,-11.57,9.71,16.44,10.93,mid,6.4,cream);
 for(let j=0;j<5;j++)for(let i of [-1,1])commonTable(s,axis+i*7.78,-25+j*3.62,plaza,seat,0,4);
 bistroChairs(seat);
 for(const [x,y,z,,,,,rot] of seat){
  const px=x-s.x,pz=z-s.z;
  places.action(px*s.c+pz*s.s,plaza,pz*s.c-px*s.s,1.17,'廊下餐桌 · 入座',()=>Venues.sit(new V(x,y+1.205,z),-rot))
 }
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

// The refurbished YIH stair between the lower plaza and the upper walk.
// A grey walking strip changes width where the white terraces turn into
// sitting steps. Perforations in the baffles share one repeating texture.
function commonsStair(s,t,axis,plaza,mid,places){
 const shell=0xf5efde,edge=0xe2dcca,rim=0x968f7d;
 const trim=(x,y,z,w,h,d,col,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,col,-s.angle-a);
 const bar=(x,y,z,w,h,d,col)=>t.f.box(...t.v(x,y,z),w,h,d,col,-t.angle);
 const riser=(mid-plaza)/32;
 recordStairs(t,0,-4.14,9.25,mid,32,.307,0,plaza);
 // Indirect light from the vault is baked on the stair finish. The
 // stepped seat front and its coping meet without coplanar surfaces.
 const finish=new Batch();
 function tile(x,y,z,w,d,h,col,front){
  const a=x-.5*w,b=x+.5*w,p=z+d/2,q=z-d/2;
  finish.quad(t.v(a,y,p),t.v(b,y,p),t.v(b,y,q),t.v(a,y,q),col,Math.max(1,w/1.68),.268);
  finish.quad(t.v(a,y-h,p),t.v(b,y-h,p),t.v(b,y,p),t.v(a,y,p),front,Math.max(1,w/1.68),.267)
 }
 for(let j=0;j<32;j++){
  const v=mid-j*riser,z=-4.14+j*.307,k=Math.floor(j/4);
  const w=[2.41,2.46,2.68,2.77,2.895,3.05,3.462,3.812][k];
  const u=[-.31,-.145,.123,.364,.519,.647,.894,1.051][k];
  t.box(0,(v-5)/2,z,9.24,v+5,.311,0xeae3d4);
  tile(u,v+.024,z+.033,w+.012,.336,.219,j%2?0xccc9be:0xc1beb6,j%2?0xaaa598:0xa39f92);
  if(j%2===0)for(let f of [-1,1]){
   const x0=u+f*(w/2+.014),x1=f*4.597;
   const span=Math.abs(x0-x1);
   tile((x0+x1)*.5,v+.031,z+.203,span,.694,.399,0xfffcf1,0xe2d9c7);
   bar(f*4.497,v+.066,z+.156,.158,.194,.135,0x554b41);
   bar(f*4.497,v+.076,z+.224,.119,.09,.012,0xf4e5be);
   if(j%6===2&&span>1.11){
    const a=(x0+x1)*.5;
    places.action(axis-a,v-.24,-z-.598,1.16,'天窗下的台阶 · 坐下',()=>Venues.sit(places.v(axis-a,v+.849,-z-.408),s.angle,true))
   }
  }
 }
 const fleck=canvas(128);fleck.fillStyle='#fcfcfa';fleck.fillRect(0,0,128,128);
 for(let j=0;j<3527;j++){
  fleck.fillStyle=j%3?'#64513424':'#faf7e2';
  fleck.fillRect(64+64*Math.sin(j*9.136),64+64*Math.cos(j*7.526),1+j%2,1+j%3)
 }
 const surface=finish.build(new T.MeshBasicMaterial({side:T.DoubleSide,map:texture(fleck,true),vertexColors:true}),false,false);
 surface.name='YIH · stair finish';
 for(let f of [-1,1]){
  const x=4.578*f;
  // Stone cheek walls and garden returns. Foliage is a single static
  // set of folded leaves, kept away from the actual walked surface.
  for(let j=0;j<8;j++){
   const h=mid-4*j*riser,z=-3.686+j*1.228;
   const y=h-.311;
   t.box(x,y+.357,z,.235,1.329,1.244,shell);
   bar(x,y+.902,z,.281,.092,1.251,0xfaf8ef);
   bar(x,y+.989,z,.063,.051,1.258,rim);
   t.box(f*5.43,y-.296,z,1.584,1.841,1.261,edge);
   bar(f*5.429,y+.621,z,1.484,.086,1.21,0x534735);
   for(let k=0;k<15;k++){
    const a=k*2.39996,b=a+j*1.724,dx=Math.cos(a),dz=Math.sin(a);
    const u=f*5.393+.333*Math.cos(b),v=z+.344*Math.sin(b);
    const p=t.v(u,y+.64,v),tip=t.v(u+.591*dx,y+1.651+.477*Math.cos(b*2.439),v+.653*dz);
    const c=[0x326340,0x577c3b,0x406139,0x709741,0x355831][k%5];
    for(let sign of [-1,1]){
     const q=t.v(u+.302*dx+.15*sign*dz,y+1.314+.231*Math.cos(b*2.439),v+.315*dz-.14*sign*dx);
     t.tops.tri(p,q,tip,c,undefined,s.i)
    }
   }
  }
  for(let z of [-6.47,1.52])s.post(axis+7.932*f,.566,z,.419,10.14,shell);
  trim(axis+f*7.96,.892,2.012,.344,8.592,14.682,0xece7db);
  trim(axis+f*6.711,4.112,2.712,2.883,.736,14.314,shell);
  for(let j=0;j<6;j++)trim(axis+5.308*f,4.618+j*.145,2.814,.042,.036,14.22,0xc4c1b5)
 }
 // High screen and slender upper gallery, with the sky visible above.
 for(let x of [-18.7,-15.064,-11.359,-7.654,-4]){
  trim(x,5.937,8.254,.085,1.044,.084,0xb2b3aa);
  trim(x,5.143,8.035,.121,.192,.152,0xefdcb8)
 }
 for(let j=0;j<6;j++)trim(axis,5.612+j*.152,8.212,15.93,.049,.046,0xafb3b2);
 trim(axis,4.897,8.543,16.317,1.343,1.805,shell);
 trim(axis,4.181,8.318,16.561,.12,1.733,0xc2b6a2);
 // Vaulted light wells over the stair, repeating the six lower canopies.
 const canopy=new Batch(),c=canvas(128);
 c.fillStyle='#fffdf6';c.fillRect(0,0,128,128);
 c.fillStyle='#b4b6b1';
 for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  c.beginPath();c.arc((i+.3+.45*(j%2))*128/12,(j+.42)*128/12,2.628,0,tau);c.fill()
 }
 for(let i=0;i<5;i++){
  const z=-8.412+3.294*i;
  const at=(x,j)=>s.v(x,4.676+.833*Math.sin(PI*j/12),z+3.294*j/12);
  for(let j=0;j<12;j++){
   const color=[0xd4d1ca,0xe5e2da,0xefece6,0xf7f5ef,0xfffdf7,0xf8f6f1][Math.min(j,11-j)];
   canopy.quad(at(axis-7.938,j),at(axis+7.938,j),at(axis+7.938,j+1),at(axis-7.938,j+1),color,14,1)
  }
  trim(axis,4.682,z,16.132,.181,.162,0xf6f3ea)
 }
 for(let x of [-16.578,-11.35,-6.118])trim(x,4.607,-.169,.141,.147,16.576,shell);
 const shellMesh=canopy.build(new T.MeshBasicMaterial({map:texture(c,true),side:T.DoubleSide,vertexColors:true}),false,false);
 shellMesh.name='YIH · clerestory';
 const fans=[];
 for(let z of [-2.39,3.784]){
  const x=axis-.021;
  s.post(x,4.34,z,.054,1.121,0xa49e8c);
  s.post(x,3.841,z,.26,.219,0xc4c1ba);
  const blades=new Batch();
  for(let i=0;i<7;i++){
   const a=tau*i/7;
   const v=(d,w,h)=>[d*Math.cos(a)-w*Math.sin(a),h,w*Math.cos(a)+d*Math.sin(a)];
   blades.quad(v(.152,-.127,0),v(2.43,-.012,.033),v(2.432,.142,.088),v(.14,.097,.027),0x9d9e99)
  }
  const o=blades.build(new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),false,false);
  o.userData.staticBatch=false;o.name='YIH · ceiling fan';o.position.set(...s.v(x,3.745,z));fans.push(o)
 }
 const origin=s.v(axis,.16,-.318);
 world.userData.commonsFans=p=>{
  const near=(p.x-origin[0])**2+(p.z-origin[2])**2<44**2&&p.y<origin[1]+8.92;
  shellMesh.visible=near;surface.visible=near;
  if(near){
   shellMesh.material.color.setHex(lights==='night'?0xc1b292:lights==='gold'?0xffe1af:0xffffff);
   surface.material.color.setHex(lights==='night'?0xb3a389:lights==='gold'?0xffe0b5:0xffffff)
  }
  for(const o of fans){o.visible=near;if(near)o.rotation.y=phase.value*.893}
 }
}

// Architectural cues from the 2025 refurbishment. Placement of the new
// marker, railings, window grilles and planting is estimated in site axes.
function yihEntrance(s,axis,plaza,bottom){
 const shell=0xf2e9d6,putty=0xd5b998,cream=0xeee5d5,lead=0x5d5c52;
 function ribs(f,x,z,w,y){
  const n=Math.round(w/.367);
  for(let i=0;i<n;i++){
   const px=x-w*.5+(i+.5)*w/n;
   // The expansion joints read as grooves only at walking range.
   f.tops.quad(f.v(px-.009,y-1.08,z),f.v(px+.012,y-1.08,z),f.v(px+.012,y-.093,z),f.v(px-.012,y-.093,z),0xbba786,1,1,f.i)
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
 // Lower Kent Ridge Road. The service passage turns under the projecting
 // wing. Keep supports and the shaded door at the edge of the carriageway.
 const f=(x,y,z,w,h,d,c,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a);
 const g=ground(12,-33);
 const bronze=0x6d6556;
 for(let i=0;i<5;i++){
  const x=8.209+i*2.732;
  const base=ground(x,-32.4)-.21,hi=-6.137;
  s.block(x,-31.587,2.647,.414,base,hi-base,1,0xc3d4d0,0x968d78,2);
  f(x+1.338,(base+hi)*.5,-31.82,.102,hi-base,.141,bronze);
  f(x,(base+hi)*.5,-31.834,.058,hi-base,.106,0x688084);
  f(x,base+1.032,-31.87,2.699,.056,.085,0xb8c7bf);
  f(x,hi-.917,-31.876,2.695,.108,.147,bronze)
 }
 f(14.018,-6.074,-31.882,15.473,.29,.76,0x5f5546);
 f(14.018,-5.871,-32.074,15.565,.165,.642,shell);
 for(let j=0;j<9;j++){
  const z=-30.61+j*2.416;
  f(22.329,g+2.748,z,.429,5.786,.154,0xb5a386);
  f(24.481,plaza-1.457,z,.111,.086,2.02,0xf7f1d9);
  f(22.673,g+.115,z,.639,.216,2.4,0x978979)
 }
 // Strong fascia shadow at the slab edge, and a deep window transom.
 for(let i=0;i<3;i++){
  const y=plaza+5.53*i;
  f(13.9,y+.117,-35.584,17.37,.168,.328,0x767b71);
  f(13.9,y+2.97,-35.743,17.346,.084,.154,0xb3a585);
  f(13.9,y+4.129,-36.451,19.284,.203,.267,0xa0947c);
  f(23.174,y+4.291,-29.613,.291,.154,13.842,0x9d927f);
  for(let k=0;k<13;k++){
   const x=5.938+k*1.326;
   f(x,y+2.683,-36.262,.089,3.75,.243,0xfff3d9);
   if(k%3===0)f(x+.461,y+2.977,-35.613,.055,2.75,.119,0x534b41)
  }
  for(let j=0;j<6;j++)f(13.914,y+4.734+j*.124,-36.699,19.388,.026,.058,0xddd3bf)
 }
 for(let i=0;i<9;i++){
  const z=-16.7+1.5*i;
  f(32.93,-1.686,z,.363,5.244,.091,0xb79d78)
 }
 SlopeGarden.bed(s,-.891,-36.148,5.92,-40.351,1.844,1.55,1);
 SlopeGarden.bed(s,-.69,-39.364,4.813,-42.437,1.266,1.164,2);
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
 // Tapered retaining bed follows the uphill path, on the garden side.
 const lip=z=>11.06+.33*(z+48);
 for(let j=0;j<10;j++){
  const z=-48.71+j*1.152,x=lip(z),y=ground(x,z);
  f(x,y+.278,z,.34,.917,1.229,0xb8a88c,1.25-PI/2);
  f(x,y+.758,z,.408,.092,1.19,cream,1.25-PI/2);
  SlopeGarden.tuft(s,x-.868,y+.23,z,2.23,1.653+.322*Math.cos(j),j%3?1:0)
 }
 SlopeGarden.bed(s,7.113,-46.31,10.295,-38.19,4.462,2.21,0);
 SlopeGarden.bed(s,6.682,-41.83,11.081,-39.532,2.45,1.728,1);
 RainTree.stand(s,[[6.541,-46.19,13.084,6.528,1,ground(6.541,-46.19),.168],
  [33.251,-54.431,12.337,6.034,-1,ground(33.251,-54.431),.893]]);
 // Thin lips read in shade under the projecting horizontal screens.
 for(let j=0;j<3;j++){
  const y=plaza+5.53*j;
  f(26.116,y-1.028,-24.211,14.146,.112,.248,0xbda98c);
  f(26.116,y-.079,-24.263,14.146,.152,.139,0xfff6df);
  for(let x of [24.129,27.515,30.901])if(j<2)f(x,y+2.225,-23.937,.072,4.429,.131,0xe7d9bd)
 }
 s.post(32.29,-9.79,-23.316,.426,8.566,putty);
 f(32.292,-5.688,-23.322,1.443,.391,1.457,cream);
 for(let i=0;i<6;i++){
  const x=7.762+i*2.482;
  f(x,-5.507,-34.21,.169,.051,2.84,0xbfa888);
  f(x,-5.535,-34.21,.103,.049,2.728,0xfff5d6)
 }
 for(let [x,z]of [[14.217,-40.98],[19.076,-39.436],[22.03,-41.89]]){
  const y=ground(x,z);
  s.post(x,y+.467,z,.108,1.048,lead);
  s.post(x,y+.918,z,.123,.171,0xffedbe);
  s.post(x,y+1.07,z,.133,.131,lead)
 }
}
