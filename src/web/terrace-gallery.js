'use strict';
// Details around the central tree, based on the SoC tour, LAUD and NUS
// News photos. Reuse the room's atlas for all the ticket displays.
const TerraceGallery=(()=>{
 const F=8.63,L=15.515,white=0xe3e2da,black=0x292a29,ink=0x273338,
  oak=0xa97444,pine=0xc0914e,milk=0xfaf6f1,deep=0x493428,pearl=0xbcc0bd;
 function screen(r,x,z,a){
  const p=(y,d)=>[x+Math.sin(a)*d,F+y,z+Math.cos(a)*d],y=2.68;
  r.box(...p(y,.466),.157,.173,.393,black,a);
  r.box(...p(y,.689),1.533,.917,.133,black,a);
  r.box(...p(y,.761),1.471,.829,.029,0x1a2422,a);
  r.graphic('trOrder',256,144,(c,w,h)=>{
   c.fillStyle='#d9edf9';c.fillRect(-1,-1,w+2,h+2);
   c.fillStyle='#27477c';c.fillRect(0,0,w,22);
   c.fillStyle='#ffffff';c.font='bold 12px Segoe UI';c.fillText('THE TERRACE    /    COLLECTION',8,15);
   c.textAlign='center';
   for(let j=0;j<3;j++){
    c.fillStyle=['#edf3ff','#ebf0fd','#f9f3ea'][j];
    c.fillRect(2+j*85,24,82,117);c.fillStyle='#4c5884';c.font='bold 10px Arial';
    c.fillText(['ORDER','PREPARING','READY'][j],43+j*85,39);
    for(let k=0;k<5;k++){
     c.fillStyle=j===2?'#b34622':'#2a3e61';c.font='bold 13px monospace';
     c.fillText(412-7*j-k,43+j*85,58+k*18)
    }
   }
  },...p(y,.78),1.458,.812,a)
 }
 function chairBack(){
  // The pressed back curves around the hips. Keep its silhouette even
  // after the small ventilation holes blend out in the distance.
  const g=new T.PlaneGeometry(.454,.38,8,6),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const u=p.getX(i)/.227,v=p.getY(i)/.19;
   const roll=Math.pow(Math.abs(u),4)*Math.max(0,Math.abs(v)-.5)*.5;
   p.setXYZ(i,u*(.217+.008*v-roll*.071),.19*v*(1.-.316*roll),.027*v-.063*u*u)
  }
  g.computeVertexNormals();return g
 }
 function spoke(s,r){
  const x=-27.567,z=16.548,rad=4.471,h=L-.308;
  r.round(x,F+3.332,z,.416,6.662,0x69462b);
  r.hit(x,F,z,.937,6.818,.918);
  r.shade(x,F,z,1.112,1.116,.731,1.093);
  r.round(x,F+.241,z,.503,.48,ink);
  r.round(x,h+.227,z,rad,.137,0x3b342d);
  r.round(x,h+.064,z,1.757,.198,0x916744);
  r.round(x,h-.038,z,1.559,.066,0xebcca2);
  r.round(x,h-.092,z,.876,.127,pine);
  const q=(a,d,y)=>[x+Math.cos(a)*d,y,z+Math.sin(a)*d];
  for(let i=0;i<36;i++){
   const a=i*tau/36;
   r.wood(...q(a,.479,F+3.477),.132,6.167,.062,i%2?pine:oak,-a);
   r.wood(...q(a,3.081,h+.087),2.766,.203,.085,i%2?0xb48c5d:0x98724d,-a);
   if(i%2===1)r.part('lamp',...q(a,3.056,h-.019),2.552,.049,.059,0xffeacc,-a);
   r.part('lamp',...q(a,1.423,h-.073),.151,.047,.256,0xffdb9f,-a)
  }
  for(let a of [h+.016,h+.159])s.band(x,z,rad-.041,rad+.016,a,a+.076,0x755338,52);
  for(let j of [0,2,3,4,5]){
   const a=.119+j*PI/3;
   screen(r,-39.234+Math.cos(a)*6.023,29.496+Math.sin(a)*6.023,PI*.5-a)
  }
  // The far edge is a daylight strip beneath a continuous dark transom.
  const {glass}=SeaCommons;
  glass(r,-51.782,16.341,-51.782,43.227,F,6.879);
  glass(r,-51.782,16.341,-44.56,9.175,F,6.814);
  for(let z of [16.418,25.59,34.47,42.856]){
   r.round(-51.547,F+3.447,z,.259,6.912,white);
   r.hit(-51.547,F,z,.467,6.96,.469)
  }
  for(let x of [-51.451,-34.431,-16.216]){
   const w=x===-51.451?.411:x===-16.216?6.305:23.456;
   const d=x===-51.451?26.227:.413,z=x===-51.451?29.507:11.678;
   for(let [u,v,c]of [[4.529,1.436,white],[5.937,.998,ink],[6.586,.286,white]]){
    r.box(x,F+u,z,w,v,d,c)
   }
  }
  r.round(-36.955,F+2.234,11.682,.318,4.511,white);
  r.hit(-36.955,F,11.682,.596,4.53,.594);
  screen(r,-36.955,11.682,0);
  r.round(-21.195,F+2.214,11.683,.355,4.493,white);
  r.hit(-21.195,F,11.683,.712,4.476,.69);
  screen(r,-21.195,11.683,0)
 }
 function east(s,r){
  // Painted ends of the arc and a golden counter on the glazed side.
  r.wall(-42.968,42.989,2.433,1.148,F,6.952,deep);
  r.wall(-27.15,21.267,.314,3.981,F,4.847,deep);
  r.box(-26.898,F+5.592,21.619,.734,2.027,5.117,0x685954);
  r.wall(-32.622,45.685,20.382,.351,F,6.677,deep);
  r.wall(-24.539,34.4,.422,15.548,F,6.984,0x705b4a);
  r.wall(-25.528,24.946,1.856,3.457,F,6.878,0x705742);
  r.wall(-42.827,44.432,.519,3.587,F,6.871,deep);
  r.box(-43.162,F+1.443,44.146,.188,1.639,2.786,black);
  r.print.sign('THE  TERRACE',-43.286,F+1.417,44.162,2.638,1.519,-PI/2,'#1e3542','#e4e4d3','Food    /    Drinks   ·   COM 3');
  const x=-49.017,z=41.647;
  r.wall(x,z,4.448,2.211,F,1.042,0xb57736,'wood');
  r.box(x,F+1.087,z,4.638,.102,2.567,black);
  for(let u of [-2.131,-1.497,1.497,2.131])r.box(x+u,F+2.047,z-.979,.096,2.313,.098,black);
  r.box(x,F+1.816,z+.589,4.312,1.788,.488,0x483321);
  for(let j=0;j<3;j++){
   r.wood(x,F+1.232+.394*j,z+.31,4.211,.069,.448,pine);
   for(let i=0;i<6;i++)r.part('dish',x-1.777+i*.71,F+1.372+.394*j,z+.306,.152,.217,.152,i%2?pearl:milk)
  }
  r.box(x,F+3.045,z,4.684,.754,2.898,0xdb8622);
  r.box(x,F+3.497,z,4.837,.16,2.994,0xffb21f);
  r.part('lamp',x,F+2.662,z-1.328,4.379,.067,.14,0xffdc9d);
  r.print.sign('KOPI    /    TEH',x,F+3.044,z-1.457,3.571,.632,PI,'#a5570b','#fff6df','');
  for(let k of [-1,1]){
   r.box(x+k*1.636,F+1.586,z-.734,1.111,.914,.601,ink);
   r.box(x+k*1.636,F+1.632,z-1.049,.935,.481,.044,pearl);
   r.box(x+k*1.636,F+1.711,z-1.078,.355,.099,.037,0x708779)
  }
  for(let i=-3;i<=3;i++)DeckKitchen.drink(r,x+i*.339,F+1.14,z-.931,i+3);
  r.action(x,F,z-1.769,1.91,'咖啡与茶',()=>DeckKitchen.order(r,5),.077,.44);
  // Keep the short side passage through to the BIZ2 corridor. The
  // service side of the kopitiam has an unbroken wall above the opening.
  r.wall(-49.117,46.654,4.233,.638,F,6.823,0x968471);
  r.wall(-44.897,46.654,4.284,.638,F+3.787,3.036,0x968471);
  r.wall(-46.915,44.439,.252,4.33,F,3.818,0x996d4f);
  r.box(-46.793,F+.141,44.419,.103,.275,4.337,0x5e493d);
  r.wood(-45.055,F+3.714,44.713,3.84,.191,4.499,0x9e6b49);
  for(let i=0;i<17;i++)r.wood(-46.822+i*.224,F+3.575,44.724,.136,.089,4.391,i%3?0xb18c6a:0xc39c76);
  r.lamp(-44.913,F+3.498,44.966,.119,.054,2.381);
  r.print.sign('BIZ2    ↑',-44.918,F+3.112,42.488,3.356,.579,PI,'#252e36','#fffcf2','LT19    /    COM2');
  r.wall(-51.318,45.341,.754,4.763,F,6.798,0x967858);
  r.wall(-50.944,31.229,.234,3.162,F,2.746,0xb3b1a3);
  // An oak field delineates the seating bays. The centre retains its
  // clipped two-tone paving and the clear queue along the shopfront.
  for(let [u,v,w,d]of [[-43.664,18.983,14.936,6.944],[-22.923,16.251,14.202,8.178],[-21.568,22.696,6.941,5.681],[-48.166,25.836,5.677,6.263]]){
   r.part('wood',u,F+.008,v,w,.016,d,0xc4b298)
  }
  for(let j=0;j<15;j++){
   let x=-50.216+j*2.331,z=14.611+(j%3)*3.383,h=1.142+.926*(j%2);
   if(Math.hypot(x+27.567,z-16.548)<4.522)continue;
   r.round(x,L-.5*h,z,.012,h,pearl);
   r.round(x,L-h-.126,z,.099,.237,white);r.lamp(x,L-h-.253,z,.145,.028,.145,0xffefda)
  }
 }
 function build(s,r){spoke(s,r);east(s,r)}
 return {build,chairBack}
})();
