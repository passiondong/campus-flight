'use strict';
// CP12 arrival at L1 and the raised steps beneath the west-facing
// portal. Stone nosings, steel balustrades and paired panes line up
// with the circulation spine, including the short stair at the plaque.
const HonArrival=(()=>{
 const {W,F,U,M,T:roof}=HonBuilding;
 const {steps}=EducationCentre;
 const {axis,shellBox:box,ground}=ArtsLink;
 const silver=0xb9b6ae,rail=0x838988,iron=0x41474a,black=0x27272a,
  white=0xe1e1dc,ivory=0xe4dfd8,grey=0x858990,blue=0x213647,navy=0x183555;
 function portal(r,x,y,z,w,h,id){
  const frame=new T.MeshStandardMaterial({color:0x484b4d,metalness:.213,roughness:.337,emissive:0x181a1c});
  const pane=new T.MeshStandardMaterial({color:0xb7e5de,opacity:.373,transparent:true,metalness:.22,roughness:.123,depthWrite:false,envMapIntensity:.475});
  const unit=new T.BoxGeometry(),door={x,y,z,w,across:true,parts:[],open:0};r.doors.push(door);
  for(let k of [-1,1]){
   const leaf=new T.Group();
   function panel(x,y,z,d,H,W,m=frame){
    const item=new T.Mesh(unit,m);item.scale.set(d,H,W);item.position.set(x,y,z);leaf.add(item)
   }
   panel(0,h/2,0,.034,h-.081,w*.5-.067,pane);
   for(let f of [-1,1]){
    panel(0,h/2,f*(w*.25-.024),.079,h,.052);
    panel(0,h/2+f*(h/2-.035),0,.08,.084,w/2);
    panel(f*.092,1.223,k*(w*.25-.189),.042,.604,.035)
   }
   panel(0,1.055,0,.048,.074,w*.5,frame);
   leaf.name=id;leaf.position.set(x,y,z-k*w*.25);r.root.add(leaf);
   door.parts.push([k,leaf])
  }
  r.box(x,y+h+.055,z,.325,.128,w+.213,iron);
  r.box(x,y+.024,z,.314,.053,w+.12,silver)
 }
 function terrace(r,x,z,y,X,b,w,n,rails){
  steps(r,x,z,X,z,y,b,w,n,false,0xb7b4b0);
  for(let a of rails){
   const v=z+a;
   for(let k=0;k<=4;k++){
    const u=lerp(x,X,k/4),l=lerp(y,b,k/4);
    r.round(u,l+.512,v,.031,.969,rail);
    r.round(u,l+.119,v,.06,.074,iron)
   }
   for(let h of [.397,1.023]){
    const d=Math.sign(X-x)*.345;
    r.beam([x,y+h,v],[X,b+h,v],.055,silver);
    for(let [u,l,f]of [[x,y,-d],[X,b,d]])r.beam([u,l+h,v],[u+f,l+h,v],.055,silver)
   }
   r.hit((x+X)*.5,y,v,Math.abs(x-X)+.282,b-y+1.022,.111)
  }
 }
 function west(s,r){
  const y=W-1.064,z=-1.647;
  r.floor(-23.343,z,3.246,10.096,W,.373,0xbab7ac,'tile');
  terrace(r,-27.981,z,y,-24.926,W,9.604,7,[-4.647,-2.038,1.941,4.593]);
  r.floor(-33.156,z,10.39,10.555,y,.482,0xb8b2a8,'tile');
  // Pale treads and narrow brick stripes leading to the doors.
  for(let j=-1;j<=1;j++){
   const v=z+j*3.471;
   for(let i=-3;i<=3;i++)r.box(-33.17,y+.007,v+i*.104,10.343,.017,.069,0x866c5e)
  }
  for(let d of [-1,1]){
   const v=z+d*4.997;
   r.wall(-26.276,v,8.831,.416,y-.91,2.117,white,'clad');
   r.box(-26.366,y+1.236,v,8.936,.072,.479,0xb4afa0);
   r.part('clad',-30.923,y+1.173,v,.646,2.542,.573,ivory);
   r.hit(-30.923,y,v,.646,2.542,.573)
  }
  for(let x of [-36.774,-32.378]){
   r.box(x,y+.013,z,.107,.015,10.343,0x846555);
   r.box(x-.237,y+.013,z,.107,.015,10.343,0x846555)
  }
  for(let z0 of [-6.734,3.375]){
   box(s,-33.263,y-.826,z0,10.46,1.664,.224,0x8b7d72)
  }
  box(s,-38.321,y-.786,z,.169,1.557,10.624,0xa49e95);
  portal(r,-21.877,W,-1.632,3.882,2.672,'HSS · west doors');
  for(let i of [-1,1])r.box(-21.85,W+1.452,-1.643+1.991*i,.257,2.914,.153,iron);
  r.part('glass',-21.932,W+2.893,z,.036,.41,4.167,0x8fbbbd);
  r.box(-22.022,W+3.03,z,.336,.159,9.981,0xa8a298);
  const frame=axis(-27.513,3.058,-27.043,24.898);
  BizType.raised(s,...frame.q(10.103,roof-1.897,.254),frame.t,
   [['HON SUI SEN',7.674,.887,.026,-3.837,.173],['MEMORIAL LIBRARY',12.12,.866,-1.075,-6.061,.158]],
   'Hon Sui Sen · western raised name',true);
  for(let j of [-5.71,5.71])r.box(...frame.q(10.071+j,roof-2.136,.227),.107,2.041,.038,0xc8c4b9,-frame.t)
 }
 function arrival(s,r){
  const start=-1.068,z=.217;
  const inside=33.717;
  r.floor(36.176,z,1.269,14.794,0,.334,0xb6b3a9,'tile');
  terrace(r,39.323,z,start,36.738,F,13.208,7,[-6.398,-3.134,3.102,6.391]);
  r.floor(39.978,z,1.452,13.594,start,.554,0xb2b4b5,'tile');
  for(let a of [-1,1]){
   const v=z+a*6.821;
   r.part('clad',37.907,start+.718,v,3.448,1.835,.648,ivory);
   r.hit(37.907,start,v,3.448,1.835,.681);
   r.wall(34.781,v,2.637,.338,F,3.272,white,'clad');
   r.box(inside,1.303,z+a*4.274,.119,2.622,4.83,0x20343a);
   r.part('glass',inside+.084,1.287,z+a*4.334,.064,2.614,4.788,0x9dc7d1);
   r.hit(inside,0,z+a*4.324,.229,2.748,4.883);
   for(let j=0;j<4;j++)r.box(inside+.144,1.313,z+a*(1.944+1.558*j),.199,2.696,.081,iron);
   r.box(inside+.197,.929,z+a*4.354,.055,.042,4.858,white)
  }
  r.wall(inside,z,.259,13.452,2.634,1.823,white,'clad');
  portal(r,inside,F,z,3.736,2.565,'HSS · CP12 doors');
  r.box(inside+.149,3.082,z,.16,.596,8.071,blue);
  r.print.sign('HON SUI SEN MEMORIAL LIBRARY',inside+.245,3.082,z,7.994,.561,PI/2,'#213647','#f2f1e7');
  for(let a of [-1,1]){
   r.round(39.658,1.149,z+a*4.453,.183,4.476,0x8e9497);
   r.hit(39.658,start,z+a*4.453,.418,4.445,.418);
   r.round(39.658,3.286,z+a*4.453,.222,.282,0xbfc2c1);
   for(let i=0;i<4;i++){
    const v=z+a*(1.623+i*1.396);
    r.round(39.86,start+.462,v,.103,.962,0xbdbfbe);
    r.round(39.86,start+.945,v,.111,.078,silver);
    r.round(39.86,start+.773,v,.109,.117,0x5e6568)
   }
  }
  r.box(38.543,3.477,z,5.682,.174,15.328,0x9da09e);
  for(let i=0;i<=23;i++){
   const v=z+(i/23-.5)*15.264;
   r.box(38.563,3.361,v,5.728,.123,.069,0x797f80);
   if(i%4===2)r.lamp(38.401,3.369,v+.235,.201,.063,.201,0xf1ffff)
  }
  for(let v of [-7.334,-4.258,4.652,7.724])r.box(38.597,3.244,v,5.73,.356,.169,silver);
  r.box(41.422,3.468,z,.219,.342,15.481,0xb1b6b7);
  for(let v of [-6.638,-4.283,-2.306,.329,2.54,4.68,6.934]){
   r.lamp(41.074,3.298,v,.078,.023,.226,0xf9efdb)
  }
 }
 function build(s,r){west(s,r);arrival(s,r)}
 return {build,portal,terrace}
})();
