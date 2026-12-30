'use strict';
function classWalk(x,z){
 if(D.k!=='seu')return false;
 // Keep the axis of the research court and its door canopy free.
 if(Math.abs(x-99)<10.7&&z>1646&&z<1718)return true;
 // Replace only the oversized legacy crowns at the physics, chemistry
 // and materials entrances with smaller trees beside the same paths.
 if(x===219&&z===415||x===227&&z===418||x===229.3&&z===410.1||
    x===227&&z===429||x===243&&z===432||x===69&&z===-252||
    x===-72&&z===-249||x===-88&&z===-239||x===57&&z===-253)return true;
 // Keep the new south approach to the engineering hall open.
 if(x===-336&&z===418||x===-337&&z===426||x===-347&&z===422)return true;
 // The former generic tree was on the approach to the east doors.
 if(Math.abs(x+645)<2.3&&Math.abs(z-447)<3.1)return true;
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
 c.fillStyle='#849557';
 for(let [x,w] of [[-13.84,32.228],[34.744,33.837]]){
  c.fillRect(x,33,w,22.7);c.fillStyle='#b0b4a9';c.fillRect(x,55.63,w,.34);c.fillStyle='#849557'
 }
 c.restore()
}
function jizhongHall(s){
 Object.assign(s.b,{sourceLabel:'纪忠楼 · 东南大学教育基金会',sourceUrl:'https://seuef.seu.edu.cn/1010/list.htm'});
 const ivory=0xe3e2df,grey=0x8d8c8b,cap=0xd1d1cd,rail=0x454d52,frame=0x495862;
 // Set back the west wall to leave space for the open galleries. Rooms and
 // the two light wells retain the footprint and extent of the mapped plan.
 const part=(x,z,w,d,levels,h,street=false)=>{
  const t=setAxis(s,x,z),dy=h/levels;
  t.block(0,0,w,d,-2.21,2.229,0,grey,null);
  t.block(0,0,w,d,.012,h-.012,levels,0xdce3e7,0x8a918e,2);
  for(let k=0;k<4;k++){
   if(k===0&&street)continue;
   const f=setAxis(t,0,0,k*PI/2),W=k%2?d:w,Z=(k%2?w:d)/2;
   const count=Math.max(2,Math.round(W/4.47));
   const wall=(x,y,u,v,c=ivory,e=.46,o=.142)=>f.f.box(...f.v(x,y,Z+o),u,v,e,c,-f.angle);
   wall(0,dy*.109,W+.43,dy*.313,grey);
   for(let j=0;j<=count;j++){
    const x=W*(j/count-.5);
    wall(x,(h-dy)/2,W/count*.263,h-dy+.24);
    wall(x,h-dy/2,.69,dy,cap,.57);
    if(j===count)continue;
    wall(x+W/count*.5,h*.493,.067,h-.1,frame,.164,.101)
   }
   for(let n=1;n<levels;n++){
    let y=n*dy;
    wall(0,y+.19,W+.19,n===levels-1?1.35:1.42,n===1?grey:ivory,.32,.081);
    wall(0,y-.41,W+.44,.138,n===1?grey:cap,.72);
    wall(0,y+dy*.665,W,.084,frame,.11,.084)
   }
  }
  t.box(0,h-.246,0,w+2.11,.478,d+2.13,cap);
  t.box(0,h+.031,0,w+2.284,.201,d+2.27,ivory);
  t.box(0,h+.204,0,w+2.135,.172,d+2.15,grey);
  t.box(0,h+.33,0,w-2.45,.28,d-2.6,0x929792);
  for(let i=-1;i<=1;i++)roofUnit(t,w*.24*i,0,h+.478)
 };
 part(27.97,-13.17,81.99,25.75,5,20.18);
 part(27.57,23.44,82.24,13.66,5,20.18,true);
 part(-67.1,13.58,60.23,20.85,4,17.72);
 part(-52.1,-20.51,30.16,47.57,4,17.77);
 for(let x of [-6.6,26.46,61.63])part(x,8.24,x===26.46?9.46:x<0?12.11:14.25,16.89,4,17.75);
 part(78.19,2.42,18.9,22.95,3,13.99);
 const hall=setAxis(s,78.1,2.48,-PI/2);
 hall.box(0,6.45,9.22,12.45,13.31,1.62,0x4a6372);
 hall.box(0,4.65,12.34,15.84,.48,5.86,ivory);
 lobby(hall,0,10.12,.08,8.62,4);
 lobby(s,-63,24.61,.17,7,3,ivory);
 // Open balustrades run along the west return and across both bridge decks.
 const fence=(t,x,y,z,w)=>{
  const count=Math.ceil(w/1.32);
  for(let k=0;k<=count;k++)t.f.box(...t.v(x+w*(k/count-.5),y+.489,z),.067,1.03,.068,rail,-t.angle);
  for(let k=1;k<=5;k++)t.f.box(...t.v(x,y+k*.252,z),w+.04,k===4?.079:.038,.058,rail,-t.angle)
 };
 const gallery=setAxis(s,-13.53,.78,PI/2);
 for(let i=0;i<=11;i++){
  const x=(i-5.5)*4.794;
  gallery.box(x,9.08,1.583,.514,21.432,.542,ivory)
 }
 for(let l=1;l<=5;l++){
  const y=4.036*l;
  gallery.box(0,y-.347,1.075,53.51,.692,l===5?3.944:2.042,ivory);
  if(l<5)fence(gallery,0,y,1.96,53.16);
  else gallery.box(0,y+.242,1.014,53.61,.137,4.013,grey)
 }
 // Keep the pedestrian route at x=-26 unobstructed on the ground floor.
 for(let l=1;l<=2;l++){
  const y=4.036*l;
  deckSlab(s,-26.26,10.05,22.19,4.11,y,.739,ivory);
  for(let side of [-1,1])fence(s,-26.26,y,10.05+side*1.969,22.14)
 }
 for(const x of [-35.928,-31.813,-20.434,-16.419]){
  for(const z of [8.326,11.774])s.box(x,3.303,z,.532,9.25,.524,cap)
 }
 // The street facade has a dark plinth, three storeys of recessed windows
 // and a continuous band of glass just below the projecting roof.
 const front=30.27,H=20.18,dy=H/5;
 const wall=(x,y,w,h,c=ivory,d=.679,off=.282)=>s.f.box(...s.v(x,y,front+off),w,h,d,c,-s.angle);
 const stair=(x,w,z,lo,hi,lights)=>{
  const t=setAxis(s,x,z);
  t.block(0,0,w,1.19,lo,hi-lo,lights,0xe6f2fb,cap,2);
  for(let j=0;j<lights;j++){
   const Y=(hi-lo)/lights;
   t.f.box(...t.v(0,lo+Y*(j+.5),.623),w-.041,Y-.035,.058,j%4===0?0x788d9b:0x8198a9,-t.angle)
  }
  for(let j=0;j<=lights;j++){
   const y=lerp(lo,hi,j/lights);
   t.box(0,y,.645,w+.032,.106,.154,frame);
   if(j<lights)t.box(0,y+.244,.684,w-.012,.146,.066,0x859ba9)
  }
  for(const q of [-1,1])t.box(q*(w*.5-.04),(hi+lo)*.5,.67,.12,hi-lo,.17,frame)
 };
 for(const [a,b,count] of [[-9.58,22.61,8],[30.29,65.347,9]]){
  const w=(b-a)/count,mid=(a+b)/2;
  wall(mid,.56,b-a,1.134,grey);
  for(let j=0;j<=count;j++){
   const x=a+w*j;
   wall(x,2.128,w*.292,4.577,grey,.871,.349);
   wall(x,10.371,w*.336,12.033,ivory,.896,.364);
   wall(x,18.204,.784,2.813,cap,.782,.377);
   wall(x,18.55,.182,2.605,0xc3c2be,.237,.781);
   if(j===count)continue;
   // Two heavy masonry cheeks with a fine metal reveal. A single high
   // transom divides the four clear lights inside each recessed opening.
   const u=x+w/2;
   for(let k=0;k<4;k++){
    const y=k*dy,L=y+1.065,T=y+3.524;
    const glass=(k*7+j*13)%4;
    wall(u,(L+T)/2,w*.668,T-L,[0x6d8090,0x577084,0x647d8c,0x536879][glass],.119,.104);
    for(let m=-2;m<=2;m++)wall(u+w*.158*m,(L+T)/2,.073,T-L,frame,.153,.201);
    wall(u,y+2.883,w*.658,.092,rail,.123,.23);
    wall(u,T-.018,w*.664,.139,0x333c43,.368,.301);
    wall(u,L-.025,w*.721,.116,cap,.681,.449);
    for(let q of [-1,1]){
     wall(u+q*w*.333,(L+T)/2,.083,T-L,0xb8b9b6,.714,.492);
     if(quality)wall(u+q*w*.268,y+3.213,.043,.57,0x92999b,.101,.269)
    }
   }
   wall(u,18.367,w-.597,2.195,0x485965,.221,.203);
   for(let q of [-1,0,1])wall(u+q*w*.208,18.391,.086,2.164,frame,.177,.36);
   wall(u,18.998,w-.65,.077,rail,.122,.417)
  }
  for(let k=1;k<=4;k++){
   const y=dy*k;
   wall(mid,y+.279,b-a,1.552,k===1?grey:ivory,.637,.296);
   wall(mid,y-.459,b-a,.131,k===1?rail:cap,.832,.343);
   if(k===1||k===4)wall(mid,y+.081,b-a+.85,.307,k===1?grey:cap,1.092,.448)
  }
  wall(mid,19.427,b-a,.241,frame,.325,.114);
  wall(mid,19.703,b-a+.94,.214,0x949598,2.091,.683);
  wall(mid,20.109,b-a+1.022,.146,ivory,2.716,.668)
 }

 s.box(-12.732,8.15,28.904,5.774,17.857,3.99,ivory);
 s.box(-12.732,.456,29.104,5.821,1.381,3.721,grey);
 for(let j=0;j<=5;j++)wall(-12.829,1.212+j*2.59,5.857,.029,0xc4c3be,.052,.654);
 wall(-12.816,19.709,6.886,.215,0x9a9b9a,2.403,.771);
 s.block(-12.62,28.847,5.764,3.469,16.999,2.845,1,0xbac8d4,cap,2);
 for(let j=0;j<5;j++)wall(-14.957+j*1.146,18.359,.107,2.613,frame,.136,.371);
 wall(-12.536,19.327,5.943,.13,frame,.157,.381);
 s.box(-12.371,19.96,28.548,6.41,.782,6.176,ivory);
 s.box(-12.371,20.181,28.547,6.456,.184,6.209,grey);
 stair(-10.947,1.599,30.431,1.102,16.763,10);
 for(let k=0;k<3;k++){
  const y=13.638-k*1.993,x=-13.724;
  s.box(x,y,30.969,1.048,1.086,.151,0x745046);
  s.sign('纪忠楼'[k],x,y,31.061,.978,1.104,'#f5d99c')
 }
 s.box(67.08,8.369,30.234,3.292,17.51,1.212,ivory);
 s.box(67.08,1.325,30.254,3.344,5.441,1.233,grey);
 stair(26.44,5.976,31.539,4.498,20.749,12);
 for(const q of [-1,1]){
  s.box(26.44+q*3.359,12.511,31.123,1.553,16.801,2.152,ivory);
  s.box(26.44+q*3.754,1.788,31.356,.812,4.877,1.212,grey)
 }
 s.box(26.44,20.831,31.382,9.78,.563,4.559,cap);
 s.box(26.44,21.127,31.382,9.982,.152,4.605,ivory);
 const y=height(...s.pt(26.44,34.31))-s.base+.433;
 lobby(s,26.44,30.537,y,7.138,4,rail,0x466676,3.303);
 s.box(26.44,4.141,32.191,11.181,.308,4.488,rail);
 s.box(26.44,4.315,32.192,11.212,.134,4.504,cap);
 deckSlab(s,26.44,31.999,11.583,3.39,y,.893,stone);
 s.stairs(26.44,33.852,11.561,y,3,.395,2.143);
 // Long narrow foundation bed and varied tree setbacks leave the front
 // stair and the open corner leading to the western gallery accessible.
 for(const [x,w] of [[-1.77,23.42],[14.345,7.37],[40.835,13.477],[57.701,17.332]]){
  const z=37.359;
  const edge=height(...s.pt(x,z))-s.base;
  planter(s,x,edge-.117,z,w,.994,.251,0x86857e,0x526f37,Math.floor(w*2.7));
  for(let j=0;j<Math.ceil(w/.744);j++){
   const X=x-w/2+.327+j*.744,H=.355+.057*Math.cos(4.32*j);
   s.f.box(...s.v(X,edge+.136+H*.5,z),.812,H,.998,j%3?0x567437:0x496530,-s.angle+.097*Math.cos(j*2))
  }
 }
 for(let [x,z,r] of [[-7.4,34.23,79],[1.957,35.465,63],[11.63,34.154,75],[38.296,34.568,54],[46.795,34.511,63],[53.854,35.437,48],[60.441,34.18,56]])
  planted.push([...s.pt(x,z),r,1])
}
