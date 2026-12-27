'use strict';
// Shared spaces at the foot of the spiral. The public tour defines the
// room types. Furniture is laid out for free movement and interaction.
const SeaRooms=(()=>{
 const {panel,glass,top,plank}=SeaCommons;
 const {axis,shellBox:box}=ArtsLink;
 const B=4.322,F=8.63,M=12.887,R=17.325,X=-3.864,Z=-10.925;
 const paper=0xe6e4dc,wall=0xd5d1c7,white=0xf8f6ea,ash=0xa8a79e,
  black=0x262b2c,iron=0x4d585c,navy=0x172e46,blue=0x607a80,
  ochre=0xbb8955,oak=0x8e6640,tan=0xd1a578,leaf=0x476328;
 function plants(r,x,y,z,w,d){
  r.wall(x,z,w,d,y,.493,0xb1ada0);
  r.box(x,y+.509,z,w+.055,.063,d+.051,wall);
  r.box(x,y+.546,z,w-.086,.043,d-.09,0x4a4830);
  // Narrow ornamental plants with arching leaves and a dense centre.
  const n=Math.ceil(Math.max(w,d)/.281);
  for(let j=0;j<n;j++){
   let t=(j+.5)/n-.5,u=x+(w>d?t*w:0),v=z+(d>w?t*d:0);
   for(let i=0;i<7;i++){
    let a=i*2.382+j*2.39,b=.42+.827*r.rand(),c=[0x697331,0x61814a,0x385b30,0x427340,0x537831][(j+3*i)%5];
    let h=.189+.173*r.rand(),m=h*Math.sin(b);
    r.part('ball',u+m*Math.cos(a),y+.559+h*Math.cos(b),v+m*Math.sin(a),.098,h+.066,.044,c,-a,0,-b)
   }
  }
 }
 function vignette(r,x,z,y,a,t,u){
  const c=Math.cos(a),s=Math.sin(a),p=d=>[x+d*s,y+1.623,z+d*c];
  r.box(...p(.045),1.154,1.493,.062,navy,a);
  r.graphic('Sea Way '+t,144,192,(g,w,h)=>{
   g.fillStyle='#132d47';g.fillRect(-2,-2,w+4,h+4);
   g.fillStyle='#df7835';g.fillRect(0,h-6,w,6);
   g.font='bold 28px Segoe UI';g.fillStyle='#faf5e9';g.fillText(t,13,34);
   g.font='600 12px Segoe UI';
   for(let [j,q]of u.entries()){
    g.fillStyle='#a8c5db';g.fillText(q[0],12,57+j*42);
    g.fillStyle='#f8f5eb';g.fillText(q[1],12,73+j*42,w-16)
   }
  },...p(.093),1.131,1.472,a)
 }
 function gallery(s,r){
  const rim=3.792;
  for(let y of [B,F,M]){
   // Patch the corners beneath the circular balustrade, retaining the
   // true opening for the flights below.
   s.band(X,Z,2.784,4.662,y+.021,y+.021,0xd6cfc0,56);
   s.band(X,Z,2.812,2.843,y+.024,y+.024,0x857662,56);
   s.band(X,Z,4.518,4.553,y+.024,y+.024,0xa39986,56);
   for(let a of [0,PI/2,PI,PI*1.5]){
    let d=5.133;
    r.round(X+Math.cos(a)*d,y+3.759,Z+Math.sin(a)*d,.12,.089,ash);
    r.lamp(X+Math.cos(a)*d,y+3.711,Z+Math.sin(a)*d,.142,.037,.143)
   }
  }
  for(let j=0;j<42;j++){
   if(j>=34)continue;
   let a=2.965+j*tau/42,b=a+tau/42;
   const {q,t,w}=axis(X+rim*Math.cos(a),Z+rim*Math.sin(a),X+rim*Math.cos(b),Z+rim*Math.sin(b));
   // Opaque parapet and narrow slot vents in the crown of the well.
   r.box(...q(w*.5,M+.381),w+.017,.812,.124,0xe5e2d7,-t);
   r.box(...q(w*.5,M+.799),w+.025,.052,.143,0xc0c5bc,-t);
   r.box(...q(w*.5,R-.988,.061),w+.052,.419,.096,iron,-t);
   for(let i=0;i<5;i++)r.box(...q(w*.5,R-.818-i*.079,.116),w+.029,.029,.066,0xa8b3b2,-t)
  }
  for(let y of [F,M]){
   const hi=y===F?3.714:3.692;
   // A warm corridor from the common area to the lift, with a recessed
   // strip of light on each side of the oak ceiling.
   if(y===F){
    plank(r,F,-18.767,-5.453,5.422,4.754,1,true);
    plank(r,F,6.906,-16.393,19.813,3.447,0,true)
   }
   for(let [x,z,w,d]of [[6.24,-7.994,1.115,19.33],[-5.39,-5.822,22.663,.716]]){
    r.box(x,y+hi-.021,z,w,.276,d,0xe6e3da)
   }
   top(r,5.22,-16.628,19.799,5.777,y,0xc7c1b6);
   top(r,-17.691,-3.168,5.197,6.463,y,0xbfbab0);
   // Cabinet for recycling, directory and high-level wayfinding at the lift.
   r.wall(7.297,-17.325,2.964,1.115,y,3.948,0x69675f);
   vignette(r,7.209,-16.788,y,0,y===M?'L2':'L1',y===M?
    [['↑  LIFT','Roof Garden'],['←  COMMON','Research Labs'],['→  EAST','Seminar Room']]:
    [['↑  LIFT','Roof Garden'],['←  WEST','Makers@SoC'],['→  EAST','Seminar Rooms']]);
   plants(r,14.906,y,-17.151,3.427,.796);
   for(let j=0;j<10;j++)r.wood(13.572+j*.302,y+1.942,-17.731,.213,3.944,.191,j%2?oak:ochre);
   r.wall(14.952,-18.023,3.642,.486,y,4.016,black);
   r.box(10.766,y+3.195,-15.761,6.724,.201,1.074,0xbab4a7);
   r.lamp(10.767,y+3.083,-15.337,6.534,.043,.069,0xffdf9d)
  }
  // A recessed gallery. The clear gap between 9 and 10 metres west of
  // the centre line is the route from the spiral to Makers@SoC.
  glass(r,-18.184,-12.523,-11.669,-12.517,F,3.679,true);
  glass(r,-11.665,-12.519,-11.663,-7.184,F,3.679,true);
  panel(r,-18.235,-7.126,-11.669,-7.126,F,3.821,0x666662,1);
  panel(r,-18.233,-12.526,-18.233,-7.122,F,4.025,wall);
  vignette(r,-11.691,-8.403,F,PI/2,'COM3',[['↑  LEVEL 1','Makers@SoC'],['→  STAIRS','Common space'],['↓  CANTEEN','The Terrace']]);
  r.deck=F;
  ComputingFoyer.ceiling(r,-18.211,-11.687,-12.337,-7.231,F);
  ComputingFoyer.table(r,-15.293,-9.907,2,null,F);
  // Low partitions with timber trims around the vertical circulation.
  glass(r,.961,-13.747,.961,-8.701,F,3.62,true);
  glass(r,.961,-8.696,4.44,-8.696,F,3.639,true);
  panel(r,4.448,-8.695,4.448,-13.772,F,3.997,0x87857d,1);
  r.wood(2.326,F+.987,-10.799,.816,2.014,3.557,ochre);
  for(let z of [-11.536,-10.012]){
   for(let h=0;h<4;h++)r.wood(2.238,F+.542+h*.406,z,.859,.058,1.528,oak);
   r.round(2.01,F+1.997,z,.186,.361,white)
  }
  r.buttonSign('←  Makers@SoC','STAIRS    /    LIFT   →',-11.529,F+2.887,-10.532,2.771,.542,PI*.5);
  r.deck=M;
  ComputingFoyer.ceiling(r,-17.226,-10.683,-11.984,-7.987,M);
  ComputingFoyer.table(r,-14.299,-9.864,2,null,M);
  plants(r,-14.469,M,-7.937,5.319,.644);
  r.deck=F
 }
 function circle(r,x,z,y,a=0){
  r.deck=y;
  r.round(x,y+.041,z,.292,.064,black);
  r.round(x,y+.375,z,.065,.644,iron);
  r.round(x,y+.674,z,.363,.103,black);
  r.round(x,y+.741,z,.799,.082,tan);
  r.round(x,y+.791,z,.062,.018,iron);
  r.hit(x,y,z,1.415,.793,1.415);
  r.shade(x,y,z,1.417,1.443,.616,.435);
  for(let j=0;j<4;j++){
   const t=a+j*PI/2+.09*r.rand(),s=Math.sin(t),c=Math.cos(t),u=x-1.045*s,v=z+1.045*c;
   const part=(i,h,k,w,d,b,col)=>r.box(u+i*c-k*s,y+h,v+i*s+k*c,w,d,b,col,-t);
   r.round(u,y+.461,v,.261,.091,0x292b2f);
   r.round(u,y+.239,v,.053,.39,iron);
   for(let k=0;k<5;k++){
    let b=t+k*tau/5,X=u+.299*Math.cos(b),Z=v+.299*Math.sin(b);
    r.beam([u,y+.148,v],[X,y+.084,Z],.048,black);
    r.part('stool',X,y+.049,Z,.041,.065,.041,iron,-b,0,PI/2)
   }
   part(0,.746,.252,.504,.497,.067,0x34383b);
   part(0,.764,.209,.464,.427,.033,0x242928);
   for(let k of [-1,1]){
    part(.272*k,.534,.029,.055,.234,.061,iron);
    part(.268*k,.661,.048,.069,.042,.314,black)
   }
   r.hit(u,y,v,.528,.989,.559,false,t);
   r.action(u,y,v,1.402,'坐在讨论桌旁',()=>Venues.sit(r.v(u,y+1.258,v),r.site.angle+t),.08,.12)
  }
 }
 function seminar(r){
  const y=F;
  // Daylit group seminar space, behind the common east-west passage.
  panel(r,19.868,-14.893,19.868,-30.757,y,3.93,0x9c8676);
  panel(r,45.668,-30.747,45.668,-14.944,y,3.984,0x486067);
  panel(r,19.983,-14.971,25.92,-14.971,y,3.912,paper);
  glass(r,28.54,-14.971,38.269,-14.971,y,3.498,true);
  panel(r,38.269,-14.971,45.712,-14.971,y,4.102,0x837866,1);
  glass(r,19.813,-30.763,45.736,-30.763,y,3.794);
  r.deck=y;r.slider(27.234,-14.972,2.596,2.573);
  r.box(32.653,y+3.252,-14.973,12.804,1.181,.173,wall);
  r.buttonSign('MULTIPURPOSE HALL','School of Computing   /   Level 1',27.223,y+3.026,-14.864,3.346,.586);
  top(r,19.896,-30.696,45.749,-14.947,y,0xc6a578,'wood');
  r.part('soffit',32.78,y+3.654,-22.851,25.743,.265,15.766,paper);
  for(let j=0;j<7;j++){
   let z=-29.674+j*2.269;
   r.box(32.713,y+3.485,z,24.376,.065,.151,0x6c7272);
   r.lamp(32.692,y+3.442,z,23.926,.038,.096,0xfff8ea);
   if(j%2===0){
    r.box(32.66,y+3.51,z+.599,25.127,.034,.08,black);
    r.box(32.66,y+3.51,z+.781,25.127,.034,.061,iron)
   }
  }
  for(let x of [21.188,28.883,36.509,44.195]){
   r.round(x,y+1.838,-30.27,.327,3.693,ash);r.hit(x,y,-30.27,.633,3.648,.643)
  }
  for(let j=0;j<4;j++){
   const x=23.279+6.169*j;
   for(let z of [-26.863,-21.333])circle(r,x,z,y,.286*j+.18);
   if(j%2===0){
    for(let k of [0,1])r.box(x+2.764+k*.277,y+3.225,-23.621,.037,.59,.027,ash);
    r.box(x+2.889,y+2.953,-23.621,.582,.239,.461,white);
    r.box(x+2.891,y+2.941,-23.405,.418,.177,.054,iron);
    r.lamp(x+2.987,y+2.937,-23.371,.11,.112,.025,0xc2edfa)
   }
  }
  // Presentation screens in adjacent combinable seminar bays.
  for(let x of [22.689,36.147]){
   r.box(x,y+1.993,-15.294,5.134,2.644,.147,black);
   r.graphic('seaSeminar',383,191,(g,w,h)=>{
    g.fillStyle='#123248';g.fillRect(-2,-2,w+4,h+4);
    for(let i=0;i<8;i++){
     g.beginPath();g.strokeStyle=i%2?'#72c9d2':'#3b8b93';g.lineWidth=2;
     g.ellipse(284,100,66,29,i*PI/8,0,tau);g.stroke()
    }
    g.fillStyle='#f7eee2';g.font='600 12px Segoe UI';g.fillText('NUS     /     COMPUTING',18,29);
    g.font='bold 32px Segoe UI';g.fillText('Design',17,87);g.fillText('in motion',17,121);
    g.fillStyle='#efac49';g.fillRect(19,148,43,3);
    g.fillStyle='#90d7e1';g.font='12px Arial';g.fillText('STUDENT SHOWCASE     01',18,175)
   },x,y+1.992,-15.377,5.017,2.537,PI);
   for(let j=0;j<6;j++)r.wood(x-2.005+j*.813,y+.379,-15.323,.805,.727,.237,ochre);
   r.wood(x,y+.723,-15.555,5.079,.071,.329,oak)
  }
  r.npcAt('seahall',30.263,y,-17.812,1.72,'hiker','Pearl','在布置作品展的同学');
  for(let j=0;j<27;j++){
   r.wood(20.077,y+1.753,-29.941+j*.543,.141,3.527,.517,j%2?0xbca88b:0xc2b194)
  }
  for(let z of [-26.682,-18.544])plants(r,44.968,y,z,.568,3.762)
 }
 // The L2 map puts a seminar room beside the bank of meeting rooms.
 // Use the orange, low-backed furniture and slatted panels in the
 // public project gallery. The furnishings are for play.
 function meeting(r){
  const y=M;
  r.deck=y;
  const x=27.243,z=2.491;
  glass(r,19.701,z,25.827,z,y,3.424,true);
  glass(r,28.656,z,34.719,z,y,3.424,true);
  r.slider(x,z,2.824,2.711,1);
  r.box(x,y+3.262,z,2.927,1.071,.233,0x40444a);
  r.box(x,y+3.637,z,15.014,.492,.335,0xe4ded1);
  r.buttonSign('SEMINAR ROOM 21','COM 3   ·   02-40',x,y+3.058,z+.161,2.448,.487);
  r.buttonSign('←   ROOF    /    LIFT    →','LEVEL 2',x,y+3.058,z-.155,2.446,.48,PI);
  for(let i of [20.032,34.393]){
   r.round(i,y+1.939,2.761,.274,3.91,0xacaead);
   r.hit(i,y,2.768,.502,3.918,.502)
  }
  top(r,19.701,-16.283,34.671,2.428,y,0xc6a073,'wood');
  r.box(27.224,y+3.803,-6.764,14.914,.161,18.522,paper);
  // Oak ceiling insets and a glass panel beside a wide teaching screen.
  for(let j=0;j<5;j++){
   const v=-14.191+3.634*j;
   for(let i=0;i<11;i++)r.wood(26.981,y+3.646,v-.931+i*.18,13.898,.197,.076,i%3?0xb59874:0xad8d6c);
   r.box(27.016,y+3.668,v+1.366,13.838,.109,.177,0x747476);
   r.lamp(26.988,y+3.601,v+1.364,13.422,.041,.128,0xfff3d8)
  }
  for(let i=0;i<109;i++){
   const u=19.941+i*.133;
   r.wood(u,y+1.792,-15.956,.076,3.663,.206,i%4?0x9c7148:0x845537)
  }
  for(let i=0;i<3;i++){
   const u=22.901+i*4.258;
   circle(r,u,-12.537,y,i*.224);
   circle(r,u,-7.889,y,.542-i*.131);
   if(i%2===0){
    r.box(u,y+2.134,-15.71,3.571,2.114,.162,black);
    r.graphic('seaSeminar',383,191,()=>{},u,y+2.135,-15.614,3.443,1.982,0);
    r.box(u,y+3.187,-11.186,.461,.263,.357,white);
    r.box(u,y+3.402,-11.18,.066,.269,.072,iron)
   }
  }
  for(let k of [-1,1]){
   const u=x+k*3.997;
   for(let j=0;j<3;j++){
    const a=.282+2.094*j;
    KentReading.tub(r,u-1.471*Math.sin(a),y,-2.761+1.471*Math.cos(a),a,j===2?0xd48139:0xb45e30)
   }
   r.round(u,y+.083,-2.76,.277,.074,iron);
   r.round(u,y+.246,-2.76,.049,.418,black);
   r.round(u,y+.464,-2.76,.583,.082,0x644c37);
   r.hit(u,y,-2.76,1.126,.514,1.126);
   EducationCentre.cup(r,u+.318,y+.516,-2.735);
   KentReading.openBook(r,u-.049,y+.51,-2.63,1);
   plants(r,u,y,1.883,4.69,.663);
   for(let i=0;i<16;i++)r.wood(u+2.439*k+.097*(i-8),y+1.79,2.083,.048,3.622,.146,0xa16b48)
  }
  // Corridor lights continue to the open stair bay.
  for(let j=0;j<8;j++){
   const u=10.932+j*4.131;
   r.part('soffit',u,y+3.801,4.562,4.154,.124,3.929,paper);
   r.box(u,y+3.747,3.314,4.135,.149,.166,0x806443);
   r.lamp(u,y+3.656,3.319,4.142,.047,.079,0xffe2a9);
   r.round(u,y+3.739,5.187,.144,.07,iron);
   r.lamp(u,y+3.702,5.198,.121,.033,.117,0xffe9c4)
  }
  r.deck=F
 }
 function build(s,r){gallery(s,r);seminar(r);meeting(r)}
 return {build,plants,circle,vignette}
})();
