'use strict';
// Close-range performances. All attachment points are in metres in the
// character's own moving frame. One shared draw for the instrument, another
// for the strap. No individual draw for each string, fret or tuning peg.
const StreetPose=(()=>{
 const cache=new Map(),leased=new Set();
 let mat;
 function tool(build){
  const points=[],normals=[],colors=[];
  const m=new T.Matrix4(),rot=new T.Quaternion(),e=new T.Euler(),w=new V(),n=new V(),scale=new V(),rgb=new T.Color();
  const add=(g,color,x=0,y=0,z=0,ax=0,ay=0,az=0,sx=1,sy=1,sz=1)=>{
   m.compose(w.set(x,y,z),rot.setFromEuler(e.set(ax,ay,az,'YXZ')),scale.set(sx,sy,sz));g.applyMatrix4(m);
   const p=g.attributes.position,a=g.attributes.normal,idx=g.index?.array;
   if(typeof color!=='function')rgb.set(color);
   for(let k=0;k<(idx?.length??p.count);k++){
    const i=idx?idx[k]:k;
    w.fromBufferAttribute(p,i);n.fromBufferAttribute(a,i);
    if(typeof color==='function')color(w,n,rgb);
    points.push(w.x,w.y,w.z);normals.push(n.x,n.y,n.z);colors.push(rgb.r,rgb.g,rgb.b)
   }
   g.dispose()
  };
  const plank=(color,x,y,z,b,h,d,...angles)=>add(new T.BoxGeometry(b,h,d),color,x,y,z,...angles);
  const rod=(color,x,y,z,X,Y,Z,r,sides=9,start=r)=>{
   const dir=new V(X-x,Y-y,Z-z),g=new T.CylinderGeometry(r,start,dir.length(),sides);
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),dir.normalize()));
   add(g,color,(x+X)*.5,(y+Y)*.5,(z+Z)*.5)
  };
  const cord=(color,path,r,steps=12)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>new V(...p))),steps,r,6,false),color);
  const oak=(p,n,c)=>c.set(0xaf6133).multiplyScalar(.924+.14*Math.sin(462*p.z+31*p.x)+.057*Math.cos(29*p.z+15*p.x));
  build({add,plank,rod,cord,oak});
  const g=new T.BufferGeometry();
  for(const [id,data]of [['position',points],['normal',normals],['color',colors]])g.setAttribute(id,new T.Float32BufferAttribute(data,3));
  g.computeBoundingSphere();return g
 }
 function model(name,fn){
  if(!cache.has(name))cache.set(name,tool(fn));
  mat??=new T.MeshStandardMaterial({roughness:.583,vertexColors:true,side:T.DoubleSide,envMapIntensity:.411});
  const mesh=new T.Mesh(cache.get(name),mat);
  mesh.receiveShadow=true;mesh.name=name;
  return mesh
 }
 function acoustic({add,plank,rod,cord}){
  const mahogany=0x78311a,walnut=0x471d12,rose=0x341d1c,cream=0xffebb2,ebony=0x19121a,brass=0xc39048,nickel=0xcac9bc;
  const shell=new T.Shape();
  shell.moveTo(-.251,0);
  for(const k of [1,-1]){
   const arc=(x,y,z,v,p,q)=>shell.bezierCurveTo(x*k,y*k,z*k,v*k,p*k,q*k);
   if(k===1){
    arc(-.251,.176,-.132,.236,-.003,.177);
    arc(.082,.129,.089,.141,.145,.152);
    arc(.222,.16,.254,.077,.254,0)
   }else{
    shell.bezierCurveTo(.254,-.077,.222,-.16,.145,-.152);
    shell.bezierCurveTo(.089,-.141,.082,-.129,-.003,-.177);
    shell.bezierCurveTo(-.132,-.236,-.251,-.176,-.251,0)
   }
  }
  const contour=(shape,d,bevel=.0012)=>new T.ExtrudeGeometry(shape,{depth:d,curveSegments:12,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2});
  const side=(p,n,c)=>c.set(mahogany).multiplyScalar(.82+.17*Math.cos(14.*p.x+61.*p.y)+.086*Math.sin(p.z*433.+12.*p.x));
  add(contour(shell,.103,.0035),side,0,0,-.053);
  // Bound edge, radial burst and spruce grain. The thin top is an actual
  // separate curved panel so the cream edge remains visible in profile.
  const contourPts=shell.getPoints(25);
  for(const z of [-.052,.052])add(new T.TubeGeometry(new T.CatmullRomCurve3(contourPts.slice(0,-1).map(p=>new V(p.x,p.y,z)),true),94,.00284,5,true),cream);
  const seedColor=new T.Color(0xf2b362),edge=new T.Color(0x8d3513);
  // Tessellate inward in elliptical rings for the soundboard gradient.
  const face=[];
  for(let j=0;j<14;j++)for(let i=1;i<contourPts.length;i++){
   const a=contourPts[i-1],b=contourPts[i];
   for(const [p,t] of [[a,j],[a,j+1],[b,j+1],[a,j],[b,j+1],[b,j]]){
    const gain=1-t/14;
    face.push(.015+(p.x-.015)*gain,p.y*gain,.054)
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(face,3));g.computeVertexNormals();
  add(g,(p,n,c)=>{
   const r=Math.hypot(p.x*3.66,p.y*4.77),v=clamp((r-.51)*2.181,0,1);
   c.copy(seedColor).lerp(edge,v*v*.893).multiplyScalar(1+.034*Math.sin(417.*p.y+3*p.x)+.027*Math.sin(865.*p.y))
  });
  const disk=(x,y,z,r,color,d=.00069,N=40)=>rod(color,x,y,z,x,y,z+d,r,N);
  for(const [i,[r,color]] of [[.0628,walnut],[.0614,cream],[.0594,rose],[.0562,brass],[.0547,ebony],[.053,cream],[.051,walnut],[.0481,0x0f090b]].entries()){
   disk(.066,0,.054+i*.00056,r,color)
  }
  for(let i=0;i<18;i++){
   const a=2*PI*i/18;disk(.066+.058*Math.cos(a),.058*Math.sin(a),.0568,.00112,cream,.00039,5)
  }
  const guard=new T.Shape();
  guard.moveTo(-.03,-.029);guard.bezierCurveTo(.034,-.073,.072,-.078,.142,-.047);
  guard.bezierCurveTo(.113,-.114,.067,-.097,.021,-.122);
  guard.bezierCurveTo(-.064,-.163,-.093,-.067,-.03,-.029);
  add(contour(guard,.002,.0004),0x53271d,0,0,.0546);
  plank(rose,-.103,0,.061,.043,.172,.013);
  plank(cream,-.099,0,.0711,.0056,.081,.006,0,0,-.044);
  rod(walnut,.185,0,.034,.658,0,.043,.0217,14,.0296);
  plank(brass,.405,0,.053,.494,.059,.009);
  plank(rose,.405,0,.063,.495,.056,.012);
  plank(cream,.651,0,.069,.005,.057,.013);
  const fret=i=>.651-.749*(1-Math.pow(2,-i/12));
  for(let i=1;i<=18;i++){
   plank(nickel,fret(i),0,.0704,.00181,.054,.00191);
   if([3,5,7,9,12,15,17].includes(i)){
    const x=(fret(i)+fret(i-1))*.5;
    for(const y of i===12?[-.009,.009]:[0])disk(x,y,.0693,.00305,cream,.0006,9)
   }
  }
  const head=new T.Shape();
  head.moveTo(.652,.021);head.lineTo(.687,.037);head.lineTo(.81,.045);head.lineTo(.824,.032);
  head.quadraticCurveTo(.805,0,.824,-.032);
  head.lineTo(.81,-.045);head.lineTo(.687,-.037);head.lineTo(.652,-.021);head.closePath();
  add(contour(head,.019,.002),mahogany,0,0,.035,.0,.039);
  for(let sign of [-1,1])for(let j=0;j<3;j++){
   const x=.701+j*.044,y=sign*(.025+.001*j),z=.054-x*.039;
   rod(brass,x,y,z-.027,x,y,z+.011,.006,10);
   rod(nickel,x,y,z-.017,x,y+.032*sign,z-.017,.0038,6);
   add(new T.SphereGeometry(.0112,8,6),cream,x,y+.036*sign,z-.017,0,0,.11,1,.53,.808);
   const level=sign*(.022-.0088*j),end=level*.935;
   disk(-.113,1.35*level,.068,.00321,cream,.003,9);
   const wire=j===0?0xf4df9f:0xece0c9;
   rod(wire,-.114,level*1.35,.075,.651,end,.075,j?.00048:.00069,4);
   rod(wire,.651,end,.075,x,y,z+.004,.00058,4)
  }
  rod(cream,.719,0,.031,.753,0,.031,.002,5);
  rod(cream,.733,-.008,.031,.746,.008,.031,.0017,5)
 }
 function bench({plank,rod,oak}){
  const metal=0x243e40,iron=0x385254;
  for(let i=0;i<6;i++)plank(oak,0,.459,-.215+i*.081,1.673,.047,.068);
  for(let k=0;k<4;k++)plank(oak,0,.636+k*.101,-.289-k*.015,1.662,.086,.044,-.148);
  for(const s of [-1,1]){
   const x=s*.674;
   plank(metal,x,.401,-.021,.084,.065,.512);
   for(const side of [-1,1]){
    plank(iron,x,.183,-.016+side*.169,.053,.411,.069,.127*side);
    plank(metal,x,-.009,-.016+side*.196,.091,.046,.094)
   }
   plank(iron,x,.667,-.306,.041,.632,.049,-.145);
   for(let k=0;k<4;k++){
    const y=.636+k*.101,z=-.289-k*.015;
    rod(0x817461,x,y,z,x,y,z+.025,.0068,7)
   }
   plank(iron,x,.559,.145,.029,.251,.037);
   plank(iron,x,.677,-.032,.041,.028,.433)
  }
  plank(metal,0,.329,-.172,1.431,.044,.043)
 }
 function volume({add,plank,rod},variant){
  const cover=[0x135e62,0xa24326,0x45355e,0x2a437a][variant],paper=0xffedc7;
  // Local X opens to the reader's left. The spine lies along local Z.
  for(const side of [-1,1]){
   const h=.088*side,x=.078*side;
   plank(cover,x,-.0095,0,.16,.004,.217,0,0,h);
   plank(paper,x,.0004,0,.152,.016,.206,0,0,h);
   for(let j=0;j<3;j++)plank(0xe4d3b1,side*.152,j*.0034,.0,.0005,.00052,.205);
   for(let j=0;j<16;j++){
    if(!j||j===7||j===12)continue;
    const d=.112-(j%5===0?.021:0);
    plank(j===1?cover:0x786445,x,.0095,.093-j*.01135,d,j===1?.00214:.00068,j===1?.0047:.00125,0,0,h)
   }
   plank(cover,x,-.0121,-.012,.086,.001,.138,0,0,h)
  }
  rod(cover,0,-.012,-.109,0,-.012,.109,.0082);
  plank(0xe45738,.041,.008,-.061,.011,.002,.132,0,0,.09)
 }
 function ribbon(cols,rows,name,color){
  // Small dynamic surfaces for the shoulder strap and the turning leaf.
  const g=new T.BufferGeometry(),indices=[],uv=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   uv.push(i/cols,j/rows);
   if(!j||!i)continue;
   const n=j*(cols+1)+i;
   indices.push(n-cols-2,n-cols-1,n,n,n-1,n-cols-2)
  }
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(3*uv.length/2),3).setUsage(T.DynamicDrawUsage));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  const m=new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.74});
  const o=new T.Mesh(g,m);
  o.frustumCulled=false;o.name=name;o.receiveShadow=true;
  return o
 }
 function update(obj,fn){
  const geom=obj.geometry,uv=geom.attributes.uv,p=geom.attributes.position;
  for(let i=0;i<p.count;i++){
   const v=fn(uv.getX(i),uv.getY(i),i);
   p.setXYZ(i,v.x,v.y,v.z)
  }
  p.needsUpdate=true;geom.computeVertexNormals()
 }
 function group(a,p){
  if(a.street?.owner===p)return a.street;
  if(a.street)release(a);
  const u=a.street={owner:p,time:0,blend:0};
  leased.add(a);
  if(p.habit==='singer'){
   if(typeof StageKit==='undefined'||!StageKit.mount(a,p,u))u.prop=model('Folk guitar',acoustic);
   u.strip=ribbon(1,27,'Leather strap',0x421d14);
   a.root.add(u.prop,u.strip)
  }else if(p.habit==='reading'){
   const variant=p.serial%4;
   u.prop=model('Pocket novel '+variant,t=>volume(t,variant));
   u.strip=ribbon(14,6,'Turning leaf',0xffefc9);
   u.prop.add(u.strip);a.root.add(u.prop);
   u.bench=model('Courtyard bench',bench);
   u.bench.position.set(p.x,p.y-.008,p.z);u.bench.rotation.y=PI-p.h;
   const base=a.root.parent||a.root;base.add(u.bench);
   u.shade=FleetArt.shadow(1.86,.881,.72);
   u.shade.position.copy(u.bench.position);u.shade.position.y=p.y+.014;
   u.shade.rotation.y=PI-p.h;
   base.add(u.shade)
  }
  return u
 }
 function release(a){
  const g=a.street;if(!g)return;
  for(const obj of [g.prop,g.strip,g.bench,g.shade,g.base])obj?.removeFromParent();
  for(const obj of [g.strip,g.shade,g.shadow])if(obj){obj.geometry.dispose();obj.material.dispose()}
  leased.delete(a);a.street=null
 }
 function clear(){for(const a of leased)release(a)}
 function silence(a,p){
  const u=a.street;
  if(!u)return;
  if(u.prop)u.prop.visible=false;
  if(u.base)u.base.visible=false;
  if(u.strip)u.strip.visible=false;
  u.blend=0;
 }
 function blend(a,b,t){return a+(b-a)*clamp(t,0,1)}
 function fade(a,b,x){const d=clamp((x-a)/(b-a),0,1);return d*d*(3-2*d)}
 function local(a,n){return a.root.worldToLocal(Posture.pos(a,n))}
 function mark(a){
  // The standing clip outside the gait solver needs exactly the same
  // one-frame restore as the normal foot and arm solvers.
  if(a.posed)return;
  a.posed=true;a.lastHip.copy(a.bones.hips.position);
  for(const k in a.strideBase)a.strideBase[k].last.copy(a.bones[k].quaternion)
 }
 function turn(a,n,rx,ry,rz){
  const b=a.bones[n];b.rotateX(rx);b.rotateY(ry);b.rotateZ(rz);
  b.updateMatrixWorld(true)
 }
 // Reach with a two-link elbow solver, then align the row of knuckles.
 // A partial turn of the forearm absorbs most of the wrist rotation.
 function hand(a,side,wrist,pole,along,across,inward,bends,stretch=1){
  const suffix=side>0?'_L':'_R',w='hand'+suffix,arm='forearm'+suffix;
  const origin=local(a,w);
  if(stretch<1)wrist=origin.lerp(wrist,stretch);
  Posture.arm(a,a.root,side,wrist.clone(),pole.clone(),along.clone());
  if(a.distant)return;
  const key=name=>name+suffix;
  const dir=Posture.pos(a,key('middle_01')).sub(Posture.pos(a,w)).normalize();
  const edge=Posture.pos(a,key('index_01')).sub(Posture.pos(a,key('pinky_01')));
  const flat=v=>v.addScaledVector(dir,-v.dot(dir)).normalize();
  const axis=flat(edge),q=a.root.getWorldQuaternion(new T.Quaternion());
  const target=flat(across.clone().applyQuaternion(q));
  const roll=Math.atan2(dir.dot(axis.clone().cross(target)),axis.dot(target));
  const bone=a.bones[w],elbow=a.bones[arm];
  const goal=new T.Quaternion().setFromAxisAngle(dir,roll).multiply(bone.getWorldQuaternion(new T.Quaternion()));
  const alongArm=Posture.pos(a,w).sub(Posture.pos(a,arm)).normalize();
  const shared=clamp(roll*.47,-.998,.998);
  elbow.rotateOnAxis(alongArm.applyQuaternion(elbow.getWorldQuaternion(new T.Quaternion()).invert()),shared);
  elbow.updateMatrixWorld(true);
  bone.quaternion.copy(elbow.getWorldQuaternion(new T.Quaternion()).invert().multiply(goal));bone.updateMatrixWorld(true);
  if(a.simple)return;
  const toward=inward.clone().applyQuaternion(q).normalize();
  const finger=['index','middle','ring','pinky'];
  const v=new V();
  for(let k=0;k<4;k++){
   const id=finger[k],f=key(id+'_01'),m=key(id+'_02'),t=key(id+'_03');
   const curl=bends[k],spread=(1.48-k)*.058;
   const bend=(scale)=>v.copy(dir).multiplyScalar(Math.cos(curl*scale)).addScaledVector(toward,Math.sin(curl*scale)).addScaledVector(target,spread).normalize();
   a.aim(f,m,bend(.661));a.aim(m,t,bend(1.453));
   const tip=a.bones[t];
   if(tip){
    const spin=dir.clone().cross(toward).normalize().applyQuaternion(tip.getWorldQuaternion(new T.Quaternion()).invert());
    a.before.push([tip,tip.quaternion.clone()]);
    tip.rotateOnAxis(spin,curl*.306);tip.updateMatrixWorld(true)
   }
  }
  const thumb=dir.clone().multiplyScalar(.637).addScaledVector(target,.585).addScaledVector(toward,.591).normalize();
  a.aim(key('thumb_01'),key('thumb_02'),thumb);
  a.aim(key('thumb_02'),key('thumb_03'),dir.clone().addScaledVector(toward,.912).addScaledVector(target,-.157))
 }
 // Turn the fingertips relative to the instrument instead of continuing
 // through it. Re-use the hand solver's restore stack for every digit.
 function digit(a,k,name,d1,d2){
  if(a.simple||a.distant)return;
  const side=k>0?'_L':'_R';
  const bone=i=>name+'_0'+i+side;
  a.aim(bone(1),bone(2),d1.applyQuaternion(a.root.quaternion));
  a.aim(bone(2),bone(3),d2.applyQuaternion(a.root.quaternion))
 }
 function points(p,t){
  let i=0;
  while(i+2<p.length&&p[i+1][0]<t)i++;
  const l=p[i],r=p[i+1],u=fade(l[0],r[0],t);
  return blend(l[1],r[1],u)
 }
 function play(a,p,u,t,d){
  const body=u.prop;
  const beat=t/.75,count=Math.floor(beat),phase=beat%1;
  const pickup=.031*Math.sin(t*1.832+p.step)+.019*Math.sin(beat*PI);
  const side=Math.sin(beat*.5*PI-.6);
  const pulse=Math.cos(phase*tau);
  const phrase=(t%3)/3;
  const look=fade(.565,.729,phrase)*(1.-fade(.892,1.,phrase));
  const small=d>11||a.simple;
  // A shallow weight transfer in time with the song. The left hand changes
  // fret close to the bar line rather than sliding at a constant speed.
  turn(a,'chest',.024+.014*pulse,.096+pickup,.038*side);
  turn(a,'head',.042+.091*look+.031*pulse,-.116+.217*look-.061*side,-.061*side);
  if(u.base)StageKit.level(a,p,u,d);
  const chest=local(a,'chest'),belly=local(a,'hips');
  const factor=clamp(.26+.953*a.armScale,.892,1.);
  const size=factor*(FaceStudio.female(a.fit)?.931:.976);
  body.scale.setScalar(size);
  body.position.set(chest.x-.109*size+.015*side,belly.y+.179*size+.008*pulse,.208+chest.z*.625+.002*pulse);
  body.rotation.set(-.151+.014*pulse,-.117+pickup,.226+.036*side,'YXZ');
  body.updateMatrixWorld(true);
  const at=(x,y,z)=>new V(x,y,z).multiplyScalar(size).applyQuaternion(body.quaternion).add(body.position);
  const vector=(x,y,z)=>new V(x,y,z).applyQuaternion(body.quaternion);
  const down=(count%2===1?.089:.062);
  const stroke=points([[0,-.014],[.135,-down],[.351,.041],[.503,-.016],[.594,-.043],[.829,.073],[1,-.014]],phase);
  const pulseFret=fade(.831,.994,phase);
  const fret=[.487,.487,.507,.523,.555,.563,.53,.493,.522,.541,.533,.546,.476,.476,.541,.536];
  const pick=i=>fret[(Math.floor(i/2)+16)%16];
  const x=blend(pick(count),pick(count+1),pulseFret);
  const bass=.004*Math.sin(count*.91);
  // Wrist targets are relative to the instrument. The right index reaches
  // the rosette and the other hand wraps around the underside of the neck.
  hand(a,-1,at(u.electric?-.098:-.049,.051+stroke,u.guitar?.131:.146),new V(-.972,.218,-.192),vector(.929,-.46+.81*stroke,-.169),
   vector(.456,.882,-.124),vector(-.112,-.108,-1),[.502,.593,.644,.736]);
  hand(a,1,at(x-.033,-.099+bass,.004),new V(.467,-.971,-.306),vector(.279,.46,.836),
   vector(.98,-.116,-.283),vector(-.083,.934,-.284),
   [.702+.23*look,1.15+.174*pulse,1.08+.126*side,.839+.091*side]);
  if(!small){
   digit(a,1,'thumb',vector(.22,.847,-.561),vector(.14,.943,-.291));
   digit(a,-1,'thumb',vector(.78,.37,-.336),vector(.67,-.132,-.426));
   for(let [i,n]of ['index','middle','ring','pinky'].entries()){
    const spread=.13-.075*i;
    digit(a,1,n,vector(spread,.96,.294),vector(-.122,.653,-.726));
   }
   a.focus.value.x+=.0018*look;a.focus.value.y-=.00147*look;
   const shoulder=local(a,'upperarm_L'),neck=local(a,'neck');
   const path=new T.CatmullRomCurve3([
    at(-.245,.005,.001),new V(-.226,belly.y+.225,-.026),
    new V(-.151,chest.y-.071,-.111),new V(.047,chest.y+.003,-.121),
    new V(shoulder.x*.723,shoulder.y+.046,-.103),
    new V(shoulder.x*.689,neck.y-.011,.012),
    new V(shoulder.x*.676,shoulder.y+.012,.097),
    new V(.114,chest.y-.012,.158),at(.215,u.electric?.081:.017,-.041)
   ]);
   update(u.strip,(s,v)=>{
    const pt=path.getPoint(v),k=(s-.5)*.047;
    const side=fade(.272,.551,v);
    return pt.add(new V(k*side,k*(1-side),k*.114))
   })
  }
  u.strip.visible=!small
 }
 function read(a,p,u,t,d){
  const body=u.prop;
  const half=(t+p.step*.563)%8.42;
  const page=fade(6.823,7.954,half);
  const prep=fade(6.322,6.891,half)*(1-fade(7.969,8.399,half));
  const bob=Math.sin(t*1.072+p.step);
  const angle=1.373*page;
  const height=.901+.007*bob+.014*prep;
  const study=local(a,'hips');
  const opened=height+(a.armScale-.794)*.066;
  // The cover points outwards. The page pivots around the spine and bends
  // more at the free corner, just ahead of the turning hand.
  body.position.set(study.x*.21,opened,.369+.014*bob);
  body.rotation.set(-.493+.021*bob,.034*Math.sin(t*.591),.021*bob,'YXZ');body.updateMatrixWorld(true);
  const at=(x,y,z)=>new V(x,y,z).applyQuaternion(body.quaternion).add(body.position);
  const vector=(x,y,z)=>new V(x,y,z).applyQuaternion(body.quaternion);
  const leaf=(s,v)=>{
   const bend=page*PI-.234*Math.sin(page*PI)*(s+.562*v);
   const lift=Math.sin(PI*page)*s*(.028*v+.018*Math.sin(s*PI));
   return new V(s*.151*Math.cos(bend),.0034+.013*s+lift+.148*s*Math.sin(bend),(v-.5)*.201+.021*Math.sin(bend)*s)
  };
  u.strip.visible=page>0&&page<1&&!a.simple;
  if(u.strip.visible)update(u.strip,leaf);
  for(const k of [-1,1]){
   const target=at(k*.172,-.042,-.091);
   if(k>0&&prep){
    const tip=leaf(.858,.371).add(new V(.062,.015,-.051));
    target.lerp(at(tip.x,tip.y,tip.z),prep)
   }
   const contact=k===1?prep:0;
   hand(a,k,target,new V(k*.979,-.698,-.38),
    vector(-k*(.27+.41*contact),.124-.61*contact,.869),vector(-k,.107,-.178),
    vector(-k*.072,.758-contact*1.683,.324),[.195,.161,.196,.388]);
   if(!a.simple&&contact<.171){
    for(const [i,n]of ['index','middle','ring','pinky'].entries()){
     const u=.084+i*.079;
     digit(a,k,n,vector(-k*u,.037+i*.051,.976),vector(-k*.224,.067+i*.082,.933))
    }
    digit(a,k,'thumb',vector(-k*.698,.13,-.072),vector(-k*.747,.04,.138))
   }
  }
  if(!p.inTalk){
   a.focus.value.y=-.00158;
   a.focus.value.x=lerp(-.0011,.0012,((t+p.step)*.71)%1);
   turn(a,'head',.027+.041*prep,.018*Math.sin(t*3.)-.081*prep*Math.cos(angle*2),-.024)
  }
 }
 function clap(a,p,t){
  const phase=t/.75,step=phase%1,second=Math.floor(phase)%2;
  const clap=1.-fade(.01,second?.477:.275,Math.min(step,1-step));
  const pos=local(a,'chest'),h=pos.y+.027*Math.sin(t*4.147);
  turn(a,'head',.041*Math.cos(t*8.331),.08*Math.sin(t*2.13),.047*Math.sin(t*1.76));
  turn(a,'chest',.003,.07*Math.sin(t*2.02),.021*Math.sin(t*4.18));
  for(const k of [-1,1]){
   const wrist=new V(pos.x+k*(.204-.157*clap),h-.054+.019*k,.293+.079*clap);
   hand(a,k,wrist,new V(k*.911,-.812,-.13),new V(-k*(.47-.395*clap),.789,.452),
    new V(-.21*k,.483,-.876),new V(-k,.117,-.181),[.136,.154,.177,.187])
  }
  if(a.mood)a.mood.value.z=.839
 }
 function exercise(a,p,t,n,reach,wave){
  // CMU 77_21 and 114_12. Derive the wrist from the two recorded
  // directions and the current rig's lengths, not the actor's height.
  const clip=reach?'stretch':'rotate';
  const u=clamp(n/(reach?6.1:5.08),0,1);
  const phase=reach?.206+.794*(1-Math.cos(2*PI*u))*.5:u;
  const weight=fade(0,.135,u)*(1.-fade(.858,1.,u));
  let upper;
  for(const k of [-1,1]){
   const track=Capture.gesture(clip,phase,k,a.exerciseTrack??null,false);
   a.exerciseTrack=track;
   const {upper:arm,fore,hand:palm}=track;
   upper=track;
   const shoulder=local(a,'upperarm_'+(k>0?'L':'R'));
   const wrist=shoulder.clone().addScaledVector(arm,.343*a.armScale).addScaledVector(fore,.301*a.armScale);
   wrist.x=k*Math.max(.087+.012*Math.cos(t),k*wrist.x);
   if(reach)wrist.z=Math.max(wrist.z,.231-.116*fade(shoulder.y+.131,shoulder.y+.441,wrist.y));
   if(!reach)wrist.x=k*Math.max(.266,k*wrist.x);
   if(k<0&&wave)wrist.lerp(shoulder.clone().add(new V(-.148,.356,.144)),wave);
   const elbow=arm.clone().add(new V(k*.142,0,-.084)).normalize();
   const grasp=fore.clone().lerp(palm,.247).normalize();
   const settle=shoulder.clone().add(new V(k*.099,-.591*a.armScale,.078));
   if(weight<1)wrist.lerp(settle,1-weight);
   grasp.lerp(new V(.072*k,-1,.135),1-weight).normalize();
   hand(a,k,wrist,elbow,grasp,new V(.121*-k,.118,.931),new V(-k,.02,-.086),[.147,.231,.335,.432])
  }
  turn(a,'chest',-.042*weight,upper.yaw*weight*.45,upper.roll*weight*.41);
  turn(a,'head',-(.148+.037*Math.sin(t))*weight,.052*Math.sin(t),-.046*upper.roll*weight);
  if(a.mood)a.mood.value.y=.049+.043*weight+.037*Math.sin(t*1.64)
 }
 function workout(a,p,t){
  // Slow alternating reaches, then two full shoulder rolls, with an exhale
  // during the stretch. The hand follows a continuous arc in front.
  const cycle=(t+p.step*.958)%25.63;
  const time=Math.min(14.45,cycle);
  const roll=fade(8.24,9.082,time)*(1-fade(13.628,14.441,time));
  const wave=p.cheer>StreetLife.clock?fade(.0,.78,p.cheer-StreetLife.clock)*fade(3.7,2.86,p.cheer-StreetLife.clock):0;
  if(cycle>=14.45&&typeof Capture!=='undefined'){
   const reach=cycle>=19.53;
   exercise(a,p,t,cycle-(reach?19.53:14.45),reach,wave);return
  }
  const settle=Math.sin(t*1.56);
  const bend=x=>fade(.14,1.62,x)*(1.-fade(2.78,4.091,x));
  const side=bend(time)-bend(time-4.102);
  turn(a,'spine',-.017,side*.039,side*.085);
  turn(a,'chest',-.032+.027*settle,-.066*side,.114*side);
  turn(a,'head',-.033*settle,-.16*side,.097*side);
  const q=2*PI*(time-8.77)/2.31;
  for(const k of [1,-1]){
   const arm=k>0?'L':'R',shoulder=local(a,'upperarm_'+arm);
   const f=bend(time-(k>0?0:4.102));
   const cross=.206*fade(.57,.99,f);
   const angle=f*3.316+roll*(1.286+.462*Math.cos(q))+(k<0?wave*2.761:0);
   const span=.633*a.armScale;
   const rise=.046*(1.-f)+.075*roll;
   const x=k*(span*(.089+.586*Math.sin(angle))-.38*cross+rise);
   const y=span*(-.926*Math.cos(angle)+(k<0?wave*.053:0));
   const z=.093+.318*Math.sin(angle)*.889+roll*.244*Math.sin(q)+(k<0?.042*wave:0);
   const fore=new V(x,y,z);
   if(fore.length()>.998*span)fore.setLength(span*.998);
   const handDir=new V(k*(.139-.365*f+.688*Math.sin(angle)+(k<0?.41*wave*Math.sin(7.16*t):0)),-.912*Math.cos(angle),.136+.428*Math.sin(angle)+roll*.223);
   hand(a,k,shoulder.add(fore),new V(k*.891,-.611,-.822),handDir,
    new V(.125*-k,.156,.87),new V(-k,0.,-.06),[.32-.161*f,.38-.217*f,.443-.213*f,.508-.279*f]);
  }
  if(a.mood)a.mood.value.y=.043+.034*settle+.099*Math.abs(side)
 }
 function explain(a,p,sign,amp,time){
  if(!amp||a.simple||!a.posed)return;
  const k=sign>0?-1:1;
  const w=local(a,k>0?'hand_L':'hand_R');
  const h=local(a,'chest');
  const take=fade(.056,.429,time)*(1-fade(1.924,2.51,time));
  const to=new V(k*(.264+.076*amp),h.y-.186+.061*amp,.327+.053*Math.sin(5.42*time));
  const pole=new V(k*.61,-.6,-.873);
  const palm=new V(-.23*k,-.641+take*.958,.49+take*.516);
  if(typeof Capture!=='undefined'){
   // Short conversational beats. The partner takes the opposite role.
   const audience=(p.partner??0)===1;
   const src=Capture.gesture(audience?'listen':'tell',time/2.48,k,a.pairTrack??null,audience?k<0:k>0);
   a.pairTrack=src;
   const shoulder=local(a,k>0?'upperarm_L':'upperarm_R');
   const target=shoulder.addScaledVector(src.upper,.343*a.armScale).addScaledVector(src.fore,.301*a.armScale);
   target.x=k*clamp(target.x*k,.114,.513);target.z=Math.max(.193,target.z);
   to.lerp(target,.674);
   pole.lerp(src.upper,.56*take);
   palm.lerp(src.hand,.379*take);
   turn(a,'chest',0,src.yaw*.324*take,src.roll*.331*take)
  }
  const motion=w.lerp(to,take*.941);
  hand(a,k,motion,pole,palm,new V(k,.792,.28),new V(-k*.223,.983,-.151),[.219,.342,.386,.57]);
  turn(a,'head',.024*amp,.028*amp,.047*k*take)
 }
 function frame(a,p,dt,bar,d){
  if(!a.fit||!a.mood)return;
  const u=group(a,p);
  mark(a);
  if(u.prop)u.prop.visible=true;
  a.root.updateMatrixWorld(true);
  if(p.habit==='singer')play(a,p,u,bar,d);
  else if(p.habit==='reading')read(a,p,u,StreetLife.clock,d);
  else if(p.habit==='fan')clap(a,p,bar);
  else if(p.habit==='warmup')workout(a,p,StreetLife.clock);
  a.root.updateMatrixWorld(true)
 }
 return {frame,explain,clear,release,silence,leased}
})();
