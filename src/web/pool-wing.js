'use strict';
// Public rooms of the western two-bay wing. The changing-room and plant doors
// are scenery. A separate public corridor connects the visitor galleries.
function makeWestWing(r){
 const low=.42,high=4.89,navy=0x234c63,blue=0x347c91,
  ash=0xc69465,white=0xf2f0e9,concrete=0xc6c9cc,steel=0x515c66;
 const bar=0x307673;
 const stairX=-35.32,w=3.08,a=4.27,b=12.59,n=26;
 const s=r.site;
 const highFloor=(l,u,v,z)=>r.deck((l+u)*.5,(v+z)*.5,u-l,z-v,high,.33,0xd1c8b8);
 highFloor(-43.01,-18.48,-15.18,a);
 highFloor(-43.01,-18.48,b,15.18);
 highFloor(-43.01,stairX-w*.5,a,b);
 highFloor(stairX+w*.5,-18.48,a,b);
 // A continuous collider underneath the individual stone treads prevents bobbing.
 r.hit(stairX,low-.1,(a+b)*.5,w,high+.1-low,b-a,(x,z)=>{
  const v=(z-s.z)*s.c-(x-s.x)*s.s;
  return s.base+lerp(low,high,clamp((v-a)/(b-a),0,1))
 });
 for(let i=0;i<n;i++){
  const y=lerp(low,high,(i+1)/n),z=lerp(a,b,(i+.5)/n),run=(b-a)/n;
  r.box(stairX,y-.142,z,w,.284,run+.007,concrete);
  r.box(stairX,y-.016,z-run*.5+.023,w,.046,.066,0x666e6e);
  for(let t of [-1,1]){
   if(i%2)r.round(stairX+t*1.451,y+.435,z,.026,.904,steel);
   r.lamp(stairX+t*1.44,y-.078,z-run*.5-.008,.104,.045,.02,0xf7deba)
  }
 }
 for(const side of [-1,1]){
  const x=stairX+1.45*side;
  r.beam([x,low+1.014,a],[x,high+.95,b],.049,ash,'round');
  r.hit(x,low,(a+b)*.5,.154,high+1,b-a);
  const q=x+side*.115;
  r.beam([q,high+.99,a],[q,high+.99,b],.039,steel,'round');
  r.part('glass',q,high+.479,(a+b)*.5,.045,.95,b-a,0xaecddd);
  for(let j=0;j<8;j++)r.round(q,high+.511,lerp(a,b,j/7),.027,.953,steel)
 }
 r.metal(stairX,high+.968,a,w,.079,.068,steel);
 r.part('glass',stairX,high+.476,a,w,.956,.047,0xb3cbd2);
 r.hit(stairX,high,a,w,1.01,.13);
 for(let j=-1;j<=1;j++)r.round(stairX+1.45*j,high+.493,a,.031,.982,steel);
 const upstairs=r.label('↑  二楼看台   /   教室',stairX,4.219,4.218,3.14,.55,PI,'#f9efda','#1f495c','GALLERY     ·     CLASSROOM');
 r.clearSigns=[upstairs];
 // Concrete partition at the head of the swimming lanes, louvres around the upper gallery.
 r.sideDoor(-18.51,low,0,3.47,2.782,1,'泳池大厅','POOL  HALL');
 for(let sign of [-1,1]){
  r.wall(-18.51,sign*10.775,.29,15.68,low,4.256,0xb0b8bc);
  const plane=sign*4.46;
  if(sign<0)r.wall(-30.875,plane,24.196,.23,low,4.06,0xe1e4e2);
  else{
   r.wall(-39.927,plane,6.094,.23,low,4.06,0xd0dcde);
   r.wall(-26.102,plane,15.334,.23,low,4.06,0xd0dcde)
  }
  // The non-public rooms can be seen from outside only as frosted window bands.
  const direction=sign>0?PI:0;
  for(const [i,x] of [-40.62,-29.97,-22.54].entries()){
   const z=sign*4.301;
   r.box(x,1.631,z,1.846,2.422,.116,navy);
   for(let t of [-1,1]){
    r.wood(x+t*.451,1.597,z-sign*.061,.88,2.32,.053,0xb79473);
    r.metal(x+t*.104,1.548,z-sign*.103,.041,.506,.096,0xcdc9b2);
    r.box(x+t*.48,2.038,z-sign*.089,.112,.621,.021,0x9bb7c0)
   }
   const text=[sign<0?'值班室':'办公室',sign<0?'北区更衣室':'南区更衣室',sign<0?'器材间':'医务室'][i];
   r.label(text,x,3.205,z-sign*.121,1.606,.427,direction,'#f5f5e9','#315966');
   r.shade(x,low,z,1.9,.17,.34)
  }
  r.wood(-24,low+.413,sign*4.306,10.719,.596,.082,ash);
  const back=sign*15.77;
  r.wall(-30.8,back,24.52,.21,low,4.192,0xb7bcbe);
  r.wall(-30.799,sign*15,24.14,.18,high,1.29,concrete);
  for(let i=0;i<11;i++){
   const X=-41.8+i*2.26;
   r.box(X,high+1.771,15.13*sign,.086,3.33,.17,steel);
   r.part('glass',X+.967,high+1.47,15.13*sign,2.07,1.83,.047,0x9db7bf)
  }
  r.hit(-30.753,high,sign*14.954,24.46,1.08,.326)
 }
 r.box(-18.51,4.439,0,.37,.44,5.94,0x9da4aa);
 r.box(-18.51,5.018,0,.496,.334,31.23,steel);
 r.hit(-18.551,high,0,.234,5.913,30.54);
 for(let i=-18;i<=18;i++){
  const z=i*.83,top=.31+10.54*Math.sqrt(1-(z/20)**2),h=top-5.057;
  if(i%3===0)r.box(-18.46,top-h/2,z,.15,h,.074,0x586873);
  else r.box(-18.46,top-.21,z,.131,.42,.042,0x586873);
  r.part('glass',-18.47,top-h/2,z+.411,.026,h,.817,0xabbcbc);
  r.box(-18.17,4.76,z,.534,1.337,.056,0x7d8a90,.32)
 }
 r.label('九龙湖游泳馆',-18.34,3.24,-9.84,7.76,1.37,PI*.5,'#eef5eb','#16495b','SOUTHEAST  UNIVERSITY    /    JIULONGHU');
 r.label('50 m     ·     10 泳道',-18.34,3.261,9.29,6.23,1.12,PI*.5,'#e0efec','#1b4452','TRAINING   POOL');
 // Visitors' counter, benches, coffee tables and warm perimeter lighting.
 r.wood(-34.59,.961,-2.22,5.52,1.082,.833,0xa26d43);
 r.hit(-34.59,low,-2.22,5.58,1.13,.916);
 r.box(-34.59,1.503,-2.22,5.615,.082,.917,0xe8e1cb);
 r.box(-34.59,.652,-1.786,5.44,.235,.041,navy);
 for(let i=0;i<43;i++)r.wood(-37.239+i*.126,1.056,-1.78,.048,.712,.068,0xbc825c);
 r.lamp(-34.59,1.409,-1.778,5.417,.034,.052,0xffdda0);
 r.label('服务台    RECEPTION',-34.604,1.06,-1.727,2.683,.388,0,'#fff2df','#244953');
 for(const x of [-36.1,-33.18]){
  r.box(x,1.622,-2.27,.302,.27,.233,steel);
  r.part('stone',x,1.872,-2.23,.65,.367,.074,0x22363e,0,.123);
  r.box(x,1.56,-2.36,.421,.041,.268,0x76858a)
 }
 r.shade(-34.59,low,-2.22,5.52,.883,.72);
 r.clearSigns.push(r.label('泳池大厅    ↑',-25.17,3.451,0,3.68,.64,-PI/2,'#f8f1db','#16495d','POOL  HALL'));
 for(const z of [-1.6,1.6])r.round(-25.17,4.129,z,.021,.723,steel);
 for(const x of [-40.374,-38.19,-34.4,-31.79,-27.83,-22.73,-20.84]){
  for(let z of [-3,0,3]){
   r.box(x,4.523,z,.573,.072,.49,steel);
   r.lamp(x,4.482,z,.489,.04,.409)
  }
 }
 for(const sign of [-1,1])r.lamp(-30.672,4.176,4.187*sign,24,.051,.089,0xffdfa3);
 r.npcAt('pool-host',-34.51,low,-3.11,PI,'hiker','陆晴','游泳馆志愿者');
 r.npcAt('pool-guest',-31.42,low,2.781,0,'walker','韩川','校泳队同学');
 function bench(x,y,z,angle,colour){
  const d=Math.cos(angle);
  r.wood(x,y+.19,z,2.224,.38,.758);
  r.box(x,y+.411,z,2.22,.136,.785,colour);
  r.box(x,y+.672,z+d*.35,2.22,.482,.127,colour);
  for(let sign of [-1,1])r.wood(x+sign*1.083,y+.586,z,.079,.127,.743);
  r.hit(x,y,z,2.231,.84,.785);
  r.shade(x,y,z,2.243,.765);
  r.action(x,y,z,2.4,'坐下休息',()=>Venues.sit(r.v(x,y+1.246,z-.122*d),s.angle+angle,true),.05)
 }
 for(let X of [-28.167,-24.941]){
  bench(X,low,3.516,0,bar);
  bench(X,low,-3.542,PI,0x4f6b82);
  for(let Z of [-2.36,2.36]){
   r.round(X,.99,Z,.5,.07,ash);r.round(X,.742,Z,.057,.544,steel);
   r.round(X,.477,Z,.293,.135,steel);
   r.round(X+.18,1.099,Z,.068,.164,0xf1ebb9);
   r.box(X-.16,1.04,Z,.253,.029,.361,navy,-.23);
   r.shade(X,low,Z,.59,.57);
   r.hit(X,low,Z,.829,.569,.775)
  }
 }
 bench(-40.41,low,3.56,0,0x3f6a83);
 for(let z of [-11.6,-7,2.12,6.92,10.96])bench(-40.391,high,z,0,0x527582);
 upperPool(r)
}

