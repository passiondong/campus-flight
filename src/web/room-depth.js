'use strict';
// Conservative software depth buffer for walking inside and between buildings.
// Only solid rectangular panels already submitted for this view can be blockers.
// A texel records the farthest point of a face that covers the ENTIRE texel.
// All openings and uncertain edges are left visible. Never reuse across lenses.
const RoomDepth=(()=>{
 const opaques=new Set(['stone','wood','metal','floor','limCeramic','limFelt','silverTile','carpet','tile','sciSquares','sciStrip','frTile','frCarpet','frWalk'].map(k=>'室内 · '+k));
 const W=112,H=72,depth=new Float32Array(W*H),source=new WeakMap();
 const frame=new T.Matrix4(),roomFrame=new T.Matrix4(),localEye=new V();
 const hx=W/2,hy=H/2;
 const current=new T.Matrix4(),saved=[],panels=[];
 let previous=null,stamp=0,frameID=0,on=false,near=.05,sx=0,sy=0,xe=0,ye=0,maskCount=0;
 const face=new Float64Array(12),out=new Float64Array(18),bounds=new Float64Array(18);
 function emit(i,x,y,z){
  out[i]=hx*(1+x/z);out[i+1]=hy*(1+y/z);out[i+2]=1/z;
 }
 // The clip W of a perspective camera is distance along its view axis.
 function raster(){
  let n=0;
  for(let j=9,i=0;i<12;j=i,i+=3){
   const z=face[i+2],v=face[j+2];
   if((z>near)!==(v>near)){
    const t=(near-v)/(z-v);
    emit(n,face[j]+t*(face[i]-face[j]),face[j+1]+t*(face[i+1]-face[j+1]),near);n+=3
   }
   if(z>near){emit(n,face[i],face[i+1],z);n+=3}
  }
  if(n<9)return;
  let minY=H,maxY=0,minX=W,maxX=0,area=0;
  for(let i=0,j=n-3;i<n;j=i,i+=3){
   const x=out[i],y=out[i+1];
   area+=out[j]*y-out[j+1]*x;
   minY=Math.min(minY,y);maxY=Math.max(maxY,y);minX=Math.min(minX,x);maxX=Math.max(maxX,x)
  }
  const first=Math.max(0,Math.ceil(minY)),last=Math.min(H,Math.floor(maxY));
  if(last<=first||maxX-minX<1||Math.abs(area)<2.1)return;
  const sign=area>0?1:-1;
  // Each half-plane is offset by the projected support of the pixel.
  for(let i=0,j=n-3;i<n;j=i,i+=3){
   const a=(out[j+1]-out[i+1])*sign,b=(out[i]-out[j])*sign;
   bounds[i]=a;bounds[i+1]=b;
   bounds[i+2]=-a*out[j]-b*out[j+1]+Math.min(a,0)+Math.min(b,0)-.002*(Math.abs(a)+Math.abs(b))
  }
  const ax=out[3]-out[0],ay=out[4]-out[1],az=out[5]-out[2];
  const bx=out[6]-out[0],by=out[7]-out[1],bz=out[8]-out[2];
  const det=ax*by-ay*bx;
  if(Math.abs(det)<1.e-6)return;
  // Inverse depth varies linearly in projected coordinates.
  const dx=(az*by-ay*bz)/det,dy=(ax*bz-az*bx)/det;
  const z0=out[2]-dx*out[0]-dy*out[1]+Math.min(dx,0)+Math.min(dy,0)-.000002;
  for(let y=first;y<last;y++){
   let l=0,h=W-1;
   for(let i=0;i<n;i+=3){
    const a=bounds[i],b=bounds[i+1]*y+bounds[i+2];
    if(a>0)l=Math.max(l,-b/a);else if(a<0)h=Math.min(h,-b/a);else if(b<0){h=-1;break}
   }
   if(l>h)continue;
   for(let x=Math.ceil(l),j=y*W+x;x<=h;x++,j++){
    const z=z0+dy*y+dx*x;
    if(z>depth[j]){depth[j]=z;maskCount++}
   }
  }
 }
 // Select the visible side along one axis of an oriented cuboid. u and v
 // are its two tangent axes. The eye and the instance share local space.
 function side(a,i,j,u,v,d){
  const b=roomFrame.elements;
  const ex=localEye.x-a[i+12],ey=localEye.y-a[i+13],ez=localEye.z-a[i+14];
  const t=ex*a[j]+ey*a[j+1]+ez*a[j+2];
  if(Math.abs(t)<=d*.5+.000001)return;
  const s=t>0?.5:-.5;
  const X=a[i+12]+s*a[j],Y=a[i+13]+s*a[j+1],Z=a[i+14]+s*a[j+2];
  for(let n=0;n<4;n++){
   const f=n===0||n===3?-.5:.5,g=n>1?.5:-.5;
   const x=X+f*a[u]+g*a[v],y=Y+f*a[u+1]+g*a[v+1],z=Z+f*a[u+2]+g*a[v+2];
   const p=n*3;
   face[p]=b[0]*x+b[4]*y+b[8]*z+b[12];
   face[p+1]=b[1]*x+b[5]*y+b[9]*z+b[13];
   face[p+2]=b[3]*x+b[7]*y+b[11]*z+b[15]
  }
  raster()
 }
 function collect(o){
  const a=o.instanceMatrix.array,panels=[];
  for(let n=0;n<o.count;n++){
   const i=n*16,w=a[i]**2+a[i+1]**2+a[i+2]**2,h=a[i+4]**2+a[i+5]**2+a[i+6]**2,l=a[i+8]**2+a[i+9]**2+a[i+10]**2;
   if(Math.min(w,h,l)<.0001||Math.max(w*h,h*l,w*l)<4)continue;
   panels.push(i,w,h,l,.5*Math.sqrt(w+h+l))
  }
  const value={panels:new Float32Array(panels),version:o.instanceMatrix.version};
  source.set(o,value);return value
 }
 function sweep(o){
  const a=o.instanceMatrix.array;
  let info=source.get(o);
  if(!info||info.version!==o.instanceMatrix.version)info=collect(o);
  const m=info.panels,b=roomFrame.elements;
  for(let k=0;k<m.length;k+=5){
   const i=m[k],w=m[k+1],h=m[k+2],l=m[k+3],R=m[k+4];
   const x=a[i+12],y=a[i+13],z=a[i+14],d=b[3]*x+b[7]*y+b[11]*z+b[15];
   if(d+R<near||d-R>54)continue;
   if(Math.abs(b[0]*x+b[4]*y+b[8]*z+b[12])>d+xe*R||
      Math.abs(b[1]*x+b[5]*y+b[9]*z+b[13])>d+ye*R)continue;
   const limit=Math.max(.35,(d-R)*.023)**2;
   if(h>=limit&&l>=limit)side(a,i,i,i+4,i+8,w);
   if(w>=limit&&l>=limit)side(a,i,i+4,i,i+8,h);
   if(h>=limit&&w>=limit)side(a,i,i+8,i,i+4,l)
  }
 }
 // A view out of a completely enclosed room can only see exterior
 // geometry through its windows or doors. Test conservative world-space
 // spheres against the planes from the actual lens to each opening.
 // Never reject a sphere that also intersects the interior volume.
 let opening=null,gateRev=0,gateRoom=null;
 const gatePose=new T.Matrix4();
 function throughDoor(room,cam){
  const links=room.exitSight;
  const p=Venues.local(room.site,cam.position),b=links.bounds;
  if(p.x<b[0]+.43||p.x>b[1]-.43||p.z<b[2]+.43||p.z>b[3]-1.128||p.y<b[4]+.37||p.y>b[5]-.38)return false;
  if(links.from&&!links.from(p))return false;
  if(gateRoom!==room||!current.equals(gatePose)){
   gateRoom=room;gatePose.copy(current);gateRev++;
   links.lens=p;
   links.planes=links.gaps.map(([lo,hi,base,cap,d])=>{
    const dz=d-p.z,x=lo-p.x,X=hi-p.x,y=base-p.y,Y=cap-p.y;
    return {d,dz,x,X,y,Y,a:Math.hypot(x,dz),b:Math.hypot(X,dz),c:Math.hypot(y,dz),e:Math.hypot(Y,dz)}
   })
  }
  opening=links;stamp=-gateRev;
  return true
 }
 function blocked(x,y,z,r){
  const g=opening,s=g.site,b=g.bounds;
  const a=x-s.x,c=z-s.z,u=a*s.c+c*s.s,v=y-s.base,w=c*s.c-a*s.s;
  r+=.145;
  if(u+r>=b[0]&&u-r<=b[1]&&v+r>=b[4]&&v-r<=b[5]&&w+r>=b[2]&&w-r<=b[3])return false;
  const dx=u-g.lens.x,dy=v-g.lens.y,dz=w-g.lens.z;
  for(const f of g.planes){
   if(w+r<f.d||dx*f.dz-f.x*dz< -r*f.a||dx*f.dz-f.X*dz>r*f.b)continue;
   if(dy*f.dz-f.y*dz< -r*f.c||dy*f.dz-f.Y*dz>r*f.e)continue;
   return false
  }
  return true
 }
 function begin(cam,view){
  on=false;stamp=0;opening=null;
  const room=Venues.current;
  if(!view&&room?.exitSight&&cam.isPerspectiveCamera&&!window.CampusAction?.active){
   current.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   if(throughDoor(room,cam))return
  }
  // Outside, rebuilding the software depth map also invalidates every
  // instance and index buffer on each footstep. Keep static street buffers
  // reusable there. The full occlusion pass is valuable inside buildings.
  if(!Venues.current&&quality<2&&!CampusLens.active)return;
  if(view||D.k!=='nus'||!cam.isPerspectiveCamera||window.CampusAction?.active||cam.position.y>145)return;
  current.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  near=cam.near+.039;
  const e=cam.projectionMatrix.elements;
  if(e[8]!==0||e[9]!==0)return;
  sx=e[0];sy=e[5];xe=Math.sqrt(1+sx*sx);ye=Math.sqrt(1+sy*sy);
  // Only identical poses with the same opaque occluders can share the
  // previous pass. Moving lenses invalidate all compacted geometry.
  let repeat=previous===world&&current.equals(frame);
  panels.length=0;
  for(const r of Venues.rooms){
   if(!r.root.visible)continue;
   const eye=Venues.local(r.site,cam.position);
   if(Math.abs(eye.x)>r.bound+4||Math.abs(eye.z)>r.bound+4)continue;

   for(const o of r.root.children){
    if(!o.visible||!o.isInstancedMesh||o.userData.transient||o.userData.live||!o.layers.test(cam.layers))continue;
    if(!opaques.has(o.name))continue;
    const g=o.geometry,m=o.material;
    if(g.type!=='BoxGeometry'||g.parameters.width!==1||g.parameters.height!==1||g.parameters.depth!==1||
       !m.visible||m.transparent||m.opacity<1||m.alphaTest>0||m.side===T.BackSide)continue;
    const i=panels.length;
    if(saved[i]!==o||saved[i+1]!==o.instanceMatrix.version||saved[i+2]!==o.count)repeat=false;
    panels.push(o,o.instanceMatrix.version,o.count,r,eye)
   }
  }
  if(!repeat||saved.length!==panels.length){
   frame.copy(current);previous=world;frameID++;
   depth.fill(0);maskCount=0;saved.length=0;
   let group=null;
   for(let i=0;i<panels.length;i+=5){
    const r=panels[i+3];
    if(r!==group){
     group=r;localEye.copy(panels[i+4]);roomFrame.multiplyMatrices(frame,r.root.matrixWorld)
    }
    saved.push(panels[i],panels[i+1],panels[i+2],r,null);
    sweep(panels[i])
   }
  }
  stamp=frameID;on=maskCount>20
 }
 function hidden(x,y,z,r){
  if(opening)return blocked(x,y,z,r);
  if(!on)return false;
  const b=frame.elements;
  const d=b[3]*x+b[7]*y+b[11]*z+b[15];
  const dn=d-r-.091;
  if(dn<near)return false;
  const u=b[0]*x+b[4]*y+b[8]*z+b[12],v=b[1]*x+b[5]*y+b[9]*z+b[13],df=d+r;
  // Project the entire view-aligned bounding box, including the corner
  // nearest the eye. Any uncovered cell keeps the full object visible.
  const x0=u-r*sx,x1=u+r*sx,y0=v-r*sy,y1=v+r*sy;
  const l=Math.max(0,Math.floor(hx*(1+x0/(x0<0?dn:df))));
  const h=Math.min(W-1,Math.floor(hx*(1+x1/(x1<0?df:dn))));
  const a=Math.max(0,Math.floor(hy*(1+y0/(y0<0?dn:df))));
  const c=Math.min(H-1,Math.floor(hy*(1+y1/(y1<0?df:dn))));
  if(l>h||a>c)return true;
  const p=1/dn;
  if(depth[a*W+l]<=p||depth[c*W+h]<=p||depth[c*W+l]<=p||depth[a*W+h]<=p)return false;
  for(let j=a;j<=c;j++)for(let i=W*j+l,last=j*W+h;i<=last;i++)if(depth[i]<=p)return false;
  return true
 }
 function stop(){on=false;stamp=0;opening=null}
 function reset(){gateRoom=null;previous=null;saved.length=panels.length=0;stop()}
 return {begin,hidden,stop,reset,get stamp(){return stamp},get active(){return !!opening||on},get rev(){return opening?stamp:on?frameID:0}}
})();
