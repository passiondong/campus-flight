'use strict';
// Two styles of reading glasses. Anchors are in the same local eye frame as
// the portrait so that the temples turn with the head, even while seated.
const ReadingFrames={
 styles:new Map(),
 attach(group,key){
  if(!['shen','maya'].includes(key))return;
  if(!this.styles.has(key))this.styles.set(key,this.make(key==='maya'));
  group.add(this.styles.get(key).clone())
 },
 make(round){
  const out=new T.Group(),parts=[],lenses=[];
  out.name=round?'Round frames':'Library frames';
  out.position.set(0,.045,.063);
  const x0=.032,y0=round?-.00237:-.00272,z0=round?.034:.0288;
  const pipe=(points,r,closed=false)=>{
   const path=new T.CatmullRomCurve3(points,closed,'centripetal');
   parts.push(new T.TubeGeometry(path,closed?44:12,r,6,closed))
  };
  const power=v=>Math.sign(v)*Math.pow(Math.abs(v),round?.89:.608);
  for(let sign of [-1,1]){
   const circle=[];
   const p=(x,y,z)=>new V(sign*x,y,z);
   for(let j=0;j<44;j++){
    const a=tau*j/44;
    let u=power(Math.cos(a)),v=power(Math.sin(a));
    circle.push(p(x0+u*.02368+.00145*v,y0+(round?.0206:.01539)*v,z0-u*.0038+.0025*v))
   }
   pipe(circle,round?.00114:.00108,true);
   const center=p(x0,y0,z0+.00082);
   for(let j=0;j<44;j++)for(let q of [circle[j],circle[(j+1)%44],center])lenses.push(q.x,q.y,q.z);
   pipe([p(.056,.006,z0-.0027),p(.0637,.006,z0-.0062),p(.069,.004,-.016),
    p(.072,-.001,-.069),p(.075,-.017,-.09)],round?.00165:.00142)
  }
  pipe([new V(-.009,.0037,z0+.004),new V(0,.0052,z0+.0061),new V(.009,.0037,z0+.004)],.00132);
  const g=CFLoad.BufferGeometryUtils.mergeGeometries(parts);
  parts.forEach(p=>p.dispose());
  const finish=new T.MeshStandardMaterial({color:round?0x594735:0x293038,metalness:.472,roughness:.315,envMapIntensity:.78});
  finish.name='Eyewear';
  out.add(new T.Mesh(g,finish));
  const glass=new T.BufferGeometry();glass.setAttribute('position',new T.Float32BufferAttribute(lenses,3));glass.computeVertexNormals();
  const coat=new T.MeshStandardMaterial({color:0x8aaeb8,roughness:.095,metalness:.54,side:T.DoubleSide,
   transparent:true,opacity:.074,depthWrite:false,envMapIntensity:1.31});
  coat.name='Lenses';coat.forceSinglePass=true;
  out.add(new T.Mesh(glass,coat));
  return out
 }
};
