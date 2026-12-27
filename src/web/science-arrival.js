'use strict';
// Science Drive 1. The pale bays sit beside the brick loop, separated
// from the walking strip. Parked cars reuse the campus car instances.
const ScienceArrival=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;

 const turn=-.593,cp=Math.cos(turn),sp=Math.sin(turn),w=2.697;
 const bay=(i,k=0)=>[44.271+i*w*cp-k*sp,-47.624+i*w*sp+k*cp];
 const site=(u,v)=>[X+Math.cos(A)*u-Math.sin(A)*v,Z+Math.sin(A)*u+Math.cos(A)*v];
 function parking(rows){
  for(const [i,color]of [0xf6f8f7,0xbcb9b1,0x3f4654,0xd9dadd,0x45494f].entries()){
   const [x,z]=site(...bay(i)),a=A+turn-PI*.5+(i===2?PI:0)+.032*Math.sin(i),y=height(x,z)+.136;
   const row=[x,y,z,1,1,1,color,-a];
   row.detail={x,y,z,color,id:garageRows.length,parked:true,parts:[]};
   garageRows.push(row.detail);rows.push(row)
  }
 }
 function vehicles(s,r){
  const surface=(x,z)=>at(x,z)+.086;
  const pavement=PavingRibbon.road(s,false,surface,uv,'Science Drive · Car park 10');
  pavement.lane([[bay(-.5,-2.559),bay(-.5,2.541)],[bay(4.5,-2.559),bay(4.5,2.541)]],0xededef);
  pavement.finish();
  const {mark}=MedApproach;
  for(let j=0;j<6;j++)mark(s,...bay(j-.5,-2.484),...bay(j-.5,2.477),.086,.024,white,surface);
  for(let k of [-1,1])mark(s,...bay(-.5,2.481*k),...bay(4.5,2.481*k),.076,.034,k<0?lemon:white,surface);
  for(let i=0;i<5;i++){
   const [x,z]=bay(i,2.031);
   support(s,x,surface(x,z)+.069,z,1.786,.129,.232,stone,turn)
  }
 }
 function barrier(s,r){
  const d=-.678,cp=Math.cos(d),sp=Math.sin(d),pt=(x,z)=>[68.267+cp*x-sp*z,-70.354+sp*x+cp*z];
  for(let i of [-1,1]){
   const [x,z]=pt(i*1.741,i*3.399),h=at(x,z)+.095;
   support(s,x,h+.536,z,.537,1.081,.462,0xf19a31,d);
   support(s,x,h+1.017,z,.578,.211,.481,dark,d);
   support(s,x,h+.242,z,.608,.487,.522,cement,d);
   const [u,v]=pt(i*1.741,i*3.257);
   support(s,u,h+2.374,v,.069,2.834,.133,white,d);
   for(let j=0;j<4;j++)support(s,u,h+1.527+.605*j,v,.082,.296,.137,0xda552e,d);
   const [a,b]=pt(i*.381,i*3.217),y=at(a,b)+.034;
   support(s,a,y+.796,b,.087,1.593,.086,steel);
   support(s,a,y+1.249,b,.423,.519,.374,0xe58b29);
   support(s,a,y+1.294,b,.459,.224,.379,ink)
  }
  const sign=(x,z,t,txt,sub,col,w=2.448,h=.932,b=1.735)=>{
   const y=at(x,z);
   support(s,x,y+b,z,w,h,.107,col,t);
   for(let j of [-1,1])support(s,x+j*.333*w*Math.cos(t),y+(b-.168)*.5,z+j*.333*w*Math.sin(t),.043,b-.11,.056,silver,t);
   for(let k of [-1,1])r.print.sign(txt,x-k*Math.sin(t)*.061,y+b,z+k*Math.cos(t)*.061,w-.027,h-.028,(k>0?0:PI)-t,'#294761','#fffced',sub)
  };
  sign(80.379,-83.674,.615,'Science Drive 1','S16   /   THE FRONTIER',blue,2.667,1.17);
  sign(70.345,-66.141,.65,'P   10','VISITORS',navy,.778,1.081,2.169);
  sign(61.244,-68.663,.896,'10','SCIENCE',navy,.736,1.033,2.353);
  sign(43.961,-61.149,1.237,'S16','DROP OFF',steel,.792,.927,1.511);
  for(let [x,z]of [[42.113,-60.089],[61.133,-70.789],[79.139,-76.048]]){
   const y=at(x,z);
   s.post(x,y+3.136,z,.073,6.357,silver);
   r.beam([x,y+6.281,z],[x+.112,y+6.892,z+1.234],.083,silver);
   support(s,x+.131,y+6.893,z+1.551,.274,.142,.818,silver);
   r.lamp(x+.132,y+6.793,z+1.556,.236,.061,.763,0xffeed3)
  }
 }
 function canopy(s,r){
  // A lightweight separate shelter before the longer folded C4 ramp.
  for(let k=0;k<5;k++){
   const z=-48.337+4.285*k,x=60.558,b=at(x,z);
   for(let i of [-1,1]){
    const h=at(x+1.261*i,z);
    s.post(x+1.261*i,h+(3.454+b-h)*.5,z,.057,3.48+b-h,0x636865);
    support(s,x+1.256*i,h+.228,z,.124,.461,.149,silver)
   }
   support(s,x,b+3.408,z,3.022,.173,.151,stone);
   if(k===4)continue;
   const next=at(x,z+4.285),dy=next-b;
   r.part('stone',x,b+3.526+dy*.5,z+2.143,3.147,.148,Math.hypot(4.285,dy)+.043,0xd3d1cb,0,-Math.atan2(dy,4.285));
   for(let i of [-1,1])r.beam([x+i*1.553,b+3.529,z],[x+i*1.553,next+3.529,z+4.285],.193,0x727574);
   r.lamp(x,b+3.399+dy*.5,z+2.178,.127,.042,1.46,0xfff8e8)
  }
  const base=at(60.558,-31.197);
  support(s,60.558,base+2.882,-31.197,2.577,.496,.119,navy);
  for(let k of [-1,1])r.print.sign(k<0?'THE FRONTIER   ↑':'LT27   /   BUS STOP',60.558,base+2.876,-31.197+.076*k,2.524,.451,k<0?PI:0,'#1f3b54','#fff8e9');
  r.part('frTile',61.191,L+.019,-7.871,7.761,.022,7.947,0xcfc9c1);
  for(let x of [58.711,62.607])for(let z of [-10.771,-8.393,-6.015,-3.638]){
   support(s,x,L+4.429,z,3.883,.113,2.349,0xd6d3cd);
   r.lamp(x,L+4.345,z,1.552,.062,.197,0xfff6d7)
  }
 }
 function build(s,r){vehicles(s,r);barrier(s,r);canopy(s,r)}
 return {build,parking}
})();
