'use strict';
// Close-range surfaces for thin sills, solid timber fins and the two roof lawns.
// The texture maps are generated once per scene and shared by all matching bays.
const ModelSurface=(()=>{
 let grain,owner;
 const wood=SurfaceBake.prepare(['ntu','nwpu'],function(){
  const w=384,h=1024,c=canvas(w,h),img=c.createImageData(w,h);
  let k=213123,s=()=>((k=k*16807%2147483647)/2147483647);
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){
   let v=tau*j/h;
   let x=i+1.634*Math.sin(v+.04*i)+1.98*Math.cos(v*2+.032*i)+.348*Math.sin(v*8+i*.05);
   let f=.97+.028*Math.sin(x*.334)+.042*Math.sin(x*.793+v)+.033*Math.cos(1.21*x)+.021*Math.sin(2.71*x);
   let line=.674+.326*Math.min(1,(i%27)/1.25);
   let q=((s()-.5)*17)+(s()<.006?-51:0);
   let t=(j*w+i)*4;
   for(let c=0;c<3;c++)img.data[t+c]=(241-3*c)*f*line+q;
   img.data[t+3]=255
  }
  c.putImageData(img,0,0);return c
 });
 function timber(){
  if(owner===world)return grain;
  owner=world;
  grain=texture(wood(),true);return grain
 }
 function cover(b,map,label){
  const m=CampusLight.panel(new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide}));
  m.name=label;
  let o=b.build(m,false,false);if(o)partition(o,145,454);
  return o
 }
 function blades(b,p,x,y,z,w,h,d,side,tint){
  let face=(i,j)=>p.v(x+i*w*.5,y+j*h*.5,z+side*(d*.5+.009));
  b.quad(face(-1,-1),face(1,-1),face(1,1),face(-1,1),tint,w/.86,h/4.87);
  for(let t of [-1,1]){
   let v=(i,j)=>p.v(x+t*(w/2+.007),y+j*h*.5,z+i*d*.5);
   b.quad(v(-1,-1),v(1,-1),v(1,1),v(-1,1),tint,d/1.374,h/4.87)
  }
 }
 function facade(b,s,dir,storey,outer,open,t,next){
  const w=next-t,l=Math.max(.1,w-.071);
  let edge=Nantah.facade(s);
  let q=t+w*.5;
  for(let j=open?1:0;j<6;j++){
   let bottom=storey*j;
   // Vertical glazing sections with a horizontal transom and a corrugated ventilation strip.
   let z=dir*-.691;
   edge(w*.49,bottom+2.09,z,.059,3.847,.076,0x333738);
   edge(w*.49,bottom+2.87,z,l,.066,.083,0x373c3b);
   edge(w*.49,bottom+.409,z,l,.757,.079,0x665f5b);
   edge(w*.49,bottom+.81,z,l+.013,.097,.164,0x2f3232);
   let v=(i,k)=>s.v(w*i,bottom+.087+k*.634,z+dir*.051);
   b.quad(v(.038,0),v(.959,0),v(.959,1),v(.038,1),j%2?0xc3b3a2:0xad9d8a,2.8,.121);
   if(Math.abs(q-47)<4||Math.abs(q+51)<4){
    for(let i=0;i<9;i++)edge(w*.48,bottom+1.249+i*.269,dir*.342,w-.24,.088,.192,0x6b4a37)
   }
  }
 }
 function gallery(s){
  const beds=[],trees={};
  let old=seed;seed=270613;
  for(let k of [-1,1]){
   let q=k===1?31.71:-23.31;
   for(let j=-86;j<=83;j+=1.27){
    if(Math.abs(j)<15.9)continue;
    let [x,z]=s.pt(...geodesicGaia(j,q+rand()*.36));
    let y=height(x,z);
    if(y<s.base-.6)continue;
    beds.push([x,y+.369,z,.729,.47+rand()*.224,.793,pick([0x657f2e,0x719637,0x5b742a,0x3e682e]),rand()*tau])
   }
   for(let u of [-72,-52,-32,28,44,66]){
    let [x,z]=s.pt(...geodesicGaia(u,q+k*9.3)),y=height(x,z);
    if(D.roads.some(([mode,w,ps])=>mode==='road'&&ps.some(([a,c])=>(a-x)**2+(c-z)**2<(w/2+.59)**2)))continue;
    if(D.b.some(b=>b!==s.b&&inside(x,z,b.p)))continue;
    Planting.add(trees,x,y,z,null,1,101,9.21+rand()*2.39,5.92,rand()*tau)
   }
  }
  if(beds.length)Understory.row(beds);
  Planting.bind(trees);seed=old
 }
 const lawn=SurfaceBake.prepare(['ntu'],function(){
  let c=canvas(1024),im=c.createImageData(1024,1024),k=31221;
  const r=()=>((k=k*16807%2147483647)/2147483647);
  // Seamless, layered colour variation. A second large scale modulation
  // is tied to metres on the roof, outside this repeating grass patch.
  function band(n){
   const t=Float32Array.from({length:n*n},()=>r()-.5);
   return (i,j)=>{
    const u=i*n/1024,v=j*n/1024,p=u|0,q=v|0,h=(p+1)%n;
    let a=u-p,b=v-q; a=a*a*(3-2*a);b=b*b*(3-2*b);
    const A=q*n,B=(q+1)%n*n;
    return ((1-a)*t[A+p]+a*t[A+h])*(1-b)+((1-a)*t[B+p]+a*t[B+h])*b
   }
  }
  const b0=band(6),b1=band(12),b2=band(37),b3=band(119),b4=band(233);
  for(let z=0;z<1024;z++)for(let x=0;x<1024;x++){
   const d=b0(x,z)*.057+b1(x,z)*.103+b2(x,z)*.124+b3(x,z)*.199+b4(x,z)*.236;
   const i=(z*1024+x)*4,g=(r()-.5)*82;
   im.data[i]=119+d*178+g;im.data[i+1]=150+d*142+g*.979;im.data[i+2]=60+d*104+g*.741;im.data[i+3]=255
  }
  c.putImageData(im,0,0);
  for(let i=0;i<23388;i++){
   let x=r()*1024,z=r()*1024;
   c.fillStyle=i%3?'#365f252c':'#f3e69c4b';
   c.save();c.translate(x,z);c.rotate(r()*PI);c.fillRect(0,0,r()*3,r()*4);c.restore()
  }
  return c
 });
 function greenRoof(tris){
  const turf=new Batch(),runners=[],v=(x,y,z)=>[x,y+.018,z];
  let old=seed;seed=18472;
  for(let [a,b,c]of tris){
   const area=Math.abs((a[0]-c[0])*(b[2]-c[2])-(a[2]-c[2])*(b[0]-c[0]))*.5;
   const vertices=[a,b,c];
   const shade=new T.Color(0xffffff).multiplyScalar(.982+.047*Math.cos(.201*a[0]+.311*a[2])+.032*Math.sin(.132*a[0]-.062*a[2]));
   turf.tri(v(...a),v(...b),v(...c),shade,vertices.flatMap(([x,y,z])=>[(x+z*.253)/14.97,(z-x*.253)/14.97]));
   for(let j=0;j<area*.38;j++){
    let u=rand(),w=rand();
    if(u+w>1){u=1-u;w=1-w}
    const p=a.map((x,i)=>x*(1-u-w)+b[i]*u+c[i]*w);
    runners.push([...p,.137,.075+.071*rand(),.15,pick([0x719235,0x81a246,0x91aa46,0x648635]),rand()*tau])
   }
  }
  let m=new T.MeshLambertMaterial({map:texture(lawn(),true),vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-2});
  m.name='ADM rooftop lawn';
  turf.build(m,false,false);
  let pos=[];
  for(let j=0;j<27;j++){
   let a=j*2.39,t=Math.cos(a),v=Math.sin(a),u=(rand()-.5)*1.83,w=(rand()-.5)*1.91;
   pos.push(u-.066*t,-.261,w-.066*v,u+.053*t,-.263,w+.053*v,u+.189*t,.296+rand()*.661,w+.125*v)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  tileRows(runners,g,new T.MeshLambertMaterial({side:T.DoubleSide}),{max:35,cast:false,type:'hedge',span:97});
  seed=old
 }
 return {timber,cover,blades,facade,gallery,greenRoof}
})();

