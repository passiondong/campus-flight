'use strict';
// Walks around the Academic Green. Coordinates here follow the MD1 loop,
// so the turn out of the hall and the welcome arch meet the same footpaths.
const FrontierLawn=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,L,H,Y,local}=Frontier;
 const {pt,baseSite}=FrontierBridge;
 const {mark}=MedApproach;
 const edge=[[-57.133,-73.263],[-50.329,-80.513],[-34.334,-95.044],[-27.581,-97.411],[-13.448,-102.481],[-8.689,-104.078],[-7.023,-105.43],[-5.633,-108.235]];
 const sun=[[-31.858,-95.663],[-23.716,-98.487],[-14.856,-101.608],[-8.089,-102.336],[-7.829,-71.573],[-15.878,-71.462],[-26.263,-71.694],[-31.744,-69.918],[-36.718,-67.322],[-41.677,-73.329],[-46.821,-79.991]];
 function ground(c){
  c.save();c.translate(Tahir.X,Tahir.Z);c.rotate(Tahir.A);
  const g=c.createLinearGradient(-36,-94,-13,-63);g.addColorStop(0,'#83aa50');g.addColorStop(.51,'#8da857');g.addColorStop(1,'#7e9e4e');
  poly(c,[[[-56.863,-79.726],[-32.843,-100.647],[-4.031,-109.665],[.96,-122.836],[.441,-67.928],[-31.049,-64.44],[-55.691,-76.332]]],g);
  c.save();poly(c,[sun],g);c.clip();
  for(let j=0;j<17;j+=2){
   c.fillStyle='#b5bd6521';c.fillRect(-54+3.18*j,-111,3.167,55)
  }
  c.restore();
  const path=[[-56.864,-75.027],[-90.381,-65.881],[-97.711,-66.054],[-114.709,-79.366],[-96.212,-82.071],[-60.828,-83.641]];
  poly(c,[path],'#92a468');
  c.restore()
 }
 function paving(s,r){
  const a=baseSite(s),grade=(x,z)=>height(...a.pt(x,z))-Y;
  const h=(x,z)=>grade(x,z)+.082;
  // Use a shallow transition where the entire tiled arcade is carried on
  // the canteen slab. Blend down to the terrain at the free pavement edge.
  const base=(x,z)=>{
   const [u,v]=local(x,z);
   const spill=Math.max(v-10.183-.474*clamp(u-18.086,0,27),x+5.591);
   const west=Math.max(z+74.282,-110.491-x,x+58.447);
   let d=Math.min(spill,west);
   if(x> -6.012&&z< -85)d=T.MathUtils.smoothstep(z,-123.001,-106.331)*4.501;
   return lerp(.004,h(x,z),T.MathUtils.smoothstep(d,.061,4.45))
  };
  const sidewalk=PavingRibbon.road(a,true,base,Tahir.uv,'Science · Academic Green');
  const front=sidewalk.path(edge,3.644,0xf1eeee);
  const strip=(ps,color,w,surface=.013)=>{
   for(let i=1;i<ps.length;i++)mark(a,...ps[i-1],...ps[i],w,surface,color,base)
  };
  strip(front.slice(1).map(p=>p[0]),0xb8b7b1,.163,.018);
  strip(front.slice(1).map(p=>p[1]),0xcead42,.067,.018);
  const west=[[-111.361,-72.882],[-92.275,-72.896],[-76.196,-72.948],[-62.793,-72.979],[-60.855,-74.826],[-58.405,-75.74],[-55.377,-77.161],[-52.458,-81.071]];
  sidewalk.path(west,3.817,0xdddde1);
  sidewalk.path([[-91.728,-66.618],[-60.198,-66.561],[-57.023,-73.169]],3.128,0xf3f3f0,(x,z)=>base(x,z)+.009);
  for(let u of [-100.727,-86.887,-76.289,-61.289])
   sidewalk.path([[u,-74.533],[u,-67.144]],2.558,0xe8e8ee,(x,z)=>base(x,z)+.019);
  sidewalk.path([[-3.496,-123.135],[-3.428,-110.355],[-3.398,-97.633],[-3.465,-87.213],[-3.364,-66.917]],4.835,0xc4c6c4,(x,z)=>base(x,z)+.012);
  sidewalk.path([[-5.557,-107.582],[-3.614,-108.081]],3.235,0xf8f6f1,(x,z)=>base(x,z)+.037);
  const gate=[[-4.726,-64.528,3.527],[-18.021,-64.711,3.832],[-29.66,-64.814,3.793],[-36.062,-63.39,3.66]];
  sidewalk.path(gate,3.588,0xecebed,(x,z)=>h(x,z)+.041);
  sidewalk.path([[-17.157,-64.668],[-17.311,-51.932],[-16.798,-40.919],[-13.094,-34.267],[-13.054,-25.196]],2.479,0xf4f4f2,(x,z)=>h(x,z)+.008);
  sidewalk.finish();
  for(let i=0;i<5;i++){
   let z=-89.515+i*5.288;
   support(a,-7.32,grade(-7.32,z)+.286,z,.073,.716,5.251,0x486334)
  }
  function post(x,z,y){
   a.post(x,y+.351,z,.051,.722,0x4a4c4d);
   a.post(x,y+.712,z,.074,.132,ink);
   r.lamp(...pt(x,z,y+.701),.114,.088,.116,0xffe5ae)
  }
  for(let i=0;i<3;i++){
   const p=front[i+1][0],q=front[i+2][0],count=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/4.287);
   for(let k=0;k<count;k++){
    let x=lerp(p[0],q[0],k/count),z=lerp(p[1],q[1],k/count);
    post(x,z,base(x,z))
   }
  }
  for(let x of [-29.442,-24.99,-20.615,-16.267,-11.685])post(x,-66.922,h(x,-66.922));
  for(let z of [-93.631,-84.021,-74.622])post(-6.929,z,grade(-6.929,z));
  return {a,grade}
 }
 function build(s,r){
  const {a,grade}=paving(s,r),garden=new GardenKit();
  const trees=[[-10.745,-74.451,4.318,1.723,-1],[-11.442,-87.896,5.197,2.229,-1],[-12.879,-96.261,4.132,1.613,-1],[-19.433,-73.327,4.114,1.766,-1],[-30.926,-74.741,4.624,1.792,-1],[-26.669,-90.213,4.12,1.084,-1],[-38.711,-83.955,3.599,1.763,-1]];
  RainTree.stand(a,trees.map(([x,z,h,w,k],j)=>[x,z,h,w,k,grade(x,z),j*1.651+.33]));
  for(let [x,z]of trees){
   const y=grade(x,z);
   a.post(x,y+.008,z,.807,.052,0x765739);
   for(let d of [-1,1]){
    const p=[x+.46*d,z];
    support(a,p[0],y+.761,p[1],.054,1.522,.055,0x916341);
    r.beam(pt(...p,y+1.363),pt(x,z,y+1.272),.046,0x584c34)
   }
  }
  for(let [x,z,w,d,h]of [[-8.024,-89.384,1.965,27.119,.722],[-8.248,-73.11,1.548,4.661,.694],[-19.428,-68.056,18.129,1.026,.565],[-33.757,-67.579,5.332,1.572,.537],[-69.94,-69.532,8.454,1.773,.667],[-81.614,-69.529,7.387,1.758,.497],[-95.041,-69.264,6.549,1.789,.694]]){
   garden.bed(a,x,z,w,d,h,'hedge',[0x445e30,0x577739,0x709141],.076);
   if(w>d)garden.bed(a,x,z-.415*d,w,.471,.32,'sedge',[0x97a75a,0x677f34],.046)
  }
  garden.build();
  for(let [x,z]of [[-34.742,-89.388],[-28.233,-91.531],[-21.763,-93.915],[-15.307,-96.639]]){
   let y=grade(x,z);
   support(a,x,y+.037,z,.854,.078,.774,0xa9a289);
   support(a,x,y+.075,z,.626,.032,.533,0x817c62)
  }
 }
 return {build,ground}
})();
