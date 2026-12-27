'use strict';
// White ring beams, drop lights and fans in the open hall. The western
// service lane is separated from the stepped dining area by a louvred wall.
const DeckCanopy=(()=>{
 const {axis,shellBox:box,ground}=ArtsLink;
 const {plate,rail,line,glazing}=EducationCentre;
 const white=0xf3f4ee,rim=0xeae9df,ash=0x3b4042,metal=0x79817d,grey=0x92959a,
  sand=0xcdbfad,leaf=0xb2c452,plum=0x534654,black=0x252a2d;
 const U=3.508,L=-1.956,R=7.996,half=PI/2;
 function green(s,r){
  // A sweeping underside over the internal counter. A separate lower
  // ribbon bends around the opening to the stair. Stops short of the
  // glazed roof over the central seating.
  const mint=0xaebb52;
  const ribbon=[[10.734,-8.652],[11.715,-11.684],[13.841,-14.758],[16.191,-16.417],[19.711,-17.561],[22.60,-17.274],[23.843,-14.355],
    [27.935,-10.573],[28.716,-4.416],[33.87,-4.916],[35.901,-2.336],[35.786,2.135],[34.881,3.647],[29.083,4.129],[26.843,5.757],[24.631,9.574],[22.889,11.926],[19.732,13.444],[15.256,13.672],[14.026,13.201],[14.143,11.293],[15.442,8.078],[15.988,6.92],[15.116,5.433],[12.432,4.264],[10.188,4.104],[8.953,3.735],[8.213,2.853],[8.538,1.667],[10.368,.023],[13.764,-1.989],[15.128,-3.156],[16.023,-4.841],[16.14,-6.383],[15.708,-7.332],[14.614,-8.131],[13.557,-8.348]];
  plate(s,ribbon,[],U+3.418,.248,mint,0xcecf64,mint,false);
  const soffit=U+3.147;
  for(let i=0;i<ribbon.length;i++){
   const p=ribbon[i],q=ribbon[(i+1)%ribbon.length];
   line(r,p,q,soffit+.025,.258,.113,mint);
   line(r,p,q,soffit+.308,.05,.123,0xf5e5a8,'lamp')
  }
  for(let [x,z,w,d] of [[19.286,.39,5.42,8.416],[18.4,-10.703,7.98,3.792],
   [25.769,3.722,4.643,3.266],[18.621,8.864,4.336,6.698],[12.98,1.871,3.593,3.567],[29.042,-.034,8.944,6.919]]){
   r.box(x,soffit,z,w,.039,d,leaf);
   for(let k of [1,-1])for(let f of [-1,1]){
    let u=x+w*k*.278,v=z+d*f*.31;
    r.round(u,soffit-.036,v,.134,.048,0xfffee9);
    r.lit(u,soffit-.066,v,.177,.174,0xfffee9)
   }
   for(let h=0;h<5;h++)r.box(x,soffit-.043-.014*h,z,.832-.168*h,.019,.802-.166*h,h%2?grey:white)
  }
  const edges=[[15.113,-16.58],[18.287,-18.119],[22.316,-18.332],[27.191,-10.475],[29.238,-4.781],[37.442,-5.872],[38.211,5.022],[27.099,6.22],[23.819,11.019],[20.234,14.586],[13.71,17.133]];
  glazing(r,edges,U+.086,R-.548,1.86,0x6b6f70,null,false);
  for(let j=0;j<edges.length-1;j++){
   const f=edges[j],g=edges[j+1];
   line(r,f,g,U+.026,.456,.192,white);
   line(r,f,g,U+2.472,.13,.167,0x686f72);
   line(r,f,g,U+3.339,.818,.243,white)
  }
  r.wall(25.532,-.233,.408,13.617,U,3.847,0xddd6cf);
  r.wall(24.348,-7.731,2.978,.204,U,3.816,white);
  r.wall(22.203,-10.807,.387,6.921,U,3.839,0x464254);
  r.box(21.969,U+1.951,-10.649,.112,.868,2.336,0xd8d1c5);
  r.print.sign('The Deck',21.91,U+1.951,-10.649,2.271,.82,-half,'#f2f2ea','#373444','UPPER   LEVEL');
  // Sage banquettes and continuous wood panel on the side away from the stairs.
  const x=27.224;
  r.wood(x,U+.304,-.094,.851,.593,8.426,0x827156);
  r.hit(x,U,-.087,.851,1.103,8.431);
  for(let i=0;i<10;i++){
   const z=-3.839+i*.832;
   r.box(x+.108,U+.492,z,.633,.103,.812,0x818754);
   r.part('stone',x-.125,U+.771,z,.142,.604,.812,0x829669,.023,0,.254)
  }
 }
 function row(s,r,x,z,X,Z,bottom,top,n,k=1){
  const {w,p,q,t}=axis(x,z,X,Z);
  const at=(a,b,d)=>q(w*.5,b,d);
  if(top<bottom)return;
  r.box(...at(0,top-.071,0),w+.022,.174,.328,white,-t);
  r.box(...at(0,bottom+.063,0),w+.037,.137,.256,white,-t);
  for(let j=0;j<=n;j++){
   r.box(...q(w*j/n,(bottom+top)*.5),.137,top-bottom,.218,steel,-t)
  }
  const m=Math.round((top-bottom)/.216);
  for(let j=1;j<m;j++){
   r.part('stone',...q(w*.5,lerp(bottom,top,j/m)),w+.043,.135,.297,0x92978e,-t,.373*k)
  }
 }
 const steel=0x757d79;
 function shutters(s,r){
  const rear=[[13.885,17.656],[16.793,27.921],[12.655,30.608],[8.142,32.021],[3.607,32.133],[-.527,31.235],[-6.668,29.572],[-13.067,26.87],[-17.33,24.078],[-20.577,20.382],[-24.926,13.613],[-27.837,6.689],[-30.461,2.017]];
  for(let i=1;i<rear.length;i++){
   const [x,z]=rear[i-1],[X,Z]=rear[i];
   row(s,r,x,z,X,Z,2.53,5.718,Math.ceil(Math.hypot(X-x,Z-z)/3.191));
   if(i===4||i===5)continue;
   line(r,[x,z],[X,Z],L+.056,.747,.197,white);
   for(let j=0;j<3;j++)line(r,[x,z],[X,Z],L+.846+.175*j,.037,.067,ash)
  }
  // Side wings above the tiled lunch court.
  for(let [a,b]of [[[27.124,6.123],[23.777,11.649]],[[14.148,16.596],[20.201,14.887]],[[-18.141,-2.998],[-17.168,-23.37]],[[-17.084,-23.284],[5.163,-25.91]]]){
   row(s,r,...a,...b,3.887,7.543,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3.417))
  }
  // A continuous dark valance and pale tile skin around the hot kitchens.
  for(let [x,z,w,d,y]of [[-15.522,-4.568,.571,22.449,0],[-4.617,-22.471,13.646,.699,0],
   [-20.099,12.89,.413,11.577,L],[19.184,10.903,.383,8.161,L],[15.728,17.461,.367,7.49,L]]){
   r.wall(x,z,w,d,y,5.369,0xd8d4c8);
   r.box(x,y+4.943,z,w+.401,.29,d+.377,white);
   r.box(x,y+4.342,z,w+.145,.135,d+.138,0x958f81)
  }
  for(let [x,z,w,d,y]of [[-14.297,-3.716,4.268,20.535,0],[-4.967,-20.757,12.523,4.656,0],[-18.644,12.977,4.291,11.414,L],[17.178,10.633,3.955,7.194,L]]){
   r.box(x,y+4.158,z,w,.924,d,white);
   r.box(x,y+3.767,z,w+.092,.143,d+.032,0xc9beb2);
   r.box(x,y+4.574,z,w+.091,.168,d+.09,0xbdc1b4)
  }
  for(let [x,z,X,Z,h] of [[-17.366,-23.247,5.734,-25.964,5.643],[-4.113,-25.236,18.022,-25.383,6.683],[-18.156,-3.661,-16.996,-24.133,5.263],[-11.473,-16.431,26.765,-16.431,6.773],[-20.75,16.669,13.424,16.669,5.365]]){
   line(r,[x,z],[X,Z],h-.298,.421,.301,white)
  }
 }
 function fans(r,items){
  const base=new T.BoxGeometry(),m=new T.MeshLambertMaterial({color:0xc2c6bd});
  const group=new T.InstancedMesh(base,m,items.length*4);
  group.name='The Deck · ceiling fans';group.receiveShadow=true;
  r.root.add(group);
  const mat=new T.Matrix4(),q=new T.Quaternion(),roll=new T.Euler(),p=new V(),d=new V(.948,.047,.157);
  let tick=0;
  function rotate(dt,near=false){
   tick+=dt;
   if(!near&&dt>0)return;
   for(let [j,[x,y,z]] of items.entries()){
    for(let k=0;k<4;k++){
     const a=.711*j+k*half+tick*(2.284+.321*(j%4));
     p.set(x+.551*Math.cos(a),y,z+.551*Math.sin(a));
     group.setMatrixAt(j*4+k,mat.compose(p,q.setFromEuler(roll.set(.132,a,0,'YXZ')),d))
    }
   }
   group.instanceMatrix.needsUpdate=true
  }
  rotate(0);
  group.computeBoundingSphere();
  r.ceilingFans=rotate
 }
 function lights(s,r,pendant){
  const spots=[];
  const fan=(x,z,y,h)=>{
   r.round(x,(y+h)*.5,z,.029,h-y,0x93968b);
   r.round(x,y+.073,z,.158,.177,0xd8d7cb);
   r.round(x,y-.066,z,.124,.065,0x70746a);
   spots.push([x,y,z])
  };
  for(let [x,z]of [[-8.236,-15.716],[-6.648,-8.172],[2.246,-13.162],[15.095,-18.734],[-10.039,.531]])fan(x,z,4.309,7.626);
  for(let [x,z]of [[-10.161,11.259],[-6.923,18.894],[1.012,23.69],[6.956,13.081],[10.261,22.538],[-11.542,22.526],[-18.24,20.129]])fan(x,z,1.478,z>17?5.46:4.481);
  for(let [x,z]of [[14.01,-11.278],[20.678,4.98],[19.177,-1.147]])fan(x,z,2.717,3.265);
  fans(r,spots);
  // Long white conduits and low pendant globes along the lower hall.
  for(let j=0;j<5;j++){
   const z=10.213+4.438*j,x0=-16.742+j*.677,x1=j===4?10.56:12.552;
   const h=j<2?3.117:4.733;
   for(let q of [-1,1])r.box((x0+x1)*.5,h,z+q*.133,x1-x0,.095,.089,white);
   for(let x=x0+.264;x<x1;x+=4.092){
    if(x>7.263&&z<16.567)continue;
    const top=z<17.844?3.316:5.23;
    r.round(x,(top+h)*.5,z,.037,Math.abs(top-h),metal);
    pendant(r,x,1.788+.171*(j%2),z,top,.277)
   }
  }
  for(let z of [-16.236,-10.49,-5.001,1.24]){
   for(let x of [-10.803,-5.083,2.693,8.719,14.184,18.073]){
    if(Math.hypot(x,z)<7.986||x>8.644&&z> -10.91)continue;
    pendant(r,x,4.257,z,R-.367,.316)
   }
  }
  // Dark board at the patio doorway.
  r.box(1.417,L+3.746,30.082,4.831,1.091,.156,ash);
  r.print.sign('TRAY   RETURN   ↑',1.417,L+3.746,29.986,4.674,1.043,PI,'#1b3533','#f4ede4','PLEASE   KEEP   TABLES   CLEAR');
  for(let x of [0,2.671])r.round(x,3.94,30.114,.04,4.119,iron)
 }
 const iron=0x454952;
 // Looking straight up in the College's 360° photograph reveals a
 // recessed opaque centre, lit at the rim, with three chains of folded
 // ornaments. Keep the upper weather shell separate from this ceiling.
 function mobile(r){
  const pal=[0xa2a690,0x926240,0x406e6b,0xb2aa6a,0x495e42,0xa89676,0xbc8b3a,
    0xb89e53,0x696b61,0x994b61,0x418a77,0xcc9438,0x53564a,0x9d9086];
  const pos=[],rgb=[];
  function face(p,q,t,col,f){
   let c=new T.Color(col).multiplyScalar(f);
   for(let x of [p,q,t]){pos.push(...x);rgb.push(c.r,c.g,c.b)}
  }
  for(let j=0;j<3;j++){
   const a=.169+j*tau/3,c=Math.cos(a),s=Math.sin(a);
   const arm=(u,h,v=0)=>[u*c-v*s,h,v*c+u*s];
   r.beam(arm(.011,5.507),arm(4.216,6.242),.014,0x574f46);
   r.beam(arm(4.202,6.242),arm(4.202,8.725),.009,0x898880);
   for(let i=0;i<5;i++){
    const k=(j*5+i)%pal.length,d=.473+.818*i,y=5.51+.1713*d,t=k*2.14+.783;
    const v=.459*Math.cos(t),h=.437*Math.sin(t);
    const p=arm(d-.463,y-.081),q=arm(d+.47,y+.081),u=arm(d+.104,y+h,v),z=arm(d-.111,y-h,-v);
    const pivot=arm(d,y-.136*Math.cos(t),.136*Math.sin(t));
    for(let [x,x1,m]of [[p,u,.79],[u,q,1.393],[q,z,.82],[z,p,1.244]]){
     face(x,x1,pivot,pal[k],m);
     const dot=f=>x.map((v,i)=>v*.425+x1[i]*f+pivot[i]*(.575-f)-.004*(i===1));
     face(dot(.365),dot(.432),x,pal[k],1.614)
    }
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  const m=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:54,specular:0x555047,emissive:0x191513});
  const o=new T.Mesh(g,m);o.name='The Deck · folded mobile';r.root.add(o)
 }
 function lightwell(s,r){
  // A bright slot backed by white concrete above the curved food board.
  for(let j=0;j<48;j++){
   const a=tau*(j+.5)/48,d=7.003,x=d*Math.cos(a),z=d*Math.sin(a);
   r.part('lamp',x,8.162,z,.927,.566,.059,0xf7fbf6,half-a);
   r.box(x,7.831,z,.943,.154,.143,white,half-a);
   r.box(x,8.671,z,.951,.462,.363,0xe3e0d8,half-a);
   r.box(x*.754,8.725,z*.754,.706,.531,.124,0xe3e1d6,half-a);
   r.box(x*.754,8.49,z*.754,.721,.056,.197,0xb8b5a9,half-a);
   r.box(x*.877,8.843,z*.877,.837,.164,1.715,0xe4e1d8,half-a);
   if(j%4===1){
    r.box(x,8.194,z,.258,1.273,.371,rim,half-a);
    const u=x*.878,v=z*.878;
    r.part('stool',u,8.586,v,.123,.372,.123,j%8===1?0x888783:0x645f58);
    r.part('lamp',u,8.391,v,.141,.019,.141,0xf9dfaf)
   }
  }
  const disk=new T.CircleGeometry(5.403,64);
  const m=new T.MeshBasicMaterial({color:0xd7d1c4,side:T.DoubleSide});
  const cover=new T.Mesh(disk,m);cover.rotation.x=half;
  cover.position.set(0,8.924,0);cover.name='The Deck · central recess';
  r.root.add(cover);r.skylight=m;mobile(r)
 }
 function build(s,r,pendant){
  green(s,r);shutters(s,r);lights(s,r,pendant);lightwell(s,r)
 }
 return {build}
})();
