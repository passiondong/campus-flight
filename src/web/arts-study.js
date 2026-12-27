'use strict';
// The glass bays and study furniture are seen from both ends of the
// central hall. Keep its main circulation routes clear, including level 4.
const ArtsStudy=(()=>{
 const {leaf,table}=ArtsCoffee;
 const {glazing,cup,laptop,rail}=EducationCentre;
 const t=PI/2,ash=0x909791,ivory=0xf4f2ed,lime=0xd7d4c8,black=0x303234,navy=0x28455d,
       chestnut=0x8b5538,charcoal=0x4b4544,bronze=0x795541,oak=0xb98c64;
 function door(r,x,y,z,d,rot=0,w=1.241,letter='AS8'){
  const u=Math.cos(rot),v=Math.sin(rot),put=(a,h,l,W,H,D,col)=>{
   r.box(x+u*a+v*l,y+h,z-v*a+u*l,W,H,D,col,rot)
  };
  put(0,1.138,0,w+.122,2.338,.139,0x70665e);
  put(0,1.115,.066,w,2.258,.103,d);
  put(0,1.592,.129,w*.388,.692,.046,black);
  put(0,1.592,.152,w*.313,.613,.034,0x486267);
  put(w*.375,1.126,.202,.058,.511,.046,ash);
  put(0,.104,.141,w,.204,.052,0xbdbaac);
  r.print.sign(letter,x+.114*v,y+2.576,z+.114*u,1.219,.239,rot,'#1e3049','#f1f0e9')
 }
 function wallArt(r,x,y,z,a,w,h,number){
  const c=Math.cos(a),s=Math.sin(a);
  r.box(x,y,z,w+.153,h+.132,.079,chestnut,a);
  r.graphic('as-print'+number,374,290,(g,W,H)=>{
   const palette=number%2?['#d9b373','#888d4b','#d6854c','#4e6551','#1a4038']:['#e7eee0','#e3bb59','#4d9c99','#d47958','#06334c'];
   g.fillStyle='#fff5e9';g.fillRect(-2,-2,W+4,H+4);
   g.save();g.beginPath();g.rect(22,22,330,217);g.clip();
   g.fillStyle=palette[0];g.fillRect(21,21,W,H);
   g.fillStyle=palette[1];g.beginPath();g.arc(126+number*53,78,44,0,tau);g.fill();
   for(let i=0;i<3;i++){
    g.fillStyle=palette[i+2];g.beginPath();g.moveTo(0,250);
    for(let j=0;j<100;j++){
     const t=j*3.84;
     g.lineTo(t,112+43*i+38*Math.cos(.0172*t+1.17*number+i*2.86)+11*Math.sin(t*.073-.78*number+i*.75))
    }
    g.lineTo(W,H);g.fill()
   }
   g.restore();
   g.fillStyle='#584637';g.font='bold 14px Georgia';g.textAlign='center';g.fillText(['Kent Ridge','The Forum','The Rain Tree'][number],188,269)
  },x+.044*s,y,z+.044*c,w,h,a)
 }
 function study(r,y){
  r.deck=y+.033;
  // AS8-02-01 public computer room with a reading row along the wall.
  r.floor(-27.063,1.409,14.019,24.932,r.deck,.119,0x777774,'lobbytile');
  for(let [a,b]of [[-11.146,-1.92],[1.976,13.965]])glazing(r,[[-19.967,a],[-19.967,b]],y,y+3.574,1.981,ash,null,false);
  r.sideDoor(-19.971,y,.042,2.301,2.329,1,'Computer Room','AS8-02-01');
  for(let v of [-11.132,13.887])r.wall(-27.189,v,14.137,.137,y,3.756,lime);
  r.wall(-34.147,1.346,.254,25.582,y,3.831,ivory);
  r.box(-33.948,y+1.953,1.297,.136,2.312,9.849,black);
  r.graphic('as-code',481,175,(g,W,H)=>{
   g.fillStyle='#163949';g.fillRect(-2,-2,W+4,H+4);
   for(let i=0;i<6;i++){
    g.fillStyle=['#ffd88c','#96beba','#bd7353'][i%3];
    g.beginPath();g.moveTo(0,176);
    for(let j=0;j<106;j++){let x=j*4.67;g.lineTo(x,84+21*i+38*Math.sin(.0163*x+i*.72))}
    g.lineTo(W,H);g.fill()
   }
   g.font='bold 25px Arial';g.textAlign='right';g.fillStyle='#fffaf3';g.fillText('AS8   /   02-01',455,44)
  },-33.863,y+1.971,1.256,5.017,1.927,t);
  for(let i=0;i<6;i++){
   const z=-9.018+i*4.15;
   for(let j=0;j<3;j++)r.lit(-22.52-j*4.108,y+3.561,z,1.329,.31);
   if(i===2||i===3)continue;
   for(let j=0;j<6;j++){
    const x=-32.036+1.799*j;
    r.desk(x,z,1.782,.781,.753,j<3?0xd0c2a6:0xddd5c6,true);
    r.hit(x,r.deck,z,1.772,.776,.791);
    const color=(j+2*i)%3===2?0xa94234:0x3c545e;
    r.chair(x,z+.728,0,color);
    r.hit(x,r.deck,z+.728,.481,.836,.461);
    r.box(x,y+.816,z-.143,.282,.052,.213,black);
    r.box(x,y+1.006,z-.164,.047,.377,.066,black);
    r.box(x,y+1.148,z-.149,.596,.35,.057,black);
    const active=(i*3+j)%4;
    if(active){
     r.lamp(x,y+1.151,z-.112,.552,.304,.012,active===1?0x245a83:0x366777);
     for(let k=0;k<5;k++)r.lamp(x-.099,y+1.25-k*.039,z-.101,.262+.063*Math.sin(k*1.611),.015,.012,k===2?0xefbd66:0xaed1d3)
    }
    r.box(x,y+.819,z+.18,.413,.045,.146,0x423f37);
    r.box(x+.316,y+.812,z+.162,.059,.042,.092,navy);
    if(i===1&&j===4){
     r.npcAt('as8laptop',x,r.deck,z+.748,0,'walker','Oliver','在电脑室上机','reading');
     Object.assign(r.npc.at(-1),{seated:true,desk:'laptop',deskTop:.783,bookZ:.568,shadowHeight:.033})
    }else r.action(x,r.deck,z+.756,1.409,'在电脑室入座',()=>Venues.sit(r.v(x,y+1.288,z+.757),r.site.angle),.117,.123)
   }
  }
  for(let v of [-9.674,3.787,13.107])leaf(r,-20.917,y+.03,v,.277,1.274);
  r.deck=.186
 }
 function exhibits(s,r,y){
  const clay=0x985941;
  // Warm soffit downlights and wallwashers.
  for(let j=0;j<6;j++){
   let v=-3.718+j*1.916;
   r.box(14.541,y+2.23,v,.126,.237,.116,0x6b6763);
   r.lit(14.528,y+2.108,v,.151,.118,0xffe8bd)
  }
  for(let j=0;j<7;j++){
   const u=-17.928+j*7.812;
   for(let v of [-14.327,14.299]){
    if(u<13&&v===-14.327)continue;
    r.box(u,6.156,v,2.088,.101,.42,charcoal);
    r.lit(u,6.086,v,2.019,.153,0xfff5da)
   }
  }
  // A gallery wall behind the mezzanine and a row of simple seats beside it.
  r.wall(2.703,15.714,44.792,.215,y,5.997,0xede8e1);
  for(let i=0;i<8;i++){
   let x=-15.984+i*5.193;
   wallArt(r,x,y+2.098,15.556,PI,2.821,2.186,i%3);
   r.box(x,y+3.917,15.131,.227,.212,.405,0x292725);
   r.lit(x,y+3.804,15.106,.206,.244,0xffefc2);
   r.wood(x,y+.456,14.421,3.108,.116,.532,oak);
   for(let d of [-1,1])r.box(x+d*1.24,y+.206,14.414,.13,.466,.478,0x4a4741);
   r.hit(x,y,14.415,3.103,.516,.521);
   r.shade(x,y,14.415,3.103,.533,.78,.518);
   for(let k of [-1,0,1])r.action(x+1.019*k,y,14.418,1.334,'在小画廊休息',()=>Venues.sit(r.v(x+1.018*k,y+1.294,14.377),r.site.angle),.183,.136)
  }
  // Wall bay next to the lobby windows looking back at the stop.
  for(let i=0;i<3;i++)wallArt(r,14.397+7.825*i,y+2.236,-16.551,0,3.728,2.89,(1+i)%3);
  for(let d of [-1,1])r.round(26.914,3.517,d*8.315,.354,6.445,ivory);
  for(let v of [-12.844,-6.611,1.087,8.098,13.132]){
   r.box(33.943,3.137,v-.18,.184,5.882,4.652,ivory);
   if(v===1.087)door(r,33.617,y,v,clay,-t,1.52,'AS8 / 01');
   else wallArt(r,33.738,y+2.272,v,-t,3.397,2.632,v<0?1:0)
  }
  for(let x of [22.398,30.297])for(let v of [-12.731,-1.227,9.379]){
   r.desk(x,v,3.582,1.261,.747,0xb59372);
   r.hit(x,y,v,3.588,.762,1.274);
   for(let k of [-1,1])for(let u of [-1.068,0,1.068]){
    const a=k>0?0:PI;
    const z=v+k*1.097;
    r.chair(x+u,z,a,k>0?0x436b6f:0x9d5242);
    r.hit(x+u,y,z,.505,.857,.548);
    r.action(x+u,y,z,1.41,'在大厅自习',()=>Venues.sit(r.v(x+u,y+1.264,z),r.site.angle+a),.107,.176)
   }
   if(x<25)laptop(r,x,y+.754,v+.271);
   cup(r,x+1.326,y+.761,v-.217)
  }
  for(let [x,z]of [[32.32,15.186],[21.444,14.097],[15.724,12.82],[-19.797,11.886],[-19.84,-14.543],[-16.427,11.87],[29.557,6.244],[32.437,-14.597],[-9.638,-15.841]])leaf(r,x,y,z,.32,1.424);
  r.buttonSign('AS8   /   LIFT    →','AS 1     ·     AS 6     ·     CLB     /     LEVEL 4',9.022,y+2.664,-10.51,3.793,.557,PI);
  r.buttonSign('←   The Coffee Roaster','AS8   /   01-02',.173,y+2.683,-10.516,3.617,.538,0);
  for(let x of [9.022,.173])for(let k of [-1,1])r.round(x+k*1.451,3.112,-10.51,.021,.41,black);
  // The visitors gather off the two main ramp approaches.
  r.npcAt('as8meet',-.766,y,1.967,.358,'walker','Annie','等同学的学生');
  r.npcAt('as8meet2',-.264,y,.788,-2.67,'hiker','Jia En','艺术社同学');
  r.npcAt('as8info',-13.633,y,-14.391,-1.634,'walker','Yun','文社学院志愿者','look_around');
  r.npcAt('as8look',3.82,6.626,8.586,-.34,'hiker','Marcus','在看中庭的同学')
 }
 function upper(s,r,floors){
  const cap=0x858d89;
  for(let i=1;i<floors.length;i++){
   const y=floors[i],hi=floors[i+1]??30.927;
   // Offices occupy the area behind the veneer. The student promenade
   // remains open, as does the passage from the lift to the linkways.
   const stop=i===3?-10.586:-9.746;
   for(let v of [stop,11.727]){
    const side=v<0?1:-1;
    const x0=v<0?20.469:16.623;
    r.wall((x0+34.581)*.5,v,34.585-x0,.204,y,hi-y-.102,ivory);
    for(let j=0;j<2;j++){
     const u=x0+2.773+j*6.343;
     door(r,u,y,v+side*.138,0x52716e,side<0?PI:0,1.418,'AS8 / 0'+(i+1));
     r.part('glass',u+2.677,y+1.732,v+side*.19,3.049,1.465,.051,0x7f9c99);
     r.box(u+2.675,y+1.713,v+side*.136,3.07,1.534,.076,0x486671);
     for(let k of [-1,0,1])r.box(u+2.674+k*1.462,y+1.732,v+side*.202,.061,1.462,.046,metalColor)
    }
   }
   r.wall(26.311,-13.561,2.189,6.812,y,3.867,ivory);
   if(i===3){
    r.buttonSign('↑    AS 1   /   AS 6    ·    Library','FASS      /      LEVEL   4',25.759,y+3.001,-6.092,4.621,.728,-t);
    r.buttonSign('AS8   /   Lift     ↑','THE COFFEE ROASTER   ·   L1',25.914,y+3.001,-6.092,4.527,.721,t);
    r.box(25.893,y+3.45,-6.092,.237,.243,4.567,cap)
   }
   r.box(26.982,y+3.412,-1.88,.698,.347,21.261,0xe6e6e1);
   for(let [x,z] of [[18.762,9.614],[22.374,-7.039],[29.019,-6.035],[28.28,6.875],[21.024,2.4]])r.lit(x,hi-.488,z,1.432,.133);
   if(i!==3)r.wall(33.839,.273,.137,21.578,y,3.824,0x58727d);
   if(i!==1){
    if(i!==4){
     const back=i===3?-6.289:-12.348;
     r.wall(-27.86,back,13.867,.168,y,hi-y-.289,pearlColor);
     if(i!==3){
      door(r,-29.632,y,back+.103,0x736549,0,1.481);
      wallArt(r,-24.929,y+1.826,back+.117,0,2.788,2.135,i%3)
     }else{
      r.door(-18.617,y,-6.29,2.612,2.369,-1,'AS8  ·  L4','GARDEN TERRACE');
      for(let k of [-1,1])r.wall(-18.617+k*2.343,-6.29,.36,.188,y,3.681,ivory);
      r.wall(-20.957,3.941,.188,20.667,y,hi-y-.248,pearlColor);
      for(let x of [-31.374,-24.109]){
       r.box(x,y+2.139,-6.418,4.762,2.879,.074,0x526f77);
       r.part('glass',x,y+2.111,-6.473,4.642,2.751,.055,0x7ca8b4);
       for(let k of [-1,0,1])r.box(x+k*2.286,y+2.119,-6.548,.078,2.778,.094,0x808786)
      }
      for(let u of [-32.584,-29.231,-16.074])leaf(r,u,y,-8.499,.347,1.288);
      for(let j=0;j<8;j++){
       let u=-31.77+j*2.21;
       r.round(u,22.276,-12.263,.115,.097,cap);
       r.lit(u,22.213,-12.262,.193,.176,0xffe0ae)
      }
     }
    }
    r.wall(-33.98,4.143,.27,20.924,y,3.88,pearlColor);
    r.wall(-23.593,13.25,20.971,.131,y,3.91,pearlColor);
    for(let x of [-29.347,-21.924,-16.773])door(r,x,y,13.087,0x89624c,PI,1.338);
    for(let z of [-3.767,3.189]){
     if(i===3)continue;
     r.desk(-26.822,z,5.632,1.068,.734,0xe1c6a5);
     r.hit(-26.822,y,z,5.642,.758,1.073);
     for(let j=0;j<4;j++){
      const u=-28.728+j*1.267;
      r.chair(u,z+1.044,0,0x475e66);
      r.hit(u,y,z+1.041,.438,.809,.486);
      if(j%3===0)laptop(r,u,y+.738,z+.19)
     }
     r.lit(-26.841,y+3.578,z,3.127,.216)
    }
   }
   r.deck=floors[i+1]??.186;
   
  }
  r.deck=.186
 }
 const metalColor=0xb0b4ac,pearlColor=0xefeee8;
 function build(s,r,levels){
  exhibits(s,r,levels[0]);study(r,levels[1]);
  r.deck=levels[1];upper(s,r,levels);
  // An empty timber strip by the wall catches the warm reflections.
  wallArt(r,-31.117,2.277,.713,t,5.113,2.34,1);
  wallArt(r,-31.115,2.219,7.173,t,4.167,2.43,2);
  for(let i=0;i<5;i++){
   let u=-31.556+i*2.179;
   r.wood(u,1.733,-4.337,.057,2.68,.081,0xb8875f)
  }
  // Low dividers under the espresso lamps and a narrow counter to sit at.
  for(let j=0;j<22;j++){
   const x=-32.233+.481*j;
   r.wood(x,1.034,-4.381,.421,1.641,.038,j%2?0xa86a43:0xba8357)
  }
  for(let j=0;j<5;j++){
   let x=-30.118+1.341*j;
   r.wood(x,L0+1.087,-14.76,1.328,.072,.641,chestnut);
   r.box(x,L0+.507,-14.943,.061,1.049,.088,metalColor);
   r.hit(x,L0,-14.812,1.327,1.144,.579)
  }
  for(let [x,z]of [[-22.01,-13.621],[-26.219,-5.366]])leaf(r,x,L0+.042,z,.21,.899);
  r.box(-25.057,L0+.003,-.029,8.126,.11,4.963,0xbca79a);
  r.box(-25.056,L0+.064,-.031,7.734,.014,4.66,0x919182)
 }
 const L0=.186;
 return {build}
})();
