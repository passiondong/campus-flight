'use strict';
// Public approach to the library. Openings align with the mapped walks at
// local z≈95, 108, 121, 133, 145. The planted squares are an interpretation
// of the parterres, not a survey of the planting schedule.
function libraryGarden(k){
 const s=k.site(-142,-77,-.064),g=k.garden;
 const pink=[0xdb3852,0xff625a,0xdd4552],cloud=[0xfff8ce,0xffe4d8,0xffceb3],red=[0xc82234,0xf34345,0xf26452];
 const sideShade=(x,z)=>1-.52*Math.exp(-Math.max(0,z-53)*.25)-.34*Math.exp(-Math.hypot(Math.max(0,Math.abs(x)-20),Math.max(0,z-68))*.56);
 k.pavement(s,0,69.5,54,43,0xdbd9cf,.06,1.38,sideShade);
 k.pavement(s,0,110.74,54,39.48,0xe7e1d2,.06,1.81);
 k.pavement(s,0,138.25,42,15.54,0xe0ded4,.058);
 // Stone bands mark the centre line without introducing obstructions.
 for(let sign of [-1,1]){
  for(let u of [4.16,24.77])k.pavement(s,sign*u,100.16,.71,60.5,0x8b8a81,.081,1.18);
  k.pavement(s,sign*4.85,100.2,.293,60.5,0xb7ad98,.084,1.18);
  k.pavement(s,sign*16.8,76.2,21,.53,0x98958a,.083,1.15);
  k.pavement(s,sign*16.8,91,21,.51,0x96988f,.083,1.15);
  k.pavement(s,sign*30.68,84.35,7.36,11,0xd6d6c4);
  for(let a=0;a<2;a++){
   const x=(9.42+a*9.74)*sign;
   for(let j=0;j<3;j++){
    const z=[88.12,101.45,114.67][j],w=7.24,d=j===0?5.23:6.41;
    const c=(a+j)%2?pink:red;
    k.planter(s,x,z,w,d,.218,0xaaa597,0xd5cebe);
    for(let side of [-1,1]){
     g.bed(s,x+(w*.5-.57)*side,z,.94,d-.32,.43,'hedge',0x78a13c,.147);
     g.bed(s,x,z+(d*.5-.48)*side,w-1.92,.73,.41,'hedge',0x789546,.147)
    }
    const span=d-1.84;
    g.bed(s,x,z,w-2.11,span,.585,'bloom',c,.176);
    g.bed(s,x,z,w*.54,1.24,.435,'bloom',a?cloud:[0xf69833,0xffc044],.463)
   }
  }
  for(let u of [8.1,20.83])for(let v of [79.77,123.82])k.lamp(s,u*sign,v,3.64);
  for(let v of [82.89,100.86,114.59,126.6]){
   k.bench(s,sign*25.87,v,-sign*PI/2,0x8d573a,2.5);
   k.bench(s,sign*25.87,v+3.13,-sign*PI/2,0x8d573a,2.5)
  }
  // Low hedging at the wings, flowering understorey and specimen trees.
  for(let j=0;j<2;j++){
   const x=sign*42.6,z=63.4+j*12.12;
   k.planter(s,x,z,26.56,7.3,.4);
   for(let f of [-1,1])g.bed(s,x,z+f*2.99,26,1.02,.823,'hedge',j?0x608239:0x5a8445,.134);
   for(let i=-2;i<=2;i++){
    const u=x+i*4.88;
    g.bed(s,u,z+1.16,3.84,1.73,.79,'sedge',0x899d46,.164);
    g.bed(s,u,z-1.6,3.4,1.29,.92,'hedge',0x5d8538,.125);
    if(j)planted.push([...s.pt(u,z),64+(i%2)*7,1])
   }
  }
  for(let i=0;i<4;i++){
   const x=sign*24,z=56+i*5.78;
   k.planter(s,x,z,2.29,2.18,.4,0x856f60,0xd1bead);
   g.bed(s,x,z,2,1.856,.69,'bloom',i%2?red:cloud,.23);
   g.bed(s,x,z,1.45,1.46,1.54,'sedge',0x98a052,.27)
  }
  // Slender light bollards and timber seats flank the landing.
  for(let u of [34.77,44.73,54.72]){
   k.bench(s,u*sign,80.05,0,0x955b39);
   k.lamp(s,(u-2.3)*sign,80.01)
  }
  for(let v of [97.45,110.98,123.43,135.93])for(let u of [36,65]){
   const x=sign*u;
   k.lamp(s,x,v);
   g.bed(s,x,v+3.61,5.7,2.38,.56,'sedge',0x849842)
  }
 }
 k.ink(s,0,92,48,5,'#c2bda9');
 const anchor=Venues.library.site,site=k.site(anchor.x,anchor.z,anchor.angle);
 site.base=anchor.base;libraryCladding(site);
 const low=Math.min(4.52,k.y(site,0,57+26.5*.42));
 for(let side of [-1,1]){
  for(let x=-18;x<=18;x+=3)k.strip(site,x,10.864,side*50.25,1.181,0,0xfff0db,.292);
  for(let x=-52;x<=52;x+=4){
   if(Math.abs(x)<8)continue;
   k.strip(site,x,6.101,side*50.058,.46,.062,0xffd399);
  }
  k.strip(site,0,27.538,side*52.167,115.18,.064,0xffd4a3);
  k.strip(site,0,11.375,side*54.845,39.873,.051,0xffdaa6);
  for(let i=2;i<27;i+=4){
   let z=57+i*.42+.249,y=lerp(4.7,low,i/27)-.048;
   for(let x of [6,19.495])k.strip(site,x*side,y,z,.536,.044,0xffda9d)
  }
 }
}
function libraryCladding(s){
 const sand=0xe4ded0,shade=0xa39e96,dark=0x364147;
 for(const side of [-1,1]){
  // Stepped capitals, the dark drip under the eave and recessed panel joints.
  const face=side*49.976;
  for(let x=-52;x<=52;x+=4){
   if(Math.abs(x)<8)continue;
   s.box(x,26.58,side*48.45,1.934,.28,3.37,0xd4cdc0);
   s.box(x,26.84,side*48.45,2.04,.129,3.56,0xe6dfcf);
   s.box(x,5.81,side*48.42,2.55,.269,3.63,0xc6bfb1);
   s.box(x,6,side*48.42,2.01,.121,3.38,0xe7e0d3);
   for(let f of [-1,1])s.box(x+.707*f,16.21,face,.042,19.81,.05,0xb1a999)
  }
  for(let y of [12.52,17.04,21.6,26.2]){
   s.box(0,y,47.116*side,113,.112,.245,0x344854);
   s.box(0,y+.113,47.18*side,113,.108,.294,0x7e8f94)
  }
  // Half-bay mullions in front of the atrium.
  for(let i=-4;i<=4;i++){
   s.box(i*1.479,19.51,47.114*side,.131,15.4,.196,dark);
   s.box(i*1.479,19.51,47.21*side,.066,15.4,.046,0x8c9898)
  }
  for(const [y,d,h,c] of [[27.344,6.16,.145,shade],[28.476,6.32,.133,sand],[29.08,7.58,.102,0xb4ac9e],[29.727,7.72,.196,0xb7ac99]]){
   s.box(0,y,49*side,117.82,h,d,c)
  }
  for(const a of [-1,1]){
   const x=side*62,z=a*49.556;
   s.box(x,29.09,z,12.3,.24,.369,0xafa797);
   s.box(x,30,z,12.78,.42,.65,0xe4decf);
   for(let i=-1;i<=1;i++){
    s.box(x+i*3.1,17.5,z,.99,19.3,.029,0xbab4ac);
    s.box(x+i*3.1,17.5,z+a*.028,.73,19.21,.068,0xc7c1b5)
   }
  }
  // Bronze return and fully modelled underside of the entrance canopy.
  for(let x=-18.81;x<19;x+=.92)s.box(x,11.064,side*51,.097,.178,7.45,0xc1b398);
  s.box(0,11.22,side*54.755,40.05,.256,.133,0x8c7c6a);
  s.box(0,11.961,side*54.811,40.38,.156,.234,sand);
  for(let x of [-18,-9,9,18]){
   s.box(x,10.72,side*53.7,2.08,.393,2.08,0xafa895);
   s.box(x,10.96,side*53.7,2.38,.196,2.38,sand);
   s.box(x,5.14,side*53.7,1.74,.817,1.74,0x9f988d);
   s.box(x,5.606,side*53.7,1.932,.153,1.932,0xd9d2c6);
   for(const u of [-1,1])s.box(x+u*.632,8.091,side*54.464,.036,4.8,.068,shade)
  }
  for(let i=-18;i<=18;i+=3)s.box(i,10.908,side*50.25,1.23,.08,.359,0xffe5ba);
  for(let j of [-1,1]){
   for(let l=0;l<8;l++){
    const u=32.51*j,z=side*20-11.95+l*3.37;
    s.box(u,29.198,z,29.93,.063,2.893,0x3b5764);
    for(let k=0;k<7;k++)s.box(u-14.7+k*4.89,29.26,z,.096,.093,2.98,0xbec5bf)
   }
  }
 }
}

