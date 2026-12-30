'use strict';
// Nanyang Lake drains over a six metre rock drop into the garden wetlands.
// The lookout is a separate, continuous walking surface above the water.
const NanyangCascade=(()=>{
 const X=220.52,Z=527.01,angle=.307,ca=Math.cos(angle),sa=Math.sin(angle);
 const decks=new WeakSet(),pool=-.2,lip=5.8;
 const local=(x,z)=>[(x-X)*ca+(z-Z)*sa,(z-Z)*ca-(x-X)*sa];
 const has=p=>decks.has(p);
 function prepare(d){
  const delta=2*d.r/(d.g-1);
  function set(x,z,y){d.ht[Math.round((z+d.r)/delta)*d.g+Math.round((x+d.r)/delta)]=Math.round(y*10)}
  // The coarse DEM previously ran as a continuous slope through the waterfall.
  for(let [x,z,y]of [[200,530,2.53],[200,540,.5],[210,520,5.2],[210,530,.04],[210,540,-.51],[210,550,-.43],
   [220,520,5.48],[220,530,-.93],[220,540,-.74],[220,550,-.43],[230,520,5.25],[230,530,1.35],[230,540,.43],[230,550,.71]])set(x,z,y);
  for(let [kind,,p,flag]of d.roads)if(kind==='walk'&&flag===1&&p.some(([x,z])=>Math.hypot(x-245.1,z-528.3)<.45))decks.add(p)
 }
 function level(x,z,h){
  if(x<200||x>239||z<512||z>560)return h;
  const [u,v]=local(x,z);
  if(v<-.1&&v>-12&&Math.abs(u)<13)return lerp(h,lip-.093,clamp(Math.min((13-Math.abs(u))/6,(12+v)/6),0,1));
  if(v<-.1||v>30)return h;
  return lerp(h,Math.max(h,pool),clamp((24-v)/8,0,1))
 }
 function boulders(s){
  const b=new Batch(),plants=[],ferns=[],rushes=[],trees={};
  function stone(x,y,z,w,h,d,wet=.4){
   let seed=rand(),slant=(rand()-.5)*.47,p=[],n=9;
   const v=lerp(1,.53,wet)*(.93+rand()*.37);
   let shade=pick([0x78654e,0x8d7b69,0x776b59,0x80705e,0x645d50,0x949179]);
   let rim=Array.from({length:n},(_,k)=>{
    let a=(k+.5+rand()*.68)*tau/n+seed;
    return [Math.sin(a)*(.9+.3*rand()),Math.cos(a)*(.86+.22*rand())]
   });
   for(let [idx,[f,t]]of [[.552,-.57],[.948,-.349],[1,.233],[.758,.465],[.24,.51]].entries()){
    let q=rim.map(([a,c])=>s.v(x+w*(a*f+slant*t+(rand()-.5)*.065),y+h*(t+(rand()-.5)*.114+slant*c*.29),z+d*(c*f+(rand()-.5)*.097)));
    const col=new T.Color(shade).multiplyScalar(v*(.56+idx*.151));
    for(let j=0;j<n&&p.length;j++){
     let k=(j+1)%n;
     const clr=col.clone().multiplyScalar(.864+.249*rand());
     b.quad(p[j],p[k],q[k],q[j],clr,w*.39,h*.24)
    }
    p=q
   }
   for(let j=1;j<n-1;j++)b.tri(p[0],p[j],p[j+1],shade)
  }
  function plant(x,y,z,r=1,tall=false){
   let [u,v]=s.pt(x,z);
   // Low fern verge beside the waterfall lookout.
   if(x>1&&z>1&&z<8.9&&Math.abs(x-.834*z)<3.42)r*=.318;
   if(!tall)plants.push([u,y-.051,v,r,.814*r,r*.87,pick([0x3f6726,0x456e38,0x3d5c30,0x436032,0x5a783a]),rand()*tau]);
   for(let i=0;i<(tall?3:5);i++){
    let a=rand()*tau,o=r*rand()*.73;
    (tall?rushes:ferns).push([u+Math.cos(a)*o,y+(tall?-.165:r*.313),v+Math.sin(a)*o,r*.69,r*(.61+rand()*.97),r*.77,pick(tall?[0x8f9847,0x758235,0x90a750,0x558746]:[0x568738,0x85a747,0x789a40,0x4f8436,0x497834]),a])
   }
  }
  for(let side of [-1,1]){
   for(let k=0;k<11;k++){
    let z=-2.3+k*.966,x=side*(3.03+rand()*.78),y=clamp(5.872-z*1.054,.2,6.23)+rand()*.818;
    let level=height(...s.pt(x,z));
    for(let i=0;i<3;i++){
     let u=x+side*i*1.633,m=lerp(y,height(...s.pt(u,z)),i*.146)+(.5+rand());
     stone(u,(m+level)/2-.31,z,1.49,Math.max(1.29,m-level+1),1.32,.03+rand()*.26);
     plant(u,m-.41,z,1.03+rand()*.907);
     if(i<2&&k>3){plant(u-side*.42,m-1.67,z+1.16,1.237);plant(u,Math.max(pool,m-2.71),z+1.32,1.3,true)}
    }
   }
   for(let j=0;j<55;j++){
    let x=side*(3.9+rand()*6.6),z=(rand()-.02)*17.14;
    let y=height(...s.pt(x,z));
    if(z>5&&Math.abs(x)>5.2&&y>-.13)plant(x,y,z,.72+rand()*.68);
    if(z>7.4&&Math.abs(x)<6.67)plant(x,Math.max(y,pool)-.11,z,.594+rand()*.731,true)
   }
   for(let k=0;k<4;k++){
    let x=side*(9.29+rand()*2.79),z=-1.72+rand()*11.853;
    if(side===1&&z>3)continue;
    let [u,v]=s.pt(x,z),y=height(u,v);
    Planting.add(trees,u,y,v,null,1,86+rand()*34,9+rand()*5,4.41,rand()*tau)
   }
  }
  // Recessed core leaves a wet, dark face behind the individual boulders.
  for(let [z,y,w,d] of [[-1.741,5.69,9.7,4.11],[.531,3.41,7.19,1.693],[1.632,2.417,7.05,1.38],[2.431,1.024,7.31,1.12],[3.278,.31,6.76,.94]]){
   for(let j=0;j<6;j++){
    let x=(j-2.5)*w/6,r=rand();
    stone(x,y-.881+r*.121,z,w*.147,1.934,d*.63,.87);
    if(y>2)stone(x,y-2.978,z,w*.174,3.271,d*.692,.74);
    if(j%2)stone(x-.57,y-.225,z+.06,w*.108,.663,d*.53,1)
   }
  }
  for(let j=0;j<69;j++){
   let x=(rand()<.5?-1:1)*(2.62+rand()*1.674),z=rand()*2.8;
   stone(x,z<1?4.767+rand()*.367:z<2?2.978+rand()*.166:1.489+rand()*.423,z+.3,.214+rand()*.526,.5+rand()*1.225,.33+rand()*.32,.66)
  }
  // A continuous stone weir closes the gaps under the lip of the pool.
  const plug=Nantah.facade(s);
  plug(0,3.446,-1.294,9.334,4.148,1.351,0x574e44);
  for(let x of [-2.92,-1.19,.42,2.3])stone(x,5.832,-.64,.73,.87+rand()*.75,1.05,.51);
  for(let i=0;i<30;i++){
   let a=rand()*tau,x=Math.cos(a)*3.296,z=4.07+Math.sin(a)*1.672;
   stone(x,-.167,z,.451,.51*rand()+.162,.326,1)
  }
  let c=canvas(512);
  c.fillStyle='#e8e4dc';c.fillRect(0,0,512,512);
  for(let j=0;j<6;j++){
   let n=1<<j;
   c.fillStyle='rgba(41,31,28,'+(.044+.01*j)+')';
   for(let i=0;i<n*n*.5+6;i++){
    c.beginPath();c.ellipse(rand()*512,rand()*512,127/n,172/n,rand()*2,0,tau);c.fill()
   }
  }
  let pix=c.getImageData(0,0,512,512);
  for(let i=0;i<pix.data.length;i+=4){
   let f=(rand()-.5)*87;
   for(let k=0;k<3;k++)pix.data[i+k]+=f
  }
  c.putImageData(pix,0,0);
  Nantah.commit(b,c);
  Planting.bind(trees);
  Understory.row(plants,{max:310,span:132,cast:true});
  function blades(rows,tall){
   let pos=[],tone=[];
   for(let j=0;j<21;j++){
    let a=j*2.4,c=Math.cos(a),r=Math.sin(a),h=.41+rand()*.81,l=tall?.413*rand():.522+.691*rand(),w=tall?.026:.075;
    const pt=(k,u=0)=>[l*c*k-u*r,h*(tall?1.18*k:(1.71*k-1.311*k*k)),l*r*k+c*u];
    for(let i=0;i<3;i++){
     let t=i/3,m=t+1/3;
     pos.push(...pt(t,w),...pt(t,-w),...pt(m,-w*(1-m)),...pt(t,w),...pt(m,-w*(1-m)),...pt(m,w*(1-m)));
     for(let j of [t,t,m,t,m,m])tone.push(.48+j*.86,.55+j*.663,.46+.5*j)
    }
   }
   let g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(tone,3));
   g.computeVertexNormals();
   tileRows(rows,g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),{max:134,cast:false,span:86,type:'hedge'})
  }
  blades(ferns,false);blades(rushes,true)
 }
 function flow(s){
  const p=[],uv=[],params=[],foam=[],spray=[];
  let id=0;
  // Overlapping free-fall sheets, narrowing at the lip and fanning out at impact.
  function spill(x,y,z,to,h,d,w,r,amp){
   let salt=id++*.172;
   function v(i,k){
    let t=i/12,q=k/6-.5;
    p.push(...s.v(lerp(x,to,t)+q*w*(.714+t*t*.934)+Math.sin(t*6+salt*77)*.064,y+(h-y)*(.032*t+.968*t*t)+.078*Math.cos(q*7+salt*41),
     z+(d-z)*t+.09*Math.sin(q*6+salt*14)-.084*q*q));
    uv.push(k/6,t);params.push(salt,r,amp)
   }
   for(let i=0;i<12;i++)for(let k=0;k<6;k++){
    v(i,k);v(i,k+1);v(i+1,k+1);v(i,k);v(i+1,k+1);v(i+1,k)
   }
   for(let i=0;i<(h<0?96:22);i++){
    let a=rand()*tau,m=rand();
    foam.push(...s.v(to+w*(rand()-.5),h+.181,d));
    spray.push(Math.cos(a)*m,Math.sin(a)*m,.15+rand()*.44,rand())
   }
  }
  for(let [x,m,w]of [[-2.09,-1.821,.48],[-1.78,-1.425,.44],[-.388,-.214,.725],[.13,.363,.41],[1.318,1.06,.826],[2.06,1.959,.365]]){
   spill(x,5.85,-.055,m,3.29,1.68,w,1.11,.845);
   spill(x+.09,5.79,.241,m+.084,3.529,1.79,w*.613,1.27,.679);
   spill(m,3.751,1.496,m*.842,2.13,2.695,w*1.22,1.12,.86)
  }
  for(let [x,m,w]of [[-1.65,-2.31,.662],[-1.056,-.767,.447],[-.27,-.21,.859],[.447,.516,.594],[1.012,1.3,.415],[1.605,2.404,.363]]){
   spill(x,2.611,2.391,m,pool-.083,4.72,w,1.23,.83);
   spill(x+.037,2.63,2.177,m+.145,pool-.081,4.409,w*.853,1.362,.816)
  }
  spill(-.3,1.128,2.924,-1.006,pool-.087,5.11,.87,1.12,.73);
  spill(.151,1.008,3.334,.81,pool-.09,5.213,.857,.967,.84);
  let geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('param',new T.Float32BufferAttribute(params,3));
  const uniforms={t:phase,dark:night};
  let m=new T.ShaderMaterial({uniforms,transparent:true,side:T.DoubleSide,depthWrite:false,
   vertexShader:`
    varying vec2 st;attribute vec3 param;varying vec3 zeta;uniform float t;
    void main(){
     st=uv;zeta=param;
     vec3 p=position;
     p.x+=.025*sin(t*4.+param.x*38.+uv.y*7.);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`
    varying vec2 st;varying vec3 zeta;uniform float t,dark;
    float hash(vec2 p){
     vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);
     return fract((a.x+a.y)*a.z);
    }
    float field(vec2 p){
     vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
    }
    void main(){
     float u=st.x+.023*sin(12.*st.y+6.1*t+zeta.x*17.);
     float edge=smoothstep(.0,.24,min(u,1.-u));
     vec2 p=vec2(u+zeta.x*34.,st.y-t*zeta.y);
     float ribbons=field(p*vec2(15.,4.))*.58+field(p*vec2(43.,15.))*.24+field(p*vec2(75.,61.))*.18;
     float froth=smoothstep(.74,.995,st.y)*.48+.134*(1.-st.y);
     vec3 col=mix(vec3(.337,.519,.61),vec3(.996,1.083,1.161),ribbons+froth);
     float alpha=edge*max(.015,1.205*ribbons-.238+froth*.50);
     gl_FragColor=vec4(col*mix(vec3(1.),vec3(.302,.591,.647),dark),min(.92,alpha*zeta.z));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  });
  m.forceSinglePass=true;
  const sheet=mesh(geo,m,false,false);sheet.renderOrder=1;sheet.userData.waterFade=-1;sheet.userData.rippleReach=103;
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(foam,3));g.setAttribute('scatter',new T.Float32BufferAttribute(spray,4));
  g.computeBoundingSphere();g.boundingSphere.radius+=1.1;
  const points=new T.Points(g,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,vertexShader:`
    uniform float t;
    attribute vec4 scatter;varying float alpha;
    void main(){
     float q=fract(t*(.8+scatter.z)+scatter.w);
     vec3 p=position;
     p.xz+=scatter.xy*q*.92;p.y+=4.*scatter.z*q*(1.-q)-.257*q*q;
     vec4 v=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*v;
     gl_PointSize=clamp((16.+scatter.z*35.)*projectionMatrix[1][1]/max(1.,-v.z),1.,30.);
     alpha=.481*(1.-q);
    }`,fragmentShader:`
    uniform float dark;varying float alpha;
    void main(){
     float d=distance(gl_PointCoord,vec2(.5));
     gl_FragColor=vec4(vec3(.76,.85,.94)*(1.-.54*dark),alpha*(1.-smoothstep(.08,.5,d)));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}));
  points.renderOrder=2;points.userData.waterFade=-1;points.userData.rippleReach=62;world.add(points)
 }
 function lookout(s){
  // The three mapped spurs meet on a common landing. Override the legacy short hump on each spur.
  let f=s.f,slab=new Batch(),rails=new Batch(),posts=0x919a94;
  function strip(a,b,w,h,color){
   let [x,y,z]=a,[u,v,t]=b,len=Math.hypot(u-x,t-z);
   let dx=(z-t)*w/len*.5,dz=(u-x)*w/len*.5;
   let p=[[x+dx,y,z+dz],[u+dx,v,t+dz],[u-dx,v,t-dz],[x-dx,y,z-dz]];
   let q=p.map(([x,y,z])=>[x,y-h,z]);
   slab.quad(...p,color);
   for(let j=0;j<4;j++){
    let k=(j+1)%4;
    slab.quad(p[j],p[k],q[k],q[j],color)
   }
   slab.quad(...q,color)
  }
  function pole(p,y,h,r,col){f.post(p[0],y+h*.5,p[1],r,h,col)}
  for(let [,,points]of D.roads){
   if(!decks.has(points))continue;
   let route=segments(points),len=route.length;
   let lookout=points.at(-1)[0]<226,main=points.length>5;
   const h0=5.735;
   function pt(q,offset=0,dy=0){
    let [x,z]=route.at(q,offset),h=lookout?h0:main?lerp(height(...points[0])+.06,h0,clamp(q/(len-3),0,1)):lerp(h0,height(...points.at(-1))+.056,clamp((q-1)/(len-1),0,1));
    return [x,h+dy,z]
   }
   const axis=new Site({x:0,z:0,h:0,y:0},-1,null,null,f,0);
   LakeWalk.edge(axis,(k,d,h)=>pt(k*len,d*1.213,h),len);
   let n=Math.ceil(len/.231),step=len/n;
   for(let i=0;i<n;i++){
    let q=step*i,r=q+step;
    strip(pt(q),pt(r-.011),2.914,.139,[0x7f5b45,0x936e54,0x795640,0x805d45,0x866248][i%5]);
    if((q>1.5||main)&&(r<len-1.43||lookout||!main))for(let t of [-1,1]){
     let a=pt(q,t*1.383);
     pole([a[0],a[2]],a[1],1.052,.0224,posts)
    }
   }
   let div=Math.ceil(len/2.524),l=len/div;
   for(let i=0;i<div;i++){
    let q=i*l,r=q+l,a=pt(q),b=pt(r);
    strip(pt(q,0,-.139),pt(r,0,-.139),2.947,.381,0x6b7573);
    const p=[pt(q,1.538),pt(q,-1.538),pt(r,-1.538),pt(r,1.538)].map(([x,y,z])=>[x,z]);
    const rise=(x,z)=>lerp(a[1],b[1],clamp(((x-a[0])*(b[0]-a[0])+(z-a[2])*(b[2]-a[2]))/(l*l),0,1));
    addShape(p,-4,Math.max(a[1],b[1])+.018,rise);
    for(let t of [-1,1]){
     if((q>.1||main)&&(r<len-.1||!main)){
      let [x,y,z]=pt(q,t*1.382);
      pole([x,z],y,1.083,.038,posts);
      for(let k of [.175,1.124])strip(pt(q,t*1.382,k),pt(r,t*1.382,k),k===1.124?.115:.053,.066,k===1.124?0x545b58:posts)
     }
     if(i%3===1){
      let [x,y,z]=pt(q,t*.821),base=height(x,z)-.13;
      if(y>base+.45)pole([x,z],base,y-base-.126,.163,0xbbb6ac)
     }
    }
   }
   if(lookout){
    for(let k of [.175,1.124])strip(pt(len,1.397,k),pt(len,-1.397,k),.089,.068,posts);
    for(let i=0;i<15;i++){
     let [x,y,z]=pt(len,lerp(-1.37,1.37,i/14));
     pole([x,z],y,1.068,.025,posts)
    }
   }
  }
  slab.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 }
 function build(forms){
  const s=new Site({x:X,z:Z,h:0,y:0},-1,null,new Batch(),forms,angle);
  let old=seed;seed=530117;
  boulders(s);flow(s);
  const light=ArchitecturalLight;
  light.group();lookout(s);
  for(let d of [-1,1]){
   light.pool(s,1.993*d,.038,4.873,2.526,1.978,0x87c6c5,.393)
  }
  light.finish('Yunnan Garden · waterfall walk',.919);
  seed=old
 }
 return {prepare,build,has,level}
})();
