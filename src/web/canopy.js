'use strict';
// In the foreground, explicit sprays of leaves replace the simplified distant crowns.
let foliageAtlas=null;
function leafSheet(){
 const c=canvas(1024),saved=seed;seed=6673;
 for(let k=0;k<4;k++){
  c.save();c.translate(k%2*512+256,Math.floor(k/2)*512+256);
  const leaves=[];
  function stem(x,y,a,L,diam,n){
   let v=x+Math.cos(a)*L,w=y+Math.sin(a)*L;
   c.beginPath();c.moveTo(x,y);c.lineTo(v,w);
   c.strokeStyle=n>1?'#725d40':'#b8b07b';c.lineWidth=diam;c.stroke();
   if(n>=1){
    for(let j=-1;j<=1;j++){
     stem(v,w,a+j*(.44+rand()*.43)+(rand()-.5)*.44,L*(.53+rand()*.22),diam*.62,n-1)
    }
   }
   if(n<2)for(let i=0;i<(n?4:11);i++){
    let b=a+(rand()-.5)*4.8,d=rand()*25;
    leaves.push([v+Math.cos(b)*d,w+Math.sin(b)*d,b,10+rand()*19])
   }
  }
  // Form irregular, overlapping forks with leaf buds near their axes.
  for(let j=0;j<11;j++){
   let a=j*2.399963+.61*rand(),u=(rand()-.5)*88,v=(rand()-.4)*98;
   stem(u,v,a,45+rand()*32,2.2,2);
   for(let l=0;l<14;l++){
    let b=rand()*tau,h=rand()*78;
    leaves.push([u+h*Math.cos(b),v+h*Math.sin(b),b,12+rand()*22])
   }
  }
  for(let [x,y,a,r] of leaves){
   if(Math.abs(x)>224||Math.abs(y)>226)continue;
   let t=.62+rand()*.37-.00034*y;c.save();c.translate(x,y);c.rotate(a);
   function leaf(top,o){
    const g=Math.floor(255*clamp(t+o,.3,1));
    c.fillStyle='rgb('+g+','+g+','+Math.floor(g*.941)+')';c.beginPath();c.moveTo(-r*.25,0);
    c.bezierCurveTo(r*.11,top*r*.46,r*.7,top*r*.24,r,0);c.lineTo(-r*.25,0);c.fill()
   }
   leaf(1,0);leaf(-1,.07);c.restore()
  }
  c.restore()
 }
 seed=saved;let map=texture(c);map.anisotropy=2;return map
}
function canopyMesh(n=72,distance=135){
 const saved=seed;seed=77884;
 const pos=[],normal=[],uv=[],color=[];
 for(let j=0;j<n;j++){
  let z=1-(j+.5)*2/n,angle=j*2.3999632297+rand()*.37;
  const d=Math.sqrt(1-z*z),lx=Math.cos(angle)*d,lz=Math.sin(angle)*d;
  const scale=.59+.43*rand(),ax=new V(lx*.94,z*1.045,lz*.96).multiplyScalar(scale);
  ax.x+=Math.sin(z*4.5)*.082;ax.z+=Math.cos(lx*3.4)*.13;
  ax.y+=.16*Math.cos(angle*2)*d;
  const face=new V(lx+(rand()-.5)*1.08,z*.76+(rand()-.42)*1.07,lz+(rand()-.5)*1.08).normalize();
  const a=new V(0,1,0).cross(face).normalize().applyAxisAngle(face,(rand()-.5)*2.34);
  const b=new V().crossVectors(face,a).normalize();
  let col=.94+ax.y*.30+rand()*.36;
  const illuminating=new V(lx,z*.72+.46,lz).normalize();
  let ix=j%2,iy=Math.floor(j/2)%2,w=.51+.23*rand(),h=.45+rand()*.26;
  for(let [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
   let p=ax.clone().addScaledVector(a,w*u).addScaledVector(b,h*v);
   pos.push(p.x,p.y,p.z);normal.push(...illuminating.toArray());
   uv.push(ix*.5+.25+u*.244,iy*.5+.25+v*.244);
   const glow=col*(1+.16*v);
   color.push(glow*(.96+.091*(j%3)),glow,glow*(.91+.12*(j%2)))
  }
 }
 seed=saved;
 const geo=new T.BufferGeometry();
 for(let [n,arr,size] of [['position',pos,3],['normal',normal,3],['uv',uv,2],['color',color,3]])geo.setAttribute(n,new T.Float32BufferAttribute(arr,size));
 let mat=new T.MeshLambertMaterial({map:(foliageAtlas??=leafSheet()),vertexColors:true,side:T.DoubleSide,alphaTest:.38,alphaToCoverage:true});
 mat.userData.sway=1;
 return {geo,mat,distance}
}
function cedarMesh(){
 let saved=seed;seed=265724;
 let pos=[],rgb=[];
 function tri(a,b,c,f){
  pos.push(...a,...b,...c);for(let r of [f*.77,f*.94,f*1.13])rgb.push(r*.92,r,r*.98)
 }
 for(let j=0;j<8;j++){
  let y=-.72+j*.19,R=1.06-j*.109,spokes=17-j;
  for(let i=0;i<spokes;i++){
   let a=i*tau/spokes+j*.67,l=R*(.74+rand()*.38);
   let dir=(r,h,side=0)=>[r*Math.cos(a)-side*Math.sin(a),h,r*Math.sin(a)+side*Math.cos(a)];
   let a0=dir(.045,y+.39),edge=dir(l,y-.03),mid=dir(.51*l,y+.27),v=R*.33;
   for(let s of [-1,1]){
    let base=dir(.54*l,y+.12,s*v);
    tri(a0,base,mid,.89);tri(mid,base,edge,1.2);
    for(let k=0;k<3;k++)tri(dir((k*.19+.17)*l,y+.29-k*.08),dir((k*.19+.36)*l,y+.20-k*.06),dir((k*.19+.40)*l,y-.06+rand()*.15,s*v*(.77+rand()*.43)),1.06+.29*rand())
   }
  }
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();
 seed=saved;
 return {geo,mat:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),distance:84}
}
function palmMesh(){
 let p=[],rgb=[];
 function tri(x,y,z,t){
  p.push(...x,...y,...z);for(let u of [t*.92,t,t*1.13])rgb.push(u,u,u*.8)
 }
 for(let j=0;j<15;j++){
  let a=j*2.4,u=Math.cos(a),v=Math.sin(a),h=.21+.074*(j%5),f=.92+.1*(j%4);
  const at=(t,s=0,drop=0)=>[u*f*t-v*s,4*h*t*(1-t)-.58*t*t+.18*(j%4)*t-drop,v*f*t+u*s];
  for(let i=0;i<7;i++){
   let r=i/7,t=r+1/7;
   let w=q=>.034+.168*Math.sin(PI*q);
   for(let sign of [-1,1]){
    const e=sign*w(r),b=sign*w(t);
    tri(at(r),at(t),at(t+.037,b,.13),.96);
    tri(at(r),at(t+.037,b,.13),at(r+.03,e,.09),.94);
    if(i>0)tri(at(r),at(t),at(r+.14,e*1.29,.23),1.2)
   }
  }
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
 return g
}