function libraryPlaque(s){
 const c=canvas(1792,320),w=c.canvas.width,h=c.canvas.height;
 const grad=(a,b,stops)=>{
  const g=c.createLinearGradient(0,a,0,b);
  for(const [t,col] of stops)g.addColorStop(t,col);
  return g
 };
 const face=grad(30,278,[[0,'#ffefbf'],[.33,'#dba247'],[.56,'#ebc167'],[.69,'#ffe997'],[1,'#c38b2e']]);
 c.font='bold 274px KaiTi, STKaiti, "Noto Serif SC", SimSun, serif';
 c.textBaseline='middle';c.textAlign='center';c.lineJoin='round';
 [...'李文正图书馆'].forEach((letter,i)=>{
  const x=(i+.5)*w/6,y=h*.515;
  for(let j=5;j>=1;j--){
   c.lineWidth=8;c.strokeStyle=j===1?'#ffe498':'#683e19';c.strokeText(letter,x+j*.71,y+j*1.31,262)
  }
  c.fillStyle=face;c.fillText(letter,x,y,262)
 });
 const map=texture(c);
 const m=new T.MeshStandardMaterial({map,emissive:0xffb451,emissiveMap:map,emissiveIntensity:.274,
  metalness:.522,envMapIntensity:.91,roughness:.388,alphaTest:.37});
 m.customProgramCacheKey=()=>'light-engraving';
 m.onBeforeCompile=shader=>{
  shader.uniforms.boost=night;
  shader.fragmentShader='uniform float boost;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance*=1.+2.23*boost;`)
 };
 const a=mesh(new T.PlaneGeometry(13.586,2.28),m,false,true);
 a.position.set(...s.v(0,9.62,47.64));a.rotation.y=-s.angle;a.name='李文正图书馆';
 for(const k of [-1,1]){
  s.box(0,9.56+k*1.174,47.575,15.96,.043,.051,0x947744);
  s.box(k*7.912,9.56,47.58,.043,2.37,.053,0x947744);
  for(let j of [-1,1])s.box(k*7.686,9.56+j*.949,47.57,.084,.084,.109,0xd5bb77)
 }
}
