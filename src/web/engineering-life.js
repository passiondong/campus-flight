'use strict';
// The public gallery at NUS Engineering. The three E-Cubes and the
// graphic fascias follow CDE's 2025 tour. The teaching layouts, furniture
// positions and fictional people inside are an interpretation for play.
class CDECommons extends EngineeringWay.Lobby{
 constructor(s,title,bound,x,z,y){
  super(s,title,bound,x,z,y);
  this.deck=y
 }
 // Shared print atlas, including original fine-line drawings. This keeps
 // books, wayfinding, notice boards and different wall wraps in one pass.
 graphic(key,width,height,painter,x,y,z,w,h,angle=0,uv=[0,0,1,1]){
  const a=this.print;
  let t=a.tiles.get(key);
  if(!t){
   const [left,top]=a.slot(width,height,key);
   const c=a.c;
   c.save();c.translate(left,top);
   c.beginPath();c.rect(-2,-2,width+4,height+4);c.clip();
   painter(c,width,height);c.restore();
   t=[left,top,width,height];a.tiles.set(key,t)
  }
  const pt=(i,j)=>[x+Math.cos(angle)*i*w*.5,y+j*h*.5,z-Math.sin(angle)*i*w*.5];
  const u=(t[0]+uv[0]*t[2])/2048,v=(t[0]+uv[2]*t[2])/2048;
  const p=1-(t[1]+uv[3]*t[3])/2048,q=1-(t[1]+uv[1]*t[3])/2048;
  a.mesh.tri(pt(-1,-1),pt(1,-1),pt(1,1),0xffffff,[u,p,v,p,v,q]);
  a.mesh.tri(pt(-1,-1),pt(1,1),pt(-1,1),0xffffff,[u,p,v,q,u,q])
 }
 recipe(){return this.title==='E4-04 · E-Cubes'?'cubes':'campus'}
 surface(k){
  const m=super.surface(k);
  if(k==='tile'||k==='pavers'){
   const base=m.onBeforeCompile;
   m.onBeforeCompile=s=>{base(s);ContactLight.project(s,true)};
   m.roughness=.313;m.metalness=.046
  }
  if(k==='glass'){
   m.customProgramCacheKey=()=> 'cde-arcade-glazing';
   m.onBeforeCompile=s=>{
    s.uniforms.arcadeSky=StreetFX.skyView;s.uniforms.arcadeNight=Venues.night;
    s.vertexShader='varying vec3 eyeRay;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\neyeRay=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz-cameraPosition;');
    s.fragmentShader='varying vec3 eyeRay;uniform sampler2D arcadeSky;uniform float arcadeNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 ray=normalize(eyeRay);
     vec3 norm=normalize((vec4(normal,0.)*viewMatrix).xyz);
     vec3 rr=reflect(ray,norm);
     float grazing=pow(1.-abs(dot(norm,ray)),3.);
     vec3 above=texture2D(arcadeSky,vec2(.53+atan(rr.z,rr.x)*.159155,clamp(rr.y,.0,1.)*.62)).rgb;
     vec3 light=mix(vec3(.072,.109,.077),above*vec3(.828,.949,1.),smoothstep(-.07,.301,rr.y));
     light*=1.-smoothstep(.21,.42,rr.y)*.74;
     outgoingLight=mix(outgoingLight*.526,light,.521*(1.-arcadeNight));
     diffuseColor.a+=.054+.24*grazing;
     #include <opaque_fragment>
    `)
   }
  }
  return m
 }
 illuminate(k){
  let text=super.illuminate(k);
  if(this.title!=='E4-04 · E-Cubes'){
   return text+`
    float z=roomPos.y-cdeOrigin.y;
    float floorMix=(1.-smoothstep(.026,.68,abs(z)));
    float wallEdge=1.-smoothstep(.0,1.,min(abs(roomPos.z+.52),abs(roomPos.z+8.991)));
    float row=.5+.5*cos(1.722*roomPos.x)*cos(2.381*roomPos.z);
    float gloss=smoothstep(1.96,3.1,z);
    vec3 bounce=mix(vec3(.572,.562,.549),vec3(.841,.773,.619),row);
    outgoingLight*=bounce*(.814+.166*gloss-.16*wallEdge*floorMix);
    outgoingLight+=diffuseColor.rgb*vec3(.053,.067,.096)*(.4+row*.6)*(1.-insideNight);
    ${k==='tile'?'outgoingLight+=vec3(.037,.031,.022)*row*row*(.36+.64*AO);':''}
   `
  }
  // Bounce light and occlusion under a deep continuous canopy. Warm
  // fittings throw light onto desks, with cooler sky fill by the columns.
  return text+`
   float hh=roomPos.y-.61;
   vec3 rp=roomPos-vec3(4.447,.61,9.155);
   vec3 edges=vec3(11.266,.0,4.267)-abs(rp);
   edges.y=min(hh,3.071-hh);
   float penumbra=min(max(edges.x,edges.y),min(max(edges.z,edges.y),max(edges.x,edges.z)));
   float closed=(1.-smoothstep(13.19,13.62,roomPos.z))*smoothstep(-7.,-6.75,roomPos.x)*(1.-smoothstep(15.69,15.94,roomPos.x));
   float corner=(1.-smoothstep(.0,1.38,penumbra))*closed;
   float daylight=smoothstep(11.1,19.8,roomPos.z)*(1.-insideNight);
   float side=max(0.,1.-abs(roomPos.z-13.72));
   float base=1.-smoothstep(.0,.42,hh);
   vec2 spacing=(roomPos.xz-vec2(-1.402,5.984))/vec2(3.772,2.031);
   float fill=.5+.5*cos(spacing.x*6.283)*cos(spacing.y*6.283);
   float gradient=1.-.268*corner-.102*side-.138*base;
   vec3 ivory=mix(vec3(.442,.419,.377),vec3(.391,.395,.408),closed);
   ivory+=.167*vec3(.907,.967,1.)*daylight;
   ivory+=vec3(.161,.14,.105)*fill*(.65+.35*ceiling);
   outgoingLight=(outgoingLight*.72+diffuseColor.rgb*vec3(.126,.088,.043))*gradient*ivory;
   ${k==='tile'?'outgoingLight+=vec3(.041,.038,.032)*pow(fill,2.)*(.25+.75*AO)*mix(.27,1.,daylight);':''}
  `
 }
 // Small clustered objects are grouped into a convex support in the
 // collision map rather than updating a hundred chair legs every step.
 desk(x,z,w=1.296,d=.613,h=.731,col=0xe0d9cb,slim=false){
  const y=this.deck,steel=slim?0x212329:0x545b60;
  this.wood(x,y+h-.024,z,w,.048,d,col);
  this.box(x,y+h-.058,z,w-.02,.021,d-.018,steel);
  for(let i of [-1,1]){
   const u=x+i*(w/2-.081);
   for(let j of [-1,1])this.box(u,y+h/2-.026,z+j*(d/2-.068),.042,h-.058,.042,steel);
   this.box(u,y+(h>.815?.22:.079),z,.041,.036,d-.099,steel)
  }
  this.box(x,y+h-.106,z+.101,w-.166,.061,.055,steel);
  this.shade(x,y,z,w-.048,d-.038,.527,.428)
 }
 chair(x,z,a=0,col=0x23272a,high=false){
  const h=high?.727:.456,l=high?.417:.475,c=Math.cos(a),s=Math.sin(a),metal=high?0x1e2122:0x45494b;
  const q=(u,y,v,w,d,b,color=metal,ax=0)=>this.part('stone',x+u*c-v*s,this.deck+y,z+u*s+v*c,w,d,b,color,-a,ax);
  for(const i of [-1,1]){
   for(const j of [-1,1])q(i*(l/2-.052),h/2,j*.167,.024,h,.025);
   q(i*(l/2-.052),h+.147,.194,.023,.34,.025,metal,.117)
  }
  q(0,h-.018,0,l,.044,.421,col);
  q(0,h+.266,.218,l-.018,.152,.035,col,.134);
  q(0,h+.344,.231,l-.046,.019,.044,col,.134);
  if(high){
   q(0,.267,-.167,l-.112,.029,.029);q(0,.267,.167,l-.112,.029,.029);
   for(const i of [-1,1])q(i*(l/2-.052),.269,0,.027,.029,.327)
  }else q(0,h-.071,0,l-.063,.059,.064);
  this.shade(x,this.deck,z,l-.073,.364,.724,.23)
 }
 station(x,z,w=1.742,withBack=true,facing=0){
  const hi=1.052;
  this.desk(x,z,w,.68,hi,0x292827,true);
  for(const j of (withBack?[-1,1]:[1])){
   for(const i of [-1,1])this.chair(x+i*w*.238,z+j*.567,facing+(j<0?PI:0)+this.rand()*.108-.054,0x232528,true)
  }
  this.hit(x,this.deck,z+(withBack?0:.207),w,hi,withBack?1.506:1.027)
 }
 // Automatic sliding glass door in a narrow reveal. Use the shared
 // approach and clear-width checks so a companion can enter as well.
 slider(x,z,w=1.372,h=2.569,kind=0){
  const y=this.deck;
  const door={x,y,z,w,parts:[],open:0,side:1};
  this.doors.push(door);
  const trim=0x51595a;
  for(const i of [-1,1]){
   this.box(x+i*(w/2+.024),y+h/2,z,.056,h,.112,trim);
   const leaf=new T.Group();leaf.name='E4 · sliding glass';
   leaf.position.set(x+i*w/4,y,z+.039);
   door.parts.push([i,leaf]);this.root.add(leaf);
   const piece=(x,y,z,w,h,d,m)=>{
    const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);
    o.position.set(x,y,z);leaf.add(o)
   };
   const metal=new T.MeshStandardMaterial({metalness:.667,roughness:.271,color:kind?0xd2ae81:0xe0e4e3});
   piece(0,h/2,0,w/2,h,.019,new T.MeshStandardMaterial({color:0xadc9c9,opacity:.243,roughness:.087,metalness:.28,transparent:true,depthWrite:false}));
   for(const Y of [.043,1.188,h-.043])piece(0,Y,.007,w/2,.038,.05,metal);
   piece(-i*(w/4-.097),1.182,.045,.03,.398,.034,metal)
  }
  this.box(x,y+h+.045,z,w+.107,.095,.131,trim);
  this.lamp(x,y+h+.047,z+.068,.113,.021,.014,0x89e0a4)
 }
}
// A few repeating motifs from the graphics on E4's grey walls.
function cdeLines(c,w,h,tone='rgba(234,233,241,.46)'){
 c.strokeStyle=tone;c.lineWidth=1.4;c.lineJoin='round';
 for(let i=-1;i<=Math.ceil(w/139);i++)for(let j=-1;j<=Math.ceil(h/128);j++){
  c.save();c.translate(34+i*139+43*(j%2),39+j*128);c.rotate(.53*i+.71*j);
  const k=(i+2*j+20)%4;
  const loop=(r,b=r,t=0)=>{c.beginPath();c.ellipse(0,0,r,b,t,0,tau);c.stroke()};
  if(k===0){for(let a=0;a<3;a++)loop(43,14,a*PI/3);loop(3.2)}
  if(k===1){
   c.beginPath();
   for(let a=0;a<=40;a++){
    const r=a%4<2?32:40,q=tau*a/40;
    c.lineTo(r*Math.sin(q),r*Math.cos(q))
   }
   c.closePath();c.stroke();loop(14)
  }
  if(k===2){
   for(let r of [17,27,37]){
    c.beginPath();c.moveTo(-r,r*.81);c.lineTo(0,-r);c.lineTo(r,r*.81);c.closePath();c.stroke()
   }
  }
  if(k===3){
   for(let v=0;v<3;v++){
    c.rotate(tau/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-34);c.lineTo(29,-17);
    c.lineTo(29,17);c.closePath();c.stroke()
   }
  }
  c.restore()
 }
}
const CampusCubes=(()=>{
 const left=-6.866,pitch=7.545,Y=.61,Z=13.748,right=left+pitch*3;
 const white=0xe7e6df,slate=0x55505d,steel=0x5e6263,wood=0xca885b,chrome=0xbcb9ab;
 function wrap(c,w,h){
  const grad=c.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,'#393339');grad.addColorStop(.28,'#554e57');
  grad.addColorStop(.72,'#706c7d');grad.addColorStop(1,'#878393');
  c.fillStyle=grad;c.fillRect(-2,-2,w+4,h+4);
  cdeLines(c,w,h,'rgba(233,235,247,.33)')
 }
 function front(r,u,i){
  const w=pitch-2.069,m=u+2.069+w/2,z=Z,t=Y+2.884,x=u+.942;
  const face=(x,z,width,h,low,st=0,ed=1,rot=0)=>{
   r.graphic('cubes',763,371,wrap,x,Y+low+h/2,z,width,h,rot,[st,1-(low+h)/2.897,ed,1-low/2.897])
  };
  // Clear vision panel, deep sill, reveal and mitred side.
  r.wall(m,z-.143,w,.245,Y,.48,slate);
  r.panel(m,z-.143,w,.247,Y+2.468,.418,slate);
  for(let a of [-1,1]){
   const X=m+a*(w/2-.139);
   r.panel(X,z-.143,.278,.244,Y+.48,1.992,slate);
   face(X,z-.012,.278,1.99,.48,a<0?0:.949,a<0?.051:1);
   r.box(m+a*(w*.5-.292),Y+1.47,z-.071,.043,2.022,.12,steel);
   r.box(m,Y+1.471+.988*a,z-.071,w-.543,.035,.151,steel)
  }
  face(m,z-.012,w,.48,0);
  face(m,z-.012,w,.417,2.468);
  r.box(m,Y+.078,z-.003,w,.164,.038,chrome);
  r.part('glass',m,Y+1.474,z-.078,w-.551,1.968,.024,0x9eacae);
  r.part('glass',m,Y+.637,z-.045,w-.581,.287,.022,0xb6cdd4);
  for(const a of [-1,1])r.box(m+a*.821,Y+1.472,z-.076,.013,1.969,.013,0xbec3bb);
  r.hit(m,Y+.48,z-.133,w,2.36,.24);
  // Each door is recessed clear of the lecture window next to it.
  for(const [X,W] of [[u+.128,.256],[u+1.846,.447]]){
   r.wall(X,13.112,W,.226,Y,2.883,0x515458);
   r.box(X,Y+.078,13.227,W,.154,.029,steel)
  }
  r.wall(u+2.136,13.444,.134,.559,Y,2.886,slate);
  face(u+2.064,13.421,.606,2.886,0,.014,.125,-PI/2);
  if(i){
   r.wall(u-.074,13.447,.151,.553,Y,2.887,slate);
   face(u+.006,13.421,.607,2.886,0,.672,.783,PI/2)
  }
  r.slider(x,13.108);
  r.panel(x,13.108,1.417,.186,Y+2.57,.325,0x37393c);
  r.print.sign('E-CUBE   '+(i+1),x,Y+2.748,13.211,1.354,.21,0,'#343638','#f5f1ec');
  r.print.sign('E4-04-0'+(i+1),u+1.855,Y+1.549,13.245,.343,.142,0,'#213955','#f4eee5','ENGINEERING');
  r.print.sign('EXIT',x,Y+2.749,13.008,.507,.188,PI,'#276559','#eef6ed')
 }
 function seminar(r,u,i){
  const center=u+pitch/2;
  r.panel(center,8.876,pitch,8.285,Y+3.091,.277,white);
  r.box(center,Y+3.062,4.947,pitch,.119,.34,0xb8bbb0);
  r.wall(center,4.873,pitch,.213,Y,3.139,0xc9cdc3);
  // Whiteboard and projection screen.
  r.box(center,Y+1.536,5.046,6.387,1.679,.105,steel);
  r.box(center,Y+1.536,5.114,6.326,1.603,.048,white);
  r.box(center,Y+.72,5.141,6.452,.051,.161,steel);
  r.box(center,Y+2.755,5.179,3.882,.103,.134,steel);
  r.print.sign(['IDEA     /     01','DESIGN    /    02','BUILD     /     03'][i],center,Y+1.871,5.152,3.735,1.686,0,['#1e415b','#d67c46','#325856'][i],'#fdf1d2','E-CUBES      •      NUS     ENGINEERING',.531);
  for(let a of [-1,1]){
   r.box(center+3.314*a,Y+2.347,5.092,.179,.317,.216,0x2d2d30);
   for(let j=0;j<4;j++)r.lamp(center+1.691*a,Y+3.065,5.984+j*2.031,1.219,.056,.596,0xfff3dc)
  }
  for(let j=0;j<5;j++)r.box(center,Y+3.067,5.528+j*1.632,pitch,.052,.023,0xb6b4af);
  r.box(center,Y+2.924,8.954,.398,.276,.386,white);
  r.box(center,Y+2.925,8.735,.102,.095,.054,0x53778f);
  r.desk(u+1.206,5.734,1.51,.598,.921,wood,true);
  r.hit(u+1.206,Y,5.734,1.524,.93,.594);
  // 3 rows of 6 student places and a movable chair for the presenter.
  // The remaining strips on both sides form the accessible aisles.
  r.chair(u+2.348,5.937,PI-.41);
  for(let j=0;j<3;j++)for(let k=0;k<3;k++){
   const x=center+(k-1)*1.706,z=7.202+j*1.835;
   r.desk(x,z,1.648,.584,.739,k===1?0xe5d5b8:0xdaced0);
   r.hit(x,Y,z+.211,1.641,.76,1.022);
   for(let d of [-1,1]){
    const X=x+d*.41,V=z+.55+.066*r.rand();
    r.chair(X,V,(r.rand()-.5)*.167,j===0&&k===1?0x454553:0x272932);
    if(i===0&&k===2&&j===1&&d<0||i===2&&k===0&&j===0&&d>0){
     r.npcAt('cdeCube'+i,X,Y+.01,V,0,i?'walker':'hiker',i?'Wei':'Asha','研讨课同学','reading');
     Object.assign(r.npc.at(-1),{seated:true,face:i?'jay':'ning',desk:'book',deskTop:.765,bookZ:.523,shadowHeight:.031});
     r.box(X,Y+.749,z+.049,.323,.014,.219,0x243451);
     for(let side of [-1,1])r.box(X+side*.077,Y+.76,z+.042,.15,.015,.205,0xe4e0cc);
    
    }else if(k!==1||j===2){
     r.action(X,Y,V,1.381,'入座 · E-Cube '+(i+1),()=>Venues.sit(r.v(X,Y+1.247,V),r.site.angle),.245,.33)
    }
   }
   if((j+3*k+i)%5===1){
    r.box(x-.368,Y+.749,z,.307,.018,.221,0x243037,.13);
    r.box(x-.37,Y+.763,z,.293,.019,.217,0xd9dddc,.13);
    r.box(x-.127,Y+.748,z+.034,.012,.013,.153,0x345a8a,.34);
    r.round(x+.31,Y+.855,z,.036,.223,0x738e92);
    r.round(x+.31,Y+.978,z,.029,.038,steel)
   }
  }
 }
 function partitions(r){
  // A linked pair of concertina walls parked against the teaching wall.
  // Rotation, runner travel and the clearance used by walk mode are tied
  // to the same angle. A person in either slot interrupts the movement.
  const X=[left+pitch,left+pitch*2],at=5.014,N=14,length=8.011/N;
  const o=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.828,color:0x9b9b95}),N*X.length);
  o.name='E-Cubes · operable walls';o.frustumCulled=false;
  r.root.add(o);
  let t=0,end=0,old=-1,reach=13.03,bend=0;
  const parts=new T.Object3D();
  const move=()=>{
   if(Math.abs(t-old)<.00001)return;
   old=t;const a=t*1.429,d=Math.cos(a)*length;
   bend=Math.sin(a)*length;reach=at+N*d;
   let n=0;
   for(const x of X)for(let j=0;j<N;j++){
    parts.position.set(x+bend*.5,Y+1.516,at+d*(j+.5));
    parts.rotation.y=a*(j%2?-1:1);parts.scale.set(.071,3.019,length-.008);
    parts.updateMatrix();o.setMatrixAt(n++,parts.matrix)
   }
   o.instanceMatrix.needsUpdate=true
  };
  move();
  const actions=[];
  for(const x of X){
   r.box(x,Y+3.069,9.021,.116,.064,8.038,steel);
   r.box(x,Y+.006,9.021,.097,.012,8.023,0x908a83);
   r.wall(x,13.123,.232,.391,Y,3.032,steel);
   r.box(x,Y+1.407,12.903,.188,.264,.058,0x242b31);
   r.lamp(x,Y+1.416,12.868,.125,.149,.017,0x6bc6bc);
   r.print.sign('◀▶',x,Y+1.665,12.919,.191,.11,PI,'#35484b','#feeece');
   r.action(x,Y,12.627,1.24,'收起隔墙 · 三间连通',()=>{
    end=1-end;
    for(const entry of actions)entry.name=end?'展开隔墙 · 分隔教室':'收起隔墙 · 三间连通';
    notice(end?'正在收起隔墙　·　E-Cubes 联合会场':'正在展开隔墙　·　三间独立教室')
   },-.154,.466);
   actions.push(r.actions.at(-1))
  }
  const hazard=p=>p&&p.z>at-.34&&p.z<13.331&&p.y>Y-.29&&p.y<Y+3.3&&X.some(x=>p.x>x-.388&&p.x<x+.983);
  r.update=(dt,p)=>{
   if(t===end)return;
   if(hazard(p)||window.Companion?.active&&!Companion.who.aboard&&hazard(Venues.local(r.site,Companion.who)))return;
   t=clamp(t+(end?1:-1)*dt*.472,0,1);move()
  };
  r.obstruct=(x,z,eye)=>{
   if(eye<r.site.base+Y+.11||eye>r.site.base+Y+3.64||Math.abs(x-r.site.x)>27||Math.abs(z-r.site.z)>27)return false;
   const p=Venues.local(r.site,{x,z,y:eye});
   return p.z>at-.206&&p.z<reach+.212&&X.some(u=>p.x>u-.239&&p.x<u+bend+.234)
  }
 }
 function add(s){
  const r=new CDECommons(s,'E4-04 · E-Cubes',111,4.24,11.441,Y);
  r.floor(4.452,9.11,22.721,8.833,Y,.201,0x8c8983,'tile');
  r.wall(left+.042,9.135,.096,8.776,Y,3.318,0xe7e4dc);
  r.wall(right-.052,9.102,.154,8.816,Y,3.337,0xe1ded7);
  // Concrete and fire-red service runs over a warm, gridded soffit.
  for(let i=0;i<=7;i++)r.shade(-30.05+i*7.543,Y,16.624,.527,.527,.627,.693);
  r.floor(-.327,15.359,59.671,4.042,Y+.021,.056,0xafa99f,'tile');
  r.floor(-.328,18.007,59.673,1.255,Y+.024,.067,0x9d6254,'pavers');
  r.panel(-6.641,14.132,46.921,1.157,Y+2.891,.367,0xf3b327,'soffit');
  r.panel(4.807,13.188,23.453,1.409,Y+2.878,.397,0xedb22f,'soffit');
  r.box(-6.665,Y+3.094,14.696,46.817,.473,.096,0xf8bc31);
  for(let j=0;j<=44;j++)r.box(-30+j*1.061,Y+3.101,14.754,.009,.434,.016,0xad821f);
  r.box(-6.639,Y+2.863,14.747,46.953,.031,.028,0xcc9927);
  for(let k=0;k<6;k++){
   const x=-26.269+k*7.543;
   r.box(x,Y+3.536,15.563,7.482,.123,1.683,white);
   r.box(x+3.27,Y+3.293,16.219,.279,.557,3.081,white);
   r.lamp(x+1.058,Y+2.871,14.093,.594,.027,.573,0xfff0d3);
   r.lamp(x-1.932,Y+2.871,14.093,.594,.027,.573,0xffefd2)
  }
  for(let i=0;i<3;i++){
   const u=left+pitch*i;
   front(r,u,i);seminar(r,u,i)
  }
  partitions(r);
  for(const x of [-2.008,2.529,5.329,9.77,18.811,25.432])r.station(x,17.581,1.849);
  r.box(-7.231,Y+1.19,13.315,.576,.729,.341,0xb33431);
  r.print.sign('FIRE',-7.228,Y+1.216,13.495,.564,.568,0,'#a22825','#fff3e9','HOSE REEL');
  r.hit(-7.231,Y,13.316,.57,1.619,.376);
  r.box(-7.248,Y+1.323,13.323,.067,2.657,.125,0xa52524);
  r.round(-7.792,Y+.57,13.244,.094,.466,0xbe2a26);
  r.round(-7.792,Y+.814,13.244,.037,.082,steel);
  r.box(-7.812,Y+.865,13.244,.173,.027,.054,0x252b30);
  for(const a of [-8.611,-7.095])r.box(a,Y+2.948,13.712,.023,.411,.027,steel);
  r.print.sign('E4    /    07     ↑',-7.851,Y+2.721,13.774,1.976,.363,0,'#15324f','#fff1d7','LIFT    ←    E4-07-06');
  r.box(-7.851,Y+2.731,13.721,2.015,.392,.086,0x1f3348);
  r.box(20.067,Y+2.671,13.715,.483,.281,.245,steel);
  r.buttonSign('←   E-CUBES','E4-04      /     SEMINAR ROOMS',20.067,Y+2.671,13.861,2.951,.461);
  r.finish()
 }
 return {add}
})();
