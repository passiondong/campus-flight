'use strict';
// Academic corridors and sight lines behind the public lobbies. The
// end-to-end student route stays open. No private workspaces are modelled.
const ComputingLink=(()=>{
 const {ceiling,table}=ComputingFoyer;
 const H=4.277,wall=0xebe7df,black=0x333636,slate=0x485759,teak=0x996843,
  rose=0x95553b,steel=0x7e867f,silver=0xb6b7b2,ink=0x26364c,glass=0x294744;
 function partition(r,x,z,X,Z,y,style=0){
  const {q,t,w}=ArtsLink.axis(x,z,X,Z);
  const part=(i,h,v,w,b,d,c,k='stone')=>r.part(k,...q(i,y+h,v),w,b,d,c,-t);
  r.hit(...q(w*.5,y),w,4.095,.291,false,t);
  part(w*.5,2.071,0,w,4.142,.272,wall);
  part(w*.5,.071,.12,w,.161,.157,0x474740);
  if(!style||w<1.95)return;
  if(style===2){
   const n=Math.round(w/1.887);
   part(w*.5,1.515,.164,w,2.993,.144,0xc1a382,'wood');
   for(let i=0;i<n;i++){
    const d=w/n,u=(i+.5)*d;
    part(u,1.176,.256,d*.96,2.287,.079,0x896c56);
    for(let k of [-1,1]){
     part(u+k*d*.233,1.175,.295,d*.448,2.164,.061,0xbfa282,'wood');
     part(u+k*d*.073,1.069,.364,.028,.258,.061,0x48413e);
     part(u+k*d*.236,1.698,.343,d*.127,.467,.037,0x55858a)
    }
    part(u,2.515,.247,.618,.204,.127,slate)
   }
   return
  }
  if(style===3){
   const n=Math.max(2,Math.round(w/.419));
   for(let i=0;i<n;i++)for(let j=0;j<4;j++){
    let x=w*(i+.5)/n,h=j*.397+.235;
    part(x,h,.328,w/n-.012,.389,.401,(i+j)%5?0xe4e2dd:0xbac7c9);
    part(x+.104,h,.548,.021,.078,.052,black);
    part(x-.047,h+.153,.551,.136,.026,.048,ink)
   }
   part(w*.5,1.668,.34,w,.079,.488,silver);
   return
  }
  const n=Math.floor(w/2.079);
  for(let i=0;i<n;i++){
   const u=w*(i+.5)/n,l=w/n;
   if(i%4===1){
    part(u,1.351,.208,l-.093,2.694,.181,teak,'wood');
    part(u,1.176,.338,1.347,2.332,.083,black);
    part(u,1.143,.413,1.238,2.217,.088,0x825436,'wood');
    part(u,1.563,.465,.182,.741,.051,glass);
    part(u+.433,.913,.499,.141,.044,.108,silver);
    part(u,2.5,.324,.713,.198,.111,ink)
   }else{
    part(u,1.485,.175,l-.219,1.381,.143,slate);
    part(u,1.489,.252,l-.289,1.283,.041,glass);
    for(let j=0;j<5;j++)part(u,.918+.186*j,.281,l-.344,.042,.062,0x597173);
    part(u,1.471,.288,.058,1.274,.068,slate)
   }
  }
 }
 function upper(s,r){
  // Row of paired timber doors behind the stepped-up learning space.
  partition(r,-5.967,-7.201,-3.477,-7.201,H,2);
  partition(r,-3.477,-7.201,2.429,-7.201,H,3);
  partition(r,2.429,-7.201,11.547,-7.201,H,2);
  partition(r,11.547,-7.201,16.003,-7.201,H,3);
  partition(r,16.003,-7.199,16.003,4.164,H,1);
  partition(r,15.983,4.132,34.722,4.132,H,2);
  partition(r,20.37,10.301,20.37,4.161,H,0);
  r.wall(-13.716,-.006,.277,15.123,H,3.976,wall);
  r.wall(-8.506,-5.669,.27,3.17,H,3.871,teak,'wood');
  for(let j=0;j<8;j++)r.wood(-8.389,H+.281+j*.349,-5.793,.115,.28,2.826,0xc79c64);
  partition(r,-13.829,-6.366,-13.829,7.559,H,1);
  partition(r,-32.367,7.623,-29.891,7.623,H,1);
  for(let i=0;i<7;i++)r.wood(-13.413,H+1.557,-1.933+i*1.112,.104,2.94,1.087,0xc49053);
  for(let j=0;j<11;j++)r.box(-13.304,H+.316+j*.232,.818,.051,.06,6.479,0x87592d);
  // Bench and four public notice sheets along the wall outside Cerebro.
  r.wood(-12.847,H+.458,5.576,.568,.072,3.5,teak);
  r.hit(-12.833,H,5.568,.56,.486,3.503);
  for(let j=0;j<4;j++){
   let z=4.39+j*.827;
   r.box(-13.56,H+1.962,z,.064,.95,.677,wall);
   r.box(-13.513,H+2.22,z,.035,.233,.61,[0xbf6662,0x845a41,0x498775,0x6c6a95][j]);
   for(let k=0;k<3;k++)r.box(-13.478,H+2.018-.111*k,z,.024,.026,.489,slate);
   r.box(-12.831,H+.218,z,.463,.432,.053,steel)
  }
  for(let a of [-1,1]){
   let u=-8.922+a*.193;
   r.wood(u,H+.211,-9.584,.191,.467,4.827,teak)
  }
  ceiling(r,-32.318,-13.821,-6.713,7.514,H);
  partition(r,-27.137,-20.092,-27.137,-6.687,H,1);
  partition(r,-27.073,-6.684,-14.254,-6.684,H,1);
  partition(r,-14.253,-6.694,-14.253,-20.059,H,1);
 }
 function back(r){
  // Narrower ground-floor connecting hall with a brown floor and
  // dropped light panels, beyond the internal glass threshold.
  ceiling(r,-12.394,-3.21,-2.19,15.976,0,3.097,3.144);
  for(let [u,v,x,z]of [[-11.819,12.047,-11.819,3.643],[-11.819,3.644,-32.471,3.644],[-4.941,8.895,-4.941,16.056]]){
   partition(r,u,v,x,z,0,1)
  }
  // The real L1 plan has a north-south passage to the eastern
  // cross-corridor. Keep the studio closed on the opposite side.
  partition(r,-4.9,-1.371,15.238,-1.371,0,1);
  partition(r,20.276,-1.371,34.891,-1.371,0,1);
  partition(r,15.229,9.543,15.229,-1.316,0,1);
  partition(r,20.284,-1.317,20.284,9.532,0,1);
  partition(r,-4.941,9.541,15.229,9.541,0,1);
  partition(r,20.279,9.531,34.862,9.531,0,1);
  partition(r,-3.602,15.879,-3.602,9.577,0,0);
  ceiling(r,-3.194,34.754,9.481,15.896,0,3.753,3.349);
  ceiling(r,15.183,20.375,-1.649,9.488,0,2.671,4.563);
  r.box(17.774,3.246,9.541,5.204,.983,.315,wall);
  r.box(17.774,3.246,-1.362,5.205,.983,.315,wall);
  r.print.sign('←   LOBBY     /     PRINTING     /     B1   ↑',17.774,2.963,9.712,4.354,.391,0,'#20385c','#fff9e9');
  r.print.sign('COM2     /     LINKWAY     ↰',17.774,2.963,-1.529,3.556,.39,PI,'#1c375c','#fcf6ea');
  BizJunction.pinboard(r,7.334,15.831,0,5.367,PI);
  BbaLink.sit(r,7.317,15.373,0,0,'在长椅上等候',4);
  partition(r,-32.531,9.294,-11.955,9.294,0,2);
  partition(r,-32.527,-.069,-11.896,-.069,0,2);
  partition(r,-32.507,-9.668,-15.018,-9.668,0,1);
  partition(r,-7.912,-9.668,18.013,-9.668,0,1);
  partition(r,21.073,-9.668,34.495,-9.668,0,1);
  partition(r,-11.786,3.619,-11.786,-9.46,0,2);
  ceiling(r,-11.62,34.688,-9.457,-1.621,0);
  ceiling(r,-32.373,-11.847,9.421,15.927,0);
  ceiling(r,-32.373,-11.931,-9.511,-.158,0);
  for(let j=0;j<6;j++){
   const z=3.791+1.883*j;
   r.wood(-10.283,.496,z,.45,.081,1.756,teak);
   r.box(-10.417,.754,z,.061,.447,1.76,slate);
   for(let k of [-1,1])r.box(-10.314,.259,z+k*.639,.104,.517,.069,black);
   r.hit(-10.292,0,z,.586,.988,1.771)
  }
 }
 function third(r){
  // The earlier model had the top slab only as part of the exterior.
  // Continue the COM2 walk at the same height, through the quiet office
  // strip to the lift. Closed office fronts stand in for private rooms.
  const U=8.561;
  for(let [x,X,z,Z]of [[-28.32,34.997,9.791,16.199],[-16.767,-3.398,16.199,24.029]]){
   const a=(x+X)/2,b=(z+Z)/2;
   r.part('tile',a,U-.027,b,X-x,.083,Z-z,0xc7c6bc);
   r.hit(a,U-.297,b,X-x,.297,Z-z,true);
   ceiling(r,x,X,z,Z,U,3.847,3.243)
  }
  for(let [x,z,X,Z,room]of [[-28.054,10.253,34.971,10.253,8],[34.979,16.08,-3.487,16.08,6],[-3.51,16.086,-3.51,23.96,1],[-16.786,16.071,-28.062,16.071,1],[-28.076,16.056,-28.076,10.237,1],[-3.509,23.964,-16.799,23.964,0],[-16.754,23.977,-16.754,20.574,0]]){
   const {w,t,q}=ArtsLink.axis(x,z,X,Z);
   r.hit(...q(w*.5,U),w+.044,3.963,.216,false,t);
   r.box(...q(w*.5,U+1.994),w+.059,3.981,.224,wall,-t);
   r.box(...q(w*.5,U+.072,.127),w,.129,.084,slate,-t);
   for(let j=0;j<room;j++){
    const u=w*(j+.5)/room;
    HonAccess.door(r,...q(u,U,.129),-t);
    r.box(...q(u+1.186,U+1.488,.154),.424,.266,.059,ink,-t)
   }
  }
  r.wall(-20.36,18.409,.351,4.719,U,4.031,wall);
  r.wall(-16.751,16.244,.369,.494,U,3.901,wall)
  r.wall(-16.733,18.52,.452,4.942,U+3.283,.772,wall);
  for(let u of [-9.514,21.698]){
   ArtsLink.boards(r,u,U+2.811,13.079,PI/2,3.157,['LIFT    /    LEVEL  3    ↑','←    COM1'],['COM2     ↑','LEVEL     3']);
   for(let k of [-1,1])r.round(u,U+3.236,13.079+k*1.231,.023,.497,black)
  }
  BizJunction.pinboard(r,-9.767,23.811,U,6.079,PI);
  BbaLink.sit(r,-9.693,23.274,U,0,'在三楼等同学',4);
  r.buttonSign('COM1  /  LEVEL 3','↓  LIFT   /   FOYER',-15.619,U+2.571,15.959,2.05,.417,PI);
  r.wall(-15.622,16.019,2.117,.19,U+2.256,.981,wall)
 }
 return {upper,back,third,partition}
})();
