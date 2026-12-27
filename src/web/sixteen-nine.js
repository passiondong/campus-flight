'use strict';
// Entrance beside the lift, curved frost vinyl and timber-lined desk.
// The meeting room furniture is a playable interpretation.
const SixteenNine=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;

 const {metal,oak,powder,velvet}=SixteenLandings;
 const door=12.31,front=-42.394;
 function wave(p,x,y,z,u,v){
  const q=[],points=t=>{
   let m=t*.177+.942*Math.sin((t+.678)*1.214);
   let h=1.233+Math.sin(t*1.633)*.218+Math.cos(m)*.118;
   let w=.283+.161*Math.cos(t*1.433);
   return [h-w*.946,h-.029,h+.023,h+w]
  };
  const n=Math.ceil((v-u)*11.811);
  for(let i=0;i<n;i++){
   const a=lerp(u,v,i/n),b=lerp(u,v,(i+1)/n),l=points(a),r=points(b);
   for(let j of [0,2])q.push(a-x,l[j],0,b-x,r[j],0,a-x,l[j+1],0,b-x,r[j+1],0,a-x,l[j+1],0,b-x,r[j],0)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q,3));
  const a=new T.Mesh(g,new T.MeshBasicMaterial({color:0xcad4d6,side:T.DoubleSide,transparent:true,opacity:.75,depthWrite:false}));
  a.name='S16 · frosted glass';a.position.set(0,y,z);p.add(a)
 }
 function doors(r){
  const y=N,z=front,w=2.448,h=2.746;
  const d={x:door,y,z,w,parts:[],open:0,side:-1};
  r.doors.push(d);
  const beam=(x,v,a,b,t=.149)=>r.box(x,N+v,z,a,b,t,metal);
  for(let [p,q]of [[3.588,door-w/2],[door+w/2,17.832]]){
   glazing(r,[[p,z],[q,z]],y,y+h,1.432,metal,null,false);
   wave(r.root,0,N,z-.041,p,q);
   beam((p+q)/2,h+.063,q-p,.139)
  }
  for(let k of [-1,1]){
   const a=door+k*w/4;
   beam(door+k*w/2,h/2,.103,h);
   const leaf=new T.Group();leaf.name='S16 / 9';leaf.position.set(a,y,z-.123);r.root.add(leaf);d.parts.push([k,leaf]);
   const cube=(x,v,z,w,b,t,col,op=1)=>{
    let o=new T.Mesh(new T.BoxGeometry(w,b,t),new T.MeshStandardMaterial({color:col,roughness:.385,metalness:op===1?.467:.086,transparent:op<1,opacity:op,depthWrite:op===1}));
    o.position.set(x,v,z);leaf.add(o)
   };
   cube(0,h/2,0,w/2,h,.044,0xd0e0dd,.114);
   for(let s of [-1,1]){
    cube(s*(w/4-.029),h/2,0,.057,h,.114,metal);
    cube(0,s<0?.054:h-.051,0,w/2,.106,.126,metal);
    cube(-k*(w/4-.121),1.267,s*.124,.039,1.295,.051,silver)
   }
   wave(leaf,a,0,-.026,a-w/4,a+w/4)
  }
  r.wall(10.739,z,14.463,.288,N+h,.861,white);
  beam(door,2.815,4.909,.162,.356);
  r.print.sign('S16   /   09',door,N+3.156,z-.162,2.256,.341,PI,'#dbdcd7','#343940');
  r.print.sign('LIFTS',door,N+3.146,z+.155,2.188,.409,0,'#22405a','#fff7db');
  r.part('carpet',door,N+.028,z+.629,2.941,.021,1.113,0x58555a);
  r.round(13.486,N+1.792,-39.256,.448,3.575,powder);r.round(13.486,N+.086,-39.256,.476,.171,silver);
  r.hit(13.486,N,-39.256,.867,3.62,.868)
 }
 function counter(s,r){
  const y=N+.02;
  r.wall(8.432,-32.862,9.564,.372,y,3.623,0x545154,'granite');
  r.wall(8.433,-30.883,9.678,3.927,y,3.513,0x5d5955);
  for(let j=0;j<7;j++)r.box(8.432,y+.46+j*.443,-33.056,9.52,.01,.019,0x878487);
  for(let j=0;j<10;j++)r.box(4.132+j*.968,y+1.671,-33.06,.009,3.279,.011,0x888883);
  BizType.raised(s,9.178,y+1.587,-33.085,PI,[['FACULTY OF',1.916,.209,.818,-2.335,.038],['SCIENCE',4.521,.497,.286,-2.288,.046],['DEANS OFFICE',3.476,.213,-.047,-1.344,.039]],'S16 • Faculty of Science','brass');
  r.box(9.024,y+3.408,-34.022,6.772,.06,.089,white);
  for(let i=0;i<6;i++){
   r.round(6.241+i*1.144,y+3.275,-34.019,.089,.244,white);
   r.lamp(6.242+i*1.144,y+3.139,-34.045,.117,.043,.131,0xffe8b2)
  }
  const top=(x,z,w,a)=>{
   const p=(u,h,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y+h,z+u*Math.sin(a)+v*Math.cos(a)];
   r.part('granite',...p(0,.413,0),w,.814,.874,0xccc9bf,-a);
   r.wood(...p(0,.982,-.038),w+.029,.368,.975,oak,-a);
   r.box(...p(0,1.175,-.038),w+.045,.041,.997,0xd1c3af,-a);
   r.part('lamp',...p(0,.793,-.479),w-.026,.034,.061,0xffdda4,-a);
   r.hit(x,y,z,w+.031,1.181,.974,false,a)
  };
  top(8.525,-36.499,5.672,0);top(5.074,-35.913,1.963,-.755);
  for(let x of [6.118,9.383]){
   r.box(x,y+1.287,-35.754,.641,.371,.051,metal);
   r.box(x,y+1.276,-35.781,.286,.158,.007,0x454549);
   r.box(x,y+.957,-35.743,.084,.436,.092,metal);
   SeminarKit.chair(r,x,y,-34.863,0,true)
  }
  r.wood(8.48,y+.817,-35.619,5.724,.137,.908,wood);
  for(let i=0;i<3;i++){
   const x=10.451+.312*i;
   r.box(x,y+1.353,-36.472,.269,.313,.021,white);
   r.print.sign(['S16','LT31','NUS'][i],x,y+1.421,-36.487,.224,.111,PI,'#f2ede4','#334e68');
   r.box(x,y+1.294,-36.493,.191,.117,.026,[0x9e6738,0x325683,0x778949][i])
  }
  for(let [x,z]of [[4.289,-37.591],[12.197,-34.124],[16.796,-41.545],[4.575,-41.465]])BizFoyer.plant(r,x,y,z,2.292,0x567946);
  for(let i=0;i<3;i++){
   let x=5.989+i*1.753;
   r.box(x,y+.257,-41.309,1.676,.454,.852,0x795d46);
   r.part('frCushion',x,y+.451,-41.275,1.744,.152,.884,0xbcb392);
   r.part('frCushion',x,y+.781,-41.662,1.728,.764,.181,0xa8aa91);
   r.hit(x,y,-41.418,1.74,.933,.963);
   r.action(x,y,-40.658,1.415,'坐在九楼接待区',()=>Venues.sit(r.v(x,y+1.28,-41.273),r.site.angle+PI,true))
  }
 }
 function table(r,x,z,y,n=5,w=2.153){
  const len=n*1.213;
  r.wood(x,y+.754,z,len,.107,w,0xb49069);
  r.box(x,y+.69,z,len-.126,.08,w-.113,0x5d5345);
  r.hit(x,y,z,len,.826,w);r.shade(x,y,z,len,w,.762,.798);
  for(let i of [-1,1]){
   r.box(x+i*(len*.5-.71),y+.367,z,.094,.726,w*.717,0x4f5250);
   for(let j=0;j<n;j++){
    const u=x+1.213*(j-(n-1)*.5),v=z+(w*.5+.455)*i;
    SeminarKit.chair(r,u,y,v,i>0?0:PI,true);
    r.hit(u,y,v,.511,.878,.537);
    r.box(u,y+.816,z+i*.14,.371,.016,.208,0x473c36);
    r.box(u,y+.828,z+i*.14,.234,.009,.083,steel);
    r.action(u,y,v+.411*i,1.118,'坐到会议桌旁',()=>Venues.sit(r.v(u,y+1.198,v),r.site.angle+(i>0?0:PI),true),.066)
   }
  }
 }
 function meeting(r){
  const x=25.277,z=-35.562,y=N+.025;
  r.wall(31.863,-35.481,.289,14.054,y,3.688,powder);
  r.wall(37.284,-35.468,10.802,14.008,y,3.668,powder);
  for(let [z,q]of [[-42.326,-39.892],[-36.457,-28.93]])glazing(r,[[17.74,z],[17.74,q]],y,y+3.522,1.477,metal,null,false);
  r.sideDoor(17.74,y,-38.176,2.052,2.566,-1,'S16-09-04','MEETING ROOM');
  r.print.sign('09-04',17.604,y+1.839,-40.448,.71,.292,-PI/2,'#202b32','#fbf9e4');
  r.print.sign('FACULTY  OF  SCIENCE',31.659,y+1.993,z,4.521,2.537,-PI/2,'#234254','#eee9da','S16   /   MEETING  ROOM  09-04');
  r.part('carpet',x,y+.013,z,10.226,.028,6.241,0x807d76);
  table(r,x,z,y+.036,6);
  for(let i of [-1,1]){
   BizFoyer.plant(r,30.669,y,z+4.846*i,2.497,0x738249);
   r.wood(x,y+1.772,z+6.607*i,11.646,3.524,.198,ash);
   for(let k=0;k<27;k++)r.box(x+(k-13)*.414,y+1.784,z+6.513*i,.031,3.518,.051,0x776249)
  }
 }
 function build(s,r){doors(r);counter(s,r);meeting(r)}
 return {build,table}
})();
