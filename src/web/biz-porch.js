'use strict';
// Raised entrances to both theatres. The north and south walks share
// a level at the landing facing LT18 and at the foot of LT19.
const BizPorch=(()=>{
 const {M,L,U,V,T}=BizTwo;
 const {axis,deck,ground,boards,fence,shellBox:box}=ArtsLink;
 const {pier,sit,ceiling}=BbaLink;
 const white=0xeee9dc,putty=0xd7ceba,steel=0x818889,blue=0x183554,grey=0x949994,
  pale=0xe3dfd8,rail=0x727777,steel2=0x6e736e,side=0xb7b4aa,wood=0xac7b4f;
 function port(s,r,x,z,d,w,ends=true,abuts=false){
  const a=z+.5*d,b=z-.5*d;
  deck(s,r,x,a,x,b,L,w,side,.361);
  ceiling(s,r,x,a,x,b,L,w,3.199,true);
  box(s,x,L+3.401,z,w+.041,.394,d+.049,white);
  box(s,x,L+3.604,z,w-.154,.073,d+.062,0xb0b4ae);
  r.hit(x,L+3.205,z,w,.446,d,false);
  for(let k of [-1,1]){
   if(abuts&&k===-1)continue;
   const u=x+k*(w*.5-.121);
   if(ends||k===-1)fence(s,r,[u,a],[u,b],L,rail);
   for(let j=0;j<5;j++){
    const v=lerp(a-.418,b+.432,(j+.231)/4.437);
    if(!ends&&k===1&&v>-14.231)continue;
    pier(s,r,u,v,L+3.268,.347)
   }
   box(s,u,L+3.737,z,.133,.389,d+.116,white)
  }
 }
 function back(s,r){
  port(s,r,20.437,-23.227,25.922,4.886,false);
  fence(s,r,[18.115,-10.443],[22.764,-10.443],L,rail);
  // A return rail over the planted void. Leave the side exit unobstructed.
  fence(s,r,[22.526,-36.136],[22.526,-14.033],L,rail);
  boards(r,20.366,L+2.636,-33.801,PI,3.214,['LT18    ↑','UPPER   ENTRANCE'],['BIZ2    →','←    COM2  /  LT19']);
  boards(r,20.411,L+2.617,-16.286,PI,3.142,['←    LT18','LECTURE    THEATRE'],['BIZ2   /   LEVEL 3','COM2   •   LT19   ↑']);
  // The long side of the foyer serves the lower COM2 entrance.
  // Split at Stair 1, rather than burying the handrail and the
  // overhead sign in its intermediate landing.
  port(s,r,15.973,-51.946,22.336,4.393);
  port(s,r,16.376,-68.282,10.342,3.587,true,true);
  boards(r,15.976,L+2.598,-44.046,0,3.174,['COM2  B1    ↑','UPPER   FOYER  /  STAIRS'],['BIZ2    ←','LT18  /  LT19    ←']);
  boards(r,16.355,L+2.594,-69.698,0,2.878,['←   COM2   B1','LT19   /   BIZ2    →'],['LT18    ↑','BIZ2    /    LT19']);
  fence(s,r,[41.082,-40.771],[46.085,-40.771],L,grey);
  sit(r,44.034,-40.154,L,PI,'在走廊坐下')
 }
 // Glazing to both planted courts. Slender transoms and diagonal
 // stiffeners keep the shared arched volume open above the stairs.
 function flank(s,r,x,k){
  const a=axis(x,-40.849,x,-58.962),{p,t,w,q}=a;
  for(let j=0;j<5;j++){
   const u=w*j/5,v=w*(j+1)/5,z=a.p(u)[1];
   pier(s,r,x,z,L+4.688,.375);
   r.wall(x,a.p((u+v)/2)[1],.161,v-u,L,1.023,white);
   r.wood(x-k*.119,L+1.049,a.p((u+v)/2)[1],.393,.086,v-u,wood);
   HonSkin.glazing(s,r,null,a,u+.189,v-.19,L+1.116,L+4.362,true,0x9fb6b4);
   r.beam(q(u,L+3.879),q(u,L+5.052,-k*1.111),.078,steel,'rod')
  }
  box(s,x,L+4.639,-49.837,.424,.456,18.182,white);
  box(s,x,L+4.868,-49.818,.566,.096,18.253,grey);
  for(let j=0;j<6;j++){
   const z=-41.722-3.226*j;
   box(s,x,L-.203,z,.706,.382,.649,putty);
   box(s,x,L-1.167,z,.453,1.943,.482,side)
  }
 }
 function arch(s,r){
  const a=24.069,b=37.614,z=-49.788,w=b-a,x=(a+b)/2,d=18.143;
  deck(s,r,x,-40.791,x,-58.817,L,w,side);
  r.part('quarry',x,L-.033,z,w,.091,d,0x8f5948);
  flank(s,r,a,-1);flank(s,r,b,1);
  for(let k of [-1,1]){
   const u=x+k*6.091;
   box(s,u,L-.684,z,.561,.871,d,putty);
   box(s,u,L-1.119,z,.648,.161,d,grey)
  }
  BizLecture.barrel(s,r,x,z,w+.278,d+.396,L+4.887,1.403);
  const high=u=>L+4.701+1.393*(1-4*u*u/(w*w));
  for(let i=0;i<14;i++){
   const u=w*(i/14-.5),v=u+w/14,t=Math.atan2(high(v)-high(u),v-u),m=x+(u+v)*.5,h=.5*(high(u)+high(v));
   r.part('stone',m,h,z,Math.hypot(v-u,high(v)-high(u))+.035,.148,d+.126,white,0,0,t);
   if(i!==0)r.box(x+u,high(u)-.099,z,.043,.055,d,grey);
   if(i===3||i===10)for(let j=0;j<4;j++){
    const p=z+4.287*(j-1.5);
    r.box(m,h-.173,p,.153,.094,3.443,rail);
    r.lamp(m,h-.241,p,.123,.056,3.261,0xfffaec)
   }
  }
  // Half-moon end above the bridge roof.
  for(let i=0;i<28;i++){
   const u=w*((i+.5)/28-.5),top=high(u);
   box(s,x+u,(top+L+3.449)*.5,-40.898,w/28+.051,top-L-3.238,.316,white);
   r.box(x+u,L+3.971,-41.069,w/28-.016,.526,.092,0x9aa19e)
  }
  for(let j=0;j<5;j++){
   const v=-42.044-j*3.991;
   for(let i=0;i<10;i++){
    const u=w*(i/10-.5),l=u+w/10;
    r.beam([x+u,high(u)-.181,v],[x+l,high(l)-.181,v],.051,rail,'rod')
   }
   r.beam([a,L+4.631,v],[b,L+4.631,v],.097,steel);
   for(let k of [-1,1]){
    r.beam([x,L+4.637,v],[x+k*2.998,L+5.673,v],.043,steel,'rod');
    r.round(x+k*3.126,L+5.19,v,.041,1.113,rail)
   }
  }
  boards(r,x,L+2.919,-43.23,0,4.561,['LT19    ↑','LOWER   ENTRANCE'],['←    BIZ2    /   L3','LT18    /   COM2   →']);
  for(let k of [-1,1]){
   const u=x+6.112*k;
   for(let j=0;j<2;j++){
    sit(r,u,-45.564-6.046*j,L,-PI*.5*k,'在讲堂外坐下',4);
    BizFoyer.plant(r,u-k*.053,L,-48.51-6.104*j,1.419,0xae8564)
   }
  }

 }
 function planted(s,r){
  const n=courtNursery(s);
  for(let [x,z,c]of [[44.183,-49.499,1],[44.826,-60.943,-1],[43.879,-25.861,1],[20.265,-54.201,-1]]){
   n.palm(x,ground(s,x,z),z,c>0?7.827:9.664,1.757)
  }
  for(let j=0;j<15;j++){
   const z=-42.567-j*1.739;
   for(let k of [-1,1]){
    const u=k===1?44.761+1.681*Math.sin(j*.946):20.346+.911*Math.cos(j);
    n.shrub(u,ground(s,u,z)+.816,z,1.494,1.271,1.692,j%3?0x5e6e41:0x748641,j*.751)
   }
  }
  n.bind(131)
 }
 function build(s,r){back(s,r);arch(s,r);planted(s,r)}
 return {build}
})();
