'use strict';
// A closed, full-length sports suit, generated directly on the clothed avatar's
// bind skeleton. Only the face and hands of the street outfit remain visible.
class PoolAthlete{
 constructor(room,face,colour,self=false){
  this.self=self;this.room=room;this.owned=[];
  const a=this.a=new CampusRig('walker',ActorArt.data.get('walker'),face);
  const owner={name:'泳道练习',face,id:'swim',model:'walker',x:0,y:0,z:0,h:PI,indoor:true,
   shadow:false,pose:self?'tread':'swim',accent:colour};
  a.style(owner);a.interior.value=.56;
  room.root.add(a.root);
  this.clock=0;this.floating=self?1:0;
  const spec=Wardrobe.models.get(face);
  this.spec=spec;this.size=spec.joints.hips[1]/1.009;this.h=PI/2;
  const pieces=a.body.children.filter(o=>o.isSkinnedMesh);
  this.handIndex=pieces.find(o=>o.name.endsWith('-hands'));
  const neck=pieces.find(o=>o.name.endsWith('-skin'));
  pieces.forEach(o=>{o.visible=o===neck||o===this.handIndex});
  if(this.handIndex){
   const orig=this.handIndex.geometry;
   const g=new T.BufferGeometry();
   for(const [name,attr] of Object.entries(orig.attributes))g.setAttribute(name,attr);
   const ix=orig.index.array,kept=[],pos=g.attributes.position;
   const feet=spec.joints.hand_L,threshold=Math.abs(feet[0])-.0165;
   for(let i=0;i<ix.length;i+=3){
    const j=ix[i];
    if(Math.abs(pos.getX(j))>=threshold&&Math.abs(pos.getY(j)-feet[1])<.251)kept.push(ix[i],ix[i+1],ix[i+2])
   }
   g.setIndex(kept);this.handIndex.geometry=g;this.owned.push(g)
  }
  for(const o of a.portrait.children)if(!/eye|lash|brow/.test(o.name))o.visible=false;
  this.cap(colour);this.suit(neck.skeleton,colour);
  this.previous=null
 }
 cap(colour){
  const g=new T.Group(),b=this.a.bones.head,eye=this.spec.eye;
  b.add(g);g.position.set(...eye);g.scale.setScalar(this.spec.faceScale);
  const rubber=new T.MeshStandardMaterial({color:colour,roughness:.287,metalness:.135,emissive:colour,emissiveIntensity:.26});
  const band=new T.MeshStandardMaterial({color:0x101b25,roughness:.371});
  const glass=new T.MeshStandardMaterial({color:0x41617a,roughness:.113,metalness:.65,emissive:0x142939,envMapIntensity:1.08});
  const geometry=new T.SphereGeometry(1,18,12);
  this.owned.push(geometry,rubber,band,glass);
  const piece=(m,x,y,z,rx,ry,rz,a=0)=>{
   const o=new T.Mesh(geometry,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);o.rotation.x=a;g.add(o)
  };
  piece(rubber,0,.031,-.112,.097,.098,.111);
  piece(rubber,0,.049,-.071,.095,.072,.09);
  piece(band,0,0,-.082,.101,.012,.108);
  piece(band,0,.003,.016,.019,.008,.022);
  for(let side of [-1,1]){
   piece(rubber,side*.078,.014,-.116,.022,.065,.063,.34);
   piece(band,side*.036,.003,.008,.038,.024,.028);
   piece(glass,side*.036,.003,.021,.033,.02,.021)
  }
 }
 suit(skeleton,colour){
  const v=[],index=[],w=[],joints=[],colors=[],j=this.spec.joints,scale=this.size;
  const k=n=>Wardrobe.bones.indexOf(n),point=n=>new V(...j[n]);
  const tone=[0x111e2d,0x223649,colour,0xd7eadc,0x3e5362].map(t=>new T.Color(t));
  // A section carries its explicitly blended bone pair, avoiding rigid tubes at the bends.
  const weave=(rings,tangent,basis,sides)=>{
   const axis=new V().crossVectors(tangent,basis).normalize();
   const A=new V().crossVectors(axis,tangent).normalize();
   for(let i=0;i<rings.length;i++){
    const [p,rx,rz,b1,b2,u,c,trim]=rings[i],first=v.length/3;
    for(let step=0;step<sides;step++){
     const a=step*tau/sides,cs=Math.cos(a),sn=Math.sin(a);
     const P=p.clone().addScaledVector(A,rx*cs*scale).addScaledVector(axis,rz*sn*scale);
     v.push(P.x,P.y,P.z);joints.push(k(b1),k(b2),0,0);w.push(1-u,u,0,0);
     const color=tone[trim&&Math.abs(cs)>.89?trim:c];
     colors.push(color.r,color.g,color.b);
     if(i>0){
      const b=first+step,d=first+(step+1)%sides;
      index.push(b-sides,d-sides,b,b,d-sides,d)
     }
    }
   }
  };
  const waist=point('hips'),chest=point('chest'),h=waist.y;
  const bands=[
   [-.147,.071,.081,'hips','spine',0,1],[-.101,.174,.128,'hips','spine',0,0],
   [-.033,.195,.146,'hips','spine',.013,0],[.038,.189,.137,'hips','spine',.21,0],
   [.054,.181,.134,'hips','spine',.29,1,2],[.124,.165,.119,'spine','spine1',.28,1,2],
   [.221,.178,.134,'spine1','chest',.31,1,2],[.32,.199,.142,'spine1','chest',.82,0,2],
   [.386,.218,.129,'chest','neck',.018,2,1],[.438,.21,.105,'chest','neck',.04,1,1],
   [.491,.131,.083,'chest','neck',.084,1,2],[.51,.084,.075,'chest','neck',.71,0],
   [.531,.079,.074,'neck','head',.01,2],[.571,.076,.073,'neck','head',.6,0],
   [.589,.042,.05,'neck','head',.75,0]
  ];
  weave(bands.map(([y,u,t,...rest])=>[new V(0,h+y*scale,waist.z+(y<.21?0:.009)*scale),u,t,...rest]),new V(0,1,0),new V(1,0,0),28);
  for(const side of ['L','R']){
   const id=name=>name+'_'+side;
   const limb=(upper,lower,end,def)=>{
    const n1=id(upper),n2=id(lower),n3=id(end),top=point(n1),bend=point(n2),finish=point(n3);
    const sets=def.map(([t,rad,k2,z,c,strip])=>{
     const p=t<1?top.clone().lerp(bend,t):bend.clone().lerp(finish,t-1);
     return [p,rad,rad*z,t<1.74?n1:n2,t<1.74?n2:n3,k2,c,strip]
    });
    weave(sets,finish.sub(top).normalize(),new V(0,0,1),16)
   };
   limb('upperarm','forearm','hand',[
    [-.256,.045,0,1,1],[-.123,.083,0,1.03,2],[.042,.091,0,1,2],
    [.272,.068,0,.93,1,2],[.481,.064,0,.92,0,1],[.813,.051,.139,.94,0,1],
    [.98,.048,.47,1,1],[1.12,.052,.82,.98,1],[1.342,.049,1,.909,0,2],
    [1.749,.041,.022,.96,0],[1.823,.035,.1,1,2],[1.885,.034,.187,1,0],
    [2.066,.037,.716,1.063,0],[2.123,.028,.849,.97,0]
   ]);
   limb('thigh','calf','foot',[
    [-.253,.054,0,.94,1],[-.142,.117,0,.88,0],[.047,.126,0,.828,0,2],
    [.311,.112,0,.858,0,2],[.52,.1,0,.821,1,2],[.83,.077,.127,.86,0,4],
    [.98,.071,.49,.867,1],[1.115,.064,.89,.896,1],[1.316,.074,1,.86,0,4],
    [1.5,.068,1,.833,0],[1.763,.049,.03,.844,0,2],[1.842,.044,.1,.854,2],
    [1.962,.041,.308,.824,0],[2.074,.038,.753,.82,0]
   ]);
   const foot=point(id('foot')),toe=point(id('toe')),a=[];
   for(let [t,r,weight] of [[-.33,.017,0],[-.21,.048,0],[.15,.069,0],[.61,.055,0],[1,.05,.42],[1.433,.034,.83],[1.511,.01,.9]]){
    a.push([foot.clone().lerp(toe,t),r,r*.76,id('foot'),id('toe'),weight,t>1?2:0])
   }
   weave(a,toe.clone().sub(foot).normalize(),new V(1,0,0),14)
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.setAttribute('skinIndex',new T.Uint8BufferAttribute(joints,4));
  geo.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));
  geo.setIndex(index);geo.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.105,roughness:.381,envMapIntensity:.81});
  mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.256;\n#include <opaque_fragment>')};
  const obj=new T.SkinnedMesh(geo,mat);obj.bind(skeleton,new T.Matrix4());obj.frustumCulled=false;
  obj.name='Full-length training suit';this.a.body.add(obj);this.owned.push(geo,mat)
 }
 update(dt,x,z,heading,pace,swimming){
  const a=this.a;
  a.set(swimming?'swim':'tread');a.resetOffsets();
  a.current.timeScale=swimming?clamp(pace/1.32,.76,1.55):.93;
  a.mix.update(dt);this.clock+=dt;
  const feet=this.floating=Motor.blend(this.floating,swimming?0:1,8.8,dt);
  a.root.rotation.y=heading;
  const y=.353-lerp(.074,.45,feet)*this.size+.018*Math.sin(this.clock*3.28);
  a.root.position.set(x,y,z);
  for(let side of ['L','R']){
   const d=a.bones['hand_'+side].getWorldPosition(new V()).sub(a.bones['forearm_'+side].getWorldPosition(new V())).normalize();
   a.aim('hand_'+side,'middle_01_'+side,d,.86)
  }
  a.root.updateMatrixWorld(true)
 }
 dispose(){
  this.a.dispose();for(const obj of this.owned)obj.dispose();
  this.owned.length=0
 }
}
