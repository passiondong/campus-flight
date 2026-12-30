'use strict';
// Use the twelve surveyed classroom outlines and four stair stacks at
// all distances. At street scale the far version keeps the panel UVs,
// floor reveals and split roof levels but omits the internal stairs.
const HiveRange=(()=>{
 function begin(s){
  return {decks:[],start:world.children.length,panels:new Batch(),rims:new Batch(),cx:s.x,cz:s.z,cy:s.base+17.11}
 }
 function tower(group,s,contour,scale,count,type,which,base,heights){
  const ring=k=>contour(k*(type==='core'?1.052:1)).filter((p,i)=>!(i%2));
  const at=(p,y)=>s.v(p[0],y,p[1]);
  const bands=(target,lo,hi,y,h,col)=>{
   let u=0;
   for(let i=0;i<lo.length;i++){
    const j=(i+1)%lo.length,d=Math.hypot(lo[j][0]-lo[i][0],lo[j][1]-lo[i][1])/8.67;
    const a=at(lo[i],y),b=at(lo[j],y),c=at(hi[j],h),e=at(hi[i],h);
    target.tri(a,b,c,col,[u,0,u+d,0,u+d,1]);target.tri(a,c,e,col,[u,0,u+d,1,u,1]);u+=d
   }
  };
  const cap=(p,y,k)=>{
   const v=p.map(t=>at(t,y));
   for(let [a,b,c]of T.ShapeUtils.triangulateShape(p.map(t=>new T.Vector2(...t)),[]))
    group.rims.tri(v[c],v[b],v[a],k)
  };
  const ground=ring(scale(1)),core=type==='core',metal=0x5a5147;
  if(core||which===0||which>10)bands(group.rims,ground,ground,Math.min(...ground.map(base))-.132,4.956,core?0x91745e:0x7e7e75);
  if(!core&&which>=1&&which<=10){
   const x=(ground[0][0]+ground[ground.length/2][0])*.5;
   const z=(ground[0][1]+ground[ground.length/2][1])*.5;
   const post=(x,z,r)=>[[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]];
   for(let j of [0,3,6,12,15]){
    const [a,b]=ground[j],u=lerp(x,a,.57),v=lerp(z,b,.57);
    bands(group.rims,post(u,v,.236),post(lerp(x,a,.759),lerp(z,b,.759),.271),base([u,v])-.17,4.842,0xc4b8aa)
   }
  }
  cap(ground,4.81,0x817869);
  for(let j=1;j<count;j++){
   const lower=ring(scale(j)),upper=ring(scale(j+1)),y=heights[j],h=heights[j+1];
   if(core){
    bands(group.rims,lower,upper,y-.044,h-.493,which%2?0x826d58:0x836b55);
    bands(group.rims,upper,upper,h-.517,h,0x493c34)
   }
   else{
    bands(group.panels,lower,upper,y-.049,h-.598,0xffffff);
    bands(group.rims,upper,upper,h-.609,h+.021,metal)
   }
  }
  const p=ring(1.006),h=heights[count];
  bands(group.rims,p,p,h-.33,h+.347,0xe3d8c7);
  cap(p,h+.184,core?0x817e78:type==='shelter'?0xb5aea2:count===7?0x68794b:0xbeb1a4);
  if(!core&&count===7){
   const rim=ring(.948);
   bands(group.rims,rim,rim,h+.246,h+1.116,type==='shelter'?0x6f6958:0x5f7641)
  }
  if(type==='shelter'){
   const roof=ring(.961);
   bands(group.rims,roof,roof,36.46,37.31,0xbeb2a2);cap(roof,37.31,0xc8bcac)
  }
 }
 function finish(group,s,panels){
  const {start,first,outer,last:stacks,eaves:last,cx,cy,cz}=group;
  const omit=new Uint8Array((last-first)/3).fill(1);
  // Preserve the original skylight, cantilever slabs, columns and
  // retaining faces. Ranges are in the same order as the source batch.
  for(const [a,b]of [[stacks,outer],...group.decks])omit.fill(0,(a-first)/3,(b-first)/3);
  const fine=world.children.slice(start).filter(o=>o.isMesh&&!o.isInstancedMesh&&o.material.name!=='Atrium skylight');
  const front=group.panels.build(panels,false,false);
  fairPanels(front);
  const edge=group.rims.build(CampusLight.panel(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})),false,false);
  for(let m of [front,edge]){
   m.name='Learning Hub South · distant profile';m.visible=false;
   m.userData.staticBatch=false;m.userData.transient=true
  }
  world.userData.hiveRange={first,last,omit,fine,front,edge,cx,cy,cz}
 }
 function select(cam,view,hide,expose){
  const g=world.userData.hiveRange;
  if(!g||!FramePace.adaptive||quality>=2||CampusLens.active||SocialView.active||window.CampusAction?.active)return;
  const p=cam.position;
  const d2=(g.cx-p.x)**2+(g.cy-p.y)**2+(g.cz-p.z)**2;
  const h=renderer.getRenderTarget()?.height||renderer.domElement.height;
  const pixels=h*Math.abs(cam.projectionMatrix.elements[5])*.5;
  const cutoff=view?96:Math.max(115,pixels*(quality>0?.316:.235));
  if(d2<cutoff*cutoff)return;
  for(const mesh of g.fine)hide(mesh);
  for(const mesh of [g.front,g.edge]){expose.push(mesh);mesh.visible=true}
 }
 return {begin,tower,finish,select}
})();
