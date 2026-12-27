'use strict';
// A wayfinding spine between the elevator, staircase, FASS block
// connectors and The Deck. The Psychology display, seminar rooms,
// student posters and conversation are original game set dressing.
const ArtsFourInside=(()=>{
 const {levels,P,B,L,F,R}=ArtsFour;
 const {axis,shellBox:box,boards}=ArtsLink;
 const plant=(...args)=>BizFoyer.plant(...args);
 const ink=0x26323c,steel=0x928a80,brass=0xdfaa49,brick=0xa36a4a,teak=0x925636,
  pale=0xe6dfc7,white=0xf4f2ea,deep=0x3a3330,navy=0x143962,cream=0xeed6a4,
  wood=0xb58f61,black=0x262827,leaf=0x557943,iron=0x494e4c,orange=0xf39232;
 function bay(r,x,z,h,w,d,id){
  const a=d>0?0:PI,m=z+.098*d;
  const part=(u,y,t,W,H,D,c)=>r.box(x+u,h+y,m+d*t,W,H,D,c);
  for(let k of [-1,1])part(k*(w*.5-.097),1.53,.017,.156,3.062,.224,white);
  const side=id%3===0?1:-1;
  const u=(w*.5-.94)*side;
  part(u,1.136,.016,1.165,2.289,.163,deep);
  part(u,1.095,.11,1.033,2.145,.09,id%3===0?0x99724c:0x795137);
  part(u,1.619,.156,.315,.736,.024,0x283740);
  part(u+.347*side,1.117,.179,.226,.048,.096,steel);
  part(u,2.367,.031,1.149,.197,.171,cream);
  part(u,2.681,.037,1.033,.336,.163,0x51635d);
  const offset=-side*.673,span=w-1.947;
  if(span>.35){
   part(offset,2.603,.046,span,.533,.149,ink);
   for(let i=0;i<3;i++)part(offset,2.448+.165*i,.126,span,.039,.098,0xb3ad9c);
   if(id%4===1){
    part(offset,1.398,.027,span*.712,1.273,.134,wood);
    part(offset,1.395,.095,span*.652,1.211,.071,0x365758);
    for(let b of [-1,1]){
     part(offset+.388*b,1.46,.143,.587,.819,.011,b<0?0xf3efe3:0xecdaba);
     part(offset+.39*b,1.798,.156,.449,.074,.009,b<0?0x355482:0xac5236);
     for(let i=0;i<4;i++)part(offset+.375*b,1.667-i*.093,.153,.425,.011,.012,steel)
    }
   }
  }
  if(w>4.52){
   part(u-1.117*side,1.512,.055,.864,.395,.128,ink);
   const role=(id+1)%5;
   r.print.sign(['AS4','SEMINAR','OFFICE','TUTORIAL','AS4'][role],x+u-1.117*side,h+1.516,m+.124*d,.839,.374,a,'#1d3957','#fff2c8','FASS')
  }
 }
 function aisle(s,r){
  for(let j=1;j<levels.length;j++){
   const y=levels[j],h=(levels[j+1]??R)-y;
   for(let k=0;k<24;k++){
    const x=-54.289+k*4.477;
    r.box(x,y+h-.363,-.151,1.787,.107,.542,0xafaf9f);
    for(let f of [-.113,.111])r.lamp(x,y+h-.422,-.151+f,1.662,.048,.107,0xfff2d8);
    r.box(x,y+h-.393,-.957,.069,.092,1.198,steel);
    r.box(x,y+h-.512,-.145,.024,.134,3.971,0xb6ad9d)
   }
   // Leave the transverse level-one routes and the stepped lobby open.
   for(let d of [-1,1]){
    const z=d>0?-2.47:2.112;
    const spans=[[-55.917,-10.008],[-5.846,20.881],[-10.008,-5.846]];
    for(let [l,e]of spans){
     const x=(l+e)/2,w=e-l;
     r.wall(x,z,w,.217,y,h-.279,d===1?white:0xeadfc8);
     r.box(x,y+.123,z+.147*d,w,.213,.143,0x706456);
     r.wood(x,y+2.917,z+.172*d,w,.043,.115,wood);
     const n=Math.max(1,Math.round(w/5.931));
     for(let k=0;k<n;k++)bay(r,l+(k+.5)*w/n,z,y,w/n,d,k+j+(d===1?13:4))
    }
   }
   r.wall(26.437,2.285,6.851,.361,y,h-.286,white);
   r.wood(26.458,y+.091,2.036,6.863,.164,.142,wood);
   r.wall(34.141,4.781,4.147,.211,y,h-.256,white);
   r.wall(38.048,4.321,.272,6.514,y,h-.249,pale);
   r.wall(43.813,2.301,10.673,.346,y,h-.237,white);
   r.wood(43.671,y+.109,2.127,10.679,.222,.108,teak);
   r.wall(34.913,-7.335,9.91,.29,y,h-.214,white);
   if(j!==2){
    r.wall(26.292,-3.061,10.668,.285,y,h-.288,0xe7e4de);
    r.wall(44.471,-2.337,12.13,.312,y,h-.273,0xe4d4b6);
    bay(r,41.918,-2.337,y,5.978,1,j+1);
    bay(r,47.942,-2.337,y,5.89,1,j+2)
   }else{
    r.wall(41.627,-2.337,6.293,.243,y,h-.295,white);
    r.wall(23.138,-2.811,4.327,.229,y,h-.299,white);
    r.wall(31.073,-2.846,2.668,.271,y,h-.299,white);
    boards(r,47.026,y+2.728,-4.177,0,3.145,['LT 9    /    LT 10','NARROW PASSAGE'],['AS4    /    L1','LIFT    →']);
    boards(r,27.481,y+2.728,-3.334,0,2.951,['LT 10','LECTURE THEATRE'],['AS4    /    L1','LIFT    →'])
   }
   if(j!==3)r.wall(50.712,-.209,.263,4.974,y,h-.287,pale);
   const name=j===1?'B1':String(j-1);
   r.box(24.21,y+1.779,2.022,1.741,1.981,.219,navy);
   r.print.sign(name,24.211,y+1.808,1.895,1.714,1.865,PI,'#17395c','#fffded','AS4');
   r.box(26.527,y+2.695,2.113,2.337,.166,.321,navy);
   r.print.sign('STAIR   2    →',26.529,y+2.568,1.974,2.038,.425,PI,'#17395c','#f6ece1');
   // Paired bench seats on the return above the drop-off.
   const x=34.961,z=3.593;
   r.wood(x,y+.419,z,3.263,.091,.534,0x916342);
   r.wood(x,y+.77,z+.263,3.267,.282,.061,0xab7753);
   for(let u of [-1.39,0,1.394])r.box(x+u,y+.231,z,.115,.436,.483,iron);
   r.hit(x,y,z,3.264,.938,.56);
   for(let u of [-1,0,1])r.action(x+u,y,z-.194,1.292,'坐在电梯厅长椅上',()=>Venues.sit(r.v(x+u,y+1.254,z),s.angle),.287,.142);
   if(j===3||j===2||j===7)plant(r,32.538,y,2.925,1.569,0xbda483);
   r.box(-55.969,y+1.542,-.212,.241,3.096,5.165,white);
   r.print.sign('AS4',-55.835,y+1.733,-.196,2.242,.787,PI/2,'#17395c','#fdf9e9','ARTS  &  SOCIAL  SCIENCES');
   if(j===2||j===3){
    boards(r,-13.44,y+2.713,-.122,PI/2,3.173,['AS4   /   '+name,'FACULTY    CORRIDOR'],['LIFT     ↑','STAIRCASE  2   •   AS4-P1']);
    boards(r,39.459,y+2.768,-.14,PI/2,3.145,['AS4    /    L'+name,'LIFTS      ↑      STAIRCASE  2'],j===3?['↑   The Deck','ARTS CANTEEN']:['LT 9    ←','LT 10    ←'])
   }
  }
 }
 function exhibit(r){
  // A compact equal-circles exhibit. Only the framing dots have different
  // radii. Both centre discs use the very same path on the campus sign.
  const x=43.839,z=2.034,y=1.656;
  r.wood(x,y,z,3.618,1.825,.147,wood);
  function draw(g,w,h,answer=false){
   g.fillStyle='#f5efe0';g.fillRect(-2,-2,w+4,h+4);
   g.fillStyle='#153446';g.fillRect(0,0,w,67);
   g.fillStyle='#f0f6ec';g.textAlign='left';g.font='bold 28px Arial';g.fillText('PSYCHOLOGY   /   PERCEPTION',37,44);
   g.textAlign='right';g.fillStyle='#f8c051';g.fillText('02     AS4',w-36,43);
   for(let d of [-1,1]){
    const a=w*(.5+d*.246),b=235;
    function disc(x,y,a,c){
     g.beginPath();g.arc(x,y,a,0,tau);g.fillStyle=c;g.fill()
    }
    if(!answer){
     const count=d>0?9:6,rad=d>0?59:109;
     for(let i=0;i<count;i++){
      const t=tau*i/count;disc(a+rad*Math.sin(t),b+rad*Math.cos(t),d<0?45:15,'#31596c')
     }
    }
    disc(a,b,33,'#e55b21');
    g.textAlign='center';g.fillStyle='#173749';g.font='bold 24px Arial';g.fillText(d>0?'B':'A',a,427)
   }
   if(answer){
    g.setLineDash([10,8]);g.strokeStyle='#153446';g.lineWidth=3;
    for(let y of [202,268]){
     g.beginPath();g.moveTo(97,y);g.lineTo(w-97,y);g.stroke()
    }
   }
   g.fillStyle='#183245';g.textAlign='center';g.font='19px Arial';
   g.fillText(answer?'The two orange circles have the same diameter.':'Which orange circle looks larger?',w*.5,463)
  }
  r.graphic('as4-perception',729,369,g=>{g.scale(.75,.75);draw(g,972,492)},x,y,z-.084,3.489,1.725,PI);
  function show(){
   if(!openPanel('as4Gallery','AS4 · 视觉实验',true))return;
   const art=document.createElement('canvas');art.width=972;art.height=492;
   art.style.cssText='width:100%;display:block;border-radius:9px;margin:12px 0';
   const text=document.createElement('p');
   text.textContent='看中间的橙色圆点。你觉得哪一枚更大？';
   panel.append(art,text);
   const g=art.getContext('2d');draw(g,972,492);
   let active=false;
   const btn=button(panel,'移开周围的圆点',()=>{
    active=!active;draw(g,972,492,active);
    text.textContent=active?'两枚橙色圆点的直径相同。旁边的圆越小，中间的圆往往显得越大。这是艾宾浩斯错觉。':'把背景圆放回来，再看一次。';
    btn.textContent=active?'恢复周围的圆点':'移开周围的圆点'
   },'row','对照');
   button(panel,'回到走廊',()=>closePanel(),'row','AS4')
  }
  r.action(x,F,z-.577,2.171,'观察视觉错觉',show,-.224,.361)
 }
 function psychology(r){
  const z=-2.861;
  r.part('wood',26.561,1.587,z,10.471,3.152,.206,0x95624c);
  for(let i=0;i<18;i++){
   const x=21.524+i*.593;
   r.wood(x,1.794,z+.134,.044,2.732,.064,0xb48363)
  }
  r.box(26.617,2.075,z+.239,8.741,1.104,.168,white);
  r.print.sign('Department of Psychology',26.617,2.082,z+.334,8.685,1.087,0,'#f3ede3','#16375b','FACULTY   OF   ARTS   AND   SOCIAL   SCIENCES');
  r.lamp(26.617,2.685,z+.294,8.271,.038,.168,0xffe4a7);
  r.wood(26.547,.48,-1.599,4.257,.956,.754,0xa16846);
  r.part('granite',26.547,1.002,-1.571,4.399,.064,.829,0xd7d2c9);
  r.hit(26.548,0,-1.573,4.333,1.036,.819);
  for(let j=0;j<3;j++){
   r.box(27.888,1.051+j*.03,-1.607,.277,.032,.197,j%2?0x8d3b30:0xf3eee3)
  }
  r.box(26.647,1.316,-1.619,.666,.416,.078,iron);
  r.round(26.643,1.127,-1.617,.041,.206,black);
  r.npcAt('as4-visit',25.934,F,-2.165,PI,'walker','Dean','学院接待','idle');
  r.print.sign('AS4',26.566,.547,-1.213,1.239,.519,0,'#80543e','#f6eada','FACULTY  OFFICE');
  for(let x of [23.519,29.961])plant(r,x,F,-1.788,1.477,0x765b4c);
  // Vertical directory faces the approach from the canteen.
  r.wood(37.671,1.568,-2.211,.297,3.097,1.46,0x935f42);
  r.hit(37.671,F,-2.211,.329,3.095,1.535);
  r.print.sign('AS4',37.839,2.354,-2.196,1.403,1.277,PI/2,'#183f68','#f9f3e7','ARTS   LINK');
  for(let [j,t]of ['←  LIFT','PSYCHOLOGY','THE DECK  →'].entries()){
   r.print.sign(t,37.838,1.481-j*.433,-2.212,1.412,.423,PI/2,j===2?'#b56c31':'#ebe7da',j===2?'#ffffff':'#17324b')
  }
  plant(r,49.238,F,1.652,1.856,0xbfa374)
 }
 function build(s,r){aisle(s,r);exhibit(r);psychology(r)}
 return {build}
})();
