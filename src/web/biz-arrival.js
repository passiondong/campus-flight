'use strict';
// Kent Ridge Drive. The drop-off is a fan of grey interlocking pavers
// with a low island of variegated planting inside its turning circle.
const BizArrival=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const ice=0xd8d6cd,tarmac=0x565c5e,grey=0x959490,rust=0x745e4e,paint=0xf9f7ec,
  edge=0x414447,chrome=0xa3a49d,ivory=0xe1dfd5,soil=0x535642,dusk=0x222727;
 const curb=[[-4.223,19.788],[-3.871,19.881],[1.769,16.789],[5.326,15.199],[10.836,14.774],
   [16.686,17.035],[19.271,19.243],[20.368,20.859],[28.899,20.24]];
 function brick(r){
  const g=canvas(512);
  g.fillStyle='#625f59';g.fillRect(0,0,512,512);
  for(let i=-1;i<=16;i++)for(let j=-1;j<=8;j++){
   const x=64*j+32*(i%2),z=32*i,n=Math.round(146+r.rand()*16);
   g.fillStyle='rgb('+n+','+(n-3)+','+(n-5)+')';
   g.fillRect(x+1.252,z+1.26,61.7,29.62);
   g.fillStyle='#ffffff46';g.fillRect(x+1.5,z+1.276,60.717,1.789);
   g.fillRect(x+1.442,z+2.943,1.829,27.169);
   g.fillStyle='#46413566';g.fillRect(x+61.38,z+2.211,1.499,28.175);
   g.fillRect(x+1.6,z+29.62,60.47,1.231)
  }
  let pic=g.getImageData(0,0,512,512);
  for(let j=0;j<pic.data.length;j+=4){
   let s=(r.rand()-.5)*32;
   for(let i=0;i<3;i++)pic.data[j+i]+=s
  }
  g.putImageData(pic,0,0);
  return texture(g,true)
 }
 function lane(s,r){
  const kit=new Batch();
  const points=[
   [-3.976,19.692,-1.682,22.364],[1.762,16.637,3.984,21.389],[5.254,15.074,6.458,20.199],
   [10.858,14.681,10.107,19.883],[16.786,16.983,14.164,21.486],[19.497,19.098,15.477,22.589],[21.273,22.546,15.8,22.614]
  ];
  // The ends of the first and final arcs merge into the main tarmac.
  const row=(v,k)=>[lerp(v[0],v[2],k),lerp(v[1],v[3],k)];
  const quad=(p,q,b,a,c)=>{
   const pts=[p,q,b,a];
   const at=([x,z])=>s.v(x,ground(s,x,z)+.069,z);
   for(let list of [[0,1,2],[0,2,3]])kit.tri(...list.map(i=>at(pts[i])),c,list.flatMap(i=>{
    const [x,z]=pts[i];return [x*.382+z*.241,z*.382-x*.241]
   }))
  };
  for(let j=1;j<points.length;j++){
   const from=points[j-1],to=points[j],n=7;
   for(let k=1;k<=n;k++){
    const p=to.map((v,a)=>lerp(from[a],v,(k-1)/n)),q=to.map((v,a)=>lerp(from[a],v,k/n));
    const tones=[0xcfcfc9,0xefeee7,0xf9f9f9,0xd2d2d0,0xe6e5e1,0xe8e8e6,0xdbdbd7,0xe3e3df];
    for(let i=0;i<8;i++){
     const a=i/8,b=(i+1)/8;
     quad(row(p,a),row(p,b),row(q,b),row(q,a),tones[i])
    }
   }
  }
  kit.tri(...[[-4.134,19.683],[-6.974,22.721],[-1.595,22.357]].map(([x,z])=>s.v(x,ground(s,x,z)+.073,z)),0xd9d9d5,[0,1,0,0,2,0]);
  kit.tri(...[[-1.762,22.424],[4.731,22.536],[4.132,21.201]].map(([x,z])=>s.v(x,ground(s,x,z)+.071,z)),0xe3e1db,[0,1,2,1,2,0]);
  const m=new T.MeshStandardMaterial({map:brick(r),vertexColors:true,roughness:.895,side:T.DoubleSide,envMapIntensity:.281});
  const lane=kit.build(m,false,false);lane.name='Kent Ridge Drive · block paving';
  const material=(p,q,c,h,w)=>{
   const {t,p:f,w:v}=axis(...p,...q);
   for(let j=0,k=Math.round(v/.273);j<k;j++){
    const [x,z]=f((j+.5)*v/k);
    box(s,x,ground(s,x,z)+h,z,v/k+.017,.027,w,c,t)
   }
  };
  material([-19.87,22.542],[-7.484,22.452],paint,.079,.129);
  material([-.764,22.401],[14.781,22.612],ivory,.094,.089);
  material([-11.893,25.438],[14.628,25.752],ivory,.091,.09);
  // Broken black and white kerb stones beside the sloped forecourt.
  function kerbs(boundary,level,match){
   let c=0;
   for(let i=1;i<boundary.length;i++){
    let [l,h]=[boundary[i-1],boundary[i]],{w,t,p}=axis(...l,...h);
    const n=Math.max(1,Math.round(w/.832));
    for(let j=0;j<n;j++){
     let [x,z]=p((j+.5)*w/n),b=ground(s,x,z);
     let y=match?b+level:level;
     box(s,x,y-.126,z,w/n+.018,.245,.149,c%2?ivory:0x25282a,t);
     c++
    }
   }
  }
  kerbs(curb,.012,false);
  const island=[[3.804,22.201],[5.997,20.458],[10.303,20.127],[13.998,21.711],[14.681,22.344],[3.804,22.201]];
  kerbs(island,.213,true);
  const f=(p,q,t)=>p.map((v,i)=>lerp(v,q[i],t));
  for(let i=0;i<island.length-1;i++){
   const inner=p=>s.v(p[0],ground(s,...p)+.153,p[1]);
   s.tops.tri(inner(island[i]),inner([8.843,21.53]),inner(island[i+1]),soil,undefined,s.i)
  }
 }
 function front(s,r,n){
  for(let j=1;j<curb.length;j++){
   const {q,t,w}=axis(...curb[j-1],...curb[j]);
   r.box(...q(w/2,.019,-.163),w,.018,.217,0x5c5c5d,-t);
   for(let i=0;i<w;i+=.078)r.box(...q(i,.031,-.162),.028,.014,.185,0x3c4043,-t)
  }
  // Flush manhole, border and slotted cover. A potted tree stands
  // immediately in front of the folded column, left of the main stair.
  for(const [x,z,t]of [[3.433,14.179,-.381],[16.174,15.517,.265],[-1.42,17.128,-.379]]){
   r.box(x,.036,z,.844,.018,.641,0x61605d,-t);
   r.box(x,.048,z,.817,.015,.615,0x757574,-t);
   for(let i=-6;i<=6;i++)r.box(x+Math.cos(t)*.053*i,.057,z+Math.sin(t)*.053*i,.021,.013,.528,0x474847,-t)
  }
  const x=-2.156,z=16.687;
  r.part('dish',x,.388,z,.534,.746,.531,0x995b3d);
  r.round(x,.742,z,.567,.116,0xa56642);r.round(x,.81,z,.511,.044,0x443a2d);
  r.hit(x,.013,z,.883,.744,.916);
  for(let j=0;j<5;j++){
   const u=x+.433*Math.cos(j*2.399),v=z+.354*Math.sin(j*2.399),t=1.756+r.rand()*2.094;
   r.beam([x,.785,z],[u,t,v],.018,0x7e7456,'rod');
   n.shrub(u,t-.284,v,.487,.959,.497,[0x73854e,0x46562a,0x607442][j%3],j*2.399)
  }
  for(let j=0;j<=14;j++){
   const x=4.116+j*.681,y=Math.max(20.541,20.402+Math.abs(x-9)*.367);
   for(let z=y;z<22.181;z+=.527){
    const h=ground(s,x,z);
    n.shrub(x,h+.417,z,.615,.471,.468,[0x809054,0x606f3a,0x778845,0x888957][(j+Math.floor(z*2.31))%4],j*1.9);
    n.shrub(x-.117,h+.543,z-.086,.484,.362,.396,j%3===1?0xa35c48:0x836339,j*2.394)
   }
  }
  for(let [x,z]of [[-3.413,19.144],[15.585,15.813],[18.246,16.906],[20.2,18.31]]){
   r.round(x,.426,z,.072,.861,chrome);r.round(x,.697,z,.08,.122,0xd3a142);
   r.round(x,.036,z,.134,.099,grey);r.hit(x,.017,z,.19,.804,.191)
  }
 }
 function grove(s,r,n){
  const rain=[[-16.271,32.614,12.117,8.377,1],[-3.366,30.693,14.763,10.271,-1],
   [24.856,32.19,13.181,9.448,1],[37.63,30.58,15.697,11.373,-1],
   [37.164,16.997,7.865,4.343,1],[-31.409,19.081,10.332,6.144,-1],
   [44.313,-22.076,12.091,8.336,1],[-12.306,-23.365,8.163,4.591,-1]];
  RainTree.stand(s,rain.map(([x,z,h,w,k])=>[x,z,h,w,k,ground(s,x,z),r.rand()*tau]));
  for(let [x,z,u,v,q]of [[-16.849,26.434,-1.693,26.419,1],[-7.727,29.462,-1.563,29.639,1],[24.232,28.94,38.912,28.768,1],[-32.354,18.357,-24.732,20.566,1],[-16.697,-20.917,1.974,-20.203,2],[31.214,16.054,36.894,15.766,2]]){
   let {w,t,p}=axis(x,z,u,v);
   for(let i=.33;i<w;i+=.82)for(let j=0;j<q;j++){
    let [l,b]=p(i,j*.701),h=ground(s,l,b);
    n.shrub(l,h+.427,b,.773,.562,.539,r.rand()<.46?0x4f732e:0x54682c,-t);
    if(q>1)n.shrub(l+.228,h+.733,b,.575,.764,.412,0x729035,r.rand())
   }
  }
  for(let [x,z,h]of [[-34.77,15.81,6.629],[39.726,14.242,6.774],[31.393,-17.17,7.811]])n.palm(x,ground(s,x,z),z,h,2.844)
 }
 function build(s,r){
  const n=courtNursery(s);
  lane(s,r);front(s,r,n);grove(s,r,n);n.bind(209)
 }
 return {build}
})();
