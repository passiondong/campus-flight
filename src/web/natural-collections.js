'use strict';
// Museum joinery. All cabinets share the hall batches and a single sheet
// of original field illustrations. Angles describe the face of a case.
const NaturalCollections=(()=>{
 const iron=0x262328,oak=0xb48651,walnut=0x804526,brass=0xe3ad60,light=0xffe2ac;
 function joinery(r,x,y,z,a){
  const point=(u,h,f)=>[x+u*Math.cos(a)+f*Math.sin(a),y+h,z-u*Math.sin(a)+f*Math.cos(a)];
  function add(k,u,h,f,w,b,d,c,t=0){r.part(k,...point(u,h,f),w,b,d,c,a,t)}
  function sign(s,v,u,h,f,w,b,bg='#312523',fg='#f9e6bd'){r.sign(s,v,...point(u,h,f),w,b,a,bg,fg)}
  function plate(k,u,h,f,w,b){r.plates.push([k,...point(u,h,f),w,b,a])}
  function hit(u,f,w,h,d){r.hit(...point(u,0,f),w,h,d,false,-a)}
  return {add,sign,hit,plate,point}
 }
 function vitrine(r,x,y,z,a,keys,w=3.248,heritage=false){
  const {add,sign,hit,plate}=joinery(r,x,y,z,a),width=w*keys.length;
  const material=heritage?walnut:iron,edge=heritage?0xb37b4d:0x6c6d70;
  hit(0,.46,width+.056,2.856,1.062);
  r.shade(x,y,z,width+.21,2.108,.823,.448,-a);
  add('wood',0,1.416,0,width,.06+2.74,.19,material);
  add('wood',0,.415,.456,width,.712,.953,material);
  add('stone',0,.103,.454,width,.189,.741,iron);
  add('wood',0,2.742,.427,width,.303,.966,material);
  add('lamp',0,2.568,.621,width-.13,.027,.191,heritage?0xffd394:0xfff1d4);
  add('stone',0,.822,.472,width+.024,.079,1.012,edge);
  const last=keys.length*w*.5;
  for(let j=0;j<=keys.length;j++){
   const u=j*w-last;
   add('wood',u,1.647,.487,.081,2.498,1.018,edge);
   if(j===keys.length)break;
   const m=u+w*.5;
   plate(keys[j],m,1.731,.147,w-.137,1.583);
   add('glass',m,1.725,.968,w-.074,1.802,.017,0xffffff);
   add('stone',m,1.681,.966,.016,1.752,.025,0x58575d);
   add('lamp',m,.864,.198,w-.122,.017,.082,0xffdc97);
   for(let k of [-1,1]){
    const U=m+w*k*.242;
    add('wood',U,.476,.946,w*.462,.463,.04,heritage?0x9d6034:0x38373c);
    add('stone',U,.514,.982,.198,.021,.046,brass);
    add('stone',U,.595,.974,.274,.065,.016,0xf0e7cd)
   }
   // Pinned labels and library mounts sit behind the glass.
   for(let k=-1;k<=1;k++){
    const U=m+k*w*.294;
    add('stone',U,.908,.584,.415,.085,.245,0xb69e83);
    add('lamp',U,.975,.636,.309,.014,.127,0xede4d3,.274)
   }
  }
 }
 function seat(r,x,y,z,a,w=3.5){
  const {add,hit,point}=joinery(r,x,y,z,a);
  hit(0,0,w,.467,.719);r.shade(x,y,z,w+.2,.911,.647,.474,-a);
  for(let j of [-1,1])add('stone',w*.363*j,.2,0,.148,.4,.621,0x393839);
  for(let j=-2;j<=2;j++)add('wood',0,.458,j*.147,w,.112,.132,0xb7834b);
  const [X,Y,Z]=point(0,0,.28);
  r.action(X,Y,Z,1.514,'坐下观展',()=>Venues.sit(r.v(...point(0,1.266,.066)),r.site.angle-a+PI,true),.317)
 }
 function stand(r,x,y,z,w,d,h,cap=0xb4a18b,guard=.816){
  r.shade(x,y,z,w+.152,d+.152,.726,.578);
  r.box(x,y+.097,z,w-.264,.194,d-.272,iron);
  r.wood(x,y+(h+.115)*.5,z,w-.034,h-.144,d-.034,0x68503d);
  r.box(x,y+h-.062,z,w,.124,d,cap);
  r.hit(x,y,z,w,h+guard,d);
  for(let s of [-1,1]){
   r.lamp(x,y+.165,z+s*(d*.5-.053),w-.065,.031,.057,light);
   r.lamp(x+s*(w*.5-.053),y+.165,z,.057,.031,d-.064,light)
  }
 }
 function welcome(r){
  // Dark slatted wall, inset wordmark and two workstations.
  for(let i=0;i<79;i++)r.wood(-35.486+i*.199,1.862,-5.519,.141,3.713,.186,i%3?0x755038:0x64402d);
  r.lamp(-27.66,3.516,-5.364,15.845,.042,.168);
  r.box(-27.139,2.28,-5.304,11.6,1.658,.197,iron);
  r.sign('LEE KONG CHIAN','NATURAL HISTORY MUSEUM     ·     NATIONAL UNIVERSITY OF SINGAPORE',-27.142,2.295,-5.191,11.44,1.564,0,'#2d2927','#fff3d1');
  const x=-27.269,z=-1.128;
  stand(r,x,0,z,7.591,1.09,1.044,0xccc2b4,0);
  for(let i=0;i<45;i++)r.wood(x+(i-22)*.166,.561,z+.541,.115,.812,.062,oak);
  r.sign('访客中心   /   INFORMATION','博物馆手册     ·     FIELD NOTES',x,.631,z+.583,3.711,.627,0,'#423833','#fff3da');
  for(let k of [-1,1]){
   const u=x+2.476*k;
   r.box(u,1.073,z,.431,.044,.268,iron);r.box(u,1.19,z,.091,.265,.058,iron);
   r.box(u,1.426,z,.691,.424,.078,iron);
   r.box(u,1.421,z+.041,.18,.056,.013,0xb3b3b4);
   for(let i=0;i<3;i++)r.box(u-.724,1.054+i*.031,z+.078,.264,.027,.364,i%2?0x92bcb9:0xe2bf89,.1*i)
  }
  const wall=joinery(r,-19.834,0,-.17,-PI/2);
  wall.sign('01      生物多样性展厅    →','BIODIVERSITY GALLERY',0,2.333,0,6.271,.827,'#20535d','#fdf8e6');
  wall.sign('1M    自然史展廊        →','HERITAGE GALLERY',0,1.361,0,6.271,.827,'#72492f','#ffe5b5');
  for(let z of [1.757,9.041])seat(r,-33.148,0,z,PI/2,4.262);
  const left=joinery(r,-35.625,0,4.193,PI/2);
  for(let [i,key]of ['forest','jurassic','pec','history'].entries()){
   let u=(i-1.5)*4.097;
   left.add('wood',u,1.831,.051,3.983,2.201,.083,walnut);
   left.plate(key,u,1.831,.097,3.841,2.019)
  }
  for(let x of [-32.677,-21.597]){
   r.round(x,.309,-1.62,.438,.618,0x887160);r.round(x,.607,-1.62,.422,.043,0x382d26);
   r.hit(x,0,-1.62,.819,1.253,.819)
  }
  for(let i=0;i<2;i++)for(let j=0;j<6;j++){
   const x=-30.79+i*1.938,z=1.125+j*1.696;
   r.round(x,.038,z,.151,.076,0x414141);r.round(x,.507,z,.032,.956,0x8c8c8c);
   r.round(x,.989,z,.066,.141,iron);
   if(j)r.box(x,.957,z-.848,.036,.102,1.676,0x28505a)
  }
  for(let x of [-30.79,-28.852])r.hit(x,0,5.349,.157,1.032,8.541);
  r.sign('生物多样性展厅   /   BIODIVERSITY    →','01     ·     DINOSAURS     /     JUBILEE WHALE',-22.622,3.103,6.708,4.781,.691,0,'#223a3c','#fbf3d7');
  for(let x of [-24.866,-20.363])r.round(x,3.617,6.708,.022,.395,iron)
 }
 function build(r){
  r.plates=[];welcome(r);
  vitrine(r,-12.144,0,-13.677,0,['forest','fronds','plants'],3.048);
  vitrine(r,-16.748,0,-4.274,PI/2,['east','birds','wings','beetles'],3.567);
  vitrine(r,-10.176,0,13.666,PI,['jurassic','fossil','shells'],3.101);
  vitrine(r,5.28,0,-13.727,0,['east','wings','beetles','fronds','birds','shells','coast'],3.489);
  vitrine(r,10.983,0,13.651,PI,['coast','reef','shells','fossil','jurassic'],3.349);
  vitrine(r,23.479,0,13.603,PI,['pec','shell'],3.288);
  vitrine(r,32.341,0,-9.585,-PI/2,['coast','reef'],3.458);
  r.sign('THE   JUBILEE   WHALE','抹香鲸    /    2015    ·    SINGAPORE',32.369,2.094,-3.178,4.69,.931,-PI/2,'#193746','#dbeced');
  seat(r,6.348,0,9.624,PI,4.481);
  seat(r,14.959,0,9.624,PI,4.481);
  stand(r,-11.344,0,-7.421,3.286,3.276,.597,0x71553b);
  r.sign('RAFFLESIA','大王花    /    RAFFLESIACEAE',-11.342,.36,-5.768,2.337,.444,0,'#4a3026','#ffeaca');
  stand(r,-10.99,0,.378,3.364,1.477,.589);
  r.sign('AMMONITES','菊石    /    CEPHALOPODA',-10.983,.347,1.125,2.188,.391);
  stand(r,24.191,0,5.993,5.354,2.532,.886,0xb99667);
  r.box(24.191,1.908,7.145,5.28,2.383,.103,0x154050);
  r.plates.push(['reef',24.191,1.937,7.081,5.147,2.24,PI]);
  r.box(24.191,3.178,5.993,5.374,.318,2.531,0x1a2429);
  for(let m of [-1,1]){
   let l=24.191+m*2.631;
   r.lamp(24.191,3.007,5.924+m*.76,4.843,.032,.199,0x8de1f9);
   for(let b of [-1,1])r.box(l,1.972,5.995+b*1.193,.073,2.174,.073,0x32323a);
   r.part('glass',l,1.947,5.99,.034,2.189,2.434,0x9de3e5)
  }
  r.part('glass',24.191,1.954,4.78,5.218,2.191,.031,0x9cddd9);
  r.sign('CORAL   REEF','珊瑚礁    /    MARINE LIFE',24.182,.509,4.716,3.269,.506,PI);
  r.sign('海洋生物    /    MARINE LIFE','04     ·     COASTAL HABITATS',24.194,1.97,7.233,4.407,.841);
  r.sign('01     /    BIODIVERSITY','生物多样性展厅    ·    从化石到雨林',-16.917,3.061,6.779,4.948,.615,PI/2,'#14434b');
  r.sign('1M    ↑    HERITAGE GALLERY','自然史展廊     /     上楼',29.729,3.222,.249,2.849,.574,PI,'#70452d')
 }
 return {joinery,vitrine,seat,stand,build}
})();
