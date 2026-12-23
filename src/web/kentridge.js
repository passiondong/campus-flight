'use strict';
// Distinctive façades around Kent Ridge's engineering and medical schools.
function ivyTexture(){
 const c=canvas(512);c.fillStyle='#264633';c.fillRect(0,0,512,512);
 let n=131939;
 const rand=()=>((n=(1664525*n+1013904223)>>>0)/4294967296);
 for(let j=0;j<7400;j++){
  const x=rand()*512,z=rand()*512;
  const g=Math.floor(26+21*rand()+9*Math.cos(x/75)*Math.sin(z/47));
  c.fillStyle='hsl('+(74+rand()*38)+',37%,'+g+'%)';
  c.beginPath();c.ellipse(x,z,2+rand()*5,3+rand()*7,rand()*3.1,0,tau);c.fill()
 }
 return texture(c,true)
}
function livingFins(s,x,z,width,y1,y2,count){
 const mass=new Batch(),w=width/count;
 s.box(x,(y1+y2)/2,z,width+.56,y2-y1,.78,0x2c3a37);
 for(let j=0;j<count;j++){
  const l=x-width/2+j*w;
  s.box(l,(y1+y2)/2,z+.63,.24,y2-y1,1.15,0x232e31);
  for(let k=0;k<13;k++){
   let b=lerp(y1,y2,k/13),t=lerp(y1,y2,(k+1)/13),depth=.76+.27*Math.sin(j*7+k*17);
   const a=l+.16,r=l+w-.14,u=z+depth;
   const color=[0xbede8c,0xd8e6ab,0x92bc85,0x859d6f,0xe5e9b0][(j*7+k*3)%5];
   mass.quad(s.v(a,b,u),s.v(r,b,u),s.v(r,t,u),s.v(a,t,u),color,.38,1,s.i);
   mass.quad(s.v(a,b,z+.37),s.v(a,b,u),s.v(a,t,u),s.v(a,t,z+.37),color,.3,1,s.i);
   mass.quad(s.v(r,b,z+.37),s.v(r,b,u),s.v(r,t,u),s.v(r,t,z+.37),color,.3,1,s.i);
   for(let a=0;a<3;a++){
    const dx=.22+(a+.25)*(w-.32)/3;
    s.post(l+dx,b+.16,u,.13+.08*(1+Math.sin(j+k*a)),.52,0x587a41)
   }
  }
 }
 const m=new T.MeshLambertMaterial({map:ivyTexture(),vertexColors:true,side:T.DoubleSide});m.name='Living facade';
 mass.build(m,true)
}
function e7(s){
 const dark=0x353a40,wood=0x76513d,slate=0x76868b;
 s.block(0,-3.5,54,40.5,-9,14,3,0xc3c8c9,0x999c97,2);
 s.block(-4,17,39,15,-9,14,3,0x9eaba9,slate,2);
 s.block(0,-7.6,57.2,34.3,5,26.6,6,0xc9d4d7,dark,2);
 s.block(1,14.2,54.3,18.55,5,25.4,5,0xcbdfeb,slate,2);
 s.block(-17.5,16.2,21.5,18.8,-5,41,0,dark,slate);
 livingFins(s,-17.3,25.6,21.64,5.1,36.45,11);
 const side=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle+PI*.5);
 livingFins(side,16,28.33,15.2,5.1,36.42,8);
 s.block(2,-4,45,32,31.4,4.39,0,0x50585c,0x85888b);
 for(let k=0;k<11;k++){
  const y=31.8+k*.36;
  for(let a of [-1,1]){
   s.box(2,y,-4+16.3*a,45.7,.11,.53,0x9da7a7);
   s.box(2+22.7*a,y,-4,.61,.106,32.86,0x839397)
  }
 }
 for(let j=0;j<6;j++){
  const y=5+j*4.94;
  s.box(9.8,y,23.6,37,.44,1.4,dark);
  s.box(0,y,-25.24,58,.57,1.85,dark)
 }
 for(let x=-7;x<=28;x+=1.14)s.box(x,17.71,24.27,.105,25.59,1.34,dark,.14);
 for(let x=-28;x<=28;x+=.81)s.box(x,18.7,-25.17,.18,27.3,1.3,wood,.27);
 for(let a of [-1,1]){
  for(let z=-24;z<9;z+=1.19)s.box(a*28.8,18.6,z,.88,27.31,.14,a===1?dark:wood);
  s.box(a*24.7,-1.7,21.4,1.06,13.91,.97,0xb3b2a5)
 }
 for(let [x,y,z,w,h] of [[5.3,18,24.7,23,20],[10.5,26.7,25.3,35,9],[23,11.8,24.3,11,13.5]]){
  for(let a of [-1,1]){
   s.box(x,y+a*h/2,z,w+.47,.37,1,dark);
   s.box(x+a*w/2,y,z,.41,h+1.07,1,dark)
  }
 }
 s.box(0,4.93,23.35,58.8,1.11,7.5,0x343336);
 s.box(26,29.91,26.04,4.85,2.86,.29,dark);s.sign('E7',26,29.9,26.28,4.36,2.71,'#d8e8ef');
 for(let j=0;j<6;j++){
  s.box(-14+5.64*j,36.46,-1,4.63,1.14,13,0xa6afb1);
  for(let z=-5;z<5;z+=4.1)s.post(-14+5.64*j,37.09,z,1.7,.33,0x566063)
 }
}
function md6(s){
 const ivory=0xe5e3da,steel=0x536979,pane=0xbcdbe0;
 s.mass(outline(s),-8.82,17.82,4,0xe6eced,0xbfc5c2,2);
 s.block(0,-4.93,69.3,24.1,9,51.21,12,pane,0xb1babc,2);
 s.block(-3,-17,56,9,7,50,11,0xb3cbd1,0x8b9494,2);
 s.block(-4,-24.2,18.8,17.4,-7,66.4,15,0xbfc6c8,0xa4abad,5);
 s.block(1.1,11.1,50.4,13.7,12.4,47.1,11,pane,0xbbc0bd,2);
 for(let j=0;j<=12;j++){
  let y=9+j*4.27;
  s.box(0,y,-4.93,72,.25,26.8,0x829191);
  s.box(0,y,-17.4,70.8,.15,2.42,0xd6d9d2);
  s.box(1,y,18.14,51.86,.26,1.89,0x98acad)
 }
 // Four recessed aluminium screens and the stair flight behind them.
 for(let k=0;k<4;k++){
  let x=-8.9+k*10.5,z=20.11+(k%2)*1.09;
  s.box(x,34.5,z,10.3,55.6,1.51,k===1||k===3?0x654441:0x3b5765);
  for(let a of [-1,1])s.box(x+5.19*a,34.4,z+1.26,.48,60.01,3.84,ivory);
  for(let y=8;y<65;y+=.91){
   const d=k===0&&y<16||k===1&&y>51||k===2&&y<22||k===3&&y<27?-1.5:.27;
   s.box(x,y,z+2.45+d,10.2,.208,.51,0xb5c1c3)
  }
  for(let a of [-1,1])s.box(x+3.75*a,34,z+2.38,.103,58.63,.27,steel);
  for(let y of [[17,34,43],[25,51],[22,58],[27,51]][k])s.box(x,y,z+1.74,10.58,.64,2.8,ivory)
 }
 for(let j=0;j<4;j++)for(let i=0;i<14;i++){
  s.box(22.5+((j%2?-1:1)*(i-6.5)*.58),8.3+j*4.43+i*.316,22.7,.77,.38,.73,ivory)
 }
 s.box(-2.5,60.42,0,63,.58,34.8,0xe1e3e3);
 s.box(1,62,-.4,43,3.6,20,0xa7b1b2);
 for(let i=-3;i<=3;i++){
  s.post(i*5.9,64.13,4,2.38,.72,0x697c84);
  s.box(i*5.9,64.11,-5,4.17,.72,4.2,0x858e8e)
 }
 s.box(0,7.21,26.6,42,.78,8,0xced4ce);
 for(let i=-2;i<=2;i++)s.post(i*9,.4,29.45,.38,14.3,0x979c9d);
 s.sign('MD6',19.32,5.51,31.81,6.5,2.89)
}
