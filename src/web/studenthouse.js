'use strict';
function columnSign(s,text,x,y,z,w,h,col){
 const glyphs=Array.from(text),c=canvas(128,128*glyphs.length);
 c.font='700 99px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;
 glyphs.forEach((ch,i)=>{
  if(text==='焦廷标馆')StoneNames.letter(c,ch,64,i*128+64,93,84,col,'#9a6427',1.6);
  else c.fillText(ch,64,i*128+66)
 });
 const o=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false}),false,false);
 o.position.set(...s.v(x,y,z));o.rotation.y=-s.angle
}
// The campus photo shows an open landing between the shore and the
// theatre foyer. The generic avenue grid otherwise plants across it.
function openLanding(x,z){
 return D.k==='xdu'&&x> -432.21&&x< -409.8&&z> -378.46&&z< -360.11
}
function studentHouse(s){
 const red=0x9f4c40,brown=0x793a31,alum=0xb1bbc0,white=0xf0e9dd,sand=0xcec6b5;
 // Student theatre and administration separated by an open foyer.
 s.block(0,-18.38,56.8,24.22,-1.32,23.76,5,white,sand,4);
 s.block(-20,11.94,17.64,36.6,-1.1,24.66,5,white,sand,8);
 s.block(-21.29,29.46,15.79,2.18,-1.3,25.3,0,white,white);
 for(let i of [-1,1])for(let j=0;j<4;j++){
  let u=-16.3+i*1.02,y=6.78+4.65*j;
  s.box(u,y,30.61,.84,2.78,.16,0x3c5056);
  s.box(u,y+.32,30.8,.94,.068,.13,alum)
 }
 columnSign(s,'大学生活动中心',-25.27,14.13,30.61,1.69,12.8,'#59372c');
 columnSign(s,'就业指导服务中心',-23.38,13.68,30.61,1.61,13.64,'#59372c');
 s.block(12,9.51,32.21,31.5,-1.24,25.12,0,red,0xbfb1a0);
 s.block(12,27.7,31.8,5.22,-1,4.48,1,0xbad2df,sand,2);
 s.box(12,12.25,27.7,32.58,17.58,5.25,red);
 // Terracotta rainscreen over a glazed base. The horizontal module is
 // a face in the same static buffer, not hundreds of thin solids.
 const {box,panel}=ShaanxiDetail.detail(s);
 const shades=[0xab5846,0xac5746,0xb8624f,0xa65440,0xb35b45,0xb7694d,0xb45a48];
 for(let i=0;i<42;i++){
  const y=3.624+i*.401;
  panel(12,y,30.352,32.57,.364,shades[(i*13+(i>>2))%7]);
  for(let j=0;j<4;j++){
   const x=-.186+j*8.144;
   panel(x,y,30.368,8.124,.358,shades[(i*7+j*3+Math.floor(i/4)+i*i)%7])
  }
  panel(28.346,y,12.072,36.44,.358,shades[(i*3)%7],-PI/2)
 }
 for(let i=-1;i<=1;i++){
  const x=2.68+i*2.376;
  box(x,4.75,30.424,1.461,1.888,.349,0x784339);
  panel(x,4.706,30.602,1.19,1.556,0x34484f);
  box(x,3.871,30.551,1.44,.106,.46,alum);
  panel(x,4.701,30.611,.067,1.573,0x93a6a5)
 }
 // Continuous glass wall, slender light-coloured joints and head track.
 for(let i=0;i<=21;i++)box(-3.89+1.513*i,1.647,30.378,.066,3.644,.115,0x789190);
 for(let y of [.27,2.676,3.286])box(11.98,y,30.426,31.956,.133,.193,0x5e6e6d);
 box(12,3.365,30.47,32.726,.204,.61,0x614438);
 s.box(12,22.14,30.03,32.72,3.71,.91,white);
 for(let i=0;i<17;i++)panel(-3.88+i*1.984,22.121,30.507,.028,3.646,0xc2baae);
 s.box(28.26,23.712,10.4,.82,.576,40.56,white);
 s.block(28.265,10.422,.473,39.322,19.08,4.461,1,0xd0e3e5,0xaeb5b5,2);
 for(let j=0;j<6;j++){
  let z=25.2-j*6.15;
  s.box(28.969,22.024,z,1.346,4.003,.464,white);
  box(28.56,20.172,z-2.93,.987,.31,5.984,0x826454);
  box(26.3,23.908,z,6.645,.4,.521,white);
  box(28.399,8.57,z,.37,4,2.18,0x4f4645);
  for(let y of [6.628,8.03,10.523])box(28.551,y,z,.339,.115,2.21,alum);
  for(let t of [-.57,0,.57])panel(28.594,8.57,z+t,.044,3.861,0x937c70,-PI/2)
 }
 // Glazed foyer and the inclined line of the stairs visible across it.
 for(let y of [1.183,5.8,10.401,14.997,19.6])for(let j of [-1,1]){
  box(-7.612+3.424*j,y,4.773,.778,.21,18.51,0x808780)
 }
 for(let [z,y]of [[14,9.4],[13.1,10.45],[12.4,11.52]]){
  brace(s,[-10.996,y+.35,z],[-4.1,y+3.838,z],y===9.4?.166:.078,0xa8b8b8)
 }
 for(let j=0;j<=10;j++){
  const x=-10.978+j*.682;
  box(x,10.69+j*.346,14.06,.074,1.81,.073,alum);
  box(x,9.657+j*.346,13.32,.714,.167,1.853,sand)
 }
 for(let u of [-11,-4.352]){
  s.box(u,4.327,29.77,.515,8.74,2.661,0x884232);
  box(u,4.345,31.14,.213,8.703,.12,0xc1684c)
 }
 s.box(-7.684,8.702,30.16,7.211,.627,2.492,red);
 box(-7.62,8.41,31.39,7.31,.154,.121,0x633e34);
 for(let j=0;j<9;j++){
  let y=2.45+j*2.522;
  box(-7.67,y,-5.991,6.923,.192,.274,0x9daca8)
 }
 // A flat steel frame spans the sunlit atrium.
 for(let j=0;j<=11;j++)s.box(-7.24,23.69,-5.26+j*3.15,8.28,.31,.35,white);
 for(let x of [-11.38,-3.2])s.box(x,23.75,11.41,.41,.47,34.15,white);
 for(let z of [1.5,17.3]){
  s.box(-7.66,9.24,z,9.12,.62,3.07,white);
  for(let side of [-1,1])s.box(-7.65,9.84,z+side*1.47,9,.81,.12,alum)
 }
 for(let k=0;k<5;k++){
  let x=-17.5+k*8.41;s.box(x,22.6,-16.78,6.5,.32,8.92,alum);
  s.box(x,22.83,-16.78,6.12,.2,8.36,0x5d7176);
  for(let i=-3;i<=3;i++)s.box(x,22.94,-16.77+i*1.1,6.4,.08,.066,pearl)
 }
 deckSlab(s,-7.4,11.64,9.75,35.99,.64,1.64,sand);
 s.stairs(-7.4,29.84,9.74,.64,4,.42,1);
 s.box(-7.45,3.56,29.34,9.6,.28,5.88,0x973d33);
 for(let r of [-1,1])s.post(-7.43+r*4.33,1.71,31.54,.12,3.58,alum);
 let beam=0xc7c5ba;
 for(let j of [-1,1]){
  for(let i=0;i<3;i++){
   let z=22+j*2.18,x=i*6.94+6;
   s.box(x,24.01,z,5.96,.15,2.4,beam)
  }
 }
 // Shoreline from the same lake outline as the ground. Leave the
 // central road open on both banks. Reeds below the sill line.
 for(let [x1,z1,x2,z2]of [[-8,66.83,-8.4,45.12],[-9.7,43.6,-14.4,43.8],[-14.4,43.8,-20.5,47.9],[-20.5,47.9,-24.8,52.2],[17.9,43.3,18.4,74.3],[17.9,43.3,29.8,44.9],[29.8,44.9,39.9,40.9],[39.9,40.9,46.9,29.5]]){
  const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1),n=Math.ceil(len/2);
  for(let i=0;i<n;i++){
   const u=(i+.5)/n,x=lerp(x1,x2,u),z=lerp(z1,z2,u),y=height(...s.pt(x,z))-s.base;
   box(x,y,z,len/n+.028,.472,.278,0xb8ab96,a);
   box(x,y+.207,z,len/n-.024,.11,.436,i%2?0xd9d0ba:0xcac2ac,a);
   for(let j=0;j<8;j++){
    const t=i*31+j*1.4,h=.497+.31*Math.sin(t),fx=x+.74*Math.cos(t),fz=z+.45*Math.sin(t*2);
    const tip=s.v(fx+.224*Math.sin(t),y+h+.223,fz+.204*Math.cos(t));
    s.tops.tri(s.v(fx-.089,y,fz-.066),tip,s.v(fx+.093,y,fz+.093),j%3?0x64833c:0x9caa48,undefined,s.i)
   }
  }
 }
 for(let x of [2.44,13.23,24.02]){
  const y=height(...s.pt(x,34.64))-s.base;
  box(x,y+.186,34.64,10.77,.416,1.74,0x496c39);
  for(let i=0;i<13;i++){
   const t=i*2.812+x,u=x+(i-6)*.813;
   box(u,y+.46+.106*Math.sin(t),34.669,.938,.397,1.588,i%3?0x769240:0x688535,t*.027);
   box(u,y+.648,35.177,.187,.172,.175,i%2?0xead47b:0xf4e6ce)
  }
 }
 // Dot of colour on the bridge along the access road.
 for(let side of [-1,1]){
  for(let j=0;j<10;j++){
   let z=43.2+j*2.35,x=side*3.26+4.1+.043*(z-38),y=height(...s.pt(x,z))-s.base;
   s.post(x,y+.48,z,.072,1.34,0x8e593f);
   for(let k of [0,1,2])s.box(x,y+.32+.29*k,z+1.18,.085,.083,2.41,0x936049)
  }
 }
}

