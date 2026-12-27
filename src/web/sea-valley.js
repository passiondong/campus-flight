'use strict';
// Reconstruct the bridge seen across the B3 plaza. The west stair is a
// playable connection between the two photographed levels. Its location
// and span, like the stream bed, are estimates rather than survey data.
const SeaValley=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const B=4.322,H=-.748,X=22.767,Z=-11.838,w=3.012,start=-9.825,end=-.173;
 const cream=0xdddcd6,steel=0x939a9e,grey=0x777d80,metal=0x494e50,ink=0x37505a;
 function cut(){return [[X-w/2,start],[X+w/2,start],[X+w/2,end],[X-w/2,end]]}
 function access(s,r){
  const west=X-w/2,east=X+w/2;
  r.wall(20.938,Z,.189,3.222,H,4.783,0x7b7970);
  for(let i=0;i<21;i++)r.wood(21.043,1.603,Z+(i-10)*.149,.112,4.635,.067,i%2?0x916947:0xa3744a);
  r.buttonSign('←  B1    /    LIFT','COM 3    ·    DROP-OFF',21.163,H+1.851,Z,2.096,.627,PI/2);
  r.lamp(21.551,3.755,Z,.211,.082,.831,0xffedc3);
  r.floor(28.797,Z,15.734,3.214,H,.368,0xaaaaa1,'stone');
  r.floor(X,-10.068,w,.572,H,.32,0xafaea8,'stone');
  EducationCentre.steps(r,X,start,X,end,H,B,w,30,true,0xc7c5bc);
  const deck=[[west,end],[west,start],[east,start],[east,end]];
  EducationCentre.rail(r,deck,B,false,false);
  for(let x of [west,east]){
   // Keep the opening visible from both the enclosed and exterior sides.
   for(let i=0;i<30;i++)r.box(x,B+.532,start+i*(end-start)/30,.028,1.054,.027,steel);
   r.beam([x,H-.034,start],[x,B-.073,end],.207,grey);
   r.wall(x,-4.981,.146,9.593,H,B-H-.277,x===east?0x8f9895:0xcac5b9);
   r.beam([x,.057,start],[x,B+.774,end],.061,metal);
   for(let i=1;i<30;i++){
    const t=i/30;
    r.box(x,B*t+H*(1-t)+.444,lerp(start,end,t),.031,.957,.027,steel)
   }
  }
  for(let k of [-1,1]){
   const a=k<0?20.971:east;
   const v=Z+k*1.578;
   const span=36.218-a;
   const step=span/Math.ceil(span/.147);
   r.hit(a+span/2,H,v,span,1.123,.138);
   box(s,a+span/2,H+.114,v,span,.244,.172,0xa2a8a2);
   box(s,a+span/2,H-.203,v,span,.474,.181,0xc0c1bb);
   for(let h of [1.17,.39])r.beam([a,H+h,v],[a+span,H+h,v],h>1?.067:.031,steel);
   for(let i=a;i<a+span;i+=step)r.box(i,H+.621,v,.028,1.044,.035,steel);
   for(let j=0;j<7;j++){
    let u=a+j*span/6;
    r.box(u,H+.608,v,.067,1.119,.077,grey);
    r.box(u,H-.706,v,.297,.693,.281,0xacaeaa)
   }
  }
  // End at the edge of the B1 driveway. The deck continues beneath
  // the road surface and its old rail caught cars in the through lane.
  r.wall(24.789,4.566,.175,12.368,B,1.079,0x939999);
  r.box(24.799,B+1.106,4.559,.192,.066,12.416,steel);
  r.box(24.79,B+.568,10.659,.241,1.143,.179,0x8e9698);
  r.buttonSign('B1    /    DROP-OFF     ↑','COM 3     ·     LIFT    ←',X,B+2.938,1.371,2.863,.523,PI);
  r.buttonSign('B3    /    PLAZA     ↓','BICYCLE PARKING',X,B+2.938,1.455,2.863,.523);
  for(let z of [-14.402,-9.329]){
   r.part('stone',28.464,4.613,z,17.426,.439,.396,grey);
   r.beam([30.171,4.448,z],[30.171,7.657,z],.048,grey)
  }
  for(let x of [24.311,31.447,35.698]){
   r.round(x,2.711,-16.579,.408,10.874,0x858b88);
   r.hit(x,H-1.42,-16.579,.742,10.836,.742);
   r.box(x,6.723,-7.909,.514,.757,36.417,0x696f71);
   r.box(x,7.511,-7.909,.789,.639,36.414,grey);
   r.box(x,6.213,-7.909,.077,.061,34.477,metal)
  }
  // Dark steel beams, pipe racks and a line of small ceiling lights.
  for(let j=0;j<12;j++){
   let v=5.44-j*3.141;
   r.box(30.559,7.655,v,13.643,.497,.263,0x6c7475);
   r.box(30.559,7.359,v,13.643,.088,.394,0x475255);
   if(j%2===0)r.lamp(32.313,7.282,v,2.48,.055,.11,0xfff3dc)
  }
 }
 function banks(s,r){
  const garden=courtNursery(s),leaves=GardenVerges.leaves(s,'Sea Building');
  let seed=2456;
  const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const pick=a=>a[Math.floor(rand()*a.length)];
  const rocks=[0x858179,0x867869,0xb2a697,0x807a72,0x928773,0x746e66,0x9f9f8c];
  const plant=[0x93ab31,0x7e9a3f,0x69863e,0x547434,0x357135,0x779a49];
  const trees=[];
  const creek=z=>28.18-(z+20.83)*.01545;
  const grain=canvas(384);
  grain.fillStyle='#6e675e';grain.fillRect(0,0,384,384);
  for(let j=0;j<1487;j++){
   let u=rand()*384,v=rand()*384,w=2.12+6.07*rand(),h=w*(.45+.45*rand()),a=rand()*tau;
   grain.beginPath();grain.ellipse(u,v,w,h,a,0,tau);grain.fillStyle='#322e2a';grain.fill();
   grain.beginPath();grain.ellipse(u-.586,v-.737,w*.926,h*.883,a,0,tau);
   grain.fillStyle='#'+pick(rocks).toString(16);grain.fill()
  }
  const gravel=new Batch();
  function pebble(x,z,w,h,d){
   GardenVerges.stone(s,x,ground(s,x,z)+.031,z,w,h,d,pick(rocks),rand()*PI)
  }
  for(let k of [-1,1]){
   for(let j=0;j<27;j++){
    let z=-21.479+j*1.568,x=creek(z);
    const p=(t,l)=>{let u=x+k*l,v=z+t;return s.v(u,ground(s,u,v)+.087,v)};
    let hi=k<0?4.47:7.97;
    const a=p(0,1.531),b=p(0,hi),c=p(1.581,hi),d=p(1.581,1.531);
    gravel.tri(a,b,c,0xd6d5cd,[0,j*.59,1.5,j*.59,1.5,(j+1)*.59]);
    gravel.tri(a,c,d,0xd6d5cd,[0,j*.59,1.5,(j+1)*.59,0,(j+1)*.59])
   }
   for(let i=0;i<117;i++){
    let z=-20.971+rand()*68.29,u=creek(z)+k*(1.623+rand()*.654);
    let a=.145+.322*rand();
    pebble(u,z,a,a*.766+.191*rand(),a*.735)
   }
   for(let j=0;j<35;j++){
    let z=-20.727+1.916*j+rand()*.792;
    if(z> -14.84&&z< -9.037)continue;
    let a=creek(z)+k*(2.084+.519*rand());
    for(let h=0;h<3;h++){
     let u=a+k*(h*.474+.311*rand()),v=z+(rand()-.5)*1.788;
     if(z< -4.933&&u<24.451)continue;
     let p=.654*rand()+.471;
     garden.shrub(u,ground(s,u,v)+.307,v,p,.484*rand()+.427,p*.851,pick(plant),rand()*tau);
     if(h===2)leaves.bird(u,v,rand()*.494+.336,7);else if(j%3===h)leaves.fern(u,v,p,7)
    }
   }
  }
  // The grove beyond the viaduct leaves a view corridor to the
  // address from the upper road. Do not place trees in the road curve.
  for(const [x,z,h,w]of [[-2.281,43.76,10.482,5.038],[5.738,38.36,9.662,4.523],
   [12.126,32.766,8.682,4.144],[19.911,38.387,11.175,5.76],[1.882,56.093,13.619,6.65],
   [13.672,54.399,12.834,6.481],[33.184,40.163,9.264,3.576],[44.02,28.242,10.872,4.682]]){
   const y=ground(s,x,z);
   trees.push([x,z,h,w,rand()>.5?1:-1,y,rand()*tau]);
   for(let j=0;j<13;j++){
    const t=rand()*tau,l=rand()*w*.693,u=x+l*Math.cos(t),v=z+l*Math.sin(t);
    garden.shrub(u,ground(s,u,v)+.362,v,1.317,.347+rand()*.741,1.137,pick(plant),t);
    if(j%4===0)leaves.bird(u,v,.574+.733*rand(),8)
   }
  }
  const m=new T.MeshLambertMaterial({vertexColors:true,map:texture(grain,true),side:T.DoubleSide});
  gravel.build(m,false,true).name='COM3 · pebble beds';
  garden.bind(284);leaves.finish();RainTree.stand(s,trees)
 }
 function build(s,r){access(s,r);banks(s,r)}
 return {build,cut}
})();
