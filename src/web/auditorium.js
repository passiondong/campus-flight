'use strict';
// Nanyang Auditorium. The two wave roofs are independently sampled surfaces.
// Fascias and soffits share the boundary samples to avoid floating edges.
function waveRoof(s,x0,z0,x1,z1,f,depth,ribs,col){
 const section=(x,z)=>z0===-54?lerp(z0+(x-x0)*.65,z1,(z-z0)/(z1-z0)):z;
 const point=(x,z,h=0)=>s.v(x,f(x,section(x,z))+h,section(x,z));
 const nx=ribs,nz=10;
 function shell(a,b,c,d,tint){s.tops.quad(a,b,c,d,tint,1,1,s.i)}
 function rim(a,b,tint){
  shell(point(...a,-depth),point(...b,-depth),point(...b),point(...a),tint)
 }
 for(let i=0;i<nx;i++){
  let x=lerp(x0,x1,i/nx),u=lerp(x0,x1,(i+1)/nx);
  for(let j=0;j<nz;j++){
   let z=lerp(z0,z1,j/nz),v=lerp(z0,z1,(j+1)/nz);
   shell(point(x,z),point(u,z),point(u,v),point(x,v),col);
   shell(point(x,z,-depth),point(u,z,-depth),point(u,v,-depth),point(x,v,-depth),0xcecec8);
   shell(point(x,z,.04),point(x+.079,z,.04),point(x+.079,v,.04),point(x,v,.04),0x9da7aa);
   if(i===0)rim([x,z],[x,v],pearl);
   if(i===nx-1)rim([u,z],[u,v],pearl);
   if(j===0)rim([x,z],[u,z],0xd4d9dc);
   if(j===nz-1)rim([x,v],[u,v],0xd4d9dc);
   let y=f((x+u)/2,section((x+u)/2,(z+v)/2));recordPrism(s,[[x,section(x,z)],[u,section(u,z)],[u,section(u,v)],[x,section(x,v)]],y-depth-.28,y+.24)
  }
 }
}
function nanyangHall(s){
 const pale=0xe9e7dc,silver=0xb7c4c8,ink=0x2a495a;
 const hall=(x,z)=>21.7+4.16*Math.sin((x+21)/25)+.024*z+1.42*Math.cos(z/16);
 const annex=(x,z)=>11.5+1.44*Math.cos((x-15)*.13)+1.34*Math.sin((z-4)*.135);
 s.block(-20,3.35,69,46.7,-8,22,3,0xbadce6,0x6a858e,2);
 s.block(-17,1,55,32,13.98,3.2,0,silver,0x909d9f);
 s.mass([[15,-53],[52,-27.5],[52,26.7],[15,26.7]],-8,16.1,3,0xb1dce4,0x627787,2);
 s.mass([[-54,0],[-66,8],[-53,33],[-26,33],[-24,25],[-27,17]],-9,14.4,2,0xa7c7c8,0xcad1ce,2);
 s.box(-40,5.58,22,31,.72,23,pearl);
 // Cut individual panes to the varying soffit elevation.
 function wedge(a,b,func,base){
  const d=Math.hypot(b[0]-a[0],b[1]-a[1]),length=Math.ceil(d/3.2);
  const at=i=>[lerp(a[0],b[0],i/length),lerp(a[1],b[1],i/length)];
  for(let j=0;j<length;j++){
   const [x,z]=at(j),[u,v]=at(j+1),y=func(x,z)-.48,h=func(u,v)-.48;
   s.tops.quad(s.v(x,base,z),s.v(u,base,v),s.v(u,h,v),s.v(x,y,z),j%5===1?0x487181:0x416493,1,1,s.i);
   s.box(x,(y+base)/2,z,.17,y-base,.17,silver)
  }
 }
 for(let z of [-20.08,26.77]){
  wedge([-54.5,z],[14.5,z],hall,13.9);
  for(let x of [-53,-33,-13,7,14.5]){
   let h=hall(x,z)-.69;s.box(x,(h-7)/2,z,1.3,h+7,1.22,pale)
  }
  for(let y of [-.8,5,13.9,15.16])s.box(-20,y,z,70,y===5?1.04:.29,.75,pale)
 }
 for(let x of [-54.55,14.48])wedge([x,-20],[x,26.72],hall,13.9);
 wedge([15,-53],[52,-27.5],annex,8.09);
 wedge([15,26.8],[52,26.8],annex,8.09);
 wedge([52,-27.5],[52,26.8],annex,8.09);
 wedge([15,-53],[15,-20],annex,8.09);
 waveRoof(s,-61.4,-26,20,32,hall,.96,42,0xdce1df);
 waveRoof(s,12.5,-54,56.7,32.5,annex,.81,25,0xc9d3d6);
 for(let x=18;x<53;x+=5.5){
  let h=annex(x,28)-.7;
  s.box(x,h*.5,27,.44,h+1,.46,silver)
 }
 s.box(-2,4.85,31,30,.68,9.3,pale);
 for(let x of [-15,-13.7,9.7,11])s.post(x,1,34,.31,7.7,silver);
 s.box(-2,8.8,27.58,27,2.42,.51,ink);
 s.sign('NANYANG  AUDITORIUM',-2,8.79,27.9,26,2.77,'#fcf8e8');
 s.box(-1,1.61,-25,26,.48,10,pale);
 s.box(-1,6.44,-24.2,28,.74,9.3,silver);
 for(let x of [-12,10])s.post(x,3.5,-27.8,.32,6.2,pearl);
 s.sign('NANYANG  AUDITORIUM',-1,8,-20.86,25,2.72,'#fff6e4',PI);
 const bottom=s.stairs(-2,27.3,22,.5,14,.45,.56);
 landingRail(s,-2,27.3,21.7,.5,bottom,14,.45);
 lobby(s,-2,26.88,.5,18.4,6,silver,0x284454);
 hallBeds(s);
 for(let x of [-47,-35,-28])s.post(x,-3.5,32,.42,17.53,silver)
}
