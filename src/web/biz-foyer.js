'use strict';
// Ground gallery, as seen from the two lift doors. Furniture is grouped
// into loose islands with a walkable middle aisle and a side aisle.
const BizFoyer=(()=>{
 const {F,M,H}=BusinessSchool;
 const {west,east,north,south}=BizAtrium;
 const {glazing,laptop,cup}=EducationCentre;
 const cream=0xeae8e3,oak=0xcbab8b,warm=0x916a4c,
  ink=0x302d31,maroon=0x864043,white=0xf9f6ef,lemon=0xe6c13e;
 function plant(r,x,y,z,h=1.598,colour=0xf1f1eb){
  let b=h*.395;
  r.part('disc',x,y+b*.5,z,.255,b,.255,colour);
  r.round(x,y+b-.028,z,.263,.076,colour);
  r.round(x,y+b+.018,z,.221,.014,0x46352d);
  r.hit(x,y,z,.464,h*.686,.482);
  r.shade(x,y,z,.392,.416,.78,.334);
  for(let j=0;j<23;j++){
   const a=j*2.394,c=Math.cos(a),s=Math.sin(a),l=(h-b)*(.632+r.rand()*.429),k=.2+.989*r.rand();
   const p=(f,g)=>[x+c*f*l,y+b+l*g,z+s*f*l];
   let u=p(.185*Math.sin(k),.483*Math.cos(k)),v=p(.497*Math.sin(k),.84*Math.cos(k));
   if(!(j%2))r.beam([x,y+b,z],u,.012,0x578135,'rod');
   r.part('soft',...v,.076*l+.035,l*.436,.046, [0x4e6b27,0x719440,0x39581e,0x38612c][j%4],-a,0,-k)
  }
 }
 // A curved black shell on chrome runners and a single pedestal table.
 function seat(r,x,y,z,a=0,guest=null,withDesk=true){
  const c=Math.cos(a),s=Math.sin(a),p=(u,b,v)=>[x+c*u-v*s,y+b,z+s*u+v*c];
  const mat=0x242226,ch=0x939396;
  for(let i of [-1,1]){
   const l=i*.214;
   r.beam(p(l,.027,.203),p(l,.027,-.221),.016,ch,'rod');
   r.beam(p(l,.027,-.213),p(l,.468,-.117),.016,ch,'rod');
   r.beam(p(l,.027,.213),p(l,.785,.232),.016,ch,'rod');
   r.beam(p(l,.428,-.127),p(l,.428,.216),.017,ch,'rod')
  }
  r.part('soft',...p(0,.454,0),.238,.036,.219,mat,-a);
  for(let i of [-1,0,1])r.part('stone',...p(i*.163,.679,.234-.022*i*i),.168,.386,.046,mat,-a+i*.237,.124);
  r.hit(x,y,z,.473,.886,.497,false,a);
  r.shade(x,y,z,.429,.438,.813,.336);
  if(guest){
   r.npcAt(guest[0],x,y,z,a,guest[2]||'hiker',guest[1],guest[3]||'商学院学生','reading');
   Object.assign(r.npc.at(-1),{seated:true,desk:withDesk?'book':false,deskTop:.748,bookZ:.499})
  }else r.action(x,y,z,1.396,'在圆桌前坐下',()=>{
   if(Mealtime.lunchRoom===r&&y===F){
    const d=Math.cos(a)>0?1:-1;
    DeckKitchen.sit(r,x,y,z-.694*d,d);
    Venues.seat.point.copy(r.v(x,y+1.235,z));camera.position.copy(Venues.seat.point);
    Venues.seat.servedAt=r.v(x,y+.749,z-.497*d)
   }else Venues.sit(r.v(x,y+1.258,z),a+r.site.angle,false)
  },.214,.316)
 }
 function table(r,x,z,y,mode=0,guest=null,colour=maroon){
  const a=mode%2?PI:0;
  r.part('disc',x,y+.716,z,.536,.053,.536,colour);
  r.round(x,y+.681,z,.535,.032,0xa5a39a);
  r.round(x,y+.334,z,.044,.719,0x9e9a9e);
  for(let i=0;i<4;i++){
   const t=.388+PI/2*i;
   r.beam([x,y+.149,z],[x+.363*Math.cos(t),y+.029,z+.363*Math.sin(t)],.018,0x918f8d,'rod')
  }
  r.hit(x,y,z,.986,.744,.992);
  r.shade(x,y,z,.712,.713,.569,.512);
  seat(r,x,y,z+.694*Math.cos(a),a,guest);
  if(!guest){
   if(mode%4===2)laptop(r,x,y+.749,z,Math.cos(a));
   if(mode%4===1)KentReading.openBook(r,x,y+.746,z);
   if(mode%3===2)cup(r,x+.328,y+.742,z-.103,true)
  }else cup(r,x+.334,y+.742,z+.014);
  if(mode===0||mode===5||mode===3){
   r.box(x+.241,y+.749,z-.276,.134,.011,.082,0xeee6d9);
   r.box(x+.242,y+.758,z-.277,.106,.01,.026,0xba5251)
  }
 }
 function floorplan(r){
  const spots=[
   [-13.265,-2.832,0,['bizbook0','周桐','walker']],[-9.367,-2.792,1],
   [-5.456,-2.816,2,['bizbook1','Shan']],[-1.644,-2.873,3],
   [2.342,-2.881,2],[6.443,-2.801,1,['bizbook2','Marvin','walker']],
   [10.472,-2.769,3],[-12.796,2.36,2],[-8.733,2.414,3,['bizbook3','Iris']],
   [-4.735,2.307,0],[-.859,2.276,1],
   [8.633,2.398,5,['bizbook4','Akash','walker']],[12.408,2.365,0]
  ];
  for(let [i,[x,z,n,g]]of spots.entries()){
   const l=1.657,d=z>0?1.367:1.471,t=i%7===4||i===9?0xe9be39:0xdb4f72;
   for(let k of [-1,1]){
    r.box(x,F+.007,z+k*d,l*2+.027,.012,.029,t);
    r.box(x+k*l,F+.007,z,.031,.012,2*d,t)
   }
   table(r,x,z,F,n,g)
  }
  for(let [x,z,t]of [[-18.468,3.719,.226],[-16.033,3.491,-.352]])KentReading.tub(r,x,F,z,t,0x695d53);
  r.desk(-17.284,3.16,1.062,.697,.414,oak);
  r.hit(-17.284,F,3.16,1.062,.414,.697);
  r.box(-17.382,F+.438,3.16,.243,.036,.316,0x855455);
  for(let [x,z,h]of [[-17.107,-5.227,1.31],[-10.866,-5.186,1.698],[-3.866,-5.223,1.567],[-16.702,4.783,1.75]])plant(r,x,F,z,h);
  // Small round targets in front of the two lifts, then to reception.
  for(let [x,z]of [[-20.704,.074],[-20.81,-3.877],[15.872,-2.46],[15.893,-1.036],[15.861,.336],[15.89,1.737],[14.886,.343]]){
   r.part('disc',x,F+.02,z,.119,.012,.117,lemon);
   for(let k of [-1,1])r.box(x+.019*k,F+.029,z+.012*k,.03,.011,.091,0x3c4139,-.484*k)
  }
 }
 function counter(r){
  const x=east+.069;
  // Pale travertine behind the display is divided into large panels.
  r.wall(x,1.226,.295,7.682,F,3.907,0xd4c9b8,'limestone');
  for(let j=0;j<5;j++)for(let i=0;i<6;i++){
   r.part('limestone',x-.136,F+.383+j*.771,-1.978+i*1.275,.088,.766,1.269,((i*3+j)%8<3)?0xe8e3da:0xeee9dc)
  }
  const t=x-.218;
  r.box(t,F+2.043,-.57,.156,1.837,3.257,0x151c26);
  r.graphic('mrb-tv',632,353,(g,w,h)=>{
   let l=g.createLinearGradient(0,0,w,h);
   l.addColorStop(0,'#05258d');l.addColorStop(.44,'#1469da');l.addColorStop(.89,'#104eae');l.addColorStop(1,'#072880');
   g.fillStyle=l;g.fillRect(-2,-2,w+4,h+4);
   g.lineWidth=1;g.strokeStyle='#59c8f552';
   for(let i=0;i<48;i++){
    g.beginPath();g.moveTo(-3,7*i);g.bezierCurveTo(175,523-i*7,319,-34+i*3,696,442-i*7);g.stroke()
   }
   g.textAlign='center';g.fillStyle='#f6fafe';g.font='bold 116px Arial';g.fillText('NUS',w/2,197);
   g.font='bold 22px Arial';g.fillText('B U S I N E S S    S C H O O L',w/2,239);
   g.fillStyle='#f29942';g.fillRect(46,307,542,4);
   g.textAlign='left';g.font='bold 14px Arial';g.fillStyle='white';g.fillText('THE ATRIUM    /    BIZ1',46,335)
  },t-.087,F+2.043,-.57,3.196,1.802,-PI/2);
  for(let i of [-1,1])r.box(t-.092,F+2.043,i*.799-.568,.012,1.794,.009,0x183f74);
  r.box(t-.092,F+2.041,-.57,.011,.008,3.196,0x183f74);
  r.box(t,F+1.927,3.447,.144,.561,.972,ink);
  r.wall(16.805,2.078,.702,2.968,F,1.05,0xe7ddc6);
  r.box(16.799,F+1.064,2.07,.858,.074,3.043,white);
  r.box(16.421,F+.164,2.063,.04,.266,2.834,0xd3b992);
  r.lamp(16.65,F+.996,2.067,.073,.039,2.835,0xffe7bd);
  r.shade(16.765,F,2.07,.886,2.937,.992,.514);
  for(let z of [1.207,3.068]){
   r.box(16.816,F+1.118,z,.183,.04,.284,0x504e4a);
   r.box(16.89,F+1.222,z,.042,.242,.062,0x4e4b48);
   r.box(16.857,F+1.384,z,.06,.31,.518,0x25272a);
   r.lamp(16.897,F+1.386,z,.013,.264,.455,0xc9dcda)
  }
  r.print.sign('INFORMATION',16.43,F+.729,2.14,1.752,.217,-PI/2,'#e9dec7','#565553');
  r.npcAt('bizhost',17.584,F,2.203,-PI/2,'hiker','Rachel','商学院咨询台','idle');
  r.print.sign('THE ATRIUM    /    MOCHTAR RIADY BUILDING',east+.643,M+1.822,-.73,5.498,.683,-PI/2,'#1b528a','#fffcf5','NUS  BUSINESS  SCHOOL');
  r.box(east+.704,M+1.831,-.73,.102,.776,5.583,0x57779d)
 }
 function build(s,r){
  r.deck=F;floorplan(r);counter(r)
 }
 return {build,table,seat,plant}
})();