function upperPool(r){
 const y=4.89,c=0x2c5265,white=0xd6d8d5,teal=0x348070,steel=0x757f87;
 const p=r.site;
 // A transparent partition along the west edge of the viewing gallery.
 for(const z of [-4.58,4.58]){
  const d=Math.sign(z);
  r.wall(-25.26,z,8.48,.17,y,.889,white);
  r.part('glass',-25.26,y+2.368,z,8.48,2.971,.053,0xbcd2d6);
  for(let i=-2;i<=2;i++)r.box(-25.26+i*2.068,y+1.967,z,.076,3.831,.132,steel);
  r.hit(-25.26,y,z,8.54,3.4,.226);
  r.wall(-32.414,z,1.173,.19,y,3.72,white);
  r.box(-30.67,y+2.761,z,2.423,.43,.235,teal);
  r.label(d<0?'健身区':'训练教室',-30.67,y+2.761,z-d*.131,2.211,.394,d<0?0:PI,'#e2f7ea');
  r.wall(-32.831,8.94*d,.197,8.76,y,2.51,white);
  for(let i=0;i<3;i++)r.lamp(-25.731,y+3.702,z+d*(1.247+i*2),7.42,.062,.084,0xfffbec)
 }
 // Classroom rows face a teaching wall, leaving a path along the gallery.
 r.box(-26.452,y+1.697,14.693,7.61,2.944,.134,c);
 r.label('游泳与运动科学',-26.46,y+1.77,14.61,6.817,1.994,PI,'#f9f8ec','#1d4d47','SPORT  SCIENCE    /    STROKE  MECHANICS');
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const x=-30.174+i*1.666+(i>=2?.527:0),z=6.342+j*1.636;
  r.wood(x,y+.763,z+.38,1.44,.072,.667,0xbc925f);
  r.box(x,y+.435,z-.246,.544,.072,.545,c);r.box(x,y+.661,z-.479,.547,.478,.069,c);
  for(const u of [-1,1]){
   r.metal(x+u*.58,y+.385,z+.38,.06,.765,.508,steel);
   r.metal(x+u*.209,y+.226,z-.25,.042,.448,.407,steel)
  }
  r.hit(x,y,z,1.433,.834,1.212);r.shade(x,y,z,1.18,1.12,.42);
  if(i===3)r.action(x,y,z-.24,2.13,'坐到课桌前',()=>Venues.sit(r.v(x,y+1.247,z-.186),p.angle+PI),.04)
 }
 r.wood(-26.409,y+.481,13.2,2.315,.961,.789);r.hit(-26.409,y,13.2,2.315,.961,.789);
 r.npcAt('pool-tutor',-24.29,y,13.566,-.51,'walker','江涵','体能课助教');
 // Four treadmills, a rack of dumbbells and a bank of windows.
 for(let i=0;i<4;i++){
  const x=-29.546+i*1.973,z=-10.866;
  r.box(x,y+.134,z,.889,.248,2.427,c);
  r.box(x,y+.269,z,.715,.081,2.367,0x17262c);
  for(let j=0;j<15;j++)r.box(x,y+.312,z-1.1+j*.155,.702,.006,.009,0x414d52);
  for(let u of [-1,1]){
   r.metal(x+.405*u,y+.318,z,.083,.082,2.416);
   r.beam([x+.413*u,y+.232,z-.709],[x+.414*u,y+1.521,z-.912],.065,steel,'round');
   r.metal(x+.408*u,y+1.323,z-.569,.082,.095,.738,c)
  }
  r.part('stone',x,y+1.563,z-.925,.867,.455,.131,c,0,-.254);
  r.label('0.0   /   READY',x,y+1.588,z-.845,.675,.204,0,'#7affd4','#132a36');
  r.hit(x,y,z,1.017,1.54,2.421);
  r.shade(x,y,z,.98,2.465,.57)
 }
 for(let i=0;i<2;i++){
  r.metal(-31.921,y+.396+i*.539,-8.55,.441,.066,4.412,c);
  for(let j=0;j<8;j++){
   const z=-10.36+.516*j,h=y+.582+i*.539;
   r.metal(-31.93,h,z,.363,.046,.053);
   for(let side of [-1,1])r.beam([-31.93+side*.126,h,z],[-31.93+side*.202,h,z],.15-.038*i,0x353e46,'round')
  }
 }
 r.hit(-31.89,y,-8.56,.59,1.227,4.433);
 for(const z of [-10.571,-6.526])r.box(-31.94,y+.48,z,.445,.96,.085,c);
 for(const z of [-3.37,3.37]){
  r.wood(-21.392,y+.517,z,3.314,.068,.517);
  for(const u of [-1,1])r.box(-21.392+1.237*u,y+.24,z,.135,.484,.464,c);
  r.shade(-21.392,y,z,3.27,.61);
  r.hit(-21.392,y,z,3.2,.61,.536);
  r.action(-21.011,y,z,2.05,'看台休息',()=>Venues.sit(r.v(-21.011,y+1.276,z),r.site.angle+Math.PI/2,true))
 }
 r.npcAt('pool-watcher',-19.794,y,-1.83,1.512,'hiker','童畅','赛事志愿者');
 r.label('西门   ↓   大厅',-35.345,7.286,12.21,2.83,.744,0,'#173646','#f2eddb','LOBBY   /   WEST EXIT')
}
function makeLaneBoard(r){
 const x=42.647;
 for(const z of [-3.653,3.653])r.round(x,9.204,z,.058,2.791,0x455860);
 r.metal(x,5.731,0,.227,4.388,8.762,0x213338);
 const c=canvas(1024,512),map=texture(c);
 map.anisotropy=2;
 const m=new T.MeshBasicMaterial({map,side:T.DoubleSide,toneMapped:false});
 const o=new T.Mesh(new T.PlaneGeometry(8.49,4.11),m);o.rotation.y=-PI/2;o.position.set(x-.121,5.738,0);
 r.root.add(o);r.board={c,map};
 paintLaneBoard(r)
}
function paintLaneBoard(r,live=null){
 const {c,map}=r.board;
 c.fillStyle='#0f2738';c.fillRect(0,0,1024,512);
 c.textBaseline='middle';c.textAlign='left';c.fillStyle='#d2ede3';
 c.font='600 36px Microsoft YaHei UI, sans-serif';c.fillText('九龙湖游泳馆　/　训练计时',45,62);
 c.font='bold 25px Arial';c.fillStyle='#89ddc8';c.textAlign='right';c.fillText('SEU   •   50 m',980,65);
 c.fillStyle='#458193';c.fillRect(42,113,940,3);
 for(let j=0;j<10;j++){
  const z=164+(j%5)*70,x=42+482*Math.floor(j/5),self=j===4&&live;
  c.fillStyle=self?'#206552':j%2?'#1b3747':'#172f40';c.fillRect(x,z-28,452,63);
  c.fillStyle=self?'#99ffbf':'#fbc659';c.fillRect(x,z-27,9,61);
  c.font='bold 28px Arial';c.fillStyle='#d8ebeb';c.textAlign='left';c.fillText('LANE  '+String(j+1).padStart(2,'0'),x+29,z+4);
  c.textAlign='right';c.font='bold 34px Consolas, monospace';c.fillStyle=self?'#fff5c1':'#81caca';
  c.fillText(self?live:(j===4?'READY':'—  —'),x+423,z+4)
 }
 map.needsUpdate=true
}
