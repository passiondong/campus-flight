'use strict';
// Locally rendered depressions in fresh snow. Store only the most recent
// steps, projected onto the ground triangle, and let snow fill them back in.
let tracksInSnow;
function bootPrint(){
 const c=canvas(128,256);
 function sole(offset,col){
  c.save();c.translate(-offset,offset*.57);
  c.beginPath();c.moveTo(34,221);
  c.quadraticCurveTo(16,189,32,145);
  c.bezierCurveTo(37,130,15,104,17,63);
  c.bezierCurveTo(22,-7,93,2,104,59);
  c.bezierCurveTo(114,99,79,111,90,160);
  c.bezierCurveTo(104,246,56,256,34,221);
  c.fillStyle=col;c.fill();c.restore()
 }
 c.shadowBlur=6;c.shadowColor='#4a6798c2';sole(-3,'#eaf5ff');sole(1,'#516686');sole(3,'#859bb8');
 c.shadowBlur=0;c.lineWidth=5;c.lineCap='round';
 c.strokeStyle='#a7bbd2';
 for(let i=0;i<6;i++){
  let y=45+11*i;
  c.beginPath();c.moveTo(37,y-5);c.lineTo(58,y+3);c.lineTo(86,y-4);c.stroke()
 }
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(42,173+i*11);c.lineTo(80,171+i*11);c.stroke()}
 return texture(c)
}
function makeTraces(){
 const n=92,age=new T.InstancedBufferAttribute(new Float32Array(n).fill(-120),1);
 const mat=new T.MeshBasicMaterial({map:bootPrint(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,opacity:.59,side:T.DoubleSide});
 mat.customProgramCacheKey=()=> 'snowTracks';
 mat.onBeforeCompile=shader=>{
  shader.uniforms.clockTime=phase;
  shader.vertexShader='attribute float born; varying float trace; uniform float clockTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   trace=1.-smoothstep(9.,41.,clockTime-born);
   #include <begin_vertex>`);
  shader.fragmentShader='varying float trace;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   diffuseColor.a*=trace;`)
 };
 const geo=new T.PlaneGeometry(.195,.358);geo.setAttribute('born',age);
 const o=new T.InstancedMesh(geo,mat,n);
 o.name='Steps in snow';o.frustumCulled=false;o.renderOrder=3;o.userData.transient=true;o.visible=false;o.count=0;
 o.instanceMatrix.setUsage(T.DynamicDrawUsage);world.add(o);
 tracksInSnow={o,age,n,cursor:0,last:null,side:1,lastTime:-80,step:0}
}
function followTraces(){
 const t=tracksInSnow;
 if(!t)return;
 const {o}=t;
 if(!snowAmount.value){o.visible=false;o.count=0;t.cursor=0;t.last=null;return}
 const now=phase.value;
 o.visible=now-t.lastTime<41&&o.count>0;
 o.material.opacity=lights==='night'?.41:.59;
 if(!walking){t.last=null;return}
 const p=camera.position;
 if(!t.last){t.last=p.clone();t.step=0;return}
 const dx=p.x-t.last.x,dz=p.z-t.last.z,d=Math.hypot(dx,dz);
 if(d<.001)return;
 t.last.copy(p);
 if(d>2.5){t.step=0;return}
 t.step+=d;
 const stride=velocity.length()>4.5?.985:.684;
 if(t.step<stride)return;
 t.step%=stride;
 const turn=yaw+t.side*.115;
 const x=p.x+.116*t.side*Math.cos(yaw)-.14*dx/d;
 const z=p.z+.116*t.side*Math.sin(yaw)-.14*dz/d;
 const base=height(x,z),h=pedestrianY(x,z,false,p.y);
 t.side*=-1;
 if(h==null||h-base>.118||Math.abs(p.y-h-1.78)>.22||solidHeight(x,z)>h+1.19||motorRoad(x,z,null,.11))return;
 const normal=new V(height(x-.23,z)-height(x+.23,z),.46,height(x,z-.23)-height(x,z+.23)).normalize();
 const dir=new V(Math.sin(turn),0,-Math.cos(turn));
 dir.addScaledVector(normal,-normal.dot(dir)).normalize();
 const side=dir.clone().cross(normal);
 // Plane normals always point toward the sky. A slight toe-out angle
 // distinguishes the two feet even when sidestepping or backing up.
 const matrix=new T.Matrix4().makeBasis(side,dir,normal);
 matrix.setPosition(x,h+.012,z);
 o.setMatrixAt(t.cursor,matrix);t.age.setX(t.cursor,now);
 t.cursor=(t.cursor+1)%t.n;o.count=Math.min(o.count+1,t.n);
 t.age.needsUpdate=true;o.instanceMatrix.needsUpdate=true;t.lastTime=now;o.visible=true
}
