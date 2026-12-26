'use strict';
// Small role-specific objects stay attached to the actual upper-body rig.
// Their coloured parts and seams are batched to one draw per person.
const StudentGear={
 cache:new Map(),
 rig(instance,bone,position){
  const a=instance.mount=new T.Group();
  a.name='肩带挂点';
  a.matrix.multiplyMatrices(bone.matrixWorld.clone().invert(),new T.Matrix4().makeTranslation(...position));
  a.matrix.decompose(a.position,a.quaternion,a.scale);bone.add(a)
 },
 dress(instance,p,cold){
  if(!instance.mount)return;
  const code=p.id||'',role=p.vendor?'apron':code==='meal-fan'?'card':code==='lin'||code==='roadside'?'camera':
   code==='gate'||code==='arrive'||code==='librarian'||code==='host'||code==='pool-tutor'?'card':
   p.walker&&p.habit!=='jog'&&!p.seated&&!p.indoor&&(Number(p.step||0)*113|0)%3!==1?'bag':'';
  if(!role){if(instance.gear)instance.gear.visible=false;return}
  const male=['ning','jay','shen','kai'].includes(instance.fit);
  const tone=role==='bag'?Math.abs(Math.floor(781*(p.step||0)))%4:0;
  const id=[role,male,cold,tone].join('/');
  if(!this.cache.has(id))this.cache.set(id,this.model(role,male,cold,tone));
  const mesh=instance.gear??=new T.Mesh(this.cache.get(id),this.mat);
  mesh.geometry=this.cache.get(id);mesh.visible=true;mesh.name='随身物品 · '+role;
  if(!mesh.parent)instance.mount.add(mesh);
  mesh.receiveShadow=true;mesh.userData.kind=role
 },
 model(role,male,cold,tone){
  this.mat??=new T.MeshStandardMaterial({color:0xffffff,roughness:.632,metalness:.097,
   envMapIntensity:.49,vertexColors:true,side:T.DoubleSide});
  const kit=new TrimKit([]),parent=new T.Group(),items=[];
  const use=(g,hex)=>{
   const n=g.attributes.position.count,a=new T.BufferAttribute(new Float32Array(n*3),3);
   const c=new T.Color(hex);
   for(let i=0;i<n;i++)a.setXYZ(i,c.r,c.g,c.b);
   g.setAttribute('color',a);items.push(g)
  };
  const box=(color,...args)=>use(kit.box(parent,null,...args),color);
  const ring=(color,x,y,z,r,d,n=18)=>use(kit.part(parent,null,new T.CylinderGeometry(r,r,d,n),x,y,z,PI*.5),color);
  const cord=(color,points,r)=>use(kit.part(parent,null,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),14,r,5,false),0,0,0),color);
  const strap=(color,points,width,offset=0,top=.0)=>{
   const path=new T.CatmullRomCurve3(points.map(p=>new V(...p))),g=new T.PlaneGeometry(1,1,1,22);
   const p=g.attributes.position;
   for(let i=0;i<=22;i++){
    const t=i/22;
    const q=path.getPoint(t),up=path.getTangent(t);
    const edge=new V(1,0,0);edge.addScaledVector(up,-up.x).normalize();
    const norm=edge.clone().cross(up).normalize();
    for(const s of [0,1]){
     const a=q.clone().addScaledVector(edge,offset+width*(s-.5)).addScaledVector(norm,top);
     p.setXYZ(i*2+s,a.x,a.y,a.z)
    }
   }
   g.computeVertexNormals();use(g,color)
  };
  const steel=0x9fabad,ink=0x141d23,rubber=0x2e373d;
  const y=male?.188:.133,back=male?-.056:-.081;
  const front=(male?.238:.164)+(cold?.021:0);
  if(role==='camera'){
   const q=front+.026;
   for(const s of [-1,1]){
    const line=[[s*.063,-.126,q],[s*.093,-.073,front],[s*.081,.027,front-.038],[s*.059,y-.012,front-.089],[s*.059,y,-.013],[s*.056,y-.046,-.059]];
    strap(ink,line,.014);strap(0xb54c2f,line,.0029,s*.0045,.0012);
    box(steel,s*.066,-.13,q,.015,.014,.011);
    box(0x34373a,s*.085,-.042,front-.004,.023,.013,.012,.003,-.34,0,s*.035)
   }
   box(ink,0,-.156,q,.141,.076,.047,.009);
   box(0x535557,0,-.13,q+.005,.144,.019,.049,.004);
   box(0x303335,-.008,-.115,q+.005,.051,.03,.035,.006);
   box(steel,-.008,-.099,q+.006,.029,.004,.021);
   box(ink,-.053,-.154,q+.032,.031,.072,.037,.01);
   box(0xccd0cc,.042,-.131,q+.03,.021,.013,.004);
   box(0xdee4df,-.008,-.112,q+.023,.019,.004,.001);
   for(const s of [-1,1]){
    const x=s*.042;
    use(kit.part(parent,null,new T.CylinderGeometry(.011,.011,.009,14),x,-.116,q),ink);
    use(kit.part(parent,null,new T.CylinderGeometry(.008,.008,.004,14),x,-.109,q),steel)
   }
   for(const [dz,r,w,c] of [[.034,.039,.022,0x777d80],[.06,.037,.049,0x161a1e],[.05,.038,.0035,0xcc5532],[.075,.039,.032,0x2c3339],
    [.091,.039,.004,0x101516],[.094,.034,.0025,0x5b615e],[.096,.03,.0025,0x101415],[.097,.023,.0025,0x285473],[.099,.018,.0025,0x162234],[.101,.013,.0025,0x0c1018]])ring(c,.006,-.156,q+dz,r,w,26);
   for(let i=0;i<32;i++){
    const a=i*tau/32;
    box(0x15191c,.006+.039*Math.cos(a),-.156+.039*Math.sin(a),q+.075,.002,.003,.023,0,0,0,a)
   }
   ring(0xa1ccdd,.014,-.147,q+.103,.0031,.001,11)
  }else if(role==='apron'){
   const fir=0x15524b;
   for(let i of [-1,1]){
    const path=[[i*.063,-.149,front+.015],[i*.093,-.018,front],[i*.076,.068,front-.022],[i*.063,y-.016,front-.083],[i*.062,y,-.01],[i*.076,.065,-.056]];
    strap(fir,path,.029);
    box(0xbd984f,i*.089,-.022,front+.009,.009,.013,.015);
    box(0xe3d3a6,i*.11,-.206,front+.021,.004,.245,.005)
   }
   box(fir,0,-.219,front+.036,male?.323:.251,.423,.029,.01,-.136);
   box(0x123e3b,0,-.317,front+.074,.168,.118,.007);
   box(0xd5c397,0,-.256,front+.066,.172,.009,.007);
   box(0xebdeb7,0,-.094,front+.04,.081,.025,.007)
  }else if(role==='card'){
   for(const s of [-1,1]){
    const line=[[s*.004,-.111,front+.007],[s*.034,-.034,front-.005],[s*.063,.079,front-.04],[s*.065,y-.008,front-.098],[s*.052,y,male?.024:-.016],[s*.046,y-.034,back]];
    strap(0x196359,line,.017);strap(0x61b6a4,line,.0026,s*.0051,.0008)
   }
   box(steel,0,-.117,front+.007,.021,.023,.008,.002);
   box(0x223e48,0,-.164,front+.009,.103,.073,.007,.003);
   box(0xeae5cc,0,-.165,front+.014,.093,.056,.002);
   box(0x09706b,0,-.142,front+.016,.092,.011,.001);
   box(0xaac1c1,-.024,-.168,front+.016,.024,.03,.002);
   box(0x314e59,.013,-.16,front+.016,.036,.005,.002);
   for(let j=0;j<3;j++)box(0x69888b,.017,-.17-j*.005,front+.016,.045-j*.008,.002,.001)
  }else{
   const c=[0x375772,0x894831,0x4c5d51,0x252730][tone],zip=0xaeb1a4;
   box(c,0,-.073,back-.081,.281,.406,.143,.047,-.092);
   box(rubber,0,-.192,back-.142,.252,.132,.097,.03,-.092);
   box(c,0,-.206,back-.174,.242,.097,.055,.023,-.092);
   box(0xbb9666,0,-.174,back-.204,.043,.025,.004);
   for(const s of [-1,1]){
    const u=male?.111:.089;
    const line=[[s*.116,-.243,back-.072],[s*.144,-.21,.008],[s*(u+.01),-.151,front-.019],[s*u,-.026,front-.016],[s*u,.078,front-.056],[s*u,y,front-.132],[s*u,y-.007,back],[s*.101,.066,back-.046]];
    strap(c,line,.034);strap(0x222831,line,.006,s*.0121,.001);
    box(rubber,s*u,-.029,front-.012,.039,.016,.014);
    box(zip,s*.106,-.138,back-.202,.009,.026,.006)
   }
   cord(0x202630,[[-.049,.103,back-.101],[-.031,.157,back-.103],[.031,.157,back-.103],[.049,.103,back-.101]],.009)
  }
  const result=CFLoad.BufferGeometryUtils.mergeGeometries(items);
  for(const g of items)g.dispose();
  result.computeBoundingSphere();return result
 }
};
