'use strict';
const canteens={
 159348964:[PI+.468,68.02,67.38,0],
 159349045:[.468,105.18,49.58,1],
 291096994:[.495,57.2,95.93,2]
};
function diningForecourt(c){
 for(let b of D.b)if(canteens[b.id]){
  let [a,w,d,k]=canteens[b.id],reach=[20,24,21][k],width=[39,47,46][k];
  c.save();c.translate(b.x,b.z);c.rotate(a);c.translate(0,d/2);
  c.fillStyle='#d5cdbc';
  c.fillRect(-width/2,-1,width,reach+1);
  for(let j=-3;j<=3;j++)road(c,[[j*4,-1],[j*4,reach]],.46,'#af9e8e');
  for(let j=1;j<5;j++)road(c,[[-width/2,j*3.78],[width/2,j*3.78]],.28,'#b5ada3');
  c.restore()
 }
}
// Storefront details share the existing building and instance batches. Only
// curbs, real columns and seats contribute new obstacles at walking height.
const ShaanxiDetail=(()=>{
 function detail(s){
  const panel=(x,y,z,w,h,col,a=0)=>{
   const dx=Math.cos(a)*w*.5,dz=Math.sin(a)*w*.5;
   s.tops.quad(s.v(x-dx,y-h/2,z-dz),s.v(x+dx,y-h/2,z+dz),s.v(x+dx,y+h/2,z+dz),s.v(x-dx,y+h/2,z-dz),col,1,1,s.i)
  };
  const box=(x,y,z,w,h,d,c,r=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-r-s.angle);
  return {panel,box}
 }
 function plaque(s,text,x,y,z,w,ink){
  columnSign(s,text,x,y,z,w,w*text.length*1.1875,ink)
 }
 // Use the glass shader for reflections. Narrow fillets and reveal shadows
 // sit on its outer face and stay in the small-triangle culling path.
 function grille(s,x,y,z,w,h,n,dark=0x27383f){
  const {panel,box}=detail(s),step=w/n;
  for(let i=0;i<=n;i++)panel(x-w/2+i*step,y,z,.088,h,dark);
  panel(x,y+h*.44,z,w,.15,0x293336);
  panel(x,y+h*.284,z+.002,w,.112,dark);
  box(x,y-h/2,z,w+.06,.11,.28,0x849191);
  for(let i=1;i<n;i+=3)panel(x-w/2+i*step+.077,y,z+.004,.044,h,0xa5adb0)
 }
 function bench(s,x,z,r,lo,hi,parts){
  const {box}=detail(s),y=height(...s.pt(x,z))-s.base;
  for(let j=0;j<parts;j++){
   const turn=lo+(hi-lo)*(j+.5)/parts,w=r*(hi-lo)/parts;
   const x1=x+r*Math.sin(turn),z1=z+r*Math.cos(turn);
   s.box(x1,y+.199,z1,w+.022,.418,.59,0x9c9183,-turn);
   box(x1,y+.412,z1,w,.083,.65,0x634638,-turn);
   for(let k=-1;k<=1;k++){
    const a=turn+k*(hi-lo)/parts*.334;
    box(x+r*Math.sin(a),y+.493,z+r*Math.cos(a),w*.291,.094,.693,k?0xb57d54:0xc89460,-a)
   }
  }
 }
 function treeSeat(s,x,z){
  const {box}=detail(s),y=height(...s.pt(x,z))-s.base;
  s.box(x,y+.137,z,4.1,.442,2.15,0xa49a8c);
  box(x,y+.347,z,4.22,.127,2.27,0xd5cbb6);
  box(x,y+.407,z,3.78,.057,1.77,0x5b4836);
  for(let side of [-1,1]){
   box(x,y+.437,z+side,4.29,.1,.337,0xbb8358);
   for(let j=0;j<5;j++)box(x+(j-2)*.62,y+.563,z+side*.63,.64,.298,.38,j%2?0x688439:0x7a9440)
  }
  planted.push([...s.pt(x,z),76,1])
 }
 function lamp(s,x,z){
  const {box}=detail(s),y=height(...s.pt(x,z))-s.base;
  s.post(x,y+3.37,z,.088,6.84,0xd5d6cb);
  s.post(x,y+.48,z,.18,.99,0x888782);
  for(let v of [-1,1]){
   brace(s,[x,y+6.06,z],[x+v*.95,y+6.94,z],.055,0xdfded5);
   box(x+v*.95,y+6.94,z,.62,.19,.41,0xc6bfb3);
   box(x+v*.95,y+6.82,z,.52,.092,.32,0xffefc7)
  }
 }
 function cart(s,x,z){
  const y=height(...s.pt(x,z))-s.base,{box,panel}=detail(s);
  s.box(x,y+.64,z,2.1,.949,.94,0x963e31);
  box(x,y+1.17,z,2.27,.13,1.1,0xd6c4ac);
  panel(x,y+.681,z+.483,1.89,.56,0xe7d6b3);
  for(let i of [-1,1]){
   box(x+i*.8,y+.19,z,.185,.37,.81,iron);
   for(let j=0;j<4;j++)s.f.post(...s.v(x+i*(.18+j*.194),y+1.382,z+.17),.079,.31,[0xd28535,0x9b5440,0x6b926e,0xe4bb5e][j])
  }
  s.post(x,y+1.34,z-.17,.047,2.88,0xd4d2bf);
  const v=(i,r,h)=>s.v(x+r*Math.sin(tau*i/10),y+h,z-.17+r*Math.cos(tau*i/10));
  for(let i=0;i<10;i++){
   const a=v(i,1.892,2.19),b=v(i+1,1.892,2.19);
   s.tops.tri(a,b,v(0,0,2.8),i%2?0xd33526:0xe3412a,undefined,s.i);
   s.tops.quad(a,b,v(i+1,1.892,2.012),v(i,1.892,2.012),0xb32820,1,1,s.i)
  }
 }
 return {detail,grille,plaque,treeSeat,lamp,cart,bench}
})();
function haitangRoof(s,w,d){
 const z=d*.5;
 s.block(-21,z-.84,8.9,5.41,-1.64,15.8,3,pearl,stone,8);
 s.box(-21.03,7.31,z+1.94,5.44,14.37,.47,pearl);
 for(let x of [-15.392,-5.472,4.448,14.368,24.288]){
  s.box(x,6.398,z+2.19,1.039,13.072,1.512,0xe6e3dc);
  s.box(x,12.443,z+.494,.913,.56,4.794,0xcabbac)
 }
 s.box(3.81,12.89,z+2.125,45.92,1.11,1.736,pearl);
 s.box(2,13.26,0,14,2.56,38,0xb98769);
 for(let j of [-1,1]){
  let x=j*16.74;
  const pos=(t,Z)=>s.v(x+9.74*t,12.17+1.68*(1-t*t),Z);
  for(let i=0;i<14;i++){
   let a=i/7-1,b=(i+1)/7-1;
   s.tops.quad(pos(a,-44),pos(a,44),pos(b,44),pos(b,-44),0xddd7c6,1,1,s.i);
   for(let v of [-44,44])s.tops.quad(pos(a,v),pos(b,v),s.v(x+9.74*b,11.83,v),s.v(x+9.74*a,11.83,v),0xaaa79d,1,1,s.i)
  }
  s.box(x,12.34,0,17.85,.76,86,stone)
 }
}
function canteen(s,w,d,k){
 const h=s.b.h,front=d*.5,roof=0xb5b2ab,grey=0xb5b8b8,trim=k===2?0xe9dfc9:0xd0d1ce,metal=0x3e555f;
 const walls=[0xb2b4b6,0xf2e9d5,0xb07056],tint=walls[k],body=k===2?11.96:h-.67,H=k===0?5.47:k===1?4.78:3.78;
 const wall=k===2?3:8;
 if(k===1)BambooHall.shell(s,w,d,body,tint,roof,wall);
 else{
  s.block(0,-3.43,w,d-6.86,-2.45,body+2.45,3,tint,roof,wall);
  s.block(0,front-(k===2?4.6:3.98),w-.95,k===2?4.62:5.89,-2.06,body+2.06,3,0xffffff,roof,2);
 }
 for(let side of [-1,1]){
  s.block(side*(w*.25+5.77),front-(k===2?4.25:3.42),w*.5-11.61,k===2?5.16:6.82,-2.2,body+2.2,3,tint,roof,wall);
  for(let j=0;j<3;j++)s.box(side*w*.5,body*(j+1)/3-.27,-.47,.83,.59,d-.28,trim);
  for(let z=-front+2;z<front;z+=7.66)s.box(side*(w*.5+.05),body/2,z,.84,body+.28,.56,k===2?0xc0b49b:grey);
  if(k===1)for(let i=0;i<=4;i++)s.box(side*(11.4+i*(w/2-11.6)/4),body/2,front,.86,body+.3,.89,trim)
 }
 const g=height(...s.pt(0,front+3.54))-s.base;
 deckSlab(s,0,front+1.41,20.14,5.19,g+.63,1.37,0xb6b3a9);
 s.stairs(0,front+4.15,20.12,g+.63,4,.39);
 // The shared Chinese dining hall plan ends at the steps. Beyond them
 // each building has a different envelope, window rhythm and forecourt.
 const {detail,grille,plaque,treeSeat,lamp,cart,bench}=ShaanxiDetail,{panel,box}=detail(s);
 const sill=g+.63,hDoor=Math.min(3.96,H-.32-sill),dark=0x2e4249;
 const doorZ=front-(k===2?1.79:.67);
 if(k===2)deckSlab(s,0,front-1.2,19.92,2.3,sill-.012,1.32,0xb6b3a9);
 if(k===1)BambooHall.entry(s,sill,doorZ);
 else{
  lobby(s,0,doorZ,sill,k===2?11.49:14.56,k===2?5:6,0x768183,0x354d54,hDoor);
  for(let i=-2;i<=2;i++){
   const b=i*2.8;
   box(b,sill+hDoor-.49,doorZ+.348,1.97,.26,.042,0x803329);
   for(let j=-2;j<=2;j++)panel(b+j*.197,sill+hDoor-.49,doorZ+.373,.139,.08,0xffdeb2)
  }
 }
 if(k===0){
  // Dingxiang: cool grey bays, recessed groups of opening lights,
  // a narrow vertical name and an open column row on the ground floor.
  const face=front+1.021,clad=0xa8a8aa;
  for(const [x,w] of [[-28,9.34],[-15.3,12.76],[0,14.68],[15.29,12.75],[25.8,5.76]]){
   s.block(x,front-.39,w,.92,4.95,11.76,2,0xf1fbff,grey,2);
   for(let y of [7.83,13.526])grille(s,x,y,front+.168,w,4.32,Math.round(w/1.47));
   for(let y of [5.116,10.68,16.38])box(x,y,front+.301,w,.147,.58,0x655e5b)
  }
  for(let [x,l]of [[-33.68,1.34],[-22.501,1.73],[-8.15,1.47],[8.12,1.55],[22.425,1.496],[31.48,5.54]])
   s.box(x,10.93,front+.637,l,12.84,1.316,clad);
  for(let y of [4.96,10.706,16.64])s.box(0,y,front+.665,w+.89,1.454,1.43,clad);
  for(let i=-4;i<=4;i++){
   const x=i*7.84;
   if(Math.abs(i)>1)s.box(x,2.054,front+.36,.932,5.28,2.113,0xbebbb6);
   box(x,16.598,face+.369,.032,1.364,.03,0x62676b)
  }
  plaque(s,'丁香餐厅',30.96,12.042,face+.467,1.203,'#ffebbe');
  panel(30.021,12.04,face+.456,.068,6.632,0x746e67);
  s.box(0,4.563,front+1.68,17.48,.289,4.934,0x495253);
  for(let i=-4;i<=4;i++)box(1.93*i,4.741,front+2.088,.111,.18,4.725,0x8b9298);
  for(let j of [-1,1])s.post(j*8.089,2.626,front+3.421,.267,3.877,0xa8a89d);
  for(let j=0;j<9;j++){
   let x=-27+6.69*j;
   s.box(x,h+.92,-3.44,3.22,1.63,6.4,xTin);
   s.post(x,h+1.87,-3.46,1.31,.28,metal)
  }
  s.box(0,18.11,-front+6.21,57,1.2,5.21,grey);
  lamp(s,10.667,front+10.325)
 }else if(k===1){
  // Zhuyuan: cylindrical full-height supports, two aluminium fascias,
  // a projecting transparent canopy edge and flanking paired slit windows.
  for(let j of [-1,1]){
   const a=j*15.38;
   s.box(a,8.39,front+1.13,7.07,17.07,2.5,0xefece4);
   for(let f of [-1,1])for(let y of [5.68,10.8]){
    const x=a+f;
    box(x,1.8+y,front+2.421,.849,2.879,.16,dark);
    panel(x,1.71+y,front+2.504,.63,2.327,0x475968);
    for(let h of [1.28,2.1])panel(x,h+y,front+2.51,.73,.078,0x1e343e)
   }
   s.box(j*19.67,8.38,front+1.32,1.88,17.31,3.76,0x9da3aa);
   s.box(j*19.13,17.11,0,1.72,.72,d+4,grey);
   for(let m=0;m<12;m++)panel(j*19.71,.5+m*1.4,front+3.215,2.02,.042,0x64696d);
   s.post(j*7.374,7.731,front+1.921,.538,14.41,0xd7d8d5);
   for(let y of [1.137,4.71,10.394,14.59])s.f.post(...s.v(j*7.374,y,front+1.921),.57,.151,0x868886)
  }
  s.box(0,15.88,front+1.68,42.16,2.54,3.59,0x9da2a8);
  for(let i=-12;i<=12;i++)panel(i*1.61,15.96,front+3.494,.042,2.43,0x73787e);
  const cream=0xe1e1da;
  for(let [y,h]of [[5.352,1.18],[10.771,2.12]]){
   s.box(0,y,front-.142,23.645,h,1.881,cream);
   box(0,y-h*.5,front+.647,23.53,.105,.42,0x51585b);
   for(let j=-6;j<7;j++)panel(1.78*j,y,front+.812,.034,h,0x989e9e)
  }
  for(let y of [7.821,13.436])grille(s,0,y,front-.868,23.55,y<8?3.774:3.07,16);
  for(let y of [6.29,9.063,9.387,12.063])box(0,y,front-.106,23.622,.095,.139,metal);
  for(let j=-6;j<=6;j++)box(j*1.798,7.845,front-.082,.071,3.427,.092,metal);
  s.sign('竹 园 餐 厅',0,10.978,front+.841,10.35,1.723,'#313034');
  s.sign('ZHUYUAN  DINING  HALL',0,10.031,front+.837,7.198,.518,'#4a4440');
  s.box(0,4.554,front+1.535,17.37,.172,5.193,0x83a6a8);
  box(0,4.481,front+4.217,17.416,.189,.208,0x3f5256);
  for(let i=-5;i<=5;i++){
   box(1.667*i,4.366,front+1.94,.126,.211,4.979,0x475156);
   if(i%2===0)brace(s,[i*1.667,5.775,front+.752],[i*1.667,4.637,front+4.014],.038,0x6e7779)
  }
  s.box(1.39,17.57,-1.5,25.04,.82,31.62,0x93aab3);
  for(let j=-6;j<=6;j++)box(j*1.81,18.04,-1.51,.15,.28,31.76,pearl);
  for(let j=-3;j<=3;j++)box(1.32,18.06,-1.5+j*4.22,25.27,.22,.24,pearl);
  for(let j of [-1,1]){
   treeSeat(s,10.345*j,front+10.651);
   bench(s,10.345*j,front+10.651,3.321,j<0?-.24:-1.51,j<0?1.51:.24,12)
  }
  lamp(s,-17.64,front+8.291)
 }else{
  haitangRoof(s,w,d);
  plaque(s,'海棠餐厅',-21.243,9.798,front+2.312,1.479,'#47433f');
  for(let y of [4.012,11.401]){
   box(4.526,y,front-.331,41.853,.444,1.071,0x74412e);
   box(4.526,y-.223,front+.113,41.839,.106,.231,0x4f392d)
  }
  for(let j=0;j<4;j++){
   const x=-10.431+j*9.92,depth=-1.418;
   s.box(x,7.481,front+depth-.318,10.18,7.329,.7,0x9b563e);
   for(let m=0;m<6;m++)panel(x,4.428+m*1.16,front+depth+.051,10.13,.045,0x814630);
   s.block(x,front+depth+.156,8.58,.336,6.489,3.36,1,0xb8c1bd,metal,2);
   grille(s,x,8.192,front+depth+.392,8.58,3.374,7);
   box(x,6.448,front+depth+.383,8.745,.138,.399,0x9e8e7f);
   box(x,10.295,front+depth+.23,8.867,.817,.532,0x834332)
  }
  for(let j=-2;j<=2;j++){
   let x=j*4.64;
   box(x,4.533,front-1.51,.184,2.44,.385,0x96523a);
   box(x,3.311,front-.724,4.592,.71,.425,0xd9d1b8);
   for(let i=-3;i<=3;i++)panel(x+i*.637,3.309,front-.502,.059,.692,0x897d69)
  }
  for(let j=0;j<4;j++)box(-10.42+j*9.93,11.767,front-.313,9.657,.295,4.234,0xcebaa4);
  cart(s,-18.513,front+9.188);lamp(s,13.16,front+14.737);
  for(let j of [-1,1]){
   const y=height(...s.pt(8.839*j,front+9.239))-s.base;
   planter(s,8.839*j,y,front+9.239,2.342,2.37,.323,0xc6b9a8,0x528538,26);
   for(let m=-1;m<=1;m++)box(8.839*j+.688*m,y+.492,front+9.239,.837,.534,2.126,m?0x628840:0x709149)
  }
 }
 for(let j of [-1,1]){
  planter(s,j*14.1,g,front+4.65,6.45,2.76,.49,0xaca292,0x66934f,36);
  for(let i=0;i<2;i++){
   let y=height(...s.pt(16*j,front+10.62+i*6.41))-s.base;
   s.post(j*16,y+.05,front+10.62+i*6.41,1.33,.31,0xa09886);
   planted.push([...s.pt(j*16,front+10.62+i*6.41),76,1])
  }
 }
}

