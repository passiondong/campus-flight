'use strict';
// Frontier Phase 1: the multipurpose room is ABOVE the air-conditioned
// canteen (NUS Science graduate handbook, 2026 p.6). Its room depths,
// desk setup and the club space in the other wing are interpretations.
const FrontierRooms=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,L,H,Y,local}=Frontier;
 const a=PI/4,g=0x486775,b=0x196477,n=0x184169;
 function west(r){
  const P=(u,v,h)=>{const [x,z]=local(u,v);return [x,L+h,z]};
  function block(u,v,y,w,h,d,col,t=0,key='stone'){r.part(key,...P(u,v,y),w,h,d,col,-a-t)}
  function hit(u,v,w,d,h){r.hit(...P(u,v,0),w,h,d,false,a)}
  const line=[[ -80.642,-82.724],[-93.527,-82.724],[-93.526,-80.866],[-108.286,-80.565],[-108.311,-75.409],[-80.631,-75.466]];
  const ps=line.map(p=>local(...p));
  glazing(r,ps,L+.149,H-.741,1.485,0xb3bfc2,null,false);
  edges(ps,(x,z,w,t,A,B,U,V)=>{
   slat(r,[A,B],[U,V],L,.205,.203,dark);
   slat(r,[A,B],[U,V],H-.967,.563,.227,cement);
   slat(r,[A,B],[U,V],L+.961,.096,.081,0x85bbc0)
  },false);
  const x=-80.616;
  for(let [z,V]of [[-82.773,-80.662],[-78.04,-75.463]]){
   glazing(r,[local(x,z),local(x,V)],L,H-.513,1.214,0xc7cfcf,null,false)
  }
  // Recessed transparent double doors left open for this event layout.
  for(let k of [-1,1]){
   const z=-79.35+1.306*k;
   block(x-.572,z,1.407,1.167,2.829,.054,0xa8e6ef,0,'glass');
   hit(x-.572,z,1.158,.062,2.882);
   for(let j of [x-1.146,x])block(j,z,1.395,.06,2.78,.082,silver);
   block(x-.982,z-.084*k,1.444,.046,1.038,.043,steel)
  }
  block(x,-79.35,3.245,.212,.856,3.754,n);
  r.print.sign('MULTIPURPOSE ROOM',...P(x+.129,-79.35,3.248),3.715,.685,PI/2-a,'#17436a','#ffefcc','C4-02-01   /   SCIENCE');
  block(-94.346,-77.964,.034,27.438,.064,5.016,0x7b999d,0,'frTile');
  block(-87.054,-81.419,.034,12.556,.064,2.981,0x8aabae,0,'frTile');
  block(-108.024,-78.101,1.84,.241,3.667,5.034,0x24616c);
  block(-107.867,-78.057,1.978,.054,2.22,3.978,ink);
  r.graphic('multiFoS',654,364,(ctx,W,H)=>{
   ctx.fillStyle='#16525e';ctx.fillRect(0,0,W,H);
   for(let j=0;j<35;j++){
    ctx.fillStyle=['#26a598','#197582','#f5ad3e','#ddecd5'][j%4];ctx.beginPath();
    ctx.arc(566+(j%2?71:48)*Math.sin(j*2.16),183+137*Math.cos(j*2.16),j%6+4,0,tau);ctx.fill()
   }
   ctx.fillStyle='#fff7df';ctx.textAlign='left';ctx.font='bold 26px Arial';ctx.fillText('F A C U L T Y    O F    S C I E N C E',41,71,416);
   ctx.font='bold 71px Arial';ctx.fillText('The Frontier',37,205,401);
   ctx.font='26px Arial';ctx.fillText('Open house    /    C4-02-01',41,299)
  },...P(-107.812,-78.06,1.981),3.867,2.166,PI/2-a);
  for(let j=0;j<8;j++){
   const x=-104.928+j*2.934;
   for(let k=0;k<(j>4?2:1);k++){
    const v=k?-81.567:-76.994;
    block(x,v,.691,.694,.092,2.338,0xd4d4cb);
    for(let d of [-1,1])block(x,v+.986*d,.339,.098,.684,.109,steel);
    hit(x+.361,v,1.428,2.331,.872);
    for(let i of [-1,0,1]){
     const z=v+i*.741;
     r.part('frSeat',...P(x+.777,z,0),1,1,1,j%3===0?b:g,PI/2-a);
     if(!i)continue;
     r.action(...P(x+.797,z,0),1.553,'坐下听分享',()=>Venues.sit(r.v(...P(x+.752,z,1.241)),r.site.angle+a-PI/2,true),.216)
    }
   }
  }
  for(let j=0;j<9;j++){
   const u=-106.68+j*3.058;
   block(u,-77.762,3.766,.586,.059,3.277,white,0,'lamp')
  }
  block(-106.622,-76.656,.588,.718,1.156,.878,0xa97855,0,'wood');
  hit(-106.622,-76.656,.726,.896,1.166);
  for(let [u,v]of [[-79.071,-76.12],[-102.557,-81.007],[-75.304,-80.623]])BizFoyer.plant(r,...P(u,v,0),1.892,green)
 }
 function east(r){
  // Group work and social study bays on the Phase 2 side. Unoccupied
  // desks can be used without interrupting the corridor or the locker bays.
  r.part('frCarpet',42.951,L+.011,-14.777,26.651,.036,16.164,0x8e9189);
  for(let i=0;i<8;i++){
   const x=31.222+3.344*i;
   for(let k=0;k<4;k++){
    const z=-9.327-3.749*k;
    r.box(x,H-.736,z,2.55,.173,.427,dark);
    r.lamp(x,H-.829,z,2.411,.036,.304,0xfff2d7)
   }
  }
  for(let z of [-10.286,-14.37,-18.504]){
   for(let j=0;j<3;j++){
    let x=j===0?32.716:j===1?40.657:47.39;
    r.wood(x,L+.737,z,4.866,.095,1.361,cream);
    r.box(x,L+.851,z,4.674,.209,.151,steel);
    r.hit(x,L,z,4.833,.931,2.357);
    for(let d of [-1,1]){
     r.box(x+d*2.12,L+.374,z,.094,.732,1.149,silver);
     for(let k=0;k<4;k++){
      const u=x-1.762+1.176*k;
      r.part('frSeat',u,L,z+d*.959,1,1,1,k%2?n:0x386c7b,d===1?0:PI);
      r.action(u,L,z+d*1.211,1.318,'坐到学习桌旁',()=>Venues.sit(r.v(u,L+1.249,z+d*.909),r.site.angle+(d===1?0:PI),true),.218);
      if(j===0||k===1){
       r.box(u,L+.978,z+d*.133,.42,.255,.036,dark);
       r.box(u,L+.976,z+d*.158,.38,.222,.012,0x6896a8);
       r.box(u,L+.798,z+d*.319,.408,.035,.172,steel)
      }else if((j+k)%2)r.wood(u,L+.812,z+d*.348,.262,.056,.319,k?navy:red,.137)
     }
    }
   }
  }
  for(let x of [30.672,38.568,49.658,55.359])BizFoyer.plant(r,x,L,-21.782,1.962,green)
 }
 function build(s,r){west(r);east(r)}
 return {build}
})();
