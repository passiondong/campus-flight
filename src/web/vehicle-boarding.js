'use strict';
// Reversible, vehicle-local keyframes. A separate approach step joins them to
// the walking controller. Feet and wrists are IK targets on the real meshes.
const Boarding=(()=>{
 const {PI,sin,cos,hypot,abs,min,max}=Math;
 const {sat,smo,mix}=TeamPose,{section:path,smooth}=VehicleForm;
 const arc=(a,b,t)=>sin(PI*sat((t-a)/(b-a)));
 const angle=a=>Math.atan2(sin(a),cos(a));
 const start=(kind,seat)=>kind==='air'?[1.967,0,1.627]:kind==='tank'?[2.544,0,.18]:[1.713,0,(seat?.[2]??-.49)-.531];
 const durations={car:2.581,air:3.381,tank:3.724};
 class Clip{
  constructor(kind='car',spec={},origin=null){
   this.kind=kind;this.seat=spec.seat||[.37,1.126,-.532];
   this.home=start(kind,this.seat);this.origin=origin?Array.from(origin):this.home.slice();
   this.span=hypot(this.origin[0]-this.home[0],this.origin[2]-this.home[2]);
   this.lead=min(2.47,max(0,(this.span-.15)/2.21));
   this.duration=this.lead+durations[kind];this.steer=0;this.focus=new V();
   this.scale=(spec.height||1.794)/1.84;
   this.eye=new V();this.inverse=new T.Matrix4();this.door=0;
   this.setup()
  }
  setup(){
   let [cx,cy,cz]=this.home;
   const height=this.scale*1.018;
   if(this.kind==='car'){
    const [x,y,z]=this.seat,h=y-.648*this.scale;
    this.pelvis=[[0,cx,height,cz,-1.218],[.157,1.479,height,z-.34,-1.329],[.327,1.569,height-.05,z-.633,-1.047],
     [.446,1.298,.915,z-.287,-.448],[.532,1.049,.788,z-.104,.206],[.687,.642,h+.092,z+.034,.882],
     [.767,x,h+.017,z,.519],[.9,x,h,z,.074],[1,x,h,z,0]];
    this.feet=[
     [[0,cx-.117,.091,cz-.17],[.189,1.348,.093,z-.418],[.36,1.433,.091,z-.719],
      [.46,1.234,.171,z-.136],[.54,.834,.364,z+.292],[.641,x-.151,.343,z+.624],[.765,x-.131,.249,z+.673],[1,x-.122,.253,z+.671]],
     [[0,cx+.137,.091,cz+.145],[.186,1.604,.091,z-.147],[.336,1.692,.092,z-.377],[.573,1.351,.094,z+.126],
      [.699,1.228,.113,z+.253],[.792,.918,.329,z+.399],[.878,x+.147,.292,z+.65],[1,x+.136,.244,z+.643]]
    ];
    this.arms=[
     [[0,cx-.12,1.001,cz-.269],[.196,1.106,.924,z+.012],[.418,1.036,.912,z-.347],[.538,.845,1.086,z-.036],[.674,x-.127,.897,z+.293],[1,x-.145,y-.348,z+.461]],
     [[0,cx-.121,1.066,cz+.278],[.173,.985,.846,z+.043],[.338,1.597,.86,z+.294],[.546,1.141,1.052,z+.349],[.707,.949,.843,z+.376],
      [.796,1.033,.734,z+.433],[.909,.797,.763,z+.282],[1,x+.145,y-.344,z+.466]]
    ]
   }else if(this.kind==='air'){
    this.pelvis=[[0,cx,height,cz,-1.579],[.173,1.544,height,1.388,-1.52],[.289,1.519,1.255,1.29,-1.47],[.416,1.403,1.747,1.254,-1.368],
     [.534,1.063,2.016,1.312,-1.097],[.659,.728,2.252,1.462,.128],[.78,.246,2.168,1.387,.72],[.88,0,2.037,1.329,.163],[1,0,2.034,1.314,0]];
    this.feet=[
     [[0,1.817,.09,1.489],[.154,1.477,.16,1.171],[.261,1.279,.682,1.044],[.358,1.176,1.01,1.107],
      [.51,1.175,1.01,1.108],[.621,.773,1.676,1.558],[.68,.39,2.108,1.777],[.786,.112,1.829,1.94],[.874,-.12,1.72,1.959],[1,-.11,1.718,1.942]],
     [[0,2.069,.091,1.764],[.163,1.619,.093,1.558],[.28,1.57,.333,1.416],[.425,1.308,1.031,1.239],
      [.537,.937,1.643,1.265],[.683,.912,1.681,1.375],[.767,.729,2.076,1.628],[.828,.359,2.061,1.817],[.91,.136,1.719,1.97],[1,.117,1.718,1.951]]
    ];
    this.arms=[
     [[0,1.84,.928,1.312],[.14,.903,1.609,1.149],[.289,.723,1.76,1.212],[.398,.73,2.207,1.223],
      [.536,.509,2.693,1.022],[.623,.48,2.771,1.187],[.752,.318,2.544,1.562],[.881,-.064,2.243,1.713],[1,-.097,2.209,1.714]],
     [[0,1.759,1.026,1.811],[.164,.801,1.579,1.782],[.292,.753,1.831,1.848],[.396,1.049,2.261,1.881],
      [.538,1.055,2.758,1.764],[.712,.538,2.771,1.815],[.827,.636,2.721,1.553],[.923,.561,2.483,1.391],[1,.225,2.215,1.508]]
    ]
   }else{
    this.pelvis=[[0,cx,height,cz,-1.583],[.162,2.226,1.266,.174,-1.57],[.33,1.942,1.962,.016,-1.756],
     [.49,1.381,2.488,-.249,-1.561],[.612,.484,3.286,-.489,-1.472],[.737,-.433,3.368,-.421,.472],[.847,-.482,2.707,-.409,.214],[1,-.482,1.716,-.401,0]];
    this.arms=[-1,1].map(s=>[[0,2.45,.913,.2+s*.121],[.173,1.991,1.491,.12+s*.246],
     [.285,1.633,1.857,.041+s*.21],[.397,1.287,2.563,-.221+s*.295],[.626,-.091,2.703,-.461+s*.258],[.862,-.462+s*.423,2.715,-.403],[1,-.485+s*.149,2.209,-.048]]);
    this.feet=[-1,1].map(s=>[[0,2.594,.087,.171+s*.186],[.158,2.126,s<0?.738:.18,.066+s*.171],
     [.283,1.968,s<0?1.402:.748,.083+s*.185],[.466,1.497,1.658,-.292+s*.197],
     [.571,s<0?.679:1.239,s<0?2.586:1.84,-.329+s*.271],[.715,-.461+s*.164,2.739,-.368],[.888,-.431+s*.131,1.91,-.26],[1,-.444+s*.151,1.028,-.143]])
   }
  }

  sample(r,amount,matrix=null){
   const seconds=sat(amount)*this.duration;
   let t=sat((seconds-this.lead)/durations[this.kind]);
   const air=this.kind==='air',car=this.kind==='car';
   const phase=this.phase=t;
   this.door=car?smooth(.144,.384,t)*smooth(1,.786,t):air?smooth(.228,.437,t)*smooth(.994,.811,t):smooth(.43,.609,t)*smooth(.999,.897,t);
   let [x,y,z,a]=path(this.pelvis,t),s=this.scale;
   const w=smooth(.028,.142,t)*smooth(1,.803,t);
   const duck=arc(.339,.799,t);
   const lean=car?.048+.237*w+.348*duck-.198*smooth(.611,.926,t):
    air?.118+.157*w+.412*arc(.428,.868,t):.046+.451*w;
   if(this.lead>0&&seconds<this.lead){
    const step=seconds/this.lead;
    const u=step*(1+step-step*step);
    const [X,Y,Z]=this.origin;
    const f=Math.atan2(x-X,z-Z);
    a=f+angle(a-f)*smooth(.648,1,step);
    r.locate(mix(X,x,u),mix(Y,0,u),mix(Z,z,u),a,1.84*s);
    r.motion({time:seconds,pace:Math.min(3.1,this.span/this.lead)*(1+2*step-3*step*step),run:u*this.span/1.745})
   }else{
    r.locate(x,y-1.018*s,z,a,1.84*s);
    r.center(1.018,lean,(car?-.198:.168)*w,car?-.123*duck:.067*w,0,0,
     car?-.322*w:.234*w,air?-.238*arc(.163,.438,t)+.459*arc(.471,.856,t):.289*duck,1);
    this.inverse.copy(r.root).invert();
    for(let i=0;i<2;i++){
     const b=r.side[i],k=b.k;
     const anchor=path(this.feet[i],t);anchor[1]=max(.086,anchor[1]);
     b.foot.set(...anchor).applyMatrix4(this.inverse);
     b.kneePole.set(.136*k+(air?.09:.147)*w,.117,1);
     b.sole.set(-.43*smooth(.677,.967,t)+.163*duck,k*.124,0);
     const hand=path(this.arms[i],t);
     if(t>.947&&car&&this.steer){
      const rot=this.steer*smooth(.947,.999,t);
      hand[0]+=k*.152*(cos(rot)-1);hand[1]+=k*.148*sin(rot)
     }
     b.arm.set(...hand).applyMatrix4(this.inverse);
     b.hint.set(.63*k,-.684,-.511);
     b.grab.set(-.041*k,-.084+.121*w,.121)
    }
   }
   r.solve();if(matrix)r.root.premultiply(matrix);
   this.focus.copy(r.pelvis).applyMatrix4(r.root);
   this.eye.copy(r.face).applyMatrix4(r.root);
   return this.kind!=='tank'||phase<.952
  }
  lens(matrix,r=1){
   const a=this.kind==='air',t=this.kind==='tank',w=this.phase;
   const p=new V(...(a?[5.06,2.492,4.382]:t?[6.269,4.291,3.18]:[4.102,1.874,-3.85]));
   p.multiplyScalar(r);p.applyMatrix4(matrix);
   const target=this.focus.clone().lerp(this.eye,.346).lerp(new V(0,a?1.829:t?1.666:.786,a?1.294:0).applyMatrix4(matrix),.217);
   return {p,target}
  }
 }
 return {start,durations,Clip}
})();
