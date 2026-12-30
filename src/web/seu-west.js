'use strict';
// The old centreline crosses the mapped drain (281) on Nangong Road.
// Local x heads towards Jizhong Hall. Keep water off the two sidewalks.
const SEUWest=(()=>{
 const x0=-723.0,z0=91.46,a=-.06145,co=Math.cos(a),si=Math.sin(a);
 const pt=(u,v)=>[x0+co*u-si*v,z0+si*u+co*v];
 const ready=new WeakSet();
 // Keep the route from the west plaza to the three openings clear.
 // Local u follows the bridge rather than the vertical gate frame.
 const flowerRow=[[-126.882,17.992,.953],[-138.893,18.392,.878]];
 const north=[[-10.05,-10.03],[10.03,-10.03],[10.472,-24.494],[11.77,-34.841],
  [14.641,-44.375],[20.151,-56.595],[27.136,-65.269],[36.491,-73.292],
  [47.764,-79.08],[56.31,-80.478],[56.646,-92.341],[42.135,-86.443],
  [28.944,-80.314],[20.251,-74.578],[11.702,-68.688],[5.632,-58.925],
  [1.439,-44.517],[-1.011,-34.104],[-3.783,-26.544],[-10.118,-24.226],
  [-39.585,-22.17],[-59.713,-21.256],[-71.961,-19.935],[-72.102,-15.049],
  [-43.541,-16.578],[-24.728,-17.674],[-11.5,-17.126]];
 const south=[[-10.029,10.047],[10.044,10.047],[11.884,16.283],[13.455,29.897],
  [10.083,38.992],[-1.185,40.204],[-15.276,42.234],[-37.945,41.055],
  [-50.787,37.116],[-58.672,32.233],[-61.722,22.244],[-56.753,19.137],
  [-39.462,20.016],[-24.174,21.412],[-13.973,24.552],[-9.61,23.447]];
 const bendN=[[12.93,-9.565],[13.763,-30.535],[17.68,-43.483],[23.138,-54.282],
  [30.079,-63.268],[39.345,-70.582],[48.782,-75.024],[58.617,-76.813]];
 const bendS=[[13.448,9.879],[15.67,27.938],[20.587,42.281],[26.51,53.942],
  [36.392,63.183],[45.494,70.55],[53.393,74.142],[60.76,76.236]];
 function prepare(d,paths){
  if(d.k!=='seu'||ready.has(d)||d.roads[281]?.[0]!=='river'||d.roads[97]?.[4]!=='南工路')return;
  ready.add(d);
  const ponds=[north,south].map(p=>p.map(t=>pt(...t)));
  // Drainage ditches off the two sides of the gate follow the avenue.
  ponds.push([[-824,73],[-836,64],[-856,50],[-868,42],[-875,33],[-879,17],[-882,-9],
    [-887,-30],[-884,-31],[-877,-14],[-871,21],[-866,31],[-852,43],[-832,56],[-823,66]],
   [[-819,124],[-823,134],[-841,148],[-849,161],[-850,178],[-844,216],[-842,228],
    [-839,231],[-840,205],[-843,177],[-840,165],[-835,156],[-817,138],[-814,127]]);
  for(const [j,outline]of ponds.entries()){
   const t=outline.reduce((n,[x,z],i)=>{const [u,v]=outline[(i+1)%outline.length];return n+x*v-u*z},0);
   d.areas.push(['water',[outline],'',[],['南工路桥北水道','西门南池','西门北侧水沟','西门南侧水沟'][j],Math.abs(t)*.5])
  }
  for(const [side,curve]of [[-1,bendN],[1,bendS]]){
   const ps=[[12.527,side*6.778],...curve].map(p=>pt(...p));
   d.roads.push(['walk',2.371,ps,0,'','footway']);paths.set(ps,'seuStone')
  }
  d.trees=d.trees.filter(([x,z])=>{
   if(x< -899||x> -650||z< -45||z>241)return true;
   if(approach(x,z,2.151)||ponds.some(p=>pointIn(x,z,p)))return false;
   return true
  })
 }
 function pointIn(x,z,p){
  let inside=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [u,v]=p[i],[s,t]=p[j];
   if((v>z)!==(t>z)&&x<(s-u)*(z-v)/(t-v)+u)inside=!inside
  }
  return inside
 }
 function approach(x,z,margin=0){
  if(x< -806||x> -680)return false;
  const u=(x-x0)*co+(z-z0)*si,v=(z-z0)*co-(x-x0)*si;
  return u<39.119&&Math.abs(v)<(Math.abs(u)<13.46?10.669:7.726)+margin
 }
 function path(x,z){return D.k==='seu'&&approach(x,z,.064)}
 function lamp(x,z){
  if(D.k!=='seu'||!approach(x,z))return Nangong.lamp(x,z);
  const u=(x-x0)*co+(z-z0)*si,q=Math.sign((z-z0)*co-(x-x0)*si);
  const s=clamp(u,-67.542,34.881);
  return pt(Math.abs(s)>17.44?s:s<0?-17.44:17.44,q*7.354)
 }
 function surface(mk){
  if(!ready.has(D))return;
  Nangong.surface(mk);
  const at=(x,z,h)=>{
   const [u,v]=pt(x,z);
   return [u,height(u,v)+h,v]
  };
  const n=78;
  for(let j=0;j<n;j++){
   const u=lerp(-76.872,39.221,j/n),v=lerp(-76.872,39.221,(j+1)/n);
   const edge=x=>7.812+2.344*clamp((17.35-Math.abs(x))/5.996,0,1);
   for(const q of [-1,1]){
    const color=0xffffff,side=mk('seuStone');
    side.quad(at(u,5.647*q,.147),at(u,edge(u)*q,.147),at(v,edge(v)*q,.147),at(v,5.647*q,.147),color,.658,.291);
    const k=mk('curb');
    k.quad(at(u,5.646*q,.046),at(v,5.646*q,.046),at(v,5.646*q,.174),at(u,5.646*q,.174),0x8c8980);
    k.quad(at(u,5.644*q,.174),at(v,5.644*q,.174),at(v,5.827*q,.174),at(u,5.827*q,.174),0xd0cabc);
    if(j%5!==4)k.quad(at(u,6.46*q,.154),at(v,6.46*q,.154),at(v,6.765*q,.154),at(u,6.765*q,.154),0xcda95f)
   }
  }
 }

 function bridge(f){
  const base=height(x0,z0);
  const s=new Site({x:x0,z:z0,h:0,y:base},-1,null,null,f,a),grey=0xbdb9ae;
  const stones=[];
  for(const q of [-1,1]){
   const w=q*10.149;
   s.box(0,.036,w,22.443,.53,.693,0x8d8a82);
   s.box(0,.311,w,22.541,.12,.721,grey);
   s.box(0,1.212,w,22.061,.153,.345,0xd4cebf);
   for(let j=-5;j<=5;j++){
    s.box(j*2.164,.803,w,.316,1.091,.348,grey);
    s.box(j*2.164,1.383,w,.379,.107,.416,0xd9d5c9);
    if(Math.abs(j)===5){
     s.box(j*2.164,.639,w,.673,1.52,.716,0xb2aea3);
     s.box(j*2.164,1.431,w,.724,.161,.785,grey)
    }
    if(j===5)continue;
    const x=j*2.164+1.082;
    s.box(x,.501,w,1.895,.124,.194,0xe0dacc);
    s.box(x,1.011,w,1.892,.113,.191,0xd5d0c1);
    for(let k=-3;k<=3;k++)s.box(x+k*.244,.738,w,.092,.454,.113,k%2?0xaaa799:0xc1bfb3)
   }
   addShape([[-11.27,w-.277],[-11.27,w+.277],[11.27,w+.277],[11.27,w-.277]].map(t=>pt(...t)),base-.372,base+1.441);
   const bend=q===1?bendS:bendN;
   const bank=bend.map(([x,z])=>pt(x-1.473,z+q*.452));
   for(let j=1;j<bank.length;j++){
    const A=bank[j-1],B=bank[j],dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz),n=Math.ceil(l/1.994);
    for(let k=0;k<n;k++){
     const p=[A[0]+dx*k/n,A[1]+dz*k/n],b=[p[0]+dx/n,p[1]+dz/n],y=height(...p);
     f.bar(p,b,y+.109,.419,.381,0x9d9586);
     f.bar(p,b,y+.333,.477,.133,0xd1c9b4);
     if(k%2===0)stones.push([p[0]-.703,y+.082,p[1]+q*.237,.518,.331,.734,0x978f74,k+.48*j])
    }
   }
   for(const [d,u]of flowerRow){
    const [x,z]=pt(d,u*q),y=height(x,z);
    f.box(x,y+.098,z,1.82,.218,1.698,0xb7afa3,-a);
    f.box(x,y+.21,z,1.624,.036,1.51,0x6a6658,-a);
    for(let k=-4;k<=4;k++){
     const [X,Z]=pt(d+k*.163,u*q);
     f.box(X,y+.238,Z,.072,.028,1.423,0x3e4846,-a)
    }
    addShape(s.ring(d,u*q,.221,8).map(p=>pt(...p)),y-.2,y+2.22)
   }
  }
  for(const [u,v,r]of [[29,-28,1.09],[31.232,-27.03,.611],[32.673,-28.64,.63],[39.611,-19.07,.91],[40.79,-19.9,.653],
    [31.47,26.817,1.18],[33.91,27.138,.681],[35.81,24.174,.494],[20.214,-19.73,.483],[-20.11,14.44,.632]]){
   const [x,z]=pt(u,v);
   stones.push([x,height(x,z)+r*.197,z,r*1.267,r*.677,r,0xc68741,u+.711])
  }
  rockBorder(stones);
  flowers()
 }
 function flowers(){
  const trunks=new ModelParts(),heads=new ModelParts(),trees=[],clusters=[],leaves=new Grove.MeshBuilder();
  const t={v:(x,y,z)=>[x,y,z],i:-1,tops:trunks};
  const branch=(a,b,r)=>brace(t,a,b,r,0x685342,r>.06?7:4);
  const pt0=[.034,1.143,.03],pt1=[-.084,2.467,-.045];
  branch([0,-.062,0],pt0,.149);branch(pt0,pt1,.129);
  Grove.begin(560831);
  for(let j=0;j<12;j++){
   const a=j*2.401,r=2.541-.167*j;
   const A=pt1,B=[r*.44*Math.cos(a),3.28+.073*j,r*.44*Math.sin(a)];
   const P=[B[0]*.47+.086*Math.sin(j),B[1]-.394-.113*Math.cos(j),B[2]*.416];
   const start=[A[0],A[1]-.048*(j%5),A[2]];
   branch(start,P,.065-.002*(j%5));branch(P,B,.047);
   for(let k=0;k<3;k++){
    const m=a+(k-1)*.411,dx=Math.cos(m),dz=Math.sin(m),y=4.332+.146*j+.189*Math.sin(m*4.112);
    const C=[r*dx,y,r*dz];
    const P1=[(B[0]+C[0])*.5+.135*Math.sin(m),y*.441+B[1]*.559,(B[2]+C[2])*.5+.094*Math.cos(m)];
    branch(B,P1,.034);branch(P1,C,.018);
    clusters.push([C[0],y,C[2],.928,.827,.838,.882+.096*(k-1)]);
    for(let u=0;u<15;u++){
     const angle=m+u*2.437;
     const x=C[0]+.541*Math.cos(angle),z=C[2]+.551*Math.sin(angle),h=y+.421*Math.cos(u);
     const end=new V(x,h,z),v=new V(x+.37*Math.cos(angle),h+.411,z+.392*Math.sin(angle));
     leaves.spray(new V(...C),end,.76,u*.844,false,.86+.18*Math.sin(u*6.81));
     leaves.spray(end,v,.733,angle-.67,false,1.1);
     if((j*2+u+k)%4!==0)continue;
     for(let n=0;n<24;n++){
      const e=n*2.361,dx=.116+.091*Math.sin(e*.739);
      const cx=x+dx*Math.cos(e)+.118*Math.cos(m),cz=z+dx*Math.sin(e)+.167*Math.sin(m),cy=h+.024*n+.042*Math.sin(j+u+e);
      for(let i=0;i<5;i++){
       const phi=i*tau/5+e;
       const p=f=>[cx+.074*Math.cos(f),cy+.064*Math.sin(f+.52*e),cz+.075*Math.sin(f)];
       heads.tri([cx,cy,cz],p(phi),p(phi+1.197),[0xdc4f76,0xffbcbc,0xf18aa5,0xffccc4][(i+n+u)%4])
      }
     }
    }
   }
  }
  for(const q of [-1,1])for(const [d,u,r]of flowerRow){
   const [x,z]=pt(d,u*q);
   trees.push([x,height(x,z),z,r,r+.069*q,r,0xffffff,q*d*.176])
  }
  const detail=Grove.needles(leaves,false);
  detail.distance=94;treeParts.push({material:detail.mat});
  const leaf=tileRows(trees.map((o,i)=>[...o.slice(0,6),i%2?0x61934d:0x567f44,o[7]]),
   clusterGeometry(clusters),new T.MeshLambertMaterial({vertexColors:true}),{detail,max:375,span:79,lowDetail:true});
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  tileRows(trees,trunks.geometry(),material,{max:226,span:79});
  const blooms=tileRows(trees,heads.geometry(),material,{span:79,max:104,cast:false});
  weatherLayers.push(leaf,blooms)
 }
 function shade(add){
  Nangong.shade(add);
  for(const q of [-1,1])for(const [u,v,size]of [[-104.262,20.17,101],[-99.31,24.62,94],
    [-94.35,17.9,86],[-85.56,13.63,83],[-78.88,12.14,81],[-109.89,26.73,96]]){
   const [x,z]=pt(u,v*q);
   if(!visibleTrees.some(([X,Z])=>(X-x)**2+(Z-z)**2<13))add(x,z,size+q*3,1,undefined,true)
  }
  for(const q of [-1,1]){
   for(const u of [-64.77,-56.162,-47.69,-39.14,-30.404,-21.71,21.077,30.514,38.777]){
    const [x,z]=pt(u,q*(8.918+.623*Math.sin(u)));
    if(!visibleTrees.some(([X,Z])=>(X-x)**2+(Z-z)**2<10))add(x,z,77+8*Math.cos(u*7.41),1)
   }
  }
  for(const [u,v]of [[22,-42],[25,-31],[35,-57],[33,-39],[33,-44],[46,-49],[41,-33],[39,-67],[51,-57],[46,-24],[20,-23],
    [37,29],[35,41],[42,55],[52,69],[49,61],[48,50],[26,15],[23,23],[-26,49],[-43,45],[-62,41],[-23,-26],[-38,-29],[-49,-27]]){
   const [x,z]=pt(u,v);add(x,z,76+12*Math.cos(7.9*v),1)
  }
 }
 return {prepare,path,lamp,surface,bridge,shade}
})();

