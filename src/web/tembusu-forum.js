'use strict';
// Forum arrangement based on the photograph on p.12 of the college
// brochure. The insignia below are new geometric illustrations.
const TembusuForum=(()=>{
 const {J,ivory,white,linen,grey,walnut,oak,steel,coal}=CollegeSouth;
 const {plant}=CollegeRooms;
 const forest=0x134d3e,crimson=0xa03b2c,blue=0x263f88,brass=0xbd9a5c,Y=J;
 function banner(r,type,x,y,z,w,h,a){
  r.graphic('forum-'+type,216,326,(c,W,H)=>{
   const cx=W/2;
   c.fillStyle=['#155742','#233f80','#efb833'][type];c.fillRect(0,0,W,H);
   const pearl=type===2?'#7f2f20':'#fff9de';
   c.lineWidth=3;c.strokeStyle=pearl;
   c.strokeRect(5,5,W-10,H-10);c.lineWidth=6;
   c.beginPath();c.moveTo(41,47);c.lineTo(41,131);c.quadraticCurveTo(41,167,108,191);
   c.quadraticCurveTo(175,167,175,131);c.lineTo(175,47);c.closePath();c.stroke();
   if(!type){
    c.save();c.clip();c.fillStyle=pearl;c.fill();
    c.strokeStyle=c.fillStyle='#155742';c.lineCap='round';
    c.translate(109,190);
    const limb=(l,d,t)=>{
     c.save();c.rotate(t);c.lineWidth=2+d*1.3;c.beginPath();c.moveTo(0,0);c.lineTo(0,-l);c.stroke();c.translate(0,-l);
     if(d>0){limb(l*.69,d-1,-.51-.013*d);limb(l*.677,d-1,.536);if(d===4)limb(l*.88,d-1,.032)}
     else{c.beginPath();c.ellipse(0,-4,10,19,.45,0,tau);c.fill()}
     c.restore()
    };
    limb(43.8,4,.072);c.restore()
   }else{
    c.fillStyle=pearl;
    for(let k=0;k<7;k++){
     const t=k/7*tau;
     c.beginPath();c.ellipse(108+Math.sin(t)*23,111+Math.cos(t)*23,10,19,-t,0,tau);c.fill()
    }
   }
   c.fillStyle=pearl;c.textAlign='center';c.font='bold 32px Georgia';c.fillText(type?'UTOWN':'TEMBUSU',cx,243,197);
   c.font='bold 24px Georgia';c.fillText(type?'FORUM':'COLLEGE',cx,275,178);
   c.fillRect(70,295,76,3)
  },x,y,z,w,h,a)
 }
 function arrange(r){
  r.crowd=[];
  r.update=(dt,p,inRoom)=>{
   if(!inRoom)return;
   if(!r.dinerTime&&Wardrobe.ready)SeatedCast.add(r,true);
   if(r.dinerTime){r.dinerTime.value+=dt;r.seatLOD(p)}
  };
  // Wall linings are in front of the dark acoustic felt.
  for(let j of [-1,1]){
   for(let k=-5;k<=5;k++){
    const z=k*2.49,m=k%2===0;
    r.box(j*12.453,Y+6.134,z,.132,5.564,2.483,m?0xa0392a:0x9b372a);
    r.box(j*12.471,Y+1.732,z,.111,3.29,2.198,m?0x7f4c32:0x653422);
    r.wood(j*12.328,Y+3.311,z,.176,.258,2.509,0x653624);
    if(!m){
     r.box(j*12.325,Y+1.862,z,.201,3.107,.989,0x182527);
     for(let sign of [-1,1])r.box(j*12.225,Y+1.852,z+.521*sign,.128,3.108,.064,grey);
     r.box(j*12.285,Y+6.255,z,.173,4.704,1.058,0xf2e5d4)
    }
   }
   for(let i=-1;i<=1;i++){
    r.box(j*12.136,Y+8.651,i*5.761,.103,.097,3.89,brass);
    banner(r,i?i>0?j>0?1:2:j>0?2:1:0,j*12.114,Y+6.263,i*5.761,i?2.496:3.073,i?4.035:4.77,-j*PI/2)
   }
   // Projection wings and the amber acoustic panels at both ends.
   for(let d of [-1,1]){
    const z=d*13.594;
    r.wood(j*6.317,Y+6.387,z,12.681,5.461,.224,crimson);
    for(let i=0;i<4;i++){
     const u=j*(2.124+2.893*i);
     if(d<0)r.wood(u+.669*j,Y+1.79,z,2.81,3.664,.374,0x774932);
     r.box(u,Y+6.482,z-.131*d,.487,4.58,.132,0xe5dccb)
    }
   }
   r.box(j*8.477,Y+5.922,12.574,6.227,5.248,.123,darkBrown);
   r.box(j*8.477,Y+5.921,12.488,6.111,5.072,.054,0xe9e7de);
   r.print.sign('TEMBUSU FORUM',j*8.477,Y+6.254,12.416,5.794,2.876,PI,'#e9e7de','#28514b','UNIVERSITY TOWN');
   r.box(j*8.472,Y+8.617,12.523,6.584,.166,.299,steel);
   r.box(j*11.378,Y+4.119,11.641,.776,1.872,.784,coal)
  }
  r.box(0,Y+2.611,12.736,9.847,4.193,.438,forest);
  r.print.sign('TEMBUSU',-.911,Y+3.314,12.504,6.301,1.641,PI,'#154f3d','#fffdea','COLLEGE');
  banner(r,0,3.232,Y+3.132,12.497,1.661,2.49,PI);
  for(let j=0;j<4;j++){
   const u=(j-1.5)*1.884;
   chair(r,u,Y+.678,11.211,false);
   r.crowd.push([u,Y+.68,11.211,1,(j+2)%4]);
   r.box(u,Y+1.066,10.428,1.908,.772,.862,forest);
   r.wood(u,Y+1.452,10.43,1.91,.048,.89,0x815739);
   r.box(u,Y+1.544,10.141,.496,.134,.085,ivory);
   r.part('rod',u+.489,Y+1.56,10.488,.05,.168,.049,0x74a9a5);
   r.beam([u-.446,Y+1.486,10.41],[u-.241,Y+1.755,10.653],.017,coal,'rod');
   r.part('soft',u-.241,Y+1.765,10.667,.024,.026,.056,coal)
  }
  r.hit(0,Y+.676,10.434,7.621,.816,.897);
  for(let i of [-1,1]){
   plant(r,i*8.478,Y+.671,10.81,2.141);
   for(let k=0;k<4;k++){
    let u=i*(2.183+k*.769);
    r.box(u,Y+.808,9.691,.781,.267,.479,0x244433);
    for(let f=0;f<15;f++){
     const v=u+.681*(r.rand()-.5),z=9.651+.33*(r.rand()-.5);
     let h=Y+.998+.248*r.rand();
     r.part('soft',v,h-.121,z,.076,.166,.048,f%2?0x3d672c:0x477345,r.rand()*6.14,.273,r.rand()-.49);
     r.part('soft',v,h,z,.077,.051,.076,f%2?0xedbd27:0xffdf50)
    }
   }
  }
 }
 const darkBrown=0x472820;
 // Upholstered blue banquet seats with a narrow champagne frame.
 function chair(r,u,y,z,front){
  const k=front?-1:1;
  r.part('frSeat',u,y,z,1.04,1.015,1,brass,front?PI:0);
  r.part('frCushion',u,y+.457,z,.449,.077,.381,blue);
  r.part('frCushion',u,y+.684,z+.206*k,.349,.374,.098,blue,0,.111*k);
  r.part('soft',u,y+.841,z+.229*k,.182,.121,.054,blue);
  if(!front)return;
  r.shade(u,y,z,.469,.434,.668,.413)
 }
 function row(r,u,y,v,n,side,i){
  chair(r,u,y,v,true);
  if(!i||i===10)return;
  if(i===6&&n%4===0){
   r.npcAt('tcf'+n+(side>0?'a':'b'),u,y+.012,v,PI,side>0?'walker':'hiker','同学','在听书院论坛','reading');
   Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.023})
  }else if(r.rand()<(n<7?.778:.541)){
   const f=(3*i+n+Math.floor(n/3)+(side<0?2:0))%4;
   r.crowd.push([u,y+.006,v,-1,f])
  }
 }
 return {arrange,row}
})();
