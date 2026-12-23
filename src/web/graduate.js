'use strict';
// Chang'an student housing. These are exterior interpretations of the project
// photographs. Individual balcony partitions and rooftop equipment are illustrative.
function residentialPaths(c){
 for(let b of D.b.filter(b=>b.phase)){
  c.save();c.translate(b.x,b.z);c.rotate(.48);
  const patch=(x,z,w,d,color)=>{c.fillStyle=color;c.fillRect(x-w/2,z-d/2,w,d)};
  const p=new Site(b,-1,null,null,null,.48);
  c.beginPath();outline(p).forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.closePath();c.lineWidth=8.69;c.strokeStyle='#c9bea8';c.stroke();
  if(b.id===1434536794)patch(-1.25,27,62,26.3,'#c8b7a8');
  if(b.phase===3)patch(1.52,14.22,9.83,12.31,'#d5cbbb');
  if(b.phase===1||b.phase===2){
   patch(4,b.a>2400?40:17.87,12.25,12.5,'#c9b9a4')
  }
  if(b.phase===4){
   patch(1,-14.71,96.6,6.99,'#d6c4ad');
   patch(1,14.36,96.6,6.41,'#d2c2af')
  }
  c.restore()
 }
}
function hallsXDU(s){
 const b=s.b,site=b.phase,n=b.l,h=b.h,cream=0xf0ebe5,brick=0xb87554,roof=0xaaa6a0,metal=0x8f999a;
 const tone=site===4?0xc6aca0:site===3?0xe9e9ea:0xdca88b;
 const wall=site===4?0xa88372:site===3?0xe4dfd8:0xad6851;
 const end=site===3?0xd8dddf:0xb1765a;
 const p=outline(s),bottom=Math.min(-.8,...b.p[0].map(([x,z])=>height(x,z)-s.base-.29));
 s.mass(p,bottom,-bottom,0,0x938880,null);
 s.mass(p,0,h,n,tone,roof,site===3?2:1);
 const turn=p.reduce((sum,[x,z],i)=>{let [u,v]=p[(i+1)%p.length];return sum+x*v-z*u},0)>0?PI:0;
 const doors=[];
 for(let j=0;j<p.length;j++){
  const [x,z]=p[j],[u,v]=p[(j+1)%p.length];
  const F=setAxis(s,(x+u)*.5,(z+v)*.5,Math.atan2(v-z,u-x)+turn);
  const W=Math.hypot(u-x,v-z),front=Math.abs(u-x)>Math.abs(v-z);
  F.box(0,h+.14,.063,W+.56,.51,.62,cream);
  if(W<8)continue;
  const long=front&&W>34;
  if(!long){
   let gap=W>19&&site<3?5.84:2.31;
   for(let side of [-1,1]){
    F.box(side*(gap+W)*.25,h*.5,.18,(W-gap)*.5,h+.19,.56,site===4?cream:end);
    F.box(side*(W/2-.14),h*.5,.31,.57,h+.24,.74,cream)
   }
   if(W>18){
    F.box(0,h*.52,.25,1.45,h*.98,.61,0x80695f);
    for(let k=1;k<n;k++)F.box(0,k*h/n,.53,W,.16,.29,cream)
   }
   continue
  }
  const slots=site===3?6:Math.max(4,Math.round(W/(site===4?6.34:6.53))),step=W/slots;
  const warmSide=Math.cos(F.angle-s.angle)>.5;
  const main=warmSide&&((z+v)*.5>0||W>64);
  if(main)doors.push({F,W,step,slots,depth:(z+v)*.5});
  for(let k=0;k<=slots;k++){
   const q=(k-slots*.5)*step;
   let w=site===4?.5:site===3?1.34:1.01;
   let depth=site===4?1.96:site===3?1.28:1.52;
   let paint=site===3||site===4&&k%4===0?cream:wall;
   if(k===0||k===slots)w+=.29;
   F.box(q,h*.5,.6,w,h+.49,depth,paint);
   if(site<3||site===4&&k%3===1){
    F.box(q-.22,h*.54,1.25,.18,h*.929,.23,cream);
    for(let i=1;i<n;i++)F.box(q,h*i/n,1.31,w+.09,.121,.32,cream)
   }
   if(k===slots)continue;
   const a=q+step*.5;
   if(site===3){
    const full=k===1||k===4;
    if(full){
     F.box(a,h/2,.41,step-1.05,h,1.01,0xe5e4e2);
     F.box(a,h/2,.79,1.26,h,.49,0x4c6679);
     F.box(a,h+1.89,-2.04,step+.21,4.03,7.25,0xecece9);
     F.box(a,h+2.59,1.64,1.28,2.5,.36,0x547083)
    }else{
     F.box(a,h/2,.61,.37,h,1.31,0xf0efe8);
     for(let i=1;i<n;i++)F.box(a,h*i/n,.41,step,.241,.78,0x98948a)
    }
   }else{
    const [X,Z]=F.pt(a,0);
    for(let i=1;i<n;i++)dormRows.push([X,s.base+h*i/n,Z,(step-.49)/5.89,1,1,0xffffff,-F.angle]);
    if(site<3){
     F.box(a,h+1.95,.46,step+.07,.38,.84,brick);
     F.box(q,h+1.01,.51,.95,2.23,.96,brick);
     if(k===slots-1)F.box(q+step,h+1.01,.51,.95,2.23,.96,brick)
    }
   }
  }
  if(site===4)for(let i=1;i<=n;i++){
   F.box(0,i*h/n-.161,1.21,W+1,.41,.96,cream);
   F.box(0,i*h/n+.29,1.28,W+.85,.53,.19,0xab8070)
  }
  if(W>36&&warmSide)for(let side of [-1,1]){
   let q=W*.275*side;
   F.box(q,h+.86,-6.62,6.13,1.63,5.27,site===4?0x9f867a:wall);
   F.box(q,h+1.72,-6.62,6.31,.21,5.46,0xc3c1b7);
   roofUnit(F,q,-6.71,h+1.93,2.77)
  }
  if(site<3&&warmSide){
   for(let i=0;i<6;i++){
    let a=(i-2.5)*5.4;
    F.box(a,h+.53,-2.09,5.31,.87,2.97,0xbec4c2);
    F.box(a,h+1.01,-2.09,5.15,.1,2.72,0x45677c);
    for(let u of [-1.53,0,1.53])F.box(a+u,h+1.09,-2.09,.069,.077,2.72,cream)
   }
  }
 }
 doors.sort((a,b)=>b.depth-a.depth);
 if(!doors.length)return;
 const {F,W,slots,step}=doors[0];
 const q=slots%2===0?step*.5:0;
 F.box(q,1.59,1.12,6.65,3.21,2.41,site===4?0x8f6951:wall);
 F.box(q,3.36,2.64,7.51,.44,4.63,cream);
 for(let side of [-1,1])F.box(q+side*3.42,1.54,4.49,.27,3.27,.31,0x707770);
 lobby(F,q,2.36,.08,4.52,2,metal,0x325163,2.73);
 F.box(q,3.52,4.94,7.49,.81,.21,0x3d4950);
 const title=site===4?'23 号学生公寓':site===3?'生活公寓':site===1?'研究生公寓一期':'研究生公寓二期';
 F.sign(title,q,3.5,5.09,6.78,.91);
 const low=Math.min(.01,height(...F.pt(q,4.94))-s.base);
 if(low<-.42)F.stairs(q,5.16,6.45,.086,Math.ceil(-low/.17),.347,2.53);
 deckSlab(F,q,3.49,6.45,3.11,.072,1.27,0xc5bfb7);
 for(let ax of [-1,1]){
  const u=q+ax*8.26;
  planter(F,u,height(...F.pt(u,2.71))-s.base,2.71,7.21,1.34,.54,0x907a6b,0x749544,23)
 }
 if(b.id===1434536794){
  for(let j=0;j<10;j++)for(let k=0;k<4;k++){
   let x=j*5.67-26.71,z=k*4.72+7.81;
   const y=height(...F.pt(x,z))-s.base;
   F.box(x,y+.028,z,5.43,.064,4.41,0xba6855)
  }
  const f=setAxis(F,-21,23);
  for(let j=0;j<8;j++){
   const x=(j-3.5)*3.69,y=height(...f.pt(x,0))-f.base;
   f.box(x,y+2.86,0,3.64,.13,6.68,0x87aaab);
   f.box(x,y+2.71,0,.12,.22,6.92,metal);
   for(let side of [-1,1])f.box(x,y+1.31,side*2.73,.115,2.9,.115,iron)
  }
 }
}
