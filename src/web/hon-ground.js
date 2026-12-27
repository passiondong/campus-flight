'use strict';
// The four stair volumes, screened plant rooms and shaded upper court
// step the library down to the grove below the west-facing name.
const HonGround=(()=>{
 const {F,M,U,W,R,T:roof}=HonBuilding;
 const {axis,ground,shellBox:box}=ArtsLink;
 const {steps}=EducationCentre;
 const white=0xe7e5dd,chalk=0xdfd8cc,ash=0xb4b2aa,iron=0x5d605e,leaf=0x4b7036,
  shadow=0x37423d,rail=0x757771,navy=0x263644,zinc=0x8f9398,turf=0x788c48;
 function solar(s,x,z,w,d,y=roof,turn=false){
  const span=turn?d:w,depth=turn?w:d,high=y+.059;
  const c=(u,v,h,l,b,q,col)=>box(s,x+(turn?v:u),h,z+(turn?u:v),turn?q:l,b,turn?l:q,col);
  c(0,0,high,span+.421,.117,depth+.421,0x817d73);
  const n=Math.round(span/1.13),m=Math.max(1,Math.round(depth/1.456));
  c(0,0,y+.238,span,.173,depth,0x223542);
  for(let i=0;i<=n;i++)c(-span/2+i*span/n,0,y+.339,.026,.064,depth+.043,i%9===0?0xbfc0ba:0x697580);
  for(let j=0;j<=m;j++)c(0,-depth/2+j*depth/m,y+.34,span+.055,.067,.033,0x949998);
  for(let j=0;j<=m;j++)c(0,-depth/2+j*depth/m,y+.183,span+.31,.053,.058,zinc)
 }
 function cap(s,r){
  for(let [x,z,w,d,h]of [[-15.618,-13.679,9.648,6.541,2.741],[-4.014,-13.182,5.508,5.733,2.349],
   [8.932,13.716,9.211,7.574,1.214],[-24.152,21.682,5.628,5.371,2.917],[32.443,6.921,7.17,5.782,2.264],
   [33.163,-7.352,4.538,4.092,1.61]]){
   r.part('clad',x,roof+h*.5,z,w,h,d,white);
   box(s,x,roof+h+.018,z,w+.184,.162,d+.181,ash);
   box(s,x,roof+h+.113,z,w-.376,.07,d-.369,0xc3c0b7);
   for(let k=0;k<6;k++)box(s,x+w*.5+.017,roof+h*.684+.091*k,z,.077,.048,d*.59,iron)
  }
  for(let data of [[1.231,-7.193,37.414,2.678],[4.721,-1.424,31.357,4.774],[4.773,5.487,31.19,4.814],
    [-12.896,13.663,23.385,5.874],[8.901,13.796,8.37,6.763,roof+1.181],[19.53,13.721,10.644,5.846],
    [.874,20.853,41.448,4.242],[26.392,-4.851,6.415,7.525,roof,true],[32.051,.429,5.622,4.81,roof,true],
    [-28.682,-15.292,3.493,11.562,roof,true],[-22.886,-16.02,3.79,10.978,roof,true],
    [-15.55,-13.641,8.841,5.728,roof+2.821],[.414,-30.579,13.206,4.924]]){
   solar(s,...data)
  }
  box(s,-17.036,roof+.138,-.54,10.69,.303,11.432,0x708289);
  for(let i=-4;i<=4;i++)box(s,-17.051+i*1.313,roof+.361,-.53,.094,.174,11.522,0x989791);
  for(let k=-2;k<=2;k++)box(s,-17.087,roof+.36,-.542+k*2.821,10.678,.196,.079,zinc);
  for(let x of [23.817,26.126])for(let z of [2.367,4.677,6.988]){
   box(s,x,roof+.176,z,2.03,.337,2.052,iron);
   box(s,x,roof+.622,z,1.841,.766,1.863,white);
   for(let j=0;j<5;j++)box(s,x,roof+.494+j*.083,z,1.889,.038,1.889,ash);
   s.f.post(...s.v(x,roof+1.045,z),.681,.098,0x363c3c);
   s.f.post(...s.v(x,roof+1.108,z),.198,.062,ash)
  }
 }
 function approach(s,r,n){
  const x0=-47.789,x1=-38.28,z=-2.115,w=4.398,lo=1.338,hi=W-1.064;
  const len=x1-x0,k=(hi-lo)/len;
  r.part('tile',(x0+x1)*.5,(lo+hi)*.5-.131,z,Math.hypot(len,hi-lo)+.064,.265,w,0xbcb5ab,0,0,Math.atan(k));
  for(let i=0;i<8;i++){
   const x=x0+(i+.5)*len/8,y=lo+(i+.5)*(hi-lo)/8;
   r.hit(x,y-.436,z,len/8+.01,.521,w,(p,q)=>s.base+lo+clamp(HonBuilding.uv(p,q)[0]-x0,0,len)*k)
  }
  for(let d of [-1,1]){
   const v=z+d*(w/2-.076);
   for(let h of [-.146,.554,1.043])r.beam([x0,lo+h,v],[x1,hi+h,v],h<0?.328:.062,h<0?chalk:rail);
   for(let i=0;i<=7;i++)r.round(x0+len*i/7,lo+(hi-lo)*i/7+.473,v,.031,1.092,rail);
   r.hit((x0+x1)*.5,lo,v,len,1.893,.083);
   const a=z+d*(w/2+.811);
   for(let i=0;i<15;i++){
    const x=x0+len*i/14,y=ground(s,x,a);
    n.shrub(x,y+.38,a,.719,.586,.615,i%2?0x576e41:0x777f3f,i*.516)
   }
  }
  for(let [p,q]of [[-6.82,-4.194],[.077,3.512]])ArtsLink.fence(s,r,[-38.241,p],[-38.241,q],hi);
  const L=.673;
  steps(r,-34.884,9.483,-34.884,3.497,L,hi,3.572,10,true,0xc3b5a2);
  // Three raised beds under the large cantilever. A lower turf strip
  // carries the globe lights seen in archive pictures of the library.
  const boxes=[
   [-30.378,9.283,5.632,11.33],[-38.883,9.242,4.565,11.232],[-34.201,20.643,13.952,4.385]
  ];
  r.floor(-34.24,13.503,13.935,19.616,L,.336,0x8a9b54);
  r.floor(-34.93,12.289,3.378,5.716,L+.014,.228,ash,'tile');
  r.floor(-34.151,16.641,13.788,2.477,L+.012,.168,0xb7b2a9,'tile');
  for(let [x,v,a,b]of boxes){
   r.part('clad',x,L-.135,v,a,.761,b,white);
   r.box(x,L+.252,v,a-.459,.124,b-.426,turf);
   r.hit(x,L-.1,v,a,.485,b,true);
   const l=x-a*.5+.482,h=x+a*.5-.481;
   for(let d of [-1,1]){
    for(let u=l;u<h+.054;u+=.698){
     const t=v+d*(b*.5-.503);
     n.shrub(u,L+.544,t,.562,.384,.464,(u*153)%1<-.36?0x546c21:0x527036,u);
     if(d===1&&x> -35)n.shrub(u+.127,L+.821,t-.378,.462,.411,.486,r.rand()>.6?0xb74476:0xaa4e60,u*.78)
    }
    for(let i=v-b*.5+.514;i<v+b*.5-.419;i+=.694)n.shrub(d<0?l:h,L+.577,i,.46,.36,.577,r.rand()<.49?0x4e7634:0x789636,i)
   }
  }
  for(let [x,v,a,b]of [[-41.124,13.408,.298,19.822],[-34.408,23.265,13.824,.263],[-35.014,4.057,11.91,.314]]){
   r.part('clad',x,L-2.836,v,a,5.772,b,ash);
   r.hit(x,L-5.593,v,a,5.641,b)
  }
  for(let [x,v]of [[-38.633,4.534],[-37.833,12.988],[-37.999,19.44],[-30.473,18.647]]){
   r.round(x,L+1.868,v,.064,3.446,rail);
   r.round(x,L+.541,v,.152,.921,iron);
   r.part('soft',x,L+3.616,v,.274,.294,.273,0xffe9b7);
   for(let k of [-1,1]){
    const q=v+k*.488;
    r.beam([x,L+2.501,v],[x,L+2.955,q],.054,rail);
    r.part('soft',x,L+3.105,q,.209,.222,.209,0xffe6af)
   }
  }
  const center=[[-32.286,8.487,7.541,3.174,1,L+.231],[-37.698,20.986,6.867,3.813,-1,L+.275],
    [-45.885,-16.624,13.074,8.664,1],[-37.652,-12.537,10.787,3.573,-1],
    [-48.872,5.729,7.412,4.137,1],[35.392,18.661,9.153,2.851,-1],[.089,32.128,12.864,4.253,1]];
  RainTree.stand(s,center.map(([x,z,h,w,v,y])=>[x,z,h,w,v,y??ground(s,x,z),r.rand()*tau]));
  for(let [x,z,h,c,d]of [[-39.762,4.141,13.67,4.168,L+.278],[-39.755,18.711,12.771,4.835,L+.322],
   [-30.013,12.873,4.117,1.656,L+.327],[-31.98,13.636,4.952,2.267,L+.369],[-31.357,21.516,10.282,2.794,L+.284],
   [-32.52,-24.111,10.459,3.589],[35.41,11.89,7.46,2.556]])n.palm(x,d??ground(s,x,z),z,h,c)
 }
 function east(s,r,n){
  for(let d of [-1,1]){
   const z=.215+d*7.147;
   r.part('clad',38.14,-.521,z,3.321,1.297,1.16,white);
   r.box(38.167,.144,z,3.068,.081,.879,shadow);
   for(let k=0;k<8;k++)n.shrub(36.722+k*.389,.452+r.rand()*.12,z,.415,.561,.419,k%2?0x556632:0x476444,k*3);
   r.round(40.093,1.052,z,.055,4.621,iron);
   r.box(40.132,.936,z,.141,1.17,.826,navy);
   r.print.sign(d<0?'HSSML':'HSS',40.231,.933,z,.815,1.131,PI/2,'#173149','#f2f4ea',d<0?'LIBRARY':'LIFT')
  }
  for(let i=0;i<15;i++){
   const x=31.911+.133*i,z=11.661+.49*i,t=ground(s,x,z);
   n.shrub(x,t+.471,z,.675,.562,.618,i%3===1?0x5e8632:0x415a2c,.414)
  }
 }
 function build(s,r){
  const n=courtNursery(s);
  cap(s,r);approach(s,r,n);east(s,r,n);n.bind(183)
 }
 return {build,solar}
})();
