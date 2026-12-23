'use strict';
// Jiulonghu administration block. The OSM service road passes through
// the narrow central stem. Leave room under the glazed connecting wing.
function administration(s){
 const buff=0xdfd3b8,white=0xf1ebdf,base=0xada9a0,glass=0x526a74,metal=0x59585a,roof=0x695e5c;
 function wing(x,z,w,d,lo,hi,n,stone=buff){
  const ps=rectangle(x,z,w,d);
  if(lo<1)s.mass(ps,-2.26,lo+2.26,0,base,0xa39a82);
  s.mass(ps,lo,hi-lo,n,0xd8d3c0,roof,0);
  if(lo>1)s.cap(ps,lo-.012,0xa19d92);
  for(let side of [-1,1]){
   for(let k=0;k<n;k++){
    let y=lerp(lo,hi,k/n);
    for(let [h,b,c] of [[y+.41,.84,stone],[y-.07,.26,white]]){
     s.box(x,h,z+side*d/2,w+.19,b,.6,c);
     s.box(x+side*w/2,h,z,.6,b,d+.21,c)
    }
   }
   for(let i=0;i<=Math.round(w/4);i++){
    const u=x-w/2+i*w/Math.round(w/4);
    s.box(u,(lo+hi)/2,z+side*d/2,.53,hi-lo,.88,stone)
   }
   for(let i=0;i<=Math.round(d/4);i++){
    let v=z-d/2+i*d/Math.round(d/4);
    s.box(x+side*w/2,(lo+hi)/2,v,.84,hi-lo,.52,stone)
   }
  }
  // Shallow sloping perimeter roof with a recessed equipment well.
  const outer=rectangle(x,z,w+.83,d+.83),inner=rectangle(x,z,Math.max(w-6,1.2),Math.max(d-6,1.2));
  s.belt(outer,inner,hi,hi+.78,roof);
  s.belt(outer,outer,hi-.34,hi,0x867565);
  s.cap(inner,hi+.78,0x807573);
  recordPrism(s,ps,hi,hi+.76);
  for(let m=0;m<4;m++){
   const [a,b]=outer[m],[u,v]=outer[(m+1)%4],end=inner[m];
   brace(s,[a,hi+.06,b],[end[0],hi+.84,end[1]],.091,0x948a7e,5);
   s.box((a+u)/2,hi-.57,(b+v)/2,Math.hypot(a-u,b-v)+.32,.42,1.05,white,Math.atan2(v-b,u-a))
  }
 }
 wing(-35.65,-.94,33.03,27,.13,16.65,4);
 wing(5.16,-7.36,47.48,26.3,.13,16.87,4);
 wing(-21.17,-17.49,4.14,6.17,.13,15.34,4);
 wing(39.61,-6.53,20.25,41.24,.13,16.47,4);
 wing(-15.01,36.25,17.93,19.52,.07,12.81,3);
 // Entrance link across the drive. The open clearance follows the road.
 const bridge=rectangle(-14.33,16.28,8.8,20.58);
 griddedMass(s,bridge,5.66,12.79,2,2.42,0x8caeb3,white);
 for(let side of [-1,1])for(let v of [13.53,26.73])s.box(-14.33+3.89*side,3,v,.7,6.02,.79,base);
 s.box(-14.31,12.86,16.24,9.43,.26,21.12,0x7f7972);
 for(let i=-2;i<=2;i++)s.box(-14.3+i*1.68,13.06,16.21,.1,.17,18.6,0xb0aeab);
 // Porch, two side landings and fluted end walls.
 const portico=setAxis(s,-15,46.05,0);
 portico.box(0,11.69,2.39,18.16,1.28,5.81,buff);
 portico.box(0,12.42,2.39,18.91,.32,6.4,white);
 portico.box(0,12.78,2.39,18.53,.49,5.98,roof);
 portico.sign('行 政 办 公 楼',0,11.68,5.36,7.14,1.08,'#825328');
 for(let x of [-7.91,-4.57,4.57,7.91]){
  portico.box(x,5.73,4.48,.81,11.43,.89,buff);
  for(let a of [.76,10.89])portico.box(x,a,4.49,1.08,.6,1.13,white);
  for(let k=-1;k<=1;k++)portico.box(x+k*.2,5.76,4.944,.097,9.72,.051,0xf2e8d3)
 }
 portico.block(0,.04,14.37,1.2,3.81,6.87,2,0xb1bdc2,base,2);
 deckSlab(portico,0,2.37,17.84,6.96,.47,2.04,0xd6cdbf);
 lobby(portico,0,.21,.47,7.54,3,0xbda987,glass,3.33);
 let low=portico.stairs(0,5.91,16.41,.47,9,.38,1.36);
 landingRail(portico,0,5.91,10.71,.47,low,9,.38);
 for(let side of [-1,1]){
  planter(portico,side*6.71,.47,2.81,2.93,1.22,.43,0xd7cbb3,0x748442,16);
  const column=side===1?39.67:-35.64,v=side===1?14.34:12.63;
  deckSlab(s,column,v+1.02,11.83,3.08,.34,1.81,stone);
  s.stairs(column,v+2.68,10.78,.34,6,.37,1.42);
  lobby(s,column,v+.31,.34,6.2,3,metal,glass,3.28);
  s.box(column,4.41,v+2.05,11.7,.42,4.54,white);
  for(let k of [-1,1])s.box(column+k*4.81,2.21,v+3.73,.49,4.63,.55,buff)
 }
 for(let [x,z,h,n] of [[-37,1,17.5,2],[39.58,-8.15,17.39,4],[6.13,-7.46,17.71,5]]){
  for(let i=0;i<n;i++)roofUnit(s,x+(n===4?0:1)*(i-.5*(n-1))*4.35,z+(n===4?1:0)*(i-.5*(n-1))*4.39,h)
 }
}
