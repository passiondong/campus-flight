'use strict';
// Keep both mezzanines separate. The paired lifts go to 2F; the
// eastern circulation core serves 2. The stairs join them at the plaque.
const HonFloors=(()=>{
 const {F,W,M,U,R,T,shell,west}=HonBuilding;
 const {axis,shellBox:box}=ArtsLink;
 const {steps,rail}=EducationCentre;
 const bright=0xf1ede3,white=0xe4e1d9,ivory=0xd6d1c2,stone=0xb7afa5,grey=0x827e77,ink=0x153e54,iron=0x594e44;
 const gap=(x,z,u,v)=>[[x,z],[x,v],[u,v],[u,z]];
 const center=gap(-20.331,-5.867,-11.223,4.175);
 const shafts=[gap(-18.757,-15.253,-10.378,-11.317),gap(-5.931,-15.304,-1.578,-11.324)];
 const stair=gap(4.667,10.195,13.418,17.263);
 const lower=[shell[0],[west,24.731],[west,-35.047],...shell.slice(13)];
 const upper=[[west,24.731],...shell.slice(1,13),[west,-35.047]];
 function slabs(s,r){
  const levels=[[shell,F,[]],[lower,W,[shafts[0]]],[upper,M,[shafts[1],stair]],[shell,U,[...shafts,stair,center]],[shell,R,[...shafts,stair,center]]];
  for(let [ring,y,holes]of levels){
   seaPlate(s,[ring,...holes],y-.276,y,white,y===F?0xc9c9c0:y===W?0xb8aaa0:0xd8d3c7,bright);
   if(y===R)rail(r,center,y,true,true)
  }
  seaPlate(s,[shell],T-.336,T,white,0xd0cfc7,white);
  // Sloping site. Carry each outer span far enough below the excavated
  // slab that the approach paths don't show a floating ground floor.
  for(let j=0;j<shell.length;j++){
   const {w,t,q}=axis(...shell[j],...shell[(j+1)%shell.length]),x=w*.5;
   box(s,...q(x,-1.736),w+.22,3.179,.491,0xa5a29b,t);
   box(s,...q(x,T+.182),w+.14,.496,.188,white,t);
   box(s,...q(x,T+.41),w+.186,.088,.247,grey,t)
  }
  // A permanent split with steps only where the western landing meets L2.
  for(let [z,l]of [[-21.237,27.313],[15.234,18.859],[-.663,2.632]]){
   r.wall(west,z,.224,l,W-.168,M-W+.191,white);
   rail(r,[[west,z-l/2],[west,z+l/2]],M,false,true)
  }
  for(let [z,w]of [[-4.832,5.407],[3.261,5.098]]){
   steps(r,-10.939,z,west+.002,z,W,M,w,8,true,0xbca28d);
   for(let j=0;j<8;j++){
    const v=(j+.5)/8;
    r.box(-10.939+3.357*v,W+(M-W)*(j+1)/8+.011,z,.043,.017,w-.194,0xd4c0a3)
   }
  }
  // Only the elevation change and the paired memorial tablets are
  // retained here. No copy of the text of a foundation document.
  r.part('clad',-8.956,W+2.062,-.654,2.667,4.126,2.689,0xc9b5a2);
  r.hit(-8.931,W,-.654,2.688,4.116,2.701);
  r.box(-10.353,W+2.474,-.646,.174,1.692,2.577,0x887760);
  r.print.sign('NUS',-10.45,W+2.481,-.637,2.479,1.657,-PI/2,'#a79984','#633a27','BUSINESS   SCHOOL');
  r.part('clad',-11.259,W+.418,-.644,1.997,.846,2.787,stone);
  const slope=-.277;
  r.part('clad',-11.254,W+1.052,-.643,2.168,.341,2.831,white,0,0,-slope);
  for(let d of [-1,1]){
   r.part('stone',-11.451,W+1.205,-.662+d*.621,1.019,.056,.753,d<0?0xb98647:0xc9c6b6,0,0,-slope);
   for(let i=0;i<8;i++){
    const u=.34-i*.079;
    r.part('stone',-11.486+u,W+1.245-u*slope,-.661+d*.621,.02,.016,i===0?.334:.548,grey,0,0,-slope)
   }
  }
  r.hit(-11.222,W,-.655,2.247,1.671,2.774);
 }
 function lift(s,r){
  const options=[['馆藏 · 自习室','HSSML Collection'],['连桥 · BIZ1 二楼','Mochtar Riady Building'],['自习区 · 咖啡店','TOMORO Coffee'],['研讨室 · 去 BIZ2','Seminars / Business School'],['小组学习区','Group study']];
  for(let [j,x]of [-16.729,-12.413,-3.754].entries()){
   const z=-11.309,east=j===2,idx=[0,east?2:1,3,4],levels=idx.map(i=>[F,W,M,U,R][i]);
   const name=east?'HSS EAST':'HSS-P'+(j+1);
   const lift=new GalleryLift(r,x,z,0,name,idx.map(i=>['1','2F','2','3','4'][i]),levels,levels.map(()=>2.727),levels.map(()=>0),idx.map(i=>options[i]));
   r['honLift'+j]=lift;
   for(let u of [x-2.041,x+2.043])r.wall(u,z-1.996,.281,4.124,F,T,white);
   r.wall(x,z-3.809,4.289,.288,F,T,white);
   for(let i=0;i<4;i++){
    const y=levels[i],h=(levels[i+1]??T)-y;
    if(h>3.36)r.wall(x,z,4.185,.312,y+3.335,h-3.293,white)
   }
  }
  for(let [j,y]of [F,W,M,U,R].entries()){
   const h=[W,U,M+(U-M),R,T][j]-y;
   const raised=j===2,l=j===1;
   if(!raised)for(let x of [-20.161,-9.093]){
    r.wall(x,-11.368,x< -14?3.262:2.548,.286,y,h-.14,white)
   }
   if(!l)r.wall(-6.773,-11.29,1.822,.312,y,h-.19,white);
   r.box(raised?-6.572:-9.127,y+1.715,-11.061,1.724,1.946,.121,ink);
   r.print.sign(['1','2F','2','3','4'][j],raised?-6.564:-9.127,y+1.712,-10.989,1.665,1.911,0,'#163f57','#fff3e5','HSS')
  }
 }
 function flights(r){
  const floors=[F,M,U,R],tags=['1','2','3','4'];
  for(let i=0;i<3;i++){
   const y=floors[i],b=floors[i+1],h=(y+b)/2;
   steps(r,4.668,12.092,10.772,12.092,y,h,2.952,i===0?14:11,true,0xbab8b3);
   steps(r,10.772,15.415,4.666,15.415,h,b,2.952,i===0?14:11,true,0xc2bfb7);
   r.floor(12.139,13.722,2.806,7.091,h,.257,stone,'tile');
   for(let z of [10.401,17.071]){
    r.wall(8.978,z,8.941,.218,y,b-y,white);
    r.box(8.993,b-.392,z,9.037,.222,.433,ivory)
   }
   r.wall(13.34,13.669,.238,6.987,y,b-y,white);
   r.lamp(12.042,h+2.657,13.726,.618,.059,1.142,0xfcffff);
   r.box(13.193,h+1.624,13.732,.156,1.226,1.193,ink);
   r.print.sign(tags[i+1],13.103,h+1.621,13.722,1.148,1.207,-PI/2,'#153b4b','#fff8eb','HSS');
   r.wall(7.664,13.754,5.944,.157,y,1.096,grey)
  }
  r.wall(7.664,13.758,5.944,.16,R,1.139,grey);
  r.wall(4.725,12.046,.167,3.424,R,1.172,white);
  for(let [j,y]of floors.entries()){
   r.box(4.52,y+1.757,10.764,.309,1.231,1.061,ink);
   r.print.sign(tags[j],4.338,y+1.763,10.758,.984,1.194,-PI/2,'#1d405c','#f9f8eb','STAIRS')
  }
 }
 function build(s,r){slabs(s,r);lift(s,r);flights(r)}
 return {build,stair,center,shafts}
})();
