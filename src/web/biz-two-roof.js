'use strict';
// Two banks of north-south panels above the teaching spine, turning
// with the second roof across Business Link. Keep circulation lanes
// to either side of each headhouse and to the smaller service block.
const BbaRoof=(()=>{
 const {M,L,T:top}=BizTwo;
 const {shellBox:box}=ArtsLink;
 const {solar}=HonGround;
 const plaster=0xe7e3db,slip=0xb6b5ad,steel=0x858b89,vent=0x54595c,fins=0xb9c0bd;
 function block(s,r){
  const x=65.242,z=-14.086,y=L+.221;
  s.box(x,(y-1.599)/2,z,13.064,y+1.599,8.203,plaster);
  for(let h of [M,y]){
   box(s,x,h-.083,z,13.395,.357,8.533,slip);
   box(s,x,h+.065,z,13.542,.126,8.642,plaster);
   box(s,x,h-.292,z,13.294,.066,8.477,steel);
   for(let j=-1;j<=1;j++){
    const u=x+4.321*j;
    box(s,u,h-1.622,z-4.113,3.844,1.923,.095,vent);
    for(let k=0;k<10;k++)r.box(u,h-.769-.184*k,z-4.209,3.866,.084,.184,steel,0,-.228);
    for(let k of [-1,1])box(s,u+1.947*k,h-1.597,z-4.173,.141,2.097,.338,slip)
   }
   for(let k of [-1,1]){
    box(s,x+6.566*k,h-1.585,z, .095,1.778,5.171,vent);
    for(let i=0;i<6;i++)box(s,x+6.654*k,h-.756-i*.29,z,.181,.126,5.236,fins)
   }
  }
  solar(s,x-2.033,z,7.616,6.321,y+.142);
  for(let i of [-1,1]){
   const v=z+1.34*i,u=69.371;
   box(s,u,y+.518,v,1.749,.731,1.742,steel);
   box(s,u,y+.877,v,1.963,.141,1.951,plaster);
   r.part('disc',u,y+.951,v,.732,.081,.73,vent);
   for(let a=0;a<6;a++)r.box(u,y+1,v,1.398,.018,.027,fins,a*PI/6)
  }
 }
 function build(a,ar,b,br){
  block(a,ar);
  for(let [x,z,w,d,y] of [[10.394,-4.389,11.354,5.343],[21.291,-4.982,8.086,5.622,top+1.022],
    [60.08,-4.42,56.218,5.613],[18.283,4.557,34.77,5.514],[63.483,4.557,49.123,5.514]]){
   solar(a,x,z,w,d,y||top)
  }
  for(let [x,z,w,d,y]of [[55.703,-73.291,4.811,25.872],[63.881,-73.308,5.194,25.925],
    [65.771,-44.652,5.02,24.421],[60.222,-43.312,3.751,21.092],
    [54.98,-53.016,5.484,7.717,top+1.017],[54.452,-33.967,4.59,11.021]]){
   solar(b,x,z,w,d,y||top,true)
  }
  for(let [s,x,z,w,d]of [[a,62.005,.094,55.693,.36],[b,59.36,-73.691,.36,28.448],
    [b,68.986,-58.613,.36,55.532]]){
   box(s,x,top+.174,z,w,.269,d,steel);box(s,x,top+.337,z,w+.052,.074,d+.048,fins)
  }
 }
 return {build}
})();
