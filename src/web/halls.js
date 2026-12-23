'use strict';
// Broad walls, exposed on the outside of the footprint. Preserve all the
// corners (including the plan of the three-armed wings) from the mapped ring.
function hallSides(s,outline){
 const p=outline.slice();
 if(T.ShapeUtils.area(p.map(q=>new T.Vector2(...q)))>0)p.reverse();
 return p.map(([x,z],i)=>{
  let [u,v]=p[(i+1)%p.length],length=Math.hypot(x-u,z-v);
  let wall=setAxis(s,(x+u)/2,(z+v)/2,Math.atan2(v-z,u-x));
  wall.w=length;
  return wall
 }).sort((a,b)=>b.w-a.w)
}
function waterfrontHall(s){
 const white=0xe9e8de,gray=0xb7c2c5,blue=0xa6c6d4,shade=0xa2a7a6;
 const b=s.b,p=outline(s),edges=hallSides(s,p),pioneer=b.unit.startsWith('18');
 const stilt=5.18,h=b.h,dy=(h-stilt)/6;
 const corner=0xecefe9;
 const L=b.unit==='17D'?[1,-3]:b.unit==='18C'?[.3,.2]:[0,0];
 s.block(...L,7.2,6.8,-6,stilt+6.14,1,0xd3dcda,gray,6);
 walkPlate(s,p,stilt-.45,stilt,white,white,0xd3d1c6,false);
 s.mass(p,stilt,h-stilt,6,pioneer?0xe8edee:0xecf0e7,shade,2);
 for(let u of edges){
  const w=u.w;
  u.box(0,h,.14,w+.19,.33,.64,white);
  if(w<4.81)continue;
  const spans=Math.ceil(w/5.93);
  for(let j=0;j<spans;j++){
   let x=w*((j+.5)/spans-.5);
   let base=height(...u.pt(x,-.72))-s.base-.38;
   if(j%2===0||j===spans-1){
    u.box(x,(base+stilt)/2,-.72,.62,stilt-base,.76,corner);
    u.box(x,stilt-.57,-1.71,.72,.54,3.72,white)
   }
   u.box(x,(h+stilt)*.5,.097,.38,h-stilt,.27,white);
   for(let i of [-1,1])u.box(x+i*.26,(h+stilt)*.5,.39,.071,h-stilt,.49,corner)
  }
  for(let i=0;i<6;i++){
   const y=stilt+i*dy;
   u.box(0,y+.26,.13,w,.54,.315,0xdaddd7);
   for(let j=0;j<4;j++){
    u.box(0,y+.13+j*.224,.561,w,.097,.157,j%2?white:gray)
   }
   u.box(0,y+dy-.113,.24,w,.187,.5,white);
   if(i===0)u.box(0,y+1.67,.086,w,.137,.215,blue)
  }
  u.box(0,h-.062,.84,w+.37,.195,1.55,white);
  for(let i of [-1,1])u.box(i*(w/2-.147),(h+stilt)*.5,.26,.24,h-stilt,.55,white)
 }
 // Lobby signs face the street or the interior garden, leaving the end bays open.
 const sign=edges.filter(u=>u.w>12).sort((a,b)=>{
  const z=b=>b.pt(0,3.4)[1];
  return (s.z>265?-1:1)*(z(a)-z(b))
 })[0];
 if(sign){
  const xz=sign.pt(0,-3.04),g=height(...xz)-sign.base;
  const pond=D.areas.some(a=>a[0]==='water'&&inside(...xz,a[1]));
  if(!pond){
   const id=sign.b.unit,accent=pioneer?0x599269:0x3a879a;
   sign.box(-3.45,(g+4.64)*.5,-2.34,1.81,4.78-g,.52,accent);
   sign.sign(id,-3.46,3.08,-2.035,1.57,1.13);
   sign.box(0,3.57,.78,6.3,.34,3.39,gray);
   if(id.endsWith('B')){
    sign.box(0,3.99,2.413,6.31,.81,.143,0x52605f);
    sign.sign(pioneer?'PIONEER HALL':'CRESCENT HALL',0,4.01,2.53,6.1,.77);
    for(let x of [-2.76,2.76])sign.post(x,(g+3.62)*.5,1.71,.142,3.97-g,white)
   }
  }
 }
 s.block(L[0],L[1],5.12,4.41,h,.98,0,white,shade);
 for(let u of edges.slice(0,3)){
  let [x,z]=u.pt(0,-4.15);
  if(inside(x,z,b.p))roofUnit(u,0,-4.15,h+.063,3.09)
 }
}
function residencePaving(ctx){
 const fill=(p,col)=>poly(ctx,[p],col,null,0);
 fill([[502,-644],[576,-666],[626,-631],[624,-606],[649,-581],[611,-550],[524,-572],[498,-585]],'#d4cfc1');
 fill([[91,-665],[117,-691],[156,-705],[182,-716],[200,-746],[240,-763],[254,-735],[228,-706],[199,-661],[135,-642],[115,-628]],'#d7d1be');
 for(let i=0;i<15;i++){
  const t=i*.8,x=515+i*7.6,z=-594+Math.cos(t)*5.5;
  road(ctx,[[x,z-18],[x,z+14]],.44,'#b8b8ab');
  if(i%2!==0)continue;
  for(let k of [-1,1]){
   const a=z+k*8.9;
   fill(rectangle(x+1.7,a,4.5,4.65),'#8caa5b')
  }
 }
 for(let i=0;i<6;i++){
  const x=125+i*10.42,z=-658-i*4.85;
  fill(rectangle(x,z,5.2,5.32),'#809c5d')
 }
}
function skyCourt(u,h){
 const deck=setAxis(u,0,-4.32),white=0xe4e7df,steel=0x818c91;
 const w=Math.min(16.6,u.w-2.62);
 if(w<6.4)return;
 walkPlate(deck,rectangle(0,0,w,7.24),h-.15,h+.14,white,0xe8dbc2,0xb9bdbb,true);
 for(let k of [-1,1]){
  planter(deck,0,h+.14,k*2.94,w-.74,1.12,.73,white,k>0?0x789744:0x49743e,33);
  for(let i of [-1,1]){
   deck.box(k*w*.46,h+1.83,i*2.88,.24,3.46,.28,white);
   deck.box(k*w*.46,h+3.43,0,.34,.45,6.52,white)
  }
  deck.box(0,h+3.47,k*2.87,w,.31,.28,white);
  deck.box(0,h+.63,k*2.03,w*.67,.136,.61,0x98704a);
  for(let i of [-1,0,1])deck.box(i*w*.29,h+.367,k*2.03,.21,.45,.56,steel)
 }
 for(let i=0;i<17;i++)deck.box(w*(i/17-.46),h+3.59,0,.178,.142,6.4,steel);

}
function hillResidence(s){
 const b=s.b,h=b.h,upper=b.l-1,lo=4.23;
 const p=outline(s),north=!!b.unit;
 const white=0xeaf0f1,slat=0x888d91,stone=0xcacdd0,gray=0x586168;
 let ring=p;
 if(b.id===508384949){
  // A low appendage is linked at the back of Block 20B by a narrow neck.
  ring=p.slice(23);
  const ann=p.slice(0,23);
  s.mass(ann,-6,13.1,3,0xdef0ef,stone,4);
  s.cap(ann,7.13,gray);
  deckSlab(s,2.53,6.21,1.75,13.9,5.06,.41,stone);
  for(let i of [-1,1])balustrade(s,[[2.537+i*.79,-.51],[2.537+i*.79,12.98]],5.06,1.14,gray,true)
 }
 const edges=hallSides(s,ring),heightStep=(h-lo)/upper;
 const paint=north?0xecf0f3:0xdbdfde,accent=({19:0x477892,20:0xc4923b,21:0x588572}[b.unit?.slice(0,2)])||[0x9674a2,0x6498b6,0x78528d][Math.abs(b.id)%3];
 s.mass(ring,-16.73,16.8,0,0xa2a5a6,stone);
 s.mass(ring,.07,lo-.07,1,0xb4cdd2,white,2);
 s.mass(ring,lo,h-lo,upper,paint,0xb7bcbf,north?0:4);
 for(let k=0;k<edges.length;k++){
  const u=edges[k],w=u.w;
  u.box(0,h+.18,.015,w+.07,.46,.38,white);
  if(w<2.83)continue;
  u.box(0,lo-.16,.27,w,.71,.77,white);
  if(w<=7.41){
   if(k%3===1&&w>3.8){
    u.box(0,(h+lo)*.5,.17,w*.68,h-lo,.56,gray);
    for(let i=0;i<upper*4;i++)u.box(0,lo+.23+i*heightStep*.25,.456,w*.68,.106,.22,slat)
   }
   continue
  }
  const n=Math.max(2,Math.round(w/(north?3.4:4.89)));
  for(let i=0;i<=n;i++){
   const x=(i/n-.5)*w;
   u.box(x,(h+lo)*.5,.329,north?.226:.162,h-lo,.764,i===0||i===n?stone:white);
   if(i%2===0){
    let g=Math.min(-.31,height(...u.pt(x,.57))-s.base-.31);
    u.box(x,(lo+g)*.5,.543,.57,lo-g,.71,white)
   }
  }
  for(let j=0;j<upper;j++){
   const y=lo+heightStep*j;
   u.box(0,y+.254,.23,w,.537,.59,white);
   u.box(0,y+.63,.52,w,.124,.242,stone);
   if(!north){
    u.box(0,y+.82,.36,w,.29,.26,white);
    u.box(0,y+.945,.61,w,.066,.094,0xefeee5)
   }
  }
  if(k===0||k===2){
   const v=w*.5-1.12;
   u.box(v,(h+lo)*.5,.624,1.81,h-lo,.73,gray);
   for(let j=0;j<upper;j++)u.box(v,lo+(j+.5)*heightStep,1.02,1.71,heightStep-.31,.28,j%3===1?accent:0x9faab2);
   u.box(v,h+.47,.51,2.57,1.22,1.42,slat)
  }
 }
 // Choose a public face toward the shared court rather than the outer ring.
 let ranked=edges.filter(e=>e.w>=10.47).map(u=>{
  let [a,z]=u.pt(0,3.78),[x,v]=u.pt(0,0);
  const tx=north?558:168,tz=north?-595:-679;
  const score=Math.hypot(x-tx,v-tz)-Math.hypot(a-tx,z-tz)-Math.abs(height(a,z)-s.base)*.72;
  return {u,score}
 }).sort((a,b)=>b.score-a.score);
 const u=ranked[0]?.u||edges[0],c=height(...u.pt(0,4.18))-s.base;
 const threshold=Math.min(1.26,Math.max(.09,c+.22)),rad=Math.min(4.81,u.w*.36);
 deckSlab(u,0,2.35,2*rad,4.63,threshold,Math.max(1.14,threshold-c+1.96),0xd7d7cf);
 u.stairs(0,4.79,2*rad,threshold,Math.max(3,Math.ceil((threshold-c)/.17)),.33);
 lobby(u,-.53,.14,threshold,5.01,2,gray,0x497177,Math.min(3.46,3.81-threshold));
 u.box(.11,3.83,2.31,rad*2.13,.35,4.65,white);
 u.box(0,4.55,4.49,2*rad,1.21,.32,0x3c505f);
 u.sign((b.unit?b.hall+'  '+b.unit:' '+b.hall).toUpperCase(),0,4.55,4.71,2*rad-.3,1.15);
 for(let j of [-1,1]){
  u.box(j*(rad-.42),2.22,4.13,.37,4.4,.42,white);
  u.box(j*(rad-.42),2.57,4.355,.35,1.96,.065,accent)
 }
 const garden=edges.find(v=>v.w>14.14&&[-1,1].every(j=>inside(...v.pt(j*5.5,-7.6),b.p)));
 if(garden)skyCourt(garden,h);
 for(let v of edges.slice(1,4)){
  if(v===garden||v.w<9.7||!inside(...v.pt(0,-3.54),b.p))continue;
  v.block(0,-3.54,5.27,3.84,h-.23,1.8,0,gray,stone);
  roofUnit(v,0,-3.54,h+1.7)
 }
}
