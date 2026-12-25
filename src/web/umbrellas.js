'use strict';
// Near pedestrians use their actual skeleton and a shared, folded fabric mesh.
// Distant figures already carry a low-poly umbrella in the footpath pass.
const Parasols={
 colors:[0x235877,0xa94c3b,0x304435,0xc59139,0x354060,0x702c4a,0x2c7476],
 make(){
  if(this.geom)return;
  const points=[],colors=[],indices=[],tint=[],tintBase=new T.Color(),normal=new V(0,1,0);
  const pt=(p,c,h)=>{
   points.push(p.x,p.y,p.z);colors.push(c.r,c.g,c.b);tint.push(h);
   return points.length/3-1
  };
  const metal=new T.Color(0x343b42),handle=new T.Color(0x432c23),trim=new T.Color(0xf0d3af);
  const rod=(a,b,r,c,n=6)=>{
   let base=points.length/3;
   const dir=b.clone().sub(a).normalize();
   const u=new V(0,0,1);
   if(Math.abs(u.dot(dir))>.92)u.set(1,0,0);
   u.cross(dir).normalize().multiplyScalar(r);
   for(let j=0;j<=n;j++){
    const p=u.clone().applyAxisAngle(dir,tau*j/n);
    pt(a.clone().add(p),c,0);pt(b.clone().add(p),c,0);
    if(j<n){const k=base+j*2;indices.push(k,k+2,k+1,k+2,k+3,k+1)}
   }
  };
  const rim=(j,t,f)=>{
   // Deflection between the ribs and a shallow scallop at each edge.
   const a=tau*(j+t)/8,r=.608*f*(1-.064*Math.sin(PI*t));
   const y=-.272*(.28*f+.72*f*f)+.011*Math.sin(PI*t)*Math.sin(PI*f);
   return new V(Math.cos(a)*r,y,Math.sin(a)*r)
  };
  rod(new V(0,-1.006,0),new V(0,.023,0),.0065,metal,9);
  rod(new V(0,-1.079,0),new V(0,-.904,0),.018,handle,10);
  rod(new V(0,-.414,0),new V(0,-.387,0),.019,metal);
  rod(new V(0,.008,0),new V(0,.053,0),.013,metal);
  const layers=[.002,.091,.205,.321,.474,.616,.771,.868,.946,.96,1];
  for(let j=0;j<8;j++){
   const first=points.length/3;
   for(let n=0;n<layers.length;n++){
    const f=layers[n];
    for(let k=0;k<=6;k++){
     const v=k/6;
     const shade=(1.03-.12*f-.022*Math.sin(PI*v))*(j%2?.945:1.045);
     pt(rim(j,v,f),n===9?trim:tintBase.setScalar(shade),n===9?0:1);
     if(n&&k>0){
      const i=first+n*7+k;
      indices.push(i-8,i-7,i-1,i-1,i-7,i)
     }
    }
   }
   // Keep each panel's index range continuous before appending the rib.
   for(let n=1;n<layers.length;n++){
    const a=rim(j,0,layers[n-1]),b=rim(j,0,layers[n]);
    a.y-=.006;b.y-=.006;rod(a,b,.00341,metal,4)
   }
   const b=rim(j,0,.46);b.y-=.009;
   rod(new V(0,-.39,0),b,.0046,metal,5);
   const end=rim(j,0,1);
   rod(end,end.clone().add(new V(0,-.019,0)),.00677,trim)
  }
  const g=new T.BufferGeometry();g.setIndex(indices);
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setAttribute('canopy',new T.Float32BufferAttribute(tint,1));
  g.computeVertexNormals();g.computeBoundingSphere();
  this.geom=g;
  this.materials=this.colors.map(color=>{
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.493,metalness:.074,side:T.DoubleSide,envMapIntensity:.354});
   m.customProgramCacheKey=()=> 'parasol-01';
   m.onBeforeCompile=s=>{
    s.uniforms.umbrellaColor={value:new T.Color(color)};
    s.vertexShader='attribute float canopy;uniform vec3 umbrellaColor;\n'+s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=mix(vec3(1.),umbrellaColor,canopy);')
   };
   return m
  })
 },
 hide(a){if(a?.umbrella)a.umbrella.visible=false},
 frame(a,p){
  this.hide(a);
  if(!rainAmount.value||!a.fit||p.indoor||p.shadow===false||p.seated||p.aboard||p.bike||p.cap<.14||
   p.self&&(window.Riding?.active||window.Hoops?.active||Venues.current)||p.inCar||!canOpenUmbrella(p.x,p.y,p.z))return;
  this.make();
  const k=Math.abs(Math.floor((p.step||.37)*271.6+13))%this.materials.length;
  let mesh=a.umbrella;
  if(!mesh){
   mesh=a.umbrella=new T.Mesh(this.geom,this.materials[k]);mesh.name='折叠伞';
   mesh.userData.transient=true;mesh.receiveShadow=true;a.root.add(mesh)
  }
  mesh.visible=true;mesh.material=this.materials[k];
  // Hold with the left hand, leaving the right free to wave or gesture.
  const sign=1,root=a.root;
  const head=root.worldToLocal(Posture.pos(a,'head'));
  const moving=p.pace&&!(p.wait||p.inTalk),speed=moving?Math.min(1,p.pace*.241):0;
  const sway=(.015+speed*.021)*Math.sin(a.elapsed*5.021);
  const Y=head.y+.535;
  mesh.position.set(.164+sway,Y,.109+speed*.086);
  mesh.rotation.set(-.132+speed*.121+.017*Math.sin(a.elapsed*2.21),.246+.081*Math.sin(a.elapsed),.12+sway,'YXZ');
  const target=new V(0,-.965,0).applyQuaternion(mesh.quaternion).add(mesh.position);
  if((p.x-camera.position.x)**2+(p.z-camera.position.z)**2>30**2)return;
  const hand=target.clone().add(new V(.071,-.038,-.079));
  const side='L',q=root.getWorldQuaternion(new T.Quaternion());
  for(let n of ['upperarm','forearm','hand','thumb_01','thumb_02','index_01','middle_01','ring_01','pinky_01','index_02','middle_02','ring_02','pinky_02']){
   let b=a.bones[n+'_'+side];if(b)a.before.push([b,b.quaternion.clone()])
  }
  Posture.arm(a,root,sign,hand,new V(.63,-1,-.17),new V(-.347,.293,.875));
  const dir=new V(-.347,.293,.875).normalize().applyQuaternion(q);
  const project=v=>v.addScaledVector(dir,-v.dot(dir)).normalize();
  const now=project(Posture.pos(a,'index_01_L').sub(Posture.pos(a,'pinky_01_L')));
  const up=project(new V(0,1,0).applyQuaternion(mesh.quaternion).applyQuaternion(q));
  const bone=a.bones.hand_L;
  const angle=Math.atan2(dir.dot(now.clone().cross(up)),now.dot(up));
  bone.rotateOnAxis(dir.clone().applyQuaternion(bone.getWorldQuaternion(new T.Quaternion()).invert()),angle);
  bone.updateMatrixWorld(true);
  for(let f of ['index','middle','ring','pinky']){
   const n=j=>f+'_0'+j+'_L';
   a.aim(n(1),n(2),new V(-.851,0,.314).applyQuaternion(q),.996,false);
   a.aim(n(2),n(3),new V(-.42,.015,-.815).applyQuaternion(q),1,false)
  }
  a.aim('thumb_01_L','thumb_02_L',new V(-.903,.223,.213).applyQuaternion(q),.91,false);
  a.aim('thumb_02_L','thumb_03_L',new V(-.24,-.133,.947).applyQuaternion(q),.91,false)
 }
};
