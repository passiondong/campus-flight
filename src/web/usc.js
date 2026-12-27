'use strict';
// NUS University Sports Centre. The pool level is cut into the hillside,
// with a through concourse overlooking the lanes and a hall above.
function universitySports(s){
 uscPools(s);
 const white=0xe5e7e6,wall=0xc7c5c0,frame=0x344046,mid=0x839196,orange=0xd86a34;
 const roof=0x9fa9ae,glass=0x385361,amber=0xe7a325;
 walkPlate(s,rectangle(12.58,-.5,38.8,65.9),6.62,7.32,wall,wall,white);
 s.block(12.65,-.5,38.45,65.57,7.32,2.01,0,0x9b9281,0);
 s.block(12.65,-.5,38.51,65.5,9.33,7.52,2,0xf0f5fa,white,2);
 s.block(12.65,-.5,38.6,65.61,16.85,2.85,0,0xb1b9b8,white);
 for(let j=0;j<12;j++){
  let z=-32.07+5.76*j;
  s.box(32.04,13.57,z,.56,12.31,.25,white);
  s.box(-6.71,13.44,z,.41,11.82,.41,white);
  s.box(32.55,12.82,z,.64,6.83,.16,j%2?orange:0xd9794e)
 }
 for(let t of [1,-1]){
  const wallZ=t*33.15-.5;
  for(let i=0;i<12;i++){
   s.box(12.63-18.7+i*3.4,13.39,wallZ,.24,12.24,.9,white)
  }
  for(let j=0;j<8;j++){
   s.box(12.61,10.13+j*.81,wallZ,38.43,.16,.96,0x7c8c8f)
  }
  const a=12.61+t*20.34;
  const p=(X,Y,Z)=>s.v(X,Y,Z);
  s.tops.quad(p(12.61,22.36,-34.13),p(a,19.73,-34.13),p(a,19.73,33.21),p(12.61,22.36,33.21),roof,1,1,s.i);
  s.tops.tri(p(12.61,22.36,wallZ),p(a,19.68,wallZ),p(12.61-t*20.34,19.68,wallZ),mid,undefined,s.i);
  for(let j=0;j<17;j++){
   let z=-33.73+j*4.13;
   brace(s,[a,19.76,z],[12.61,22.42,z],.07,white,4);
   s.box(a+t*.08,19.44,z,.52,.54,4.2,mid)
  }
 }
 recordPrism(s,rectangle(12.65,-.5,39.7,66.91),19.7,21.59);
 s.box(12.6,22.32,-.45,.49,.36,67.18,mid);
 // The taller service spine also acts as the high chord of the louvre wall.
 s.block(-7.47,-1,3.44,66.15,6.9,18.54,0,white,wall);
 for(let i=0;i<9;i++)s.box(-9.25,23.01,-28+i*7.51,.21,2.04,5.63,mid);
 s.block(-9.16,-34.26,4.38,9.82,-5.93,27.39,0,0xa7a6a2,0x929b9a);
 s.block(-17.83,1.29,9.2,65.96,-5.24,7.09,0,wall,0xe8e1d6);
 // Poolside spectators' gallery, its low steps, and the open central walk.
 deckSlab(s,-8.61,-5.11,9.68,53.42,.32,.41,0xe2d8bf);
 balustrade(s,[[-3.79,-31.56],[-3.79,21.48]],.32,1.12,frame,true);
 s.box(-10.99,-2.49,-1.89,3.71,5.25,59.21,wall);
 for(let i=0;i<4;i++){
  const y=.32+.38*(i+1);
  deckSlab(s,-11.42-i*.56,-3.33,.57,53.24,y,y-.27,wall);
  for(let j=0;j<4;j++)s.box(-11.16-i*.56,y-.082,-23.2+13.28*j,.056,.15,11.21,amber)
 }
 deckSlab(s,-8.53,27.72,9.75,13.05,1.84,.5,white);
 s.box(-8.16,-1.72,24.39,9.1,6.34,5.68,wall);
 balustrade(s,[[-3.72,21.54],[-3.72,34.08],[-13.04,34.08]],1.84,1.08,mid,true);
 s.block(-20.79,21.98,13.73,19.81,-3.72,10.25,1,0xdce7e8,frame,2);
 s.block(-20.78,21.446,13.95,20.709,-3.771,8.029,0,0xcac1aa,frame);
 s.block(-20.684,6.38,10.579,10.009,-5.378,10.138,0,0xcac1af,mid);
 for(let z of [2.11,6.126,10.131,14.123,18.184,22.427,26.216]){
  SlopeGarden.tuft(s,-28.938,height(...s.pt(-28.938,z))-s.base-.114,z,2.672,1.133,.32+z%3>2?2:0)
 }
 for(let i=0;i<5;i++)SlopeGarden.bed(s,-28.517,2.018+5.642*i,-28.531,6.691+5.628*i,1.036,.852,1);
 s.box(-20.91,6.73,21.91,14.71,.36,20.34,frame);
 for(let z of [14.83,20.75,26.62])planter(s,-28.21,1.34,z,1.24,5.21,.64,wall,0x43763a,18);
 // Convex facade. Each metal blade projects beyond the ribs and is angled
 // against the afternoon sun. A gap below admits light from the west.
 const ribs=13,n=22;
 const pt=(i,j,u=0)=>[-25.139+9.245*Math.sign(j)*Math.abs(j/n)**1.698+u,5.73+19.69*j/n,-8.627+i*3.156];
 for(let i=0;i<=ribs;i++){
  const z=pt(i,0)[2];
  for(let j=0;j<n;j++){
   brace(s,pt(i,j,-.871),pt(i,j+1,-.871),.209,0x303134,6);
   brace(s,pt(i,j,-.61),pt(i,j+1,-.61),.116,0x605758,4);
   if(i===ribs)continue;
   let color=[0xb13f2b,0xc64a32,0xbf4731,0xa63721][j%4];
   const v=(r,l,a)=>s.v(...pt(r,l,a));
   // Deep red louvres, separated by a narrow dark air gap.
   s.tops.quad(v(i,j,-.76),v(i+1,j,-.76),v(i+1,j+.879,.087),v(i,j+.879,.087),color,1,1,s.i);
   s.tops.quad(v(i,j,-.76),v(i+1,j,-.76),v(i+1,j-.095,-.72),v(i,j-.095,-.72),0x62251e,1,1,s.i);
   s.tops.quad(v(i,j,.371),v(i+1,j,.371),v(i+1,j+1,.371),v(i,j+1,.371),0x452922,1,1,s.i);
   if(j%3===0)recordPrism(s,rectangle(pt(i,j)[0]+.14,z+1.59,1.26,3.24),pt(i,j)[1],pt(i,j)[1]+2.69)
  }
  brace(s,pt(i,n,-.62),[-8.71,25.42,z],.17,frame);
  if(i===0)brace(s,pt(i,n,-.871),pt(i,n+1.472,-.871),.21,frame,6);
  if(i<ribs){
   s.box(-12.53,25.53,z+1.59,7.76,.17,3.19,i%3?0xb4bcbb:0xd1dbdd);
   if(i%3===0){
    brace(s,pt(i+1,14,.57),[-8.91,6.97,z+1.59],.118,mid);
    brace(s,pt(i+1,6,.57),[-8.91,25.11,z+1.59],.118,mid)
   }
  }
 }
 s.box(-9.33,9.33,-.22,.54,2.04,56.04,amber);
 // West entry overhang and offset approach, separate from the pool deck.
 const W=setAxis(s,-28.09,0,PI/2);
 walkPlate(W,[[-42.73,-14.28],[-32.12,-5.45],[-24.23,1.12],[-20.116,1.12],[-20.116,-1.821],[-10.568,-1.821],[-10.568,1.12],[4.97,1.12],[6,-14.28]],1.32,1.84,wall,white,wall);
 const bottom=W.stairs(-15.338,-1.692,9.592,1.84,18,.233,.523);
 for(let i of [-1,1]){
  const x=-15.336+i*4.631;
  for(let j=0;j<7;j++){
   let y=lerp(2.341,bottom+.535,j/6);
   W.post(x,y,-1.797+j*.69,.038,1.097,frame)
  }
  for(let h of [.51,1.009])brace(W,[x,1.841+h,-1.813],[x,bottom+h,2.425],.053,mid)
 }
 W.block(-12.8,-10.09,21.29,6.34,1.84,5.01,1,0xbad3d4,mid,2);
 lobby(W,-16.4,-6.89,1.84,8.46,4,frame,glass,4.73);
 W.belt(rectangle(-9.3,-.74,3.21,2.03),rectangle(-9.3,-.74,8.46,3.31),1.84,6.75,mid);
 recordPrism(W,rectangle(-9.3,-.74,5.1,2.21),1.84,6.76);
 walkPlate(W,[[-23.94,.85],[-6.41,.85],[-6.41,-16.83],[-39.61,-16.83],[-39.5,-8.51],[-28.221,-8.51],[-28.221,-4.64],[-24,-4.64]],6.73,7.31,frame,wall,0xc59862,false);
 W.block(-15.24,-1.79,17.63,5.38,7.31,10.765,0,0x85827d,frame);
 for(let i=0;i<9;i++)W.box(-15.19,7.93+i*.91,.94,17.73,.044,.054,0x73787b);
 W.sign('UNIVERSITY',-19.277,16.418,1.104,7.172,1.489,'#fff8e9');
 W.sign('SPORTS CENTRE',-16.82,15.247,1.104,10.626,1.453,'#fff8e9');
 westGymFront(s,W);
 walkPlate(W,[[-24.13,1.16],[-6.12,1.16],[-6.12,-16.86],[-53.16,-16.86],[-45.261,-4.31],[-24.13,-4.31]],17.99,18.476,0x514944,mid,0x9c8252,false);
 W.block(-28.3,-13.679,21.26,5.981,-4.95,22.69,0,0x976d39,wall);
 for(let z of [-42,-32.23,-24.9])s.post(-14.25,.73,z,.48,12.17,white);
 s.mass([[-22.97,32],[-8.36,32],[-8.36,42.32],[-22.97,53.05]],-3.42,8.71,1,0xe8e5df,wall,4);
 s.mass([[-23.58,31.99],[-7.84,31.99],[-7.84,42.57],[-23.58,53.55]],5.29,.53,0,frame,wall);
 deckSlab(s,12.74,31.91,32.58,5.19,-2.54,4.11,wall);
 for(let i=0;i<3;i++)s.stairs(4.25+i*10.21,34.67,7.81,-2.54,10,.41);
 for(let z of [-35.91,-25.2,-16.2,-7.5])s.box(-24.13,-1.84,z,.77,6.37,.88,mid);
 for(let t of [39,-50])s.post(-13.97,.44,t,.67,12.96,wall);
 W.mass([[-40.4,-16.35],[-40.24,-15.15],[-27.6,-5.7],[-26.9,-6.75]],-4.85,11.73,0,0xc4b598,mid);
 for(let i=0;i<8;i++)W.box(-37.5+i*1.39,3.11,-12.91+i*1.04,.21,5.32,.25,frame);
}

