'use strict';
// Benefactors' Foyer. Two back-lit cylindrical columns, a tall blue wall,
// timber side walls and alternating colour panels on the auditorium side.
const ShawFoyer=(()=>{
 const {F,M,L,N}=ShawHouse;
 const {axis}=ArtsLink;
 const night=0x252437,brass=0xa8874a,linen=0xe0ddd4,steel=0x7a7776,pearl=0xe7e2d9,
  teak=0xb2855d,oak=0xbf976d,warm=0xfff5d4,ice=0xd0d3ca,black=0x322f32;
 const center=-9.967,end=-12.774;
 function litColumn(r,x,z){
  const Y=M+.124,h=N-M-.634,w=.522;
  r.round(x,M+h/2,z,.498,h+.524,0xacaca5);
  r.hit(x,M,z,1.019,h+.137,1.015);
  r.shade(x,M,z,.947,.96,.897,.673);
  r.round(x,M+.071,z,.547,.143,steel);
  r.round(x,M+h+.162,z,.542,.184,steel);
  for(let i=0;i<24;i++){
   const a=(i+.5)*tau/24;
   r.graphic('shaw-light-cylinder',480,768,(g,W,H)=>{
    const grad=g.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,'#b9d1b3');grad.addColorStop(.576,'#819985');grad.addColorStop(.802,'#8da386');grad.addColorStop(1,'#6f967f');
    g.fillStyle=grad;g.fillRect(-2,-2,W+4,H+4);
    for(let j=0;j<29;j++)for(let k=0;k<18;k++){
     let l=26.667*(k+.49),t=26.483*(j+.469),p=10+.73*Math.sin(.527*k+.366*j);
     g.fillStyle=(j<6||j>22)?'#ffffe3':(k+j)%8<4?'#f4c275':'#fff3ba';
     g.beginPath();
     for(let i=0;i<8;i++){
      const a=i*PI/4;
      g.lineTo(l+Math.sin(a)*p,t+Math.cos(a)*p)
     }
     g.fill()
    }
    g.strokeStyle='#604922b7';g.lineWidth=3;
    for(let i=0;i<8;i++)for(let k=0;k<4;k++){
     g.beginPath();g.moveTo(i*96-372,k*195-28);g.lineTo(i*96+561,(k-1)*158+877);g.stroke()
    }
   },x+Math.sin(a)*w,Y+h/2,z+Math.cos(a)*w,.139,h,a,[i/24,0,(i+1)/24,1])
  }
  for(let i=0;i<=4;i++){
   const t=Y+h*i/4;
   r.round(x,t,z,.541,.087,i%2?brass:steel);
   r.round(x,t-.013,z,.553,.017,0xd7cfb0)
  }
 }
 function benefactors(s,r){
  const w=8.983;
  r.wall(center,end,w,.447,M,4.109,night);
  r.graphic('sfah-tribute',952,419,(g,w,h)=>{
   g.fillStyle='#241f36';g.fillRect(-2,-2,w+4,h+4);
   g.fillStyle='#373144';
   for(let i=0;i<=12;i++)g.fillRect(79*i-1,0,1,h);
   for(let i=0;i<=6;i++)g.fillRect(0,i*69,952,1);
   g.fillStyle='#fff8e6';g.textAlign='center';
   g.font='bold 37px Arial';g.fillText('SHAW FOUNDATION ALUMNI HOUSE',w/2,99,w-128);
   g.font='17px Georgia';g.fillText('National University of Singapore',w/2,154);
   g.font='bold 24px Georgia';g.fillText('Benefactors’ Foyer',w/2,193);
   g.fillStyle='#b99c64';g.fillRect(356,227,240,2);
   g.font='15px Georgia';g.fillStyle='#ded6be';
   g.fillText('In recognition of the Founding Benefactors,',w/2,284);
   g.fillText('alumni and friends of the University',w/2,310);
   g.font='bold 13px Arial';g.fillText('S H A W   F O U N D A T I O N',w/2,373)
  },center,M+2.196,end+.24,w-.054,3.766);
  r.wall(center,end,w+.048,.486,M,.292,0xb3aa94,'granite');
  for(let d of [-1,1]){
   const x=center+3.881*d;
   litColumn(r,x,-8.731);
   r.wall(center+d*5.161,end,1.42,.233,M,4.191,linen);
   r.wall(center+d*5.729,-7.667,.207,10.284,M,6.945,0xd5c9b3);
   r.part('wood',center+d*5.61,M+2.024,-7.756,.074,4.107,10.095,oak);
   for(let j=0;j<67;j++)
    r.box(center+d*5.569,M+2.098,-12.752+.152*j,.017,3.942,.011,0x936344);
   r.box(center+d*5.48,M+.14,-7.762,.225,.268,10.138,steel);
   r.lamp(center+d*5.44,M+.204,-7.752,.056,.037,10.019,warm)
  }
  EducationCentre.glazing(r,[[-15.563,end],[-4.352,end]],M+4.075,M+6.943,1.451,0xbcbeba,null,false);
  clerestory(r);
  r.wall(center,end,11.301,.221,M+4.023,.425,0xdbdbd3);
  r.wall(center,end,11.313,.239,M+6.241,.971,white());
  function white(){return 0xeeeae2}
  r.part('soffit',center,N-.587,-7.718,11.747,.18,11.384,linen);
  for(let k=0;k<4;k++){
   const z=-11.773+k*2.793;
   r.box(center,N-.723,z,8.199,.093,.572,0xb4b4b1);
   r.lamp(center,N-.773,z,8.041,.058,.484,0xfffae5);
   for(let i=0;i<7;i++){
    const x=center+(i-3)*1.615;
    r.round(x,N-.699,z+.995,.126,.099,0xa5a298);
    r.lamp(x,N-.762,z+.995,.132,.041,.123,0xffe5c5)
   }
  }
 }
 function clerestory(r){
  // Borrowed daylight in the upper storey. Keep the glass transparent.
  r.wall(center,-17.134,11.324,.16,L,N-L,0xb6aa97);
  r.part('tile',center,L+.011,-14.839,11.248,.041,4.612,0xd1cdc2);
  for(let i=0;i<=7;i++){
   const x=center-4.874+i*1.369;
   r.box(x,L+1.57,-16.987,1.251,2.305,.17,i===1||i===5?0x6c5f50:0xb4c2c2);
   r.lamp(x,L+2.173,-16.867,1.137,.921,.046,0xd5e1e6);
   r.lamp(x,N-.651,-15.295,.752,.074,.216,warm)
  }
  for(let i=0;i<4;i++){
   const z=-11.663+i*2.516;
   r.box(center-5.576,M+5.104,z,.105,1.695,1.624,0x908a79);
   r.box(center-5.522,M+5.104,z,.062,1.572,1.499,0xd5dbd2);
   r.box(center-5.488,M+5.113,z,.028,1.537,.042,0x918f87);
   r.box(center-5.441,M+4.322,z,.332,.053,1.607,0xe7e4df)
  }
 }
 function colours(r){
  const x=center+5.49;
  const colours=[0x347170,0xaaa076,0x2b827a,0x92714c,0x966447,0x97703e,0xa0a183];
  for(let i=0;i<7;i++)for(let j=0;j<8;j++){
   const z=-12.047+i*1.375,h=1.038+j*.388;
   if(i>1&&i<5&&j<5)continue;
   r.box(x,M+h,z,.119,.262,1.227,colours[(i*5+3*j)%7]);
   r.box(x-.063,M+h-.127,z,.085,.013,1.192,0x645546)
  }
  r.box(x,M+1.247,-7.877,.161,2.421,2.667,0x553d27);
  for(let t of [-1,1]){
   r.wood(x-.112,M+1.23,-7.877+t*.625,.116,2.267,1.221,0x835634);
   r.box(x-.209,M+1.131,-7.877+t*.206,.087,.551,.043,brass)
  }
  r.print.sign('AUDITORIUM',x-.164,M+2.689,-7.881,1.637,.221,-PI/2,'#b69974','#281d19');
  r.wall(center-5.537,-9.428,.252,2.973,M,2.649,0x4b4136);
  for(let i=0;i<2;i++){
   const v=-9.408+(i-.5)*1.386;
   r.wood(center-5.386,M+1.259,v,.118,2.451,1.361,0x926c56);
   r.box(center-5.314,M+1.021,-9.408+(i-.5)*.362,.056,.401,.032,brass)
  }
  const z=-6.072;
  r.box(center-5.474,M+1.51,z,.237,1.118,2.561,0x665644);
  r.wood(center-5.345,M+1.503,z,.03,1.047,2.486,0x432e2c);
  r.part('limestone',center-5.317,M+.514,z,.541,1.036,3.089,0xcab190);
  r.box(center-5.147,M+1.041,z,.633,.061,3.071,0xe3d5c3);
  r.hit(center-5.263,M,z,.788,1.061,3.056);
  r.print.sign('BASIL',center-5.296,M+1.896,-6.075,.638,.276,PI/2,'#39302d','#ddcead')
 }
 function gallery(s,r){
  const wall=(x,z,u,v,c=linen,n=0)=>SeaCommons.panel(r,x,z,u,v,M,L-M-.335,c,n);
  wall(-20.469,-8.107,-20.471,15.378);
  wall(-20.494,-8.085,-17.343,-8.079);
  wall(-20.277,15.263,-20.267,20.521);
  wall(-20.328,20.499,8.649,20.462,linen,6);
  wall(8.543,20.492,8.466,13.47);
  wall(8.483,13.498,1.899,13.493);
  wall(-6.837,.691,-6.786,-2.603);
  wall(-6.786,-2.601,-4.217,-2.603);
  wall(-1.911,-2.294,-1.911,2.811);
  wall(-6.824,4.641,-1.926,4.594);
  wall(-1.991,4.581,-1.923,6.951);
  wall(-1.931,6.984,1.867,6.999);
  wall(1.944,6.961,1.916,13.422);
  r.part('soffit',-9.861,L-.522,2.415,12.97,.113,9.659,linen);
  for(let j=0;j<4;j++)for(let k=0;k<6;k++){
   let x=-15.639+k*2.054,z=-1.348+j*2.511;
   r.lamp(x,L-.595,z,.529,.045,.223,warm)
  }
  ShawConcourse.suspended(r,-11.025,-1.803,M,0,'↑   BENEFACTORS’ FOYER','BASIL     /     AUDITORIUM',3.034);
  ShawConcourse.suspended(r,-9.328,6.054,M,PI,'↑   SPIRAL STAIR','WATERWAY    /   EXIT')
 }
 function build(s,r){benefactors(s,r);colours(r);gallery(s,r)}
 return {build}
})();
