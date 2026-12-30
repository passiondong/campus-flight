'use strict';
// Lighting follows the fascia, glass panels, square lanterns and recessed
// portal in the reference photos. Warmth and brightness are artistic choices.
const ValleyEvening=(()=>{
 const L=ArchitecturalLight,warm=0xffce82,opal=0xffedcb,white=0xcceaff,sky=0x68b9ed;
 function portal(s){
  const x=.772,z=120.78;
  // The raised black lettering draws after its softly illuminated back wall.
  L.glow(s,x,2.6,z-.082,8.21,5.719,0xc8e5f0,.506);
  for(let d of [-1,1]){
   const u=x+d*11.87;
   L.glow(s,x+d*4.361,.1,z+.152,3.91,5.19,opal,.41);
   L.pool(s,x+d*3.04,.143,z+1.841,5.09,3.974,warm,.277,true);
   for(let k=0;k<3;k++){
    const v=115.105+k*2.269;
    L.strip(s,[u-3.859,5.062,v],[u+3.859,5.062,v],.156,0xffdcab,.857);
    for(let q of [-1,1])L.glow(s,u+q*3.438,4.955,v,1.412,.572,warm,.473);
    L.pool(s,u,.133,v,5.84,4.97,opal,.317,true)
   }
   L.strip(s,[x+21.1*d,5.686,z+.062],[x+.102*d,5.686,z+.062],.125,white,.412)
  }
 }
 function hall(s,court,site){
  L.group();
  // Stay in the hall's original vertical coordinates until leaving the
  // upper facade. It is stretched above (but never below) the canopy.
  L.strip(s,[-44.931,19.956,16.006],[44.931,19.956,16.006],.189,white,.463);
  L.strip(s,[-10.408,16.201,17.736],[10.062,16.201,17.736],.204,0xffd394,1.145);
  for(let i=-2;i<=2;i++){
   const x=i*3.69;
   L.glow(s,x,14.697,15.958,4.38,5.451,0x94cfff,.372);
   L.glow(s,x,20.656,16.071,6.35,1.402,0xdbe4fa,.225)
  }
  for(let i=0;i<4;i++)L.glow(s,-12.655,9.029+i*2.171,17.298,.918,.924,white,.771);
  for(let i=-4;i<=4;i++){
   const x=i*1.287;
   L.strip(s,[x-.363,5.41+.352*(1-i*i/16),22.313],[x+.363,5.41+.352*(1-i*i/16),22.313],.178,opal,.993);
   if(!(i%2)){
    L.glow(s,x,5.368,21.553,1.526,.672,warm,.719);
    L.pool(s,x,.35,20.133,3.571,3.861,warm,.458)
   }
  }
  for(let side of [-1,1]){
   for(let x of [25.39,32.23,39.41]){
    L.glow(s,side*x,20.223,16.024,8.491,3.21,white,.181);
    L.glow(s,side*x,3.419,16.07,4.151,8.427,opal,.224)
   }
   L.strip(s,[side*.019,5.999,17.957],[24.884*side,5.999,17.957],.094,0xffdc94,.654);
   L.glow(s,side*6.108,2.263,18.823,1.075,2.834,0xff9652,.68);
   L.glow(s,side*2.728,1.766,17.26,2.483,2.685,warm,.302);
   for(let i=0;i<3;i++)L.strip(s,[side*.37,.297-.107*i,22.44+i*.42],
    [side*7.366,.297-.107*i,22.44+i*.42],.061,warm,.471)
  }
  s=site;
  for(let side of [-1,1]){
   for(let j=-2;j<=2;j++){
    const u=side*(court.w+.633),v=court.z-s.z+j*7.657;
    // Spill entirely on the granite strip. The lanterns themselves and
    // the real building are reflected by the game's water pass.
    L.pool(s,u+side*1.563,.119,v,1.917,3.878,warm,.631);
    L.glow(s,u,.483,v+.23,.852,.918,0xffca63,.74);
    L.glow(s,u,.483,v-.213,.686,.756,0xffd279,.575)
   }
   for(let j=0;j<6;j++)for(let x of [20.65,31.16]){
    const v=51.665+j*6.76;
    L.pool(s,side*x,.165,v,3.128,3.594,opal,.432,true);
    L.glow(s,side*x,.478,v+.114,.428,.467,opal,.717)
   }
  }
  portal(s);L.finish('无线谷 · 檐下与镜池',.853);
  world.userData.facadeLights.at(-1).renderOrder=-1
 }
 function forum(s,w,d){
  L.group();
  for(let i=-3;i<=3;i++){
   const x=i*3.572;
   L.glow(s,x,11.956,d+.089,4.212,6.432,sky,.275);
   L.glow(s,x,2.664,d+.088,2.931,2.518,opal,.241);
   if(Math.abs(i)<2){
    L.glow(s,x-.415,4.015,d+2.612,1.991,.649,warm,.519);
    L.pool(s,x-.415,.193,d+2.022,2.713,2.367,warm,.655)
   }
  }
  for(let y of [3.946,12.988]){
   L.strip(s,[-w,y,d+.277],[w,y,d+.277],.091,sky,.51);
   for(let q of [-1,1])L.strip(s,[q*(w+.292),y,d],[q*(w+.292),y,-d],.096,sky,.54)
  }
  L.strip(s,[-6.3,4.189,d+3.942],[5.439,4.189,d+3.942],.195,white,.863);
  L.finish('无线谷 · 玻璃厅',.816)
 }
 function bridge(s){
  const z=1799-s.z;
  L.group();
  for(let [a,b,d,y]of [[138.08,171.44,3.09,7.82],[171.4,328.61,7.51,6.136]]){
   const x=a-s.x,w=b-a;
   for(let q of [-1,1])L.strip(s,[x,y-.28,z+q*(d+.482)],[x+w,y-.28,z+q*(d+.482)],.143,white,.926);
   for(let i=0,n=Math.round(w/10);i<n;i++){
    const u=x+(i+.5)*w/n;
    L.strip(s,[u-1.818,y-.436,z],[u+1.818,y-.436,z],.191,opal,.684);
    L.pool(s,u,.134,z,7.849,6.634,opal,.321,true)
   }
  }
  L.finish('无线谷 · 空中连廊',.874)
 }
 function bollard(s,x,y,z,direction){
  L.pool(s,x,.186,z,4.084,4.913,warm,.621,true);
  for(let n of [-1,1]){
   L.glow(s,x,y,z+.119*n,.63,.419,warm,.902);
   L.patch((u,v)=>s.v(x+.115*n,y+.421*v,z+.633*u),opal,.753)
  }
  L.pool(s,x+direction*1.863,.193,z,4.687,3.306,opal,.182,true)
 }
 return {hall,forum,bridge,bollard}
})();
