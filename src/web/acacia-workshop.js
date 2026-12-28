'use strict';
// Acacia, previously Cinnamon. The current community rooms are interpreted
// spaces. Learning resources in the two low wings refer to the USP years.
const AcaciaWorkshop=(()=>{
 const {U,K,ivory,white,linen,clay,oak,walnut,mahogany,steel,coal,grey,navy,teal,orange}=CollegeSouth;
 const {couch,coffee,lamp,volume,books,plant,uplight,schoolArt}=CollegeRooms;
 const cream=0xe1d7bb,green=0x396349,amber=0xda9434,blue=0x324f68;
 function table(r,x,y,z,w=3.592,d=1.178,t=oak){
  r.wood(x,y+.738,z,w,.082,d,t);
  r.box(x,y+.662,z,w-.174,.102,d-.11,steel);
  for(let i of [-1,1])for(let k of [-1,1])r.box(x+i*(w/2-.107),y+.348,z+k*(d/2-.084),.074,.705,.077,steel);
  r.hit(x,y,z,w,.77,d)
 }
 function seat(r,x,y,z,d,name='自习入座',book=false,peer=null){
  const a=d===1?0:PI;
  r.part('frSeat',x,y,z,1,1,1,steel,a);
  r.part('frCushion',x,y+.451,z,.432,.048,.369,d>0?0x3c6b66:0x735443);
  r.hit(x,y,z,.416,.791,.459);
  if(peer){
   r.npcAt('acu'+peer,x,y,z,a,d>0?'walker':'hiker',peer,'在书院自习的同学','reading');
   Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.013,desk:'book',deskTop:.797,bookZ:.605})
  }else{
   r.action(x,y,z+d*.386,1.174,name,()=>Venues.sit(r.v(x,y+1.249,z),r.site.angle+a,true),.128,.287);
   if(book)volume(r,x-.117,y+.782,z-d*.673,green,.253*d)
  }
 }
 function terminals(r,x,y,z,w,count=3,person=null){
  table(r,x,y,z,w,1.033,0xdac4a2);
  for(let i=0;i<count;i++){
   const u=x+w*((i+.5)/count-.5),v=z-.177;
   r.box(u,y+.809,v,.289,.05,.172,dark);
   r.box(u,y+.928,v,.053,.251,.045,steel);
   r.box(u,y+1.162,v,.668,.437,.052,coal);
   r.box(u,y+1.17,v+.027,.628,.374,.011,navy);
   r.box(u,y+.798,z+.248,.4,.041,.139,grey);
   for(let j=0;j<4;j++){
    r.box(u,y+.824,z+.199+.029*j,.352,.014,.022,dark);
    if(!j)r.box(u-.24,y+1.159,v+.036,.093,.288,.007,0x296366);
    const l=.21+.167*r.rand();
    r.box(u-.167+l/2,y+1.292-.037*j,v+.041,l,.012,.011,j%2?amber:0xa8c6bb)
   }
   for(let j=0;j<9;j++){
    const h=.057+.081*r.rand();
    r.box(u-.162+.048*j,y+1.012+h*.5,v+.043,.036,h,.01,j<6?0x46999e:0xe9ab48)
   }
   r.part('soft',u+.279,y+.816,z+.246,.053,.044,.071,coal);
   seat(r,u,y,z+.84,1,'坐到电脑前',false,i===count-1?person:null)
  }
 }
 const dark=0x30373d;
 function shelf(r,x,y,z,n=4,w=3.671){
  r.wood(x,y+.875,z,w,1.761,.391,walnut);
  for(let k=0;k<5;k++){
   const h=y+.133+.389*k;
   r.wood(x,h,z+.277,w+.039,.054,.367,oak);
   if(k===4)continue;
   for(let j=0;j<n;j++){
    const u=x+w*((j+.5)/n-.5);
    if((j+k*5)%6===5){
     r.box(u,h+.149,z+.302,w/n*.842,.241,.243,cream);
     r.box(u,h+.183,z+.434,.178,.037,.012,steel)
    }else books(r,u,h+.031,z+.283,w/n-.158,Math.round(11*w/n))
   }
  }
  for(let j=0;j<=n;j++)r.wood(x-w/2+j*w/n,y+.886,z+.285,.04,1.704,.31,oak);
  r.hit(x,y,z+.115,w,1.726,.707)
 }
 function island(r,x,y,z,person=null,w=3.784){
  table(r,x,y,z,w);
  for(let j of [-1,1])for(let i=-1;i<=1;i++){
   const u=x+i*w*.314;
   seat(r,u,y,z+j*.854,j,'在讨论桌旁坐下',i===(j>0?0:-1),i===1&&j<0?person:null)
  }
  r.box(x,y+.824,z,.29,.09,.112,0x74685e)
 }
 function board(r,x,y,z,w,name,alt){
  r.box(x,y+1.773,z,w,2.877,.158,0x564b42);
  r.print.sign(name,x,y+2.305,z+.087,w-.297,1.23,0,'#274f53','#fff8dc',alt);
  for(let k=0;k<14;k++){
   const u=x+w*(k-6.5)/15;
   let q=y+1.134+.231*r.rand();
   const h=.436+.24*r.rand();
   r.box(u,q,z+.093,.043*w,h,.039,[0xf3e9d3,0x87acbe,0xe3b862,0xd0866a][k%4]);
   r.box(u,q+.149,z+.115,.029*w,.073,.014,0xb99668);
   for(let j=0;j<4;j++)r.box(u,q+.061-.049*j,z+.117,.029*w,.012,.014,0x625955)
  }
 }
 function bean(r,x,y,z,h,c){
  r.part('soft',x,y+.254,z,.684,.322,.68,c,h);
  r.part('soft',x+Math.sin(h)*.314,y+.463,z+Math.cos(h)*.313,.551,.526,.438,c,h,.252);
  r.part('soft',x,y+.334,z,.543,.144,.552,c,h);
  r.hit(x,y,z,1.139,.593,1.136);
  const u=x-Math.sin(h)*.087,v=z-Math.cos(h)*.092;
  r.action(u,y,v,1.391,'靠在懒人沙发上',()=>Venues.sit(r.v(u,y+1.242,v),r.site.angle-h,true),.025,.341)
 }
 // A scale study of the two towers, dining link and blocks along the slope.
 // Its point of view is available in both walking and touch controls.
 function model(r,x,z){
  const y=U;
  table(r,x,y,z,4.222,2.422,walnut);
  r.box(x,y+.829,z,4.031,.092,2.269,0x9fbe86);
  for(let j of [-1,1]){
   const u=x+j*.813;
   r.box(u,y+1.462,z-.126,.562,1.203,.801,0x345563);
   r.box(u,y+2.111,z-.131,.617,.106,.914,ivory);
   r.box(u,y+.981,z+.663,.62,.264,.382,ivory);
   for(let k=0;k<19;k++){
    r.box(u,y+1.012+k*.055,z-.116,.596,.024,.824,0xe8e4d8);
    if(k%4===1)r.box(u,y+1.044+k*.055,z+.311,.613,.024,.083,teal)
   }
   for(let s of [-1,1])for(let t=-3;t<=3;t++)
    r.box(u+s*.286,y+1.554,z-.114+t*.126,.064,1.182,.018,white);
   r.box(x+j*1.537,y+.98,z-.215,.543,.216,.676,ivory,j*.32);
   for(let k=0;k<9;k++){
    const q=z-.876+.307*r.rand(),c=x+j*(k+.95)*.173;
    r.part('rod',c,y+.948,q,.01,.173,.01,0x746554);
    r.part('soft',c,y+1.069,q,.081,.119,.074,0x527341)
   }
  }
  r.box(x,y+.982,z-.176,1.118,.226,.685,0xdcd4bf);
  r.box(x,y+1.117,z-.15,1.134,.048,.732,ivory);
  r.box(x,y+.903,z+.646,2.1,.091,.167,clay);
  r.print.sign('UTOWN   /   SOUTH',x,y+.715,z-1.219,1.961,.263,PI,'#263d42','#ffffed');
  r.action(x,y,z-1.694,1.741,'看书院沙盘',()=>{
   const p=r.v(x,y+1.354,z),v=p.clone().sub(camera.position);
   yaw=Math.atan2(v.x,-v.z);pitch=Math.atan2(v.y,Math.hypot(v.x,v.z));manual();
   notice('左侧 Tembusu，右侧 Acacia，中间由南餐厅相连')
  },-.19,.451)
 }
 function rooms(r){
  // A studio model table, craft tables, a screening nook and a quiet
  // corner. Open along the same glazed lobby as the college office.
  const y=U;
  for(let z of [-50.934,-67.156])uplight(r,10.039,y,z,14.861,8.912,3.591,ivory);
  model(r,7.478,-49.338);
  island(r,13.668,y,-52.694,'Jo',3.56);
  island(r,13.651,y,-48.435,null,3.56);
  r.box(11.263,y+.751,-46.887,6.773,1.486,.5,walnut);
  r.hit(11.263,y,-46.887,6.757,1.479,.482);
  for(let i=-4;i<=4;i++){
   let u=11.278+.738*i;
   r.wood(u,y+.742,-47.152,.712,1.463,.076,i%2?0x936747:0xa16e49);
   r.box(u+.218,y+1.274,-47.229,.097,.027,.072,grey)
  }
  for(let i=0;i<=8;i++){
   const z=-54.206+i*.734;
   r.wood(2.166,y+1.335,z,.497,2.695,.703,oak);
   for(let k=0;k<4;k++){
    r.box(2.416,y+.472+k*.595,z,.03,.468,.584,walnut);
    if((k+i)%3)books(r,2.49,y+.254+k*.595,z,.457,6,PI/2);
    else r.box(2.561,y+.381+k*.595,z,.297,.266,.516,k%2?0xac8956:0x426869)
   }
  }
  r.hit(2.309,y,-51.36,.761,2.661,6.692);
  schoolArt(r,'ACACIA   /   DESIGN    STUDIO',17.519,y+1.921,-50.884,4.887,2.582,-PI/2);
  plant(r,16.517,y,-47.451);plant(r,3.848,y,-47.362);
  // Lounge with small tables, moveable reading seats and a pinboard.
  const z=-67.324;
  r.part('fabric',11.948,y+.014,z,9.887,.026,7.441,0x808073);
  for(let i=-5;i<=5;i++)r.box(11.942+i*.836,y+.028,z,.022,.006,7.148,0xb1a798);
  board(r,6.087,y,-71.572,5.639,'ACACIA','STUDENT LOUNGE');
  shelf(r,5.647,y,-71.194,4,4.101);
  bean(r,4.616,y,-68.739,-.76,blue);bean(r,6.647,y,-68.871,.613,amber);
  bean(r,4.054,y,-65.984,2.016,0x738359);
  coffee(r,5.588,y,-67.362,.769,.741,0xe4d2a7);
  volume(r,5.61,y+.435,-67.296,green);
  r.wood(12.614,y+1.553,-71.146,7.254,3.117,.199,walnut);
  for(let i=0;i<65;i++)r.wood(9.113+i*.109,y+1.559,-71.01,.053,3.143,.197,0x9b744f);
  r.box(12.694,y+1.864,-70.782,3.691,2.131,.281,coal);
  r.wood(12.695,y+.361,-70.521,4.936,.683,.777,oak);
  r.hit(12.701,y,-70.769,6.864,2.829,.957);
  schoolArt(r,'MOVIE    NIGHT   /   ACACIA',12.691,y+1.862,-70.63,3.578,1.987);
  couch(r,12.555,y,-64.177,0,4,green,amber);
  couch(r,9.362,y,-66.939,PI/2,3,cream,0xa05139);
  couch(r,15.942,y,-66.87,-PI/2,3,cream,blue);
  coffee(r,12.61,y,-66.837,1.996,.881);
  volume(r,12.19,y+.438,-66.729,amber,-.282);
  lamp(r,10.057,y,-64.352,1.678);plant(r,16.349,y,-69.609);
  plant(r,8.589,y,-70.297,1.894)
 }
 // South Learn Lobe. Ground level opens into the sunken court.
 function reading(r){
  const y=U;
  for(let x of [-6.088,-2.13,1.767,5.682]){
   shelf(r,x,y,-11.149);
   if(x<0)shelf(r,x,y,-3.582)
  }
  island(r,-5.41,y,-7.755,'Amel');
  island(r,.108,y,-7.756,null);
  island(r,5.831,y,-7.744,'Zhi');
  island(r,-4.536,y,.128,'Jun');
  island(r,-4.516,y,3.791);
  board(r,4.616,y,-3.67,5.134,'READING ROOM','BOOK EXCHANGE');
  r.hit(4.616,y,-3.67,5.113,2.871,.16);
  r.part('fabric',2.093,y+.012,7.183,11.983,.023,7.854,0x9b8e78);
  for(let [u,z,a,k]of [[1.313,5.271,-2.967,0],[4.12,4.687,-2.795,2],[6.886,6.061,-1.749,3],[4.09,8.416,.351,1],[1.434,8.235,-.547,2]]){
   bean(r,u,y,z,a,[blue,green,0x854842,orange][k])
  }
  coffee(r,3.052,y,6.63,1.452,.782,0xc99f6a);
  volume(r,3.026,y+.437,6.56);
  couch(r,-4.034,y,9.174,0,4,blue,cream);
  coffee(r,-4.186,y,7.568,1.554,.713,oak);
  lamp(r,-6.313,y,9.098);
  plant(r,-8.446,y,-6.13,1.75);plant(r,8.343,y,10.31,2.058);
  plant(r,7.246,y,-9.923,1.714);
  for(let i=0;i<3;i++){
   const u=-3.91+i*3.941;
   r.wood(u,y+2.2,-11.335,3.601,.568,.118,walnut);
   r.print.sign(['FICTION','REFERENCE','BRAINFOOD'][i],u,y+2.199,-11.268,3.447,.455,0,'#734a33','#ffefd0')
  }
 }
 function writing(r){
  const y=K;
  board(r,-4.612,y,-11.393,7.889,'WRITING CENTRE','LEARN LOBE');
  island(r,-4.426,y,-6.953,'Sam',4.616);
  island(r,-4.439,y,-2.631,null,4.618);
  for(let z of [-6.338,-2.553]){
   table(r,5.326,y,z,4.46,1.348,cream);
   for(let i=-1;i<=1;i++)for(let d of [-1,1])seat(r,5.311+i*1.343,y,z+d*.868,d,'参加小组讨论',i===1&&d>0)
  }
  plant(r,8.054,y,-10.481);schoolArt(r,'MAPPING   /   KENT RIDGE',5.711,y+1.77,-11.592,5.757,2.958);
  CollegeSouth.glazing(r,[[-9.314,1.282],[-1.695,1.282]],y,y+3.806,1.491,steel,null,false);
  CollegeSouth.glazing(r,[[1.773,1.281],[9.3,1.281]],y,y+3.806,1.491,steel,null,false);
  r.print.sign('MULTIMEDIA LAB',.032,y+3.126,1.258,3.579,.514,PI,'#2e4f62','#fff8ee','QR  CENTRE');
  for(let u of [-4.596,4.732]){
   for(let z of [4.481,8.616])terminals(r,u,y,z,5.616,5,u>0&&z<6?'Dan':null);
   r.box(u,y+1.724,1.423,4.831,2.844,.21,0x394a4f);
   r.print.sign(u<0?'LAB   01':'LAB   02',u,y+1.743,1.553,4.64,2.613,0,'#2b4247','#e2aa5a','DATA    /   UTOWN')
  }
 }
 function classroom(r,y){
  // Operable tables on wheels, a full writing wall and open group bays.
  r.wood(0,y+1.928,-9.669,18.027,3.852,.188,0x956946);
  r.hit(0,y,-9.663,18.068,3.752,.19);
  r.box(0,y+1.769,-9.423,5.315,2.841,.177,coal);
  if(y===U)schoolArt(r,'S E M I N A R    /    U T O W N',0,y+1.803,-9.314,5.091,2.621,0,true);
  else r.print.sign('ACACIA',0,y+1.781,-9.282,5.187,2.647,0,'#1d2a44','#efb043','PROJECT  SPACE');
  for(let j of [-1,1]){
   const u=j*5.871;
   r.box(u,y+1.742,-9.401,5.882,2.396,.178,grey);
   r.box(u,y+1.743,-9.299,5.72,2.247,.081,white);
   r.box(u,y+.541,-9.213,5.81,.09,.223,grey);
   for(let i=-5;i<=5;i++){
    let h=.24+.878*r.rand();
    if(j>0)r.box(u+i*.39,y+1.061+h*.5,-9.247,.214,h,.02,i%2?teal:steel);
    else r.box(u-.781+.866*r.rand(),y+1.753+i*.135,-9.233,2.61*(.389+r.rand()),.029,.022,i%3?steel:teal)
   }
  }
  if(y===U){
   table(r,-4.128,y,-7.311,2.891,.956,walnut);
   volume(r,-4.723,y+.783,-7.113,cream);seat(r,-4.513,y,-8.183,-1,'坐到讲台边');
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const u=i*6.106,v=1.839+j*4.499;
    island(r,u,y,v,i<0&&j?(j<0?'Ellie':'Tam'):null,4.02)
   }
  }else{
   for(let i of [-1,1]){
    for(let u of [3.525,7.173])shelf(r,u*i,y,-5.462);
    island(r,5.328*i,y,-1.969,null,4.523);
    island(r,5.321*i,y,5.427,null,4.531);
    couch(r,i*7.223,y,8.964,0,3,i<0?blue:green,amber);
    lamp(r,i*4.886,y,8.989);
    board(r,i*6.781,y,2.107,5.91,'PROJECTS','IDEAS  /  LAB');
    r.hit(i*6.781,y,2.107,5.919,3.091,.177)
   }
  }
  for(let j of [-1,1])plant(r,9.314*j,y,-7.97)
 }
 return {rooms,reading,writing,classroom,table,seat,terminals,shelf,island,board,bean}
})();
