'use strict';
// Raised garden walk from the published view across the courtyard
// towards the west wing at The Ridge (Apr 2026). The width, detailing
// of the planting and floor datum are visual estimates.
const RidgeCourt=(()=>{
 const {shellBox:box}=ArtsLink;
 const concrete=0xb8b9b4,pewter=0x686d6c,clay=0x875138,stone=0xd3cec1;
 function build(s,n,y){
  const h=y+.032;
  box(s,22.049,h-.189,-31.387,26.831,.379,5.767,0xb19574);
  addShape([[8.633,-34.271],[8.633,-28.503],[35.465,-28.503],[35.465,-34.271]].map(p=>s.pt(...p)),s.base+h-.372,s.base+h+.021,()=>s.base+h+.021);
  for(let j=0;j<32;j++){
   const z=-28.619-.179*j;
   const grain=[0xbd8459,0xc28e64,0xc59772,0xad7d51,0xbc8865][(j*13+2)%5];
   box(s,22.041,h+.005,z,26.73,.023,.169,grain);
   for(let i=0;i<5;i++){
    const x=9.12+5.002*i+1.031*(j%4);
    box(s,x,h+.018,z,.012,.009,.166,0x805e46)
   }
  }
  box(s,22.051,h-.222,-28.465,26.633,.508,.142,pewter);
  s.box(22.041,h+.463,-28.698,26.691,1.044,.283,concrete);
  box(s,22.041,h+1.016,-28.711,26.832,.098,.467,stone);
  for(let j=0;j<18;j++){
   const u=9.604+1.453*j;
   box(s,u,h+1.075,-28.698,.021,.023,.435,pewter);
   box(s,u,h+.314,-27.91,1.454,.541,1.146,clay);
   for(let k=0;k<3;k++)n.shrub(u-.483+k*.476,h+.811,-27.965,.478,.236+.036*(j%2),.617,k%2?0x52803c:0x88a347)
  }
  for(let j=0;j<3;j++)box(s,22.018,h+.099*j,-27.284,26.669,.069,.159,0x9c674a);
  for(let x of [10.862,17.196,24.047,30.414]){
   s.post(x,h+.502,-32.83,1.12,1.076,clay);
   s.post(x,h+1.041,-32.83,1.14,.093,0x603b29);
   s.post(x,h+1.092,-32.83,1.069,.065,0x574632);
   for(let i=0;i<9;i++){
    const a=i*tau/9;
    n.shrub(x+.714*Math.sin(a),h+1.201,-32.837+.712*Math.cos(a),.336,.244,.325,i%3?0x65954a:0x4a732d)
   }
   for(let i of [-1,1]){
    const u=x+i*.118;
    brace(s,[u,h+1.127,-32.826],[u+i*.213,h+3.419,-32.621],.042,0x705841);
    brace(s,[u+i*.157,h+2.7,-32.669],[u+i*.541,h+3.841,-32.823],.027,0x705841);
    for(let j=0;j<4;j++)n.shrub(u+.462*i,h+3.348+.443*j,-32.832+.337*Math.sin(x+j),.665-j*.064,.637,.612,i<0?0x699748:0x74a344)
   }
  }
  // The timber soffit returns to a small overhang above the lobby.
  box(s,10.517,h-.176,-26.58,3.725,.322,3.944,0x85503a);
  for(let i=0;i<2;i++){
   const x=10.134+i*2.965;
   s.post(x,h/2-.217,-28.741,.174,h-.338,pewter)
  }
  // Narrow paired end screens.
  for(let x of [8.86,35.266]){
   s.box(x,h+1.63,-29.621,.172,3.347,2.312,pewter);
   for(let j=0;j<4;j++)box(s,x,h+.456+.791*j,-29.642,.227,.058,2.331,stone)
  }
 }
 return {build}
})();
