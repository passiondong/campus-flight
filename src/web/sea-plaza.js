'use strict';
// The wood screen, open cycle room, red & white seats, fan and valley
// bridge are based on the School of Computing's B3 panorama. The bay
// widths and garden levels interpolate between this and the map.
const SeaPlaza=(()=>{
 const {ground,shellBox:box,axis}=ArtsLink;
 const ivory=0xe6e5d9,stone=0xb6b8b1,grey=0x999ea1,zinc=0x797f81,iron=0x343c43,brick=0xa43820,white=0xf2f5ef;
 const H=.696,X=45.188,Z=-11.838;
 function apron(s,r){
  r.floor(46.757,-12.615,9.575,29.732,H,.431,0xb6b5a9,'stone');
  // A broad shallow apron merges into the continuous valley footway.
  const v=36.198,u=42.008;
  for(let j=0;j<15;j++){
   let a=-27.481+1.982*j,b=a+1.982;
   const y=ground(s,v,(a+b)*.5)+.064;
   const len=u-v,slope=H-y;
   r.part('stone',(v+u)*.5,(y+H)*.5-.102,(a+b)/2,Math.hypot(len,slope)+.047,.211,1.987,0xb5b5aa,0,0,Math.atan2(slope,len));
   for(let k=0;k<5;k++){
    const l=v+len*k/5,h=l+len/5;
    const p=[[l,a],[h,a],[h,b],[l,b]].map(pt=>s.pt(...pt));
    addShape(p,s.base+y+slope*k/5-.34,s.base+y+slope*(k+1)/5,(x,z)=>
     s.base+y+slope*clamp(((x-s.x)*s.c+(z-s.z)*s.s-v)/len,0,1))
   }
  }
  // Recess the upper block over a two-storey colonnade.
  s.block(48.227,-12.71,6.816,29.942,5.417,2.592,1,0x92aab3,0x8c8881,2);
  r.wall(51.346,-12.738,.329,29.883,H,5.011,0xc6c5bc);
  for(let z of [-27.583,2.152]){
   r.wall(48.098,z,6.715,.246,H,5.608,stone);
   r.box(47.872,H+1.114,z-.137*Math.sign(z),6.293,.04,.05,grey)
  }
  r.part('soffit',44.18,H+4.851,-12.68,14.742,.271,30.119,0xdedfd6);
  for(let i=0;i<4;i++){
   let z=-24.676+i*8.269;
   s.post(39.211,3.493,z,.376,7.638,0x9ea4a0);
   for(let dx of [-1,1]){
    r.box(39.211+.371*dx,H+2.718,z,.182,.165,.32,0x42484c);
    r.lamp(39.211+.443*dx,H+2.694,z,.048,.162,.213,0xfaf2d8)
   }
   r.lamp(41.418,H+4.691,z,.179,.051,.164,0xfffaf1)
  }
  // Ceiling fans keep turning as the viewer walks through the plaza.
  const fans=[],hub=new T.BoxGeometry(.137,.028,3.744),m=new T.MeshLambertMaterial({color:0xa6acaa});
  for(let z of [-19.577,-5.463]){
   const x=41.49,y=H+3.838;
   r.round(x,y+.483,z,.048,1.012,zinc);
   r.round(x,y+.114,z,.202,.244,grey);r.round(x,y-.061,z,.138,.093,iron);
   let o=new T.Group();r.root.add(o);o.position.set(x,y,z);
   for(let i=0;i<3;i++){
    let b=new T.Mesh(hub,m);b.rotation.y=i*PI/3;o.add(b)
   }
   fans.push(o)
  }
  r.plazaFrame=(dt,p)=>{
   const near=p.x>12&&p.x<60&&p.z> -47&&p.z<21&&p.y<6.591;
   for(let fan of fans){fan.visible=near;if(near)fan.rotation.y+=dt*1.618}
  }
 }
 function cycleRoom(s,r){
  const a=Z-1.23,b=Z+1.23;
  // The slats widen above the garage and frame the bright portal.
  for(let i=0;i<=164;i++){
   const z=-27.514+i*.18,entry=z>a&&z<b,window=z> -19.76&&z< -4.171;
   const base=H+(entry?2.689:0);
   r.wood(X,(base+H+4.771)/2,z,.193,H+4.771-base,.067,[0xac6d3f,0x8f5a3a,0x9d6949,0xb47d50][i%4]);
   if(!window)r.box(X+.119,H+2.331,z,.078,4.695,.186,0x513523)
  }
  for(let [lo,hi]of [[-27.589,a],[b,2.191]]){
   r.hit(X,H,(lo+hi)/2,.194,4.645,hi-lo);
   for(let y of [.116,1.479,2.617])r.wood(X+.089,H+y,(lo+hi)/2,.149,.063,hi-lo,0x764d32)
  }
  r.wood(X-.051,H+2.691,Z,.267,.089,16.318,0x6e4228);
  r.wood(X+.21,H+3.048,Z,.081,.393,15.738,0x563926);
  for(let z of [a,b])r.wood(X-.034,H+1.322,z,.176,2.715,.121,0x78482e);
  r.buttonSign('B3   /   BICYCLE PARK','COM 3    ·    RESEARCH LINK',X-.124,H+1.624,b+.917,1.088,.654,-PI/2);
  r.box(48.136,H+3.116,-12.429,5.822,.331,29.457,0xc4c3b9);
  for(let i=0;i<7;i++){
   const z=-24.333+i*3.981;
   r.box(48.144,H+2.869,z,4.191,.114,.192,grey);
   r.lamp(48.144,H+2.795,z,4.146,.039,.121,0xfff9d9)
  }
  // Reuse the game's cycle geometry. Static rack geometry is culled
  // within this venue and only rendered at plaza level.
  if(!CycleWorks.frame)CycleWorks.kit();
  const places=[];
  for(let lo of [-22.97,-7.881]){
   for(let j=0;j<8;j++){
    const z=lo+j*.964,x=49.572;
    for(let k of [-1,1]){
     const u=x+.412*k;
     r.round(u,H+.388,z,.029,.773,iron)
    }
    r.beam([x-.427,H+.771,z],[x+.427,H+.771,z],.052,iron);
    if(j!==1&&j!==6)places.push([x,H+.019,z+.196,PI/2+.061*Math.sin(j*3.812),[0xafe0d9,0x828385,0xcce8ff,0x81adca,0xd88955][j%5]])
   }
   r.hit(49.555,H,lo+3.301,2.112,1.047,7.422)
  }
  const g=CycleWorks.frame.clone(),mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.27,roughness:.481});
  const bikes=new T.InstancedMesh(g,mat,places.length),o=new T.Object3D();
  for(let [i,[x,y,z,k,c]]of places.entries()){
   o.position.set(x,y,z);o.rotation.y=k;o.updateMatrix();
   bikes.setMatrixAt(i,o.matrix);bikes.setColorAt(i,new T.Color(c))
  }
  bikes.name='B3 · cycle parking';bikes.receiveShadow=true;r.root.add(bikes);
  const fan=r.plazaFrame;
  r.plazaFrame=(dt,p)=>{fan(dt,p);bikes.visible=p.x>26&&p.x<58&&p.z> -43&&p.z<15&&p.y<4.976};
  for(let i=0;i<15;i++)r.box(51.16,H+.919,-26.716+2.031*i,.018,.111,1.413,0x9e9c89)
 }
 function cafe(r){
  r.deck=H;
  for(let [j,z]of [-24.322,-18.916,-4.519,-.254].entries()){
   const x=43.442;
   r.round(x,H+.063,z,.24,.05,white);r.round(x,H+.382,z,.047,.646,ivory);
   r.round(x,H+.753,z,.493,.094,white);r.hit(x,H,z,.941,.81,.953);
   for(let k of [-1,1]){
    const v=z+.817*k,a=(k>0?0:PI)+k*.179,u=x-.179,c=(j+k+1)%3===0?brick:white;
    r.chair(u,v,a,c);r.hit(u,H,v,.49,.837,.478,false,a);
    r.part('back',u-.212*Math.sin(a),H+.711,v+.212*Math.cos(a),.884,.839,1,c,-a);
    if(j===1&&k===1){
     r.npcAt('seacycle',u,H,v,a,'walker','Tess','在自行车库前休息的同学','reading');
     Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.023,desk:'book',deskTop:.811,bookZ:.461});
     KentReading.openBook(r,x-.047,H+.806,z+.112,1)
    }else r.action(u,H,v,1.47,'在广场坐下',()=>Venues.sit(r.v(u,H+1.242,v),r.site.angle+a),.171,.119)
   }
   EducationCentre.cup(r,x+.249,H+.798,z-.151)
  }
  r.deck=8.63
 }
 function build(s,r){apron(s,r);cycleRoom(s,r);cafe(r)}
 return {build}
})();
