'use strict';
// University Cultural Centre and NUS Museum, Kent Ridge Crescent.
// The atrium follows the bowed frontage in OSM. Doors and galleries are
// reconstructed for exploration, not intended as a building access plan.
function culturalCentre(s){
 const sand=0xd0ad99,beige=0xe7dbcf,trim=0xa89b89,slate=0x4b565d,copper=0x8e6541;
 const p=outline(s),panes=new Batch(),cream=0xf2e8d4,roof=0xa19e93;
 const ground=1.52,concourse=7.31,top=16.67;
 const wall=(x,z,w,d,lo,hi,col=sand)=>s.box(x,(lo+hi)/2,z,w,hi-lo,d,col);
 const arc=x=>39.05-(x+28.83)**2*.00668;
 // Atrium floor and curved envelope.
 const bow=Array.from({length:29},(_,i)=>[-63.39+i*2.42,arc(-63.39+i*2.42)]);
 const foyer=[[-63.43,6.61],[-43.26,5.24],[-25.57,3.71],[-25.71,-2.13],[-.49,-2.04],[-.28,18.37],[4.37,18.37],[4.37,30.4],...bow.slice().reverse()];
 walkPlate(s,foyer,-5.56,ground,beige,0xd9cfc2,beige);
 walkPlate(s,foyer,top-.52,top,trim,roof,beige,false);
 wall(4.23,26.29,.61,14.95,1.36,16.62,beige);
 wall(1.8,18.86,5.65,1.03,-1,16.5,beige);
 wall(-63.42,18.52,1.06,26.32,-1,16.46,beige);
 wall(-57.36,9.42,12.27,3.32,-1,16.45,beige);
 const border=edgeOffset(foyer,.13);
 s.belt(border,border,top,top+.47,cream);
 for(let j=0;j<bow.length-1;j++){
  const a=bow[j],b=bow[j+1],mid=(a[0]+b[0])/2,door=Math.abs(mid+29)<4.69;
  const low=door?5.42:ground;
  const rot=Math.atan2(b[1]-a[1],b[0]-a[0]);
  if([0,1,7,8,20,21,27].includes(j)){
   const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
   s.box(x,9.03,z,2.78,15.14,1.17,sand,rot);
   for(let i=0;i<9;i++)s.box(x,2.16+i*1.71,z+.57,2.58,.022,.17,trim,rot)
  }else{
   glassPortal(s,panes,a,b,low,16.75,[low,5.4,6.58,9.78,10.97,14.22,16.76],2.37,0x79acb1,0x716957,.109)
  }
  if(j%3===0){
   s.post(a[0],8.4,a[1]-2.61,.34,15.51,cream);
   s.box(a[0],16.26,a[1]-1.85,.37,.62,4.43,trim)
  }
 }
 for(let j=0;j<7;j++){
  let x=-55.9+j*8.19;const L=arc(x)-5.67;
  s.box(x,15.96,4.94+L/2,.46,.58,L,cream);
  for(let i=0;i<5;i++)s.post(x,15.64,7.1+L*i*.196,.29,.117,0xffda96)
 }
 // Recess the smaller theatre. The portal at the east end of the foyer
 // leads straight through to the Ho Bee Auditorium.
 const theatre=[p[0],p[1],p[2],p[3],p[4],[-63.36,31.15],[-51.29,21.5],p[28],p[29],p[30],p[31]];
 s.mass(theatre,-7.8,24.32,0,beige,roof);
 const core=[[-102.32,-26.35],[-92.56,-35.29],[-78.24,-17.84],[-70.07,-24.19],[-49.86,-.74],[-72.49,16.32]];
 s.mass(core,16.51,5.64,0,0xd9d2c5,0xafa99e);
 for(let j=0;j<4;j++)roofUnit(s,-73-j*3.62,-3-j*4.24,22.16);
 s.block(-38.41,7.83,26.5,5.62,-6.47,22.88,0,0xd4b09b,roof);
 s.block(-14.89,-20.32,20.7,47.25,-6.21,24.13,4,beige,roof,0);
 for(let k=0;k<3;k++){
  s.block(-15.46,-10.16-9.2*k,12.28,7.51,17.92,1.07,0,slate,0x69777c);
  for(let j=0;j<4;j++)s.box(-20+j*3.04,19.14,-10.16-9.2*k,.17,.21,7.32,cream)
 }
 // Warm timber screens, gallery edges, stair and information island.
 for(let x=-22;x<=-4;x+=1.06)wall(x,3.56,.64,.42,1.47,16.62,Math.round(x)%2?copper:sand);
 s.box(-12.9,4.55,3.77,17.14,3.84,.59,0x415461);
 s.sign('HO BEE AUDITORIUM',-12.83,5.13,4.09,14.31,1.29);
 s.sign('UNIVERSITY  CULTURAL  CENTRE',-12.83,3.56,4.09,12.84,.71);
 for(let f=0;f<2;f++){
  const y=concourse+f*4.19;
  const shelf=[[-52.23,10.53],[-25.38,10.32],[-25.38,3.24],[-.8,3.12],[-.85,9.17],[-25.78,9.32],[-25.84,14.45],[-51.17,14.63]];
  walkPlate(s,shelf,y-.49,y,beige,0xd3c0ae,0xc6b2a0);
  balustrade(s,shelf.slice(4),y,1.14,slate,true);
  deckSlab(s,-3.11,14.02,5.38,11.93,y+.29,.49,beige);
  balustrade(s,[[-5.77,8.21],[-5.77,19.95],[-.41,19.95]],y+.29,1.08,slate,true);
  for(let j=0;j<4;j++){
   const x=-49.6+j*6.81;
   lobby(s,x,10.71,y,3.91,2,0xc5b399,0x353946,3.35)
  }
 }
 lobby(s,-41.6,10.73,ground,8.42,4,trim,0x405969,4.25);
 s.sign('UCC THEATRE',-41.6,6.28,10.94,8.04,.84);
 const rise=(concourse-ground)/32;
 for(let j=0;j<32;j++){
  let x=-27.2-j*.363,z=20.51,hi=ground+(j+1)*rise;
  s.box(x,hi-.24,z,.39,.48,4.22,beige);
  for(let v of [18.43,22.56]){
   s.box(x,hi+1.01,v,.43,.074,.087,slate);
   if(j%3===0)s.post(x,hi+.51,v,.034,1.04,slate)
  }
  let q=rectangle(x,z,.38,4.19).map(p=>s.pt(...p));
  addShape(q,s.base+hi-.49,s.base+hi,()=>s.base+hi)
 }
 deckSlab(s,-41.42,18.39,5.64,8.26,concourse,.47,beige);
 balustrade(s,[[-44.21,14.51],[-44.21,22.42],[-38.61,22.42]],concourse,1.05,slate,true);
 for(let z of [15.86,20.39])s.post(-42.56,4.38,z,.29,5.8,cream);
 for(let j=0;j<4;j++){
  const z=16.5+j*3.91;
  s.box(-53.91,3.5,z,1.49,4.31,2.83,0x764d34);
  s.box(-53.09,3.88,z,.12,2.21,1.75,j%2?0x829b91:0xe6b797)
 }
 for(let i=0;i<11;i++)s.box(-56.6+i*4.88,1.528,23.44,.025,.012,19.22,trim);
 for(let z of [13,18,23,28])s.box(-28,1.529,z,49,.015,.022,trim);
 for(let i=0;i<5;i++){
  let x=-13.91+2.61*i;
  const v=6.81+i*.72;
  brace(s,[x,16.17,25.4],[x,v,25.4],.026,slate);
  s.mass(s.ring(x,25.4,.72,8),v-.47,.47,0,0xe5c98d,0xffeaca);
  s.cap(s.ring(x,25.4,.63,8),v-.48,0xffe7b3)
 }
 // Deep white and brushed-metal canopy at the mapped drop-off.
 deckSlab(s,-29.51,41.27,13.82,5.64,ground,1.83,0xb3a99a);
 s.stairs(-29.51,44.14,13.76,ground,6,.34,1.11);
 const canopy=[[-34.71,37.95],[-23.02,37.95],[-23.02,44.87],[-21.36,44.87],[-21.36,57.26],[-36.32,57.26],[-36.32,44.87],[-34.71,44.87]];
 walkPlate(s,canopy,6.75,7.43,slate,0xbdc2bf,0xcbc4b7,false);
 for(let x of [-35.61,-22.05]){
  for(let z of [45.4,56.57])s.post(x,3.38,z,.31,6.83,beige);
  s.box(x,6.62,50.54,.48,.47,12.63,trim)
 }
 for(let i=-4;i<=4;i++)s.box(-28.8+1.24*i,6.61,47.56,.11,.29,18.92,trim);
 s.box(-28.88,7.16,57.23,15.43,1.32,.18,slate);
 s.sign('UNIVERSITY CULTURAL CENTRE',-28.88,7.16,57.38,13.83,.83);
 s.b.gateways=[{xz:s.pt(-28.98,39.05),elev:s.base+ground,angle:s.angle,width:8.45,door:4.38},...s.b.gateways];
 // Lower museum wing and open covered link to the conservatory plaza.
 const museum=[[3.74,19.2],[35.12,19.18],[35.24,-10.5],p[22],p[21],p[20],p[19],p[18],p[13],p[12]];
 s.mass(museum,-7.32,21.51,0,sand,0xaaa69b);
 const upper=rectangle(53.48,10.36,27.85,30.12);
 s.mass(upper,14.18,2.29,0,beige,0x9b9a92);
 for(let j=0;j<3;j++)roofUnit(s,46.14+j*7.33,4.54,16.48);
 const east=[p[13],p[14],p[15],p[16],p[17],p[18]];
 walkPlate(s,east,3.28,4.15,beige,roof,beige,false);
 for(let j=0;j<6;j++){
  const x=70.41+6.2*j;
  s.post(x,-.66,28.42-2.56*j,.34,8.19,cream);
  s.post(101.42,-1.85,9.43-8.94*j,.32,10.51,beige)
 }
 for(let x of [12.6,24.4,42.67,64.03]){
  s.block(x,29.81,10.21,1.7,-2.63,16.87,3,0xb0c7c7,trim,2);
  for(let j=0;j<6;j++)s.box(x-4.82+j*1.93,7.14,30.74,.09,14.24,.18,slate)
 }
 deckSlab(s,52.22,31.42,14,6.78,-.28,4.03,0xd8cdc3);
 lobby(s,52.22,29.83,-.28,8.5,4,slate,0x506779);
 s.stairs(52.22,34.97,12.85,-.28,8,.36,.42);
 s.box(52.32,5.55,31.7,12.94,.46,4.76,slate);
 s.sign('NUS MUSEUM',52.22,7.03,29.94,9.79,1.74);
 glassPanelMesh(panes,'UCC • curved atrium wall',.42);
 concertHall(s)
}
