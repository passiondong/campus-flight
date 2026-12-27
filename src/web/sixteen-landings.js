'use strict';
// Interior landmarks from SNAS directions. Keep the public way through
// S16 legible. The furniture and adjoining study spaces are illustrative.
const SixteenLandings=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;

 const {plate}=SixteenLobby;
 const pearl=0xe3e0dc,metal=0x202024,powder=0xdad5ca,oak=0x9a6748,velvet=0x345675;
 function ceiling(r,x,z,X,Z,y,step=3.09){
  const n=Math.ceil((X-x)/step),m=Math.ceil((Z-z)/step);
  const w=(X-x)/n,d=(Z-z)/m;
  r.box((x+X)/2,y+3.681,(z+Z)/2,X-x,.151,Z-z,0xb2afa9);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   let u=x+(i+.5)*w,v=z+(j+.5)*d;
   r.part('soffit',u,y+3.566,v,w-.012,.115,d-.012,0xdcdad3);
   if(i%3===1){
    for(let a of [-1,1])r.box(u+a*.069,y+3.501,v-.524,.042,.028,d*.456,steel)
   }
   r.round(u,y+3.489,v+.394,.181,.059,silver);
   r.lamp(u,y+3.449,v+.394,.218,.038,.219,0xfff9e8)
  }
 }
 function waiting(r,y,delta=0){
  for(let j=0;j<2;j++){
   const x=7.065+j*6.193;
   r.wall(x,-59.518,5.227,.753,y,.383,metal);
   for(let i=0;i<3;i++){
    const u=x+(i-1)*1.702;
    r.part('frCushion',u,y+.448,-59.501,1.666,.156,.747,velvet);
    r.part('frCushion',u,y+.854,-59.822,1.672,.756,.142,velvet);
    r.action(u,y,-58.852,1.341,'坐在楼层等候区',()=>Venues.sit(r.v(u,y+1.275,-59.433),r.site.angle+PI,true))
   }
   r.print.sign(j?'S16    /    FACULTY OF SCIENCE':'NATIONAL UNIVERSITY OF SINGAPORE',x,y+2.146,-60.052,5.346,.944,0,'#ced2d4','#344556',j?(y===U?'LT31  •  SCIENCE AUDITORIUM':'KENT RIDGE'):'SCIENCE   /   '+delta)
  }
  for(let u of [4.063,10.25,16.978])BizFoyer.plant(r,u,y,-59.247,1.971,0x547144)
 }
 function floor(s,r,y){
  plate(r,3.58,-60.167,17.911,-53.073,y+.012,'tile',0xccc8c2,.147);
  plate(r,9.052,-53.091,17.914,-49.099,y+.012,'tile',0xccc8c2,.144);
  plate(r,3.631,-49.106,17.922,-42.113,y+.012,'tile',0xcac8bf,.142);
  const front=y===U?-42.468:-42.356;
  if(y!==N)plate(r,3.634,front,42.753,-28.696,y+.019,'tile',0xb2afa9,.144);
  else plate(r,3.634,front,42.753,-28.696,y+.019,'wood',0xd2b994,.141);
  ceiling(r,3.59,-60.121,18.018,-42.346,y,3.013);
  ceiling(r,3.59,-42.338,42.792,-28.817,y,3.327);
  if(y===U)r.box(10.577,y+3.962,-51.126,14.391,.681,18.038,cement);
  for(let [x,z,w,d]of [[3.526,-44.201,.177,5.766],[17.889,-42.645,1.224,.454]])r.wall(x,z,w,d,y,3.61,pearl);
  const n=y===U?3:y===F?5:9;
  waiting(r,y,n);
  r.print.sign('LEVEL    '+n,9.214,y+2.097,-48.185,1.392,.637,PI/2,'#283953','#fffced');
  if(y===U){
   r.print.sign('S16   /   03',3.673,y+1.987,-46.141,3.889,.788,PI/2,'#256489','#fef6d5','SCIENCE AUDITORIUM   →')
  }
  if(y===F||y===N){
   r.wall(17.109,-51.484,.274,18.072,y,3.969,pearl);
   if(y===F){
    r.box(16.897,y+1.631,-48.917,.165,3.339,6.281,0x1b3a79);
    r.print.sign('Faculty of Science',16.800,y+1.841,-48.962,4.511,1.269,-PI/2,'#204589','#fffdf4',"Dean’s Office   @   Level 5");
    r.print.sign('NUS',16.793,y+2.78,-50.073,1.105,.446,-PI/2,'#204589','#faf3ed');
    r.round(16.336,y+1.762,-52.411,.524,3.554,white);
    r.print.sign('5',15.794,y+2.884,-52.41,.477,.616,-PI/2,'#dededb','#17171a','STOREY');
    r.wall(17.008,-55.361,.069,4.682,y,.088,ink);
    for(let i=0;i<4;i++){
     let z=-57.144+i*1.19;
     r.box(16.944,y+1.576,z,.07,3.161,1.168,0xd6d6cb);
     r.part('glass',16.832,y+1.575,z,.117,3.106,1.193,0xc4d1ce);
     if(i===1||i===2){
      r.box(16.673,y+1.398,z+(i===1?1:-1)*.483,.061,1.022,.052,silver);
      r.print.sign(i===1?'FACULTY':'SCIENCE',17.56,y+1.957,z,.537,.369,-PI/2,'#fefefb','#27384d','NUS')
     }
    }
    for(let i=0;i<5;i++)r.box(16.810,y+1.572,-57.739+i*1.19,.162,3.186,.1,metal);
    for(let h of [.081,3.148])r.box(16.790,y+h,-55.36,.183,.14,4.913,metal)
   }else {
    r.print.sign('9   /   RECEPTION',16.919,y+2.171,-51.163,4.681,.871,-PI/2,'#334355','#fef9e4','MEETING ROOM    •    S16-09-04    →');
    r.wall(16.643,-51.072,.712,4.522,y,.199,ink);
    for(let k=0;k<8;k++)BizFoyer.plant(r,16.582,y+.188,-52.916+k*.527,1.073+.29*Math.sin(k),k%2?0x587243:0x738344)
   }
  }
 }
 function build(s,r){
  for(let y of [U,F,N])floor(s,r,y)
 }
 return {build,ceiling,pearl,metal,powder,oak,velvet}
})();
