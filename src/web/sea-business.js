'use strict';
// The back of COM3 under the labs opens onto two levels of BIZ2.
// Retain the route past the drinks counter before placing any tables.
// Stall positions and table counts are gameplay choices.
const SeaBusiness=(()=>{
 const {boards}=ArtsLink;
 const F=8.63,base=0xe2e1db,wall=0xe8e7e2,cap=0xbdb8af,pine=0xc09261,wood=0xad7447,slate=0x524a43,
   trim=0x453125,cream=0xe6e2d6,black=0x242b2c,iron=0x53585b,steel=0x999993;
 function mouth(r){
  const x=-44.938;
  r.box(x,F+5.172,46.818,4.321,3.011,.111,slate);
  // Open to 3.72 m under the lettering.
  r.box(x,F+3.944,47.013,4.411,.544,.201,0x392f29);
  r.box(x,F+3.662,47.025,4.371,.061,.311,0xb78551);
  for(let k of [-1,1]){
   r.wood(x+k*2.116,F+1.844,46.916,.173,3.67,.378,trim);
   r.box(x+k*2.116,F+.093,46.937,.227,.174,.386,iron)
  }
  for(let j=0;j<22;j++){
   const u=x+(j-10.5)*.19;
   r.wood(u,F+4.961,46.841,.132,2.611,.287,j%3?0xb48152:0x935e3e)
  }
  r.box(x,F+3.381,46.951,4.192,.723,.133,0x273132);
  r.print.sign('THE   TERRACE',x,F+3.382,47.029,4.129,.666,0,'#273132','#faf5e6','DRINKS    /    FOOD    /    SEATING');
  r.lamp(x,F+3.956,47.131,4.28,.118,.098,0xffcf8d);
  const mark=-42.554;
  r.box(mark,F+1.937,46.783,.71,3.879,.581,trim);
  r.hit(mark,F,46.768,.751,3.91,.598);
  r.box(mark,F+1.717,47.082,.593,.824,.071,black);
  r.print.sign('L1',mark,F+1.717,47.127,.571,.787,0,'#232c2f','#fdefdc','COM3');
  // A warm overhead light marks the change from brick to pale tiles.
  r.part('tile',x,F-.031,51.798,4.153,.089,10.344,0xd7cfc2);
  for(let k of [-1,1])r.box(x+2.061*k,F+.017,51.751,.061,.009,10.239,steel);
  for(let j=0;j<4;j++){
   const z=48.089+2.377*j;
   for(let k of [-1,1])r.box(x+.084*k,F+.016,z-.066*k,.079,.023,.274,0x867967,.664*k)
  }
 }
 function returnWall(r){
  const y=F;
  // Back of the kitchens above a line of glazed display panels.
  r.box(-34.647,y+3.069,45.913,14.996,6.102,.154,0x6f5341);
  for(let i=0;i<8;i++){
   const x=-41.234+1.783*i;
   r.wood(x,y+3.127,46.041,1.775,6.233,.106,i%2?0x865835:0x815435);
   r.box(x,y+.26,46.061,1.751,.487,.184,slate);
   for(let j=0;j<7;j++)r.wood(x+(j-3)*.243,y+4.658,46.142,.088,3.061,.11,0x99643b);
   r.box(x,y+1.891,46.145,.083,2.796,.147,0x65412b)
  }
  function poster(k){
   return (c,w,h)=>{
    const fill=(x,y,u,v,k)=>{c.fillStyle=k;c.fillRect(x,y,u,v)};
    const col=['#b14d31','#29475b','#386453'][k];
    fill(0,0,w,h,'#f9f3e4');fill(0,0,w,59,col);
    c.fillStyle='white';c.textAlign='left';c.font='bold 22px Arial';
    c.fillText('CAMPUS   /   '+['01','02','03'][k],18,38);
    c.fillStyle=col;c.font='bold 33px Georgia';c.fillText(['Share a table','Return trays','Take a break'][k],17,108,w-35);
    fill(19,136,w-38,h-205,['#eecb8b','#dbdfd9','#f4d8a9'][k]);
    const circle=(x,y,d,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,d,0,Math.PI*2);c.fill()};
    if(k===0){
     fill(91,201,98,84,col);
     for(let s of [-1,1])for(let t of [-1,1])circle(w/2+82*s,242+43*t,24,'#b96a42')
    }else if(k===1){
     fill(47,171,w-94,133,col);circle(123,237,51,'#ede5d2');circle(123,237,37,'#759896');
     fill(190,194,5,87,'#eee4d8');circle(193,187,10,'#eee4d8')
    }else{
     circle(118,237,72,col);circle(173,237,37,col);circle(173,237,26,'#f4d8a9');
     circle(117,237,57,'#e2e7d6');circle(117,237,46,'#9e582f')
    }
    c.fillStyle=col;c.font='bold 18px Arial';c.fillText('THE TERRACE    ·    COM 3',19,h-24)
   }
  }
  for(let k=0;k<3;k++){
   const x=-40.584+2.034*k;
   r.box(x,y+1.792,46.223,1.491,2.079,.143,0x282420);
   r.graphic('terrace-rule'+k,196,280,(c,w,h)=>{c.scale(.7,.7);poster(k)(c,280,400)},x,y+1.796,46.302,1.384,1.977)
  }
  for(let k=0;k<13;k++){
   const u=-41.715+k*1.117;
   r.box(u,F+3.261,46.294,1.09,.11,.366,slate);
   r.lamp(u,F+3.188,46.357,.977,.038,.092,0xffca79)
  }
  for(let j=0;j<3;j++){
   const x=-34.147+1.681*j;
   r.box(x,F+1.439,46.313,1.217,2.792,.138,0x49372a);
   r.box(x,F+1.356,46.388,1.108,2.609,.114,0x815739);
   for(let k=0;k<9;k++)r.box(x,F+.476+k*.181,46.467,.892,.085,.081,0x543629);
   r.box(x+.369,F+1.017,46.524,.051,.266,.081,steel)
  }
 }
 function services(r){
  r.wall(-49.911,54.599,4.331,15.281,F,3.991,wall);
  r.wall(-29.018,58.281,3.492,10.172,F,3.993,wall);
  for(let k of [-1,1]){
   const x=k<0?-47.701:-30.812,z=k<0?54.594:58.28,d=k<0?15.267:10.149;
   r.box(x,F+.177,z,.149,.348,d,slate);
   r.box(x,F+3.284,z,.163,1.081,d,cream);
   for(let i=0;i<=5;i++)r.box(x,F+1.548,z+d*(i/5-.5),.154,2.481,.034,0xaea291);
   for(let i=0;i<2;i++){
    const v=z+d*(i*.384-.216);
    r.box(x-.081*k,F+1.303,v,.137,2.605,2.037,iron);
    for(let j of [-1,1]){
     r.box(x-.133*k,F+1.266,v+j*.486,.091,2.507,.932,0x938e82);
     for(let a=0;a<11;a++)r.box(x-.181*k,F+.492+a*.128,v+j*.487,.039,.075,.761,0x706f67);
     r.box(x-.218*k,F+1.148,v+j*.113,.073,.341,.039,black)
    }
   }
   r.box(x-.188*k,F+2.18,z,.135,1.291,1.376,trim);
   r.print.sign('COM3',x-.268*k,F+2.176,z,1.371,1.26,-k*PI/2,'#47382d','#fef5dd','SCHOOL   OF   COMPUTING')
  }
  // A second bank of seats remains in sight of the bridge.
  for(let x of [-42.02,-34.906]){
   for(let z of [52.728,61.621]){
    r.round(x,F+1.942,z,.304,3.922,0xe7e7e1);r.hit(x,F,z,.586,4.026,.581);
    r.round(x,F+.119,z,.316,.208,steel);r.round(x,F+3.473,z,.389,.444,base)
   }
  }
  const f=(u,v)=>BizFoyer.plant(r,u,F,v,1.686,0x96846c);
  for(let p of [[-42.148,59.844],[-47.077,59.091],[-31.706,53.616],[-32.191,62.014]])f(...p)
 }
 function shade(r){
  for(let [x,z,w,d]of [[-45.381,58.712,13.17,10.82],[-32.655,57.261,12.334,13.305],[-38.994,49.096,16.904,4.356]]){
   r.box(x,F+3.844,z,w,.298,d,0x7c7873);
   for(let j=0;j<6;j++){
    const v=z+d*((j+.5)/6-.5);
    r.box(x,F+3.701,v,w,.086,d/6-.039,0xe0dece)
   }
   for(let u of [-1,0,1]){
    const l=x+u*(w*.303);
    r.box(l,F+3.586,z,.094,.147,d+.044,slate);
    for(let k of [-1,1])r.lamp(l,F+3.494,z+d*.229*k,.087,.036,d*.263,0xfffaef)
   }
  }
  for(let j=0;j<14;j++)r.wood(-46.67+.267*j,F+3.531,57.057,.172,.128,8.917,j%3?pine:wood);
  boards(r,-44.535,F+2.956,60.489,0,3.641,['THE TERRACE    ↑','FOOD    /    DRINKS'],['↑    BIZ2   /    LT19','BUSINESS   SCHOOL']);
  boards(r,-39.759,F+2.898,61.767,PI,3.817,['STAIRS   /   BIZ2   ↑','COM2   B1    /    LEVEL 3'],['↑   FOOD   /    SEATING','COM3    /    LEVEL 1'])
 }
 function tables(r){
  r.part('wood',-37.087,F-.017,55.708,10.47,.061,12.637,0xc2a687);
  const tables=[[-40.128,51.464,3],[-36.727,51.468,3],[-33.119,51.453,2],[-40.117,54.983,3],[-36.72,54.997,3,['seadiner3','Mia','walker']],[-33.139,54.983,2],[-33.213,58.479,2],[-40.147,58.443,3,null,true],[-36.676,58.477,3]];
  for(let p of tables)TerraceFood.table(r,...p);
  for(let j=0;j<3;j++){
   const x=-38.993+2.638*j;
   r.round(x,F+2.978,51.391,.013,1.147,iron);
   r.round(x,F+2.427,51.391,.129,.207,0xe9e9e2);
   r.lamp(x,F+2.303,51.391,.166,.029,.168)
  }
 }
 function build(s,r){services(r);shade(r);returnWall(r);mouth(r);tables(r)}
 return {build}
})();
