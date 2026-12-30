'use strict';
// Tile repeated geometry so that off-camera props can be culled independently.
let tiles=[],weatherLayers=[],treesInWinter=false,cacheCenter=new V(1e6,1e6,1e6),lastQuality=-1;
function tileRows(rows,g,mat,options={}){
 let bins=new Map(),span=options.span||260;
 for(let row of rows){
  const anchor=options.triples&&row[8]||row;
  let i=Math.floor(anchor[0]/span),j=Math.floor(anchor[2]/span),key=i+'_'+j;
  if(!bins.has(key))bins.set(key,{x:(i+.5)*span,z:(j+.5)*span,rows:[]});
  bins.get(key).rows.push(row)
 }
 let parent=new T.Group(),start=tiles.length;world.add(parent);
 for(let bin of bins.values()){
  let near=instances(bin.rows,g,mat,options.cast!==false);
  parent.add(near);near.computeBoundingSphere();
  let far=null;
  if(options.far){
   far=instances(bin.rows,options.far,mat,options.cast!==false);parent.add(far);far.computeBoundingSphere()
  }
  let detail=null;
  if(options.detail){
   const {geo,mat}=options.detail;
   detail=instances(bin.rows,geo,mat,options.cast!==false);parent.add(detail);detail.computeBoundingSphere()
  }
  const lobes=options.triples?.(bin.rows);
  tiles.push({lobes,x:bin.x,z:bin.z,near,far,detail,pad:span*.595,basic:options.lowDetail,range:options.detail?.distance||0,max:options.max||3600,threshold:options.threshold||500})
 }
 StreetView.source(parent,tiles.slice(start),options);
 return parent
}
function visibility(reset=false){
 Hinterland.adjust();
 if(!reset&&cacheCenter.distanceToSquared(camera.position)<625&&quality===lastQuality)return;
 lastQuality=quality;cacheCenter.copy(camera.position);updateSectors();
 let f=[.57,1,1.46][quality],{x,y,z}=camera.position;
 for(let t of tiles){
  const d=(x-t.x)**2+(z-t.z)**2+y*y*.63;
  const visible=d<(t.max*f+180)**2;
  const highest=!!t.detail&&visible&&(quality>0||t.basic)&&d<(t.range*f+t.pad)**2;
  if(t.detail)t.detail.visible=highest;
  t.near.visible=!highest&&visible&&(!t.far||d<(t.threshold*f+140)**2);
  if(t.far)t.far.visible=visible&&!t.near.visible&&!highest
 }
}
function setupTiles(){
 StreetView.reset();
 sectors=[];tiles=[];weatherLayers=[];foliageAtlas=null;lastQuality=-1;
}

