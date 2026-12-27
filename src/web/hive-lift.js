'use strict';
// A single cabin moves between B5 and L3. The car, sills and landing
// panels are in the same local coordinate system as the curved walkways.
class HiveJourney{
 constructor(r,x,z,floors,labels){
  Object.assign(this,{r,x,z,floors,labels,moving:null,reached:-1});
  const shell=0x9a7563,lip=0x463631,rail=0x594338;
  const c=canvas(256,512),g=c.createLinearGradient(0,0,256,13);
  for(let [t,v] of [[0,'#402e24'],[.037,'#8e7862'],[.327,'#d0c2aa'],[.641,'#a19583'],[.924,'#c4b397'],[.977,'#674f40'],[1,'#34241e']])g.addColorStop(t,v);
  c.fillStyle=g;c.fillRect(0,0,256,512);
  for(let j=0;j<656;j++){
   c.fillStyle=j%2?'#f5e5bd16':'#3423190b';c.fillRect(r.rand()*256,0,.79,512)
  }
  c.fillStyle='#392d2649';
  for(let i of [9,13,247,250])c.fillRect(i,0,1.6,512);
  const leaf=new T.MeshBasicMaterial({map:texture(c)});
  const panels=this.panels=new T.InstancedMesh(new T.BoxGeometry(.906,2.364,.062),leaf,16);
  panels.name='Hive · brushed landing doors';panels.frustumCulled=false;panels.userData.live=true;
  this.matrix=new T.Matrix4();r.root.add(panels);
  for(let i=0;i<8;i++){
   let y=floors[i];
   this.open(i,0);
   const w=4.865;
   r.box(x,y+3.29,z,w,1.852,.446,shell);
   r.box(x,y+3.992,z-.604,6.44,.555,3.679,lip);
   r.box(x,y+3.851,z+.518,5.77,.143,1.789,rail);
   r.lamp(x,y+3.757,z+.93,4.513,.052,.128,0xffe5ae);
   r.box(x,y+2.413,z+.203,2.119,.136,.173,lip);
   for(let j of [-1,1]){
    r.box(x+j*1.691,y+1.216,z,1.466,2.475,.456,shell);
    r.box(x+j*.971,y+1.217,z+.2,.124,2.45,.173,lip);
    r.box(x+j*1.736,y+.132,z+.214,1.431,.261,.084,rail);
    r.box(x+j*2.446,y+2.218,z-1.933,.174,4.427,4.227,shell);
    r.box(x+j*2.424,y+2.103,z+.23,.089,4.1,.11,lip);
    r.box(x+j*1.514,y+2.964,z+.238,1.615,.038,.052,lip);
    r.box(x+j*1.63,y+1.729,z+.234,.031,2.979,.035,rail)
   }
   r.box(x,y+.022,z+.084,1.942,.048,.873,0xbfa480);
   r.box(x+1.325,y+1.229,z+.271,.241,.626,.079,lip);
   for(let j of [-1,1])r.lamp(x+1.32,y+1.244+j*.098,z+.317,.074,.076,.026,j>0?0xffdb86:0xd6b792);
   r.print.sign(labels[i],x-1.681,y+1.778,z+.274,1.012,.921,0,'#593627','#fff2dc');
   r.print.sign('LIFT    /    '+labels[i],x,y+2.76,z+.288,1.345,.365,0,'#211a17','#ffda92');
   if(i<=1)r.print.sign(i?'TUTORIAL   ←':'THE  HIVE',x+1.734,y+1.911,z+.274,1.201,.267,0,'#563c31','#fff1e0');
   r.hit(x,y,z-1.771,5.071,4.192,4.18);
   r.shade(x,y,z+.444,5.37,.236,.524,.466)
  }
  const car=this.car=new T.Group();car.visible=false;car.name='Hive · cabin';car.userData.live=true;r.root.add(car);
  car.position.set(x,0,z-1.531);
  const stage=(parent,rows)=>{
   const obj=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),rows.length);
   let mat=new T.Matrix4();
   for(const [i,[u,v,w,b,h,d,c]] of rows.entries()){
    obj.setMatrixAt(i,mat.makeScale(b,h,d).setPosition(u,v,w));obj.setColorAt(i,new T.Color(c))
   }
   obj.frustumCulled=false;parent.add(obj);return obj
  };
  let parts=[
   [0,-.047,0,3.2,.097,3.446,0x50423b],[0,2.67,0,3.2,.078,3.165,0xa18e75],
   [0,1.33,-1.489,3.25,2.763,.105,0x6b5141],[0,1.584,-1.414,1.895,1.126,.085,0x38281f],
   [0,.883,-1.297,2.764,.063,.086,0xd1c9b4],[0,2.618,0,2.36,.028,2.133,0xf2dfc7]
  ];
  for(let j of [-1,1]){
   parts.push([j*1.456,1.347,0,.092,2.705,3.33,0x8b7763],[j*1.352,.883,0,.067,.061,2.643,0xe0d8c4],
    [j*1.393,1.798,-.26,.028,1.194,2.093,0x56443a],[j*1.297,2.512,0,.117,.101,2.778,0xfff5dc],
    [j*1.263,1.228,1.284,.755,2.481,.133,0x5e4c41]);
   for(let m=0;m<4;m++)parts.push([j*1.36,1.82,-1.276+.544*m,.047,1.196,.019,0xbd9d6d])
  }
  stage(car,parts);
  const cover=this.cover=new T.Group();car.add(cover);
  stage(cover,[[0,1.312,1.25,2.491,2.635,.098,0x967c60],[0,1.736,1.184,1.786,1.039,.07,0x322219]]);
  this.ctx=canvas(512,268);this.sign=texture(this.ctx);
  const display=new T.MeshBasicMaterial({map:this.sign});
  this.screens=[];
  for(let j of [-1,1]){
   const m=new T.Mesh(new T.PlaneGeometry(1.63,.875),display);
   m.position.set(0,j>0?1.712:1.577,j>0?1.14:-1.371);m.rotation.y=j>0?PI:0;
   this.screens.push(m);
   (j>0?cover:car).add(m)
  }
 }
 open(i,k){
  for(let j of [-1,1]){
   this.matrix.makeTranslation(this.x+j*(.456+.93*k),this.floors[i]+1.195,this.z+.066);
   this.panels.setMatrixAt(2*i+(j+1)/2,this.matrix)
  }
  this.panels.instanceMatrix.needsUpdate=true
 }
 display(n){
  if(n===this.reached)return;
  this.reached=n;
  const c=this.ctx;
  c.fillStyle='#211913';c.fillRect(0,0,512,268);
  c.fillStyle='#efc98e';c.font='bold 23px Arial';c.textAlign='center';c.textBaseline='middle';
  c.fillText('UOB   INNOVATION   HUB',256,34);
  c.font='bold 156px Arial';c.fillStyle='#fff9e2';c.fillText(this.labels[n],256,143);
  c.fillStyle='#c9c5b2';c.font='bold 25px Arial';c.fillText(n===0?'ATRIUM':n===1?'TUTORIAL   ROOM':n===7?'SKY   GALLERY':'THE   HIVE',256,239);
  this.sign.needsUpdate=true
 }
 nearby(){
  const p=Venues.local(this.r.site,camera.position);
  if(p.z<this.z-.27||p.z>this.z+4.878||Math.abs(p.x-this.x)>2.974)return null;
  const i=this.floors.findIndex(y=>Math.abs(p.y-1.78-y)<.48);
  return i<0?null:{p,i}
 }
 menu(){
  const here=this.nearby();
  if(!here||this.moving||!walking||!openPanel('hiveLift','The Hive · '+this.labels[here.i],true))return;
  const msg=document.createElement('p');msg.className='streetTag';msg.textContent='中庭在 B5，L1 是从底层数起的第六层。';panel.append(msg);
  for(let i of [0,1,7,6,5,4,3,2]){
   if(i===here.i)continue;
   const label=i===0?'中庭 · 返回街面':i===1?'弧形教室':i===7?'高层采光廊':'中庭回廊';
   const b=button(panel,this.labels[i]+'  ·  '+label,()=>this.board(i),[0,1,7].includes(i)?'row streetActive':'row',i===1?'出门向右，沿弧形玻璃找入口':i===7?'从顶层俯瞰中庭':'');
   b.dataset.hiveFloor=this.labels[i]
  }
 }
 board(dest){
  const here=this.nearby();
  if(!here||!walking||this.moving||Venues.seat||here.i===dest||!this.labels[dest])return;
  closePanel();manual();Journey.clearInput();Journey.abortRoute(true);
  const {i:from,p}=here;
  const walk=clamp(Math.hypot(p.x-this.x,p.z-this.z+1.468)/1.967,1.69,3.47);
  this.moving={from,dest,p,dir:yaw,pitch,time:0,walk,ride:1.581+Math.abs(from-dest)*.438};
  this.car.visible=true;this.display(from);
  this.step(0);notice('电梯前往 '+this.labels[dest])
 }
 step(dt){
  const m=this.moving;if(!m)return;
  const space=2.091*Math.tan(camera.fov*rad*.5)*camera.aspect;
  for(const label of this.screens)label.scale.setScalar(clamp(space*.844/1.63,.212,1));
  const {p,from,dest,walk,ride}=m,r=this.r;
  const t=m.time+=dt,close=walk+.566,go=close+.649,arrive=go+ride,finish=arrive+3.372;
  const ease=(a,b)=>{const v=clamp((t-a)/(b-a),0,1);return v*v*(3-2*v)};
  const mid=ease(go,arrive),back=ease(arrive+.612,finish-.183);
  this.open(from,ease(.011,.746)*(1-ease(close,go-.04)));
  this.open(dest,ease(arrive,arrive+.689)*(1-ease(finish-.93,finish)));
  const height=lerp(this.floors[from],this.floors[dest],mid);
  this.car.position.y=height;this.cover.visible=t>go-.036&&t<arrive+.034;
  this.display(Math.round(lerp(from,dest,mid)));
  const start=this.z+1.044,inFront=lerp(p.z,start,ease(0,walk*.603));
  const x=lerp(p.x,this.x,ease(.006,walk*.621));
  const z=lerp(inFront,this.z-1.454,ease(walk*.453,close))+(1.454+2.589)*back;
  const v=r.v(x,height+1.78,z);
  walkPhase+=Math.hypot(v.x-camera.position.x,v.z-camera.position.z)*2.774;
  camera.position.copy(v);velocity.set(0,0,0);
  yaw=m.dir+Motor.turn(m.dir,r.site.angle)*ease(0,walk*.58)+PI*ease(close-.137,go+.76);
  if(dest===1)yaw+=PI*.432*ease(finish-1.641,finish-.021);
  pitch=lerp(m.pitch,-.051,ease(0,.79))-.067*back;
  if(t>=finish)this.leave(dest)
 }
 leave(i){
  this.stop();
  camera.position.copy(this.r.v(this.x,this.floors[i]+1.78,this.z+2.589));
  yaw=this.r.site.angle+PI+(i===1?PI*.432:0);
  pitch=-.118;velocity.set(0,0,0);Journey.clearInput();Avatar.range=0;Avatar.teleport=true;
  notice('已到 '+this.labels[i]+(i===0?' · 前方是街面中庭':i===1?' · 沿玻璃墙前往弧形教室':' · 靠近电梯可以再选楼层'))
 }
 abort(){if(this.moving)this.leave(this.reached)}
 stop(){
  if(this.moving){this.open(this.moving.from,0);this.open(this.moving.dest,0)}
  this.car.visible=false;this.moving=null
 }
}
