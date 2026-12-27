'use strict';
// The Frontier, level 2. Based on AR43's west and lawn-side photographs.
// Room depths, door spacing, wall build-ups and furniture are approximate.
const FrontierUpper=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,L,H,Y,local}=Frontier;
 const {edge,posts}=FrontierShell;
 const front=-6.557,rear=-22.967,partition=29.431,topY=H-L-.205;
 function shell(s,r){
  // The long raised return on the north side and the screened stair end.
  const service=[[5.947,-13.184],[5.947,-23.152],[56.488,-23.152],[64.779,-14.799],[64.86,-9.807],[61.003,-13.184]];
  seaPlate(s,[service],H-.469,H,smoke,0x818883,dark);
  edges(service,(x,z,w,a,p,q,u,v,i)=>{
   if(i>3)return;
   // Ground-level entrance from the LT27 ramp passes under these beams.
   if(i<2)slat(r,[p,q],[u,v],-.23,L+.31,.21,0xd2d3cc,'stone',true);
   else slat(r,[p,q],[u,v],L-.661,.741,.211,0xd2d3cc,'stone',true);
   for(let j of [0,1]){
    support(s,x,H-.285*j,z,w+.151,.141,.31,j?dark:silver,a)
   }
   if(i===1){
    for(let b=0;b<8;b++){
     let k=p+3.239+6.2*b;
     support(s,k,2.266,q-.141,5.832,1.806,.164,steel);
     for(let j=0;j<12;j++)support(s,k,1.453+.161*j,q-.237,5.893,.051,.086,silver)
    }
   }
  },false);
  for(let k=0;k<25;k++){
   const x=6.859+2.004*k;
   support(s,x,H+.042,-17.841,.05,.089,10.439,steel)
  }
  const back=[[6.056,-13.163],[6.056,rear],[56.459,rear],[64.635,-14.674],[64.636,-3.26]];
  edges(back,(x,z,w,t,p,q,u,v,i)=>{
   const line=[[p,q],[u,v]];
   slat(r,...line,L-.013,.835,.223,cement,'stone',true);
   glazing(r,line,L+.802,H-.971,1.611,smoke,null,false);
   slat(r,...line,H-.983,.764,.155,stone,'stone',true);
   for(let a of [L+.772,H-.961,H-.661])slat(r,...line,a,.071,.429,silver)
  },false);
  r.wall(35.804,-15.067,.229,15.773,L,topY,0xdcdad1);
  slat(r,[56.418,-13.414],[56.418,rear],L,topY,.282,0xebeadd,'stone',true);
  edge(s,r,[[-14.27,-13.071],[6.045,-13.071]],L,true,silver,.171);
  edge(s,r,[[-14.223,7.484],[-12.447,8.457],[-.023,8.457]],L,true,silver,.173);
  for(let j=0;j<2;j++){
   const y=j?L:0;
   if(j)r.wall(-4.915,-12.779,18.911,.267,y,topY,stone);
   else r.wall(-3.891,-12.779,20.366,.267,3.412,1.435,stone);
   for(let i=0;i<20;i++){
    let u=-13.455+.904*i;if(!j&&u>.68)continue;
    r.part('frZinc',u,y+2.441,-12.604,.874,2.414,.107,0x66747e);
    for(let k of [0,1])r.box(u,y+1.272+k*2.296,-12.523,.891,.076,.137,silver)
   }
  }
  for(let [x,v]of [[29.375,-12.543],[38.608,-12.543],[55.969,-12.543]])posts(s,r,x,v,L,H-.351,.208);
 }
 function hall(s,r){
  r.wall(7.875,-14.73,.16,16.424,L,topY,cream);
  r.wall(partition,-14.766,.189,16.433,L,topY,stone);
  for(let [a,b]of [[7.951,9.064],[13.654,29.409],[29.473,32.704],[48.146,50.231],[55.121,56.46]]){
   const x=(a+b)/2;
   glazing(r,[[a,front],[b,front]],L+.031,H-.926,1.373,steel,null,false);
   for(let y of [L+.211,L+.92,L+2.826])r.box(x,y,front+.017,b-a,.072,.081,steel)
  }
  r.door(11.361,L,front,2.709,2.633,1,'PitStop @ Science','C4   /   STUDENT LOUNGE',true);
  r.door(52.676,L,front,2.891,2.633,1,'STUDY CLUSTER','C4    /    STUDENT COMMONS');
  r.wall(32.154,front,48.649,.255,H-.942,.594,stone);
  r.wall(40.411,front,15.47,.242,L,topY,0xc8cbcc);
  r.wall(56.448,-9.912,.208,6.799,L,topY,stone);
  for(let k=0;k<39;k++){
   let x=33.211+k*.381;
   r.box(x,L+1.186,front+.401,.38,2.21,.486,0x656a6b);
   for(let j=0;j<4;j++){
    let h=L+.386+.543*j;
    let c=[0xc6c4b8,0x35587f,0xb8593c,0xe58c32,0x4d708d,0xe2c547][(Math.floor(k/3)+(k*j%4))%6];
    r.box(x,h,front+.65,.362,.521,.067,c);
    r.box(x+.118,h,front+.69,.031,.084,.024,ink);
    r.box(x-.071,h+.201,front+.688,.142,.028,.015,stone)
   }
  }
  r.hit(40.443,L,front+.405,15.49,2.282,.671);
  r.buttonSign('PITSTOP   →','SCIENCE   /   LEVEL   2',2.137,L+2.034,-12.452,3.637,.816);
  for(let [x,z]of [[6.914,1.117],[29.58,-.251]]){
   r.box(x,L+3.109,z,3.052,.386,.14,navy);
   for(let d of [-1,1])r.box(x+d*1.283,L+3.636,z,.051,.912,.031,steel);
   r.print.sign(x<10?'PITSTOP     ↗':'←   LIFT   /   PITSTOP',x,L+3.106,z+.076,2.964,.366,0,'#1f3854','#fcfaf1')
  }
 }
 function build(s,r){shell(s,r);hall(s,r)}
 return {build,front,rear,partition,topY}
})();
