'use strict';
// The engineering complex at NUS is built into a hillside.
// The E3-06 / E4-04 connection uses the lawn datum. The lower three
// in-game stops go below the terrace. They use an enclosed gallery,
// not a flat copy of the open deck or a cut through the adjoining path.
const EngineSection=(()=>{
 let baseY=0;
 const bounds=[-30.287,38.152,4.863,18.568];
 function establish(s){baseY=s.base}
 function ground(x,z,eye){
  if(D.k==='nus'&&ScienceSixteen.cutAt(x,z))return ScienceSixteen.Y-.28;
  if(D.k==='nus'&&Tahir.cutAt(x,z))return Tahir.Y-.26;
  const h=height(x,z);
  if(D.k==='nus'&&eye<19.198&&Math.abs(x+181.1)<74&&Math.abs(z-337.2)<74){
   const [u,v]=ComputingOne.point(x,z);
   if(ComputingBasement.rects.some(([l,b,a,c])=>u>l&&u<b&&v>a&&v<c))return 13.511
  }
  if(D.k!=='nus'||eye>baseY+1.15||Math.abs(x+376.5)>49||Math.abs(z+65.7)>42)return h;
  const [u,v]=E4Block.loc(x,z);
  return u>bounds[0]&&u<bounds[1]&&v>bounds[2]&&v<bounds[3]?baseY-11.55:h
 }
 // Subtract exactly the occupied rectangle from both terrain grids.
 // Preserve existing normals and UVs where a triangle intersects an edge.
 function cut(g){
  if(D.k!=='nus')return;
  subtract(g,ScienceSixteen.uv,ScienceSixteen.cut,ScienceSixteen.X,ScienceSixteen.Z);
  for(const r of Tahir.baseCuts)subtract(g,Tahir.uv,r,Tahir.X,Tahir.Z);
  subtract(g,E4Block.loc,bounds,-376.5,-65.7);
  for(const r of ComputingBasement.rects)subtract(g,ComputingOne.point,r,-181.1,337.2)
 }
 // Triangles crossing two sections keep the normal field interpolated
 // during the previous subtraction.
 function subtract(g,loc,bounds,X,Z){
  const p=g.attributes.position,old=g.index.array,out=[],more=[],axes=[0,0,1,1];
  const at=i=>[...loc(p.getX(i),p.getZ(i)),i];
  const keep=ring=>{
   if(ring.length<3)return;
   for(let j=1;j<ring.length-1;j++){
    const [a,b,c]=[ring[0],ring[j],ring[j+1]];
    if(Math.abs((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))>1e-6)out.push(a[2],b[2],c[2])
   }
  };
  const split=(ring,k)=>{
   const axis=axes[k],s=k%2===0?1:-1,plane=bounds[k],left=[],right=[];
   let a=ring.at(-1),r=s*(a[axis]-plane);
   for(let b of ring){
    const d=s*(b[axis]-plane);
    if((d<0)!==(r<0)){
     const f=r/(r-d),c=[lerp(a[0],b[0],f),lerp(a[1],b[1],f),p.count+more.length];
     more.push([a[2],b[2],f]);left.push(c);right.push(c)
    }
    (d>=0?left:right).push(b);a=b;r=d
   }
   keep(right);
   return left
  };
  for(let i=0;i<old.length;i+=3){
   const a=old[i],b=old[i+1],c=old[i+2];
   const x=p.getX(a),z=p.getZ(a);
   if(Math.abs(x-X)>169||Math.abs(z-Z)>158){out.push(a,b,c);continue}
   const A=at(a),B=at(b),C=at(c);
   if(Math.min(A[0],B[0],C[0])>=bounds[1]||Math.min(A[1],B[1],C[1])>=bounds[3]||
      Math.max(A[0],B[0],C[0])<=bounds[0]||Math.max(A[1],B[1],C[1])<=bounds[2]){out.push(a,b,c);continue}
   let ring=[A,B,C];
   for(let k=0;k<4&&ring.length>=3;k++)ring=split(ring,k)
  }
  if(more.length){
   for(let [name,attr] of Object.entries(g.attributes)){
    const n=attr.itemSize,m=new Float32Array((attr.count+more.length)*n);
    m.set(attr.array);
    let u=attr.array.length;
    for(let [a,b,f]of more)for(let j=0;j<n;j++)m[u++]=lerp(m[a*n+j],m[b*n+j],f);
    g.setAttribute(name,new T.BufferAttribute(m,n))
   }
  }
  g.setIndex(out)
 }
 return {establish,ground,cut}
})();
