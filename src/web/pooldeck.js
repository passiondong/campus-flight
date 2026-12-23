'use strict';
function poolDeck(s,rectangle){
 const floor=0xd8dddb,navy=0x234d79;
 let low=-2.4;
 const platform=(x,z,w,d)=>{
  const p=rectangle(x-w/2,x+w/2,z-d/2,z+d/2);
  s.box(x,(low+.42)/2,z,w,.42-low,d,floor);
  addShape(p.map(p=>s.pt(...p)),s.base+low,s.base+.42,()=>s.base+.42)
 };
 for(let sign of [-1,1]){
  platform(34.025*sign,0,18.05,40);
  platform(0,sign*16.25,50,7.5);
  s.box(0,.43,sign*12.74,50,.04,.41,0x77a3b9);
  for(let j=-2;j<=2;j++)s.box(j*10,.421,15.38*sign,.04,.015,5.74,0x7ea5b1)
 }
 for(let i=0;i<=10;i++){
  const z=i*2.5-12.5;
  s.box(0,.396,z,49.9,.082,.066,0xeeeee6);
  for(let seg=0;seg<50;seg++){
   const red=seg<5||seg>=45;
   s.box(seg-24.5,.402,z,.83,.087,.108,red?0xe65341:i%2?0xffd845:0x2b70c3)
  }
  if(i===10)break;
  for(let side of [-1,1]){
   const x=25.47*side;
   s.box(x,.73,z+1.25,.54,.59,.44,navy);
   s.box(x,1.04,z+1.25,.85,.14,.73,0xebeeed);
   s.box(x,1.13,z+1.25,.79,.05,.68,0x5398bc);
   for(let a of [-1,1])s.post(x-.23*side,.63,z+1.25+a*.35,.04,.47,0xabada6);
   s.box(x-.23*side,.86,z+1.25,.09,.069,.73,0xbbc6c9)
  }
 }
 // Spectator benches and backrests are stepped along the north wall.
 for(let i=0;i<4;i++){
  const z=-15.6-i*.99,y=.69+i*.48;
  s.box(0,(y+.41)/2,z,63,y-.41,1.02,0xbdb9ab);
  for(let j=-41;j<=41;j++){
   if(!((j+41)%14))continue;
   const x=j*.74;
   s.box(x,y+.25,z,.58,.21,.46,navy);
   s.box(x,y+.48,z-.18,.58,.43,.092,0x437eb8)
  }
 }
 s.box(-42.73,7.7,0,.63,4.82,12.21,0x243745);
 s.sign('S E U    •    5 0  m',-42.38,7.71,0,9.2,1.8,'#ecf5e7',PI*.5);
 for(let x of [-20,20]){
  for(let z of [-13.2,13.2])s.post(x,3.01,z,.084,5.32,0xb7bbbe);
  s.box(x,5.58,0,.065,.063,26.4,iron);
  for(let i=0;i<36;i++){
   let z=-12.6+i*.7;
   s.tops.tri(s.v(x,5.59,z),s.v(x,5.59,z+.61),s.v(x,5.08,z+.31),i%2?0x2374bf:0xe8f1f1,undefined,s.i)
  }
 }
}
