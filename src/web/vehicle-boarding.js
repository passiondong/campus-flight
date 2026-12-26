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
    // Two fixed foot holds outside the hull and a second step inset
    // beside the turret. Leave the rear foot in place until the leading
    // foot bears the load, then swing it through above the armour.
    this.pelvis=[[0,cx,height,cz,-1.583],[.123,2.258,1.126,.114,-1.617],
     [.243,2.019,1.635,.107,-1.57],[.355,1.956,2.089,.021,-1.818],
     [.427,1.755,2.426,-.055,-1.771],[.504,1.62,2.602,-.138,-1.683],
     [.578,1.354,3.001,-.223,-1.47],[.641,.864,3.374,-.433,-1.621],
     [.703,.149,3.569,-.487,-1.021],[.769,-.426,3.421,-.393,.142],
     [.849,-.482,2.723,-.409,.188],[1,-.482,1.716,-.401,0]];
    this.arms=[-1,1].map(s=>[[0,2.45,.913,.2+s*.121],[.156,1.973,1.576,.116+s*.212],
     [.245,1.827,1.681,.076+s*.273],[.298,1.69,2.164,-.04+s*.29],
     [.384,1.407,2.628,-.173+s*.25],[.459,1.379,2.686,-.168+s*.26],
     [.536,1.109,2.767,-.188+s*.249],[.615,.517,2.807,-.432+s*.202],
     [.677,-.096,3.063,-.382+s*.247],[.764,-.457+s*.32,3.175,-.182],
     [.864,-.469+s*.417,2.735,-.398],[.909,-.474+s*.409,2.727,-.396],
     [1,-.485+s*.149,2.209,-.048]]);
    this.feet=[
     [[0,2.582,.091,-.043],[.085,2.339,.558,-.062],[.144,2.021,.764,-.087],
      [.221,2.012,.757,-.078],[.28,1.979,1.129,-.088],[.335,1.903,1.553,-.202],
      [.39,1.676,1.667,-.278],[.473,1.679,1.663,-.267],[.514,1.716,2.107,-.264],
      [.559,1.467,2.69,-.432],[.598,1.031,2.755,-.531],[.652,.902,2.739,-.545],
      [.705,.237,2.891,-.596],[.757,-.587,2.8,-.403],[.806,-.613,2.463,-.386],
      [.888,-.597,1.91,-.26],[1,-.596,1.028,-.143]],
     [[0,2.654,.092,.361],[.157,2.548,.094,.347],[.226,2.161,.509,.279],
      [.266,2.014,.749,.241],[.327,2.016,.756,.228],[.387,1.998,1.342,.209],
      [.451,1.807,1.86,.192],[.489,1.691,2.17,.131],[.562,1.677,2.167,.074],
      [.605,1.392,2.736,-.073],[.657,.633,2.841,-.195],[.711,.129,2.763,-.203],
      [.763,-.279,2.754,-.281],[.824,-.294,2.338,-.319],[.888,-.313,1.91,-.26],
      [1,-.293,1.028,-.143]]
    ]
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
