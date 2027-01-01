'use strict';
// Techno Edge · Kent Ridge. Reopened interior referenced to Forum Architects'
// photographs and JJES' completed fit-out. The arrangement of individual
// shops and tables is an interpretation, not a directory of current tenants.
const TechnoEdge=(()=>{
 const axis=-.436,C=Math.cos(axis),S=Math.sin(axis);
 const alabaster=0xf0eee6,side=0xc8c8bf,ash=0x535753,gun=0x333937,
  blue=0x5d868b,pale=0xe1ded6,iron=0x97a3a2,rim=0xd6d0bc;
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x+443.5)>44||Math.abs(z-6.1)>76)return false;
  const a=x+443.5,b=z-6.1,u=a*C+b*S,v=b*C-a*S;
  if(v>=-59&&v< -17&&(u>6.35&&u<15.6||v> -36&&u> -16&&u<14.7))return true;
  if(u>17.881&&u<27&&v> -9&&v< -1.9)return true;
  return u>=-25.6&&u<=22.7&&v>=-18&&v<29.2&&!(u< -17.6&&v>9)
 }
 const plan=(w,d,r=2.83,x=2.08,z=5.203)=>easedCorners(rectangle(x,z,w,d),r,9);
 function trim(s,x,y,z,w,h,d,c,a=0){s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a)}
 function span(s,x,z,u,v,y,h,d,c){
  trim(s,(x+u)/2,y,(z+v)/2,Math.hypot(u-x,v-z)+.016,h,d,c,Math.atan2(v-z,u-x))
 }
 function edge(p,fn){
  for(let j=0;j<p.length;j++)fn(...p[j],...p[(j+1)%p.length],j)
 }
 function rail(s,ps,y,h,step=.95,post=.04,c=iron){
  edge(ps,(x,z,u,v)=>{
   span(s,x,z,u,v,y+h,.056,.068,c);
   const n=Math.max(1,Math.round(Math.hypot(x-u,z-v)/step));
   for(let i=0;i<n;i++)trim(s,lerp(x,u,i/n),y+h/2,lerp(z,v,i/n),post,h,post,c)
  })
 }
 function parapet(s,ps,y,h,d=.15,c=alabaster){
  edge(ps,(x,z,u,v)=>span(s,x,z,u,v,y+h*.5,h,d,c))
 }
 function screen(s,ps,bot,top,tint){
  edge(ps,(x,z,u,v)=>{
   s.walls[2].quad(s.v(x,bot,z),s.v(u,bot,v),s.v(u,top,v),s.v(x,top,z),tint,Math.max(1,Math.round(Math.hypot(x-u,z-v)/1.63))/4,.232,s.i);
   const n=Math.max(1,Math.round(Math.hypot(x-u,z-v)/1.52));
   for(let j=0;j<n;j++)trim(s,lerp(x,u,j/n),.5*(bot+top),lerp(z,v,j/n),.058,top-bot,.069,ash)
  })
 }
 function shell(s){
  // A single cut in the inclined ground forms the canteen floor. Tie its
  // east and west ends into the two existing mapped footpaths.
  const slab=plan(32.257,42.328),low=plan(31.04,41.17,2.45);
  s.belt(low,low,-6.853,-2.435,gun);
  screen(s,low,-4.476,-2.378,0x9faeab);
  s.belt(low,slab,-2.389,-2.253,ash);
  s.belt(slab,slab,-2.253,-.043,alabaster);s.cap(slab,-.038,0x9b948a);
  recordPrism(s,low,-6.833,-.15);
  addShape(slab.map(p=>s.pt(...p)),s.base-6.885,s.base,()=>s.base);
  const inner=plan(31.889,41.955,2.661);
  edge(inner,(x,z,u,v)=>{
   let L=Math.hypot(u-x,v-z),n=Math.max(1,Math.round(L/1.556));
   for(let i=0;i<n;i++){
    let a=lerp(x,u,(i+.5)/n),b=lerp(z,v,(i+.5)/n),phi=Math.atan2(v-z,u-x);
    if(a< -13.24&&Math.abs(b+6)<2.66||a>16.85&&b< -2.994||b< -12.18)continue;
    s.box(a,.354,b,L/n+.019,.828,.246,alabaster,phi);
    trim(s,a,1.024,b,L/n+.015,.068,.065,iron,phi);
    trim(s,a,.893,b,.048,.311,.055,ash)
   }
  });
  // The exposed west stair looks down the fold in the hill.
  const t=setAxis(s,0,-6,PI/2);t.base=s.base;
  const bottom=t.stairs(0,14.195,4.653,0,22,.449,.514);
  for(const d of [-1,1]){
   let a=d*2.223;
   for(let i=0;i<=11;i++)t.post(a,lerp(.414,bottom+.423,i/11),14.072+i*.9,.034,.973,ash);
   brace(t,[a,.91,14.054],[a,bottom+.924,24.025],.052,iron);
   brace(t,[a,.618,14.054],[a,bottom+.628,24.025],.035,iron)
  }
  // Taper to the slope near the former steps without a jump in floor level.
  const apron=[[14.21,-15.992],[19.014,-16.193],[24.782,-11.982],[20.568,-7.114],[15.824,-7.209]];
  const h0=s.base,p=s.pt(16.5,0);
  const grade=(x,z)=>h0-clamp(((x-p[0])*s.c+(z-p[1])*s.s)/5.831,0,1)*.455;
  addShape(apron.map(t=>s.pt(...t)),s.base-2.87,s.base,grade);
  const pts=apron.map(([x,z])=>s.v(x,grade(...s.pt(x,z))-s.base-.015,z));
  for(let i=0;i<pts.length;i++){
   const a=pts[i],b=pts[(i+1)%pts.length];
   s.tops.quad([a[0],h0-2.83,a[2]],[b[0],h0-2.83,b[2]],b,a,side,1,1,s.i);
   if(i>0&&i<pts.length-1)s.tops.tri(pts[0],b,a,pale,undefined,s.i)
  }
  // Curved, shallow oversail, with the garden open through the middle.
  const brim=plan(37.01,45.855,3.87),collar=plan(33.11,43.666,3.21);
  const atrium=plan(7.94,18.203,1.07,1.492,6.378);
  s.belt(brim,atrium,4.041,4.041,0xe3ded4);s.belt(brim,brim,4.041,4.252,side);
  s.belt(brim,collar,4.252,4.252,ash);
  const peep=new Batch();
  edge(collar,(x,z,u,v)=>{
   peep.quad(s.v(x,4.252,z),s.v(u,4.252,v),s.v(u,5.102,v),s.v(x,5.102,z),0x57748d,1,1,s.i);
   const n=Math.max(1,Math.round(Math.hypot(x-u,z-v)/2.886));
   for(let j=0;j<n;j++)trim(s,lerp(x,u,j/n),4.656,lerp(z,v,j/n),.031,.819,.037,gun)
  });
  peep.build(new T.MeshStandardMaterial({roughness:.105,metalness:.526,envMapIntensity:1.14,vertexColors:true,side:T.DoubleSide}),false,false);
  const white=plan(33.193,43.765,3.275);
  parapet(s,white,5.01,.963,.111);
  ToGather.edge(s,white,atrium);
  s.belt(white,atrium,5.948,5.948,0xb8bab5);s.belt(atrium,atrium,4.032,6.061,alabaster);
  rail(s,atrium,5.95,.773,.193,.028);
  edge(brim,(x,z,u,v,j)=>{
   const p=[brim[j],brim[(j+1)%brim.length],atrium[(j+1)%brim.length],atrium[j]];
   recordPrism(s,p,4.026,5.965)
  });
  // Glazed clerestory and its fine trusses.
  for(let i=-5;i<=5;i++){
   let z=6.378+i*1.617;
   trim(s,1.492,6.837,z,8.218,.113,.085,alabaster);
   if(i%2===0)for(const d of [-1,1])trim(s,1.492+d*3.911,6.318,z,.063,1.028,.063,side)
  }
  for(const d of [-1,1])trim(s,1.492+d*3.951,6.837,6.378,.135,.21,18.444,iron);
  const o=mesh(new T.PlaneGeometry(8.22,18.43),new T.MeshStandardMaterial({color:0xdbeff1,roughness:.14,metalness:.25,transparent:true,forceSinglePass:true,opacity:.258,depthWrite:false,side:T.DoubleSide}),false,false);
  o.name='Techno Edge · light well';o.rotation.order='YXZ';o.rotation.set(-PI/2,-s.angle,0);o.position.set(...s.v(1.492,6.903,6.378));
  recordPrism(s,atrium,6.756,6.93)
 }
 function back(s){
  const foot=easedCorners([[-19.923,-10.375],[1.328,-32.275],[5.445,-32.527],[13.78,-21.81],[10.017,-18.61],[9.748,-16.293],[-11.274,-12.97]],1.73,4);
  s.mass(foot,-4.23,8.479,0,0xb5a899,side);
  const crown=easedCorners([[-20.575,-9.767],[1.041,-32.372],[5.443,-32.722],[13.501,-22.076],[10.772,-18.614],[12.387,-15.811],[12.173,-6.415],[-15.442,-6.515]],2.01,5);
  const f=easedCorners([[-19.201,-9.925],[1.113,-31.126],[5.233,-31.163],[11.821,-21.125],[9.681,-18.157],[10.925,-15.577],[10.831,-7.922],[-14.82,-7.815]],1.975,5);
  s.belt(crown,crown,4.052,4.679,pale);
  s.cap(crown,4.052,pale);s.cap(crown,4.679,side);recordPrism(s,crown,4.052,4.679);
  // The open third level faces the rock garden, under the upper strip.
  screen(s,f,9.982,12.035,0xafccda);
  s.belt(f,crown,12.035,12.076,pale);
  s.belt(crown,crown,12.075,12.415,alabaster);
  s.cap(crown,12.425,0xb2b4ad);s.cap(crown,9.964,alabaster);recordPrism(s,crown,9.941,12.417);
  for(let i=0;i<44;i++)trim(s,-12+i*.489,11.168,-7.404,.098,2.354,.657,i%3===0?0x94795d:0xb59473,.226);
  parapet(s,crown,12.415,.496);
  s.box(2.17,13.305,-21.676,7.396,1.842,6.735,side);
  for(let i=0;i<3;i++)trim(s,i*1.931,14.437,-21.643,1.467,.485,4.675,ash)
 }
 class Terrace extends RoomKit{
  constructor(s){
   super(s,'Techno Edge',115);
   this.contains=p=>p.y>-.12&&p.y<4.162&&p.x> -14&&p.x<18.16&&p.z> -13.54&&p.z<26.248;
   this.stems=[];this.clock=0
  }
  geometry(key){
   if(key==='cup')return new T.CylinderGeometry(1,.81,1,16);
   if(key==='shade'||key==='halo')return new T.CylinderGeometry(1,1,1,44);
   if(key==='shell')return new T.SphereGeometry(1,12,8);
   if(key==='rock')return new T.DodecahedronGeometry(1,0)
  }
  surface(key){
   if(key==='halo')return new T.MeshBasicMaterial();
   const m=super.surface(key);
   if(key!=='glass'&&key!=='lamp')m.customProgramCacheKey=()=>'te-cafe-v2-'+key;
   if(key==='wood')m.roughness=.378;
   return m
  }
  illuminate(key){
   const base=super.illuminate(key).replace('mix(.18,4.7','mix(.0,4.7');
   return base+[
    'vec2 planRoom=roomPos.xz-vec2(1.492,6.378);',
    'vec2 litZone=abs(planRoom-vec2(.6,-.32)*(5.55-roomPos.y));',
    'float shaft=1.-smoothstep(-1.1,1.84,max(litZone.x-4.,litZone.y-9.2));',
    'float porch=1.-smoothstep(.0,7.75,min(26.-roomPos.z,16.-abs(roomPos.x-2.)));',
    'vec2 ring=abs(fract((roomPos.xz-vec2(2.,5.7))/8.+.5)-.5)*8.;',
    'float aureole=1.-smoothstep(.01,.886,abs(length(ring)-1.91));',
    'vec3 zone=skyWarm*(.85*shaft+.369*porch)*(1.-insideNight);',
    'outgoingLight=outgoingLight*.925+(zone+.068*aureole*vec3(1.7,1.,.46))*occlusion*diffuseColor.rgb;',
    'outgoingLight+=vec3(1.,.679,.315)*.056*aureole*smoothstep(2.2,3.1,roomPos.y);'
   ].join('\n')
  }
  build(s){
   this.part('floor',2.08,-.056,5.15,31.689,.131,39.227,0x998b7e);
   this.part('floor',2.08,-.054,24.588,29.522,.129,2.685,0x918779);
   this.part('floor',2.08,-.054,-14.639,28.726,.129,2.038,0x998b7e);
   this.lights();
   this.staff();this.tables();this.garden(s);this.fans();this.finish()
  }
  lights(){
   for(let x of [-10,-2,6,14])for(let z of [-10.3,-2.3,5.7,13.7,21.7]){
    if(x===-2||x===6){if(z<20)continue}
    if(x===14&&z< -6.9)continue;
    const r=(x===14||x===-10)&&z>0?2.493:2.032;
    this.round(x,1.953,z,.46,4.17,0x303330);
    this.round(x,.077,z,.512,.158,gun);
    this.hit(x,0,z,.87,4.11,.87);this.shade(x,0,z,.864,.864,.92,1.372);
    this.part('shade',x,3.692,z,r,.87,r,0xc26735);
    this.part('shade',x,3.237,z,r,.072,r,0xf2b870);
    this.part('halo',x,3.18,z,r-.27,.075,r-.27,0xffdc97);
    this.part('shade',x,3.136,z,r-.372,.056,r-.372,0xc8743d);
    for(let i=0;i<=25;i++){
     const a=i*tau/26;
     this.box(x+r*Math.sin(a),3.64,z+r*Math.cos(a),.019,.785,.038,0x692b15,a)
    }
   }
   for(let z of [-6.23,1.12,9.81,17.92,24.13])for(let x of [-11.31,-6.675,9.406,15.31]){
    this.round(x,3.492,z,.019,1.164,ash);
    this.round(x,2.923,z,.093,.218,gun);this.part('halo',x,2.795,z,.083,.043,.083,0xfff3cd)
   }
   for(const d of [-1,1]){
    this.lamp(1.492+d*3.948,4.017,6.378,.193,.062,16.47);
    this.lamp(1.492,4.017,6.378+d*9.131,5.916,.062,.091)
   }
  }
  fans(){
   this.stems=[[-6,1.73],[10,1.73],[-6,9.71],[10,9.71],[-6,17.82],[10,17.82]];
   const m=new T.MeshStandardMaterial({roughness:.46,metalness:.32,color:0x908b7b,emissive:0x322920});
   this.blades=new T.InstancedMesh(new T.BoxGeometry(1.873,.043,.183),m,this.stems.length*7);
   this.dummy=new T.Object3D();
   for(let [x,z]of this.stems){
    this.round(x,3.659,z,.031,.81,ash);
    this.round(x,3.215,z,.186,.25,0x53554e);
    this.round(x,3.069,z,.145,.051,iron)
   }
   this.update(0,{x:0,z:0},true);this.blades.computeBoundingSphere();
   this.root.add(this.blades)
  }
  update(dt,p,inside){
   if(!inside&&(Math.abs(p.x)>45||Math.abs(p.z)>54||p.y>4.1))return;
   this.clock+=dt;
   const t=this.dummy;
   let index=0;
   for(let [x,z]of this.stems)for(let i=0;i<7;i++){
    const a=this.clock*(2.202+x*.009+z*.016)+i*tau/7;
    t.position.set(x+1.037*Math.cos(a),3.247,z-1.037*Math.sin(a));
    t.rotation.order='YXZ';t.rotation.set(.177,a,0);t.updateMatrix();this.blades.setMatrixAt(index++,t.matrix)
   }
   this.blades.instanceMatrix.needsUpdate=true
  }
  garden(s){
   const x=1.5,z=6.419;
   this.hit(x,.023,z,4.849,.67,14.832);
   this.box(x,.083,z,4.96,.167,14.957,0xe0d4b9);this.shade(x,.02,z,4.972,15.03,.74,.45);
   this.box(x,.17,z,4.638,.073,14.58,0x7e8180);
   for(let d of [-1,1]){
    this.box(x+d*2.373,.194,z,.166,.086,14.94,0xffe8c8);
    this.box(x,.194,z+7.391*d,4.922,.086,.177,0xffe8c8)
   }
   for(let i=0;i<39;i++){
    this.box(x,.209,z+(i-19)*.367,4.606,.018,.043,0xa2a3a0)
   }
   for(let i=0;i<83;i++){
    const sz=i<8?.351+.223*this.rand():.042+.094*this.rand();
    this.part('rock',x+(this.rand()-.5)*3.95,.197+sz*.293,z+(this.rand()-.5)*13.98,sz,sz*(.886+this.rand()*.8),sz*.873,[0xb2b0a6,0x85897f,0x5c605e,0x999997][i%4],i,sz,i*.226)
   }
   for(let i=0;i<7;i++){
    const u=x+(i%2?.98:-.981),v=.491+i*1.911;
    this.box(u,.289,v,1.815,.186,1.828,0x3b3a34);
    this.box(u,.388,v,1.687,.032,1.685,0x615349);
    for(let j=0;j<=6;j++){
     let r=j*tau/7;
     SlopeGarden.tuft(s,u+.532*Math.sin(r),.275,v+.516*Math.cos(r),1.101,.821+this.rand()*.37,j%3)
    }
    if(i===2||i===5){
     this.round(u,1.437,v,.076,2.289,0x795239);
     for(let j=0;j<9;j++){
      const a=j*2.39,X=u+.429*Math.sin(a),Z=v+.529*Math.cos(a),y=1.006+j*.172;
      this.beam([u,.01+y,v],[X,y+.635,Z],.044,0x805c44);
      SlopeGarden.tuft(s,X,y+.264,Z,1.436,1.236,j%3?0:1)
     }
    }
   }
  }
  guest(key,name,role,x,z,a,face,seated=false){
   this.npcAt('techno-'+key,x,.012,z,a,['ye','maya','lin'].includes(face)?'hiker':'walker',name,role,seated?'reading':'idle');
   Object.assign(this.npc.at(-1),{face,seated,style:[0xcdd2b4,0x955141,0x3d535d,0x41857b,0xbc7234][this.npc.length%5]})
  }
  staff(){
   const names=['Drinks','Noodles','Rice Bowls','Vegetarian','Western','Fresh Juice','Kopi & Tea','Chicken Rice','Ban Mian','Indian','Yong Tau Foo','Mixed Rice'];
   const front=(j,x,z,turn)=>{
    const left=Math.sin(turn),forward=Math.cos(turn);
    const box=(u,y,v,w,h,d,t,k='stone')=>this.part(k,x+u*forward+v*left,y,z+v*forward-u*left,w,h,d,t,turn);
    box(0,2,-1.889,4.132,4.207,.186,0xe0d4c1);
    box(0,.415,0,4.136,.805,.772,0x9c6742,'wood');
    box(0,.979,.039,4.153,.133,.904,0xebe6d7);
    box(0,.846,.02,4.097,.181,.747,0xa98462,'wood');
    box(0,2.784,-.036,4.112,.756,.558,[0x9c7451,0x8d6b50,0x805a44][j%3],'wood');
    box(0,3.658,-.036,4.129,1.042,.537,0xeae3d4);
    box(0,2.344,.016,3.783,.061,.325,0xfff1ba,'lamp');
    for(let k=0;k<23;k++)box(-1.93+k*.172,.432,.406,.026,.767,.04,0x674631);
    for(let d of [-1,1]){
     box(d*2.019,1.964,-.974,.11,3.928,2.391,0xbbad95);
     box(d*1.908,1.638,.319,.066,1.538,.085,iron);
     box(d*1.493,2.782,.301,.838,.562,.112,gun);
     box(d*1.493,2.782,.376,.757,.465,.017,j%2?0x334657:0x513631);
     for(let k=0;k<3;k++){
      box(d*1.331,2.909-k*.108,.395,.283-k*.02,.031,.032,k===0?0xffdd98:0xf2e8cc);
      box(d*1.652,2.911-k*.11,.393,.301,.086,.028,[0xcbad60,0xb66545,0xe7dcb4][(j+k)%3])
     }
    }
    if(j===6||j===2){
     box(0,1.723,.248,3.854,1.381,.046,0xbeb9b0);
     for(let k=0;k<17;k++)box(0,1.085+.08*k,.278,3.837,.021,.03,0x898989)
    }else{
     box(-1.014,1.365,.11,1.717,.628,.54,0xb3d6e1,'glass');
     box(-1.014,1.657,.11,1.73,.067,.554,iron);
     for(let k=0;k<5;k++){
      box(-1.61+k*.311,1.082,.076,.277,.058,.41,iron);
      box(-1.61+k*.311,1.139,.076,.245,.061,.383,[0xa7552d,0x788836,0xd88935,0xf8edc0,0xe2b177][(j+k)%5])
     }
     box(1.289,1.106,.088,.536,.116,.356,gun);
     box(1.289,1.291,.088,.47,.307,.103,gun);
     box(1.289,1.291,.147,.425,.25,.017,0x3c674d);
     for(let i=0;i<3;i++){
      box(1.471-i*1.035,1.071,-1.383,.927,.786,.755,iron,'metal');
      box(1.471-i*1.035,1.489,-1.383,.733,.123,.578,0xd5dbcd)
     }
    }
    box(.063,2.168,-1.477,3.707,.173,.647,iron);
    this.label(names[j],x+.305*left,2.764,z+.305*forward,1.972,.39,turn,'#fff2ce');
    this.hit(x-left*.773,0,z-forward*.773,4.071,3.917,2.48,false,-turn);
    this.shade(x-left*.752,0,z-forward*.752,turn?2.635:4.112,turn?4.112:2.635,.82,.917)
   };
   for(let i=0;i<7;i++)front(i,-11.19+i*4.084,-11.727,0);
   for(let j=0;j<5;j++)front(j+7,-11.707,.441+j*4.086,PI/2);
   this.label('TECHNO EDGE',16.603,3.499,-11.552,4.221,.69,PI/2,'#fff2d3','#533823');
   this.box(16.494,3.489,-11.552,.208,.79,4.266,gun);
   this.guest('order','Ru','工程系学生',-10.327,-.515,-PI/2,'maya');
   this.guest('coffee','Ben','等咖啡的同学',-11.331,-10.411,.256,'jay')
  }
  tables(){
   let count=0;
   const table=(x,z,visitor=null)=>{
    const tint=[0xd2a16e,0xd8ae78,0xe2ba8e,0xc99466][count++%4];
    this.shade(x,0,z,1.969,1.77,.642,.826);
    this.wood(x,.748,z,1.945,.068,.915,tint);this.box(x,.691,z,1.869,.079,.822,0x4a4a47);
    this.hit(x,0,z,1.893,.823,.931);
    for(let d of [-1,1]){
     this.box(x+d*.849,.374,z,.087,.747,.759,0x606261);
     for(let i of [-1,1]){
      const u=x+i*.447,v=z+d*.785;
      const chair=(d>0)===(i>0)?0x89c7c7:0xbcded7;
      this.box(u,.449,v,.478,.043,.462,chair);
      this.part('stone',u,.741,v+d*.229,.475,.202,.037,chair,0,d*.147);
      this.box(u,.874,v+d*.246,.476,.062,.038,chair);
      for(let t of [-1,1]){
       this.box(u+t*.201,.219,v-d*.168,.03,.448,.032,iron);
       this.part('stone',u+t*.201,.337,v+d*.197,.03,.683,.031,chair,0,d*.051)
      }
      this.shade(u,0,v,.271,.341,.596,.401);
      this.hit(u,0,v,.428,.788,.412);
      let a=d>0?0:PI;
      if(visitor&&i===d&&visitor[d>0?0:1]){
       const [key,name,face]=visitor[d>0?0:1];
       this.guest(key,name,'在食堂休息的同学',u,v,a,face,true);
       this.box(u,.793,z+d*.192,.516,.019,.376,0x344948);
       this.round(u,.818,z+d*.192,.145,.033,0xf3ede1);
       this.part('shell',u,.841,z+d*.192,.112,.084,.113,0xeaddbb);
       this.part('cup',u+.201,.902,z+d*.091,.052,.196,.052,0xc88b43);
       this.round(u+.201,.999,z+d*.091,.053,.012,0xfff9d3)
      }else this.action(u,.013,v,1.922,x>11?'入座 · 林荫外廊':'入座 · Techno Edge',()=>Venues.sit(this.v(u,1.272,v),this.site.angle+a),.14,.34)
     }
    }
   };
   for(let [x,z]of [[-6.476,6.335],[9.621,6.335],[15.004,6.334]]){
    const n=x>12?3.941:4.248;
    for(let j=-2;j<4;j++){
     let v=x>12?1.682+j*n:z+j*n;
     if(x===15.004&&j===-2)v=-4.39;
     if(x>12&&j!==-2&&j%2)continue;
     let guests=null;
     if(x<0&&j===1)guests=[['rain','Rain','ye'],['jie','Jie','ning']];
     if(x>8&&x<12&&j===0)guests=[['weilin','Wei Lin','lin']];
     table(x,v,guests)
    }
   }
   for(let x of [-6,2,10])table(x,22.467,x===2?[['alex','Alex','shen']]:null);
   table(15.149,17.997);
   for(let d of [-1,1]){
    const x=1.5+d*6.029;
    for(let z of [2.125,12.933]){
     this.wood(x,.563,z,.201,1.122,6.62,0xdcb787);
     this.box(x,.119,z,.224,.234,6.64,ash);
     this.hit(x,0,z,.226,1.122,6.625);
     this.shade(x,0,z,.279,6.694,.493,.55)
    }
   }
  }
 }
 function connect(s){
  // The building and the walkway share one footprint in the source map.
  // Keep the upper two storeys, leave the mapped route under them open.
  s.x=-443.5;s.z=6.1;s.base=28.013;
  const line=outline(s);
  s.mass(line,.645,8.38,2,0xdbdfdb,0xaaaa9d,2);
  s.cap(line,.632,pale);
  edge(line,(x,z,u,v)=>{
   span(s,x,z,u,v,.524,.363,.291,alabaster);
   span(s,x,z,u,v,4.66,.382,.366,pale);
   span(s,x,z,u,v,8.883,.451,.486,alabaster)
  });
  for(const [ax,az,bx,bz]of [[-24.393,-6.931,-38.166,-21.398],[-38.166,-21.398,-67.598,-21.697],[-67.598,-21.697,-87.184,-3.412]]){
   const L=Math.hypot(bx-ax,bz-az),a=Math.atan2(bz-az,bx-ax),n=Math.ceil(L/6.163);
   for(let i=0;i<n;i++){
    const u=lerp(ax,bx,(i+.263)/n),v=lerp(az,bz,(i+.263)/n);
    for(let d of [-1,1]){
     let x=u+d*Math.sin(a)*2.451,z=v-d*Math.cos(a)*2.451;
     const y=height(...s.pt(x,z))-s.base-.276;
     s.box(x,(.614+y)/2,z,.366,.721-y,.366,0xd8d6cf,a)
    }
    trim(s,u,.58,v,4.85,.183,.407,side,a+PI/2);
    trim(s,u,.434,v,1.428,.111,.298,alabaster,a)
   }
  }
 }
 function trees(put){
  for(let [x,z,h]of [[-18.54,34.876,129],[-18.142,44.256,137],[4.389,32.657,121],[15.687,37.047,148],[24.475,20.511,103],[26.104,13.885,138],[22.226,4.013,122],[23.109,-3.59,83],[-23.716,21.083,136]]){
   put(-443.5+C*x-S*z,6.1+S*x+C*z,h,1)
  }
 }
 function build(s){
  s.base=28.013;
  shell(s);back(s);
  for(let d of [-1,1]){
   SlopeGarden.bed(s,d<0?-15.67:19.72,2.433,d<0?-15.64:19.653,24.854,1.509,1.76,0);
   SlopeGarden.bed(s,d<0?-15.426:19.321,4.811,d<0?-15.196:19.773,24.691,1.128,1.099,1)
  }
  SlopeGarden.bed(s,-12.923,27.803,16.514,27.904,2.55,1.617);
  SlopeGarden.bed(s,-13.875,29.682,12.781,29.845,1.335,.826,1);
  for(let j=0;j<6;j++){
   const x=-12.571+j*5.536;
   SlopeGarden.tuft(s,x,height(...s.pt(x,28.071))-s.base,28.071,3.902,3.355,j%2)
  }
  new Terrace(s).build(s);
  ToGather.build(s)
 }
 return {build,clear,connect,trees}
})();
