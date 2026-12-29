'use strict';
// Raised plaza, fountain and commemorative slope at Yunnan Garden.
// The black granite is flush with the terrace. Jets follow the outline of the old oval basin.
const ReflectionCourt=(()=>{
 const floor=5.3,centre=37.17;
 function fountain(areas){
  if(areas.k!=='ntu')return;
  const pool=areas.areas.find(a=>a[0]==='water'&&a[5]===307&&a[1][0].some(p=>Math.abs(Nantah.local(...p)[0])<12));
  if(!pool)return;
  const x=111.68,z=519.26,c=Math.cos(-.683),s=Math.sin(-.683);
  pool[1][0]=[[-10.33,44.64],[10.33,44.64],[10.33,29.7],[-10.33,29.7]].map(([u,v])=>[x+c*u-s*v,z+s*u+c*v]);
  pool[4]='Chinese Heritage Centre Plaza'
 }
 function jetMist(s,nozzles,h=floor,boost=1){
  let p=[],a=[],salt=312;
  const f=()=>((salt=salt*16807%2147483647)/2147483647);
  for(let [x,z,i] of nozzles){
   const count=boost===1?(quality===0?124:286):209;
   for(let j=0;j<count;j++){
    p.push(...s.v(x,h-s.base+.106,z));
    a.push(i/44,f(),f(),(j+f())/count)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('flow',new T.Float32BufferAttribute(a,4));
  g.computeBoundingSphere();g.boundingSphere.radius+=2*boost;
  let m=new T.ShaderMaterial({
   uniforms:{t:phase,dark:night,strengthScale:{value:boost}},transparent:true,depthWrite:false,
   vertexShader:`
    uniform float t,dark,strengthScale;
    attribute vec4 flow;
    varying float opacity;
    varying vec3 tint;
    void main(){
     float a=flow.x*6.283185;
     float strength=.5+.5*sin(a*5.+1.4*t+.85*sin(2.3*t-a));
     float h=.285+strength*(.7+.48*sin(t*.88+a*2.))+.158*sin(t*3.+a*16.);
     float speed=mix(.5*sqrt(4.905/max(.163,h)),1.361+.354*flow.y,step(1.05,strengthScale));
     float q=fract(.53+t*speed+flow.w);
     float angle=6.28318*flow.z;
     float spread=(.021+q*q*.153+.019*sin(angle*7.))*flow.y;
     if(strengthScale<1.05)spread+=(.027+.097*q*q)*(.713+.253*cos(a*63.+t*3.7))*flow.z;
     vec3 wp=position;
     float b=flow.y*.3+.74;
     wp.y+=strengthScale*h*4.*q*(1.-q)*b;
     wp.xz+=vec2(cos(angle),sin(angle))*spread;
     if(flow.w<.205){
      wp.y=position.y+.012+.047*sin(q*3.14159);
      wp.xz+=vec2(cos(angle),sin(angle))*.24*q;
     }
     vec4 eye=modelViewMatrix*vec4(wp,1.);
     gl_Position=projectionMatrix*eye;
     float d=max(1.,-eye.z);
     gl_PointSize=clamp((7.5+flow.z*15.5)*projectionMatrix[1][1]/d,1.21,22.);
     gl_PointSize*=mix(.554,.688,step(1.05,strengthScale));
     gl_PointSize=max(gl_PointSize,1.061);
     opacity=(.254+.518*flow.z)*(1.-smoothstep(123.,221.,d));
     tint=mix(mix(vec3(.42,.549,.643),vec3(1.45,1.57,1.64),flow.z),mix(vec3(.051,.44,1.92),vec3(3.,.006,.511),smoothstep(.095,.6,.58+.42*sin(t*.742+a*2.))),dark*dark);
    }`,
   fragmentShader:`
    varying vec3 tint;
    varying float opacity;
    void main(){
     float d=distance(gl_PointCoord,vec2(.5));
     gl_FragColor=vec4(tint,(1.-smoothstep(.14,.51,d))*opacity);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  });
  let pts=new T.Points(g,m);pts.renderOrder=2;pts.userData.waterFade=221;world.add(pts)
 }
 // A continuous laminar core becomes translucent near the breaking point.
 // Hand the top of the arc to the small spray particles above it.
 function streams(s,nozzles){
  let p=[],data=[],ix=[];
  for(let [x,z,i] of nozzles){
   const base=p.length/3;
   for(let j=0;j<=10;j++)for(let k=0;k<5;k++){
    const theta=tau*k/5;
    p.push(...s.v(x,floor-s.base+.119,z));
    data.push(i/44,j/10,Math.sin(theta),Math.cos(theta));
    if(j===0)continue;
    const a=base+j*5+k,b=base+j*5+(k+1)%5;
    ix.push(a-5,b-5,b,b,a,a-5)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('column',new T.Float32BufferAttribute(data,4));
  g.setIndex(ix);g.computeBoundingSphere();g.boundingSphere.radius+=2;
  const m=new T.ShaderMaterial({
   uniforms:{t:phase,dark:night},transparent:true,side:T.DoubleSide,depthWrite:false,
   vertexShader:`
    uniform float t,dark;
    attribute vec4 column;
    varying float opacity;
    varying vec3 tint;
    void main(){
     float a=column.x*6.283185;
     float strength=.5+.5*sin(a*5.+1.4*t+.85*sin(2.3*t-a));
     float h=.285+strength*(.7+.48*sin(t*.88+a*2.))+.158*sin(t*3.+a*16.);
     float u=column.y;
     float phase=26.1*u-(16.+3.*sin(3.*a))*t;
     float width=(.011+.013*u+.012*u*u)*(.939+.21*sin(phase+column.w));
     vec2 swing=vec2(sin(phase*.736+a),cos(1.557*phase+a))*u*u*.013;
     vec3 wp=position+vec3(column.z*width+swing.x,h*u*.869,column.w*width+swing.y);
     vec4 eye=modelViewMatrix*vec4(wp,1.);
     gl_Position=projectionMatrix*eye;
     float v=abs(dot(normalize(wp-cameraPosition),vec3(column.z,0.,column.w)));
     float light=.244+v*(.649+.192*cos(phase*.813));
     opacity=(1.-smoothstep(.48,1.,u))*(1.-smoothstep(86.,151.,-eye.z))*.727;
     vec3 lit=mix(vec3(.104,.397,1.83),vec3(2.432,.022,.467),smoothstep(.095,.6,.58+.42*sin(t*.742+a*2.)));
     tint=mix(vec3(.684,.924,1.132),lit,dark*dark)*light;
    }`,
   fragmentShader:`
    varying vec3 tint;
    varying float opacity;
    void main(){
     gl_FragColor=vec4(tint,opacity);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  });
  m.forceSinglePass=true;
  const flow=new T.Mesh(g,m);flow.renderOrder=1;flow.name='Heritage Centre · laminar jets';flow.userData.waterFade=151;world.add(flow)
 }
 function jets(s){
  let nozzle=[],b=Nantah.facade(s),edges=new Batch();
  const add=(x,z)=>{
   nozzle.push([x,z,nozzle.length]);
   let [u,v]=s.pt(x,z);
   s.f.post(u,floor+.082,v,.158,.056,0x8d9597);
   s.f.post(u,floor+.099,v,.122,.039,0x445256);
   s.f.post(u,floor+.119,v,.051,.034,0xb7afa2);
   for(let j=0;j<18;j++){
    const p=(t,r,y)=>s.v(x+r*Math.cos(t*tau/18),floor-s.base+y,z+r*Math.sin(t*tau/18));
    edges.quad(p(j,.157,.111),p(j,.139,.115),p(j+1,.139,.115),p(j+1,.157,.111),j%5?0xdbe0df:0x98a59e);
    edges.quad(p(j,.111,.12),p(j,.07,.126),p(j+.74,.07,.126),p(j+.74,.111,.12),j%3?0xb5bdbb:0xe8e8e7)
   }
  };
  for(let e of [-1,1]){
   for(let j=0;j<13;j++)add(e*(-4.81+j*.74),centre+e*3.06);
   for(let j=0;j<9;j++){
    let a=PI*j/9;
    add(e*(4.81+Math.sin(a)*3.06),centre+e*3.06*Math.cos(a))
   }
  }
  edges.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,false);
  streams(s,nozzle);jetMist(s,nozzle);
  for(let k of [-1,1]){
   b(10.407*k,floor-s.base+.037,centre,.18,.146,15.26,0x72716a);
   b(0,floor-s.base+.036,centre+7.546*k,20.82,.14,.17,0x78766e)
  }
 }
 function stone(){
  let c=canvas(512),salt=106,sample=()=>((salt=salt*48271%2147483647)/2147483647);
  c.fillStyle='#a19f97';c.fillRect(0,0,512,512);
  for(let j=0;j<8;j++)for(let k=0;k<8;k++){
   let v=Math.floor(sample()*17),x=j*64,y=k*64;
   c.fillStyle='rgb('+(229+v)+','+(226+v)+','+(216+v)+')';c.fillRect(x+1,y+.7,62.82,62.91);
   c.fillStyle='#fff3';c.fillRect(x+.65,y+1.4,62.8,1)
  }
  let img=c.getImageData(0,0,512,512);
  for(let i=0;i<img.data.length;i+=4){
   let x=(sample()-.5)*38;
   for(let k=0;k<3;k++)img.data[i+k]+=x
  }
  c.putImageData(img,0,0);return c
 }
 function square(s){
  let b=new Batch(),box=Nantah.facade(s);
  const v=(x,z,h)=>s.v(x,floor-s.base+h,z);
  function pave(x1,x2,z1,z2,c,h=.072,u=.925){
   b.quad(v(x1,z1,h),v(x1,z2,h),v(x2,z2,h),v(x2,z1,h),c,(z2-z1)/(8*u),(x2-x1)/(8*u))
  }
  pave(-56.77,58.88,22.743,29.69,0xf8f9ff);
  pave(-57.82,59.35,46.64,54.78,0xf4f6fa);
  pave(-11.74,11.74,13.87,22.743,0xb4a79a,.076,1.23);
  pave(-10.36,10.36,44.6,46.64,0xf9fbff);
  for(let t of [-1,1]){
   let x=t<0?-15.99:17.04;
   pave(Math.min(t*10.33,x),Math.max(t*10.33,x),29.69,46.64,0xf9fbff);
   pave(t<0?-58:53.73,t<0?-52.41:59.35,29.69,46.64,0xf6f9ff);
   for(let z of [22.882,29.49,46.81,54.52]){
    box(t*34.32,floor-s.base+.069,z,46.31,.016,.091,0x999891)
   }
   for(let j=0;j<19;j++){
    let x=t*(12.9+j*2.19);
    for(let z of [16.69,20.5])box(x,floor-s.base-.088,z,2.25,.284,1.84,0x587638)
   }
  }
  let mat=new T.MeshLambertMaterial({map:texture(stone(),true),vertexColors:true,side:T.DoubleSide});
  mat.userData.surface='granite';seasonal(mat,'paving');
  b.build(mat,false,false)
 }
 function inscription(s){
  // Baked calligraphy, on separate sloping letter footprints so the writing hugs the grass.
  const c=canvas(2048,256),glyphs='自強不息力求上進',b=new Batch();
  for(let j=0;j<8;j++){
   let x=(j-3.5)*9.78+(j>3?4.46:-4.46)+1.33;
   for(let [col,dx,dy]of [['#403e24',5,6],['#796f56',2,3],['#fffdf1',0,0]])StoneNames.letter(c,glyphs[j],(j+.5)*256+dx,126+dy,226,231,col,col,2);
   let point=(u,v)=>{
    let q=x+(u-.5)*4.91,r=66.66-(v-.5)*6.31;
    return s.v(q,height(...s.pt(q,r))-s.base+.121,r)
   };
   for(let i=0;i<12;i++)for(let k=0;k<6;k++){
    let st=[[k,i],[k+1,i],[k+1,i+1],[k,i+1]].map(([a,d])=>[a/6,d/12]);
    for(let ids of [[0,1,2],[0,2,3]])b.tri(...ids.map(e=>point(...st[e])),0xffffff,ids.flatMap(e=>[(j+st[e][0])/8,st[e][1]]))
   }
  }
  b.build(new T.MeshBasicMaterial({map:texture(c),alphaTest:.39,side:T.DoubleSide}),false,false)
 }
 function stairs(s){
  const count=55,step=.418,z0=54.43,box=Nantah.facade(s),x=1.435;
  const altitude=z=>height(...s.pt(x,z))-s.base;
  let levels=[],last=plazaLevel(s);
  // A smooth hand-off to the existing stairs in the terrain and to pedestrian feet.
  for(let i=0;i<count;i++){
   let z=z0+(i+.5)*step,y=Math.min(last,Math.max(...[-1.81,0,1.81].map(u=>height(...s.pt(x+u,z-step/2))-s.base))+.11);
   let color=i%4===0?0xcebeae:0xc5b5a5;
   box(x,y-.368,z,3.42,.734,step+.006,color);
   box(x,y-.016,z+step*.5,3.37,.032,.032,0x786e68);
   for(let t of [-1,1]){
    box(x+t*1.718,y-.278,z,.151,.711,step+.005,0x9e9381);
    if(i%6===1)box(x+t*1.97,y+.163,z,.172,.59,.174,0x494339)
   }
   levels.push(y);last=y
  }
  const [a,d]=s.pt(x,z0);
  const path=(u,v)=>s.base+levels[clamp(Math.floor((-(u-a)*s.s+(v-d)*s.c)/step),0,count-1)];
  addShape([[-1.8,0],[1.8,0],[1.8,count*step],[-1.8,count*step]].map(([q,v])=>s.pt(x+q,z0+v)),s.base+Math.min(...levels)-1,s.base+levels[0],path)
 }
 function plazaLevel(s){return floor-s.base+.1}
 function palms(){
  let p=[],rgb=[];
  // Compound leaflets catch light separately along a single curved rachis.
  function leaf(q,r,t,m,u){
   p.push(...q,...r,...t);
   for(let z of [m,m*u,m*.91])rgb.push(z*.95,z,z*.84)
  }
  for(let j=0;j<15;j++){
   let a=j*2.4,c=Math.cos(a),d=Math.sin(a),f=j/14,b=1.02-f*f*.57,
       h=.47+f*.85,l=1.15-.531*f+.134*Math.sin(12.7*j);
   function pt(t,w=0,v=0){
    let r=b*t+.033*Math.sin(t*2.81+j*.902);
    return [c*r-d*w,1.72*h*t-l*t*t+v,d*r+c*w]
   }
   let tint=.73+f*.47+.12*Math.sin(j*7.8);
   for(let i=0;i<15;i++){
    let t=i/15,q=t+.067,r=.117*Math.sin(PI*(.94*t+.03))+.033;
    for(let k of [-1,1]){
     leaf(pt(t),pt(q),pt(t+.156,k*r,-.08-.105*t),tint,.92);
     leaf(pt(t),pt(t+.156,k*r,-.08-.105*t),pt(t+.063,k*r*.68,-.035-.075*t),tint*.91,1.3)
    }
   }
  }
  let geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.computeVertexNormals();return geo
 }
 // Two fine-leaved, spreading trees frame the stairs. Their branches
 // fork low and remain visible through the flat edges of the crown.
 function rainFrames(s,low,shade,group=null){
  const leaves=[],wood=new Batch(),brown=0x554031,khaki=0x69563f;
  let n=1887;const r=()=>((n=n*48271%2147483647)/2147483647);
  function grow(x,z,k,side,root=low){
   let v=(u,y,d)=>[x+u*k*side,root+y*k,z+d*k];
   const join=(p,q,t,col=brown)=>brace(s,p,q,t*k,col,6,wood);
   const base=v(.12,-.26,.06),elbow=v(-.212,2.193,0),fork=v(-.171,3.784,.11);
   join(base,elbow,.371);join(elbow,fork,.273);
   for(let j=0;j<8;j++){
    let a=j*tau/8;
    join(v(Math.cos(a)*1.232,.09,Math.sin(a)*.886),v(-.002,.637,.046),.136,j%2?brown:khaki)
   }
   for(let i=0;i<9;i++){
    const a=i*2.398+.173*r(),limb=i<3?elbow:fork,dist=(i<5?1:.757)*(.93+.217*r());
    const high=10.23+1.14*r()+.549*i/8;
    let at=(L,y,t=0)=>v((Math.cos(a+t)*L-.14)*dist,y,.817*Math.sin(a+t)*L*dist-.16);
    const A=at(2.31,i<3?4.483:5.674,-.177),B=at(3.844,6.815+.92*r(),.114);
    join(limb,A,.197,jade(i));
    join(A,B,.143,jade(i+3));
    for(let j=0;j<3;j++){
     let f=j===1?1:.707,t=(j-1)*.333+r()*.165-.081;
     const L=6.92*f-.674*(i%2)+.284*r(),y=high-2.41*(L/7)**3+.36*r();
     const m=at(L*.927,y-.77,t*.67),tip=at(L,y,t);
     join(B,m,.088,jade(j+i));join(m,tip,.053,jade(i+j+1));
     for(let b of [-1,1]){
      let p=at(L+.961*r(),y+.43+r()*.66,t+.188*b);
      join(m,p,.036,khaki);
      let w=(1.326+.555*r())*k;
      leaves.push([...s.v(...p),w,.758*k+.19*r(),w*(.631+.457*r()),[0x4f7332,0x4d7836,0x758b38,0x507736,0x667e31][(j+3*i+(b+1))%5],r()*tau])
     }
    }
   }
   function jade(j){return [0x543e2c,0x513f2c,0x4c392f,0x624e38][j%4]}
   let [u,vz]=s.pt(x,z);
   visibleTrees.push([u,vz,101*k,null,0,6.87*k,'rain',12.52*k,8.167*k]);
   shade(x,z,6.781*k,4.839*k,0x39492c)
  }
  if(group)for(let a of group)grow(...a);
  else{grow(-16.513,18.663,.821,-1);grow(15.946,17.279,1.054,1)}
  const mat=new T.MeshLambertMaterial({vertexColors:true}),detail=canopyMesh(41,152);
  treeParts.push({material:mat},{material:detail.mat});
  tileRows(leaves,clusterGeometry([[-.168,-.062,.074,.833,.686,.872,.776],[.148,.18,-.151,.917,.806,.918,1.042]]),mat,{type:'elm',detail,span:121,max:767,lowDetail:true});
  wood.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true)
 }
 function grounds(s){
  let clusters=[],crown=[],banks={},leaves=[],shadow=new Batch(),box=Nantah.facade(s),low=floor-s.base;
  let before=seed;seed=33687;
  function hedge(u,v,r,h){
   let [x,z]=s.pt(u,v),y=height(x,z);
   clusters.push([x,y+h*.399,z,r,h*.655,r*.888,pick([0x48652d,0x527438,0x45633a,0x384d28,0x51712b]),tau*rand()]);
   for(let j=0;j<4;j++){
    let a=rand()*tau,t=r*.71*rand();
    leaves.push([x+Math.cos(a)*t,y+h*.76,z+Math.sin(a)*t,r*.401,h*.391,r*.4,pick([0x5a7a2d,0x62883b,0x65833b,0x466d39]),a])
   }
  }
  function shade(u,v,w,h,tint=0x3e4536,y=low+.061){
   shadow.quad(s.v(u-w,y,v-h),s.v(u-w,y,v+h),s.v(u+w,y,v+h),s.v(u+w,y,v-h),tint)
  }
  function tree(u,v,h,r){
   let [x,z]=s.pt(u,v),y=height(x,z);
   Planting.add(banks,x,y,z,null,1,h*8.6,h,r/1.25,rand()*tau);
   if(v<46)shade(u,v,r*.87,r*.69)
  }
  for(let t of [-1,1]){
   for(let j=1;j<4;j++){
    let a=t*(15.89+j*10.99),u=a+rand()*2,v=18.57+rand()*1.675;
    tree(u,v,8.97+rand()*2.32,6.3+rand()*1.356)
   }
   for(let j=0;j<39;j++){
    let x=t*(12.5+j*1.043);
    hedge(x,21.507,.97+rand()*.286,.657+rand()*.285);
    hedge(x,14.515,1.246,1.12+rand()*.43);
    if(j%2===0)hedge(x,18.4,1.53,1.27+rand()*.7)
   }
   for(let j=0;j<41;j++){
    let a=t*(10.6+j*1.064);
    s.f.post(...s.v(a,.566,12.14),.788,.95,pick([0x3c592c,0x537632,0x48662f]))
   }
   for(let j=0;j<6;j++)for(let i=0;i<2;i++){
    let u=t*(19.83+j*6.113+(rand()-.5)*.23),v=(i?45.02:30.91)+rand()*.508;
    let h=7.45+rand()*1.78,r=2.71+rand()*.46,[x,z]=s.pt(u,v);
    GardenLamps.tree(x,z,h);
    crown.push([x,floor+h,z,r,2.077,r,pick([0x638b41,0x58813a,0x6e9044,0x557a34]),tau*rand()]);
    visibleTrees.push([x,z,h*9,null,2,r]);
    shade(u,v,2.14,2.14,0x3c4834);
    brace(s,[u,low,v],[u,low+h-1.27,v],.118,0xc7bba6,8);
    brace(s,[u,low+h-1.31,v],[u,low+h,v],.137,0x759347,8);
    for(let k=0;k<9;k++)s.f.post(...s.v(u,low+.4+k*.728,v),.127,.033,0x998e7f);
    for(let k=0;k<3;k++){
     let a=k*tau/3-.6,du=Math.cos(a),dv=Math.sin(a);
     brace(s,[u+du*1.012,low+.044,v+dv*1.01],[u,low+2.97,v],.029,0xb19d81,5)
    }
    for(let y of [2.64,2.99])s.f.post(...s.v(u,low+y,v),.146,.045,0x4b5143)
   }
  }
  for(let [x,z,h,r] of [[-58,47,15,7.1],[57.48,58,11.3,7.41],[-49,69,14,9.2],[57.8,15.53,12,8.3],[49.58,69,12.4,8.93]])tree(x,z,h,r);
  Planting.bind(banks);
  RainTree.stand(s,[[-16.618,18.742,10.678,7.387,-1,low,.175],[16.183,17.821,12.114,7.791,1,low,.961]],shade);
  let m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  tileRows(crown,palmMesh(),m,{detail:{geo:palms(),mat:m,distance:194},max:865,span:172,type:'palm'});
  const c=canvas(128),g=c.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#ffffffdb');g.addColorStop(.52,'#ffffff55');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128);
  shadow.build(new T.MeshBasicMaterial({map:texture(c),transparent:true,vertexColors:true,side:T.DoubleSide,depthWrite:false}),false,false);
  Understory.row(clusters.concat(leaves),{max:350});
  seed=before
 }
 function nameboard(s){
  // The original 12 Nanyang Drive board was replaced. Recent views and
  // the centre's address give 46 Nanyang Avenue.
  let m=setAxis(s,-58.206,24.576,PI/2-.18);
  m.base=height(m.x,m.z);
  let b=Nantah.facade(m),n=courtNursery(m);
  let c=canvas(1024,256);
  const sky=c.createLinearGradient(0,0,0,256);
  sky.addColorStop(0,'#173663');sky.addColorStop(1,'#072b59');c.fillStyle=sky;c.fillRect(0,0,1024,256);
  c.fillStyle='#c42c37';c.beginPath();c.moveTo(0,174);c.bezierCurveTo(274,297,670,126,1024,205);
  c.lineTo(1024,256);c.lineTo(0,256);c.fill();
  c.fillStyle='#f0f4f4';c.textAlign='center';c.font='600 74px Arial';
  c.fillText('Chinese Heritage Centre',512,93,985);c.font='600 51px Arial';c.fillText('46 Nanyang Avenue',512,158,839);
  for(let side of [-1,1]){
   let t=side>0?m:setAxis(m,0,0,PI);t.base=m.base;
   const at=(x,y)=>t.v(x,y,.069),face=new Batch();
   face.quad(at(-2.004,.585),at(2.004,.585),at(2.004,1.595),at(-2.004,1.595),0xf9f9ee);
   face.build(new T.MeshBasicMaterial({map:texture(c),side:T.FrontSide}),false,false);
   m.post(2.243*side,.704,0,.063,1.79,0xa8aba4);
   for(let y of [.674,1.531])b(side*2.081,y,0,.372,.045,.082,0xd7d4c8)
  }
  m.box(0,1.09,0,4.056,1.052,.121,0xc9cbd0);
  b(0,1.657,0,4.512,.076,.142,0x8b9699);
  // Keep the dividing hedge low enough to see the full road name.
  for(let i=0;i<24;i++){
   let x=(i-11.5)*.226;
   n.shrub(x,.143,.121,.39,.252,.463,[0x7f9a48,0x77993c,0x567225][i%3],i);
   if(i%2)n.shrub(x,.327,.178,.202,.105,.188,[0xb83d68,0x963156,0xb43268][i%3],i*.371)
  }
  n.bind(115)
 }
 function build(s){square(s);grounds(s);jets(s);inscription(s);stairs(s);nameboard(s)}
 return {build,fountain,jetMist,rainFrames}
})();
