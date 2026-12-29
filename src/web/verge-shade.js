'use strict';
// Reuse the nearby contact pass on machines without the full shadow map.
// These are tree crowns in world space, not decals fixed to a flat road.
const VergeShade=(()=>{
 const groups=new Map(),cells=new Map(),stem=new T.Object3D();
 const span=26,limit=240;
 let trees,atX=Infinity,atZ=Infinity,key='';
 function leaf(kind){
  const c=document.createElement('canvas');c.width=c.height=320;
  const g=c.getContext('2d');
  let r=483107;
  const next=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296);
  const line=(x,y,X,Y,w)=>{
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.stroke()
  };
  g.translate(160,160);g.strokeStyle=g.fillStyle='#fff';g.lineCap='round';
  for(let i=0;i<11;i++){
   g.rotate(2.398+next()*.22);
   if(kind===2){
    const h=100+next()*42;
    line(0,0,0,h,2.2);
    for(let j=6;j<h;j+=4)for(let s of [-1,1])
     line(0,j,s*(15+next()*11)*Math.sin(j/h*3.05),j+10+next()*5,2.75);
    continue
   }
   const b=75+next()*39;
   line(0,0,0,b,kind===3?4:5);
   for(let j=0;j<6;j++){
    const d=(j+2)*b/9,s=j%2?1:-1;
    line(0,d,s*(21+next()*21),d+24,kind===3?2.4:3.5);
    if(kind===3){
     for(let k=1;k<4;k++)line(s*k*7,d+k*5,s*(k*10+7),d+17+next()*22,1.35);
     continue
    }
    const x=s*(11+next()*22),y=d+next()*18;
    for(let k=0;k<27;k++){
     const a=next()*6.283,l=next()*30;
     g.beginPath();
     g.ellipse(x+Math.cos(a)*l,y+Math.sin(a)*l,2+next()*7,2+next()*4,a,0,6.284);g.fill()
    }
   }
  }
  const map=new T.CanvasTexture(c);map.name='Canopy coverage';return map
 }
 function batch(kind){
  if(groups.has(kind))return groups.get(kind);
  const trunk=kind===4;
  const g=trunk?new T.CylinderGeometry(.22,.5,1,4,1,true):new T.PlaneGeometry().rotateX(-Math.PI/2);
  const m=new T.MeshBasicMaterial({color:0xffffff,map:trunk?null:leaf(kind),transparent:true,depthTest:false,depthWrite:false,toneMapped:false});
  const o=new T.InstancedMesh(g,m,limit);o.frustumCulled=false;o.count=0;
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);groups.set(kind,o);return o
 }
 function index(){
  cells.clear();trees=visibleTrees;atX=Infinity;
  for(const t of trees){
   const id=Math.floor(t[0]/span)*8192+Math.floor(t[1]/span);
   if(!cells.has(id))cells.set(id,[]);
   cells.get(id).push(t)
  }
 }
 function fill(x,y,z,wx,wy,wz,a,kind){
  const o=batch(kind);if(o.count>=limit)return;
  stem.position.set(x,y,z);stem.scale.set(wx,wy,wz);stem.rotation.y=a;
  stem.updateMatrix();o.setMatrixAt(o.count++,stem.matrix)
 }
 function cast(mask,center,radius){
  if(renderer.shadowMap.enabled||lights==='night')return;
  if(trees!==visibleTrees)index();
  const x=center.x,z=center.z,next=lights+Number(winter)+':'+radius;
  if(Math.abs(x-atX)>3||Math.abs(z-atZ)>3||next!==key){
   atX=x;atZ=z;key=next;
   for(const o of groups.values())o.count=0;
   const sunX=-lightAxis.x/lightAxis.y,sunZ=-lightAxis.z/lightAxis.y;
   const reach=radius*1.55+9,margin=lights==='gold'?85:19;
   for(let i=Math.floor((x-reach-margin)/span);i<=(x+reach+margin)/span;i++)
    for(let j=Math.floor((z-reach-margin)/span);j<=(z+reach+margin)/span;j++){
     const row=cells.get(i*8192+j);if(!row)continue;
     for(const [u,v,size,deck,type,w,kind,h,wide]of row){
      const H=(h||size*(tropic?.11:.092))*(type===2?.96:type===1?.56:.72);
      const R=wide||w*(type===1?.9:1.15);
      const dx=u-x+sunX*H,dz=v-z+sunZ*H;
      if(dx*dx+dz*dz>(reach+R)**2)continue;
      const y=deck??height(u,v),variant=type===2?2:!type&&winter&&!tropic?3:0;
      fill(u,y+H,v,R*2.28,1,R*2.1,u*.77+v*1.3,variant);
      const W=Math.max(.18,size*.0039);
      fill(u,y+H*.5,v,W,H,W,u,4)
     }
    }
   for(const o of groups.values())if(o.count)o.instanceMatrix.needsUpdate=true
  }
  const strength=winter&&tropic?.46:lights==='gold'?.71:.77;
  for(const [kind,o]of groups)if(o.count){
   o.material.opacity=kind===4?.88:strength;mask.add(o)
  }
 }
 function reset(){
  for(const o of groups.values()){
   o.removeFromParent();o.dispose();o.geometry.dispose();o.material.map?.dispose();o.material.dispose()
  }
  groups.clear();cells.clear();trees=null;atX=Infinity
 }
 return {cast,reset}
})();
