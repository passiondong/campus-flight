'use strict';
// Perennial planting. A bed has a core with shaded skirts, leaf silhouettes,
// loose flower heads and a matching summer / frost response. Geometry is
// shared per species. Cards in the near meshes carry detailed branch masks.
class GardenKit{
 constructor(){
  this.lines={};this.state=2096311
 }
 random(){return (this.state=(Math.imul(this.state,22695477)+1)>>>0)/4294967296}
 texture(){
  const c=canvas(1024),r=()=>this.random();
  const grey=g=>'rgb('+[g,g,g].join(',')+')';
  function blade(x,y,l,w,a,g,vein=true){
   c.save();c.translate(x,y);c.rotate(a);
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-w*.68,-l*.14,-w*.69,-l*.79,-.06*w,-l);
   c.bezierCurveTo(.6*w,-l*.81,.83*w,-l*.23,0,0);c.closePath();
   const grad=c.createLinearGradient(0,0,0,-l);
   grad.addColorStop(0,grey(g*.46));grad.addColorStop(.46,grey(g*.85));grad.addColorStop(1,grey(g));c.fillStyle=grad;c.fill();
   if(vein){
    c.lineWidth=Math.max(.72,w*.055);c.strokeStyle='#ffffed77';
    c.beginPath();c.moveTo(0,0);c.lineTo(-w*.054,-l*.86);c.stroke()
   }
   c.restore()
  }
  function sector(x,y,draw){
   c.save();c.translate(x*256,y*256);c.beginPath();c.rect(3,3,250,250);c.clip();draw();c.restore()
  }
  // A solid, slightly uneven field for the body of clipped shrubs.
  sector(0,0,()=>{
   c.fillStyle='#969696';c.fillRect(0,0,256,256);
   for(let i=0;i<820;i++)blade(r()*279-9,r()*279-9,8+r()*22,6+r()*11,r()*tau,96+r()*158,false)
  });
  for(let j=1;j<4;j++)sector(j,0,()=>{
   for(let i=0;i<12;i++){
    const x=21+r()*216,top=39+r()*93,lean=r()*40-20;
    c.strokeStyle='#707070';c.lineWidth=3.62;c.beginPath();c.moveTo(x,254);c.lineTo(x+lean,top);c.stroke();
    for(let l=0;l<17;l++){
     const u=l/17,y=lerp(254,top,u),a=(l%2?1:-1)*(.58+r()*.91);
     blade(x+lean*u,y,22+15*r(),17+6*r(),a,92+r()*98+58*u)
    }
    blade(x+lean,top,21+r()*14,15+r()*8,lean*.017,182+r()*72)
   }
  });
  for(let i=0;i<4;i++)sector(i,1,()=>{
   for(let j=0;j<53;j++){
    let a=r()*tau,rad=Math.sqrt(r())*99;
    const x=128+Math.cos(a)*rad,y=126+Math.sin(a)*rad;
    const count=i%2?6:5,len=9+r()*13;
    let w=83+r()*84+96*(1.-rad*.0095);
    for(let n=0;n<count;n++)blade(x,y,len,len*.81,a+n*tau/count,w+r()*37,false);
    c.fillStyle=grey(233);c.beginPath();c.arc(x,y,3+r()*3,0,tau);c.fill()
   }
  });
  for(let i=0;i<4;i++)sector(i,2,()=>{
   for(let j=0;j<84;j++){
    const x=122+(r()-.5)*88,y=249+7*r(),u=r()-.5;
    const v=lerp(30,162,Math.abs(u*2))+r()*41;
    c.beginPath();c.moveTo(x-3,y);c.quadraticCurveTo(x+u*49,v-56,126+u*240,v);
    c.quadraticCurveTo(x+u*42,v-47,x+4,y);c.fillStyle=grey(110+r()*145);c.fill()
   }
  });
  sector(0,3,()=>{
   c.strokeStyle='#777';c.lineWidth=7;c.beginPath();c.moveTo(128,255);c.lineTo(128,12);c.stroke();
   for(let i=0;i<34;i++)for(let side of [-1,1]){
    const t=(i+.4)/34;
    const len=104*(1.-t*.72)+r()*19;
    blade(128,240-205*t+side*1.3,len,8+r()*10,side*(1.89-.95*t+r()*.17),167+r()*88)
   }
   blade(128,61,54,24,0,231)
  });
  sector(1,3,()=>blade(128,251,244,183,.01,255));
  sector(2,3,()=>{
   blade(122,253,246,201,0,255);
   c.globalCompositeOperation='destination-out';
   for(let s of [-1,1])for(let k=0;k<10;k++){
    let y=44+18*k+r()*23,w=8+r()*80;
    c.beginPath();c.moveTo(124+s*115,y+41);c.lineTo(124+s*w,y);c.lineTo(124+s*115,y+34);c.fill()
   }
  });
  sector(3,3,()=>{c.fillStyle='#fff';c.fillRect(0,0,256,256)});
  const t=texture(c);t.name='Ground cover · cut leaves';t.anisotropy=2;return t
 }

 add(k,x,y,z,w,h,d,color,a=0){
  const rows=this.lines[k]??=[];
  rows.push([x,y,z,w,h,d,color,-a])
 }
 bed(s,x,z,w,d,h,kind='bloom',color=0xe97574,lift=0,keep=.98){
  const size=kind==='hedge'?Math.min(1.61,.851+h*.66):kind==='sedge'?.94:kind==='palm'?1.52:1.33;
  const m=Math.max(1,Math.round(w/size)),n=Math.max(1,Math.round(d/size));
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){
   const [u,v]=s.pt(x-w*.5+w*(i+.5)/m,z-d*.5+d*(j+.5)/n);
   const ground=height(u,v);
   const c=Array.isArray(color)?color[Math.floor(this.random()*color.length)]:color;
   const clipped=kind==='hedge'||kind==='bloom';
   this.add(kind,u,ground+lift,v,w/(m*keep),h*(.91+this.random()*.16),d/(n*keep),c,
    s.angle+(clipped?(this.random()>.5?PI:0):(this.random()-.5)*tau))
  }
 }
 shape(kind,close){
  const xyz=[],rgb=[],uv=[],index=[],r=()=>this.random();
  function point(a,u,v,slot,tint){
   xyz.push(...a);
   if(tint<0)rgb.push(Math.min(1,-tint),0,0);
   else rgb.push(...[1,1,1].map(()=>Math.min(tint,1)));
   uv.push(((slot%4)+.027+.946*u)/4,1-((slot>>2)+.027+.946*(1-v))/4)
  }
  function panel(a,b,c,d,slot=0,f=.44,g=.94,v=.0,V=1){
   const i=xyz.length/3;
   point(a,0,v,slot,f);point(b,1,v,slot,f);point(c,1,V,slot,g);point(d,0,V,slot,g);
   index.push(i,i+1,i+2,i,i+2,i+3)
  }
  function ribbon(x,y,z,w,h,a,lean,slot,f,g){
   const dx=Math.cos(a),dz=Math.sin(a),u=x-dz*lean,v=z+dx*lean;
   panel([x-dx*w*.5,y,z-dz*w*.5],[x+dx*w*.5,y,z+dz*w*.5],[u+dx*w*.5,y+h,v+dz*w*.5],[u-dx*w*.5,y+h,v-dz*w*.5],slot,f,g)
  }
  if(['hedge','bloom'].includes(kind)){
   // Recess the earth. A narrow band of stems rests above it.
   const y=kind==='bloom'?.58:.83;
   const corners=(k,h)=>[[-k,h,k],[k,h,k],[k,h,-k],[-k,h,-k]];
   const low=corners(.482,-.064),mid=corners(.504,y*.73),high=corners(.481,y);
   for(let i=0;i<4;i++){
    const n=(i+1)%4;
    if(close){
     panel(low[i],low[n],mid[n],mid[i],0,.13,.561);
     panel(mid[i],mid[n],high[n],high[i],0,.52,1.05)
    }else panel(low[i],low[n],high[n],high[i],0,.13,.98)
   }
   panel(...high,0,.93,1.15);
   if(close){
    const n=kind==='hedge'?3:2;
    for(let j=0;j<n;j++)for(let k=0;k<n;k++){
     const x=(j+.5)/n-.5,z=(k+.5)/n-.5,a=r()*tau;
     ribbon(x,y*.48,z,.391,.56+r()*.24,a,(r()-.5)*.131,1+(k+j)%3,.39,1.24)
    }
    for(let i=0;i<4;i++){
     const a=.5*i*PI;
     for(let p of [-.321,0,.321])ribbon(.476*Math.sin(a)+p*Math.cos(a),.054,-.476*Math.cos(a)+p*Math.sin(a),.383,y*1.07,a,-.034,1+(i%3),.18,1.15)
    }
   }
   if(kind==='bloom'){
    const n=close?3:2;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     const u=(i+.5)/n-.5+(r()-.5)*.085,v=(j+.5)/n-.5+(r()-.5)*.085;
     const angle=r()*PI,tint=.73+r()*.65;
     const length=close?.391:.608;
     let pt=(a,b)=>[u+length*(Math.cos(angle)*a-Math.sin(angle)*b),.81+(.32-.64*r())*a,v+length*(Math.cos(angle)*b+Math.sin(angle)*a)];
     panel(pt(-.5,.5),pt(.5,.5),pt(.5,-.5),pt(-.5,-.5),4+(i+j)%4,-tint*.73,-tint);
     if(close||j===0)ribbon(u,.51,v,length,.44+r()*.19,angle,.026,4+i%4,-tint*.73,-tint)
    }
   }
  }else if(kind==='climber'){
   // Clusters grow around the support. Use the alpha-cut branch part of
   // the atlas on every side so there is no cuboid core on the skyline.
   for(let j=0;j<(close?11:6);j++){
    const a=j*2.4+yaw(j),u=Math.cos(a),v=Math.sin(a);
    let width=.69+.31*r(),x=u*.112,z=v*.108;
    const down=j%3===1;
    ribbon(x,down?1.051:-.063,z,width,down?-1.04:.987+.13*r(),a+.94,(r()-.5)*.27,1+j%3,.594+r()*.227,1.28)
   }
   function yaw(j){return Math.sin(j*2.83)*.655}
   if(close)for(let j=0;j<12;j++){
    const a=j*2.4,x=Math.cos(a),z=Math.sin(a),y=r();
    ribbon(.293*x,y,.274*z,.366+r()*.316,(j%3?.326:-.371),a+1.256,.23+r()*.16,1+j%3,.691,1.341)
   }
  }else if(kind==='sedge'){
   for(let l=0;l<(close?6:3);l++){
    const a=l*2.4;
    ribbon(.13*Math.sin(a),-.054,.13*Math.cos(a),1.09,.81+r()*.27,a,.06+r()*.088,8+l%4,.144,1.49)
   }
  }else{
   // Arching fronds follow a quadratic rib. Bend the cards in three dimensions.
   const palm=kind==='palm',fern=kind==='fern';
   const n=close?(palm?18:13):(palm?8:6),segments=close?4:2;
   for(let j=0;j<n;j++){
    const a=j*2.399+r()*.34,u=Math.cos(a),v=Math.sin(a);
    const spread=(.215+.354*(j/n))*(.85+.29*r());
    const high=(palm?1.04:.92)-j/n*.42;
    const top=high*(.89+r()*.22),t=.82+r()*.65;
    const width=palm?.165:fern?.188:.201;
    const side=r()-.5;
    const f=(k,s)=>{
     const d=k*spread,sw=s*width*(.84+.24*k)+side*.137*k*k;
     const y=top*(k*1.81-.811*k*k)-k*k*k*(spread-.19)*.931;
     return [d*u-sw*v,y+.076*s*side,d*v+sw*u]
    };
    const slot=fern||palm?12:(j%3===0?14:13);
    for(let i=0;i<segments;i++){
     const k=i/segments,l=(i+1)/segments;
     panel(f(k,-.5),f(k,.5),f(l,.5),f(l,-.5),slot,(.187+.739*k)*t,(.187+.739*l)*t,k,l)
    }
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index);g.computeVertexNormals();
  return g
 }

 material(atlas,flowers){
  const m=new T.MeshLambertMaterial({map:atlas,side:T.DoubleSide,alphaTest:.395,vertexColors:true});
  m.name=flowers?'Annuals · flower heads':'Perennial borders';
  m.customProgramCacheKey=()=>flowers?'bedding-flower-v1':'bedding-leaves-v1';
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{plantFrost:snowAmount,plantWind:phase,plantNight:night});
   s.vertexShader='uniform float plantWind,plantFrost;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
     float sway=dot(instanceMatrix[3].xz,vec2(.384,.177));
     float h=max(0.,position.y);
     transformed.x+=sin(plantWind*1.84+sway+position.z*.46)*.013*h*h;
    #endif`);
   if(flowers)s.vertexShader=s.vertexShader.replace('#include <color_vertex>',`
    #include <color_vertex>
    #ifdef USE_INSTANCING_COLOR
     if(color.g<.0001){
      #ifdef USE_INSTANCING
       vColor.rgb=mix(instanceColor*color.r,vec3(.313,.33,.35)*(.56+.44*color.r),plantFrost);
      #endif
     }else vColor.rgb=color.rgb*vec3(.173,.392,.057);
    #endif`);
   s.fragmentShader='uniform float plantWind,plantFrost,plantNight;\n'+s.fragmentShader
    .replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     vec3 normalUp=mat3(viewMatrix)*vec3(0.,1.,0.);
     normal=normalize(normal*.36+normalUp*.77);
    `)
    .replace('#include <color_fragment>',`
     #include <color_fragment>
     float y=dot(diffuseColor.rgb,vec3(.23,.69,.08));
     float coat=plantFrost*smoothstep(.009,.129,y);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.774,.78),coat);
    `)
    .replace('#include <opaque_fragment>',`
     outgoingLight+=diffuseColor.rgb*.091*(1.-.92*plantNight);
     #include <opaque_fragment>`)
  };
  return m
 }
 build(){
  if(!Object.keys(this.lines).length)return;
  // Plants use the same random stream after painting the leaf mask.
  // A cache hit must leave the subsequent stems at the exact same positions.
  const {atlas,resume}=campusSheet('leaves:'+this.state,()=>({atlas:this.texture(),resume:this.state}));
  this.state=resume;
  const m=this.material(atlas,false),f=this.material(atlas,true);
  for(const [kind,rows] of Object.entries(this.lines)){
   const mat=kind==='bloom'?f:m,near=this.shape(kind,false),detail=this.shape(kind,true);
   const reach=kind==='climber'?526:kind==='palm'?375:kind==='sedge'?123:kind==='bloom'?198:289;
   tileRows(rows,near,mat,{span:98,max:reach,lowDetail:true,cast:false,type:'garden',
    detail:{geo:detail,mat,distance:kind==='climber'?65:kind==='palm'?48:kind==='sedge'?21:31}})
  }
 }
}
