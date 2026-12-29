'use strict';
// Planting beds seen from the path. Reuse a small cutout atlas for nearby
// shrub crowns and flowering tips. The distant layer stays opaque.
const Understory=(()=>{
 let sceneRoot,resources;
 function nursery(){
  if(sceneRoot===world)return resources;
  sceneRoot=world;
  const c=canvas(512),pos=[],uv=[],rgb=[],normal=[];
  let seed=36272;const r=()=>((seed=seed*48271%2147483647)/2147483647);
  c.lineCap='round';
  // Each quadrant contains a different group of compound leaves.
  for(let q=0;q<4;q++){
   c.save();c.translate((q&1)*256,(q>>1)*256);c.beginPath();c.rect(0,0,256,256);c.clip();
   for(let j=0;j<14;j++){
    let x0=116+r()*23,y0=257,x1=18+r()*220,y1=20+r()*139;
    if(j>9){x1=46+r()*156;y1=16+r()*52}
    let a=Math.atan2(y1-y0,x1-x0),sc=.67+r()*.56;
    c.strokeStyle='#969471';c.lineWidth=1.1;
    c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
    let n=Math.floor((y0-y1)/13);
    for(let i=1;i<=n;i++)for(let k of [-1,1]){
     let v=i/n,x=lerp(x0,x1,v),y=lerp(y0,y1,v);
     let f=a+k*(.373+r()*.974),w=(q===2?3.4:6.73)*sc*(1.31-.56*v),l=(13+r()*16)*sc;
     c.save();c.translate(x,y);c.rotate(f);
     let t=.582+v*.21+r()*.218;
     let gr=c.createLinearGradient(0,-w,0,w);
     for(let [p,b]of [[0,.62],[.45,.84],[.505,1.27],[.58,1],[1,.81]]){
      let z=t*b;gr.addColorStop(p,'rgb('+Math.round(z*255)+','+Math.round(z*255)+','+Math.round(z*232)+')')
     }
     c.fillStyle=gr;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(l*.33,-w,l*.65,-w,l,0);
     c.bezierCurveTo(l*.73,w*1.28,l*.44,w*1.5,0,0);c.fill();c.restore()
    }
   }
   c.restore()
  }
  for(let k=0;k<29;k++){
   let a=k*2.4,cos=Math.cos(a),sin=Math.sin(a),q=k%4,theta=(.19+1.28*(k/29)),y=Math.sin(theta),h=Math.cos(theta);
   let u=h*(.62+r()*.213),base=y*.83-.47,w=.61+r()*.26,f=.702+r()*.26;
   const P=(i,j)=>{
    let v=u+(j-.29)*.514*h;
    pos.push(cos*v-sin*i*w,base+j*f,sin*v+cos*i*w);
    normal.push(cos*h*.92,Math.max(.27,y),sin*h*.92);
    let t=(.518+j*.74)*(1+y*.131)*(.92+.21*r());
    rgb.push(t,t,t*.974);uv.push(((q&1)+.5+i*.99)*.5,(1-(q>>1)+.005+j*.99)*.5)
   };
   P(-.5,0);P(.5,0);P(.5,1);P(-.5,0);P(.5,1);P(-.5,1)
  }
  let g=new T.BufferGeometry();
  for(let [k,p,n]of [['position',pos,3],['uv',uv,2],['normal',normal,3],['color',rgb,3]])g.setAttribute(k,new T.Float32BufferAttribute(p,n));
  let mat=new T.MeshLambertMaterial({map:texture(c),vertexColors:true,side:T.DoubleSide,alphaTest:.4,alphaToCoverage:true});
  treeParts.push({material:mat});resources={geo:g,mat,distance:82};
  return resources
 }
 // Match the broad base, bright crown and dark lower half of a two-lobed
 // shrub with a single indexed hull. Only used below a small screen radius.
 function canopy(){
  const g=new T.BufferGeometry(),p=[0,.933,0,0,-.814,0],idx=[],rgb=[];
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
   const a=(i+j*.5)*tau/5,r=j?.949:.842;
   p.push(Math.sin(a)*r,j?-.269:.444,Math.cos(a)*r)
  }
  for(let i=0;i<5;i++){
   const a=i+2,b=(i+1)%5+2,c=a+5,d=b+5;
   idx.push(0,a,b,a,c,b,b,c,d,1,d,c)
  }
  for(let i=1;i<p.length;i+=3){
   const light=.763+p[i]*.362;
   rgb.push(light,light,light)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setIndex(idx);g.computeVertexNormals();return g
 }
 function row(rows,options={}){
  if(!rows.length)return;
  let geo=clusterGeometry([[0,.292,0,.87,.736,.86,1.152],[0,-.134,0,1.016,.784,.931,.73]]);
  let mat=new T.MeshLambertMaterial({vertexColors:true});
  tileRows(rows,geo,mat,{cast:false,type:'hedge',span:122,max:390,lowDetail:true,detail:nursery(),canopy,...options});
  treeParts.push({material:mat})
 }
 // Clipped foliage is a continuous crown. A sprig atlas makes a topiary
 // read as an open fan from below. Use a shaded core for this type instead.
 let crowns;
 function topiary(rows){
  if(!rows.length)return;
  if(!crowns||crowns.root!==world){
   let c=canvas(512,256),salt=63,r=()=>((salt=salt*48271%2147483647)/2147483647);
   c.fillStyle='#575952';c.fillRect(0,0,512,256);
   for(let i=0;i<7600;i++){
    const x=r()*512,y=r()*256,h=.85+r()*1.48,w=h*(1.26+r()*1.042);
    const f=Math.round(101+144*r()),a=r()*PI;
    c.fillStyle='#131a1b99';c.beginPath();c.ellipse(x+.48,y+.87,w,h,a,0,tau);c.fill();
    c.fillStyle='rgb('+f+','+Math.min(f+9,255)+','+(f-8)+')';
    c.beginPath();c.ellipse(x,y,w*.929,h*.963,a,0,tau);c.fill()
   }
   const geo=new T.SphereGeometry(1,26,16),v=geo.attributes.position,col=[];
   for(let i=0;i<v.count;i++){
    let x=v.getX(i),y=v.getY(i),z=v.getZ(i);
    let m=1+.034*Math.sin(12*x+8*z)*Math.sin(16*y+1.111)+.026*Math.cos(23*z+12*x+2.891);
    v.setXYZ(i,x*m,y*m,z*m);
    let az=(.954+.431*y)*(.76+.45*r());
    col.push(az,az,az*.852)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
   const mat=new T.MeshLambertMaterial({map:texture(c,true),vertexColors:true});
   const basic=new T.MeshLambertMaterial({vertexColors:true});
   crowns={root:world,geo,mat,basic,shape:clusterGeometry([[0,.045,0,1.026,1.04,1,.832]])};
   treeParts.push({material:mat},{material:basic})
  }
  let {geo,mat,basic,shape}=crowns;
  tileRows(rows,shape,basic,{lowDetail:true,detail:{geo,mat,distance:109},max:442,span:114,type:'hedge',cast:true})
 }
 return {row,topiary}
})();
