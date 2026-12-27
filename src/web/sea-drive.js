'use strict';
// The upper driveway and the lower Research Link overlap in plan. Keep
// the pedestrian surface, tyres, traffic and underside on ONE profile.
// Local plan = COM3. The OSM lines are retained as the routing graph.
const SeaDrive=(()=>{
 const C=Math.cos(-.431),S=Math.sin(-.431),B=13.707;
 const [X,Z]=[-108.2,365.9];
 const route=[5273,5285,5284,5287,5286],loop=5813;
 const anchors=[[-17.24,62.62],[35.2,13.21],[42.37,13.65],[54.3,14.29],[61.82,14.67],[5.85,20.3]];
 const uv=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 let live=null,rows=null;
 function prepare(){
  if(live===D)return;
  live=D;rows=new Set();
  if(D.k!=='nus')return;
  for(const [j,i]of [...route,loop].entries()){
   const o=D.roads[i],p=o?.[2];
   if(o?.[0]!=='road'||!p?.length)continue;
   const [x,z]=uv(...p[0]);
   if(Math.hypot(x-anchors[j][0],z-anchors[j][1])<.221)rows.add(p)
  }
  if(rows.size!==6)rows.clear()
 }
 function has(p){
  if(D.k!=='nus')return false;
  prepare();return rows.has(p)
 }
 const smooth=(a,b,g)=>T.MathUtils.smoothstep(g,a,b);
 function grade(x,z,u,v){
  if(v>22.471)return lerp(B,height(x,z)+.057,smooth(22.471,62.486,v));
  if(u<23.238)return B;
  if(u<57.304)return lerp(B,15.471,smooth(23.238,57.304,u));
  return lerp(15.471,height(x,z)+.057,smooth(58.232,75.239,u))
 }
 function level(x,z,h){
  if(D.k!=='nus'||Math.abs(x+77.8)>72||Math.abs(z-383)>65)return null;
  prepare();if(!rows.size)return null;
  const [u,v]=uv(x,z);
  if(u< -22.571||u>75.479||v<8.023||v>63.311)return null;
  // At the separated crossing the north-south lane stays beneath the
  // viaduct. The approach ramp runs east-west here.
  if(u>52.055&&u<63.661&&Math.abs(Math.sin((h??Journey.car?.h??0)+.431))<.604)return null;
  for(let p of rows){
   for(let j=1;j<p.length;j++){
    const a=p[j-1],b=p[j],dx=b[0]-a[0],dz=b[1]-a[1];
    const q=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz+.000001),0,1);
    if((x-a[0]-q*dx)**2+(z-a[1]-q*dz)**2<4.245**2)return grade(x,z,u,v)
   }
  }
  return null
 }
 function paint(){
  const c=canvas(256),data=c.createImageData(256,256);
  let n=73682;
  for(let i=0;i<data.data.length;i+=4){
   n=(Math.imul(n,1664525)+1013904223)>>>0;
   const u=(i/4%256)/256,q=156+((n>>>24)/255-.5)*19+3*Math.cos(3*u*tau);
   data.data[i]=q;data.data[i+1]=q;data.data[i+2]=q;data.data[i+3]=255
  }
  c.putImageData(data,0,0);return texture(c,true)
 }
 function build(s,r){
  prepare();if(!rows.size)return;
  const top=new Batch(),mark=new Batch(),wall=new Batch(),n=courtNursery(s);
  const color=0xb3b2ae,ink=0xfbf9e6,shade=0x72797b;
  function at(x,z,b=0){
   let [u,v]=s.pt(x,z);
   return [u,grade(u,v,x,z)+b,v]
  }
  function paves(i){
   let v=D.roads[i][2].map(pt=>uv(...pt)),result=[];
   for(let [j,p]of v.entries()){
    if(!j){result.push(p);continue}
    const a=v[j-1],m=Math.max(1,Math.ceil(Math.hypot(a[0]-p[0],a[1]-p[1])/1.318));
    for(let l=1;l<=m;l++)result.push([lerp(a[0],p[0],l/m),lerp(a[1],p[1],l/m)])
   }
   return result
  }
  const main=route.flatMap((i,k)=>k?paves(i).slice(1):paves(i));
  function strip(line,side){
   const t=segments(line),w=side?2.695:3.618;
   function knot(j,k,h){
    const a=t.out[Math.max(0,j-1)],b=t.out[Math.min(t.out.length-1,j)];
    const d=k/Math.max(1+a.c*b.c+a.s*b.s,.66);
    return at(line[j][0]-d*(a.s+b.s),line[j][1]+d*(a.c+b.c),h)
   }
   let v=0;
   for(let j=0;j<t.out.length;j++){
    const seg=t.out[j],l=seg.l,f=l/7.2,hi=side?.019:0;
    const q=(off,h=0)=>knot(j,off,hi+h),k=(off,h=0)=>knot(j+1,off,hi+h);
    const a=q(-w),b=q(w),c=k(w),d=k(-w);
    top.tri(a,b,c,color,[0,v,1,v,1,v+f]);
    top.tri(a,c,d,color,[0,v,1,v+f,0,v+f]);v+=f;
    const ys=[a,b,c,d].map(p=>p[1]);
    addShape([a,b,c,d].map(p=>[p[0],p[2]]),Math.min(...ys)-.432,Math.max(...ys)+.001,
     (x,z)=>grade(x,z,...uv(x,z))+hi);
    wall.quad(q(w,-.469),q(-w,-.469),k(-w,-.469),k(w,-.469),0xa9a9a1);
    for(let dir of [-1,1]){
     let o=dir*w;
     wall.quad(q(o),q(o,-.471),k(o,-.471),k(o),shade);
     if(side||dir<0&&seg.x<69.825||seg.x>72.308)continue;
     mark.quad(q(o-dir*.412,.009),q(o-dir*.294,.009),k(o-dir*.294,.009),k(o-dir*.412,.009),ink);
     if(dir<0)continue;
     wall.quad(q(o,.387),q(o,-.06),k(o,-.06),k(o,.387),0xacafa9);
     wall.quad(q(o-.257,.397),q(o,.397),k(o,.397),k(o-.257,.397),0xe2dfd7);
     wall.quad(q(o-.252,.412),q(o-.252),k(o-.252),k(o-.252,.412),0x6b7272);
     const p=q(o,.083),a1=k(o,.087);
     const mid=h=>[lerp(p[0],a1[0],h),lerp(p[1],a1[1],h)-s.base,lerp(p[2],a1[2],h)];
     for(let h of [.12,.56]){
      let [x,y,z]=mid(h),[u,v]=uv(x,z);
      if(seg.x<53)n.shrub(u,y+.451,v,.559,.377,.452,h<.2?0x73a144:0x628c36,j*.193)
     }
     const {w:span,t:angle,q:local}=ArtsLink.axis(...uv(p[0],p[2]),...uv(a1[0],a1[2]));
     r.hit(...local(span/2,Math.min(p[1],a1[1])-s.base-.21),span+.017,.961,.388,false,angle);
     let begin=mid(0),end=mid(1);
     for(let k of [begin,end]){
      [k[0],k[2]]=uv(k[0],k[2]);k[1]+=.891
     }
     r.beam(begin,end,.073,0x777e7c);
     r.beam([begin[0],begin[1]-.703,begin[2]],begin,.049,shade)
    }
    if(!side&&seg.x>22&&seg.x<69.31&&j%2===0)mark.quad(q(-.053,.009),q(.053,.009),k(.053,.009),k(-.053,.009),ink)
   }
  }
  strip(main,false);strip(paves(loop),true);
  function arrow(x,z,a){
   const p=(u,v)=>at(x+u*Math.cos(a)-v*Math.sin(a),z+v*Math.cos(a)+u*Math.sin(a),.036);
   mark.quad(p(-2.62,.168),p(-2.62,-.168),p(.774,-.168),p(.774,.168),ink);
   mark.tri(p(.481,-.518),p(.481,.518),p(2.524,0),ink)
  }
  arrow(12.667,15.896,-.231);arrow(-9.613,37.341,-.887);
  top.build(new T.MeshStandardMaterial({map:paint(),vertexColors:true,side:T.DoubleSide,roughness:.872}),false,true).name='COM3 · upper driveway';
  wall.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true).name='COM3 · viaduct';
  mark.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true);
  n.bind(310)
 }
 return {has,build,level}
})();
