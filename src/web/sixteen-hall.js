'use strict';
// Listed capacity, 200. Ten splayed banks and their spacing approximate
// the older Faculty event photographs. No assigned seat numbers.
const SixteenHall=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;

 const {axis,tread,seat,stack,podium}=ScienceLecture;
 const z=-53.073,first=24.653,pitchX=1.153,rise=.269,top=U+10*rise,head=F-.527;
 const far=first+10*pitchX,beige=0xc5ab84,oak=0xa17546,mocha=0x826140,soot=0x26272b,wool=0x50606b;
 function shellWalls(s,r){
  const height=head-U,door=-51.073,x=17.799;
  r.wall(x,-57.894,.24,10.073,U,height,0xe9e8e2);
  r.wall(x,-46.074,.24,6.367,U,height,0xeae9e4);
  r.wall(x,door,.24,3.994,U+3.417,height-3.416,0xdad3c9);
  r.sideDoor(x,U,door,2.23,2.558,-1,'LT 31','SCIENCE  AUDITORIUM');
  r.wall(x,-61.802,.289,2.844,U,height,0xcdc1ae);
  r.wall(x,-42.921,.277,.689,U,height,0xeae4d9);
  r.wall(38.231,z,.327,20.523,U,height,0x827b72);
  r.wall(28.121,-63.169,20.593,.284,U,height,beige);
  r.wall(28.121,-42.994,20.519,.298,U,height,beige);
  SixteenLobby.plate(r,17.895,-63.091,24.717,-43.016,U+.009,'carpet',wool,.169);
  SixteenLobby.plate(r,far-.02,-63.086,38.236,-43.102,top,'carpet',wool,.278);
  // The outer banks turn forward. Their last step is over half
  // a metre ahead of the centre bank and needs its own landing.
  for(let k of [-1,1]){
   const v=z+k*7.316;
   SixteenLobby.plate(r,far-.612,v-2.684,far+.063,v+2.684,top,'carpet',wool,.259)
  }
  r.box(28.03,head+.044,z,20.424,.26,20.346,0xb4aea4);
  r.wall(20.335,z,.557,13.768,U,height,soot);
  r.wood(20.007,U+1.831,z,.131,3.816,13.963,0xccbda2);
  for(let j=0;j<16;j++)r.box(19.927,U+1.8,z-6.784+j*.889,.074,3.632,.028,mocha);
  r.print.sign('LT 31',19.859,U+1.941,-51.068,3.797,1.639,-PI/2,'#213d61','#fff4de','SCIENCE    /    200    SEATS');
  for(let i of [-1,1]){
   r.print.sign(i>0?'SEATS   →':'←   SEATS',19.858,U+1.879,-51.082+3.572*i,1.673,.495,-PI/2,'#213d61','#fff9df');
   r.box(18.963,U+3.687,z+i*5.551,2.347,.135,9.773,0xdfdacf);
   r.lamp(18.938,U+3.596,z+i*4.565,.18,.062,4.917,0xffecc8);
   r.box(20.33,U+4.491,z+i*8.246,.345,2.012,3.251,beige);
   r.print.sign('EXIT',20.541,U+3.156,z+i*8.442,1.187,.416,PI/2,'#127b57','#e0ffed')
  }
  for(let k of [-1,1]){
   const side=z+k*9.859;
   for(let j=0;j<13;j++){
    const x=18.823+1.534*j;
    r.part('felt',x,U+3.771,side,1.515,7.522,.122,j%4===1?0xd6c19a:0xcab18d);
    const x0=x-.629;
    r.wood(x0,U+3.544,side-.097*k,.088,7.087,.121,mocha);
    r.box(x,U+.491,side-.119*k,1.529,.946,.063,0x70513a);
    if(j%4===2){
     r.box(x,U+5.434,side-.161*k,.563,.906,.163,soot);
     r.box(x,U+5.487,side-.276*k,.511,.711,.073,steel)
    }
   }
   const x0=first-1.128;
   for(let h of [.412,.951])r.beam([x0,U+h,side-.268*k],[far-1.079,top+h,side-.268*k],.042,silver);
   for(let j=0;j<6;j++)r.round(x0+2*j*pitchX,U+.469+j*2*rise,side-.268*k,.031,.941,steel);
   r.print.sign('LT   31',38.024,top+1.797,z+7.128*k,2.543,.785,-PI/2,'#3e5461','#fff2d2','FACULTY  OF  SCIENCE')
  }
  for(let j=0;j<12;j++){
   r.wood(37.987,top+2.47,z+(j-5.5)*.953,.094,4.838,.914,oak);
   for(let k=0;k<4;k++)r.box(37.917,top+2.46,z+(j-5.5)*.953+(k-1.5)*.207,.082,4.814,.038,0x805329)
  }
 }
 function row(r,j){
  const y=U+(j+1)*rise,u=first+(j+.5)*pitchX;
  const tones=[0x275990,0x214a74,0x2b5c8b,0x204772];
  for(let [side,n]of [[-1,5],[0,10],[1,5]]){
   const a=-PI/2+.171*side,x=u-.289*Math.abs(side),v=z+side*6.365,w=.684*n;
   const p=axis(x,y,v,a);
   tread(r,x,y,v,a,w,pitchX+.027,rise,wool);
   r.hit(x,y-.012,v,w-.041,1.01,1.002,false,a);
   r.box(...p(0,.249,.011),w-.069,.137,.136,soot,-a);
   for(let i=0;i<n;i++){
    const [b,h,t]=p((i-(n-1)*.5)*.684,0,.068);
    seat(r,31,j,i,b,h,t,a,tones[(i+j)%4],.684,i===0?-1:i===n-1?1:0)
   }
  }
  for(let i of [-1,1])for(let [v,w,offset]of [[4.072,1.354,.023],[8.965,1.925,.572]]){
   for(let k=0;k<2;k++){
    const x=u+(k-.5)*pitchX*.5-offset,h=y-(1-k)*rise*.5;
    tread(r,x,h,z+i*v,-PI/2,w,pitchX*.5+.009,rise*.5,wool,true)
   }
  }
 }
 function stage(s,r){
  const screen=stack(r,20.837,U+3.844,z,-PI/2,8.473,4.766,31);
  SixteenLobby.plate(r,20.468,z-6.931,22.758,z+6.926,U+.226,'wood',0xb58656,.248);
  r.wood(22.764,U+.087,z,.069,.211,13.87,oak);
  podium(r,21.911,U+.243,z+5.232,-PI/2);
  for(let i of [-1,1]){
   r.box(20.686,U+2.871,z+i*5.991,.133,5.197,1.411,0x393731);
   r.wood(20.763,U+1.133,z+i*4.484,.061,.957,4.338,mocha)
  }
  r.print.sign('SCIENCE   /   LT31',20.887,U+3.821,z,8.409,4.741,PI/2,'#163b52','#fff4ec','N U S      •      K E N T    R I D G E');
  for(let j=0;j<5;j++){
   const x=22.327+j*3.447,h=head-.652+.11*j;
   for(let i of [-1,0,1]){
    const a=-PI/2+i*.126,u=x-(i?.423:0),p=axis(u,h,z+i*6.343,a);
    r.box(u,h,z+i*6.343,6.438,.377,3.357,0xdcd3bc,-a);
    r.part('lamp',...p(0,-.109,1.673),6.301,.053,.074,0xffecba,-a);
    for(let k of [-1,0,1]){
     let [xx,b,v]=p(1.916*k,-.214,0);
     r.round(xx,b,v,.201,.072,0x938d7b);
     r.lamp(xx,b-.046,v,.221,.027,.196,0xfff7d7)
    }
   }
  }
  r.round(30.492,head-.814,z,.074,1.562,steel);
  r.box(30.492,head-1.703,z,.894,.311,.717,powder);
  r.box(30.031,head-1.719,z-.178,.057,.116,.169,ink);
  r.lamp(29.999,head-1.723,z-.171,.026,.079,.127,0xdbeeff)
 }
 const powder=0xbfbfbd;
 function build(s,r){
  shellWalls(s,r);stage(s,r);
  for(let i=0;i<10;i++)row(r,i);
  r.lt31Show=ScienceTalk.mount(r,31,PI/2,8.457,[1,0,2],
   p=>p.y>U+.226&&p.y<F&&p.x>20.864&&p.x<23.223&&p.z> -59.942&&p.z< -46.303,
   [[21.21,U+.217,-47.76],[22.957,U+.017,-47.699],[21.731,U+.217,-59.175]])
 }
 return {build,z,rise,first,pitchX,far,top}
})();