// Nangong Road is not one constant-width carriageway. Across the lawn it is
// a walk, then roughly twenty metres between the kerbs at the gym, and
// about eleven in front of Jizhong. Both road axes stay exactly where the
// survey put them. Store lengths and offsets in their local metric frames.
const Nangong=(()=>{
 const pairs=new WeakMap();
 function board(signs){
  const t=pairs.get(D);if(!t)return;
  // The road-name photograph looks south across the street, with an
  // east arrow on the left. Take the existing plate to the north side
  // of the crossing where it can be read from the walk.
  const w=t[97];
  const named=signs.find(p=>p.name==='南工路'&&p.x> -519&&p.x< -433);
  if(named){
   [named.x,named.z]=w.at(82.406,-6.625);
   named.angle=-w.a
  }
 }
 const slot=(i,ps,half)=>{
  const [[x,z],[u,v]]=ps,a=Math.atan2(v-z,u-x),c=Math.cos(a),r=Math.sin(a);
  const X=(x+u)/2,Z=(z+v)/2,l=Math.hypot(u-x,v-z);
  return {i,X,Z,a,c,r,l,half,ps,at:(p,q)=>[X+p*c-q*r,Z+p*r+q*c],
   local:(x,z)=>[(x-X)*c+(z-Z)*r,(z-Z)*c-(x-X)*r]}
 };
 // The two banks of parked cars flank the side road opposite the hall.
 const bays=[[-10.354,12],[90.37,15]],step=5.878;
 function prepare(d,info){
  if(d.k!=='seu'||pairs.has(d))return;
  const t={};
  for(const [i,half]of [[97,5.646],[231,10.038]]){
   const row=d.roads[i];
   if(row[4]!=='南工路'||row[2].length!==2||row[0]!=='road')return;
   t[i]=slot(i,row[2],half)
  }
  for(const j of Object.values(t)){
   d.roads[j.i][1]=2*j.half;
   info.set(j.ps,{...info.get(j.ps),i:j.i,nangong:true,asphalt:'seuEmpty'})
  }
  pairs.set(d,t);
  if(typeof streetData!=='undefined'&&streetData.seu){
   const cars=streetData.seu.parking;
   if(!cars.some(t=>t[4]==='nangong')){
    const w=t[97];
    for(let [start,n]of bays)for(let i=0;i<n;i++){
     const u=start+i*step;
     // Leave the walk in front of the mechanical engineering gate open.
     if(n===15&&i===7)continue;
     const used=n===15&&i===9||(i*17+n)%13<9;
     cars.push([...w.at(u,7.202),w.a,used?1:0,'nangong'])
    }
   }
  }
 }
 // Clear the old tree strips before replacing them at the outside
 // edges. Leave all trees beyond the small strips untouched.
 function clear(x,z){
  const t=pairs.get(D);if(!t||z< -8||z>118)return false;
  if(x>=128&&x<410){
   const [u,v]=t[231].local(x,z);
   return u> -136&&u<135&&Math.abs(v)<23.7
  }
  if(x> -624&&x< -392){
   const [u,v]=t[97].local(x,z);
   return u> -23.26&&u<198.15&&v> -11.918&&v<13.844
  }
  return false
 }
 function mask(){
  const t=pairs.get(D);if(!t)return;
  for(const [i,u,v,l,w]of [[231,-.62,0,264.691,44.853],[97,84,.763,210.431,22.887]]){
   const {X,Z,a}=t[i];stoneAprons.push([X,Z,a,u,v,l,w])
  }
 }
 function lamp(x,z){
  const t=pairs.get(D);if(!t)return [x,z];
  const w=t[97],[u,v]=w.local(x,z);
  if(u<-23||u>195)return [x,z];
  // Set the southern lamps behind the parking bays, with room for
  // the through walk and a clear line of sight at the branch road.
  return w.at(u,v>0?9.153:-6.563)
 }
 function treePoints(e,add){
  for(let q of [-1,1])for(let j=-14;j<=14;j++){
   const u=8.348*j;
   if(Math.abs(u+8)<3.881)continue;
   add(e,u,q*21.282,79+((j*13+249)%17));
   if(Math.abs(u+69)>26.2&&Math.abs(u-66)>27&&Math.abs(u+8.666)>4.124)
    add(e,u-.681,q*12.824,59+(j*3+45)%11)
  }
 }
 function surface(mk){
  const t=pairs.get(D);if(!t)return;
  const road=mk('seuEmpty'),paver=mk('seuStone'),rim=mk('curb');
  function lay(s,sheet,l,r,b,d,h,repeat,col=0xffffff){
   const first=sheet.uv.length;
   groundPatch(sheet,...s.at((l+r)/2,(b+d)/2),r-l,Math.abs(d-b),s.a,h,col);
   for(let i=first;i<sheet.uv.length;i+=2){
    sheet.uv[i]*=(r-l)/repeat;sheet.uv[i+1]*=Math.abs(d-b)/repeat
   }
  }
  function walk(s,l,r,edge,far){
   const q=Math.sign(edge),n=Math.ceil((r-l)/2.41);
   lay(s,paver,l,r,edge,far,.139,4.76);
   const at=(i,d,h)=>{
    const [x,z]=s.at(lerp(l,r,i/n),edge+q*d);
    return [x,height(x,z)+h,z]
   };
   for(let j=0;j<n;j++){
    rim.quad(at(j,0,.013),at(j,0,.167),at(j+1,0,.167),at(j+1,0,.013),0x8b8c85);
    rim.quad(at(j,0,.169),at(j,.234,.169),at(j+1,.234,.169),at(j+1,0,.169),j%4?0xd9d8cc:0xcecfc8)
   }
  }
  treePoints(t[231],(s,u,v)=>{
   if(Math.abs(v)>20&&u>24&&u<104)return;
   lay(s,rim,u-.932,u+.932,v-.913,v+.913,.157,1,0x979085);
   lay(s,rim,u-.756,u+.756,v-.743,v+.743,.168,1,0x685c46);
   if(quality)for(let i=-2;i<=2;i++){
    const z=v+.25*i;
    lay(s,rim,u-.743,u-.244,z-.034,z+.034,.178,1,0x43483d);
    lay(s,rim,u+.244,u+.743,z-.034,z+.034,.178,1,0x43483d)
   }
  });
  for(let s of Object.values(t)){
   lay(s,road,-s.l*.5,s.l*.5,-s.half,s.half,.062,6.37);
   if(s.i===97){
    for(const [l,r]of [[-18.7,69.441],[82.13,188.081]]){
     walk(s,l,r,-s.half,-10.827);
     walk(s,l,r,8.611,12.414);
     lay(s,road,l,r,s.half-.017,8.631,.028,6.454,0xe6e7e4)
    }
    for(const [l,r]of [[-19.4,-13.21],[63.114,69.466],[82.107,87.116],[128.664,134.372],[176.33,188.023]])
     lay(s,paver,l,r,s.half,8.641,.129,4.76);
    // The northward continuation is a paved forecourt. Only the
    // branch turning south is mapped as a motor road.
    lay(s,paver,69.447,82.123,-34.612,-s.half,.123,4.76);
    walk(s,69.446,82.126,-s.half,-10.829)
   }else{
    for(let q of [-1,1]){
     walk(s,-127.019,129.368,q*s.half,q*22.38);
     for(let u of [-119.788,-83.611,5.266,36.85,108.301,123.517])
      lay(s,rim,u,u+.146,q*10.388,q*22.393,.155,3.8,0xa29985)
    }
   }
  }
 }
 function paint(marks,touched){
  const t=pairs.get(D);if(!t)return;
  const white=0xe9e9df,gold=0xeabe56;
  const bar=(s,x,z,w,d,col=white,h=.111)=>groundPatch(marks,...s.at(x,z),w,d,s.a,h,col);
  const zebra=(s,x,z,span,count,len=4.57,rot=false)=>{
   for(let i=0;i<count;i++){
    const u=span*((i+.5)/count-.5);
    bar(s,x+(rot?u:0),z+(rot?0:u),rot?.445:len,rot?len:.445,white,.125)
   }
   touched.push(s.at(x,z))
  };
  const e=t[231],w=t[97];
  // Long centre stripe interrupted at the cross path and at both ends.
  for(const [a,b]of [[-126.613,-12.74],[-3.713,128.32]]){
   bar(e,(a+b)*.5,0,b-a,.183,gold);
   for(const q of [-1,1]){
    bar(e,(a+b)/2,q*9.644,b-a,.121);
    for(let x=a+.393;x<b-2.8;x+=8.974)bar(e,x+1.264,q*6.561,2.519,.121,0xd8dacf)
   }
  }
  for(let i=-1;i<=1;i++)bar(e,-8.097+i*3.14,0,1.586,.181,gold);
  zebra(e,-129.251,0,19.554,21,4.963);
  // The other crossing connects to the gym's T-junction.
  for(const [a,b]of [[-199.156,-85.692],[-18.356,65.137],[85.361,182.538]]){
   bar(w,(a+b)*.5,0,b-a,.169,gold);
   for(let q of [-1,1])bar(w,(a+b)*.5,q*5.303,b-a,.121)
  }
  for(let x of [66.714,84.847,186.045])zebra(w,x,0,11.058,13,4.028);
  zebra(w,75.67,9.579,6.241,7,3.983,true);
  for(let j of [1,2,3])bar(w,70.546+j*2.476,0,1.117,.17,gold)
 }
 // Long beds near the carriageway and the shallow scallops along the
 // building edge are visible in the overhead view. Keep a continuous
 // paved strip inside the outer trees and along the kerb.
 function gardens(f,beds){
  const t=pairs.get(D);if(!t)return;
  const e=t[231],w=t[97];
  const origin=(a)=>{const s=new Site({x:a.X,z:a.Z,h:0,y:height(a.X,a.Z)},-1,null,null,f,a.a);
   s.floor=(u,v)=>height(...s.pt(u,v))-s.base;return s};
  const a=origin(e),b=origin(w);
  // Drive collision already reads this parking list. Also give each
  // occupied bay a footprint for people walking behind the cars.
  for(const [x,z,r,occupied,lot]of streetData.seu.parking){
   if(!occupied||lot!=='nangong')continue;
   const [u,v]=w.local(x,z),y=height(x,z);
   const pts=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,k])=>w.at(u+j*2.239,v+k*.926));
   addShape(pts,y-.136,y+1.374)
  }
  const bed=(s,u,v,W,D,c)=>{
   const y=s.floor(u,v);
   s.box(u,y+.153,v,W+.35,.278,D+.381,0xafaa96);
   beds.bed(s,u,v,W,D,.739,c)
  };
  for(let q of [-1,1]){
   for(const x of [-70.634,67.901]){
    const v=q*13.64;
    for(const j of [-1,1]){
     const u=x+j*11.486;
     bed(a,u,v,14.683,3.211,j===q?0x6e8738:0x824335);
     for(let n=0;n<4;n++)beds.ball(a,u-5.418+3.53*n,v,1.149,1.115-.194*Math.cos(n*2.156),q===j?0x859547:0x536f31)
    }
    bed(a,x,v,8.41,.791,0x4a6a36);
    for(let j of [-1,1]){
     const p=[[x+j*18.55,v],[x+j*25.34,v]];
     beds.line(a,p,.857,.66,0x5f7635)
    }
   }
   for(let i=0;i<4;i++){
    const u=29.859+i*20.731,v=23.154*q;
    const y=a.floor(u,v);
    const sweep=Array.from({length:13},(_,j)=>[u+Math.cos(j*PI/12)*4.413,v-1.763*q*Math.sin(j*PI/12)]);
    beds.line(a,sweep,.849,.958,0x748938);
    for(let j=1;j<sweep.length;j++){
     const [x,z]=sweep[j-1],[X,Z]=sweep[j];
     const l=Math.hypot(X-x,Z-z),dx=(z-Z)/l*q*.556,dz=(X-x)/l*q*.556;
     a.box((x+X)*.5+dx,y+.172,(z+Z)*.5+dz,l+.112,.429,.211,0xc4bdaa,Math.atan2(Z-z,X-x))
    }
   }
   for(const [x,m]of [[-104,32.681],[-31.132,31.457],[48.43,21.103],[87.448,22.467],[113.512,15.923]])
    bed(a,x,q*23.576,m,1.314,0x526f32)
  }
  for(const [x,m]of [[22.714,70.168],[129.13,81.958]])
   bed(b,x,-12.492,m,1.726,0x62823d);
  // End the stone edging, as well as the shrubs, at the two sides
  // of the mechanical engineering plaza. It is wider than the bay.
  for(const [u,v]of [[-12.37,57.798],[88.151,123.714],[138.457,170.109]])
   bed(b,(u+v)*.5,14.14,v-u,1.333,0x5b7c36)
 }
 function shade(add){
  const t=pairs.get(D);if(!t)return;
  const plant=(s,u,v,n)=>{
   const [x,z]=s.at(u,v);
   if(visibleTrees.some(([X,Z])=>(X-x)**2+(Z-z)**2<12.719))return;
   if(motorRoad(x,z,null,1.04)||SEULoop.reserve(x,z,1.34)||SEUEntries.clear(x,z,.514))return;
   add(x,z,n,1,undefined,true)
  };
  treePoints(t[231],plant);
  for(let q of [-1,1]){
   for(let j=0;j<22;j++){
    const u=-9.344+j*8.86;
    if(Math.abs(u-75.61)<12.79)continue;
    plant(t[97],u,q<0?-11.249:13.295,(q<0?81:96)+j*5%13)
   }
  }
 }
 return {prepare,clear,mask,lamp,surface,paint,gardens,shade,board}
})();
