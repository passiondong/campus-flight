'use strict';
// Articulated, instanced figures. Metres in a local coordinate frame, +X forward.
// Every active limb uses a joint transform. The planted foot moves backwards in
// the body frame at precisely the forward speed during the stance phase.
let people={},groupsOfPeople=[],peopleVisible=0;
const capPeople=180,porcelain=0xf1eee6;
function personParts(){
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 function make(key,fn,quantity=1){
  const m=new ModelParts();
  function ring(x,y,z,w,d,count=8){
   return Array.from({length:count},(_,i)=>[x+Math.cos(i*tau/count)*w,y,z+Math.sin(i*tau/count)*d])
  }
  function form(sections,col=0xffffff,count=8){
   const part=sections.map(([x,y,w,d,z=0])=>ring(x,y,z,w,d,count));
   for(let i=1;i<part.length;i++)m.loft(part[i-1],part[i],col);
   const a=part[0],b=part.at(-1);
   for(let i=1;i<count-1;i++){m.tri(a[0],a[i],a[i+1],col);m.tri(b[0],b[i+1],b[i],col)}
  }
  fn(form,m);
  const mesh=new T.InstancedMesh(m.geometry(),mat,capPeople*quantity);
  mesh.name='Campus life · '+key;world.add(mesh);mesh.castShadow=false;mesh.receiveShadow=true;
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;
  people[key]=mesh;groupsOfPeople.push(mesh)
 }
 make('top',form=>form([[0,-.049,.141,.182],[0,.248,.117,.171],[0,.466,.14,.217],[.003,.565,.115,.182],[.002,.601,.086,.088]]));
 make('face',(form,m)=>{
  form([[0,-.076,.066,.065],[0,.067,.071,.074]]);
  form([[.034,.029,.066,.057],[.02,.103,.103,.089],[.003,.197,.109,.093],[.003,.248,.072,.064]]);
  form([[-.034,.099,.079,.089],[-.008,.197,.126,.106],[-.023,.263,.104,.087],[-.03,.293,.038,.035]],0x302923);
  for(let h of [-1,1]){
   m.cuboid(.111,.136,.041*h,.012,.011,.019,0x392f2a);
   m.cuboid(-.039,.139,h*.088,.056,.089,.024,0x302923)
  }
  m.cuboid(.119,.105,0,.027,.029,.029,0xe6d2c1)
 });
 make('ponytail',form=>form([[-.15,-.108,.056,.047],[-.133,.134,.061,.084],[-.093,.215,.05,.078]],0x2e2420,6));
 make('helmet',(form,m)=>{
  form([[0,.185,.148,.117],[0,.276,.116,.105],[-.01,.313,.071,.06]]);
  m.cuboid(.04,.212,0,.236,.018,.237,0x444648);
  for(let v of [-1,1])m.cuboid(.01,.296,v*.047,.16,.02,.021,0x554a42)
 });
 make('bag',(form,m)=>{
  form([[-.179,.094,.066,.124],[-.198,.253,.084,.148],[-.192,.457,.075,.154],[-.141,.522,.046,.115]]);
  m.cuboid(-.273,.222,0,.035,.139,.234,0xd1d3cd);
  m.cuboid(-.293,.269,0,.005,.011,.224,0x433f37);
  for(let side of [-1,1]){
   m.cuboid(.08,.414,.138*side,.047,.318,.05,0x8f8b88);
   m.cuboid(-.036,.564,.131*side,.238,.026,.045,0x9d9d9b)
  }
 });
 make('leg',form=>form([[0,-.99,.074,.062],[0,-.41,.087,.083],[0,.04,.099,.087]],0xffffff,6),2);
 make('calf',form=>form([[0,-1,.049,.047],[0,-.376,.066,.061],[0,.065,.076,.063]],0xffffff,6),2);
 make('shoe',(form,m)=>{
  form([[.055,-.08,.137,.059],[.054,-.052,.135,.058]],0xd9d5c8);
  form([[.055,-.053,.135,.056],[.046,-.009,.113,.055],[-.018,.031,.062,.049]],0xffffff)
 },2);
 make('sleeve',form=>form([[0,-1.04,.057,.064],[0,-.19,.083,.076],[0,.12,.054,.053]],0xecf0ef,6),2);
 make('forearm',form=>{
  form([[0,-1,.039,.033],[0,-.3,.052,.045],[0,.072,.053,.051]],0xffffff,6)
 },2);
 make('hand',form=>form([[.012,-.086,.029,.026],[.009,-.031,.041,.036],[0,.042,.029,.032]],0xffffff,6),2);
 make('scarf',form=>form([[0,.535,.139,.127],[0,.643,.114,.113],[0,.661,.087,.079]],0xffffff,8));
 make('umbrella',(form,m)=>{
  const n=16;
  const pt=(i,r,y)=>[r*Math.cos(i*tau/n),y,r*Math.sin(i*tau/n)];
  for(let i=0;i<n;i++){
   const c=i%2?0xd7d9da:0xffffff;
   m.quad(pt(i,.62,0),pt(i,.38,.176),pt(i+1,.38,.176),pt(i+1,.62,0),c);
   m.tri(pt(i,.38,.176),[0,.24,0],pt(i+1,.38,.176),c)
  }
  m.cuboid(0,-.284,0,.018,1.122,.018,0x888c8c);
  m.cuboid(0,-.812,0,.039,.171,.039,0x383b39)
 });
 make('cycle',(form,m)=>{
  const wheel=0x272c32,tyre=0x353b42,steel=0x888e90;
  function rod(p,q,r,col){
   const a=new V(...p),b=new V(...q),axis=b.clone().sub(a).normalize();
   let u=axis.clone().cross(Math.abs(axis.y)>.9?new V(1,0,0):new V(0,1,0)).normalize().multiplyScalar(r);
   let v=axis.clone().cross(u);
   const ox=[u,v,u.clone().negate(),v.clone().negate()],f=x=>ox.map(o=>x.clone().add(o).toArray());
   m.loft(f(a),f(b),col)
  }
  for(let h of [-1,1]){
   const x=h*.549,hub=[x,.337,0],n=19;
   const pt=(i,r,z)=>[x+r*Math.sin(i*tau/n),.337+r*Math.cos(i*tau/n),z];
   for(let i=0;i<n;i++){
    m.quad(pt(i,.336,-.021),pt(i,.336,.021),pt(i+1,.336,.021),pt(i+1,.336,-.021),wheel);
    for(let side of [-1,1])m.quad(pt(i,.333,side*.021),pt(i,.303,side*.021),pt(i+1,.303,side*.021),pt(i+1,.333,side*.021),tyre);
    if(i%2===0)m.tri(hub,pt(i,.311,0),pt(i+.066,.311,0),steel)
   }
   rod(hub,[h<0?-.198:.381,.826,0],.023,steel);
   rod(hub,[-.021,.335,0],.023,h<0?0xc0cbce:0xffffff)
  }
  for(let [x,y] of [[-.222,.938],[.372,.809]])rod([-.02,.334,0],[x,y,0],.04,0xffffff);
  rod([-.183,.751,0],[.37,.81,0],.033,0xffffff);
  rod([.37,.766,0],[.414,1.083,0],.027,steel);
  m.cuboid(.414,1.083,0,.055,.049,.628,wheel);
  m.cuboid(-.21,.925,0,.218,.073,.137,0x2a2928)
 });
 const {geo,mat:shadow}=lightPatch(false,false);
 shadow.opacity=.56;
 let o=new T.InstancedMesh(geo,shadow,capPeople);
 world.add(o);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.count=0;
 people.shadow=o;groupsOfPeople.push(o)
}
const rootPerson=new T.Object3D(),clothColours=new Map();
// The distant crowd rotates each local piece only around its Z axis. Write
// the product with the person's full root matrix straight into the instance
// buffer. This avoids an Euler, a quaternion and two Matrix4 copies per limb.
function garment(name,c,x,y,z,a=0,w=1,h=1,d=1,cs=Math.cos(a),sn=Math.sin(a)){
 const o=people[name],i=o.count++,m=rootPerson.matrix.elements,b=o.instanceMatrix.array,j=i*16;
 for(let k=0;k<3;k++){
  const X=m[k],Y=m[k+4],Z=m[k+8];
  b[j+k]=w*(X*cs+Y*sn);b[j+4+k]=h*(Y*cs-X*sn);b[j+8+k]=d*Z;
  b[j+12+k]=X*x+Y*y+Z*z+m[k+12]
 }
 b[j+3]=b[j+7]=b[j+11]=0;b[j+15]=1;
 let tint=clothColours.get(c);
 if(!tint){tint=new T.Color(c);clothColours.set(c,tint)}
 o.setColorAt(i,tint)
}
function limb(name,c,x,y,z,X,Y){
 const dx=X-x,dy=Y-y,h=Math.sqrt(dx*dx+dy*dy);
 garment(name,c,x,y,z,0,1,h,1,h?-dy/h:1,h?dx/h:0)
}
function figure(t,x,y,z,c,s,walkTime){
 const bike=t.bike,wet=!!rainAmount.value,cold=!!snowAmount.value;
 const shade=wet&&!bike&&t.cap>.14&&canOpenUmbrella(x,y,z);
 const pitch=bike?Math.atan2(pathElevation(x+c*.58,z+s*.58)-pathElevation(x-c*.58,z-s*.58),1.16):0;
 const root=rootPerson;
 root.position.set(x,y,z);root.rotation.set(0,-Math.atan2(s,c),pitch,'YZX');root.scale.setScalar(t.s);root.updateMatrix();
 garment('shadow',0xffffff,0,0,0,0,bike?.39:.228,.72,bike?.29:.32);
 const running=t.habit==='jog'&&!bike;
 const a=t.step+tau*walkTime/(bike?4.31:running?2.53:1.43);
 const hipX=bike?-.214:0,hipY=bike?1.002:running?.893-.047*Math.cos(2*a):.862-.023*Math.cos(2*a);
 const torso=bike?-.425:running?-.173+.026*Math.cos(2*a):-.043+.021*Math.sin(a);
 const shoulderX=hipX-Math.sin(torso)*.512,shoulderY=hipY+Math.cos(torso)*.512;
 const headX=shoulderX-Math.sin(torso)*.12+.024,headY=shoulderY+Math.cos(torso)*.106;
 if(bike)garment('cycle',t.accent,0,0,0);
 garment('top',t.accent,hipX,hipY,0,torso,cold?1.16:1,1,cold?1.08:1);
 garment('face',t.skin,headX,headY,0,bike?-.066:.043);
 if(t.hair)garment('ponytail',porcelain,headX,headY,0,.03+.144*Math.sin(2*a));
 if(t.bag)garment('bag',t.bag,hipX,hipY,0,torso);
 if(cold)garment('scarf',t.bag||0x962f35,hipX,hipY,0,torso);
 if(bike||cold&&t.cap<.45)garment('helmet',bike?porcelain:t.accent,headX,headY,0,bike?-.091:.06);
 if(shade)garment('umbrella',t.accent,.213,1.882,.212,.012*Math.sin(a));
 for(let side of [-1,1]){
  const phase=(a/tau+(side===1?.5:0))%1,L=phase<=.55,V=(phase-.55)/.45;
  let footX=bike?-.027+.167*Math.cos(a)*side:L?(.275-phase)*1.43:-.393*Math.cos(V*PI);
  let footY=bike?.414+.167*Math.sin(a)*side:.084+(L?0:.167*Math.sin(PI*V));
  if(running){
   const w=(phase+1)%1;
   const p1=clamp((w-.353)/.647,0,1);
   footX=w<.353?.379-w*2.353:-.453*Math.cos(p1*PI)-.074+.104*Math.sin(p1*3*PI);
   footY=.086+.361*Math.sin(PI*p1)*(.937+.278*Math.cos(PI*p1));
  }
  const legZ=side*(bike?.131:.093);
  if(!bike)footY+=clamp((pathElevation(x+c*t.s*footX-s*legZ,z+s*t.s*footX+c*legZ)-(y-.043))/t.s,-.089,.089);
  const dx=footX-hipX,dy=footY-hipY;
  const dist=Math.max(.12,Math.hypot(dx,dy)),perp=Math.sqrt(Math.max(.0003,.438**2-dist*dist*.25))/dist;
  const kneeX=hipX+dx*.5-perp*dy,kneeY=hipY+dy*.5+perp*dx;
  limb('leg',t.trousers,hipX,hipY,legZ,kneeX,kneeY);
  limb('calf',t.trousers,kneeX,kneeY,legZ,footX,footY);
  garment('shoe',t.shoe,footX,footY,legZ,bike?0:L?0:-.46*Math.sin(V*PI));
  const armZ=side*.222,forward=running?-.484*Math.cos(phase*tau)-.292:-.31*Math.cos(phase*tau)-.091;
  const elbowX=bike?.126:shoulderX+.303*Math.sin(forward),elbowY=bike?1.195:shoulderY-.298*Math.cos(forward);
  const handX=bike?.409:shade&&side===1?.208:elbowX+.259*Math.sin(forward+(running?1.24:.42));
  const handY=bike?1.108:shade&&side===1?1.12:elbowY-.256*Math.cos(forward+(running?1.24:.42));
  limb('sleeve',t.accent,shoulderX,shoulderY,armZ,elbowX,elbowY);
  limb('forearm',cold?t.accent:t.skin,elbowX,elbowY,armZ,handX,handY);
  garment('hand',t.skin,handX,handY,armZ,forward+.33)
 }
}
function setPeople(){
 clothColours.clear();people={};groupsOfPeople=[];footPaths();personParts();Curbside.parked();if(D.k==='xdu')XidianLibrary.parked();if(D.k==='seu')GardenHalls.parked();if(!activity)for(let [o] of trafficGroups)o.visible=false;stroll(0)
}
// A conservative frustum around the player admits both shoulder views.
// The main actor simulation still runs outside it for traffic and dialogue.
const crowdFrustum=new T.Frustum(),crowdPV=new T.Matrix4(),crowdEye=new V();
function crowdInView(x,y,z,margin){
 crowdEye.set(x,y+.89,z);
 for(const plane of crowdFrustum.planes)if(plane.distanceToPoint(crowdEye)<-margin)return false;
 return true
}
const walkProbe=[0,0];
function stroll(dt){
 window.StreetLife?.begin(dt);
 for(let o of groupsOfPeople)o.count=0;
 if(!activity){peopleVisible=0;return;}
 ambientTime+=dt;
 camera.updateMatrixWorld();
 crowdFrustum.setFromProjectionMatrix(crowdPV.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 const canTrim=window.ready&&!CampusLens.active&&!SocialView.active;
 const p=camera.position,limit=[139,236,324][quality],far=limit*limit;
 for(let [i,t] of residents.entries()){
  const path=t.route,d=t.offset+ambientTime*t.pace,D0=d%path.total;
  const [x,z]=path.point(D0,t,walkProbe);
  if((p.x-x)**2+(p.z-z)**2>far)continue;
  let y=pathElevation(x,z)+.043,r2=(p.x-x)**2+(p.z-z)**2+(p.y-y)**2;
  if(r2>far||r2<.73&&!window.CampusAction?.crowd?.states.has(t))continue;
  let k=t.bike?.67:.38;
  const [u,v]=path.point(D0-k,t,walkProbe),[a,b]=path.point(D0+k,t,walkProbe);
  const length=Math.max(.001,Math.hypot(a-u,b-v));
  if(window.StreetLife?.walk(t,i,x,y,z,(a-u)/length,(b-v)/length))continue;
  if(canTrim&&r2>47*47&&!crowdInView(x,y,z,7.81+Math.sqrt(r2)*.061))continue;
  if(people.top.count>=capPeople)continue;
  window.CampusAction?.crowd?.light(t,i,x,y,z,(a-u)/length,(b-v)/length);
  figure(t,x,y,z,(a-u)/length,(b-v)/length,d/t.s);
 }
 peopleVisible=people.top.count+(window.StreetLife?.ambientCount||0);
 for(let o of groupsOfPeople){
  o.visible=o.count>0;
  if(o.count)for(const attr of [o.instanceMatrix,o.instanceColor]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,o.count*attr.itemSize);attr.needsUpdate=true
  }
 }
}
