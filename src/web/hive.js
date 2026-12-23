'use strict';
// NTU Learning Hub South. Rounded teaching stacks surround four circulation
// cores. The working diagram is aligned to the mapped perimeter by a similarity fit.
// Published plan and height reference are listed in SOURCES.md.
const hiveAngle=-46*rad;
function hiveSkin(){
 const c=canvas(512,256);
 c.fillStyle='#c2a791';c.fillRect(0,0,512,256);
 for(let range of [[0,38],[38,60],[60,74],[74,82],[82,90],[90,102],[102,116],[116,135],[135,150],[150,174],[174,202],[202,224],[224,256]]){
  let [a,b]=range,g=c.createLinearGradient(0,a,0,b);
  for(let [t,col] of [[0,'#a58e79'],[.16,'#e3cebc'],[.52,'#d7c1af'],[.94,'#b69a81'],[1,'#998273']])g.addColorStop(t,col);
  c.fillStyle=g;c.fillRect(0,a,512,b-a)
 }
 for(let j=0;j<43000;j++){
  let v=(j*83891)%131071;
  c.fillStyle=v%2?'#6d412413':'#fff6d83a';c.fillRect(v%512,Math.floor(v/512),1,1)
 }
 for(let u of [0,256]){c.fillStyle='#6e534592';c.fillRect(u,0,1.8,256)}
 return texture(c,true)
}
function hive(s){
 s.z+=3;
 const fit=(x,z)=>[(x-511)*.0673,(z-377)*.0673];
 const stackSpecs=[
  [680,177,790,59,52,8,1],
  [751,242,914,135,64,7],
  [803,329,970,331,56,8],
  [767,392,931,449,36,8,1],
  [779,471,929,571,51,7],
  [712,557,850,723,58,8],
  [629,599,635,765,57,7],
  [566,534,531,703,37,8,1],
  [489,511,436,681,52,7],
  [406,466,295,588,51,7],
  [287,418,127,478,52,8],
  [252,346,90,393,38,8,1],
  [227,270,42,292,55,7],
  [289,210,140,79,64,8],
  [403,200,302,58,51,7],
  [503,251,503,52,91,8]
 ];
 const panel=new Batch(),heights=[0,4.95,9.52,14.09,18.66,23.23,27.8,32.37,36.94];
 const metal=0x56463f,sill=0xe2d7c7;
 function cladding(a,b,y1,y2){
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length,v=(p,y)=>s.v(p[0],y,p[1]);
   const l=v(a[i],y1),q=v(a[j],y1),r=v(b[j],y2),t=v(b[i],y2);
   const u=i*3/a.length,w=(i+1)*3/a.length;
   panel.tri(l,q,r,0xffffff,[u,0,w,0,w,1],s.i);panel.tri(l,r,t,0xffffff,[u,0,w,1,u,1],s.i)
  }
 }
 for(let [ax,az,bx,bz,w,count,core] of stackSpecs){
  const [x,z]=fit(ax,az),[u,v]=fit(bx,bz);
  const angle=Math.atan2(v-z,u-x),c=Math.cos(angle),d=Math.sin(angle);
  const mid=[(x+u)*.5,(z+v)*.5],length=Math.hypot(u-x,v-z)*.5;
  function contour(k){
   return Array.from({length:24},(_,i)=>{
    const a=tau*i/24,t=Math.cos(a),l=length*Math.sign(t)*Math.abs(t)**.9*k;
    const b=Math.sin(a)*(.9+.16*t)*w*.0673*k;
    return [mid[0]+c*l-d*b,mid[1]+d*l+c*b]
   })
  }
  const end=heights[count],r=i=>(core?.94:.82)+i*(core?.06:.18)/count;
  const base=contour(core?.93:.74);
  s.mass(base,-5,9.97,1,core?0x91887e:0xafc4c4,sill,core?5:2);
  for(let j=1;j<count;j++){
   const y=heights[j],h=heights[j+1],k=r(j),t=r(j+1),start=contour(k),finish=contour(t);
   if(core){
    facadeLoop(s,start,y,h,1,0x89776e,5,2.1);
    s.belt(start,finish,h-.22,h,metal);
    for(let i=0;i<24;i+=2){
     let [x,z]=start[i];s.post(x,y+2.26,z,.096,4.56,0xb0a396)
    }
   }else{
    const inward=contour(k*.91),outward=contour(t*.925);
    s.belt(inward,start,y,y+.48,0xb2a08d);
    cladding(start,finish,y+.48,h-.83);
    s.belt(finish,outward,h-.83,h-.66,0xb39c88);
    facadeLoop(s,outward,h-.68,h+.04,1,0xb4bbc0,2,2.6);
    for(let v of [1.45,1.63,1.87,2.28]){
     const p=contour(lerp(k,t,(v-.48)/3.26)+.01);
     s.belt(p,p,y+v,y+v+.072,0xcfb8a4)
    }
   }
   recordPrism(s,finish,y-.1,h+.05)
  }
  const cap=contour(1.005);
  s.belt(cap,cap,end-.18,end+.42,sill);
  s.cap(cap,end+.19,core?0x818587:0x9b9487);
  if(core){
   s.mass(contour(.69),end+.21,1.14,0,0xbeb4a6,0xa3a4a1);
   s.box(mid[0],end+1.38,mid[1],length,.1,1.82,0x55646a,angle)
  }else{
   s.cap(contour(.85),end+.22,0x799458);
   for(let k=0;k<8;k++){
    const a=k*tau/8,m=length*.67*Math.cos(a),n=w*.046*Math.sin(a);
    const tx=mid[0]+c*m-d*n,tz=mid[1]+d*m+c*n;
    s.post(tx,end+.53,tz,.73+(k%3)*.23,.68,0x597a45);
    s.post(tx,end+.96,tz,.42+(k%3)*.18,.39,0x7e9a56)
   }
  }
 }
 const m=new T.MeshLambertMaterial({map:hiveSkin(),side:T.DoubleSide});m.name='Striated precast concrete';panel.build(m,true);
 // Scalloped landings leave a tall, continuous atrium inside the ring of rooms.
 const corners=[[301,279],[351,254],[429,291],[646,260],[699,257],[752,292],[721,354],[714,421],[718,488],[660,528],[571,476],[474,451],[383,387],[322,343]].map(p=>fit(...p));
 const insideRim=[];
 for(let i=0;i<corners.length;i++){
  const p=corners[i],q=corners[(i+1)%corners.length],a=Math.atan2(q[1]-p[1],q[0]-p[0]);
  const len=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(len/.94);
  for(let j=0;j<n;j++){
   const t=j/n,bulge=.205*len*4*t*(1-t);
   insideRim.push([lerp(p[0],q[0],t)-Math.sin(a)*bulge,lerp(p[1],q[1],t)+Math.cos(a)*bulge])
  }
 }
 const outer=stackSpecs.map(([ax,az,bx,bz])=>fit(lerp(ax,bx,.4),lerp(az,bz,.4)));
 const banister=shrink(insideRim,1.012),gutter=shrink(insideRim,1.048);
 for(let [x,z] of corners){
  s.post(x*1.035,16.76,z*1.035,.338,40.08,0xc5c0b6)
 }
 for(let f=1;f<=7;f++){
  const y=heights[f];
  annulus(s,outer,insideRim,y-.41,y,0xd4c9b5,0xc6beb2,0xbaa99c);
  s.belt(insideRim,banister,y+.97,y+1.12,metal);
  s.belt(outer,outer,y,y+.81,0xbdaca0);
  s.belt(outer,outer,y+.81,y+.95,0x60483c);
  for(let j=0;j<outer.length;j++){
   const [u,v]=outer[j],[x,z]=outer[(j+1)%outer.length],a=Math.atan2(z-v,x-u);
   const l=Math.hypot(x-u,z-v);
   for(let i=0;i<l;i+=1.4){
    const p=lerp(u,x,i/l),q=lerp(v,z,i/l);
    s.post(p,y+1.03,q,.24,.34,(i+j)%3<1?0x628653:0x3f6343)
   }
   if(f<7)s.box((u+x)*.46,y+2.14,(v+z)*.46,.13,4.4,.18,0x847a6d,a)
  }
  s.belt(banister,gutter,y+1.12,y+1.12,0x957456);
  for(let j=0;j<insideRim.length;j++){
   let [x,z]=insideRim[j];
   s.post(x,y+.55,z,.041,1.1,iron);
   if((j+f)%9<3){
    const [u,v]=insideRim[(j+1)%insideRim.length],a=Math.atan2(v-z,u-x);
    s.box(x*.993,y+.82,z*.993,.94,.24,.28,0x72543f,a);
    s.post(x*.989,y+.99,z*.989,.25,.29,(j+f)%3===1?0x486b40:0x739259)
   }
  }
 }
 // Recessed glass skylight. The guided flight enters below, never through glass.
 const rim=shrink(insideRim,1.18);
 annulus(s,shrink(outer,.883),rim,36.3,36.82,sill,0xc6beb3,0xa7947e);
 let glassTop=new Batch();
 const vg=rim.map(([x,z])=>s.v(x,36.77,z));
 for(let [i,j,k] of T.ShapeUtils.triangulateShape(rim.map(v=>new T.Vector2(...v)),[])){
  glassTop.tri(vg[i],vg[k],vg[j],0x9bbdc7);
  recordPrism(s,[rim[i],rim[j],rim[k]],36.65,36.82)
 }
 let gm=new T.MeshLambertMaterial({side:T.DoubleSide,transparent:true,opacity:.33,depthWrite:false,vertexColors:true});
 gm.name='Atrium skylight';gm.userData.translucent=true;
 glassTop.build(gm,false,false);
 for(let i=0;i<rim.length;i+=3){
  const [x,z]=rim[i];
  s.f.bar(s.pt(x,z),s.pt(0,0),s.base+36.8,.071,.13,0xaab3ae)
 }
}
