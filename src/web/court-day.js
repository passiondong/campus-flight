'use strict';
const CourtDay=(()=>{
 const {teams,dimensions:dim,Match}=CourtMatch;
 const {sat,smo,mix}=TeamPose;
 const {sin,cos,hypot}=Math;
 const {venues}=CourtPark;
 const random=n=>{const a=Math.sin(n*91.569+5.721)*83497.4;return a-Math.floor(a)};
 function basketball(){
  const c=canvas(512,256);c.fillStyle='#cb5722';c.fillRect(0,0,512,256);
  for(let y=0;y<256;y+=4)for(let x=0;x<512;x+=4){
   c.fillStyle='#fed29b52';c.fillRect(x+y%8*.5,y,1.35,1.24);
   c.fillStyle='#5a1c145b';c.fillRect(x+y%8*.5+.57,y+1.16,1.56,1.41)
  }
  for(let i=0;i<4;i++)road(c,[[i*128,0],[i*128,256]],4,'#251b19');
  for(let s of [0,-1,1]){
   let points=[];for(let i=0;i<=128;i++)points.push([i*4,128+s*(45+24*cos(i*PI/16))]);
   road(c,points,4.4,'#241d19')
  }
  const map=texture(c,true);
  return new T.MeshStandardMaterial({map,roughness:.683,envMapIntensity:.4})
 }
 function cast(g){
  const top=g.players.map((p,i)=>{
   const b=p.team;
   return {base:p.side?b.light:b.bg,ink:p.side?b.bg:b.ink,trim:p.side?'#535761':b.secondary,num:p.num,club:b.label,tag:p.name}
  });
  const styles=g.players.map((p,i)=>{
   const t=top[i],j=(p.team===teams[1]?3:p.team===teams[0]?2:0)+p.role;
   const skin=TeamMesh.complexion[(p.side*3+i+j)%9],c=p.team;
   return TeamMesh.style({kit:i,skin,top:t.base,trim:t.ink,shorts:t.base,shoe:[t.ink,0x222829,0xece6dc,0xf0aa3d,c.bg][p.role],
    hair:[0x1e1817,0x2c2020,0x171515,0x31221d,0x251b14][p.role],haircut:j%4,cuff:i%2?t.base:skin,ink:t.ink,
    belt:t.trim,sock:[0xebe9df,0xeae9e0,0x202328,0xecece8,0x24272e][i%5]})
  });
  const helpers=[];
  const shirts=[0x284775,0x345a6d,0x9c422b,0xf0d3bc,0xd8d3bb,0x27483f,0xebdede,0x6a3736];
  for(let j=0;j<2;j++)for(let i=0;i<36;i++){
   const m=i+36*j,f=()=>random(m*5+3+j*.71);
   const q=j===1?-1:1;
   let x=(i-17.5)*.781+(f()-.5)*.27,z=q*(9.38+random(m+512)*.47);
   const team=random(m+587)>.73?1:0;
   const seated=!!j&&Math.abs(x)>4.97&&Math.abs(x)<12.41;
   if(seated)z=-8.737;
   if((i===0||i===35)&&f()>.55||!j&&Math.abs(x)<1.54||j&&Math.abs(x)<2.12)continue;
   if(i%7===2&&!seated&&f()>.54)continue;
   const female=random(m+155)>.56;
   const shirt=random(48+m)>.46?g.teams[team].bg:shirts[Math.floor(random(91+m)*shirts.length)];
   const skin=TeamMesh.complexion[Math.floor(random(m+5)*9)];
   helpers.push({x,z,h:1.598+random(m*.61+.63)*.324,a:(j?0:Math.PI)+(f()-.5)*.41,team,m,seated,
    style:TeamMesh.style({skin,top:shirt,trim:random(m+63)>.4?shirt:g.teams[team].secondary,shorts:m%3?0x222c3e:0x315273,female,shoe:m%4?0xe9e5da:0x282627,haircut:m%4})})
  }
  return {top,styles,helpers,uid:g.teams.map(a=>a.short).join('')}
 }
 // Other games share the same draw batches and the same basketball texture.
 // Rotate into the local frame so the extra games land on the mapped rims.
 class Pickup{
  constructor(view,m,i){
   const v=view.v,[x,z]=v.local(m.x,m.z);
   const a=m.angle-v.a;
   this.number=i;this.v=v;this.x=x;this.z=z;this.a=a;
   this.pitch=m;
   this.u=(12.425*m.w/31.8)/dim.ring;this.w=.888*m.d/18.1;
   this.co=Math.cos(a);this.si=Math.sin(a);
   this.ball=view.ball.clone();this.ball.castShadow=false;
   view.root.add(this.ball);
   const games=this.game=new Match(i%3,{seed:749+v.i*833+i*231,opening:false});
   this.time=0;games.advance(1.045+i*2.661);
   const swatches=[[0x5c2825,0xebe7cb],[0x193963,0xcca159],[0xe2e5ee,0x213634],[0x585560,0x78b3ad]];
   this.styles=games.players.map((p,j)=>{
    const shirt=swatches[i%4][p.side],skin=TeamMesh.complexion[(j+i*4)%9],black=j%2?0x20282f:0x1d364d;
    return TeamMesh.style({skin,top:shirt,trim:j%3?black:0xfdf5e3,shorts:j%2?black:shirt,shoe:j%3?0xeae9de:0x2a2528,haircut:(j+2)%4,sock:j%2?0x2f2a24:0xf0ebdb})
   })
  }
  ground(u,w){
   const m=this.pitch;
   return height(m.x+m.c*u-m.t*w,m.z+m.t*u+m.c*w)+.04-this.v.y
  }
  advance(view,t,cx,cz,dist,idx,light){
   this.ball.visible=dist<(quality?118:84)&&idx<(quality===0?2:quality===1?4:6);
   if(!this.ball.visible){this.time=t;return}
   const g=this.game;
   if(!window.CampusAction?.crowd?.paused(this.v))g.advance(clamp(t-this.time,0,.22));this.time=t;
   for(const [j,p] of g.players.entries()){
    let u=p.x*this.u,w=p.z*this.w,x=this.x+this.co*u-this.si*w,z=this.z+this.si*u+this.co*w;
    const y=this.ground(u,w);
    const r=view.rig.court(p,g,0,0,0);
    r.locate(x,y,z,p.a-this.a,p.H*.97);
    const substitute=window.CampusAction?.crowd?.court(this.v,'extra'+this.number+'-'+j,r,p.H*.97);
    const d=hypot(cx-x,cz-z);
    const sty=this.styles[j];sty.glow=light;
    view.people.draw(r,r.root,sty,'hoops',d<4.6&&quality?0:d<10?1:2);
    if(dist<77)view.ground(substitute?.x??x,substitute?.z??z,1.24,.851,1,substitute?.y??y)
   }
   let u=g.ball.x*this.u,w=g.ball.z*this.w;
   this.ball.position.set(this.x+this.co*u-this.si*w,this.ground(u,w)+g.ball.y,this.z+this.si*u+this.co*w);
   this.ball.rotation.set(g.spin*.51,g.spin*.27,g.spin)
  }
 }
 function extraGames(view){
  const {x,z}=view.v;
  return playAreas.filter(m=>m.s==='basketball'&&m.match===undefined&&m.w>=28.7&&m.d>=14)
   .map(m=>({q:m,d:hypot(m.x-x,m.z-z)})).filter(m=>m.d<39).sort((a,b)=>a.d-b.d).slice(0,6)
   .map(({q},i)=>new Pickup(view,q,i))
 }

 class Shadows{
  constructor(root,v){
   const c=this.c=canvas(896,512);
   const map=new T.CanvasTexture(c.canvas);
   map.generateMipmaps=false;map.minFilter=T.LinearFilter;
   const m=this.mesh=new T.Mesh(new T.PlaneGeometry(33.6,19.2),new T.MeshBasicMaterial({
    color:0x141826,map,transparent:true,depthWrite:false,opacity:.331,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
   }));
   m.rotation.x=-PI*.5;m.position.y=.008;root.add(m);m.name='Court · silhouette';
   this.v=v;this.t=-1;this.pt=new V()
  }
  begin(near,t){
   this.mesh.visible=near&&(lights!=='night'||quality!==0);
   this.active=this.mesh.visible&&Math.abs(t-this.t)>.027;
   if(!this.active)return;
   this.t=t;
   const v=this.v,c=this.c;c.resetTransform();c.clearRect(0,0,896,512);
   c.translate(448,256);c.scale(896/33.6,896/33.6);
   c.fillStyle=c.strokeStyle='#fff';c.lineJoin=c.lineCap='round';
   const dir=sky.material.uniforms.lightDir.value;
   const sunlight=lights==='night'?.54:1;
   const r=-sunlight/Math.max(.363,dir.y);
   this.sx=r*(dir.x*v.c+dir.z*v.s);this.sz=r*(dir.z*v.c-dir.x*v.s);
   this.mesh.material.opacity=lights==='night'?.189:winter?.202:lights==='gold'?.399:.34
  }
  person(r){
   if(!this.active)return;
   const c=this.c,p=this.pt,mat=r.root;
   const point=u=>{p.copy(u).applyMatrix4(mat);c.lineTo(p.x+p.y*this.sx,p.z+p.y*this.sz)};
   const stroke=(w,...pts)=>{c.lineWidth=w;c.beginPath();for(let q of pts)point(q);c.stroke()};
   stroke(.332,r.pelvis,r.chest);stroke(.19,r.chest,r.face);
   stroke(.218,r.face,r.transform(3,0,.089,0));
   for(let q of r.side){
    stroke(.204,q.hip,q.knee);stroke(.133,q.knee,q.ankle,r.transform(q.i+2,0,-.06,.155));
    stroke(.136,r.chest,q.shoulder,q.elbow);stroke(.09,q.elbow,q.wrist,q.tip)
   }
  }
  end(b){
   if(!this.active)return;
   const c=this.c;
   c.beginPath();c.arc(b.x+b.y*this.sx,b.z+b.y*this.sz,.128,0,tau);c.fill();
   this.mesh.material.map.needsUpdate=true
  }
  free(){this.mesh.removeFromParent();this.mesh.geometry.dispose();this.mesh.material.map.dispose();SurfaceStream.retire(this.mesh.material)}
 }

 class View{
  constructor(v){
   const root=this.root=new T.Group();
   this.v=v;root.name='Live · '+v.title;root.position.set(v.x,v.y,v.z);root.rotation.y=-v.a;scene.add(root);
   this.rig=new TeamPose.Skeleton();
   this.people=new TeamMesh.Crowd(root,92);
   const b=this.ball=new T.Mesh(new T.SphereGeometry(dim.R,22,15),basketball());
   b.name='Game ball';b.castShadow=true;b.receiveShadow=true;root.add(b);
   this.pickup=extraGames(this);this.cast=new Shadows(root,v);
   this.booth=CourtPark.scoreboard(v);root.add(this.booth.mesh);
   this.nets=[-1,1].map(s=>{
    const n=CourtPark.net();n.o.position.set(dim.ring*s,dim.rim,0);root.add(n.o);return n
   });
   this.rotor=new T.Matrix4();this.contact=new T.Matrix4();
   const mask=canvas(96),gradient=mask.createRadialGradient(48,48,0,48,48,48);
   gradient.addColorStop(0,'#ffffffc7');gradient.addColorStop(.38,'#ffffff7f');gradient.addColorStop(.85,'#ffffff0f');gradient.addColorStop(1,'#ffffff00');
   mask.fillStyle=gradient;mask.fillRect(0,0,96,96);
   const geo=new T.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);
   const soft=this.soft=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map:texture(mask),color:0x100f16,transparent:true,depthWrite:false,opacity:.674,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),190);
   soft.frustumCulled=false;root.add(soft);this.glint=null;
   this.angle=0;this.lastScore=-2;this.time=0;this.j=0;
   this.nearLight=[]
  }
  ground(x,z,w=.97,d=.84,opacity=1,y=0){
   const mx=this.contact.makeScale(w,1,d);mx.setPosition(x,y+.014,z);
   this.soft.setMatrixAt(this.j++,mx)
  }
  shadows(p){
   const q=this.soft;
   const ix=this.j-1;if(ix<0)return;
   const s=p.jump;
   if(s>.3)return;
   for(let a of this.rig.side){
    const b=new V().copy(a.ankle).applyMatrix4(this.rig.root);
    if(b.y<.185)this.ground(b.x,b.z,.441,.36)
   }
  }
  render(g,cx,cz,dist,at){
   const near=dist<56;
   if(!this.dress||this.index!==g.round){
    this.dress=cast(g);this.index=g.round
   }
   TeamMesh.printJerseys(this.dress.top,this.dress.uid);
   const level=quality,bat=this.people;
   const slot=level===2?26:level===0?9.6:16;
   const light=lights==='night'?.46:.044;
   this.j=0;
   this.cast.begin(near,g.time);
   const high=level===2?42:level===0?19:29;
   for(let i=0;i<10;i++){
    const p=g.players[i],r=hypot(cx-p.x,cz-p.z),style=this.dress.styles[i];
    const lod=r<slot&&near?0:r<high&&dist<87?1:2;
    const pose=this.rig.court(p,g,p.x,0,p.z);style.glow=light;
    const substitute=window.CampusAction?.crowd?.court(this.v,'team'+i,pose,p.H);
    bat.draw(pose,pose.root,style,'hoops',lod);
    this.ground(substitute?.x??p.x,substitute?.z??p.z,1.33+p.jump,.823+p.jump);
    if(near&&!substitute)this.shadows(p);this.cast.person(pose)
   }
   let audience=0;
   for(let h of this.dress.helpers){
    if(dist>127&&h.m%2)continue;
    const r=hypot(h.x-cx,h.z-cz);
    const heat=sat((g.time-g.applause[h.team]-.09*random(h.m+100))*6)*sat((g.applause[h.team]+3.28-g.time)*.79);
    const turn=Math.atan2(g.ball.x-h.x,g.ball.z-h.z);
    const pose=this.rig.supporter(h.x,0,h.z,h.a+CourtMatch.delta(h.a,turn)*.62,h.h,g.time,h.m,heat,h.seated);
    const lod=near&&r<3.9&&level?0:near&&r<(level===2?11:6.2)?1:2;
    h.style.glow=light;
    const substitute=window.CampusAction?.crowd?.court(this.v,'fan'+h.m,pose,h.h,h.seated);
    bat.draw(pose,pose.root,h.style,'fan',lod);
    if(near)this.ground(substitute?.x??h.x,substitute?.z??h.z,.895,.7);
    audience++
   }
   this.count=audience;
   this.cast.end(g.ball);
   for(let i=0;i<this.pickup.length;i++)this.pickup[i].advance(this,g.time,cx,cz,dist,i,light);
   bat.end();
   const b=g.ball;this.ball.position.copy(b);this.ball.rotation.set(g.spin*.51,g.spin*.27,g.spin);
   this.ground(b.x,b.z,.438+b.y*.094,.348+b.y*.109);
   this.soft.count=this.j;this.soft.instanceMatrix.needsUpdate=true;
   this.nets.forEach((n,i)=>n.draw(g.time-g.net[i]));
   if(near&&Math.abs(g.time-this.lastScore)>.128){this.booth.draw(g);this.lastScore=g.time}
   this.sun(g,near)
  }
  sun(g,near){
   const v=this.v;
   if(near&&lights==='night'){
    if(!this.glint){
     this.glint=new T.PointLight(0xfff6db,266,34,1.62);
     this.glint.position.set(0,10,1.3);this.root.add(this.glint)
    }
    this.glint.visible=true
   }else if(this.glint)this.glint.visible=false
  }
  dispose(){
   this.root.removeFromParent();this.people.clear();this.booth.free();this.cast.free();
   for(let n of this.nets)n.free();
   for(let m of [this.soft,this.ball]){m.geometry.dispose();m.material.map?.dispose();SurfaceStream.retire(m.material);m.dispose?.()}
  }
 }

 const app={
  sites:venues,games:[],view:null,index:-1,cam:0,ease:0,near:-1,rate:1,temp:0,
  get watching(){return this.index>=0},
  get nearby(){return this.near>=0},
  get g(){return this.games[this.index]},
  get v(){return venues[this.index]},
  get id(){return this.watching?this.index:this.near},
  get box(){return !!this.scorePanel&&!this.scorePanel.hidden},
  setup(){
   if(!this.el)this.build();
   this.clear();
   if(D.k!=='seu')return;
   this.games=venues.map((_,i)=>new Match(i,{seed:461+i*752}));
   this.games[1].advance(8.61);this.games[2].advance(13.48)
  },
  clear(){
   this.view?.dispose();this.view=null;this.games=[];this.near=this.index=-1;
   if(this.el){this.scorePanel.hidden=this.el.hidden=true;this.hint.hidden=true}
   this.speed(1);document.body.classList.remove('attend')
  },
  open(index,leg=null,cam=0){
   if(D.k!=='seu'||!this.games[index])return;
   if(Companion.moving||Lifts.alighting||Journey.busy)return;
   if(document.pointerLockElement)document.exitPointerLock();
   if(Hoops.active)Hoops.exit(true);
   if(Aquatics.active)Aquatics.finish(false,true);
   if(Riding.active)Riding.stop();
   if(RotorFlight.active)RotorFlight.dismiss();
   if(Journey.driving)Journey.closeMode();
   if(walking)walkMode(false);
   Venues.stand();closePanel();hideInfo();manual();if(mapOpen)toggleMap();
   Journey.abortRoute(true);key.clear();velocity.set(0,0,0);drag=null;
   this.index=index;this.cam=cam;this.ease=0;
   if(leg!==null)this.g.reset(leg);
   this.speed(1);this.scorePanel.hidden=true;
   document.body.classList.add('attend');
   $('toast').hidden=true;this.caption='';this.temp=0;
   this.targetX=this.g.ball.x;this.targetZ=this.g.ball.z;
   this.camera(.1,true);prev.copy(camera.position);this.draw(0,true);
   visibility(true);trackSun(true)
  },
  leave(walk=true){
   if(this.index<0)return;
   const v=this.v;
   this.index=-1;this.speed(1);this.near=-1;key.clear();this.scorePanel.hidden=this.el.hidden=true;
   document.body.classList.remove('attend');
   camera.near=.42;resize();
   if(walk){
    const [x,z]=v.place(.19,8.155);
    const p=view(x,height(x,z)+1.78,z,v.x,v.z,v.y+1.55);
    goto(p,0);walkMode(true);pitch=p.pitch;
    prev.copy(camera.position);visibility(true);trackSun(true);
    notice(v.title+'　·　X 继续观战，G 进入自由飞行')
   }
  },
  speed(v){this.rate=v;if(this.rateButton)this.rateButton.textContent=v===1?'慢放':v===0?'继续':'原速'},
  cycle(){this.cam=(this.cam+1)%4;this.ease=.31;this.temp=0},
  next(){this.open(this.index,1-this.g.leg,this.cam)},
  camera(dt,snap=false){
   const v=this.v,g=this.g,b=g.ball;
   if(!v||!g)return;
   const blend=1-Math.exp(-dt*4.07);
   this.targetX=mix(this.targetX,b.x,blend);this.targetZ=mix(this.targetZ,b.z,blend);
   let x=this.targetX,z=this.targetZ;
   const at=(u,h,r)=>{let [i,j]=v.place(u,r);return new V(i,v.y+h,j)};
   const mobile=innerWidth/innerHeight<1.35;
   let target=at(x*.842,1.36+.324*Math.max(0,b.y-2),z*.571),p,fov=mobile?59:44;
   if(this.cam===0){
    p=at(x*.47,6.55+Math.abs(x)*.102,14.8+z*.11);
   }else if(this.cam===1){
    p=at(x*.89+3.23,1.57,8.839);
    target=at(x,1.396+.486*Math.max(0,b.y-1.9),z*.836);
    fov=mobile?67:51
   }else if(this.cam===2){
    p=at(-1.48,26.37,7.89);target=at(0,0,0);fov=mobile?78:44
   }else{
    const aim=g.owner||g.shot?.p||g.board?.p||g.flight?.target;
    const fx=aim?aim.x:x,fz=aim?aim.z:z;
    const d=g.sign(aim?.side??g.off);
    p=at(fx-4.98*d,2.363,clamp(fz+2.04,-7.66,7.65));target=at(fx+1.68*d,1.438+.5*Math.max(0,b.y-2),fz);
    fov=mobile?78:62
   }
   const h=snap?1:1-Math.exp(-dt*(this.ease>0?7.5:4.36));
   if(!this.watch||snap)this.watch=target;else this.watch.lerp(target,Math.min(1,h*1.9));
   camera.position.lerp(p,h);
   camera.near=.075;camera.fov=mix(camera.fov,fov,h);camera.updateProjectionMatrix();
   camera.lookAt(this.watch);camera.updateMatrixWorld();
   yaw=-camera.rotation.y;pitch=camera.rotation.x;
   sky.position.copy(camera.position);this.ease=Math.max(0,this.ease-dt);
   if(this.cam===3&&p.distanceTo(camera.position)>23)this.ease=.25
  },
  draw(dt,force=false){
   if(D.k!=='seu'||this.games.length!==3)return;
   for(let i=0;i<3;i++)if(!window.CampusAction?.crowd?.paused(venues[i]))this.games[i].advance(dt*(i===this.index?this.rate:1));
   const p=camera.position;
   let which=-1,d=Infinity;
   for(const v of venues){
    const range=hypot(p.x-v.x,p.z-v.z,p.y-v.y);
    if(range<d){d=range;which=v.i}
   }
   if(this.watching)which=this.index;
   CourtPark.paintMatches(this.watching||!!window.CampusAction?.active);
   // Choosing the temporary game court in the atlas is also an
   // explicit visit. In a normal walk the woodland remains intact.
   const visit=which===2&&d<190&&((tour&&school.poi[tourIndex]?.[0]===venues[2].title)||destination?.stop?.[0]===venues[2].title);
   const plum=CourtPark.showPlum(visit||this.index===2||!!window.CampusAction?.active);
   if(which===2&&!plum&&!this.watching){
    if(this.view){this.view.dispose();this.view=null}
    this.near=d<36?which:-1;
    hudHidden(this.el,true);
    hudHidden(this.hint,!walking||this.near<0||mapOpen||Journey.driving||Hoops.active||Riding.active||!!window.Conversation?.active);
    if(!this.hint.hidden&&this.hint.textContent!=='X　梅园南林地 · 开启临时球场观战')this.hint.textContent='X　梅园南林地 · 开启临时球场观战';
    return
   }
   if(d>246){
    if(this.view){this.view.dispose();this.view=null}
    this.near=-1;hudHidden(this.el,true);hudHidden(this.hint,true);return
   }
   const v=venues[which],g=this.games[which];
   if(!this.view||this.view.v!==v){
    this.view?.dispose();this.view=new View(v);force=true;this.temp=0;this.lastPaint=0;
    this.view.people.root.traverse(o=>{o.castShadow=false})
   }
   this.temp-=dt;this.lastPaint-=dt;
   this.near=d<36?which:-1;
   if(this.lastPaint<=0||force||window.CampusAction?.crowd){
    const [x,z]=v.local(p.x,p.z);
    this.view.render(g,x,z,d,g.time);
    for(let b of this.view.people.batches.values())b.mesh.castShadow=false;
    this.view.ball.castShadow=false;
    this.lastPaint=d<55?0:d<89?.044:d<145?.076:.144
   }
   const quiet=!this.watching&&(!walking||which!==this.near||mapOpen||Journey.driving||Hoops.active||Riding.active||!!window.Conversation?.active);
   hudHidden(this.el,!this.watching);
   hudHidden(this.hint,this.watching||quiet);
   if(this.temp<=0||force){
    this.temp=.072;
    if(this.watching||!quiet)this.display(g,v)
   }
  },
  key(e){
   if(D.k!=='seu'||!this.games.length||e.ctrlKey||e.altKey||e.metaKey)return false;
   const i=['Digit7','Digit8','Digit9'].indexOf(e.code);
   if(i>=0&&!which&&!mapOpen&&!Hoops.active){
    if(!e.repeat)this.open(i);
    return true
   }
   if(!this.watching){
    if(walking&&this.near>=0&&!which&&!mapOpen&&e.code==='KeyX'&&!Riding.active&&!Venues.current&&!Hoops.active){
     if(!e.repeat)this.open(this.near);return true
    }
    return false
   }
   if(e.repeat)return true;
   if(e.code==='Escape'||e.code==='KeyX'||e.code==='KeyG'){
    if(this.box)this.stats(false);
    else this.leave(e.code!=='KeyG')
   }else if(e.code==='KeyC')this.cycle();
   else if(e.code==='KeyN')this.next();
   else if(e.code==='Space')this.speed(this.rate?0:1);
   else if(e.code==='KeyB')this.stats(!this.box);
   else if(e.code==='KeyK')this.speed(this.rate===1?.35:1);
   else if(e.code==='KeyP')photo();
   else if(e.code==='Tab')document.body.classList.toggle('clean');
   return !e.code.startsWith('F')
  },

  build(){
   const box=(cls,role='div',parent=document.body)=>{
    let a=document.createElement(role);a.className=cls;parent.append(a);return a
   };
   const btn=(parent,s,fn,cls='')=>{
    let b=box('court-key '+cls,'button',parent);b.textContent=s;b.onclick=ev=>{ev.preventDefault();b.blur();fn()};return b
   };
   this.hint=btn(document.body,'球场观战',()=>this.open(this.near),'court-request');
   this.el=box('court-overlay');
   const header=box('court-header','div',this.el);
   const left=box('court-league','div',header);
   this.badge=box('court-chapter','span',left);this.subtitle=box('court-local','b',left);
   this.tab=box('court-tabs','div',header);
   for(let [i,v] of venues.entries())btn(this.tab,v.theme.home,()=>this.open(i));
   btn(header,'退出观战  ×',()=>this.leave(),'exit');
   const foot=box('court-foot','div',this.el);
   this.board=box('court-score','div',foot);
   this.board.innerHTML='<div class="match-teams"><div class="team-home"></div><div class="team-away"></div></div><div class="play-clock"><small></small><b></b><strong></strong></div>';
   const controls=box('court-nav','div',foot);
   this.camButton=btn(controls,'镜头 C',()=>this.cycle());
   this.rateButton=btn(controls,'慢放',()=>this.speed(this.rate===1?.35:1));
   this.freeze=btn(controls,'暂停',()=>this.speed(this.rate?0:1));
   btn(controls,'数据',()=>this.stats(true));btn(controls,'下一场',()=>this.next());
   this.readout=box('court-read','div',this.el);
   this.scorePanel=box('court-detail','div',this.el);
   this.scorePanel.hidden=true;
   btn(this.scorePanel,'返回  ×',()=>this.stats(false),'exit');
   this.scores=box('court-scores','div',this.scorePanel);
   this.hint.hidden=this.el.hidden=true
  },
  display(g,v){
   this.hint.textContent='X　'+v.theme.home+' · '+g.teams[0].title+' '+g.score[0]+'–'+g.score[1]+' '+g.teams[1].title+'　观战';
   if(!this.watching)return;
   const token=g.teams.map(t=>t.id).join('.');
   if(token!==this.caption){
    this.caption=token;
    this.badge.textContent='J I U L O N G H U   /   0'+(v.i+1);
    this.subtitle.textContent=v.title+'　·　第 '+(g.leg+1)+' 场';
    this.el.style.setProperty('--court',v.theme.accent);
    for(let [i,k] of [...this.tab.children].entries())k.classList.toggle('current',i===v.i);
    for(let i=0;i<2;i++){
     const b=this.board.querySelector(i?'.team-away':'.team-home'),a=g.teams[i];
     b.style.setProperty('--club',a.bg);b.style.setProperty('--stripe',a.accent);
     b.innerHTML='<i>'+a.short+'</i><b>'+a.title+'</b><span>'+(i?'客':'主')+'</span><strong>0</strong>'
    }
   }
   this.freeze.textContent=this.rate?'暂停':'继续';
   this.rateButton.textContent=this.rate===.35?'原速':'慢放';
   this.camButton.textContent=['转播','场边','全场','跟拍'][this.cam]+'  C';
   const q=this.board.querySelector('.play-clock');
   q.children[0].textContent=g.mode==='final'?'终场':g.mode==='pause'?'节间':g.label;
   q.children[1].textContent=g.clock;
   q.children[2].textContent=['shot','net','board','free','pause','final'].includes(g.mode)?'–':g.shortClock;
   for(let i=0;i<2;i++){
    const b=this.board.querySelector(i?'.team-away':'.team-home');
    b.lastElementChild.textContent=g.score[i];b.classList.toggle('attack',i===g.off)
   }
   const e=g.event,dead=g.mode==='final';
   this.readout.classList.toggle('called',e?.type==='score');
   this.readout.textContent=dead?e.text+'　·　即将迎战下一队':g.time-e.t<3.22?e.text:g.teams[g.off].title+'　·　'+g.teams[g.off].identity;
   if(this.box)this.refreshBox()
  },
  stats(value){
   if(value===this.box)return;
   this.scorePanel.hidden=!value;
   if(value){this.prior=this.rate;this.speed(0);this.refreshBox()}
   else this.speed(this.prior??1)
  },
  refreshBox(){
   const g=this.g;
   if(!g)return;
   const content=g.teams.map((t,i)=>{
    const row=p=>{let a=p.box;return '<tr><th>'+String(p.num).padStart(2,'0')+'  '+p.name+'<small> '+CourtMatch.roles[p.role]+'</small></th><td>'+a.points+'</td><td>'+a.reb+'</td><td>'+a.ast+'</td><td>'+a.stl+'</td><td>'+a.blk+'</td><td>'+a.fg+'/'+a.fga+'</td><td>'+a.threes+'/'+a.longs+'</td><td>'+a.ft+'/'+a.fta+'</td></tr>'};
    return '<h3 style="border-color:'+t.accent+'">'+t.city+t.title+'　'+g.score[i]+'</h3><table><thead><tr><th>球员</th><th>得分</th><th>篮板</th><th>助攻</th><th>抢断</th><th>盖帽</th><th>投篮</th><th>三分</th><th>罚球</th></tr></thead><tbody>'+g.group(i).map(row).join('')+'</tbody></table>'
   }).join('');
   const next=teams[(this.index+(g.leg?1:2))%3];
   const end='<p>每节 12 分钟 · 下场对手 '+next.city+next.title+' · 虚构阵容'+(this.index===2?' · 球场位置示意':'')+'</p>';
   if(this.report!==content+end)this.scores.innerHTML=this.report=content+end
  }
 };
 return app
})();
