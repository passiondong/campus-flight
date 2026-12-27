'use strict';
// The two medicine blocks sit side by side, not one office tower.
// Five exposed storey bands interpreted from the BCA Green Mark 2013
// survey photo and the MD4A end wall from the MD1 forecourt.
const MedicalFour=(()=>{
 const {white,shade,ink,steel,silver,slate,support}=Tahir;
 const facade=0xd7dad5,stone=0xc4c6c3,shadow=0x44494d,brass=0x786556;
 const Y=11.141,f=3.994,H=5*f;
 function prep(b){
  b.l=5;b.s=1;b.h=H+2.22;b.cdeDatum=Y;delete b.doorHint
 }
 function facadeRun(s,b,x,z,w,d,dir){
  const front=z+dir*d*.5,back=z-dir*d*.5;
  const box=(u,y,v,l,h,g,c)=>support(s,u,y,front+dir*v,l,h,g,c);
  s.block(x,z,w,d,-3.503,H+3.445,0,stone,slate);
  // Only the glass ribbons show beyond the horizontal blades.
  b.face(x-w/2,front+dir*.031,x+w/2,front+dir*.031,.385,H-.443,Math.round(w/1.501),5,44);
  b.face(x+w/2,back-dir*.051,x-w/2,back-dir*.051,.122,H-.19,Math.round(w/1.62),5,81);
  for(let i=0;i<5;i++){
   const y=f*i;
   box(x,y+.23,.087,w,.522,.243,0xdddeda);
   box(x,y+3.601,.097,w,.683,.27,0xb2b5b2);
   box(x,y+.614,.236,w,.067,.527,0xafb4b6);
   if(i===0){
    box(x,y+2.46,.159,w,1.99,.174,0xc8cdcc);
    for(let j=0;j<20;j++)box(x-w/2+.024+j*w/20,2.455,.248,.046,1.969,.051,0x9fa6a4)
   }
   if(i===1){
    box(x,y+3.397,.181,w,1.125,.191,white)
   }
   for(let j=0;j<(i?8:4);j++){
    const h=y+.286+j*.323;
    box(x,h,.668,w,.106,.427,i>1?brass:0x6f7371);
    if(j%2===0)box(x,h+.039,.878,w,.041,.054,i>1?0xa5937e:silver)
   }
   support(s,x,y+3.68,back-dir*.057,w,.644,.317,shade)
  }
  let n=Math.round(w/1.769);
  for(let j=0;j<=n;j++){
   const u=x+w*(j/n-.5);
   box(u,H*.5,.569,.059,H,.611,0x4d5052);
   if(j%4===0)box(u,H*.5,.112,.272,H,.516,shade);
   if(j%2===0)support(s,u,H*.5,back-dir*.149,.076,H,.244,steel)
  }
  for(let j of [-1,1])box(x+j*(w*.5-.24),H*.5,.412,.524,H+.305,1.073,shadow);
  box(x,H-.106,.459,w+.28,.453,1.559,0x46494d);
  s.block(x,z,w+.413,d+.24,H-.141,.582,0,shade,0xbdbdb9);
  s.block(x,z,w-.717,d-.952,H+.438,.343,0,shade,0x928f8d);
  for(let i=0;i<6;i++){
   const u=x+(i-2.5)*6.208;
   s.block(u,z+1.14,4.867,5.341,H+.762,1.226,0,shade,0x737b7d);
   for(let j=0;j<8;j++)support(s,u,H+2.06,z-1.112+j*.635,4.693,.112,.273,0xb6b8b5)
  }
  support(s,x,H+1.437,z-2.148,w-.241,1.51,.397,0x858581)
 }
 function stairs(s,md4){
  const z=md4?-57.526:-37.722,x=md4?-4.912:-4.257;
  const name=md4?'MD4':'MD4A';
  const box=(dx,dy,dz,w,h,d,c)=>support(s,x+dx,dy,z+dz,w,h,d,c);
  // White gable with open ventilation slots at each return landing.
  const fz=md4?1:-1;
  s.block(x+4.319,z,7.003,7.641,-2.227,H+3.026,0,0xdcdedb,stone);
  s.block(x+9.134,z,5.407,10.066,-2.32,H+2.917,0,0xb6b9b6,stone);
  box(.308,H*.5,1.561,1.116,H+.44,4.118,0xe3e3df);
  box(.466,H*.5,-3.143,.617,H+.467,1.092,white);
  box(.637,H*.5,-1.557,.22,H-.127,2.053,0x353c42);
  for(let j=0;j<5;j++){
   const y=j*f;
   box(.157,y+f-.192,-1.54,1.087,.347,2.473,stone);
   box(-.034,y+f-.928,-1.544,.182,1.219,2.281,0x1c2427);
   box(-.277,y+f-1.684,-1.533,.388,.286,2.463,shadow);
   box(-.279,y+.029,1.413,.067,.021,3.828,0x979a9a);
   for(let k=0;k<3;k++)box(-.157,y+f-1.362+.172*k,-1.561,.065,.045,2.479,silver)
  }
  box(.084,H+.186,.016,.921,1.033,7.219,white);
  box(3.053,H+.823,.034,6.864,.19,7.691,shade);
  s.sign(name,x-.332,H-2.214,z+1.743,2.392,.873,'#3f4550',-PI*.5);
  s.sign(name,x+2.985,3.763,z-3.875*fz,1.908,.634,'#263448',md4?PI:0)
 }
 function paired(s,b,md4){
  if(md4){
   facadeRun(s,b,30.159,-52.759,47.397,17.812,-1);
   s.block(4.573,-55.664,5.928,20.319,-2.211,H+2.853,0,facade,shade);
   s.block(51.377,-53.029,5.379,19.681,-2.134,H+2.771,0,shade,stone);
   for(let j=0;j<5;j++){
    support(s,54.267,j*f+2.652,-52.749,.621,2.01,15.819,0x677988);
    support(s,54.558,j*f+.914,-52.749,.917,.467,17.937,white)
   }
  }else{
   facadeRun(s,b,24.226,-36.238,45.153,13.648,1);
   s.block(4.685,-43.956,5.834,5.28,-2.418,H+3.04,0,facade,shade);
   for(let u of [4.66,12.116,19.569,27.022,34.475,41.928]){
    let v=-27.951,h=height(...s.pt(u,v))-Y;
    support(s,u,h+.287,v,3.642,.598,.936,0xa9a99d);
    for(let i=0;i<11;i++){
     let x=u+(i-5)*.319;
     support(s,x,h+.681+.066*Math.sin(i*4.615),v,.351,.466,.774,i%2?0x425c2a:0x547337)
    }
   }
   for(let x of [4.782,18.798,31.521,43.448])s.post(x,1.965,-28.275,.178,5.891,0xa19d91)
  }
  stairs(s,md4)
 }
 function build(s,md4){
  WetSciences.axis(s,Y);let b=WetSciences.panes(s);
  paired(s,b,md4);const mesh=b.finish();mesh.name=md4?'MD4 · window ribbons':'MD4A · window ribbons';
  return true
 }
 return {build,prep}
})();