// Reuse one set of fronds for courtyard palms on slopes and on elevated decks.
function courtNursery(s){
 const beds=[],trees=[];
 function shrub(x,y,z,w,h,r,c,angle=0){beds.push([...s.v(x,y,z),w,h,r,c,angle-s.angle])}
 function palm(x,y,z,h,w,lean=.17){
  const m=[x+lean*.61,y+h*.47,z-lean*.35],n=[x+lean*.87,y+h*.81,z-lean*.4],top=[x+lean,y+h,z];
  const k=Math.min(.16,.026*h);
  brace(s,[x,y,z],m,k,0x83705b,8);brace(s,m,n,k*.83,0x9b8869,8);brace(s,n,top,k*.78,0x8a8548,8);
  for(let j of [1,3])trees.push([...s.v(...top),w*(.81+.113*Math.sin(j*1.21)),w*(j===1?.835:.96),w*.94,[0x30723b,0x426734,0x749544,0x589237][j-1],j*1.32+lean])
 }
 function bind(limit=315){
  if(trees.length){
   // One primary crown and sparse, younger growth above the crown.
   let crown=trees;
   for(let j=1;j<crown.length;j+=2){
    let q=crown[j];q[1]+=.085;q[3]*=.65;q[5]*=.69;q[4]*=1.26
   }
   const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
   tileRows(crown,palmMesh(),mat,{type:'palm',max:limit+113,span:110,cast:true});
   treeParts.push({material:mat})
  }
  if(beds.length)Understory.row(beds,{max:limit,span:105,cast:true})
 }
 return {shrub,palm,bind}
}
