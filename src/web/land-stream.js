'use strict';
// The source DEM keeps its exact triangles for collision, selection and export.
// A fan replaces a remote patch only when its *measured* reconstruction error
// is small at that distance. Keeping the full rim avoids cracks where two
// levels meet, including the boundary between adjacent source tiles.
const LandStream=(()=>{
 function make(attr,n,X,Z,N,Storage){
  const at=(i,j)=>(Z+j)*n+X+i;
  const height=(i,j)=>attr[at(i,j)*3+1];
  const full=[],coarse=[];
  let min=Infinity,max=-Infinity,loss=0;
  const m=N>>1,center=at(m,m),high=height(m,m);
  for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
   const a=at(i,j),h=height(i,j);
   min=Math.min(min,h);max=Math.max(max,h);
   if(i<N&&j<N)full.push(a,a+n,a+1,a+n,a+n+1,a+1);
   if(i===m&&j===m||i===0||i===N||j===0||j===N)continue;
   // Intersect the centre-to-sample ray with the contour of the patch.
   const dx=i-m,dz=j-m,t=Math.max(Math.abs(dx),Math.abs(dz))/m;
   const x=m+dx/t,z=m+dz/t;
   const ix=Math.min(N-1,Math.floor(x)),iz=Math.min(N-1,Math.floor(z));
   const edge=lerp(lerp(height(ix,iz),height(ix+1,iz),x-ix),
     lerp(height(ix,iz+1),height(ix+1,iz+1),x-ix),z-iz);
   loss=Math.max(loss,Math.abs(h-lerp(high,edge,t)))
  }
  for(let i=0;i<N;i++){
   coarse.push(center,at(i+1,0),at(i,0),center,at(i,N),at(i+1,N),
    center,at(0,i),at(0,i+1),center,at(N,i+1),at(N,i))
  }
  const floor=attr[at(0,0)*3],edge=attr[at(0,0)*3+2];
  const x=attr[center*3],z=attr[center*3+2],y=(min+max)*.5;
  const radius=Math.hypot(x-floor,z-edge,max-y)+.02;
  return {x,y,z,radius,hx:Math.abs(x-floor)+.02,hy:max-y+.02,hz:Math.abs(z-edge)+.02,ii:new Storage(full),small:new Storage(coarse),loss}
 }
 function terrain(o,attr,Storage){
  const n=D.g,N=8;
  if((n-1)%N!==0)return null;
  const span=2*D.r/(n-1);
  const bounds=o.geometry.boundingBox;
  if(!bounds)return null;
  const index=a=>Math.round((a+D.r)/span);
  const x=index(bounds.min.x),z=index(bounds.min.z);
  const right=index(bounds.max.x),bottom=index(bounds.max.z);
  const count=o.geometry.index?.count;
  if((right-x)%N!==0||(bottom-z)%N!==0||count!==6*(right-x)*(bottom-z))return null;
  const bins=[];
  for(let j=z;j<bottom;j+=N)for(let i=x;i<right;i+=N)bins.push(make(attr,n,i,j,N,Storage));
  return bins
 }
 return {terrain}
})();
