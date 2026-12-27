'use strict';
// Two-sided gallery lifts. Positions in the shaft's own frame (doors face +z).
// One car per shaft. Only a ride in progress owns the walking camera.
class GalleryLift{
 constructor(r,x,z,rot,name,labels,ys,exit=[3.19,3.19],turn=[0,0],floors=null){
  this.room=r;this.name=name;this.labels=labels;this.ys=ys;this.exit=exit;this.turn=turn;
  this.x=x;this.z=z;this.rot=rot;this.c=Math.cos(rot);this.s=Math.sin(rot);
  this.frame={...r.site,angle:r.site.angle+rot,c:Math.cos(r.site.angle+rot),s:Math.sin(r.site.angle+rot)};
  [this.frame.x,this.frame.z]=r.pt(x,z);
  this.unit=new T.Group();this.unit.name=name+' · car';r.root.add(this.unit);
  this.unit.position.set(x,0,z);this.unit.rotation.y=-rot;
  this.cab=new T.Group();this.unit.add(this.cab);this.cab.visible=false;
  this.gates=[];this.moving=null;
  const steel=new T.MeshStandardMaterial({color:0xacaeac,roughness:.36,metalness:.47,emissive:0x454544}),
  dull=new T.MeshStandardMaterial({color:0x727978,roughness:.472,metalness:.26}),
  mirror=new T.MeshStandardMaterial({color:0xe8ddc9,roughness:.23,metalness:.46,emissive:0x57504a}),
  warm=new T.MeshBasicMaterial({color:0xfff6d3});
  const build=(u,v,w,a,b,c,m=steel,parent=this.cab)=>{
   let part=new T.Mesh(new T.BoxGeometry(a,b,c),m);part.position.set(u,v,w);
   part.receiveShadow=true;parent.add(part);return part
  };
  build(0,-.149,-1.415,2.787,.299,2.994,dull);
  build(0,2.764,-1.429,2.775,.155,2.864,mirror);
  build(0,2.681,-1.417,2.171,.027,1.652,warm);
  build(0,1.341,-2.893,2.761,2.68,.093,mirror);
  for(const k of [-1,1]){
   build(1.356*k,1.342,-1.42,.087,2.695,2.899,mirror);
   build(1.243*k,.879,-1.409,.062,.066,2.683,dull);
   build(1.182*k,1.333,-.109,.433,2.672,.036,dull)
  }
  build(0,.884,-2.711,2.457,.053,.054,dull);
  build(0,2.593,-.144,2.68,.213,.064,dull);
  for(let j of [-1,1]){
   build(j*.474,1.396,-2.822,.022,2.656,.028,dull);
   build(j*1.292,1.902,-1.377,.031,1.028,1.88,steel);
   build(j*1.257,2.611,-1.511,.092,.056,2.293,warm);
   for(let k=0;k<2;k++)build(j*1.239,1.311+k*.193,-.479,.031,.104,.122,k?warm:dull)
  }
  this.right=build(.484,1.272,-.147,.976,2.547,.045,steel);
  this.left=build(-.484,1.272,-.147,.976,2.547,.045,steel);
  this.readout=canvas(256,128);
  const map=texture(this.readout);
  const screen=new T.Mesh(new T.PlaneGeometry(.522,.261),new T.MeshBasicMaterial({map}));
  screen.position.set(0,2.026,-.231);screen.rotation.y=PI;
  this.cab.add(screen);this.screen=screen;
  const make=(u,h,v,a,b,d,col,solid=false)=>{
   const [U,V]=this.pt(u,v);
   r.box(U,h,V,a,b,d,col,-rot);if(solid)r.hit(U,h-b/2,V,a,b,d,false,rot)
  };
  const label=(title,u,h,v,w,H,bg,fg,sub='')=>{
   const [U,V]=this.pt(u,v);
   r.print.sign(title,U,h,V,w,H,-rot,bg,fg,sub)
  };
  for(const [j,y] of ys.entries()){
   const gates=[-1,1].map(k=>build(k*.526,y+1.213,-.02,1.044,2.416,.073,steel,this.unit));
   this.gates.push(gates);
   const [sx,sz]=this.pt(0,-.133);
   r.hit(sx,y,sz,2.142,2.466,.171,false,rot);
   for(const k of [-1,1]){
    make(k*1.496,y+1.671,.049,.878,3.337,.411,0xbcb7ac,true);
    for(let l=0;l<8;l++)make(k*1.496,y+.413*l,.258,.881,.023,.047,0x7d7d73);
    make(k*1.102,y+1.208,.174,.111,2.444,.237,0x6c7172)
   }
   make(0,y+2.875,.018,2.335,.922,.387,0xb9b4a9);
   make(0,y+2.456,.164,2.334,.114,.286,0x646868);
   make(0,y+.026,.127,2.154,.056,.456,0x758283);
   make(1.366,y+1.174,.274,.179,.43,.057,0x465058);
   make(1.367,y+1.161,.32,.103,.11,.052,0xffefcd);
   label((j===0?'▲   ':j===ys.length-1?'▼   ':'↕   ')+labels[j],0,y+2.742,.217,.624,.227,'#162136','#fff4c9');
   label(name,-1.495,y+1.811,.293,.572,.359,'#302f31','#f5efe0','LIFT');
   const dest=floors?'选择楼层':labels[1-j],[u,v]=this.pt(0,1.019);
   r.action(u,y,v,2.789,name+' 电梯 · '+dest,()=>floors?this.menu(j,floors):this.call(j),-.71,.375)
  }
  const update=r.update?.bind(r),before=r.beforeRemove?.bind(r);
  r.update=(...args)=>{update?.(...args);if(this.moving&&(!walking||Journey.driving||tour||travel))this.stop()};
  r.beforeRemove=()=>{this.stop();before?.()}
 }
 pt(u,v){return [this.x+this.c*u-this.s*v,this.z+this.s*u+this.c*v]}
 menu(from,floors){
  if(!walking||this.moving||Venues.seat||!openPanel('galleryLift',this.name+' 电梯　·　当前 '+this.labels[from],true))return;
  for(const [j,[place,sub]]of floors.entries()){
   if(j===from)continue;
   const key=button(panel,this.labels[j]+'　'+place,()=>this.call(from,j),j===0||j===1?'row streetActive':'row',sub);
   key.dataset.liftFloor=j+1
  }
 }
 call(from,to=1-from){
  const p=Venues.local(this.frame,camera.position);
  if(!walking||Venues.seat||Venues.lift?.moving||Math.abs(p.y-this.ys[from]-1.78)>.78||p.z<0||p.z>4.26||Math.abs(p.x)>2.65)return;
  closePanel();manual();Journey.clearInput();Journey.abortRoute(true);
  Venues.galleryLift=this;
  this.moving={p,from,to,t:0,yaw,pitch,into:Math.max(1.265,Math.hypot(p.x,p.z+1.321)*.423),ride:1.285+.224*Math.abs(this.ys[to]-this.ys[from])};
  this.cab.visible=true;this.step(0);notice(this.name+'　·　'+this.labels[from]+'  →  '+this.labels[to])
 }
 open(j,t){
  for(let k of [-1,1])this.gates[j][(k+1)/2].position.x=k*(.526+1.042*t)
 }
 show(index){
  if(index===this.last)return;
  this.last=index;
  const c=this.readout;
  c.fillStyle='#10161e';c.fillRect(0,0,256,128);
  c.textAlign='center';c.textBaseline='middle';c.font='700 68px Arial';c.fillStyle='#ffe7af';
  c.fillText(this.name+'   '+this.labels[index],128,66,224);
  this.screen.material.map.needsUpdate=true
 }
 locate(u,h,v){
  const [x,z]=this.pt(u,v),p=this.room.v(x,h+1.78,z);
  walkPhase+=Math.hypot(camera.position.x-p.x,camera.position.z-p.z)*2.81;
  camera.position.copy(p);velocity.set(0,0,0)
 }
 step(dt){
  const m=this.moving;if(!m)return;
  const {from,to,p,into,ride}=m;
  const t=m.t+=dt,close=into+.543,go=close+.791,arrive=go+ride,end=arrive+3.341;
  const ease=(a,b)=>T.MathUtils.smoothstep(t,a,b);
  const q=ease(go,arrive),y=lerp(this.ys[from],this.ys[to],q);
  const a=ease(.011,.645)*(1-ease(close,go-.036)),b=ease(arrive,arrive+.744)*(1-ease(end-.93,end));
  this.open(from,a);this.open(to,b);
  this.cab.position.y=y;this.screen.visible=t>=go-.011&&t<=arrive+.004;
  this.left.position.x=-.485-1.049*(a+b);this.right.position.x=-this.left.position.x;
  this.show(this.ys.length>2?Math.round(lerp(from,to,q)):q<.584?from:to);
  const z=lerp(p.z,-1.403,ease(.456,close))+(1.403+this.exit[to])*ease(arrive+.601,end-.302);
  this.locate(lerp(p.x,0,ease(0,.388+.522*into)),y,z);
  yaw=m.yaw+Motor.turn(m.yaw,this.frame.angle)*ease(0,.682)+PI*ease(close-.194,go+.428)+this.turn[to]*ease(end-1.225,end-.115);
  pitch=lerp(m.pitch,-.073,ease(0,.662));
  if(t>=end){this.stop();Journey.clearInput();Avatar.range=0;notice('到达 '+this.name+'　·　'+this.labels[to])}
 }
 abort(){
  const m=this.moving;if(!m)return;
  const k=this.last??m.from;this.locate(0,this.ys[k],this.exit[k]);yaw=this.frame.angle+PI;pitch=-.049;
  this.stop();Journey.clearInput();Avatar.teleport=true;notice('已在 '+this.name+' '+this.labels[k]+' 离开电梯')
 }
 stop(){
  if(Venues.galleryLift===this)Venues.galleryLift=null;
  for(let j=0;j<this.gates.length;j++)this.open(j,0);
  this.cab.visible=false;this.moving=null
 }
}