// The western corner cuts diagonally across the high hall. The portal is
// physically separate from the louvred screen, not part of its texture.
function westGymFront(s,W){
 const frame=0x38373a,soffit=0x9e7e51,silver=0x847c77;
 const joints=0x686664,ink=0x292727;
 const strip=(t,x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 const bar=(u,v,a,c,y,h,d,tint)=>{
  const distance=Math.hypot(a-u,c-v);
  W.f.box(...W.v(.5*(u+a),y,.5*(v+c)),distance+.018,h,d,tint,-W.angle-Math.atan2(c-v,a-u))
 };
 // A warm anodised soffit folds over a staggered grid of yellow panels.
 const palette=[0xb68a54,0xb78c55,0xb98c59,0xc19663,0xcda368,0xae8656,0xb78d5b,0xb58951];
 const weave=(x,y,z)=>W.v(x,y,z);
 for(let k=0;k<14;k++){
  let y=2.152+1.143*k,t=y+1.16;
  const xa=y<7.278?-35.71+.617*(7.25-y):-39.607-(y-7.32)*.493;
  const xb=t<7.278?-35.71+.617*(7.25-t):-39.607-(t-7.32)*.493;
  const left=-28.236,idx=16;
  for(let j=0;j<idx;j++){
   const pos=(a,b)=>weave(lerp(a,left,b/idx),a===xa?y:t,-8.451);
   let black=(j*4+Math.floor(k/2)*7)%13===1;
   const c=black?0x826147:palette[(j*13+17*k+k*j*2)%8];
   W.tops.quad(pos(xa,j),pos(xa,j+1),pos(xb,j+1),pos(xb,j),c,1,1,W.i)
  }
  strip(W,(xa+left)*.5,y,-8.425,left-xa,.018,.037,0x785c43)
 }
 for(let [x,y,u,v]of [[-44.96,17.982,-39.45,7.259],[-39.45,7.259,-35.878,7.259],[-35.878,7.259,-32.36,1.89]]){
  brace(W,[x,y,-8.33],[u,v,-8.33],.167,frame,4)
 }
 const a=[-45.257,18.133,-4.461],b=[-39.612,7.115,-4.568],c=[-39.495,7.138,-8.559],d=[-44.941,18.07,-8.586];
 W.tops.quad(W.v(...a),W.v(...b),W.v(...c),W.v(...d),0x977045,1,1,W.i);
 brace(W,a,b,.205,frame,4);brace(W,b,c,.165,frame,4);
 // Return glazing of the high box and the larger hall behind the ribs.
 const pane=(p,q,y,h,n,c)=>W.walls[2].quad(weave(p[0],y,p[1]),weave(q[0],y,q[1]),weave(q[0],y+h,q[1]),weave(p[0],y+h,p[1]),c,n*.25,.25,W.i);
 pane([-28.44,-4.187],[-24.003,-4.187],7.429,6.871,3,0xbbaba4);
 pane([-24.24,.874],[-24.24,-4.233],7.344,6.83,3,0x9f9e96);
 for(let i=0;i<4;i++){
  strip(W,-24.311,10.747,.948-i*1.73,.124,6.846,.127,frame);
  strip(W,-24.153-i*1.441,10.747,-4.064,.109,6.846,.125,frame)
 }
 for(let y of [7.468,8.575,12.749,14.115]){
  strip(W,-24.342,y,-1.643,.161,.145,5.214,frame);
  strip(W,-26.324,y,-4.098,4.395,.145,.147,frame)
 }
 strip(W,-24.318,16.072,-1.652,.249,3.901,5.514,frame);
 strip(W,-26.354,16.074,-4.113,4.394,3.843,.143,0x847346);
 strip(W,-24.16,12.633,1.091,.316,11.207,.294,frame);
 strip(W,-6.393,12.602,.971,.245,11.21,.222,frame);
 strip(W,-15.287,7.398,1.035,17.794,.441,.321,frame);
 strip(W,-15.287,18.133,1.039,17.812,.244,.331,frame);
 for(let j=0;j<=11;j++){
  const y=7.925+j*.861;
  strip(W,-15.221,y,.944,17.726,.027,.052,joints);
  for(let i=0;i<5;i++){
   const x=-23.952+i*3.79+(j%2?1.78:.511);
   if(x> -6.68)continue;
   strip(W,x,y+.433,.928,.019,.851,.051,joints)
  }
 }
 for(let i=0;i<8;i++){
  const x=-22.915+i*2.026;
  strip(W,x,6.699,-2.911,.118,.081,7.336,joints);
  for(let j=0;j<3;j++)strip(W,x+.748,6.642,-.477-j*2.736,1.112,.053,.188,0xffe6a1)
 }
 for(let j=0;j<7;j++){
  const x=-20.008+1.243*j;
  W.f.post(...W.v(x,2.235,-2.571),.084,.874,ink);
  W.f.post(...W.v(x,2.609,-2.571),.093,.074,0xefaf56)
 }
 // Splayed pier, recessed canopy and sunken spectator windows.
 for(let d of [-1,1])brace(W,[-9.31+d*1.618,1.826,.281],[-9.31+d*4.244,6.711,.914],.117,frame,4);
 for(let j=0;j<3;j++)W.sign(['UNIVERSITY','SPORTS','CENTRE'][j],-9.369,5.378-j*.627,.887,2.837,.492,'#ece3d9');
 for(let i=0;i<8;i++)strip(s,-27.692,5.645,12.422+i*2.673,.151,2.151,.091,frame);
 strip(s,-27.72,4.364,21.814,.241,.162,19.373,frame);
 strip(s,-27.782,6.43,21.814,.212,.132,19.585,frame);
 for(let k=0;k<13;k++){
  const pos=(j)=>s.v(-25.059+9.191*((j+22)/35)**1.695,18.154+7.191*j/13,-8.692);
  const back=(j)=>s.v(-11.641,18.154+7.191*j/13,-8.692);
  s.tops.quad(pos(k),back(k),back(k+1),pos(k+1),0x4a4945,1,1,s.i)
 }
 // Continuous charcoal coping on the edge, facing the pedestrian approach.
 for(let [x,z,u,v]of [[-42.53,-14.174,-32.098,-5.327],[-32.098,-5.327,-24.321,1.075]]){
  bar(x,z,u,v,2.244,.812,.241,0xd2c3aa);
  bar(x,z,u,v,2.691,.113,.289,frame);
  for(let i=0;i<4;i++){
   const t=(i+.37)/4;
   strip(W,lerp(x,u,t)-.12,2.339,lerp(z,v,t)+.092,.216,.143,.139,ink)
  }
 }
}
function sportsWalkClear(x,z){
 if(D.k!=='nus'||Math.abs(x+5.7)>90||Math.abs(z+190.6)>83)return false;
 const a=x+5.7,b=z+190.6,u=a*.996802-b*.079914,v=b*.996802+a*.079914;
 return u>=-55.617&&u< -25.225&&v> -63.104&&v<16.964
}
