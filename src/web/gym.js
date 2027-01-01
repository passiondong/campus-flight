'use strict';
// Xidian South Campus sports complex, main hall architectural height 23.6 m.
// The curvature, cladding pattern, skylights and stair dimensions are visual estimates.
const arenaEntries=[[44,-86],[-83,58]];
function courtsClear(x,z){
 if(bowlOpen(x,z)||D.k==='xdu'&&(x-487.84)**2+(z-307.14)**2<728)return true;
 if(D.k!=='xdu'||x<260||x>540||z<200||z>505)return false;
 const u=x-409.1,v=z-363.1,X=u*Math.cos(.48)+v*Math.sin(.48),Z=v*Math.cos(.48)-u*Math.sin(.48);
 return XidianMuseum.clear(X,Z)||arenaEntries.some(([a,c])=>Math.hypot(X-a,Z-c)<17||
  Math.abs(X*c-Z*a)<1750&&X*a+Z*c>2900&&X*a+Z*c<9100)
}
function arenaGround(c){
 if(D.k!=='xdu')return;
 c.save();c.translate(409.1,363.1);c.rotate(.48);
 poly(c,[[[-55,-12],[56,-35],[56,90],[-59,90],[-59,62]]],'#d8d3c5');
 for(let [x,z] of arenaEntries){
  c.save();c.rotate(Math.atan2(-x,z));let d=Math.hypot(x,z);
  poly(c,[[[-26,34],[26,34],[18,d-6],[-18,d-6]]],'#dfdaca');
  c.translate(0,d);
  for(let r of [16.2,13,8,4.2]){
   c.beginPath();c.arc(0,0,r,0,tau);if(r>16){c.fillStyle='#e0dbd2';c.fill()}
   c.strokeStyle='#a29e92';c.lineWidth=.6;c.stroke()
  }
  for(let i=0;i<16;i++){c.rotate(PI/8);road(c,[[0,4.1],[0,16]],.38,'#b7b2a8')}
  c.restore()
 }
 c.restore()
}
// The actual panels follow diagonal runs across a curved double skin.
// An analytic joint pattern keeps the individual rivet and seam details
// sharp at walking distance without separate meshes for thousands of panels.
function bronzeCurtain(g){
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.425,metalness:.455,envMapIntensity:.58});
 mat.name='长安 · 斜缝古铜幕墙';mat.customProgramCacheKey=()=>'invengo-bronze-v1';
 mat.onBeforeCompile=sh=>{
  sh.uniforms.lateSun=night;sh.uniforms.giltSnow=snowAmount;
  sh.vertexShader='varying vec2 course;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncourse=uv;');
  sh.fragmentShader=`
   uniform float lateSun,giltSnow;
   varying vec2 course;
   float ingot(vec2 p){vec3 q=fract(p.xyx*vec3(.1037,.1031,.0973));q+=dot(q,q.zyx+31.19);return fract((q.x+q.y)*q.z);}
   float bronzeLine(float u,float radius){
    float a=fwidth(u)+.0001;
    return (1.-smoothstep(max(0.,radius-.51*a),radius+.64*a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.21,.62,a));
   }
  `+sh.fragmentShader;
  sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float h=course.y;
   float run=course.x*6.283185307;
   float spiral=course.x-.049*h-.019*h*h;
   vec2 tileUV=vec2(spiral*112.,h*12.);
   float seam=max(bronzeLine(tileUV.x,.0052),bronzeLine(tileUV.y,.0097));
   float dust=ingot(floor(tileUV));
   float rail=bronzeLine(spiral*32.,.009);
   float bevel=bronzeLine(spiral*32.-.014,.004);
   float bounce=.185+.211*cos(run*2.+1.18)+.052*cos(run*9.-1.12);
   float oi=1.-smoothstep(.19,.56,fwidth(tileUV.x));
   float vents=bronzeLine(tileUV.x*31.,.17)*bronzeLine(tileUV.y*15.,.169)*oi;
   float row=smoothstep(.0,.083,fract(tileUV.y))*(1.-smoothstep(.88,1.,fract(tileUV.y)));
   vec3 copper=mix(vec3(.358,.174,.064),vec3(.681,.409,.169),clamp(.14+h*.547+bounce,0.,1.));
   vec3 body=copper*(.948+.096*dust)*(1.-seam*.67)*(1.-.543*vents)*(.968+.032*row);
   diffuseColor.rgb=mix(body,vec3(.953,.755,.408),rail*.72);
   diffuseColor.rgb*=1.-.49*bevel;
  `).replace('#include <opaque_fragment>',`
   float warmth=smoothstep(.01,.22,h)*(1.-smoothstep(.77,1.12,h));
   float foot=exp(-h*11.)*(.53+.47*cos(run*24.));
   vec3 brass=vec3(1.,.564,.208);
   vec3 daylight=outgoingLight*(.752+.201*smoothstep(.15,.93,h))+diffuseColor.rgb*(.193+max(0.,bounce)*.228);
   outgoingLight=mix(daylight,outgoingLight+diffuseColor.rgb*(.14+.61*warmth+foot*1.161)+brass*rail*.293,lateSun);
   outgoingLight+=brass*rail*.159;
   outgoingLight=mix(outgoingLight,vec3(.461,.559,.681),smoothstep(.982,1.,h)*giltSnow);
   #include <opaque_fragment>
  `)
 };
 const mesh=g.build(mat,false,true);
 mesh.userData.ids=g.ids;targets.push(mesh)
}
function bowlRoof(s){
 // Radial standing seams and inspection bands around the twin rings of glazing.
 const roof=(r,a,delta=0)=>{
  let h=r>44?lerp(21.86,22.16,(55.34-r)/11.34):r>26?lerp(22.16,22.9,(44-r)/18):r>13.5?lerp(22.9,23.35,(26-r)/12.5):lerp(23.35,23.6,(13.5-r)/9.5);
  return s.v(r*Math.sin(a),h+delta,r*Math.cos(a))
 };
 let n=224;
 for(let j=0;j<n;j++){
  let a=j*tau/n,b=a+tau/n,c=a+.0011;
  for(let [r,t]of [[55.34,44],[44,26]]){
   s.tops.quad(roof(r,a,.03),roof(t,a,.03),roof(t,c,.031),roof(r,c,.031),0xa6adb5,1,1,s.i)
  }
  for(let [r,h] of [[44,.082],[27,.063],[7.21,.11]]){
   s.tops.quad(roof(r,a,h),roof(r,b,h),roof(r+.286,b,h),roof(r+.286,a,h),r===44?0x868987:0xbabeaf,1,1,s.i)
  }
 }
 for(let j=0;j<32;j++){
  let a=tau*j/32;
  s.box(Math.sin(a)*53.874,21.997,Math.cos(a)*53.874,.423,.291,.857,j%2?0xe2e4e3:0xd6dbda,-a);
  if(j%2===0){
   const c=Math.cos(a),d=Math.sin(a);
   s.box(c*6.336,23.707,d*6.336,4.516,.166,.094,0xb4b8b4,a)
  }
 }
}
function bowlEntry(g,low){
 const white=0xf3f1eb,metal=0x777977,steel=0x8e9896,ink=0x3b4e55;
 for(let i of [-1,1]){
  g.box(i*16.22,5.634,51.14,1.603,.774,17.972,white);
  for(let j=0;j<3;j++){
   const x=(7.46+j*5.23)*i,z0=Math.sqrt(44.57**2-x*x);
   g.box(x,7.52,z0,4.901,2.941,.427,metal,-Math.asin(x/44.57));
   for(let p=-4;p<=4;p++){
    const u=x+p*.492;
    g.box(u,7.495,Math.sqrt(44.904**2-u*u),.464,2.961,.151,p%3===2?0xd1d1c7:0xc2c3ba,-Math.asin(u/44.904))
   }
  }
  // Slender handrails, continuous on all three flights.
  for(let x of [3.782,9.52,13.98]){
   let u=i*x;
   for(let j=0;j<32;j+=3){
    let h=lerp(6,low,j/32),l=60.7+j*.48;
    g.post(u,h+.489,l,.041,.988,metal);
    g.post(u,h+.058,l,.093,.109,0x595f5e)
   }
   for(let y of [.329,.654,.968]){
    let v=lerp(6,low,31/32);
    brace(g,[u,6+y,60.7],[u,v+y,75.58],y>.86?.057:.029,steel,7);
    if(y>.86){
     g.box(u,6+y,60.245,.091,.082,.994,steel);
     g.box(u,v+y,75.971,.091,.082,.896,steel)
    }
   }
  }
  g.box(i*3.412,7.421,44.587,.223,2.818,.491,white);
  for(let j=0;j<3;j++){
   const x=i*(.624+j*1.077);
   g.box(x,7.343,44.217,1.064,2.692,.143,0x466377);
   g.box(x+i*.503,7.352,44.333,.068,2.636,.173,0x9da4a2);
   g.box(x-i*.303,7.254,44.402,.046,.621,.066,white);
   g.box(x,6.232,44.317,1.064,.235,.052,metal)
  }
  for(let z of [47,51,55,59])g.box(i*8.16,6.067,z,15.83,.028,.061,0x88867b);
  g.box(i*14.526,6.513,52.433,.625,1.09,14.111,0xe6e1d1);
  for(let j=0;j<7;j++){
   g.box(i*14.536,7.071,46.411+2*j,.675,.053,1.963,0xbebbb2);
   g.box(i*14.129,6.503,46.541+2*j,.073,.246,.314,ink)
  }
 }
 g.box(0,8.802,44.723,7.11,.247,1.323,white);
 g.box(0,8.619,45.181,6.733,.082,.253,0xf6e6c0);
 g.box(0,6.049,47,6.942,.057,2.735,0x8c8982)
}
function bowl(s){
 const r=t=>43.6+11.4*(1-(1-t)**1.63),panels=new Batch(),n=128;
 s.mass(s.ring(0,0,44,96),-2,11.35,3,0xaec6cf,0xbfc4bf,2);
 s.band(0,0,44,53.3,4.25,5.35,pearl,96);
 s.band(0,0,53.3,53.3,5.35,5.9,stone,96);
 s.band(0,0,53.3,44,5.9,5.9,pearl,96);
 for(let i=0;i<72;i++){
  const a=i*tau/72;
  s.post(44.15*Math.sin(a),2.16,44.15*Math.cos(a),.19,4.7,0x998267);
  if(i%4===0)s.post(49*Math.sin(a),2.34,49*Math.cos(a),.37,5.4,stone)
 }
 for(let i=0;i<5;i++)recordPrism(s,s.ring(0,0,r((i+1)/5),64),9.1+2.46*i,11.56+2.46*i);
 recordPrism(s,s.ring(0,0,55.2,64),21.4,22.5);
 recordPrism(s,s.ring(0,0,32.5,48),22,23.7);
 const v=(i,j)=>s.v(r(j/16)*Math.sin(tau*i/n),9.1+12.3*j/16,r(j/16)*Math.cos(tau*i/n));
 for(let i=0;i<n;i++)for(let j=0;j<16;j++){
  const u=i/n,v0=j/16,x=(i+1)/n,w=(j+1)/16;
  panels.tri(v(i,j),v(i+1,j),v(i+1,j+1),0xffffff,[u,v0,x,v0,x,w],s.i);
  panels.tri(v(i,j),v(i+1,j+1),v(i,j+1),0xffffff,[u,v0,x,w,u,w],s.i)
 }
 bronzeCurtain(panels);
 s.band(0,0,55,55.34,21.4,21.55,0x726c65,128);
 s.band(0,0,55.34,55.34,21.55,21.86,pearl,128);
 const white=0xf7f5f0;
 for(let [r1,r2,y1,y2] of [[55.34,44,21.86,22.16],[44,26,22.16,22.9],[26,13.5,22.9,23.35],[13.5,4,23.35,23.6]]){
  s.band(0,0,r1,r2,y1,y2,white,128);
  s.band(0,0,r1,r1-.32,y1+.04,y1+.065,0xa8aba9,128)
 }
 s.cap(s.ring(0,0,4,48),23.6,0xc6cdcf);
 bowlRoof(s);sportsLink(s);XidianMuseum.outside(s);
 for(let [rad,y] of [[26,23.171],[14.41,23.581]]){
  let point=(i,r,h)=>s.v(r*Math.cos(i*tau/144),h,r*Math.sin(i*tau/144));
  for(let i=0;i<144;i++){
   if((rad>20?i%12:i%16)===0)continue;
   let inner=rad-(rad>20?3.24:3.386),a=point(i,rad,y),b=point(i+1,rad,y),c=point(i+1,inner,y+.07),d=point(i,inner,y+.07);
   s.tops.quad(a,b,c,d,i%2?0x466073:0x516e7d,1,1,s.i);
   s.tops.quad(a,b,point(i+1,rad,y-.21),point(i,rad,y-.21),iron,1,1,s.i)
  }
 }
 for(let [x,z] of arenaEntries){
  const turn=Math.atan2(-x,z),g=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle+turn);
  g.box(0,2,52,32,7.8,16,0xcac5b8);
  g.box(0,5.96,53,33,.2,15,pearl);
  const low=g.stairs(0,60.7,28,6,32,.48,16.9);
  bowlEntry(g,low);
  for(let i=-3;i<=3;i++){
   let x=i*3.45,z=Math.sqrt(44.1**2-x*x);
   g.box(x,7.35,z,3.35,2.62,.34,0x284357,-Math.asin(x/43.7));
   g.post(x,7.35,z+.28,.055,2.62,0xc4cccb)
  }
  for(let i of [-1,1]){
   g.box(15*i,6.46,53.2,1.16,1.2,15,stone);
   for(let j=0;j<32;j++){
    let h=lerp(6.9,low+.9,j/32);g.box(i*15,(h+low-1.2)/2,60.7+j*.48,2,h-low+1.2,.49,0xded7c6)
   }
  }
  bowlMark(g)
 }
 bowlMark(setAxis(s,0,0,-PI/2-.074));
 function bowlMark(g){
  const map=campusSheet('invengo',()=>{
   const c=canvas(1792,366);
   c.font='bold 177px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';
   c.fillStyle='#faf7ef';c.shadowColor='#38251c';c.shadowBlur=9;c.shadowOffsetY=6;
   for(let [i,ch] of [...'远望谷体育馆'].entries())c.fillText(ch,192+i*282,128,199);
   c.font='bold 63px Arial,sans-serif';
   for(let [i,ch] of [...'INVENGO GYMNASIUM'].entries())c.fillText(ch,896+(i-8)*93,286,88);
   return texture(c)
  });
  let geo=new T.PlaneGeometry(1,1,42,13),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
   const h=18.487+p.getY(i)*4.49,a=.481*p.getX(i),d=r((h-9.1)/12.3)+.18;
   p.setXYZ(i,...g.v(Math.sin(a)*d,h,Math.cos(a)*d))
  }
  geo.computeVertexNormals();
  mesh(geo,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),false,false)
 }
}
function trainingHall(s){
 const buff=0xc7a17d,straw=0xd9b794,deep=0x344957,pewter=0x707e83;
 s.block(0,0,89.4,37.4,-2,14.55,3,0x93b1c0,0xe3e4df,2);
 for(let i=-4;i<=4;i++){
  const x=i*9.6;
  s.box(x,12.84,0,3.3,.49,27,0x415d72);
  for(let j=-3;j<=3;j++)s.box(x,13.13,j*4,3.5,.1,.128,pearl);
  for(let j of [-1,1])s.box(x+j*1.69,13.073,0,.139,.154,27.337,0xbfc3c1)
 }
 for(let side of [-1,1]){
  s.box(0,12.54,18.8*side,91,.77,1.1,pearl);
  for(let j=0;j<3;j++){
   const a=side*(18.826+j*.034);
   s.box(0,3.573+j*3.33,a,89.4,.177,.299,pewter);
   s.box(44.829*side,3.574+j*3.33,0,.293,.176,37.477,pewter)
  }
  for(let i=-11;i<=11;i++){
   let x=i*3.596;
   if(side<0&&Math.abs(x)<12.54)continue;
   s.box(x,6.04,19.11*side,3.046,13.162,1.262,i%2?buff:straw);
   s.box(x,6.04,19.784*side,2.792,13.101,.142,i%4?0xc79f79:0xcfa682);
   for(let j=0;j<4;j++)s.box(x,j*2.796+2.278,19.881*side,2.792,.047,.051,0x987557)
  }
  for(let j=-4;j<=4;j++){
   let z=3.123*j;
   s.box(45.007*side,6.074,z,1.223,13.1,2.487,buff);
   s.box(45.69*side,6.146,z,.147,13.079,2.354,j%3?straw:0xc29a76);
   for(let k=0;k<4;k++)s.box(45.762*side,k*2.798+2.258,z,.051,.052,2.376,0xa58667)
  }
  for(let a of [-1,1]){
   for(let j=0;j<3;j++)s.box(44.88*a,6.006,side*(15.176+j*1.677),.247,12.677,.127,deep);
   for(let j=0;j<9;j++)s.box(43.474*a,.545+1.322*j,18.915*side,3.244,.128,.361,deep)
  }
 }
 s.box(0,5.8,-22,35,.62,7,pearl);
 for(let i=-2;i<=2;i++)s.post(i*8,2.4,-24.6,.35,6.5,stone);
 s.box(0,9.22,-18.927,22.6,6.181,.202,0x445765);
 for(let i=-8;i<=8;i++){
  s.box(1.345*i,9.146,-19.165,.094,6.117,.337,0x879498);
  s.box(1.345*i,7.518,-19.365,.063,2.971,.123,0xabbab5)
 }
 s.box(0,9.035,-19.398,21.93,.252,.816,pearl)
}
function bowlOpen(x,z){
 return D.k==='xdu'&&((x-308.72)**2+(z-376.26)**2<1105||Math.abs(x-409.1)<60&&Math.abs(z-363.1)<60&&Math.hypot(x-409.1,z-363.1)<56.7)
}
// The Elevated pedestrian link joins the two halls above the service
// lane. Its white fascia continues the outer balcony of the main bowl.
function sportsLink(s){
 const t=setAxis(s,0,0,0),snow=0xeae9e2,grey=0x9a9d97;
 deckSlab(t,-17.223,66.42,15.94,40.941,5.889,1.055,snow);
 t.box(-17.223,4.882,66.42,14.946,.614,40.698,grey);
 for(let j of [-1,1]){
  const x=-17.223+j*7.811;
  t.box(x,6.335,66.42,.435,1.036,40.87,snow);
  t.box(x+j*.219,6.828,66.42,.106,.106,40.808,0xbfbaad);
  for(let k=0;k<=19;k++)t.box(x+j*.216,6.167,46.3+k*2.036,.031,1.359,.046,0xbabaaf);
  for(let u of [48.19,61.645,73.773,84.282])t.post(x-.91*j,1.889,u,.334,5.543,0xd5d2c8)
 }
}
function stoneFan(k,s,rs,bays){
 const g=k.areas;
 const at=(r,t,h)=>{
  let x=r*Math.sin(t),z=r*Math.cos(t),[u,v]=s.pt(x,z);
  return [[u,height(u,v)+h,v],x/5.76,-z/5.76]
 };
 function quad(a,b,c,d,col){
  g.tri(a[0],b[0],c[0],col,[...a.slice(1),...b.slice(1),...c.slice(1)]);
  g.tri(a[0],c[0],d[0],col,[...a.slice(1),...c.slice(1),...d.slice(1)])
 }
 const N=bays*5;
 let r0=0;
 for(let [r,color]of rs){
  let rings=Math.max(1,Math.ceil((r-r0)/1.859));
  for(let u=0;u<rings;u++){
   const a=lerp(r0,r,u/rings),b=lerp(r0,r,(u+1)/rings);
   for(let j=0;j<N;j++){
    const t=tau*j/N,p=tau*(j+1)/N;
    const span=Math.min((p-t)*.613,.146/Math.max(1,a));
    let seam=!(j%5)&&a>3.19&&r<27.991;
    const fill=seam&&r<25.8?0x939599:color;
    const atR=(v,q)=>at(v,q,.153);
    let r1=atR(a,t),r2=atR(a,p),r3=atR(b,t),r4=atR(b,p);
    if(seam){
     const A=atR(a,t+span),B=atR(b,t+span);
     quad(r1,r3,B,A,fill);r1=A;r3=B
    }
    quad(r1,r3,r4,r2,color)
   }
  }
  r0=r
 }
 stoneAprons.push([s.x,s.z,s.angle,0,0,r0*1.867,r0*1.867])
}
function invengoCourt(k){
 const b=k.site(409.1,363.1,.48),wine=0xb35546,slate=0x9c9da2;
 XidianMuseum.pavement(k,b);
 for(let [X,Z]of arenaEntries){
  const arch=k.siteAt(b,0,0,Math.atan2(-X,Z)),v=Math.hypot(X,Z);
  const s=k.siteAt(arch,0,v);
  if(X<0){
   // The ceremonial apron has a dark medallion, sixteen radial inlays,
   // three bands of pale granite and a burnt-red outer walking track.
   stoneFan(k,s,[[1.387,0x868783],[1.635,0xb4b9b2],[2.744,0x747779],[3.22,0x9ea3a2],[3.513,0x707676],
    [9.592,0xd8d6d4],[9.736,slate],[14.793,0xd7d8d5],[14.983,slate],[20.535,0xdcdad8],[20.85,slate],
    [24.262,0xd7d8d9],[24.568,slate],[27.574,0xd0cfcf],[27.877,slate],[30.275,wine],[30.498,0xc4bdb3]],16);
   for(let j=0;j<16;j++){
    let t=j*tau/16;
    let [u,z]=[Math.sin(t),Math.cos(t)];
    // Four openings line up with the stair, footpaths and road.
    if(j%4===0||j===7||j===9||j===11||j===13||j===15)continue;
    let a=k.siteAt(s,u*28.007,z*28.007,-t);
    a.post(0,.398,0,.115,.694,0x616666);
    a.post(0,.744,0,.126,.099,0xd5c7a5);
    a.post(0,.816,0,.133,.055,0x65645e)
   }
   for(let side of [-1,1]){
    const u=side*18.38;
    k.pavement(arch,u,67.92,4.497,15.911,0xc8c7bd,.067);
    for(let z of [61,67,73]){
     k.garden.bed(arch,u,z,2.558,4.914,.653,'hedge',0x6e8d4b);
     k.garden.bed(arch,u,z,.81,3.258,.452,'bloom',side<0?[0xf3bb54,0xff8058]:[0xaf2e3b,0xe65b68],.427)
    }
   }
   k.pavement(arch,0,75.991,31.832,3.022,0xdbd5c9,.062);
   for(let j of [-1,1]){
    k.lamp(s,j*23.269,-23.24,5.9);
    k.lamp(s,j*27.453,18.24,5.9)
   }
  }else{
   k.pavement(arch,0,78.329,31.961,5.178,0xe2dcd1,.079);
   for(let side of [-1,1]){
    for(let p of [13.432,16.67])k.lamp(arch,p*side,80.79,4.51);
    k.bench(arch,20.66*side,91.51,-side*PI/2,0x83503b,3.442)
   }
  }
 }
 // Coffee-coloured walk with planting along the high sports hall.
 const t=k.site(348.8,450.3,.481);
 for(let side of [-1,1]){
  let u=side*46.749;
  k.pavement(t,u,0,2.576,41.188,0xc2bfb2,.091);
  for(let z of [-14.341,-7.549,7.51,14.311]){
   k.planter(t,u+2.69*side,z,1.962,5.743,.29);
   k.garden.bed(t,u+2.69*side,z,1.741,5.5,.682,'hedge',0x648844,.141);
   k.garden.bed(t,u+2.69*side,z,1.084,3.985,.39,'bloom',[0xf0ba4e,0xe66d55],.693)
  }
 }
}
