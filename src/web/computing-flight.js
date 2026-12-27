'use strict';
// Stair 1, foyer openings and the two short stairs beside LT16 and 17.
// The shafts are cut into the decks. The game lift links B1 to 4.
const ComputingFlight=(()=>{
 const {axis,shellBox:box}=ArtsLink;
 const {steps,rail}=EducationCentre;
 const {levels,names,B,F,H,R,shaft,flight,ends}=ComputingTwo;
 const wall=0xe5dfd2,plaster=0xe8e6dc,tile=0xe4e1d9,grey=0x878987,stone=0xb8afa5,navy=0x203757,
  metal=0x858c8e,zinc=0xb3b8b5,red=0xac392a,earth=0x795044,cream=0xe9dec4,black=0x363838;
 function lift(s,r){
  const [u,v]=shaft,heights=levels.slice(1,-1),ids=names.slice(1);
  const sub=[['BIZ2 三楼 · LT19','Basement   /   Business'],['LT16 · LT17 · 小卖部','Cool Spot   /   LT16'],['COM1 二楼连廊','COM1   /   Level 2'],['COM1 三楼 · 天桥','COM1   /   Level 3'],['四楼走廊','Upper corridor']];
  r.cclift=new GalleryLift(r,u,v,PI/2,'COM2',ids,heights,ids.map(()=>2.727),ids.map(()=>0),sub);
  for(let k of [-1,1])r.wall(u+1.926,v+k*2.041,4.247,.249,B,R-B,wall);
  r.wall(u+3.937,v,.23,4.194,B,R-B,wall);
  s.box(u+1.916,R+.899,v,4.447,1.845,4.624,wall);
  box(s,u+1.912,R+1.916,v,4.765,.188,4.934,stone);
  for(let [i,y]of heights.entries()){
   const h=levels[i+2]-y;
   r.wall(u,v,.279,4.026,y+3.192,h-3.17,wall);
   r.wall(u+1.963,v+2.668,4.247,1.432,y,h,plaster);
   r.box(u-.217,y+1.922,v+2.633,.098,1.59,1.171,navy);
   r.print.sign(ids[i],u-.275,y+1.916,v+2.637,1.135,1.548,-PI/2,'#183757','#fffbe9','COM2');
   r.part('tile',u-1.649,y-.011,v,3.025,.052,4.141,0xb6b0a2)
  }
 }
 function core(s,r){
  const [x,z,X]=flight,end=X+2.096;
  for(let j=1;j<5;j++){
   const y=levels[j],t=levels[j+1],m=(y+t)/2;
   steps(r,x,z-1.619,X,z-1.619,y,m,3.006,12,true,earth);
   steps(r,X,z+1.619,x,z+1.619,m,t,3.006,12,true,earth);
   r.part('quarry',X+1.062,m-.142,z,2.229,.282,6.684,earth);
   r.hit(X+1.062,m-.227,z,2.229,.225,6.646,true);
   r.wall((x+X)*.5,z,X-x,.154,y,1.171,stone);
   r.wall(end,z,.279,6.863,y,t-y,plaster);
   r.print.sign(names[j+1],end-.195,m+1.684,z,1.272,1.671,-PI/2,'#1d3955','#fffbe9','COM2');
   r.box(end-.143,m+1.684,z,.066,1.724,1.394,navy);
   r.lamp(X+1.238,m+2.716,z,.924,.066,.74,0xfffbe9);
   for(let k of [-1,1]){
    const v=z+k*3.248;
    r.wall((x+end)*.5,v,end-x+.046,.146,y,t-y,wall);
    r.box((x+end)*.5,t-.217,v,end-x+.066,.434,.461,cream)
   }
  }
  r.wall((x+X)*.5,z,X-x,.202,levels[5],1.13,wall);
  rail(r,[[x,z-3.267],[x,z-.046]],levels[5],false,false);
  for(let k of [-1,1])r.wall((x+end)/2,z+k*3.248,end-x+.071,.178,levels[5],R-levels[5],plaster);
  r.wall(end,z,.253,6.771,levels[5],R-levels[5],wall);
  for(let j=1;j<6;j++){
   const y=levels[j];
   r.print.sign('STAIR   1',x-.092,y+2.868,z,1.842,.447,-PI/2,'#263855','#fff5db');
   r.box(x-.016,y+2.868,z,.119,.49,1.921,navy)
  }
 }
 function pillar(r,x,y,z,a=.603,b=.692,h=3.158){
  r.part('smallwall',x,y+h*.5,z,a,h,b,0xebe9df);
  r.hit(x,y,z,a,h,b);
  r.box(x,y+.054,z,a+.016,.108,b+.017,0x7d6351)
 }
 function short(r,o,n){
  // Upper entry, landing, then continued flight to the lower arcade.
  const x=-4.158,lo=o-4.06,hi=o+4.06,m=o+.893;
  const g=-1.106;
  steps(r,x,lo,x,m-1.062,B,g,2.968,15,true,earth);
  r.part('quarry',x,g-.119,m-.152,3.119,.237,1.871,earth);
  r.hit(x,g-.218,m-.152,3.143,.219,1.871,true);
  steps(r,x,m+.76,x,hi,g,F,2.968,7,true,earth);
  for(let k of [-1,1]){
   const a=x+1.559*k;
   r.hit(a,B,o,.117,-B+1.044,8.147);
   for(let j=0;j<=7;j++)r.round(a,.511,lo+(hi-lo)*j/7,.031,1.036,zinc);
   for(let y of [.366,.674,1.018]){
    r.beam([a,y,lo],[a,y,hi],y>1?.035:.019,metal,'rod')
   }
   if(k===-1){
    // A ventilating breeze-block screen above the tiled hallway.
    r.wall(a-.033,o,.148,8.125,B,2.089-B,plaster);
    for(let i=0;i<=21;i++)r.box(a-.027,2.625,lo+.388*i,.148,1.064,.095,plaster);
    for(let i=0;i<=6;i++)r.box(a-.027,2.107+i*.172,o,.154,.077,8.236,plaster);
    for(let j=0;j<2;j++)r.box(a+.031,2.639,o-2.115+j*4.482,.053,1.138,1.442,tile);
    BizJunction.pinboard(r,a+.079,o,-.379,3.477,PI/2)
   }
  }
  pillar(r,-2.618,F,hi+.123,.691,.714,3.164);
  pillar(r,-2.618,F,lo-.123,.689,.698,3.164);
  BizJunction.cantilever(r,-1.676,F,hi+.128,0,'LT'+n);
  if(n===17){
   const u=-2.61,v=hi+.51;
   r.box(u,1.518,v,.581,.726,.262,0xede9dc);
   r.box(u,1.513,v+.143,.484,.529,.056,0x92a8a4);
   r.box(u,1.494,v+.17,.294,.395,.041,0xc83533);
   r.print.sign('AED',u,2.175,v+.026,.446,.388,0,'#faf7e8','#b73c32','♥');
   r.box(u,2.176,v-.008,.454,.404,.058,plaster)
  }
  for(let v of [lo-.889,hi+.783]){
   r.part('disc',-2.822,3.101,v,.139,.043,.139,grey);
   r.lamp(-2.822,3.099,v,.172,.052,.169,0xfffbe9)
  }
 }
 function build(s,r){
  lift(s,r);core(s,r);
  short(r,ends[0],16);short(r,ends[1],17)
 }
 return {build,pillar}
})();
