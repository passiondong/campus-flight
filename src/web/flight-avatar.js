'use strict';
// Optional, local-only humanoid flight appearance. No remote dependencies,
// persistent files or embedded third-party character assets.
window.CampusSkin=(()=>{
 const dock=QuickTravel.dock,choose=document.createElement('button'),input=document.createElement('input');
 choose.type='button';choose.id='flightModel';choose.textContent='载入 GLB';
 choose.title='本次浏览使用自己的骨骼人物，仅用于矢量飞行';
 Object.assign(choose.style,{background:'#92f5d314',color:'#a4f5de',borderRadius:'12px',fontWeight:'650'});
 input.type='file';input.accept='.glb';input.hidden=true;dock.footer.append(choose,input);
 let skin=null;
 const u=new V(),v=new V(),tmp=new V(),quat=new T.Quaternion();
 function release(root){
  if(!root)return;
  root.removeFromParent();
  const seen=new Set();
  root.traverse(o=>{
   if(!o.isMesh)return;
   seen.add(o.geometry);
   if(o.skeleton)seen.add(o.skeleton);
   for(const m of Array.isArray(o.material)?o.material:[o.material]){
    seen.add(m);
    for(const t of Object.values(m))if(t?.isTexture)seen.add(t)
   }
  });
  for(const a of seen){a.dispose();a.source?.data?.close?.()}
 }
 // Use one orthonormal bind frame. Shoulders determine the side axis.
 // The animated skeleton supplies each joint, including the hand sockets.
 function prepare(model){
  const rig=new T.Group();rig.name='Local flight model';rig.add(model);
  model.updateWorldMatrix(true,true);
  const bones=[],index=new Map();
  let meshes=0,tris=0;
  model.traverse(o=>{
   if(o.isBone){
    const key=o.name.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*mixamorig[0-9]*/,'');
    bones.push(o);index.set(key,o)
   }
   if(o.isMesh){
    if(o.isSkinnedMesh)meshes++;
    tris+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;
    o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true
   }
  });
  if(!meshes||bones.length<12)throw Error('请使用带人形骨骼的 GLB');
  if(bones.length>800||tris>1000000)throw Error('骨骼或面数过多，请使用轻量版本');
  const read=(...a)=>a.map(n=>index.get(n)).find(Boolean);
  const need=(...a)=>{let o=read(...a);if(!o)throw Error('缺少关节 '+a[0]+'，请使用标准人形骨骼');return o};
  const hips=need('hips','pelvis','hip'),head=need('head');
  const info=['right','left'].map((side,i)=>{
   const k=i?'l':'r';
   return {upper:need(side+'arm',side+'upperarm','upperarm'+k,'arm'+k),
    lower:need(side+'forearm',side+'lowerarm','forearm'+k,'lowerarm'+k),wrist:need(side+'hand','hand'+k),
    finger:read(side+'handmiddle1','middle01'+k,side+'middleproximal'),
    hip:need(side+'upleg',side+'upperleg','thigh'+k),knee:need(side+'leg',side+'lowerleg','calf'+k,'shin'+k),
    foot:need(side+'foot','foot'+k)}
  });
  const pos=o=>new V().setFromMatrixPosition(o.matrixWorld);
  const y=pos(head).sub(pos(hips)),scale=.663/y.length();y.normalize();
  const x=pos(info[1].upper).sub(pos(info[0].upper)).normalize(),z=new V().crossVectors(x,y).normalize();
  if(!Number.isFinite(scale)||!Number.isFinite(z.x)||z.lengthSq()<.95)throw Error('骨骼静止姿势无效');
  x.crossVectors(y,z);
  const norm=new T.Matrix4().makeBasis(x,y,z).transpose().scale(new V(scale,scale,scale));
  const refs=new Map(),rows=[];
  for(const o of bones){
   const bind=norm.clone().multiply(o.matrixWorld);
   let parent=o.parent;while(parent&&!refs.has(parent))parent=parent.parent;
   const row={o,parent:refs.get(parent),bind,ref:new V().setFromMatrixPosition(bind),world:new T.Matrix4(),
    inverse:new T.Matrix4(),motion:new T.Matrix4(),base:o.parent.matrixWorld.clone().invert()};
   refs.set(o,row);rows.push(row);o.matrixAutoUpdate=false
  }
  const A=refs.get(hips),H=refs.get(head);
  const parts=info.map(m=>Object.fromEntries(Object.entries(m).map(([k,j])=>[k,refs.get(j)])));
  const neck=refs.get(read('neck','neck01')),spine=refs.get(read('spine','spine01','chest','spine1'));
  function locate(row,target){
   row.motion.setPosition(tmp.copy(row.ref).applyMatrix4(row.motion).negate().add(target));
   row.posed=true
  }
  function orient(row,id,q,target,base=row){
   const m=q.frames,n=id*12;
   row.motion.set(m[n],m[n+4],m[n+8],0,m[n+1],m[n+5],m[n+9],0,m[n+2],m[n+6],m[n+10],0,0,0,0,1);
   if(base===row)locate(row,target);
   else{
    row.motion.setPosition(tmp.copy(base.ref).applyMatrix4(row.motion).negate().add(target));
    row.posed=true
   }
  }
  function aim(a,b,start,end){
   u.subVectors(b.ref,a.ref).normalize();v.subVectors(end,start).normalize();
   quat.setFromUnitVectors(u,v);
   a.motion.makeRotationFromQuaternion(quat);
   // Match lengths along the limb only, so variable proportions do not
   // open gaps between the cuff and the wrist. Leave fingers unscaled.
   if(a!==parts[0].wrist&&a!==parts[1].wrist){
    const e=a.motion.elements,k=clamp(start.distanceTo(end)/Math.max(.001,a.ref.distanceTo(b.ref)),.72,1.29)-1;
    for(let col=0;col<3;col++)for(let row=0;row<3;row++)e[col*4+row]+=v.getComponent(row)*u.getComponent(col)*k
   }
   locate(a,start)
  }
  function draw(q){
   rig.matrix.copy(q.root);rig.matrixAutoUpdate=false;rig.matrixWorldNeedsUpdate=true;
   orient(A,0,q,q.pelvis);orient(H,3,q,q.face);
   if(spine)orient(spine,1,q,q.pelvis,A);
   if(neck)orient(neck,2,q,q.face,H);
   for(let i=0;i<2;i++){
    const r=parts[i],s=q.side[i];
    aim(r.hip,r.knee,s.hip,s.knee);aim(r.knee,r.foot,s.knee,s.ankle);
    orient(r.foot,s.i+2,q,s.ankle);
    aim(r.upper,r.lower,s.shoulder,s.elbow);aim(r.lower,r.wrist,s.elbow,s.wrist);
    if(r.finger)aim(r.wrist,r.finger,s.wrist,s.tip);
    else{r.wrist.motion.copy(r.lower.motion).setPosition(0,0,0);locate(r.wrist,s.wrist)}
   }
   for(const a of rows){
    if(!a.posed)a.motion.copy(a.parent?.motion||A.motion);
    a.world.multiplyMatrices(a.motion,a.bind);
    a.inverse.copy(a.world).invert();
    a.o.matrix.multiplyMatrices(a.parent?.inverse||a.base,a.world);
    a.o.matrixWorldNeedsUpdate=true
   }
  }
  return {rig,draw,tris:Math.round(tris)}
 }
 async function install(file){
  if(file.size>64*1024*1024)throw Error('请选择小于 64 MB 的 GLB');
  const data=await file.arrayBuffer(),head=new DataView(data);
  if(data.byteLength<28||head.getUint32(0,true)!==0x46546c67||head.getUint32(4,true)!==2||head.getUint32(8,true)!==data.byteLength||head.getUint32(16,true)!==0x4e4f534a)throw Error('请使用完整的 GLB 2.0 文件');
  const json=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,head.getUint32(12,true))));
  if([...(json.images||[]),...(json.buffers||[])].some(a=>a.uri&&!a.uri.startsWith('data:')))throw Error('请将贴图和几何数据内嵌在 GLB 中');
  const manager=new T.LoadingManager();
  manager.setURLModifier(url=>{
   if(!/^(blob:|data:)/.test(url))throw Error('模型包含外部链接');return url
  });
  const loader=new CFLoad.GLTFLoader(manager).setMeshoptDecoder(CFLoad.MeshoptDecoder);
  const g=await loader.parseAsync(data,'');
  let tmp;
  try{tmp=prepare(g.scene)}catch(e){release(g.scene);throw e}
  clear();skin=tmp;RocketPilot.equip(false);
  choose.textContent='移除 GLB';choose.title=file.name+' · '+tmp.tris+' 三角面';
  dock.close();
  if(!QuickTravel.active)await QuickTravel.pick('jet');
  notice('已载入本地飞行人物　·　'+tmp.tris.toLocaleString()+' 三角面')
 }
 function clear(){
  if(skin)release(skin.rig);
  skin=null;choose.textContent='载入 GLB';choose.title='本次浏览使用自己的骨骼人物，仅用于矢量飞行'
 }
 input.onchange=async()=>{
  const file=input.files[0];if(!file)return;
  choose.disabled=true;choose.textContent='读取中';
  try{await install(file)}
  catch(e){dock.close();notice('未替换人物　·　'+e.message.slice(0,52),4)}
  finally{choose.disabled=false;choose.textContent=skin?'移除 GLB':'载入 GLB';input.value=''}
 };
 choose.onclick=()=>{if(skin){clear();dock.close();notice('已恢复校园角色')}else input.click()};
 function draw(s,q){
  if(!skin)return false;
  if(s.dual){skin.rig.visible=false;return false}
  if(skin.rig.parent!==s.group)s.group.add(skin.rig);
  skin.rig.visible=true;if(s.outfit)s.outfit.root.visible=false;
  for(const b of s.pilot.batches.values())b.mesh.visible=false;
  skin.draw(q);return true
 }
 return {draw,get loaded(){return !!skin}}
})();
