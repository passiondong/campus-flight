'use strict';
// These two interiors borrow the construction of LT31. They differ
// in footprint, aisle count, seat spacing, pitch, front wall and exits.
const PairLecture=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  linen,shadow,black,paper,copper,ruby}=LimTjoe;
 const {west,slate,plaster,brass}=SciencePair;
 const {tread,seat,axis,podium,stack}=ScienceLecture;
 function row(r,m,j){
  const {first,num,pitch,seat:space,rise,half,z}=m,wide=num===28;
  const x=first+(j+.5)*pitch,y=(j+1)*rise,rot=-PI/2;
  const n=j<5?7:8;
  const banks=wide?[[0,10],[-6.271,5],[6.271,5]]:[[-3.026,n],[3.026,n]];
  const aisle=wide?[[3.915,1.562],[-3.915,1.562],[8.711,1.785],[-8.711,1.785]]:[[0,1.24],[6.074,1.289],[-6.074,1.289]];
  const carpet=wide?0x4d585e:0x615c58;
  const tones=wide?[0x287373,0x296c70,0x22666a,0x286064]:[0x964656,0x8a3c49,0xa54c4b,0x91494a];
  for(let [v,count]of banks){
   const wid=space*count,t=z+v;
   tread(r,x,y,t,rot,wid,pitch+.022,rise,carpet);
   r.hit(x,y-.051,t,wid-.071,1.036,.989,false,rot);
   for(let i=0;i<count;i++){
    const d=t+((count-1)*.5-i)*space;
    seat(r,num,j,i,x+.061,y,d,rot,tones[(i+j)%4],space,!i?-1:i===count-1?1:0)
   }
   if(!wide&&n===7){
    for(let i of [-1,1])tread(r,x,y,t+i*2.287,rot,.332,pitch+.034,rise,carpet)
   }
  }
  for(let [v,w]of aisle)for(let i of [0,1]){
   tread(r,x+(i-.5)*pitch/2,y-(1-i)*rise/2,z+v,rot,w,pitch/2,rise/2,carpet,true)
  }
 }
 function soffit(r,m){
  const {x,end,z,first,pitch,head,half:w,num}=m,l=end-x,wide=num===28,h=15*m.rise;
  const back=first+pitch*15;
  r.floor((end+back)/2,z,end-back+.092,w*2-.118,h,.331,wide?0x525758:0x594f4b,'carpet');
  r.wall(end-.116,z,.257,2*w-.301,h,head-h-.079,slate,'limFelt');
  for(let i=0;i<12;i++){
   const a=(i-5.5)*w/6;
   r.part(i%3?'wood':'limFelt',end-.296,h+2.264,z+a,.149,4.531,w/6-.034,i%3?(wide?0xbd9665:0x9e6d45):slate)
  }
  for(let i=0;i<8;i++){
   const a=x+(i+.5)*l/8,t=head-1.264+.154*i;
   r.box(a,t,z,l/8-.032,.241,w*2-.094,wide?0xd1cec3:0xd8cebc);
   r.box(a+l/16,t+.159,z,.052,.672,w*2-.156,grey);
   const k=wide?3:2;
   for(let j=-k;j<=k;j++){
    const d=z+w*j/(k+.7);
    r.box(a,t-.138,d,1.779,.061,.381,smoke);
    r.lamp(a,t-.176,d,1.714,.046,.313,0xfffae9);
    if((i+j)%3===1){
     for(let u=0;u<4;u++)r.box(a-1.243,t-.127-.034*u,d,.591-u*.071,.042,.629-.071*u,u%2?stone:steel)
    }
   }
   for(let s of [-1,1]){
    let off=z+s*(w-.167);
    if(!wide&&s<0&&i<2)continue;
    r.part(i%2?'limFelt':'wood',a,head*.5,off,l/8-.068,head-.051,.103,i%2?(wide?0x607174:0x706461):(wide?0xb9a285:0xcfbea3));
    r.box(a,3.398+.249*i,off-s*.072,l/8+.008,.144,.108,black);
    if(i%3===0)r.lamp(a,3.476+.249*i,off-s*.131,2.15,.062,.049,0xffdeb1)
   }
  }
  const p=first+7.283;
  r.round(p,head-.984,z,.048,1.121,steel);
  r.box(p,head-1.441,z,.922,.089,1.077,black);
  r.box(p,head-1.64,z,.822,.349,.973,0x2c3036);
  r.lamp(p-.433,head-1.648,z-.242,.081,.125,.156,0xdaf9fc)
 }
 function dais(r,m){
  const {x,z,half:w,screen,num,first}=m;
  const wide=num===28,x0=x+2.345,z0=z+(wide?5.473:4.107);
  const right=w-1.634;
  r.wall(x0,z,.256,2*right,0,6.972,slate,'limFelt');
  r.floor(x0+1.193,z,2.377,2*right,.194,.241,wide?0xb3865f:0xba9067,'wood');
  r.floor(x0+2.569,z,.421,2*right,.084,.127,0x997961,'wood');
  for(let d of [-1,1]){
   r.print.sign('EXIT',x0+.245,3.041,z+d*(right+.662),1.122,.424,PI/2,'#1a6654','#f3ffef');
   r.box(x0,5.083,z+d*(w-1.419),.371,3.401,2.404,slate);
   r.lamp(x0-1.23,3.58,z+d*(w-1.821),.412,.128,1.371,0xffedc7)
  }
  const f=x0+.253;
  stack(r,f,3.449,z,-PI/2,screen,screen*.5625,num);
  r.print.sign('L T   '+num,f+.064,3.449,z,screen-.026,screen*.5625-.027,PI/2,wide?'#1d4249':'#4c2a39','#f7f0d9','FACULTY OF SCIENCE   /   KENT RIDGE');
  const rostrum=f+1.081;
  podium(r,rostrum,.205,z0,-PI/2);
  r.projection=ScienceTalk.mount(r,num,PI/2,screen,wide?[1,2,0]:[2,0,1],
   p=>p.x>x0&&p.x<x0+2.592&&Math.abs(p.z-z)<right,
   [[rostrum-.842,.202,z0],[rostrum,.198,z0-1.598],[rostrum+.944,.196,z0]])
 }
 function build(s,r,m){for(let j=0;j<15;j++)row(r,m,j);soffit(r,m);dais(r,m)}
 return {build}
})();
