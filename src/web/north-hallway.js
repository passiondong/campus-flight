'use strict';
// Public rooms only. The short end of each wing gives the upper lounges
// daylight and a view over the avenue. No private rooms are populated.
const NorthHallway=(()=>{
 const {ivory,linen,white,clay,steel,walnut,oak,grey,teal,navy,coal,silver,glazing,rail}=CollegeSouth;
 const {step,piano,lower}=CollegeNorth;
 const {floor,wall,pier}=CollegeGarden;
 const {couch,plant,lamp,coffee,volume,schoolArt,uplight}=CollegeRooms;
 const {table,seat,board,island,bean}=AcaciaWorkshop;
 const liftX=14.526;
 function core(r,p){
  const {y,roof,low,g,isRC,levels}=p,b=y-lower,x=liftX;
  const names=isRC?['B1','1','2','4','8','17']:['B1','1','2','6','12','17'];
  const stops=[b,y,y+piano,...levels.map(k=>low+step*(k-3))];
  const desc=isRC?[
   ['琴房 · 健身房 · 游戏室','Theme Rooms'],['公共休息室与北餐厅','COLO   /   Dining Hall'],['二楼讨论间','Seminar Room'],
   ['四楼休息室','Aquila   /   Lounge'],['八楼休息室','Noctua   /   Lounge'],['十七楼观景窗','Draco   /   Lounge']
  ]:[
   ['活动厨房 · 音乐 · 游戏','The Workshop   /   Black Box   /   Arena'],['庭院与北餐厅','Flying Seed   /   Dining Hall'],['茶会客厅','Master’s Commons'],
   ['六楼自习室','Study Room  06'],['十二楼自习室','Study Room  12'],['十七楼观景窗','Level Lounge']
  ];
  const name=isRC?'RC4':'CAPT';
  r.endLift=new GalleryLift(r,x,0,-PI*.5,name,names,stops,stops.map(()=>3.37),stops.map(()=>0),desc);
  r.wall(x-4.024,0,.346,4.301,b,roof-b,0xa29d95);
  for(let j of [-1,1]){
   r.wall(x-1.977,j*2.049,4.192,.231,b,roof-b,0xd5cbbd);
   r.wall(x-.037,j*2.628,.251,1.143,b,roof-b,0xe5dfd0);
   r.box(x+.11,(roof+b)/2,j*2.086,.124,roof-b,.082,steel)
  }
  for(let [i,h]of stops.entries()){
   const H=(stops[i+1]??roof)-h;
   if(H>3.365)r.wall(x,0,.252,3.95,h+3.318,H-3.294,ivory);
   r.lamp(x+.334,h+2.613,0,.062,.045,2.241,0xffeccc);
   r.print.sign(names[i],x+.214,h+1.808,-2.581,.792,.782,PI/2,isRC?'#20354b':'#79363e','#fff7e2');
   r.print.sign(name,x+.218,h+2.382,-2.58,.795,.287,PI/2,'#c3a47b','#2d2830')
  }
  r.stops=stops
 }
 function window(r,p,h,idx){
  const {g,right,isRC}=p,end=right-.916,begin=14.659;
  const deep=g-.16,x=(end+begin)*.5,size=end-begin,H=idx===2?piano-.249:step-.243;
  // Continuous window seat and sill on the short elevation.
  r.floor(x,0,size,2*g-.012,h,.086,idx===2?0xb19170:0xab8261,'wood');
  r.wall(end,0,.148,2*g,h,.563,ivory);
  glazing(r,[[end,-deep],[end,deep]],h+.561,h+H,1.3,steel,null,false);
  r.box(end-.064,h+.648,0,.23,.072,deep*2,steel);
  r.box(end,h+H-.32,0,.122,.092,deep*2,steel);
  for(let j of [-1,1]){
   r.wall(x,j*(deep+.071),size+.149,.206,h,H+.144,0xefece1);
   r.wood(x,h+.072,j*(deep-.044),size,.141,.049,walnut);
   r.box(begin-.078,h+H*.5,j*2.688,.263,H,1.027,ivory);
   if(isRC||idx===2){
    const w=size*.481;
    r.part('wood',x-.056,h+H*.5,j*(deep-.062),w,H-.132,.078,j>0?0xab7851:0xac7d59);
    for(let i=-4;i<=4;i++)r.wood(x+w*i/9,h+H*.5,j*(deep-.107),.023,H-.14,.021,0x685243)
   }
  }
  uplight(r,x,h,0,size,2*deep+.039,H);
  r.part('fabric',x+.76,h+.009,0,size-.756,.016,deep*1.118,idx===5?0xbcada0:0xcfbda2);
  plant(r,end-.718,h,deep-.629,1.591);
  lamp(r,end-.563,h,-deep+.506,1.618);
  // Face out over the tree tops. The two seats are reachable via the
  // gap on the avenue end, even with the camera in third person.
  for(let k of [-1,1])couch(r,end-1.412,h,k*1.478,PI/2,1,idx===5?0x50403c:0x6f6860,0xc28f49,'坐到落地窗前');
  const u=isRC?21.384:21.313,title=isRC?['','', 'READING ROOM','AQUILA','NOCTUA','DRACO'][idx]:['','','MASTER’S COMMONS','STUDY    06','STUDY    12','CAPT  /  17'][idx];
  if(idx===2||!isRC&&idx<5){
   r.box(u,h+1.706,-deep+.031,4.029,1.52,.173,steel);
   r.box(u,h+1.705,-deep+.129,3.954,1.447,.034,0xeef2eb);
   for(let i=0;i<4;i++){
    r.box(u-.519+i*.116,h+1.032,-deep+.213,.099,.031,.045,[navy,teal,coal,0xbb5731][i])
   }
   for(let j of [-1,1]){
    const a=u+j*1.465;
    table(r,a,h,.931,2.677,1.052,idx===2?walnut:linen);
    for(let i of [-1,1])for(let k of [-1,1])seat(r,a+i*.687,h,.942+k*.845,k,'在长桌旁坐下',i===1&&k===1);
    if(idx===2){
     r.part('disc',a,h+.802,1.01,.471,.033,.291,0x664335);
     for(let k of [-1,1])for(let i of [-1,1]){
      r.part('rod',a+i*.462,h+.836,1.011+k*.219,.054,.102,.054,ivory);
      r.part('rod',a+i*.462,h+.887,1.011+k*.219,.041,.003,.041,0x794c29)
     }
    }
   }
   if(idx===2){
    schoolArt(r,title,u,h+2.07,deep-.127,3.596,1.889,PI);
    for(let k of [-1,1])plant(r,u+k*2.791,h,deep-.393,1.581)
   }else r.print.sign(title,u,h+2.211,deep-.129,3.179,.571,PI,'#7e3c38','#fff0d3','COLLEGE   •   STUDY ROOM')
  }else{
   const couchTone=isRC?0x51413b:0x4f5e64;
   const hue=[0,0,0,0xca7f39,0x446a7b,0xa34946][idx];
   r.box(u,h+1.677,-deep+.131,2.756,1.612,.135,coal);
   schoolArt(r,title+'    /    UTOWN',u,h+1.678,-deep+.205,2.62,1.498,0,true);
   r.wood(u,h+.34,-deep+.338,3.273,.662,.571,walnut);
   r.hit(u,h,-deep+.338,3.27,.669,.571);
   couch(r,u,h,deep-.667,0,4,couchTone,hue,'在楼层客厅休息');
   for(let j of [-1,1])couch(r,u+j*(isRC?2.096:2.147),h,.274,-j*PI/2,2,couchTone,0xc1a990,'坐到扶手椅上');
   coffee(r,u,h,.662,1.683,.932,0x745139);volume(r,u-.281,h+.438,.743,hue);
   // Pinboard of coloured notes. No student names or personal photos.
   r.box(u,h+1.716,deep-.112,3.267,.948,.124,0x825935);
   for(let j=0;j<9;j++)for(let k=0;k<3;k++){
    const x=u+(j-4)*.336,v=h+1.706+(k-1)*.277;
    r.box(x,v,deep-.185,.263,.223,.058,(j+k)%2?0xffefd6:0xd5d9dc);
    r.box(x,v+.009,deep-.22,.237,.151,.017,[0x699c92,0x96584b,0xe6b878,0x738897,0x95849e][(j*2+k*3)%5])
   }
  }
 }
 function build(s,p){
  const name=p.isRC?'RC4':'CAPT';
  const shaft=new CollegeSouth.Commons(s,name+' · 书院电梯与高层客厅',19.577,0,p.y-lower,21,lower,8.1);
  shaft.viewBounds=[19.574,p.y+24,0,10.002,3.518];
  shaft.contains=q=>q.x>10.68&&q.x<p.right&&Math.abs(q.z)<p.g&&q.y>p.y-lower-.157&&q.y<p.roof+.017;
  core(shaft,p);
  for(let i=2;i<6;i++)window(shaft,p,shaft.stops[i],i);
  shaft.finish()
 }
 return {build}
})();
