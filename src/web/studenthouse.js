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
 for(let j=0;j<36;j++){
  let y=3.62+j*.477,c=j%5?0x8d4237:0xb96548;
  s.box(12,y,30.36,32.45,.054,.058,c);
  s.box(28.17,y,12.42,.053,.058,36.02,c)
 }
 s.box(12,22.14,30.03,32.72,3.71,.91,white);
 s.box(28.26,22.15,10.4,.62,3.7,40.56,white);
 for(let j=0;j<6;j++){
  let z=25.2-j*6.15;
  s.box(28.35,19.06,z,.55,9.2,.61,white);
  s.box(28.26,8.57,z,.37,4,2.18,0x4f4645);
  s.box(28.51,8.03,z,.33,.118,2.21,alum)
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
 // Dot of colour on the bridge along the access road.
 for(let side of [-1,1]){
  for(let j=0;j<10;j++){
   let z=43.2+j*2.35,x=side*3.26+4.1+.043*(z-38),y=height(...s.pt(x,z))-s.base;
   s.post(x,y+.48,z,.072,1.34,0x8e593f);
   for(let k of [0,1,2])s.box(x,y+.32+.29*k,z+1.18,.085,.083,2.41,0x936049)
  }
 }
}

