'use strict';
// The dishes and utensils are assembled as indexed, coloured meshes, so each
// part of a serving uses just one draw call and no external texture requests.
const MealProps={
 cache:new Map(),
 bake(id,build){
  const kit=new TrimKit([]),root=new T.Group(),pieces=[];
  const use=(g,color)=>{
   const n=g.attributes.position.count,a=new T.BufferAttribute(new Float32Array(n*3),3);
   const c=new T.Color(color);
   for(let i=0;i<n;i++)a.setXYZ(i,c.r,c.g,c.b);
   g.setAttribute('color',a);pieces.push(g);return g
  };
  const box=(c,...args)=>use(kit.box(root,null,...args),c);
  const round=(c,x,y,z,r,h,r2=r,n=22)=>use(kit.part(root,null,new T.CylinderGeometry(r,r2,h,n),x,y,z),c);
  const blob=(c,x,y,z,w,h,d,ry=0,n=10)=>use(kit.part(root,null,new T.SphereGeometry(1,n,Math.round(n*.67)).scale(w,h,d),x,y,z,0,ry,0),c);
  const wire=(c,a,b,r)=>use(kit.tube(root,null,a,b,r,r,9),c);
  const ring=(c,x,y,z,r,d,n=37)=>use(kit.part(root,null,new T.TorusGeometry(r,d,7,n),x,y,z,PI/2),c);
  build({box,round,blob,wire,ring});
  const g=CFLoad.BufferGeometryUtils.mergeGeometries(pieces);
  pieces.forEach(p=>p.dispose());g.computeBoundingSphere();this.cache.set(id,g);return g
 },
 geometry(id){
  if(this.cache.has(id))return this.cache.get(id);
  const white=0xf8f4e2,steel=0xbbcbc4,green=0x196859;
  return this.bake(id,({box,round,blob,wire,ring})=>{
   if(id==='tray'){
    box(0x5d2a21,0,.0092,0,.427,.015,.324,.0065);
    box(0xb85c31,0,.0176,0,.414,.0046,.313,.002);
    for(let s of [-1,1]){
     box(0x9d4726,.206*s,.024,0,.014,.026,.317,.005);
     box(0x9d4726,0,.024,.154*s,.409,.026,.013,.004);
     box(0x803218,.203*s,.031,0,.033,.015,.105,.004);
     box(0xddab70,.211*s,.039,0,.007,.002,.088);
     box(0xc4986b,.157+s*.008,.036,.019,.0058,.0061,.231,.001,.012,.036)
    }
    box(0x6b412a,.157,.024,.095,.046,.012,.022,.003);
    for(const [x,z,r] of [[-.064,-.012,.118],[.091,-.074,.05],[.089,.059,.057]]){
     const y=r>.1?.052:.082;
     round(0x722f18,x,.021,z,r*.987,.002,r*.986,33);
     round(white,x,.034,z,r,.026,.715*r,36);
     round(white,x,(y+.04)*.5,z,r,y-.04,r*.96,36);
     ring(green,x,y,z,r*.96,.00216);
     round(0xd8d3bb,x,y+.0005,z,r*.872,.001,r*.87,36)
    }
    return
   }
   if(id==='spoon'){
    wire(steel,[-.03,.002,-.044],[.006,.003,.128],.0047);
    wire(0x405e61,[-.03,0,-.043],[-.013,0,.036],.007);
    blob(steel,.009,.004,.141,.019,.0048,.031,.153,16);
    return
   }
   if(id==='cap'){
    round(0xfff8e8,0,.122,-.018,.111,.074,.108,33);
    round(0xfbf6ea,0,.085,-.018,.113,.026,.11,33);
    round(0x245a4e,0,.094,-.018,.113,.007,.113,34);
    blob(0xf5efda,0,.159,-.015,.128,.053,.128,0,22);
    for(let k=0;k<18;k++){
     const a=k*tau/18;
     blob(k%2?0xede8d6:0xfffbf6,.114*Math.sin(a),.166,-.015+.114*Math.cos(a),.024,.032,.021,a)
    }
    return
   }
   const choice=+id,grain=choice===3?0xffdf9d:0xffedc8;
   round(choice===3?0xfff3d3:0xb47735,.091,.085,-.074,.044,.006);
   round(choice===2?0xb4bd46:choice===3?0xffeee3:0x6e9a41,.089,.083,.059,.051,.008);
   if(choice===3){
    round(0xfdf8e9,.089,.119,.059,.049,.122,.044);
    round(0x207469,.089,.128,.059,.0496,.041,.0488);
    round(white,.089,.179,.059,.05,.006,.05);
    wire(0x369e96,[.086,.18,.059],[.092,.237,.059],.0038)
   }else{
    for(let i=0;i<11;i++){
     const a=2.4*i,t=.013+.022*(i%3)*.5;
     blob(i%2?0x8abe39:0x649023,.085+Math.cos(a)*t,.091+.006*(i%4),.056+Math.sin(a)*t,.017,.009,.021,a);
     blob(i%3?0x6f471f:0xf9c863,.091+Math.sin(a)*.031,.089,-.074+Math.cos(a)*.027,.005,.0027,.004,a)
    }
   }
   if(choice===1){
    blob(0x67301b,-.075,.071,-.031,.079,.021,.049,.401,26);
    for(let j=-2;j<=2;j++)box(0x361b16,-.075+j*.021,.0917,-.031,.0042,.0018,.059,0,0,.131);
    for(let i=0;i<5;i++)blob(0xe9b148,-.132+i*.028,.081,.047,.018,.018,.021)
   }else if(choice===3){
    for(let j of [-1,1])for(let t of [-1,1]){
     const x=-.064+.032*j,z=-.008+.035*t;
     box(grain,x,.077,z,.059,.05,.059,.005);
     for(let i=0;i<9;i++)blob(i%3?0xf2a03d:0xd06722,x+Math.sin(i*4)*.019,.103,z+Math.cos(i*2)*.019,.0034,.002,.0026)
    }
   }else{
    blob(0xfff7df,-.117,.07,-.017,.042,.034,.069,.2,21);
    for(let k=0;k<16;k++){
     const a=k*2.399963,r=.012+.039*(k%5)/4;
     const x=-.031+Math.sin(a)*r,z=-.017+Math.cos(a)*r*1.285;
     const c=(choice===2?[0x8ba732,0x664429,0x69852b,0xb39e57]:[0x844021,0xc85229,0xc67a31,0x88341e])[k%4];
     blob(c,x,.067+(k%4)*.005,z,.016,.016,.021,a);
     if(k%2)blob(0x83ae36,x,.092,z,.008,.003,.004,-a)
    }
    for(let i=0;i<18;i++)blob(0xd6d4b0,-.116+.023*Math.cos(i*2.17),.099,-.016+.029*Math.sin(i*.737),.002,.0024,.004,i)
   }
  })
 },
 prepare(room){
  if(this.room===room)return;
  // Reuse a hall’s static groups on return visits. Only the carried
  // tray is a scene-level object and there is just one active set.
  if(this.whole)this.whole.removeFromParent();
  this.room=room;
  this.mat??=new T.MeshStandardMaterial({roughness:.437,metalness:.093,envMapIntensity:.397,vertexColors:true});
  this.mat.customProgramCacheKey=()=>'plate-colour-a';
  this.mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.38,.35,.31);\n#include <opaque_fragment>')};
  const whole=this.whole=new T.Group();whole.name='食堂 · 午餐';whole.userData.live=true;
  const tray=this.tray=new T.Group();whole.add(tray);
  const base=new T.Mesh(this.geometry('tray'),this.mat);tray.add(base);
  const food=this.food=new T.Mesh(this.geometry(0),this.mat);tray.add(food);
  const spoon=this.spoon=new T.Mesh(this.geometry('spoon'),this.mat);whole.add(spoon);
  whole.visible=false;scene.add(whole);
  if(!room.mealsDrawn){this.decor(room);room.mealsDrawn=true}
  if(Wardrobe.ready&&!room.dinersDrawn){this.diners(room);room.dinersDrawn=true}
 },
 decor(room){
  const n=room.staticMeals.length;
  for(const id of ['tray',0,1,2,3]){
   const p=room.staticMeals.filter(q=>id==='tray'||id===q[4]);
   if(!p.length)continue;
   const group=new T.InstancedMesh(this.geometry(id),this.mat,p.length);
   for(let i=0;i<p.length;i++){
    const [x,y,z,h]=p[i];
    group.setMatrixAt(i,new T.Matrix4().makeRotationY(PI-h).setPosition(x,y,z))
   }
   group.name='食堂 · 餐盘';group.userData.live=true;group.computeBoundingSphere();room.root.add(group);
   (room.liveItems??=[]).push(group)
  }
 },
 setDish(id){
  this.whole.visible=true;this.food.geometry=this.geometry(id);this.food.visible=true;this.food.scale.y=1
 },
 clear(){if(this.whole)this.whole.visible=false},
 reset(){
  if(this.whole)this.whole.removeFromParent();
  this.room=this.whole=this.tray=this.food=this.spoon=null
 },

 dress(a,p){
  if(!p.vendor||!a.fit){if(a.cookHat)a.cookHat.visible=false;return}
  if(!a.cookHat){
   const g=this.geometry('cap'),hat=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.76,envMapIntensity:.48,emissive:0x706957,emissiveIntensity:.55}));
   a.materials.push(hat.material);
   const eye=Wardrobe.models.get(a.fit).eye;
   hat.name='厨师帽';hat.position.set(eye[0],eye[1]-.022,eye[2]-.056);
   hat.scale.setScalar(a.fit==='ye'?1.043:1.069);
   a.bones.head.add(hat);a.cookHat=hat
  }
  a.cookHat.visible=true
 },
 // Sample the rig in a seated pose once for the background tables. Nearby
 // diners have a proper skeleton and can talk to the visitor.
 diners(room){
  if(room.frontier||room.servingHall)return SeatedCast.add(room);
  this.casts??=new Map();
  const sampling=new WeakMap();
  for(let f=0;f<2;f++){
   const places=room.crowd.filter(q=>q[4]%2===f);
   if(!places.length)continue;
   if(!this.casts.has(f)){
    const p={id:'diner',face:f?'lin':'ning',model:f?'hiker':'walker',x:0,y:0,z:0,h:PI,pose:'reading',seated:true,indoor:true,shadow:false,step:1.2+f};
    const a=ActorArt.get(p.model,p);
    a.style(p);a.frame(.01,p);a.root.updateMatrixWorld(true);
    const parts=[];
    a.body.traverseVisible(o=>{
     if(!o.isMesh||!o.geometry.index||o===a.gear||o===a.teeth)return;
     const g=ActorDetail.reduce(o.geometry,o.isSkinnedMesh?.027:.009,this.cafeCache??=new WeakMap()),pos=g.attributes.position,uv=g.attributes.uv;
     const image=o.material.map?.image;
     const tag=Expressions.kind(o.material);
     if(['brow','lash'].includes(tag)||o.material.transparent)return;
     if(image&&!sampling.has(image)){
      const c=canvas(384,384);c.drawImage(image,0,0,384,384);sampling.set(image,c.getImageData(0,0,384,384).data)
     }
     const rgb=sampling.get(image),pa=new T.BufferAttribute(new Float32Array(pos.count*3),3);
     const ca=new T.BufferAttribute(new Float32Array(pos.count*3),3);
     const m=new T.BufferGeometry(),v=new V(),c=new T.Color();
     const orig=o.geometry;o.geometry=g;
     for(let i=0;i<pos.count;i++){
      v.fromBufferAttribute(pos,i);
      if(o.isSkinnedMesh)o.applyBoneTransform(i,v);
      v.applyMatrix4(o.matrixWorld);
      pa.setXYZ(i,v.x,v.y,v.z);
      if(rgb&&uv){
       const x=(uv.getX(i)+3)%1,z=(uv.getY(i)+3)%1,y=o.material.map.flipY?1-z:z;
       const at=((x*383|0)+(y*383|0)*384)*4;
       c.setRGB(rgb[at]/255,rgb[at+1]/255,rgb[at+2]/255,T.SRGBColorSpace)
      }else c.copy(o.material.color);
      if(tag==='hair')c.multiplyScalar(.72);
      if(o.material.userData.garment)c.lerp(new T.Color(.33,.34,.32),.41);
      ca.setXYZ(i,c.r,c.g,c.b)
     }
     o.geometry=orig;
     m.setAttribute('position',pa);m.setAttribute('color',ca);m.setIndex(g.index.clone());
     m.computeVertexNormals();parts.push(m)
    });
    ActorArt.release(a);
    this.casts.set(f,CFLoad.BufferGeometryUtils.mergeGeometries(parts));
    parts.forEach(g=>g.dispose())
   }
   const fabric=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
   fabric.onBeforeCompile=s=>{
    s.uniforms.meiSeconds={value:0};fabric.userData.clock=s.uniforms.meiSeconds;
    s.vertexShader='uniform float meiSeconds;\n'+s.vertexShader.replace('#include <begin_vertex>',[
     '#include <begin_vertex>',
     'float tick=meiSeconds*1.63+instanceMatrix[3].x*2.91+instanceMatrix[3].z;',
     'float chest=smoothstep(.58,1.41,position.y);',
     'transformed.z+=chest*.044*sin(tick);',
     'transformed.x+=chest*.031*sin(tick*.41);'
    ].join('\n')).replace('#include <color_vertex>','#include <color_vertex>\nif(position.y>1.075||position.y<.637)vColor.xyz=color;');
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.45;\n#include <opaque_fragment>')
   };
   fabric.customProgramCacheKey=()=>'meiyuan_tables_v2';
   const group=new T.InstancedMesh(this.casts.get(f),fabric,places.length);
   for(let i=0;i<places.length;i++){
    const [x,y,z,sign,n,a]=places[i],m=new T.Matrix4().makeRotationY((a??(sign>0?PI:0))+.061*Math.cos(i*2.839));
    group.setMatrixAt(i,m.setPosition(x,y,z));group.setColorAt(i,new T.Color([0xe49c80,0x729a95,0x6c9be6,0xb0aea6,0xc86775,0xf3ebd6][i%6]))
   }
   group.name='餐厅 · 同学';group.computeBoundingSphere();group.userData.live=true;
   room.root.add(group);(room.liveItems??=[]).push(group)
  }
 },
 // Both shoulder/elbow chains are solved from the same tray transform.
 carry(a,tray=this.tray){
  const root=a.root,t=a.elapsed;
  root.updateMatrixWorld(true);
  const sway=.004*Math.cos(t*6.56),up=1.066+.009*Math.sin(t*2.12);
  const hand=(i,s)=>{
   const goal=new V(i*.228,up-.035,.327+sway);
   Posture.arm(a,root,i,goal,new V(i*.36,-1,-.69),new V(-.48*i,.325,.58));
   const q=root.getWorldQuaternion(new T.Quaternion());
   for(const digit of ['index','middle','ring','pinky']){
    a.aim(digit+'_01_'+s,digit+'_02_'+s,new V(-i*.89,.17,.43).applyQuaternion(q),.94)
   }
  };
  for(const i of [-1,1])hand(i,i>0?'L':'R');
  tray.position.copy(root.localToWorld(new V(0,up,.421+sway)));
  tray.quaternion.copy(root.getWorldQuaternion(new T.Quaternion()))
 },
 bite(a,eating=Mealtime.eating,spoon=this.spoon){
  const root=a.root;
  const t=1-clamp((eating||0)/1.31,0,1);
  const f=Math.pow(Math.max(0,Math.sin(PI*t)),2.26);
  a.offset('spine1',.107+.112*f,0,0);a.offset('neck',.075+.16*f,0,0);
  a.root.updateMatrixWorld(true);
  const q=root.getWorldQuaternion(new T.Quaternion());
  const mouth=root.worldToLocal(SocialView.eye(a));
  mouth.y-=a.shape?.value.y||.072;mouth.z+=.025;
  const end=new V(-.078,.887,.53).lerp(mouth,f);
  end.z+=Math.sin(PI*t)*.029;
  const dir=new V(.369,-.23+.272*f,.928-.514*f).normalize();
  const wrist=end.clone().addScaledVector(dir,-.212);
  wrist.x-=.009;wrist.y+=.014;
  Posture.arm(a,root,-1,wrist,new V(-.64,-1,.31),dir.clone());
  Posture.arm(a,root,1,new V(.235,.848,.434),new V(.76,-1,-.39),new V(-.63,-.163,.74));
  spoon.visible=true;
  spoon.quaternion.copy(q).multiply(new T.Quaternion().setFromUnitVectors(new V(0,0,1),dir));
  spoon.position.copy(root.localToWorld(end).sub(new V(.009,.004,.141).applyQuaternion(spoon.quaternion)));
  if(a.mood&&eating>0){
   const m=a.mood.value;
   m.y=clamp((f-.59)*2.23,0,.984);
   if(t>.611)m.y=.13+.118*Math.cos(16*t*PI);
   m.z=.612;a.teeth.visible=m.y>.13
  }
 },
 restoreHead(rig){
  if(rig.mealMask){for(const item of rig.mealMask)item.visible=true;rig.mealMask=null}
 },
 eyes(avatar){
  const lens=avatar.lens,rig=avatar.rig;
  avatar.ready=true;rig.root.visible=true;
  const hide=rig.mealMask=[];
  if(rig.portrait?.visible)hide.push(rig.portrait);
  for(const mesh of rig.body.children)if(mesh.visible&&mesh.isSkinnedMesh&&mesh.name.endsWith('-skin'))hide.push(mesh);
  for(const item of hide)item.visible=false;
  const seat=Mealtime.seated;
  const a=seat?Venues.seat.facing:yaw;
  // The eye stays forward of the face even when the spoon is raised.
  const ahead=seat?.213:.166;
  lens.position.copy(camera.position);
  lens.position.y-=seat?.006:.117;
  lens.position.x+=ahead*Math.sin(a);lens.position.z-=ahead*Math.cos(a);
  const y=seat?a+clamp(Motor.turn(a,yaw),-1.378,1.378):yaw;
  lens.rotation.set(clamp(pitch,-1.133,.55),-y,0,'YXZ');
  lens.near=.117;lens.far=camera.far;lens.aspect=camera.aspect;lens.fov=seat?71:76;
  lens.updateProjectionMatrix();lens.updateMatrixWorld(true)
 },
 pose(a){
  if(!this.whole?.visible||!Mealtime.busy)return;
  if(Mealtime.seated)this.bite(a);
  else this.carry(a)
 },
 update(p,dt){
  const r=Mealtime.hall;
  if(!r)return;
  if(this.room!==r)this.prepare(r);
  for(const o of r.liveItems||[])if(o.material.userData.clock)o.material.userData.clock.value+=dt;
  const s=Mealtime;
  if(!s.busy||!this.whole)return;
  const dish=this.tray;
  this.food.visible=s.steps<3;
  const scale=1-(s.steps>=3?2:s.steps)*.144;
  this.food.scale.y=scale;this.food.position.y=(1-scale)*.057;
  this.spoon.visible=false;
  if(s.seated){
   const {x,b,dir,facing}=Venues.seat;
   dish.position.copy(Venues.seat.servedAt||r.v(x,b.y+.784,b.z+dir*.19));
   dish.rotation.set(0,PI-facing,0)
  }else if(!Avatar.active){
   dish.position.copy(camera.position).add(new V(.552*Math.sin(yaw),-.583,-.552*Math.cos(yaw)));
   dish.rotation.set(0,PI-yaw,0)
  }
 }
};
