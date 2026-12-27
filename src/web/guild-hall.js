'use strict';
// The stair sweeps across the front glazing in the full-height lobby.
// A continuous balustrade follows both arcs. The game lift opens at
// ground, upper gallery and the outside part of the roof terrace.
const GuildHall=(()=>{
 const {F,M,L,TN}=KentGuild,{axis}=ArtsLink;
 const white=0xe6e1d5,ivory=0xe0d2ba,silver=0xa1a19b,teak=0x82543d,walnut=0x603923,
  ink=0x2e2d30,iron=0x494b4b,bronze=0xa48355,light=0xffefca,blue=0x273f4d;
 function lower(s,r){
  r.floor(-13.199,-7.523,26.511,23.331,F,.21,0xe0d4bd,'floor');
  for(let z of [-9.727,2.174])for(let d of [0,.115]){
   r.box(-12.016,.009,z+d,23.488,.026,.028,0x815c41)
  }
  for(let x of [-15.307,-4.791])for(let d of [0,.117])r.box(x+d,.008,-3.729,.041,.021,11.889,0x855b3e);
  r.wall(-24.381,-5.086,.437,18.369,-.231,7.315,0xc9ac89,'wood');
  r.wall(-20.227,-14.585,8.226,.357,-.077,7.113,0xb09d82);
  r.wall(-6.104,-14.585,12.089,.382,F,L,0xc6b298);
  r.wall(-16.102,-16.919,.284,4.725,F,TN+.342,0xc1b7a1);
  r.wall(-11.912,-16.922,.284,4.773,F,TN+.344,0xbab093);
  r.wall(-14.009,-19.219,4.197,.311,F,TN+.27,0xc6bda8);
  for(let y of [3.296,6.853])r.wall(-14.008,-14.616,4.2,.315,y,y>5.3?4.225:.318,white);
  const roof=[['入口 · 弧形楼梯','Entrance   /   Lounge'],['连桥 · 校友楼','Link bridge   /   Alumni House'],['泳池 · 咖啡馆 · 网球场','Pool   /   Café   /   Tennis']];
  new GalleryLift(r,-14.012,-14.538,0,'NUSS',['G','M','L2'],[F,M,TN],[2.525,2.498,2.743],[0,0,0],roof);
  for(let x of [-15.926,-4.286]){
   for(let z of [-9.939,1.56]){
    r.round(x,3.593,z,.257,7.254,0xdcd5c8);
    r.round(x,.38,z,.27,.775,0x747471);
    r.hit(x,F,z,.473,6.975,.472);
    r.shade(x,F,z,.616,.567,.786,.692)
   }
  }
  for(let j=0;j<2;j++){
   let y=j?M:F;
   const h=3.013;
   for(let x of [-22.842,-5.173]){
    r.part('wood',x,y+1.612,-14.341,2.941,3.269,.342,0x653f2d);
    for(let i=0;i<2;i++){
     r.wood(x+(i-.5)*1.329,y+1.394,-14.103,1.291,2.698,.178,0x563b2c);
     r.box(x+(i-.5)*.348,y+1.243,-13.984,.052,.828,.127,0xb6864d);
     r.box(x+(i-.5)*1.329,y+2.714,-13.934,1.257,.068,.116,0x8a755e)
    }
    r.print.sign(j?'GALLERY':'GUILD HOUSE',x,y+2.967,-14.141,1.671,.231,0,'#594634','#ebdcc4');
    BizFoyer.plant(r,x+1.935,y,-13.446,1.247,0x4e4033)
   }
   for(let z of [-12.632,-8.593,-4.541,-.548,2.833]){
    r.wood(-24.065,y+1.427,z,.176,3.062,2.657,teak);
    for(let i=0;i<32;i++)r.box(-23.911,y+1.413,z-1.212+i*.077,.102,2.761,.024,walnut)
   }
   r.print.sign('↑    ROOFTOP   /    LIFT',-13.814,y+2.646,-11.785,2.596,.43,0,'#1e2f38','#ffedcc','TENNIS COURTS    •    POOL DECK');
   r.box(-13.814,y+2.641,-11.855,2.701,.485,.112,0x37291d);
   for(let x of [-14.708,-12.972])r.round(x,y+2.994,-11.846,.012,.425,bronze)
  }
  // The raised gallery returns along three sides. Its inner edge lines
  // up with the last radial tread on the entrance side.
  r.floor(-19.926,-5.233,8.667,18.614,M,.36,0xd9d1be,'floor');
  r.floor(-2.142,-5.141,4.552,18.581,M,.36,0xd8d1c1,'floor');
  r.floor(-9.973,-12.547,11.34,3.996,M,.36,0xd5cdb8,'floor');
  const fence=[[-15.574,4.07],[-15.574,-10.571],[-4.414,-10.571],[-4.414,-2.564]];
  EducationCentre.rail(r,fence,M,false);
  EducationCentre.rail(r,[[-4.411,-.15],[-4.411,4.068]],M,false);
  for(let [x,z,w,d]of [[-19.872,-5.305,8.43,18.653],[-2.166,-5.074,4.46,18.365],[-10.075,-12.541,11.293,4.036]]){
   r.part('soffit',x,M-.508,z,w,.143,d,0xe3d0ae);
   const u=Math.round(w/2.356),v=Math.round(d/2.351);
   for(let i=0;i<u;i++)for(let j=0;j<v;j++){
    let a=x+w*((i+.5)/u-.5),b=z+d*((j+.5)/v-.5);
    r.round(a,M-.647,b,.124,.114,0x5d554c);
    r.lamp(a,M-.712,b,.153,.017,.142,light)
   }
  }
  r.box(-15.568,M-.215,-3.214,.162,.622,14.811,white);
  r.box(-4.431,M-.182,-6.571,.163,.596,8.088,white);
  r.box(-10.015,M-.241,-10.569,11.295,.668,.144,white);
  r.part('soffit',-12.284,L+.163,-5.086,24.863,.238,18.964,0xd0c2a9);
  for(let j=0;j<9;j++){
   const z=-13.71+2.091*j;
   for(let i=0;i<8;i++){
    let u=-23.345+3.21*i;
    r.round(u,L-.033,z,.141,.084,0x777065);
    r.lamp(u,L-.087,z,.207,.032,.196,light)
   }
   if(j%3===0){
    r.part('wood',-12.424,L-.169,z,24.524,.421,.246,teak);
    r.lamp(-12.417,L-.389,z,23.356,.039,.057,0xffdf94)
   }
  }
 }
 function curve(s,r){
  const {flight,p,at}=SeaStair.spiral(-4.417,-7.879,5.351,7.672,PI,-PI*.5,23);
  flight(s,r,0,M);
  for(let i=0;i<23;i++){
   const h=.5*PI*(2-(i+.5)/23),y=M*(i+.5)/23;
   const [x,z]=at(h,6.541);
   r.box(x,y+.089,z,2.266,.025,.424,0xdecfba,-h);
   for(let rr of [5.388,7.634]){
    const a=PI*(1-.5*i/23),b=PI*(1-.5*(i+1)/23);
    for(let j of [0,1,2]){
     let u=lerp(a,b,j/3),H=M*(i+j/3)/23;
     r.beam(p(u,rr,H+.219),p(u,rr,H+1.101),.038,0x423633)
    }
    r.beam(p(a,rr,M*i/23+1.127),p(b,rr,M*(i+1)/23+1.127),.078,0x412c1e,'wood');
    r.beam(p(a,rr,M*i/23+.221),p(b,rr,M*(i+1)/23+.221),.078,0x704732,'wood')
   }
  }
  r.wood(-10.262,.051,-7.901,4.041,.116,.137,0x815534);
  r.part('limestone',-9.073,.071,-6.839,.764,.146,1.371,0xb3a996);
  // A low floral arrangement at the foot of the turn.
  BizFoyer.plant(r,-9.133,.122,-6.807,1.414,0x513e36);
  for(let j=0;j<31;j++){
   let a=j*2.399,d=.298*Math.sqrt((j+.3)/31);
   r.part('soft',-9.165+d*Math.cos(a),1.342+.147*r.rand(),-6.751+d*Math.sin(a),.098,.076,.072,j%3?0xe5ce82:0xf2d9c1,a)
  }
 }
 function lounge(s,r){
  const leather=0x272627;
  for(let [j,z]of [-9.871,-3.077,1.671].entries()){
   const x=-19.879;
   r.part('fabric',x,.016,z,5.849,.021,3.636,j?0x977e5d:0x8b7b69);
   for(let i of [-1,1]){
    const a=i*.391+PI*.46;
    KentReading.tub(r,x-1.142,F,z+i*.847,a,leather);
    KentReading.tub(r,x+1.084,F,z+i*.849,-a,leather)
   }
   r.part('disc',x,.43,z,.517,.067,.517,0x4b3527);
   r.round(x,.246,z,.067,.469,0x8a827a);
   r.round(x,.042,z,.321,.072,ink);
   r.hit(x,0,z,.819,.582,.818);
   r.shade(x,0,z,1.112,1.03,.772,.651);
   EducationCentre.cup(r,x-.351,.467,z+.026);
   r.box(x+.043,.489,z+.112,.327,.025,.219,0xe1dbcf,.143);
   r.box(x+.068,.507,z+.159,.313,.021,.224,j?blue:teak,-.158);
   const u=x-2.633;
   r.round(u,.842,z,.028,1.681,0x645449);
   r.round(u,.054,z,.276,.098,iron);
   r.part('dish',u,1.614,z,.293,.396,.293,0xffbd71,0,PI,0);
   r.lamp(u,1.41,z,.417,.019,.397,light);
   r.round(u,1.857,z,.048,.112,bronze);
   r.hit(u,0,z,.369,1.848,.377)
  }
  // Timber screen below the gallery, backed by a lit wall strip.
  for(let i=0;i<18;i++){
   const x=-23.865+.178*i;
   r.wood(x,1.502,-6.521,.102,3.127,.192,i%2?0x5d4235:0x67412f)
  }
  r.hit(-22.286,0,-6.546,3.284,2.955,.224);
  r.lamp(-22.316,2.961,-6.723,3.274,.041,.063,0xffcf88);
  // A curved information counter looks towards the front doors.
  const arc=(b,h,d=2.222)=>[-4.109+d*Math.sin(b),h,-7.814+d*Math.cos(b)];
  for(let j=0;j<17;j++){
   const a=-1.416+j*.123;
   r.wood(...arc(a,.518),.286,1.007,.361,0x825944,a);
   r.part('granite',...arc(a,1.041),.344,.092,.579,0x3a3734,a);
   r.box(...arc(a,.163,2.41),.313,.169,.037,0xb39256,a);
   r.lamp(...arc(a,.986,2.405),.297,.038,.055,light);
   r.hit(...arc(a,.007),.302,1.058,.347,false,-a)
  }
  r.print.sign('NUSS',...arc(0,.721,2.463),1.018,.369,0,'#6d452c','#e8e2dc','INFORMATION');
  r.box(-4.344,1.32,-5.899,.662,.392,.066,ink);
  r.round(-4.338,1.13,-5.903,.022,.157,silver);
  r.npcAt('krg-greeter',-4.04,0,-6.819,-2.96,'walker','Janice','接待','idle');
  for(let [x,z]of [[-1.024,-4.174],[-1.014,3.203],[-22.892,-12.719],[-23.444,3.017]])BizFoyer.plant(r,x,0,z,1.934,0x4a3836);
  for(let x of [-18.557,-22.841]){
   r.deck=M;
   for(let i of [-1,1])KentReading.tub(r,x,M,-3.14+i*.982,i>0?-.154:PI-.221,0x503f36);
   r.round(x,M+.243,-3.119,.05,.482,silver);
   r.part('disc',x,M+.482,-3.125,.362,.038,.362,0x635149);
   r.hit(x,M,-3.122,.566,.521,.579)
  }
  r.deck=F
 }
 function build(s,r){lower(s,r);curve(s,r);lounge(s,r)}
 return {build}
})();
