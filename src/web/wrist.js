'use strict';
// The seat, rim, wrist and skinned hands share the vehicle body frame.
// Keep the occlusion attached to the rim when the suspension tilts the car.
const DriverHands={
 prepare(a){
  a.gripFrame??={value:new T.Matrix4()};
  a.rimAt??={value:new T.Vector4()};
  a.bandAt??={value:new T.Vector4()}
 },
 add(a,s){
  Object.assign(s.uniforms,{gripFrame:a.gripFrame,rimAt:a.rimAt,bandAt:a.bandAt});
  s.vertexShader='uniform mat4 gripFrame;uniform vec4 rimAt; varying vec3 cockpitPoint;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    cockpitPoint=rimAt.w>0.?(gripFrame*modelMatrix*vec4(transformed,1.)).xyz:vec3(0.);
  `);
  s.fragmentShader='uniform vec4 rimAt,bandAt;varying vec3 cockpitPoint;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   if(rimAt.w>0.){
    vec3 p=cockpitPoint-rimAt.xyz;
    vec2 wheel=vec2(p.x,dot(p.yz,vec2(.93969,.34202)));
    float len=length(wheel);
    float offset=dot(p.yz,vec2(-.34202,.93969));
    float contact=length(vec2(len-.172,offset));
    float gap=smoothstep(.016,.061,contact);
    float underside=smoothstep(-.029,.031,offset);
    float knuckle=(1.-smoothstep(.049,.149,abs(offset)))*smoothstep(.165,.212,len);
    outgoingLight*=mix(vec3(.385,.237,.202),vec3(1.),gap);
    outgoingLight*=mix(vec3(1.),vec3(.80,.685,.637),underside);
    outgoingLight*=mix(vec3(1.),vec3(1.035,.95,.896),knuckle);
    float sheen=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.65);
    outgoingLight+=vec3(.035,.019,.012)*sheen*gap;
    if(bandAt.w>0.){
     float shade=smoothstep(.024,.044,length(cockpitPoint-bandAt.xyz));
     outgoingLight*=.61+.39*shade;
    }
   }
   #include <opaque_fragment>
  `)
 },
 bind(seat,live){
  const a=seat.person;
  if(!a.rimAt)return;
  const visible=live&&!seat.visitor;
  a.rimAt.value.set(...seat.wheel,visible?1:0);
  a.bandAt.value.w=0;
  if(!visible)return;
  const base=seat.display.body;
  base.updateWorldMatrix(true,false);
  a.gripFrame.value.copy(base.matrixWorld).invert()
 }
};
// A small working analog dial. Only the active driver wears the short-sleeve
// version, and only the clock face texture is changed when a second passes.
class WristDial{
 constructor(seat){
  this.seat=seat;
  const kit=new TrimKit(this.items=[]);
  const root=this.root=kit.group(seat.display.body);
  root.name='Dashboard · wrist dial';
  const fine=seat.person.fit!=='ning';
  this.fine=fine;
  root.visible=false;
  const strap=kit.mat(0x182021,.72,.046,.05);
  const alloy=kit.mat(0xadb8b9,.296,.79,.092),rim=kit.mat(0x31383c,.355,.57,.09);
  const band=.0306,caseR=.0213;
  const loop=kit.part(root,strap,new T.CylinderGeometry(band,band,.0218,44,1,true),0,0,0);
  loop.scale(1,1,.94);
  const inner=kit.part(root,strap,new T.CylinderGeometry(.028,.028,.0218,44,1,true),0,0,0);
  inner.scale(1,1,.94);
  for(const side of [-1,1]){
   const lip=kit.part(root,strap,new T.TorusGeometry(.0293,.00142,6,44),0,.01075*side,0,PI/2);
   lip.scale(1,1,.94);
   for(const step of [-1,1])kit.box(root,alloy,.0207*side,.0096*step,.0212,.011,.0041,.0066,.0015,0,.69*side)
  }
  kit.part(root,alloy,new T.CylinderGeometry(caseR,caseR,.0078,48),0,0,.0308,PI/2);
  kit.part(root,rim,new T.TorusGeometry(.0197,.00207,8,54),0,0,.0341);
  kit.part(root,alloy,new T.TorusGeometry(.0178,.00055,7,54),0,0,.03544);
  kit.part(root,rim,new T.CylinderGeometry(.0034,.0034,.0037,16),0,.0221,.0309);
  // X follows the arm's width and Y points to the hand. Rotate lettering
  // according to the left-wrist reading position.
  const face=canvas(256,256);
  this.c=face;
  const tex=this.texture=new T.CanvasTexture(face.canvas);
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const dial=new T.MeshStandardMaterial({map:tex,roughness:.33,metalness:.17,envMapIntensity:.36,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.49});
  this.items.push(tex,dial);
  kit.part(root,dial,new T.CircleGeometry(.01797,52),0,0,.03536,0,0,-PI/2);
  kit.finish();
  if(fine)root.scale.setScalar(.904);
  this.second=-1;this.paint()
 }
 paint(){
  const time=new Date();
  const sec=time.getSeconds();
  if(this.second===sec)return;
  this.second=sec;
  const c=this.c;
  c.save();c.translate(128,128);
  const bg=c.createRadialGradient(-31,-65,8,0,0,156);
  bg.addColorStop(0,'#264444');bg.addColorStop(1,'#071518');
  c.fillStyle=bg;c.fillRect(-128,-128,256,256);
  for(let i=0;i<60;i++){
   c.fillStyle=i%5?'#9eaba8':'#e3fff2';
   if(i===0)c.fillRect(-10,-114,20,19);
   else if(i%5===0)c.fillRect(-4,-115,8,21);
   else c.fillRect(-1.5,-115,3,8);
   c.rotate(PI/30)
  }
  c.textAlign='center';c.font='bold 17px Arial';c.fillStyle='#b6d3c9';c.fillText('1902',0,63);
  const hand=(a,w,h,color,tail=11)=>{
   c.save();c.rotate(a*PI*2);c.fillStyle=color;
   c.fillRect(-w/2,-h,w,h+tail);c.restore()
  };
  const min=time.getMinutes()+sec/60;
  hand((time.getHours()+min/60)/12,11,59,'#f6ffee');
  hand(min/60,7,89,'#f6ffee');
  hand(sec/60,3,101,'#ff824a',24);
  c.beginPath();c.arc(0,0,6,0,PI*2);c.fillStyle='#ffb375';c.fill();c.restore();
  this.texture.needsUpdate=true
 }
 place(){
  const {person:a,display}=this.seat;
  const base=display.body;
  const local=n=>base.worldToLocal(Posture.pos(a,n));
  const wrist=local('hand_L'),elbow=local('forearm_L');
  const axis=wrist.clone().sub(elbow).normalize();
  const z=new V(.342,.982,-.542);
  z.addScaledVector(axis,-z.dot(axis)).normalize();
  const x=axis.clone().cross(z).normalize();
  const m=new T.Matrix4().makeBasis(x,axis,z);
  this.root.quaternion.setFromRotationMatrix(m);
  this.root.position.copy(wrist).addScaledVector(axis,-.045).addScaledVector(x,this.fine?-.0026:0);
  this.old=this.seat.old
 }
 update(live){
  const a=this.seat.person;
  this.root.visible=live&&!a.cold;
  if(!this.root.visible)return;
  if(this.old!==this.seat.old)this.place();
  const p=this.root.position;
  a.bandAt.value.set(p.x,p.y,p.z,1);
  this.paint()
 }
 dispose(){FleetArt.detach(this.root,this.items)}
}
