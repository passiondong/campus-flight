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
 // Join the last surveyed pond to the weir. The last four metres of
 // open water fall between the two mapped polygons. Use the lake's
 // actual two end points and the same material/reflection as the lake.
 function headwater(sheet,col){
  const d=new Site({x:X,z:Z,h:0,y:0},-1,null,null,null,angle);
  const A=[219.,level(219.,522.2,5.413),522.2],B=[224.9,level(224.9,524,5.413),524];
  let L=A,R=B;
  for(let [z,w,y] of [[-2.96,3.45,5.718],[-1.48,3.13,5.754],[-.359,2.916,5.797],[.099,2.718,5.774]]){
   const a=d.v(-w,y,z),b=d.v(w,y,z);
   sheet.quad(L,a,b,R,col);L=a;R=b
  }
 }
 // A low ribbon of river gravel shields the polygon edges, with an
 // intermittent dark toe at water level. Existing path heights are left
 // unchanged. Make stone chips part of the rock batch, not separate props.
 function shingle(b){
  const old=seed;seed=129665;
  for(const [side,points] of [
   [-1,[[217.2,531.4],[210.8,533.7],[209.3,534.7],[209.2,536],[210.5,536.8],[210.3,537.9],[208.6,538.2],[207.3,540.5],[208.8,543.5],[209.7,547],[208.4,549.6],[206,551.9],[205.7,554]]],
   [1,[[225,529.8],[225.4,534.1],[223.4,536.2],[226.1,539.4],[225.7,542.8],[221.4,547.8],[225.9,552.3],[227.1,556.2],[229.3,557.3]]]
  ]){
   const row=[];
   for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[x,z]=points[i],n=Math.ceil(Math.hypot(x-a,z-b)/.385);
    for(let k=0;k<n;k++)row.push([lerp(a,x,k/n),lerp(b,z,k/n)])
   }
   row.push(points.at(-1));
   let prev=null;
   for(let i=0;i<row.length;i++){
    const [x,z]=row[i],[a,b0]=row[Math.max(0,i-2)],[u,v]=row[Math.min(i+2,row.length-1)];
    const s=side/Math.hypot(u-a,v-b0),dx=(v-b0)*s,dz=(a-u)*s;
    const y=level(x,z,height(x,z)+.052);
    const width=.895+.163*Math.sin(i*.29)+rand()*.131;
    const edge=-.275-rand()*.139;
    const P=(r,h)=>[x+dx*r,h,z+dz*r];
    const at=(r,h)=>{const [x,,z]=P(r,h);return P(r,Math.max(height(x,z)+.071,y)+h)};
    const now=[P(edge,y-.572),at(edge,.062+rand()*.082),at(-.084,.172),at(width,.183),at(width+.128,.267),P(width+.238,y-.438)];
    if(prev){
     for(let n=0;n<5;n++){
      const shade=n===2?pick([0xd6ccbb,0xbfb4a2,0xd3c7b6]):n===1?0x978877:n===3?0x716457:0x50463c;
      b.quad(prev[n],prev[n+1],now[n+1],now[n],shade,.59,.413)
     }
     for(let n=0;n<6;n++){
      const f=.042+.862*rand(),r=lerp(-.079,width,f),m=at(r,lerp(.171,.192,f)),l=.041+.089*rand();
      m[0]+=dz*.291*(rand()-.5);m[2]+=dx*.27*(rand()-.5);
      const chip=(a,t,h)=>[m[0]+dx*a-dz*t,m[1]+h,m[2]+dz*a+dx*t];
      const A=chip(l,.57*l,-.015),B=chip(-l,.61*l,-.011),C=chip(-.371*l,-l,-.018),D=chip(l,-.411*l,-.023),q=chip(.13*l,0,.013+rand()*.032);
      const c=pick([0xede8e0,0xccbfa9,0xaaa199,0x91897d,0xbcb6af,0xd3c9c2]);
      for(let [a,b0]of [[A,B],[B,C],[C,D],[D,A]])b.tri(q,a,b0,c)
     }
    }
    prev=now
   }
  }
  seed=old
 }
 function boulders(s){
  const b=s.tops,plants=[],ferns=[],rushes=[],palms=courtNursery(s);
  shingle(b);
  function stone(x,y,z,w,h,d,wet=.4){
   let seed=rand(),slant=(rand()-.5)*.302,p=[],n=9;
   const v=lerp(1,.53,wet)*(.94+rand()*.294);
   let shade=pick(wet>.49?[0xa59076,0x9a8570,0x88745f,0xab9270,0x827162,0x938472]:
    [0xb7b0a4,0xb8b2b1,0xc5c0b6,0xb5b1ae,0xaaa6a1,0xbcbac2]);
   let rim=Array.from({length:n},(_,k)=>{
    let a=(k+.5+rand()*.68)*tau/n+seed;
    return [Math.sin(a)*(.9+.3*rand()),Math.cos(a)*(.86+.22*rand())]
   });
   for(let [idx,[f,t]]of [[.552,-.57],[.948,-.349],[1,.233],[.871,.427],[.532,.502]].entries()){
    let q=rim.map(([a,c])=>s.v(x+w*(a*f+slant*t+(rand()-.5)*.133),y+h*(t+(rand()-.5)*.085+slant*c*.26),z+d*(c*f+(rand()-.5)*.097)));
    const col=new T.Color(shade).multiplyScalar(v*(.482+idx*.173));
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
    const bank=side===1?.087:.039;
    for(let i=0;i<3;i++){
     let u=x+side*i*1.646,low=Math.min(level,height(...s.pt(u,z)));
     const m=lerp(y,height(...s.pt(u,z)),i*(.277+bank))+.138+rand()*.66;
     stone(u,(m+low)*.5-.521,z,1.352,Math.max(1.237,m-low+1.073),1.206,.046+rand()*.262);
     if(i>0&&k%3!==1)plant(u,m-.203,z,.639+rand()*.571);
     if(i===1&&k>3)plant(u-side*.42,m-1.143,z+1.16,.719)
    }
   }
   for(let j=0;j<55;j++){
    let x=side*(3.9+rand()*6.6),z=(rand()-.02)*17.14;
    let y=height(...s.pt(x,z));
    if(z>4&&Math.abs(x)>7.14&&y>-.13)plant(x,y-.163,z,.541+rand()*.491);
    if(z>7.4&&z<12.9&&Math.abs(x)<6.67)plant(x,Math.max(y,pool)-.11,z,.452+rand()*.521,true)
   }
   // Slender foliage fringes the boulders. Keep an opening next to the
   // showpiece and layer the taller thickets along the outer banks.
   const localSeed=seed;
   for(let j=0;j<26;j++){
    const x=side*(6.36+rand()*4.753),z=rand()*8.499-3.311;
    const y=height(...s.pt(x,z));
    plant(x,y-.061,z,1.07+rand()*.913)
   }
   for(let j=0;j<8;j++){
    const x=side*(3.976+rand()*2.434),z=rand()*2.8+7.6;
    plant(x,Math.max(pool,height(...s.pt(x,z)))-.034,z,.538+rand()*.494,true)
   }
   seed=localSeed;
   if(side<0)for(let k=0;k<4;k++){
    // Fan palms on the museum-side ridge leave the weir and lookout
    // in view. Root the lower palm where the grade clears the pool.
    const x=-8.53-k*1.919,z=k===3?6.343:-4.73+1.926*k;
    const y=height(...s.pt(x,z));
    palms.palm(x,y-.11,z,k===3?4.953:7.376+1.162*Math.cos(k*2.724),k===3?1.454:2.102,.394*Math.cos(2*k))
   }
  }
  // Recessed core leaves a wet, dark face behind the individual boulders.
  for(let [z,y,w,d] of [[-1.741,5.433,9.7,4.11],[.531,3.41,7.19,1.693],[1.632,2.417,7.05,1.38],[2.431,1.024,7.31,1.12],[3.278,.31,6.76,.94]]){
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
  // Match the stepped bedrock to the splash pools, then leave
  // projecting flanks exposed between groups of thin rivulets.
  const m=seed;seed=668120;
  for(let [x,y,z,w,h,d,wet]of [
   [-1.68,3.165,1.286,1.074,.821,.759,.849],[-.046,2.699,1.348,1.159,.973,.802,.866],
   [1.536,3.038,1.251,1.197,.934,.709,.804],[-1.57,1.57,2.391,1.095,.893,.899,.852],
   [.043,1.348,2.269,1.354,1.212,.873,.762],[1.692,1.606,2.342,1.378,1.075,.673,.87],
   [-.833,2.678,1.921,.527,1.394,.66,.775],[.816,2.371,2.05,.415,1.706,.675,.807],
   [-2.558,2.383,2.152,.658,2.31,.843,.653],[2.388,1.963,2.066,.453,2.934,.648,.717],
   [-.128,.561,3.219,.776,1.147,.88,.79],[1.812,.656,3.538,.476,1.038,.444,.737],
   [-3.017,5.123,-2.493,.778,1.362,1.72,.239],[3.313,5.396,-2.417,1.236,1.326,1.492,.113]
  ])stone(x,y,z,w,h,d,wet);
  for(let side of [-1,1])for(let k=0;k<7;k++){
   const z=1.228+k*.694;
   stone(side*(3.48+.866*rand()),4.427-k*.673,z,.817+rand()*.317,1.384+rand()*.423,.964,k<3?.074:.298)
  }
  seed=m;
  // A continuous stone weir closes the gaps under the lip of the pool.
  const plug=Nantah.facade(s);
  plug(0,3.446,-1.294,9.334,4.148,1.351,0x574e44);
  for(let x of [-2.82,-1.176,.573,2.437])stone(x,5.68,-.418,.516,.532+rand()*.52,.719,.396);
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
  palms.bind(217);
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
    p.push(...s.v(lerp(x,to,t)+q*w*(.764+t*t*.754)+Math.sin(t*6+salt*77)*.064,y+(h-y)*(.032*t+.968*t*t)+.078*Math.cos(q*7+salt*41),
     z+(d-z)*t+.09*Math.sin(q*6+salt*14)-.084*q*q));
    uv.push(k/6,t);params.push(salt,r,amp)
   }
   for(let i=0;i<12;i++)for(let k=0;k<6;k++){
    v(i,k);v(i,k+1);v(i+1,k+1);v(i,k);v(i+1,k+1);v(i+1,k)
   }
   for(let i=0;i<(h<0?96:22);i++){
    let a=rand()*tau,m=rand();
    foam.push(...s.v(to+w*(rand()-.5),h+.181,d));
    spray.push(Math.cos(a)*m,Math.sin(a)*m,.122+rand()*.349,rand())
   }
  }
  // Several channels share two shelves. Pair every take-off with the
  // strike point of the preceding fall. Recess both ends into the wet
  // stone so an oblique view through the spray never sees a cut edge.
  const channels=[
   [-2.09,-1.82,-1.68,-2.31,.517,3.64,2.012],
   [-1.622,-1.339,-1.195,-.93,.409,3.525,2.159],
   [-.536,-.263,-.391,-.43,.831,3.218,1.814],
   [.061,.446,.529,.427,.388,3.375,1.969],
   [1.015,1.074,1.26,1.475,.653,3.582,2.206],
   [1.968,1.86,1.792,2.213,.39,3.419,2.078]
  ];
  for(let [x,m,v,end,w,a,b]of channels){
   let u=1.485+.151*Math.cos(2.17*x),r=2.777+.161*Math.cos(v*4.935);
   spill(x,lip,-.159,m,a-.184,u,w,1.239,.959);
   spill(x-.094,lip-.072,-.023,m+.129,a-.032,u+.196,w*.617,1.372,.753);
   spill(m,a+.088,u-.19,v,b-.118,r,w*1.186,1.542,.895);
   spill(v,b+.052,r-.269,end,pool-.173,4.726,w*1.295,1.298,.86);
   spill(v+.072,b-.093,r-.142,end+.086,pool-.189,4.418,w*.854,1.436,.736)
  }
  spill(-.311,.958,3.46,-1.024,pool-.17,5.02,.776,1.83,.741);
  spill(.141,.857,3.67,.83,pool-.18,5.171,.78,1.57,.875);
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
     float travel=st.y-t*zeta.y;
     float u=st.x+.031*sin(8.*travel+zeta.x*17.)+.018*sin(21.*travel+st.x*4.);
     float edge=smoothstep(.0,.24,min(u,1.-u));
     vec2 p=vec2(u+zeta.x*34.,st.y-t*zeta.y);
     float ribbons=field(p*vec2(15.,4.))*.58+field(p*vec2(43.,15.))*.24+field(p*vec2(75.,61.))*.18;
     // Blur across the ledges with a ragged edge rather than a hard
     // horizontal seam. Wider, aerated water forms below each impact.
     float f=st.y+.211*(ribbons-.44);
     float froth=smoothstep(.665,.983,f)*.49+.173*(1.-st.y);
     float breakup=smoothstep(-.09,.109,f)*(1.-smoothstep(.807,1.056,f));
     vec3 col=mix(vec3(.337,.519,.61),vec3(.996,1.083,1.161),ribbons+froth);
     float alpha=edge*breakup*max(.023,1.296*ribbons-.292+froth*.764);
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
     gl_PointSize=clamp((22.+scatter.z*49.)*projectionMatrix[1][1]/max(1.,-v.z),1.,30.);
     alpha=.594*(1.-q);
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
 return {prepare,build,has,level,headwater}
})();
