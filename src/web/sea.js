'use strict';
// COM3 / Sea Building. Six levels are distributed above and below the
// circulation deck. Higher wings follow the two curved faces of the valley.
function seaWing(s,boundary,top=24.62){
 const p=easedCorners(boundary,1.33,2),inner=edgeOffset(p,-.21);
 const white=0xe0dfd8,dark=0x43515c,alum=0x99a1a2,gold=0xbd9866;
 const start=12.66;
 facadeLoop(s,inner,start,top,3,0xb3c6d7,2,2.14);
 recordPrism(s,p,start,top);
 s.cap(p,start-.033,0xd2c9b6);s.cap(p,top,0x979c9b);
 const lip=edgeOffset(p,.64),rim=edgeOffset(p,1.16);
 s.belt(inner,p,start-.11,start,alum);
 s.belt(p,p,start,start+2.43,alum);
 s.belt(p,inner,start+2.43,start+2.56,white);
 for(let j=1;j<=3;j++){
  const y=lerp(start,top,j/3);
  let edge=j===3?rim:lip;
  s.belt(inner,edge,y-.58,y-.51,dark);
  s.belt(edge,edge,y-.51,y+.04,j===1?0xb2b7b5:dark);
  s.belt(edge,inner,y+.04,y+.09,alum);
  if(j>1)s.belt(p,p,y-1.41,y-.52,gold)
 }
 const line=segments(p.concat([p[0]]));
 for(let l=0;l<line.length;l+=1.31){
  let [x,z,a]=line.at(l);
  s.box(x,14.06,z,.095,2.93,.25,0xc2c5c3,-a);
  if(Math.round(l/1.31)%2===0)s.box(x,20.99,z,.091,7.22,.34,dark,-a)
 }
 const topDeck=edgeOffset(p,-.56);
 s.cap(topDeck,top+.18,0xb8b8b3);
 balustrade(s,edgeOffset(p,.34),top+.1,.34,0x666e71,false,false)
}
function seaLab(s){
 const b=outline(s),plan=smoothEdge(b,[0,2,3,4,5,6,7,8,15,16,17,18,22,23,b.length],3.84);
 const c=0xcac6b7,offwhite=0xece7db,iron=0x535f65,glass=0xaec6cd;
 const floor=8.63,roof=17.32,CX=-5,CZ=-10;
 // The two longitudinal roads and the stream pass freely underneath.
 walkPlate(s,plan,7.86,floor,iron,0xc9c6b8,c);
 const edge=edgeOffset(plan,-.4);
 balustrade(s,edge,floor,1.04,iron);
 let north=smoothEdge(b,[17,18,22,23],2.49);
 north.push(b[23]);
 const south=smoothEdge(b,[8,15,16],2.65);south.push(b[16]);
 for(let [line,distance,dir] of [[north,-.04,-1],[south,-.03,1]]){
  curtainPlants(s,line,8.76,5,1.89);
  const route=segments(line);
  for(let v=3.19;v<route.length-1;v+=7.78){
   let [x,z]=route.at(v,distance);
   if(x>50&&x<60.8)continue;
   if(dir<0||x< -18.99)s.post(x,2.36,z,.38,11.27,offwhite);
   s.post(x,10.55,z,.223,4.75,0xe1e1d9)
  }
 }
 for(let p of [[47,-28],[47,-9],[47,7],[-47,27],[-48,45],[-26,32],[-31,53],[-16,-26],[-19,9],[22,-14]]){
  s.post(p[0],2.5,p[1],.59,12.17,0xc7c9c6)
 }
 const lower=[[-23,-26],[-3,-19],[-6,11],[-27,22],[-40,48],[-49,49],[-48,21],[-18,1]];
 s.mass(easedCorners(lower,3,3),-4.42,12.29,2,0xc4d4da,0x8b8175,2);
 s.block(12.29,-16,18.54,19.12,-4.12,12.01,2,0xb1c6ca,0x777872,2);
 let range=[...north,[ -14.11,-30.6],[-1.82,-22.76],[16.4,-19.54],[40.8,-17.73],[46.22,-14.52],[46.22,11.86],[61.03,12.25]];
 seaWing(s,range);
 let second=[[-52.22,16.2],[-45.13,10.3],[-34,13.13],[-35.72,49.14],[-22.3,54.73],[-27.12,63.58],[-52.02,63.2]];
 seaWing(s,second,23.46);
 let southWalk=easedCorners([...south.slice(0,-3),[44.9,11.86],[45.21,4.31],[23.3,2.8],[9,5.21],[-4.7,10.32],[-16.48,21.9],[-25,33.59],[-32,52.9]],3,3);
 walkPlate(s,southWalk,16.43,roof,offwhite,0xb9bdbe,0xe6ded2);
 balustrade(s,southWalk,roof,1.11,0x6a7778);
 // Roof of the internal food court with a circular skylight.
 const lid=easedCorners([[-36,14],[-16.8,-1],[-24.9,-39.23],[21.2,-27.3],[49,-23.7],[49,9.6],[15,11.51],[-3.72,19.4],[-18.23,38.6],[-36,40]],3.64,4);
 const hole=s.ring(CX,CZ,6.31,48);
 annulus(s,lid,hole,16.32,roof,offwhite,0xc4c7c2,0xf2ede2);
 for(let v of [17.35,17.94])s.band(CX,CZ,6.38,6.41,v,v+.12,iron,48);
 s.band(CX,CZ,6.35,6.35,17.24,17.98,0xabc2bf,48);
 roundSkylight(s,CX,CZ,6.37,18.03,1.58,32,0xc9e5e5);
 s.band(CX,CZ,8.21,6.27,16.22,16.22,0x98735b,48);
 for(let i=0;i<6;i++){
  const a=PI/6+i*PI/3,x=CX+7.13*Math.cos(a),z=CZ+7.13*Math.sin(a);
  s.post(x,12.55,z,.46,8.12,offwhite)
 }
 for(let k=0;k<6;k++){
  let v=17.48,idx=k%3;
  let u=idx*6.24+16.93,z=k<3?-10:1.21;
  planter(s,u,v,z,5.92,3.42,.51,0x9a9e92,0x7a9746,28);
  planted.push([...s.pt(u,z),39,1,v+s.base+.51])
 }
 planter(s,-23.4,17.31,17.5,15.89,4.62,.47,stone,0x64803d,44);
 for(let j=-2;j<=2;j++)planted.push([...s.pt(-23.34+j*3.19,17.62),33+Math.abs(j*4),1,17.81+s.base]);
 s.block(38.34,-7.13,9.12,15.05,17.22,4.13,1,0xd4d6d2,0xb2bdbe,6);
 s.block(-23.7,29.3,13.3,9.6,17.15,3.41,1,0xd4d7d3,0x888d8e,6);
 for(let j=0;j<3;j++)roofUnit(s,38.27,-2.73-j*3.44,21.32);
 // East access drive, canteen core and landscaped drop off.
 const west=setAxis(s,-38.02,17.03,PI/2);
 west.block(0,0,9.34,23.57,8.61,4.12,1,glass,iron,2);
 lobby(s,-4,-19.43,8.71,8.1,4,0xbca380);
 s.block(-3.35,-26.41,21.46,13.44,8.66,4.04,1,0x8ba8b2,iron,2);
 s.block(37.2,-14.26,15.22,24.14,8.66,7.85,2,glass,iron,2);
 s.block(-28.46,32.33,14.24,16.23,8.53,7.98,2,0xb1cbc9,iron,2);
 s.box(-36.49,10.73,56.78,25.12,4.24,8.11,0xa4b1b1);
 const sign=setAxis(s,47.26,-34.31,PI+.052);
 sign.box(0,23.27,.31,17.33,1.96,.18,0xc9a368);
 sign.sign('Sea Building',0,23.29,.45,14.67,1.81,'#1e344d');
 const site=setAxis(s,-29.67,-48.8,PI/2-.223);
 site.box(0,9.27,1.1,14.4,1.43,.21,0x283f4d);
 site.sign('NUS   COMPUTING',0,9.25,1.23,13.23,1.62);
 seaDining(s,floor);
 // Shade planting follows the curving edge of the north forecourt.
 for(let [x,z] of [[-4,-62],[9,-53],[19,-64],[39,-59],[45,-74],[2,37],[8,51],[21,33],[37,32]]){
  let h=height(...s.pt(x,z))-s.base;
  if(!motorRoad(...s.pt(x,z),null,2.44))planter(s,x,h-.07,z,4.42,2.45,.49,0x919b72,0x527f43,22)
 }
}
function seaDining(s,y){
 const table=[],metal=0x445059,white=0xefe9da,honey=0xbb854b;
 // Open dining terrace with a circular inlay, seating and a plant under the oculus.
 for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){
  let u=-5+j*1.03,v=-10+i*1.03;
  if(j*j+i*i>47)continue;
  s.cap(rectangle(u,v,1.016,1.016),y+.041,(i+j)%2?0xc3c1b8:0xe4e1d6)
 }
 s.band(-5,-10,1.34,1.41,y+.06,y+.43,0x8c8170,24);
 s.cap(s.ring(-5,-10,1.42,24),y+.44,0x4f453b);
 planted.push([...s.pt(-5,-10),51,1,y+.49+s.base]);
 s.post(-5,y+.24,-10,1.35,.37,0x78614f);
 for(let [x,z] of [[14,-3.5],[-19,9.26]]){
  s.post(x,y+3.85,z,.44,7.79,honey);
  for(let j=0;j<14;j++){
   let a=tau*j/14,dx=Math.cos(a),dz=Math.sin(a);
   s.box(x+dx*.44,y+3.8,z+dz*.44,.081,7.77,.16,0xe9b978,a);
   s.box(x+dx*1.35,y+.79,z+dz*1.35,.49,.12,.62,0xbc8050,a);
   s.box(x+dx*1.68,16.13,z+dz*1.68,2.21,.11,.068,white,a);
   if(j%2===1){
    let [U,V]=s.pt(x+dx*1.91,z+dz*1.91);
    table.push([U,s.base+y,V,1,1,1,0x9c683e,PI/2-a-s.angle])
   }
  }
  s.band(x,z,2.76,2.76,15.94,16.41,0x826247);
  s.cap(s.ring(x,z,2.74),16.27,0xae9d7a)
 }
 for(let x of [-15.4,6.2,12,18.47,23.38]){
  for(let z of [-10,-5.91,-1.79,3.4]){
   if(Math.hypot(x-14,z+3.5)<4.8||x===6.2&&z< -7||x===-15.4&&z===3.4)continue;
   commonTable(s,x,z,y,table,.08*Math.sin(x+z),x===12?6:4)
  }
 }
 for(let x of [-30,-24.39,-18.81,-13.24,-7.61]){
  for(let z of [14.36,19.46])commonTable(s,x,z,y,table,0,6)
 }
 for(let j=0;j<8;j++){
  const x=-26+6.43*j;
  s.post(x,15.41,12,.033,1.97,metal);
  s.post(x,14.51,12,.243,.34,0xffda88)
 }
 bistroChairs(table)
}
