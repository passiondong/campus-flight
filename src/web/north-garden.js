'use strict';
// Sheltered routes to the dining room, street and both MPSHs. The two
// survey axes meet at a small angle across a rise of around 1.35 m.
const NorthGarden=(()=>{
 const {white,ivory,linen,clay,steel,walnut,oak,teal,coal,rail,steps,silver}=CollegeSouth;
 const {cap,rc,lower}=CollegeNorth;
 const {floor,wall,pier,garden,path,link,awning,tree}=CollegeGarden;
 function umbrella(r,x,y,z,k){
  r.part('disc',x,y+.041,z,.351,.076,.341,steel);
  r.part('rod',x,y+1.304,z,.037,2.621,.037,walnut);
  r.part('disc',x,y+.743,z,.688,.088,.688,0x775641);
  r.hit(x,y,z,1.199,.821,1.199);
  for(let j=0;j<8;j++){
   let t=j*PI*.25,u=x+1.112*Math.cos(t),v=z+1.112*Math.sin(t);
   r.beam([x,y+2.667,z],[x+1.728*Math.cos(t),y+2.354,z+1.728*Math.sin(t)],.026,ivory);
   if(j%2===0){
    const a=t-PI*.5;
    r.part('frSeat',u,y,v,1,1,1,0x594539,-a);
    r.hit(u,y,v,.443,.789,.437);
    r.action(u,y,v,.907,'坐在遮阳伞下',()=>Venues.sit(r.v(u,y+1.234,v),r.site.angle+a,true),.161,.316)
   }
  }
  r.part('dish',x,y+2.358,z,1.739,.359,1.739,k,0,PI);
  r.part('disc',x,y+2.306,z,1.758,.105,1.758,k);
  r.part('soft',x,y+2.721,z,.084,.088,.079,ivory)
 }
 function captTerrace(r,p){
  const {d,y,left}=p;
  // West stair landing opens out into a colonnade with red parasols.
  floor(r,-26.942,-.274,d+6.397,21.758,y-.004,0xb1906e,'wood');
  floor(r,-21.897,-6.124,21.725,24.319,y+.003,0xd2c3ad);
  floor(r,-.374,20.927,d-.019,15.892,y-.003,0xd2c3ad);
  floor(r,-.477,9.631,15.741,18.693,y-.009,0xd2c3ad);
  floor(r,-4.279,1.896,17.021,21.677,y+.006,0xd3c2ab);
  for(let j=0;j<2;j++)umbrella(r,-20.714+j*9.456,y,19.823,0xb44339);
  umbrella(r,3.718,y,14.667,0xc34739);
  for(let x of [-24.516,-16.727,-8.317,-.923,6.382,13.417]){
   const z=x>2?15.264:19.328;
   pier(r,x,y-6.881,z,6.813,.573)
  }
  for(let [x,z,w]of [[-24.386,18.66,2.816],[-15.795,20.49,2.494],[-7.116,20.563,2.351],[7.637,13.739,1.748],[13.597,15.185,4.936]]){
   garden(r,x,y,z,w,1.243,.493,1)
  }
  rail(r,[[-26.821,16.333],[-26.821,21.634],[-22.04,21.634]],y,false,false);
  rail(r,[[-21.807,21.844],[-21.807,24.283],[-16.848,24.283]],y,false,false);
  rail(r,[[-11.146,24.283],[-9.578,24.283]],y,false,false);
  rail(r,[[-4.019,21.589],[1.005,21.589]],y,false,false);
  rail(r,[[1.992,18.513],[9.341,18.513],[9.341,15.752],[12.156,15.752]],y,false,false);
  link(r,[18.413,d+.023],[18.653,16.341],y+.007,4.631,3.396,'both');
  floor(r,left-.433,left+.01,-d,15.648,y-.009,ivory);
  floor(r,left-.632,-25.258,d,16.527,y+.009,clay);
  floor(r,left-2.483,left+.213,-d,d+.339,y+.002,clay);
  rail(r,[[left-2.226,-d],[left-2.226,d+.033],[left-.889,d+.033]],y,false,false);
  for(let k=-1;k<=1;k++)garden(r,left-1.57,y,k*6.873,1.061,3.119,.471);
  // Connect the southern side to the northern dining room.
  const x=18.326;
  floor(r,-8.107,28.767,-11.481,-d+.022,y-.002,0xdbd3c2);
  floor(r,x-2.429,x+2.429,-12.441,-d+.003,y+.003,0xc7bcad);
  steps(r,x,-12.383,x,-16.579,y,rc,4.664,9,true,0xcdbda5);
  floor(r,x-2.5,x+2.51,-18.842,-16.55,rc,clay);
  for(let j of [-1,1]){
   const u=x+j*2.436;
   wall(r,u-.115,u+.118,-18.325,-12.389,y-3.851,rc-y+3.819,ivory);
   rail(r,[[u,-16.621],[u,-18.227]],rc,false,false)
  }
  awning(r,[x,-10.332],[x,-18.363],rc,5.387,2.963,0xe4e0d7,'both');
  for(let [a,w]of [[-1.231,8.111],[10.581,9.114],[25.552,6.269]]){
   garden(r,a,y,-12.077,w,1.359,.477,2);
   wall(r,a-w*.5,a+w*.5,-12.66,-11.179,y-5.713,5.725,0xc5baaa)
  }
  rail(r,[[left,-d],[left+20.473,-d]],y,false,false)
 }
 function rcTerrace(r,p){
  const {y,d,left}=p;
  floor(r,-27.914,-26.721,-d-2,d+.067,y-.003,clay);
  floor(r,-28.356,left+.138,-4.416,4.418,y+.003,clay);
  r.buttonSign('MPSH','RC4   /   SPORTS',-26.942,y+3.046,0,3.913,.547,PI/2);
  // Raised planted edge framing the avenue.
  floor(r,-22.087,26.647,-d-3.982,-d+.14,y-.007,clay);
  for(let i=0;i<5;i++){
   const x=-17.338+9.663*i;
   garden(r,x,y,-d-3.412,9.48,1.153,.398,1);
   pier(r,x,y-6.046,-d-3.469,5.836,.59)
  }
  rail(r,[[-26.714,-d],[-22.066,-d],[-22.066,-d-3.835]],y,false,false);
  floor(r,-27.824,-3.428,16.084,19.716,y-.003,0xcbbda6);
  floor(r,-3.468,27.231,d-.031,15.494,y-.004,0xd7cdbb);
  floor(r,-3.612,14.381,15.465,18.054,y-.008,clay);
  floor(r,15.656,21.013,15.429,18.027,y+.004,clay);
  floor(r,-9.226,.251,17.66,19.884,y+.008,clay);
  rail(r,[[-27.666,19.624],[-9.434,19.624]],y,false,false);
  awning(r,[18.299,d],[19.996,17.784],y,5.041,3.466,0xd1d0c6,'both');
  for(let [u,z,w]of [[-23.216,18.953,7.316],[-13.753,18.937,5.991],[5.101,17.537,9.056],[12.56,17.551,3.214],[24.896,14.779,3.814]]){
   garden(r,u,y,z,w,1.128,.529,w<5?1:2);
   wall(r,u-w/2,u+w/2,z-.531,z+.573,y-6.522,6.539,0xbdb5ad)
  }
  umbrella(r,2.848,y,13.634,0x3c5754);
  umbrella(r,10.195,y,13.643,0x334754);
  rail(r,[[14.477,17.883],[15.472,17.883]],y,false,false)
 }
 function build(s,p){
  const r=new CollegeSouth.Commons(s,p.isRC?'RC4 · Gardens':'CAPT · Courtyard',0,4.287,p.y,68,4.133,48);
  r.contains=q=>Math.abs(q.x)<30&&Math.abs(q.z)>p.d&&Math.abs(q.z)<21.762&&q.y>p.y-.306&&q.y<p.y+3.764;
  if(p.isRC)rcTerrace(r,p);else captTerrace(r,p);
  r.finish()
 }
 return {build,umbrella}
})();
