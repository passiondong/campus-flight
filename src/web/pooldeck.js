'use strict';
function poolDeck(s,r){
 const white=0xf0f4f5,ink=0x203441,rail=0x8499a7,blue=0x2464a2,ochre=0xffc84f;
 r.center=12.3;r.floor=.42;
 const base=.42,L=-12.7,H=37.3;
 r.deck(-27.875,0,30.35,39.72,base,1.61);
 r.deck(40.175,0,5.75,39.72,base,.78);
 for(let side of [-1,1]){
  r.deck(12.3,side*16.18,50,7.36,base,.98);
  // Slot drains, floor grid and pool surrounds.
  for(let k of [12.532,12.839,13.239])r.box(12.3,.433,k*side,50,.028,.033,rail);
  r.box(12.3,.432,side*12.684,49.96,.025,.248,0xf4f4ee);
  r.box(12.3,.431,side*13.37,50.2,.023,.08,0x4f85a3);
  for(let i=0;i<=250;i++){
   r.box(-12.7+i*.2,.447,side*12.684,.011,.006,.241,0x7d97a0)
  }
  for(let j=0;j<5;j++){
   const z=side*19.42,x=-12.3+j*12.3;
   r.wall(x-4.4,z,2.63,.49,.42,3.437,0x66777f);
   r.wall(x+4.4,z,2.63,.49,.42,3.437,0x66777f);
   for(const d of [-1,1]){
    const a=x+d*3.76;
    for(let u of [-1,1]){
     r.beam([a,3.71,z],[a,3.71,z-.57*side],.072,rail,'round');
     r.metal(a+u*.19,3.94,z-.43*side,.31,.28,.36,0x344651,0,.59*side);
     r.lamp(a+u*.19,4.07,z-.493*side,.271,.048,.303,0xfffffa);
     r.lamp(a+u*.19,3.82,z-.533*side,.232,.057,.262,0xf7ffff)
    }
    for(let i=0;i<2;i++){
     r.round(a+d*i*.5,3.42,z-.26*side,.126,.182,ink);
     r.lamp(a+d*i*.5,3.36,z-.26*side,.22,.055,.164,white)
    }
   }
   for(let k=-2;k<=2;k++)r.box(x+k*1.035,6.239,z+.056*side,.119,4.21,.308,0xb5b9c1);
   const t=side*18.273;
   if(j%2===1){
    const a=x+4.38;
    // A high chair with folded foot rest and a segmented life ring.
    for(const u of [-1,1]){
     r.beam([a+.45*u,.42,t],[a+.28*u,2.21,t+.26*side],.033,rail,'round');
     r.beam([a+.45*u,.42,t+side*.93],[a+.28*u,2.21,t+.26*side],.033,rail,'round')
    }
    for(let k=0;k<=4;k++)r.metal(a,.62+k*.285,t+side*k*.045,.78,.042,.092,rail);
    r.box(a,2.14,t+side*.37,.69,.117,.606,blue);
    r.box(a,2.37,t+side*.66,.69,.46,.084,blue);r.shade(a,base,t,.903,1);
    ringBuoy(r,a,1.34,t-.094*side,side,tau);
    r.hit(a,.424,t+side*.21,.91,1.98,.96)
   }else{
    const a=x-4.32;
    r.box(a,.81,side*19.03,.384,.81,.317,0xbc3222);
    r.metal(a,1.25,side*19.03,.175,.12,.187,ink);
    r.shade(a,base,19.03*side,.384,.317)
   }
  }
  for(const u of [-7,17,32]){
   const sign=Math.sign(side);
   // Curved stainless ladders with a submerged return at both rails.
   for(let x of [u-.31,u+.31]){
    let last=[x,.438,sign*13.46];
    r.round(x,.455,sign*13.46,.109,.054,rail);
    r.beam(last,[x,.889,sign*13.46],.035,rail,'round');
    last=[x,.889,sign*13.46];
    for(let k=1;k<=12;k++){
     const angle=k*PI/12,pt=[x,.889+.52*Math.sin(angle),sign*(12.854+.606*Math.cos(angle))];
     r.beam(last,pt,.034,rail,'round');last=pt
    }
    r.beam(last,[x,-.61,sign*12.248],.035,rail,'round')
   }
   r.metal(u,.552,12.25*sign,.664,.065,.119,rail);
   r.shade(u,base,sign*13.16,.8,.617,.38)
  }
  // Entry stairs at the west lobby and at the east competition exits.
  const xs=43.05*side;
  const ports=side<0?[0]:[-14.52,14.52];
  for(const z of ports){
   const width=side<0?10.48:4.5,n=side<0?8:4;
   const bottom=height(...r.pt(xs+side*(1.32+(n-.5)*.43),z))-s.base;
   r.deck(xs+.655*side,z,1.32,width,base,base-bottom+.45);
   for(let i=0;i<n;i++){
    const x=xs+side*(1.32+.43*(i+.5)),y=lerp(base,bottom,(i+.38)/n);
    r.deck(x,z,.432,width,y,y-bottom+.32,0xb1bdbe);
    r.metal(x+.219*side,y-.035,z,.024,.048,width,0x576165)
   }
   for(let d of [-1,1]){
    const h=z+(width*.5-.16)*d;
    const a=[xs+side*1.24,base+.91,h],b=[xs+side*(1.32+n*.43),bottom+.989,h];
    r.beam(a,b,.049,rail,'round');
    r.round(a[0],base+.453,h,.044,.9,rail);r.round(b[0],bottom+.479,h,.043,1.021,rail)
   }
   r.sideDoor(xs,base,z,side<0?4.47:2.34,side<0?2.81:2.56,side,side<0?'九龙湖游泳馆':'东  门',side<0?'JIULONGHU  NATATORIUM':'EAST  GATE');
   if(side>0)r.box(xs,3.858,z,.2,.26,4.04,ink)
  }
 }
 r.door(natSouth,base,19.738,1.442,2.422,1,'南  门','SOUTH');
 r.box(natSouth,3.838,19.79,2.526,.179,.174,0x748288);
 s.stairs(natSouth,20,2.825,.42,4,.52,1);
 for(let side of [-1,1])r.box(natSouth+side*1.239,2.131,19.75,.127,3.424,.237,ink);
 for(let j=0;j<11;j++){
  const z=j*2.5-12.5,shade=j===3||j===7?0xe9ce44:j%2?0x285e9f:0x163872;
  // Floats are tinted by sector, with red terminal sections.
  for(let a=0;a<50;a++){
   const c=a<5||a>=45?0xb82f26:(a===15||a===34?0xfbf6e0:shade);
   const x=a+L;
   r.beam([x,.384,z],[x+.983,.384,z],.049,c,'round');
   r.beam([x+.256,.384,z],[x+.324,.384,z],.054,0xf4f1e2,'round')
  }
  if(j===10)break;
  for(const sign of [-1,1]){
   const x=12.3+25.532*sign,v=z+1.25;
   r.box(x,.496,v,.645,.149,.602,0xd8e2df);
   r.box(x,.767,v,.447,.459,.512,white);
   r.box(x-sign*.081,1.024,v,.846,.139,.696,white);
   r.metal(x-sign*.079,1.107,v,.798,.023,.662,0x7c9cc4);
   r.part('stone',x+sign*.106,1.169,v,.214,.049,.588,white,0,0,sign*.46);
   r.part('stone',x-sign*.2,.789,v,.137,.416,.473,0xd7e4e4,0,0,sign*.209);
   for(const end of [-1,1]){
    r.round(x-sign*.344,.721,v+end*.32,.022,.468,rail);
    r.box(x,.897,v+end*.262,.24,.028,.052,end===sign?0x254f87:0xc2463e)
   }
   r.metal(x-sign*.344,.532,v,.042,.044,.664,rail);
   r.label(String(j+1),x+.228*sign,.746,v,.372,.353,PI*.5*sign,'#11222d','#eff7f6');
   r.shade(x,base,v,.56,.526,.67,.25);r.hit(x,base,v,.69,.703,.652)
  }
 }
 // Five-metre backstroke flags.
 for(const sign of [-1,1]){
  const x=12.3+20*sign;
  for(const z of [-13.3,13.3]){
   r.round(x,1.408,z,.043,2.044,rail);
   r.round(x,.461,z,.13,.082,ink)
  }
  r.metal(x,2.401,0,.018,.024,26.63);
  for(let i=0;i<43;i++){
   const z=-12.896+i*.601,y=2.401;
   s.tops.tri(s.v(x,y,z),s.v(x,y,z+.365),s.v(x,y-.307,z+.185),[0xf2f5f7,0x1d4780,0xf6d959][i%3],undefined,s.i)
  }
 }
 const p=12.3;
 r.hit(p,base-.034,0,49.98,1.07,24.98);
 r.npcAt('pool-coach',-10.24,base,14.757,PI*1.06,'walker','程教练','游泳队教练');
 r.npcAt('pool-runner',34.14,base,-16.43,.26,'hiker','林可','游泳社队员','look_around');
 makeWestWing(r);
 makeLaneBoard(r);
}
function ringBuoy(r,x,y,z,side,phase){
 let last=[x+.318,y,z];
 for(let j=1;j<=20;j++){
  const p=[x+.318*Math.cos(j*phase/20),y+.318*Math.sin(j*phase/20),z];
  r.beam(last,p,.07,j%5===0?0xf7f6eb:0xe55727,'round');last=p
 }
}
