'use strict';
// Bespoke paving at changes of level. Interpolated widths allow a path
// to flare into an apron or make a bend without a gap at each joint.
// Use metres across the site for the UVs to keep courses aligned.
const PavingRibbon=(()=>{
 function sets(stone){
  const c=canvas(512),w=512;
  let seed=52145;
  const random=()=>(seed=seed*48271%2147483647)/2147483647;
  c.fillStyle=stone?'#999992':'#6a6a6d';c.fillRect(0,0,w,w);
  if(stone){
   for(let i=0;i<12;i++)for(let j=-1;j<7;j++){
    let u=(j+.5*(i%2))*w/6,v=i*w/12,t=116+22*random()|0;
    c.fillStyle='rgb('+[t+2,t+2,t+3]+')';c.fillRect(u+1.41,v+1.41,w/6-2.82,w/12-2.82);
    c.fillStyle='#ffffff40';c.fillRect(u+1.44,v+1.44,w/6-3,1.13);
    c.fillStyle='#24232882';c.fillRect(u+.32,v+.6,w/6-1,.89);c.fillRect(u+.45,v+.8,.89,w/12-1)
   }
  }
  const img=c.getImageData(0,0,w,w),m=stone?24:38;
  for(let i=0;i<img.data.length;i+=4){
   let n=(random()+random()-1)*m;
   for(let j=0;j<3;j++)img.data[i+j]+=n
  }
  c.putImageData(img,0,0);return texture(c,true)
 }
 function road(s,stone,hf,uv,name){
  const b=new Batch(),sc=stone?.55:.332;
  function lane(edges,c=0xffffff,h=hf,deck=true){
   const v=(a,q)=>Math.hypot(q[0]-a[0],q[1]-a[1]);
   function pt(u,z){
    const y=typeof h==='function'?h(u,z):h;
    return [s.v(u,y,z),u*sc,z*sc]
   }
   const tri=(a,d,e)=>b.tri(a[0],d[0],e[0],c,[a[1],a[2],d[1],d[2],e[1],e[2]]);
   for(let k=1;k<edges.length;k++){
    const [p,q]=edges[k-1],[r,t]=edges[k];
    const nx=Math.max(1,Math.ceil(Math.max(v(p,q),v(r,t))/1.783)),nz=Math.max(1,Math.ceil(Math.max(v(p,r),v(q,t))/1.823));
    let last;
    for(let i=0;i<=nz;i++){
     const x=lerp(p[0],r[0],i/nz),z=lerp(p[1],r[1],i/nz),u=lerp(q[0],t[0],i/nz),w=lerp(q[1],t[1],i/nz),slice=[];
     for(let j=0;j<=nx;j++){
      let a=pt(lerp(x,u,j/nx),lerp(z,w,j/nx));slice.push(a);
      if(i&&j){
       let l=slice[j-1],r=last[j-1],t=last[j],s0=l[0],t0=t[0],r0=r[0];
       let cross=(s0[2]-r0[2])*(t0[0]-r0[0])-(s0[0]-r0[0])*(t0[2]-r0[2]);
       if(cross>=0){tri(r,l,t);tri(l,a,t)}
       else{tri(r,t,l);tri(l,t,a)}
      }
     }
     last=slice
    }
    if(deck){
     let pts=[p,q,t,r].map(q=>s.pt(...q));
     let y=[p,q,t,r].map(q=>s.base+(typeof h==='function'?h(...q):h));
     addShape(pts,Math.min(...y)-.298,Math.max(...y),(x,z)=>s.base+(typeof h==='function'?h(...uv(x,z)):h))
    }
   }
   return edges
  }
  function path(points,width,c=0xffffff,h=hf,deck=true){
   const perp=(a,p)=>{
    const x=p[0]-a[0],z=p[1]-a[1],v=Math.hypot(x,z)||1;
    return [-z/v,x/v]
   };
   const edges=points.map((p,i)=>{
    let a=i?perp(points[i-1],p):perp(p,points[i+1]);
    let q=i+1<points.length?perp(p,points[i+1]):a;
    const mult=(p[2]||width)*.5/Math.max(.612,1+a[0]*q[0]+a[1]*q[1]);
    const u=mult*(a[0]+q[0]),v=mult*(a[1]+q[1]);
    return [[p[0]+u,p[1]+v],[p[0]-u,p[1]-v]]
   });
   return lane(edges,c,h,deck)
  }
  function finish(){
   if(!b.p.length)return;
   let m=new T.MeshLambertMaterial({vertexColors:true,map:campusSheet(stone?'path:stone':'path:setts',()=>sets(stone)),side:T.DoubleSide,emissive:0x181919,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
   let o=b.build(m,false,false);o.name=name;
   seasonal(m,'paving');return o
  }
  return {lane,path,finish}
 }
 return {road}
})();
