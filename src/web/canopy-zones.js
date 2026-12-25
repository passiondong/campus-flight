'use strict';
// Use local seed values so that adding a species changes neither traffic nor
// student positions. The communities are visual interpretations of the
// campus landscape. Individual stems do not constitute a tree inventory.
const Planting=(()=>{
 const select=(a,b,k)=>{let m=((a*101.1+b*43.382+k*18.724)%26.13);m=Math.sin(m*3.679)*41998.7;return m-Math.floor(m)};
 function species(x,z,form,r){
  if(tropic){
   if(form===1)return r<.73?'rain':'angsa';
   if(Math.abs(x+270)<130&&Math.abs(z+770)<120)return r<.78?'rain':'angsa';
   return r>.426?'angsa':'rain'
  }
  if(z>59&&z<119&&x>-204&&x<-81){
   if(x< -150||x>-120)return 'willow';
   return x<-136?'plane':'camphor'
  }
  if(x>674&&x<880&&Math.abs(z+5)<16){
   // Street trees grow above clear pedestrian and vehicle entrances.
   return x>754?(x>799?'plane':'camphor'):r<.184?'ginkgo':'plane'
  }
  if(form===1&&z>300&&Math.abs(x+134)<245)return r<.55?'ginkgo':'camphor';
  if(form===1)return r<.24?'ginkgo':r>.74?'camphor':'plane';
  return r<.41?'camphor':r<.82?'plane':'ginkgo'
 }
 const colors={
  plane:[0x67954c,0x709857,0x87a856,0x94ab56,0x73a04d,0x76a044],
  camphor:[0x508247,0x659a67,0x3b8259,0x548949,0x4e8a4f,0x5c9a54],
  willow:[0xa6b85c,0x99b260,0x86ad56,0x9db166],
  rain:[0x468240,0x2e754b,0x598949,0x477e43,0x578e48,0x478448],
  angsa:[0x688f37,0x759446,0x629d45,0x4c9043,0x3d8147,0x57873b],
  ginkgo:[0x8bb453,0x94b74d,0xa7bb4b,0x84aa5e,0x9cb053]
 };
 function add(rows,x,y,z,deck,form,size,h,w,angle){
  const kind=species(x,z,form,select(x,z,0));
  const broad=kind==='rain',hang=kind==='willow',yellow=kind==='ginkgo';
  const speciesColors=colors[kind],col=speciesColors[(select(x,z,1)*speciesColors.length)|0];
  const n=select(x,z,2),tilt=select(x,z,3);
  const scale=.854+n*.211;
  const spread=hang?.889:broad?1.318:kind==='angsa'?1.07:yellow?.912:1.036;
  const radius=w*spread*(.951+.136*tilt);
  const [level,widthFactor]=Arbor.frame(kind);
  const tall=scale*h*(broad?1.132:hang?.955:yellow?1.064:1.);
  const width=widthFactor*tall;
  const aspect=.739+.391*select(x,z,4);
  const phase=angle+.031*tilt;
  const group=rows[kind]??={leaves:[],limbs:[]};
  group.leaves.push([x,y+tall*level,z,radius,width,radius*aspect,col,phase]);
  group.limbs.push([x,y+tall*level,z,radius,width,radius*aspect,kind==='plane'?0x725f4c:0x614c3c,phase]);
  const high=tall*level+width*Arbor.size[Arbor.names.indexOf(kind)][2];
  visibleTrees.push([x,z,size*scale,deck,0,radius,kind,high,Math.max(1,aspect)*radius*1.38])
 }
 function bind(rows){
  for(const [kind,row] of Object.entries(rows)){
   const tree=Arbor.build(kind),mat=new T.MeshLambertMaterial({vertexColors:true});
   const middle=Arbor.portrait(kind);
   const far=clusterGeometry([[0,.31,0,1.11,1.031,1.1,.928]]);
   const envelope=clusterGeometry([[0,.675,0,.791,.602,.76,1.111],[-.411,.322,.217,.776,.678,.742,1.018],
    [.482,.358,.205,.733,.598,.79,.988],[.033,.235,-.494,.783,.593,.64,.851]]);
   const o=tileRows(row.leaves,envelope,mat,{far,threshold:492,detail:tree.crown,middle,span:188,
    lowDetail:true,type:'elm',species:kind});
   treeParts.push({material:tree.crown.mat},{material:mat},middle);
   foliage??={material:mat};
   if(!tropic&&kind!=='camphor')weatherLayers.push(o);
   const sticks=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
   tileRows(row.limbs,tree.sticks,sticks,{cast:true,max:517,far:tree.stick,threshold:136,detail:tree.limbs,
    span:188,lowDetail:true,type:'limbs',species:kind});
   if(tree.hanging){
    const b=tree.hanging;
    const h=tileRows(row.leaves,b.geo,b.mat,{max:92,span:187,type:'tassel',cast:true});
    treeParts.push({material:b.mat});weatherLayers.push(h)
   }
  }
 }
 return {add,bind}
})();
