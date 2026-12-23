'use strict';
// University Hall. The shared datum is the upper road elevation. Both wings
// follow their mapped outer edges and the inner drop-off loop at the foot of the hill.
function universityHall(s,east){
 s.x=239;s.z=101;s.base=19.35;
 const white=0xe2e0d8,soffit=0xc6c3ba,slate=0x475661,metal=0x9da6a7,teal=0x87bdc0;
 const local=(x,z,a)=>{let w=setAxis(s,x,z,a);w.base=s.base;return w};
 function plate(p,bot,top,storeys){
  const edge=edgeOffset(p,.09),lam=edgeOffset(p,.23);
  facadeLoop(s,p,bot,top,storeys,0xa4c2c4,2,1.81);
  recordPrism(s,p,bot,top);
  s.cap(p,bot-.01,soffit);s.cap(lam,top,0xbdbdb5);
  for(let j=0;j<storeys;j++){
   const a=lerp(bot,top,j/storeys),b=lerp(bot,top,(j+1)/storeys);
   s.belt(edge,edge,a,a+.92,white);s.belt(edge,edge,b-.87,b,white);
   s.belt(edge,lam,a+.89,a+.89,metal);s.belt(lam,lam,a+.89,a+1,metal);
   s.belt(lam,lam,b-.05,b,0x9b9d97)
  }
  for(let j=0;j<p.length;j++){
   const [x,z]=p[j],[a,b]=p[(j+1)%p.length],n=Math.max(1,Math.round(Math.hypot(x-a,z-b)/8.23));
   for(let k=0;k<n;k++)s.box(lerp(x,a,k/n),(bot+top)/2,lerp(z,b,k/n),k?.83:1.26,top-bot,.57,white,Math.atan2(b-z,a-x))
  }
  s.belt(lam,lam,top,top+.32,white);
  s.belt(lam,edgeOffset(p,-.1),top+.32,top+.32,white)
 }
 function garden(x,z,w,d,y){
  deckSlab(s,x,z,w,d,y,.63,soffit);
  balustrade(s,rectangle(x,z,w-.35,d-.35),y,1,slate);
  planter(s,x,y,z-d*.5+1.24,w-1.1,1.86,.51,white,0x5a8b42,25);
  for(let i of [-1,1])planted.push([...s.pt(x+i*w*.28,z-.5*d+1.2),38,1,s.base+y+.68]);
  curtainPlants(s,[[x-w*.45,z-d*.5+.06],[x+w*.45,z-d*.5+.06]],y+.56,3.41,1.63);
 }
 if(!east){
  const main=[[-37.5,-37.2],[-.52,-37.2],[-.52,12.46],[-30.4,6.3]];
  plate(main,-.62,20.5,5);
  const low=[[-32.1,-34.32],[-1.23,-34.32],[-1.23,12.34],[-30.8,6.2]];
  s.mass(low,-11,10.34,2,0x96b8b7,slate,2);
  const wall=local(-1.13,-23.7,-PI/2);
  deckSlab(s,-.97,-23.7,3.02,17.8,-5.68,2.53,stone);
  const stair=local(-.97,-32.6,PI);stair.stairs(0,.14,2.89,-5.68,11,.28,2);
  lobby(wall,0,.04,-5.68,6,3,metal,glass,4.13);
  wall.sign('TAN CHIN TUAN WING',0,-1.37,.37,9,.84,'#f8eee0');
  const sweep=[[-42.2,-16],[-31.52,-15.8],[-29.54,6.3],[-.47,12.48],[-.47,32.1],[-51.3,20.4]];
  plate(sweep,5.11,20.5,4);
  for(let [x,z] of [[-36.51,-35.6],[-41.04,-14],[-44,1],[-48,19.3],[-33,8.2],[-26,23.81],[-12,27.74],[-4,29.1],[-4,13.6]]){
   s.post(x,-2,z,.67,14.3,white)
  }
  garden(-10.76,-39,18.2,3.6,7.99);
  s.block(-26,-10,9,21,20.53,2.79,0,metal,0x99a1a5);
  for(let j=0;j<4;j++)roofUnit(s,-26,-16+j*4.8,23.37);
  for(let j=0;j<2;j++)roofUnit(s,-34+j*6,13.6,20.58);
  curtainPlants(s,[[-38.13,-35.22],[-41.02,-16.3]],20.62,4,7.2);
  return
 }
 const side=[[22.06,-32.3],[52.15,-31.37],[50.36,44.2],[-.43,32.2],[-.43,12.55],[22.06,17.9]];
 plate(side,5.13,20.5,4);
 const low=[[22.7,-30.3],[50.68,-29.58],[49.04,39.5],[38.91,37.4],[38.43,25.33],[22.7,18]];
 s.mass(low,-12,17.06,4,0x94baba,slate,2);
 s.block(10.69,3.88,22.23,22.74,-8.2,8.91,1,0x90aeb1,stone,2);
 for(let [x,z] of [[23.3,-31.48],[51.07,-30.2],[37.58,41.13],[16.19,36.37],[3.29,31.69],[5.52,16.68],[21.45,20.83]])s.post(x,-2,z,.66,14.3,white);
 const foyer=local(23,-23,PI/2);
 deckSlab(s,23.5,-23.1,5.43,14.72,-5.66,2.99,stone);
 foyer.stairs(.5,2.32,10.53,-5.66,7,.29,1.82);
 lobby(foyer,0,.52,-5.66,6.26,3,metal,glass,4.13);
 foyer.sign('LEE KONG CHIAN WING',0,-1.38,.84,9.12,.83);
 const front=local(34.16,-30.24,PI);
 front.sign('NUS',0,-3.53,.09,5.32,1.46);
 const apron=local(35.45,-30.56,PI);
 deckSlab(s,36.08,-30,22,5.74,-7.11,3.44,soffit);
 apron.stairs(0,2.49,16.1,-7.11,12,.32,2.01);
 lobby(apron,0,0,-7.11,7.13,3,metal,glass,4.54);
 for(let x of [24.16,50.42])for(let i=0;i<3;i++)s.post(x,-4.11,-31.6+9*i,.49,7.05,white);
 // The sloping central planting island leaves the two traffic lanes free.
 const pool=g=>easedCorners(rectangle(10.59,-24.5,8.12+g,17.35+g),3.36,6);
 const terrace=pool(0);
 function slope([x,z],lift=0){return s.v(x,height(...s.pt(x,z))-s.base+lift,z)}
 for(let j=0;j<terrace.length;j++){
  let a=terrace[j],b=terrace[(j+1)%terrace.length];
  s.tops.quad(slope(a,-.09),slope(b,-.09),slope(b,.42),slope(a,.42),0xe5d6ba,1,1,s.i);
  s.tops.tri(slope(a,.42),slope(b,.42),slope([10.59,-24.5],.53),0x789349,undefined,s.i)
 }
 for(let row of [8.2,13.1]){
  for(let z of [-28.42,-24.1,-19.62]){
   let [x,u]=s.pt(row,z);planted.push([x,u,21,1,height(x,u)+.41])
  }
 }
 for(let j=0;j<3;j++){
  let prior;
  for(let k=0;k<=26;k++){
   const a=PI*k/26,pt=[10.57+2.83*Math.cos(a),-6.84+Math.sin(a)*(2.1+.51*j),-28.89+j*.63+Math.cos(a)*(.71*j-.71)];
   if(k)brace(s,prior,pt,.13,0xe7c68a);prior=pt
  }
 }
 // First bridge across the vehicle court. The soffit, glazed side panels
 // and narrow ribs remain separate from the much deeper upper connection.
 deckSlab(s,10.8,-24.98,23.1,6.3,-.41,.51,slate);
 s.box(10.81,3.84,-24.98,23.14,.31,6.37,metal);
 const screen=new Batch();
 for(let side of [-1,1]){
  let z=-24.98+side*3.15;
  screen.quad(s.v(-.4,-.41,z),s.v(22.06,-.41,z),s.v(22.06,3.7,z),s.v(-.4,3.7,z),teal);
  for(let j=0;j<=12;j++)s.box(-.47+1.88*j,1.66,z,.096,4.3,.119,slate);
  for(let y of [-.34,.74,3.64])s.box(10.8,y,z,22.89,.084,.17,slate);
  recordPrism(s,rectangle(10.81,z,22.9,.1),-.41,3.75)
 }
 const panes=screen.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.69,depthWrite:false}),false,false);
 panes.name='UHall • glass link';
 for(let x of [.62,5.65,10.67,15.69,20.71])s.box(x,-.94,-24.98,.36,.26,6.45,metal);
 const frontGate=local(10.8,-28.26,PI);
 frontGate.sign('UNIVERSITY HALL',0,1.84,.11,16,1.67);
 plate(rectangle(10.8,-24.73,22.54,13.36),12.49,20.51,2);
 for(let j=0;j<4;j++)s.box(10.79,12.06,-30+j*3.61,22.68,.96,.84,metal);
 garden(12.57,-14.9,18.2,6.01,12.61);
 garden(10.64,12.35,19.9,6.24,4.71);
 // A pitched skylight over the lower court. Alternating gridded roof lights.
 for(let side of [-1,1]){
  const pane=new Batch(),u=10.78,v=10.78+11.56*side;
  pane.quad(s.v(u,12.24,-7.89),s.v(u,12.24,11),s.v(v,10.36,11),s.v(v,10.36,-7.89),0x78c1cb);
  pane.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.55,depthWrite:false}),false,false);
  for(let i=0;i<9;i++){
   const z=-7.89+18.89*i/8;
   brace(s,[u,12.24,z],[v,10.36,z],.11,white)
  }
  for(let i=0;i<=4;i++)s.box(lerp(u,v,i/4),lerp(12.24,10.36,i/4),1.55,.13,.1,18.97,white);
  for(let i=0;i<8;i++){
   let a=lerp(u,v,(i+.5)/8);
   recordPrism(s,rectangle(a,1.55,1.48,18.92),12.24-1.88*(i+1)/8-.11,12.24-1.88*i/8+.11)
  }
 }
 s.block(41.39,3.91,11.13,35.6,20.55,2.39,0,metal,0x878d8d);
 for(let j=0;j<6;j++)roofUnit(s,41.42,-8.76+j*5.05,23.02);
 for(let j=0;j<3;j++)roofUnit(s,28.9+j*5.2,31,20.57);
 // Raised round tower identified by CRISP. Its position over the higher
 // linking block is approximate, based on the relative heights in OB 2023.
 const u=10.79,v=-20.63;
 s.mass(s.ring(u,v,9.09,48),20.5,1.13,0,soffit,slate);
 s.mass(s.ring(u,v,8.61,48),21.61,4.15,0,0x486a77,metal);
 for(let i=0;i<40;i++){
  const a=tau*i/40;
  s.box(u+8.61*Math.cos(a),23.64,v+8.61*Math.sin(a),.28,4.18,.15,white,a)
 }
 for(let [y,r,t] of [[20.8,9.45,.46],[22.06,9.04,.56],[25.19,9.5,.74]]){
  s.band(u,v,8.48,r,y,y,slate,48);s.band(u,v,r,r,y,y+t,white,48);
  s.band(u,v,r,8.5,y+t,y+t,metal,48)
 }
 s.band(u,v,8.5,5.21,25.92,26.72,0xb6bcb9,48);
 s.mass(s.ring(u,v,5.24,40),25.78,1.15,0,soffit,0xd8d6cd);
 s.mass(s.ring(u,v,2.75,36),26.93,.27,0,slate,0x729ca6);
}
