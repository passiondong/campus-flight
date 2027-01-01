'use strict';
// Open, umbrella-shaped Samanea crowns. Tapering primary boughs and small
// clusters of leaflets show daylight through the scaffold from below.
const RainTree=(()=>{
 function bark(){
  const c=canvas(256,512);
  let seed=865773;const r=()=>(seed=seed*48271%2147483647)/2147483647;
  c.fillStyle='#8a7660';c.fillRect(0,0,256,512);c.lineCap='round';
  for(let j=0;j<2637;j++){
   let x=r()*261,y=r()*550-30;
   c.beginPath();c.moveTo(x,y);
   for(let i=0;i<4;i++)c.lineTo(x+=r()*5.071-2.441,y+=r()*7.86);
   c.strokeStyle=['#281c12a8','#523f339e','#a38f6a71','#c1aa847c','#ad9c6e66'][j%5];
   c.lineWidth=r()*2.149+.41;c.stroke()
  }
  for(let j=0;j<142;j++){
   let x=r()*256,y=r()*512,t=2+r()*7.88;
   c.fillStyle=j%2?'#c7c9ad6c':'#767f4a63';
   for(let i=0;i<10;i++)c.fillRect(x+t*r(),y+2*t*r(),t*r()*.8,t*.7*r())
  }
  const im=c.getImageData(0,0,256,512);
  for(let i=0;i<im.data.length;i+=4){
   let v=(r()-.5)*51;
   for(let j=0;j<3;j++)im.data[i+j]+=v
  }
  c.putImageData(im,0,0);return texture(c,true)
 }
 // Keep each tree's growth seed independent. Shared geometry, bark and
 // materials avoid one draw and one new texture per planting bed.
 let grove=null;
 // A nearby tree should not upload the fine branches of an entire campus.
 // Place whole StreetIndex cells in the same buffer. Use the same float32
 // centroids as the renderer so the visibility tests are unchanged.
 const cell=23;
 class Branches extends Batch{
  parts=new Map();
  tri(a,b,c,color,uv,id){
   const f=Math.fround,span=cell*3*12;
   const x=Math.floor((f(a[0])+f(b[0])+f(c[0]))/span);
   const z=Math.floor((f(a[2])+f(b[2])+f(c[2]))/span);
   const k=x*32768+z;
   let part=this.parts.get(k);
   if(!part)this.parts.set(k,part=new Batch());
   part.tri(a,b,c,color,uv,id)
  }
 }
 function batches(Fine=Batch){return {wood:new Batch(),twigs:new Fine(),branches:new Fine(),live:[]}}
 function finish(){
  if(!grove)return;
  const batch=grove;grove=null;
  publish(batch,true)
 }
 function distant(){
  // At walking height a leaf cluster here is only a few pixels across.
  // Match the projected area and vertical tint of the two-lobed crown.
  const g=new T.BufferGeometry(),positions=[],colours=[],faces=[];
  // Six shared vertices instead of 24 different normals at a hard pole.
  // Preserve the crown outline, shading from leaf centre to underside.
  for(const [x,y,z] of [[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,1,0],[0,-1,0]]){
   const k=.766+.226*y;
   positions.push(x*1.168,y*.912+.071,z*1.166);
   colours.push(k,k,k)
  }
  for(let j=0;j<4;j++)faces.push(4,(j+1)%4,j,5,j,(j+1)%4);
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colours,3));
  g.setIndex(faces);g.computeVertexNormals();return g
 }
 // Each outer twig ends in three clusters. When they occupy only a
 // few pixels, fit a single ellipsoid along the actual tip-to-tip axis.
 // The middle tip determines their tile, so no group can straddle bins.
 function triples(rows){
  const n=rows.reduce((n,row)=>n+(row[8]===row?1:0),0);
  if(!n)return null;
  const m=new Float32Array(n*16),color=new Float32Array(n*3),radius=new Float32Array(n);
  const obj=new T.Object3D(),tint=new T.Color(),sample=new T.Color(),index=new Uint32Array(rows.length);
  let k=0;
  for(let i=0;i<rows.length;i++){
   const a=rows[i];if(!a[8])continue;
   const b=rows[i+1],c=rows[i+2];
   const dx=a[0]-c[0],dz=a[2]-c[2];
   const angle=Math.atan2(-dz,dx),span=Math.hypot(dx,dz)*.5;
   const leaf=(a[3]+b[3]+c[3])*.3333;
   const height=(a[4]+b[4]+c[4])*.3333;
   const dy=Math.max(a[1],b[1],c[1])-Math.min(a[1],b[1],c[1]);
   const width=.951*leaf+.817*span,thickness=leaf*1.044,tall=1.173*height+dy*.455;
   obj.position.set((a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3,(a[2]+b[2]+c[2])/3);
   obj.rotation.y=angle;obj.scale.set(width,tall,thickness);obj.updateMatrix();
   obj.matrix.toArray(m,k*16);
   tint.setHex(a[6]).add(sample.setHex(b[6])).add(sample.setHex(c[6])).multiplyScalar(.321).toArray(color,k*3);
   radius[k]=1.29*Math.max(width,tall,thickness);
   index[i]=++k;i+=2
  }
  return {m,color,index,radius}
 }
 function stand(s,rows,shade=()=>{}){
  const shared=D.k==='nus',batch=shared?(grove??=batches(Branches)):batches();
  const {wood,live,twigs,branches}=batch;
  let seed=248744;
  const r=()=>(seed=seed*16807%2147483647)/2147483647;
  const toWorld=p=>s.v(p.x,p.y,p.z);
  function joint(points,radii,n,tone){
   // Parallel transport the profile to keep successive sections aligned.
   const line=points.map(p=>new V(...p)),m=line.length;
   let last,up=new V(.68,.083,.48).normalize(),distance=0;
   const buf=shared&&radii[0]<.118?branches:wood;
   const phase=r()*tau;
   for(let i=0;i<m;i++){
    const p=line[i],t=line[Math.min(i+1,m-1)].clone().sub(line[Math.max(i-1,0)]).normalize();
    let side=new V().crossVectors(t,up).normalize();up.crossVectors(side,t).normalize();
    let now=Array.from({length:n},(_,j)=>{
     const a=j*tau/n,rad=radii[i]*(1+.093*Math.sin(phase+3*a+i*.323));
     return toWorld(p.clone().addScaledVector(side,Math.sin(a)*rad).addScaledVector(up,Math.cos(a)*rad))
    });
    if(i>0){
     const z=distance;distance+=line[i-1].distanceTo(p)*.619;
     for(let j=0;j<n;j++){
      let k=(j+1)%n,u=j/n,v=(j+1)/n;
      buf.tri(last[j],last[k],now[k],tone,[u,z,v,z,v,distance]);
      buf.tri(last[j],now[k],now[j],tone,[u,z,v,distance,u,distance])
     }
    }
    last=now
   }
  }
  function tree(x,z,H,R,f,y,a,lowCrown=false){
   const k=H/12,kk=Math.sqrt(k),t=(lowCrown?.342:.29)*kk;
   const axis=(u,h,v)=>[x+f*u,y+h,z+v];
   const root=axis(.084,-.23,.081),low=axis(-.148*k,H*(lowCrown?.079:.116),.021),fork=axis(-.178*k,H*(lowCrown?.167:.246),-.167);
   const spine=axis(.36*k,H*(lowCrown?.276:.389),-.179*k);
   joint([root,axis(.021,.162,0),axis(-.057,.43*k,0),low,fork,spine],[t*1.79,t*1.54,t*1.16,t,t*.978,t*.696],9,0xe4e1d8);
   for(let i=0;i<6;i++){
    let o=i*2.399,dx=Math.cos(o)*k,dz=Math.sin(o)*k;
    joint([axis(dx*1.294,-.092,dz*1.094),axis(dx*.446,.191*k,dz*.455),axis(dx*.047,.834*k,dz*.128)],[.062,.166,.151],5,0xded7d5)
   }
   for(let i=0;i<9;i++){
    const turn=a+2.398*i+.134*r(),out=(i>5?.61:.961)*(.776+.278*r()),start=i<3?fork:spine;
    const p=(dist,h,rot=0)=>axis(Math.cos(turn+rot)*R*dist*out,k*h,.781*Math.sin(turn+rot)*R*dist*out);
    const u=.674*r()-.337;
    const A=p(.269,(i<3?3.709:5.94)*(lowCrown?.749:1),u),L=p(.562,(i<3?4.783+r():6.887+.364*r())*(lowCrown?.881:1),u*.567);
    const M=p(.695,7.135+r()*.781,-.081);
    const arm=0xddd4cb,r1=(i<4?.181:.144)*kk;
    if(lowCrown){
     // Older lower limbs have kinks between forks. Avoid drawing
     // the whole bearing span as a single conical segment.
     const between=(a,b,f)=>[lerp(a[0],b[0],f)+r()*.36-.18,lerp(a[1],b[1],f)+r()*.49-.224,lerp(a[2],b[2],f)+r()*.43-.216];
     const m=between(start,A,.398),n=between(A,L,.607);
     joint([start,m,A,n,L,M],[r1,r1*.896,r1*.744,r1*.677,r1*.533,r1*.359],8,arm);
     for(let z=0;z<4;z++){
      const d=z%2?-1:1,attach=z<2?A:n,high=z<2?4.184:5.069;
      let mid=p(.421+.074*z,high,.398*d),tip=p(.61+.068*z,high+.618,.531*d);
      joint([attach,mid,tip],[.067,.04,.019],5,0xcabdb1);
      for(let l=0;l<5;l++){
       const a=.79*l+1.278*z+i,b=.53+r()*.514;
       const bottom=l===0?mid:tip;
       const v=[bottom[0]+Math.cos(a)*b,bottom[1]+r()*.591+.162,bottom[2]+b*Math.sin(a)];
       brace(s,bottom,v,.013,0x5e4733,4,twigs);
       if(l%2===1)live.push([...s.v(...v),.461,.227,.616,l===1?0x537930:0x60863b,a])
      }
     }
    }else joint([start,A,L,M],[r1,r1*.729,r1*.562,r1*.344],7,arm);
    for(let j=0;j<4;j++){
     const high=.74+r()*.347+(i>4?.41:0),q=(j-1.477)*.257;
     const d=[.77,1.139,.996,.685][j]*(.967+.17*r()),h=9.547+high-1.366*d*d+(i>5?1.463:0);
     const U=p(d*.814,h-1.162,q*.631),W=p(d,h,q-.116);
     const thick=j%2?.067:.05;
     joint([j%2?L:M,U,W],[thick*kk,.048*kk,.017],4,0xccc6bc);
     const radius=R*.145*(.891+.43*r());
     for(let l=0;l<3;l++){
      const tip=p(d+(l-1)*.076,h+.178+.331*r(),q-.122+(l-1)*.157);
      brace(s,U,tip,.018*kk,0x554730,4,twigs);
      const pos=s.v(...tip),shape=r()*tau;
      live.push([...pos,radius*(.968+.096*r()),(.386+.392*r())*kk,radius*.877,[0x6a8939,0x718c34,0x739540,0x537331,0x768e38,0x60863a][Math.floor(6*r())],shape])
     }
     if(shared)for(let i=1;i<=3;i++)live[live.length-i][8]=live[live.length-2];
    }
   }
   const [u,v]=s.pt(x,z);
   visibleTrees.push([u,v,8.9*H,s.base+y,0,R,'rain',H,H*.631]);
   shade(x,z,R*.793,R*.678,0x3a4737)
  }
  for(let row of rows)tree(...row);
  if(!shared)publish(batch,false)
 }
 function publish({wood,live,twigs,branches},shared){
  if(!live.length)return;
  const mat=new T.MeshLambertMaterial({vertexColors:true}),detail=canopyMesh(24,155);
  const mesh=clusterGeometry([[-.168,-.062,.074,.813,.676,.862,.746],[.148,.18,-.151,.876,.796,.867,1.051]]);
  treeParts.push({material:mat},{material:detail.mat});
  const opt={detail,span:109,max:796,type:'elm',lowDetail:true};
  if(shared)Object.assign(opt,{far:distant(),threshold:174,grove:true,triples});
  tileRows(live,mesh,mat,opt);
  const rind=new T.MeshLambertMaterial({vertexColors:true,map:campusSheet('rain-tree:bark',bark),side:T.DoubleSide});
  const trunk=wood.build(rind,false,true);
  const fine=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  if(!shared){twigs.build(fine,false,false);return}
  function tag(o,label,range){
   if(!o)return;
   o.name='Rain trees · '+label;o.userData.rainStand=true;o.userData.rainRange=range
  }
  tag(trunk,'Trunks',null);
  for(const part of twigs.parts.values())tag(part.build(fine,false,false),'Twigs',[61,104,166]);
  for(const part of branches.parts.values())tag(part.build(rind,false,true),'Boughs',[134,222,331])
 }
 return {stand,finish,cell}
})();
