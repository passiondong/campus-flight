'use strict';
let dormRows=[];
function dormBalcony(rich){
 const kit=new ModelParts(),pale=0xf3eadc,grey=0x949d9b;
 kit.cuboid(0,.095,.48,5.89,.19,1.11,pale);
 kit.cuboid(0,1.12,.992,5.81,.078,.071,0xcbd1d0);
 if(rich){
  kit.cuboid(0,.42,.979,5.91,.062,.062,0x9fa7a8);
  for(let j=-5;j<=5;j++)kit.cuboid(j*.56,.623,.976,.043,.98,.055,0xb3bbbd);
  kit.cuboid(2.1,.564,.28,.882,.687,.34,0xd3d6ca);
  kit.cuboid(2.1,.602,.476,.741,.48,.044,0x828b88);
  for(let j=0;j<4;j++)kit.cuboid(2.1,.444+j*.11,.51,.69,.026,.035,0xcccabc);
  for(let x of [-2.861,2.861])kit.cuboid(x,.71,.53,.081,.68,.937,grey)
 }else{
  kit.quad([-2.83,.2,.97],[2.83,.2,.97],[2.83,.81,.97],[-2.83,.81,.97],0x9ca9a7)
 }
 return kit.geometry()
}
function balconies(){
 if(!dormRows.length)return;
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 const geo=dormBalcony(true);
 tileRows(dormRows,dormBalcony(false),mat,{cast:false,max:518,detail:{geo,mat,distance:82}})
}
function xduHall(s){
 const b=s.b,h=b.h,group=b.residence>10?2:b.residence>4?1:0;
 const outline=b.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
 const turn=outline.reduce((a,[x,z],i)=>a+x*outline[(i+1)%outline.length][1]-z*outline[(i+1)%outline.length][0],0)>0?PI:0;
 const wall=[0xe9b39d,0xedc6ac,0xd3ab9a][group],brick=[0xb65d42,0xae654e,0x955e4f][group],roof=0xbdb6ab,cream=0xe1dcce;
 const low=Math.min(-1.13,...b.p[0].map(([x,z])=>height(x,z)-s.base-.42));
 s.mass(outline,low,-low,0,0x8e796b,null);
 s.mass(outline,0,h,b.l,wall,roof,1);
 let main=null;
 for(let i=0;i<outline.length;i++){
  let [x,z]=outline[i],[a,c]=outline[(i+1)%outline.length],len=Math.hypot(a-x,c-z);
  let angle=Math.atan2(c-z,a-x)+turn+s.angle;
  let f=new Site(b,s.i,s.walls,s.tops,s.f,angle);
  [f.x,f.z]=s.pt((x+a)/2,(z+c)/2);
  if(len>36&&(!main||z+c<main.row))main={len,f,row:z+c};
  if(len<5.5)continue;
  const wing=Math.abs(c-z)>Math.abs(a-x);
  f.box(0,h+.12,0,len+.32,.32,.55,cream);
  if(len<15)continue;
  let slots=Math.max(1,Math.round(len/10.18)),step=len/slots;
  let mask=wing?1.06:1.67;
  for(let j=0;j<=slots;j++){
   let u=-len/2+j*step,wide=(j===0||j===slots)?.83:mask;
   f.box(u,h/2,.29,wide,h,.87,brick);
   if(wing)f.box(u,h+.33,.29,wide+.23,.22,1.05,cream);
   if(j<slots&&len>18&&(wing||j%2===0)){
    const x=u+step*.5,z=.025,scale=Math.min(1.23,(step-1.59)/5.89);
    const [a,b0]=f.pt(x,z);
    for(let floor=1;floor<b.l;floor++){
     dormRows.push([a,s.base+floor*h/b.l,b0,scale,1,1,0xffffff,-angle])
    }
   }
  }
  for(let i=1;i<b.l;i++)f.box(0,i*h/b.l,.052,len+.34,.2,.55,cream);
  if(wing&&len>41){
   let z=-5.07;
   for(let j=0;j<2;j++){
    let x=len*(j-.5)*.41;
    f.box(x,h+.36,z,9.12,.68,4.48,0x969c9b);
    f.box(x,h+.75,z,8.82,.23,4.14,0x567787);
    for(let n=-3;n<=3;n++)f.box(x+n*1.28,h+.9,z,.055,.087,4.19,0xd2d7d5)
   }
   let u=step*(Math.floor(slots*.55)+.5)-len*.5;
   f.block(u,.14,4.73,1.23,-.21,h+.31,b.l,0xc9d5da,roof,2);
   f.box(u,h+.71,-1.79,5.14,1.24,4.84,brick);
   f.box(u,h+1.39,-1.72,5.54,.21,5.32,cream)
  }
 }
 const {f,len}=main;
 let y=height(...f.pt(0,1.95))-s.base;
 f.block(0,.31,9.24,1.52,3.38,h-2.94,Math.max(1,b.l-1),0xc9d9db,xTin,2);
 f.box(0,4.06,2.18,11.86,.41,4.53,0x656e74);
 f.box(0,5.23,1.36,9.87,2.21,.52,0x893d2e);
 lobby(f,0,.62,y+.19,7.79,3,xSlate,glass,3.65-y);
 deckSlab(f,0,1.7,11.78,3.58,y+.2,.69,stone);
 f.sign(b.zh.replace('学生公寓',''),0,5.28,1.696,10.93,1.93);
 const distance=b.access?.[0]||8;
 for(let side of [-1,1]){
  let u=side*10.83;
  if(distance>7){
   let g=height(...f.pt(u,3.38))-s.base;
   planter(f,u,g,3.38,7.54,1.98,.39,0x9c978a,0x7b9c52,39);
   for(let x of [15.8,23.3])planted.push([...f.pt(x*side,5.83),73,1])
  }
  let count=b.a>3950?2:1;
  for(let j=0;j<count;j++){
   let x=(count===2?27:7.26)*side,z=1.52+j*11.74;
   let pos=s.pt(x,z);
   if(!inside(...pos,b.p))planted.push([...pos,72,1])
  }
 }
 // Solar hot-water arrays are suggested by the campus photographs.
 for(let side of [-1,1]){
  const u=side*Math.min(24,len*.27),v=-5.68;
  f.box(u,h+.48,v,13.67,.88,6.22,0xb0b9bc);
  f.box(u,h+1.01,v,13.11,.21,5.91,0x526e7c);
  for(let j=-5;j<6;j++)f.box(u+j*1.25,h+1.14,v,.065,.085,5.93,cream);
  f.box(u,h+1.24,v-2.98,13.26,.53,.59,0xb2bcbc)
 }
}