// Ground-floor public hall. The 2022 university dining report shows oak
// piers, curved timber chairs, bright menu boards and slatted light wells.
// Counter positions, seating, names and the menu are game approximations.
const BambooHall=(()=>{
 const width=11.51,back=-14.56,ceiling=4.486;
 function shell(s,w,d,body,tint,roof,wall){
  const z=d*.5;
  s.block(0,-3.43,w,d-6.86,ceiling,body-ceiling,2,tint,roof,wall);
  s.block(0,z-3.98,w-.95,5.89,ceiling,body-ceiling,2,0xffffff,roof,2);
  const a=w*.5-width;
  for(let j of [-1,1])s.block(j*(width+a*.5),-3.43,a,d-6.86,-2.45,ceiling+2.45,1,tint,0,wall);
  s.block(0,(back-z)*.5,width*2,z+back,-2.45,ceiling+2.45,1,tint,0,wall)
 }
 function entry(s,y,z){
  const r=new RoomKit(s,'竹园餐厅 · 一楼',52);
  r.decks=new T.Vector2(y,ceiling+.344);
  const cream=0xe8e0d2,ink=0x304546,alloy=0x888c88;
  // Only the central bay opens. Preserve the flanking six-pane rhythm.
  for(let j of [-1,1]){
   s.box(j*9.352,(y+ceiling)*.5,z,4.423,ceiling-y+.04,.42,0xd0c7b9);
   s.box(j*5.208,(y+ceiling)*.5,z,4.08,ceiling-y+.02,.148,0x34525a);
   for(let k=0;k<4;k++)s.box(j*(3.162+1.345*k),(y+ceiling)*.5,z+.04,.093,ceiling-y,.302,alloy);
   for(let v of [.091,1.06,2.494,3.023,3.802])s.box(j*5.204,y+v,z+.046,4.031,.078,.264,alloy);
   s.box(j*5.207,y+2.766,z+.16,3.867,.402,.072,0x96392a);
   s.sign(j<0?'一 层 餐 厅':'有 序 就 餐',j*5.199,y+2.761,z+.202,2.42,.269,'#ffe4b1');
   for(let k=0;k<2;k++)s.box(j*(4.631-.249*k),y+1.19,z+.24,.053,.676,.083,0xe2c794)
  }
  s.box(0,ceiling-.18,z,6.47,.403,.311,ink);
  r.door(0,y,z,3.78,2.522,1,'竹 园 餐 厅','ZHUYUAN  ·  1F');
  r.compactDoors();
  (s.b.gateways??=[]).push({xz:s.pt(0,z),elev:s.base+y,angle:s.angle,width:3.78,door:2.522});
  const dec=new Set(r.root.children);
  r.layers.set('entry',[...r.layers.get('stone'),...r.layers.get('lamp')]);
  r.layers.delete('stone');r.layers.delete('lamp');
  const depth=z-back,mid=(back+z)/2;
  r.part('floor',0,y-.088,mid,width*2,.19,depth+.18,0xd7cec1);
  r.hit(0,y-.44,mid,width*2,.44,depth+.15,true);
  r.box(0,ceiling,mid,width*2,.228,depth+.09,cream);
  r.box(0,2.534,back+.051,2*width,4.271,.207,cream);
  r.box(0,ceiling-.197,z-.038,6.72,.566,.326,ink);
  for(let j of [-1,1]){
   r.box(j*11.441,2.532,mid,.212,4.278,depth+.132,cream);
   r.box(j*7.313,2.53,z-.22,8.326,4.288,.083,cream);
   r.hit(j*11.408,y,mid,.183,3.976,depth)
  }
  r.hit(0,y,back+.112,width*2,3.922,.338);
  // Rectangular coffers with pendant shades and warm linear lighting.
  for(let j of [-1,1]){
   const x=4.795*j;
   for(let k=0;k<4;k++){
    const a=-9.079+9.029*k;
    r.box(x,4.348,a,6.574,.112,8.051,0x574538);
    for(let i=-12;i<=12;i++)r.wood(x+i*.258,4.267,a,.119,.163,8.058,0x966943);
    for(let i of [-1,1])for(let n of [-1,1]){
     const u=x+i*1.745,v=a+n*1.954;
     r.round(u,4.042,v,.018,.554,0x453f39);
     r.round(u,3.819,v,.098,.182,0xb39269);
     r.round(u,3.699,v,.243,.078,0xcfac7a);
     r.lamp(u,3.644,v,.328,.061,.331)
    }
   }
   for(let i=0;i<5;i++){
    const v=-13.588+i*9.028;
    r.box(x,2.425,v,.674,4.034,.713,0xb18c67);
    r.wood(x,2.452,v,.692,3.732,.737,0xcd9e6d);
    for(let h of [y+.102,3.836,4.083])r.box(x,h,v,.714,.079,.746,0xb1aaa1);
    r.hit(x,y,v,.696,3.82,.753);r.shade(x,y,v,.791,.826)
   }
   for(let i=0;i<21;i++){
    const v=-13.376+i*1.804;
    for(let u of [.708,9.15])r.lamp(j*u,4.358,v,.192,.093,.219)
   }
  }
  counters(r,y);tables(r,y);
  r.finish();
  const contents=new T.Group();contents.name='竹园 · 堂食';contents.userData.roomBatch=true;
  for(const child of [...r.root.children])if(!dec.has(child)&&child.name!=='室内 · entry')contents.add(child);
  r.root.add(contents);
  const portal=new T.Box3().setFromPoints([-3.381,3.381].flatMap(x=>[z-.528,z+.331].flatMap(v=>[r.v(x,y-.078,v),r.v(x,4.457,v)])));
  const bounds=[-11.534,11.534,back-.158,z+.438,y-.153,ceiling+.107];
  r.exitSight={bounds,site:r.site,gaps:[[-3.437,3.437,y-.112,ceiling,z-.22]]};
  r.contains=p=>Math.abs(p.x)<width&&p.z>back&&p.z<z+.039&&p.y>y-.211&&p.y<ceiling;
  r.enclosedView=(eye,frustum)=>{
   const p=Venues.local(r.site,eye);
   return Math.abs(p.x)<11.118&&p.z>back+.206&&p.z<z-.511&&p.y>y+.29&&p.y<4.231&&!frustum.intersectsBox(portal)&&bounds
  };
  r.update=(_,p,inside)=>{
   r.root.visible=inside||(p.z>z-.2&&p.z<z+49&&Math.abs(p.x)<44&&p.y<17);
   contents.visible=inside||(p.z>z-.2&&p.z<z+23.17&&Math.abs(p.x)<16.832&&p.y<8.456)
  }
 }
 function counters(r,y){
  const names=['陕味面食','米饭套餐','蒸笼小吃','风味炒菜','砂锅米线','豆浆小铺'];
  const dishes=['油泼面  ·  臊子面','土豆烧肉  ·  青椒鸡丁','鲜肉包  ·  香菇菜包','番茄炒蛋  ·  鱼香肉丝','菌菇米线  ·  番茄米线','红枣豆浆  ·  绿豆汤'];
  r.box(0,1.831,-13.94,22.7,2.956,.774,0x847a6c);
  r.box(0,y+.418,-11.515,22.674,.892,1.226,0xb1b6b1);
  r.box(0,y+.889,-11.528,22.651,.092,1.369,0x596765);
  r.hit(0,y,-12.52,22.63,3.819,3.262);
  for(let i=0;i<6;i++){
   const x=(i-2.5)*3.722;
   r.box(x,3.745,-11.606,3.707,1.187,1.355,0x593d36);
   r.label((i+1)+'    '+names[i],x,3.746,-10.904,3.612,.918,0,'#342b23',i%2?'#f6e2bc':'#e9e6d6',dishes[i]);
   r.lamp(x,3.112,-11.68,3.269,.128,.273);
   r.part('glass',x,2.298,-11.074,3.61,.677,.032,0x95bdc3);
   r.box(x,1.971,-11.066,3.759,.049,.092,0x969e99);
   for(let k of [-1,1])r.box(x+k*1.826,1.91,-11.1,.078,2.61,.204,0x949d9c);
   r.box(x+1.319,1.669,-11.061,.157,.439,.108,0x424c4b);
   r.box(x+1.311,1.854,-11.023,.51,.331,.194,0x213238);
   r.lamp(x+1.311,1.873,-10.921,.395,.197,.014,0x9dc6c1);
   for(let j=-2;j<=2;j++){
    const u=x-.253+.537*j;
    r.box(u,y+.953,-11.356,.516,.115,.677,0xd9dfda);
    r.box(u,y+1.021,-11.356,.466,.035,.61,[0x588348,0xb44a22,0xeac56c,0x8d441e,0xb27033][(j+2+i)%5])
   }
   r.action(x,y,-10.748,1.941,'查看菜单 · '+names[i],()=>notice(names[i]+'　　'+dishes[i]))
  }
  // Side returns continue the tray rail and the rhythm of the serving windows.
  for(let j of [-1,1]){
   r.wood(10.627*j,1.033,2.683,1.432,.934,23.349,0xb78f62);
   r.box(10.631*j,1.523,2.684,1.548,.119,23.526,0xe5dfcf);
   r.hit(10.601*j,y,2.683,1.519,1.094,23.421);
   for(let k=0;k<6;k++){
    const v=-7.031+k*3.884;
    r.box(11.251*j,2.546,v,.133,1.811,3.741,0x677374);
    r.box(10.542*j,3.614,v,1.746,.766,3.812,0xe3dabf);
    r.lamp(9.663*j,3.577,v,.027,.45,3.599,0xfdf7dc);
    for(let a=-2;a<=2;a++)r.box(9.634*j,3.577,v+a*.626,.041,.253,.396,[0xa75031,0xe6b556,0x709461,0xd98133,0x96512a][a+2]);
    for(let k=0;k<2;k++){
     const u=10.324*j,h=v+(k-.5)*1.538;
     r.round(u,1.726,h,.259,.267,0xc39962);
     r.round(u,1.851,h,.267,.052,0xe1bb86)
    }
   }
  }
 }
 function tables(r,y){
  const guests=['许禾','小陆','宁宁','何远'],stalls=new Set(['0:2','2:0','3:4','1:7']);
  let guest=0;
  for(let i=0;i<4;i++){
   const x=[-6.788,-2.767,2.767,6.788][i];
   for(let j=0;j<9;j++){
    const z=-7.77+j*3.233;
    r.wood(x,y+.741,z,2.282,.076,.876,0xead8ae);
    r.hit(x,y,z,2.284,.786,.869);
    r.shade(x,y,z,2.271,1.435);
    for(let a of [-1,1]){
     r.round(x+.714*a,y+.377,z,.052,.703,0x6b6c62);
     r.round(x+.714*a,y+.054,z,.309,.078,0x696a63);
     for(let b of [-1,1]){
      const u=x+.536*a,v=z+.764*b;
      r.wood(u,y+.414,v,.493,.062,.49,0xa77a51);
      for(let k of [-1,1]){
       r.wood(u+.21*k,y+.207,v,.044,.437,.358,0xc9a479);
       r.wood(u+.205*k,y+.589,v+.199*b,.044,.373,.059,0xb68959)
      }
      r.wood(u,y+.756,v+.227*b,.506,.16,.054,0xc8a071);
      r.hit(u,y,v,.48,.824,.471);
      if(b>0&&a>0&&stalls.has(i+':'+j)){
       const id=guest++;
       r.npcAt('zhuyuan'+id,u,y+.018,v,0,id%2?'walker':'hiker',guests[id],'来竹园自习的同学','reading');
       Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.779,bookZ:.549});
       r.box(u,y+.803,z+.214,.428,.046,.306,0x3b7378);
       r.box(u,y+.831,z+.214,.407,.015,.292,0xfff8dc)
      }else if(a===Math.sign(x)||i===1||i===2){
       r.action(u,y,v,1.145,'竹园餐桌 · 入座',()=>Venues.sit(r.v(u,y+1.18,v),r.site.angle+(b>0?0:PI)))
      }
     }
    }
    r.wood(x,y+.851,z,.161,.157,.212,0x775c41);
    r.box(x,y+.954,z,.081,.073,.171,0xf6f1e1);
    if((i+j)%3===0){
     const u=x-.532,v=z+.23;
     r.box(u,y+.802,v,.46,.035,.328,0x618684);
     r.round(u-.07,y+.862,v,.13,.081,0xfff6e9);
     r.round(u-.07,y+.906,v,.106,.02,0xc26b32);
     r.round(u+.131,y+.876,v-.046,.062,.131,0xeeeade)
    }
   }
  }
 }
 return {shell,entry}
})();
