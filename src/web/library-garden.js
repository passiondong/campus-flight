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
 Wenzheng.garden(k)
}

function libraryPlaque(s){
 const c=canvas(1792,320),w=c.canvas.width,h=c.canvas.height;
 const grad=(a,b,stops)=>{
  const g=c.createLinearGradient(0,a,0,b);
  for(const [t,col] of stops)g.addColorStop(t,col);
  return g
 };
 const face=(t,b)=>grad(t,b,[[0,'#ffefbf'],[.33,'#e9b24e'],[.56,'#f5ca74'],[.69,'#ffe9a1'],[1,'#bc8622']]);
 // Slight offsets and a broad, bevelled gold edge keep the lettering
 // legible on the shaded portal. Same paths on phones and desktop.
 [...'李文正图书馆'].forEach((ch,i)=>{
  const x=(i+.5)*w/6,y=h*[.517,.509,.523,.49,.513,.50][i];
  const a=[-.039,.022,-.025,-.012,.039,-.018][i];
  const paint=(dx,dy,fill,edge,width)=>StoneNames.letter(c,ch,x+dx,y+dy,243,239,fill,edge,width,a);
  paint(6.5,9.7,'#62381a','#381e0d',6);paint(3.8,6.2,'#bc7b27','#a86725',4.45);
  paint(0,0,face,'#ffda86',2.6)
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
 const a=mesh(new T.PlaneGeometry(9.945,1.839),m,false,true);
 a.position.set(...s.v(0,12.04,47.693));a.rotation.y=-s.angle;a.name='李文正图书馆';
 for(const k of [-1,1]){
  s.box(0,12.04+k*1.031,47.655,10.86,.043,.051,0x947744);
  s.box(k*5.412,12.04,47.655,.043,2.09,.053,0x947744);
  for(let j of [-1,1])s.box(k*5.26,12.04+j*.896,47.643,.084,.084,.109,0xd5bb77)
 }
}
