'use strict';
// Science C4, public stair and lift next to the juice counter.
const FrontierCore=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,L,H,Y}=Frontier;
 const {posts,edge}=FrontierShell;
 const darkBand=0x293544,plaster=0xdad9d0;
 function shaftWall(r,x,z,w,d){
  r.wall(x,z,w,d,-.144,H-.253,stone);
  for(let y of [0,L])r.box(x,y+.064,z,w+.028,.128,d+.025,steel)
 }
 function elevator(s,r){
  const x=-2.574,z=-1.355;
  r.frLift=new GalleryLift(r,x,z,0,'C4',['1','2'],[0,L],[3.389,3.341],[PI,PI],[
   ['档口与用餐区','The Frontier   /   Lawn'],['上层连廊与休息室','PitStop   /   Roof garden']]);
  for(let u of [-4.567,-.602])shaftWall(r,u,-3.217,.239,4.03);
  shaftWall(r,x,-5.037,4.277,.268);
  for(let y of [0,L]){
   r.wall(x,z,4.083,.258,y+3.307,y?1.109:1.934,stone);
   r.print.sign(y?'PITSTOP @ SCIENCE':'THE FRONTIER',x,y+3.587,z+.149,3.365,.449,0,'#273442','#fffdeb');
   for(let i=0;i<2;i++){
    r.box(x+1.899,y+1.217+i*.316,z+.235,.115,.115,.09,ink);
    r.lamp(x+1.899,y+1.217+i*.316,z+.293,.081,.075,.024,0xffd77b)
   }
  }
  for(let y of [0,L]){
   let x0=-5.39;
   r.box(x0,y+1.432,-1.271,1.221,2.761,.084,plaster);
   r.hit(x0,y,-1.271,1.221,2.761,.084);
   for(let i of [0,1]){
    let a=y+1.923-i*.413;
    r.print.sign(i?'1   /   FOOD':'2   /   PITSTOP',x0,a,-1.211,1.133,.364,0,'#253846','#ffffff')
   }
  }
 }
 function stairRun(s,r){
  const mid=L/2,top=-.902,cut=-7.195;
  const x=-10.342,u=-7.714,w=2.465;
  steps(r,x,top,x,cut,0,mid,w,15,true,0xb2afa8);
  r.floor(-9.02,-8.434,5.344,2.54,mid,.309,0xa6a298,'frTile');
  steps(r,u,cut,u,top,mid,L,w,15,true,0xb5b3ab);
  rail(r,[[-11.573,cut],[-11.573,-9.501],[-6.472,-9.501],[-6.472,cut]],mid,false,false);
  rail(r,[[-6.246,-.975],[-6.246,-9.614],[-11.781,-9.614],[-11.781,-.986],[-9.037,-.986]],L,false,false);
  // Under-flight enclosure keeps the player clear of the headroom cut.
  for(let i=0;i<15;i++){
   const z=lerp(top,cut,(i+.5)/15),y=L*(i+.367)/30;
   r.wall(x,z,2.443,.431,-.212,y+.036,cement)
  }
  r.wall(u,-4.182,2.48,6.713,-.233,2.716,cement);
  r.wall(-9.046,-8.437,5.268,2.493,-.238,2.505,cement);
  r.wall(-7.638,-1.015,2.572,.419,0,3.885,plaster);
  r.print.sign('2F  ↑',-7.681,2.096,-.791,1.486,.797,0,'#dcdad3','#283341','PITSTOP  /  TERRACE');
  for(let y of [.642])r.box(-7.664,y,-.772,2.397,.051,.046,silver);
  for(let k=0;k<2;k++)for(let j=0;j<7;j++){
   let v=k?-.994:-9.455;
   r.lamp(-11+j*.642,8.86,v,.147,.032,.174,0xfff4da)
  }
  r.box(-9.485,3.358,-.199,3.201,.474,.106,navy);
  r.print.sign('↑     PITSTOP @ SCIENCE',-9.491,3.359,-.134,3.069,.449,0,'#29394e','#fffef9');
  for(let k of [-1,1])r.box(-9.484+k*1.303,3.964,-.204,.036,.945,.032,steel)
 }
 function garden(r){
  r.wall(2.572,-4.67,3.518,3.567,0,.482,0xb9b2a1);
  for(let k of [-1,1]){
   r.box(2.583+k*1.744,.516,-4.67,.169,.13,3.741,white);
   r.box(2.583,.517,-4.668+k*1.772,3.723,.13,.169,white)
  }
  r.box(2.59,.497,-4.644,3.39,.048,3.407,0x4f4439);
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){
   let u=.992+i*.739,v=-6.01+j*.698;
   r.part('soft',u,.736+.124*Math.sin(i+j),v,.521,.334,.477,(i+2*j)%3?0x557038:0x788e4b)
  }
  BizFoyer.plant(r,2.652,.636,-4.691,3.48,leaf);
  for(let a=0;a<7;a++){
   let x=2.607+Math.cos(a*.926)*1.153,z=-4.676+Math.sin(a*.926)*1.086;
   BizFoyer.plant(r,x,.523,z,1.483+.33*Math.sin(a*.971),0x787759)
  }
 }
 function build(s,r){elevator(s,r);stairRun(s,r);garden(r)}
 return {build}
})();
