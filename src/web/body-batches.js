'use strict';
// The editable source vehicle stays intact. Coalesce opaque panels on the
// local clone only when their material, vertex layout and moving parent agree.
const BodyBatches={
 prepare(display){
  const car=display.body;
  car.updateMatrixWorld(true);
  const bins=new Map();
  const pivots=new Set([car,display.steering,...display.doors.map(d=>d.mesh)]);
  for(let part of display.wheels){pivots.add(part.wheel);pivots.add(part.steering)}
  let before=0,removed=0;
  car.traverse(o=>{
   if(!o.isMesh)return;
   before++;
   const {geometry:g,material:m}=o;
   if(m.transparent||m.transmission||m.opacity<1||o.children.length||!o.visible||pivots.has(o)||!g.index||o.isSkinnedMesh||o.isInstancedMesh)return;
   if(/^(rim|tire|brake_disc)/.test(m.name)||Object.keys(g.morphAttributes).length)return;
   let pivot=o.parent;
   while(pivot&&!pivots.has(pivot))pivot=pivot.parent;
   if(!pivot||pivot.isMesh||pivot===display.steering)return;
   const layout=Object.keys(g.attributes).sort().map(k=>k+g.attributes[k].itemSize).join('/');
   const key=[pivot.id,m.id,layout,o.castShadow,o.receiveShadow,o.renderOrder,o.layers.mask].join('~');
   if(!bins.has(key))bins.set(key,{pivot,all:[]});
   bins.get(key).all.push(o)
  });
  for(const {pivot,all} of bins.values()){
   if(all.length<2)continue;
   const inv=pivot.matrixWorld.clone().invert();
   const parts=all.map(o=>{
    const geo=new T.BufferGeometry();
    for(const [key,a] of Object.entries(o.geometry.attributes)){
     const wide=a.itemSize;
     const values=new Float32Array(a.count*wide);
     for(let j=0,k=0;j<a.count;j++){
      values[k++]=a.getX(j);
      if(wide>=2)values[k++]=a.getY(j);
      if(wide>=3)values[k++]=a.getZ(j);
      if(wide>=4)values[k++]=a.getW(j)
     }
     geo.setAttribute(key,new T.BufferAttribute(values,wide))
    }
    const m=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);
    geo.setIndex(o.geometry.index.clone());geo.applyMatrix4(m);
    if(m.determinant()<0){
     const idx=geo.index.array;
     for(let j=0;j<idx.length;j+=3){const a=idx[j];idx[j]=idx[j+1];idx[j+1]=a}
     const t=geo.attributes.tangent;
     if(t)for(let j=0;j<t.count;j++)t.setW(j,-t.getW(j))
    }
    return geo
   });
   const g=CFLoad.BufferGeometryUtils.mergeGeometries(parts);
   parts.forEach(geo=>geo.dispose());if(!g)continue;
   const first=all[0],o=new T.Mesh(g,first.material);
   o.name='Body · '+first.material.name;
   o.castShadow=first.castShadow;o.receiveShadow=first.receiveShadow;
   o.layers.mask=first.layers.mask;o.renderOrder=first.renderOrder;
   for(const source of all)source.removeFromParent();
   pivot.add(o);display.owned.push(g);removed+=all.length-1
  }
  display.panelCount={before,after:before-removed}
 }
};
