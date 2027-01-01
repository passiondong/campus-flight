'use strict';
// One wheel mesh shared by all four corners. The axle carrier and painted
// calliper follow the knuckle; the spokes, disc and tyre rotate independently.
SLRoadster.prototype.wheelset=function(){
 const {PI,cos,sin}=Math;
 const {dye,TAU}=VehicleForm;
 const L=this.low,f=this.form;
 const count=L?28:56;
 const carrier=this.frame.child('steer_FL',[.819,.356,SLRoadster.front]);
 const spin=carrier.child('wheel_FL');
 const tire=dye(this.polymer,0x202226),wall=dye(this.polymer,0x292b2e);
 const disc=dye(this.alloy,0x83827e),pad=dye(this.alloy,0xd68f29);
 const point=(x,r,a)=>[x,cos(a)*r,sin(a)*r];
 const band=(m,pts,N=count)=>{
  spin.patch(m,N,pts.length-1,(u,v,i,j)=>{
   const [x,r,c=1]=pts[j];
   return [...point(x,r,TAU*u),c]
  },true,true)
 };
 band(tire,[[-.124,.254,.22],[-.141,.316,.19],[-.131,.344,.45],[-.112,.356,.91],[.094,.356,1],[.109,.351],[.123,.34],[.133,.317],[.128,.286],[.125,.274],[.104,.257,.43]]);
 band(wall,[[.13,.321],[.133,.318],[.132,.302],[.131,.297],[.129,.291]]);
 if(!L){
  for(const x of [-.064,-.019,.036,.079])band(this.felt,[[x-.003,.3564],[x+.004,.3566]]);
  for(const r of [.306,.32,.333])band(this.rubber,[[.133,r],[.134,r+.0014]]);
  for(let j=0;j<48;j++){
   const a=TAU*j/48;
   for(let t of [-1,1]){
    spin.quad(this.felt,point(.04*t,.357,a),point(.108*t,.353,a+.056),
     point(.108*t,.353,a+.077),point(.04*t,.357,a+.014))
   }
  }
 }
 band(this.steel,[[-.125,.269],[-.122,.239,.29],[.094,.239,.73],[.123,.25,1]]);
 band(this.chrome,[[.093,.249],[.126,.254],[.127,.263],[.116,.269]]);
 band(this.piano,[[.122,.263],[.129,.267],[.122,.278],[.111,.277]]);
 band(this.nickel,[[.129,.265],[.13,.269]]);
 band(this.carbon,[[.052,.056],[.051,.196],[.036,.201],[.025,.199]]);
 band(disc,[[.051,.083],[.054,.09],[.054,.19],[.051,.194]],L?24:40);
 band(this.steel,[[.086,.055],[.085,.096],[.054,.096],[.054,.083]],24);
 if(!L)for(let j=0;j<28;j++)for(let i=0;i<3;i++){
  const a=TAU*(j+i*.17)/28,r=.121+.0286*i;
  spin.panel(this.felt,Array.from({length:6},(_,k)=>[.055,r*cos(a)+.005*cos(k*PI/3),r*sin(a)+.005*sin(k*PI/3)]))
 }
 carrier.box(pad,[.076,.016,-.16],[.071,.184,.075],.021,[-.05,0,0]);
 carrier.box(pad,[.072,.015,-.19],[.046,.183,.035],.015);
 if(!L)for(let j=-2;j<=2;j++)carrier.box(this.carbon,[.112,.012+j*.013,-.168],[.003,.006,j===0?.027:.021],.001,[.27,0,0]);
 // Sculpted ten-spoke Y wheels. Each flute has its own milled face.
 for(let k=0;k<10;k++){
  const a=TAU*k/10;
  for(let j of [-1,1]){
   const v=(t,w,d)=>point(.125+.012*t-.022*t*t+d,.056+.199*t,
     a+j*(.021+.106*t)+.066*t*w*.34+.106*w*(1-t)**2);
   spin.patch(this.piano,2,L?2:4,(u,t)=>v(t,u*2-1,.0012*4*u*(1-u)));
   if(!L)for(let s of [-1,1])spin.patch(this.steel,1,4,(u,t)=>v(t,s,-u*.032));
   spin.patch(this.nickel,1,L?2:5,(u,t)=>v(t,u*.63-.89,.002));
  }
 }
 spin.tube(this.steel,[.067,0,0],[.131,0,0],.078,.071,30);
 spin.tube(this.piano,[.132,0,0],[.141,0,0],.07,.063,28);
 if(!L)for(let i=0;i<5;i++){
  const a=i*TAU/5+PI/5;
  spin.tube(this.felt,point(.138,.051,a),point(.143,.051,a),.0105,.0105,9);
  spin.tube(this.nickel,point(.14,.051,a),point(.149,.051,a),.0073,.0068,6)
 }
 const star=spin.child('Hub mark',[.143,0,0],[0,PI/2,0]);
 star.ring(this.nickel,[0,0,.002],.034,.003,null,18,4);
 for(let i=0;i<3;i++){
  const a=i*TAU/3;
  const v=(x,y)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),.003];
  star.panel(this.chrome,[v(-.007,-.004),v(.007,-.004),v(0,.034)])
 }
 this.sourceWheel=carrier.node
};
SLRoadster.prototype.cloneWheels=function(){
 const root=this.sourceWheel;
 for(let q of ['FL','FR','RL','RR']){
  const ch=q==='FL'?root:root.clone(true),left=q[1]==='L',rear=q[0]==='R';
  ch.name='steer_'+q;
  const wheel=ch.children.find(o=>o.isGroup);wheel.name='wheel_'+q;
  ch.position.set((rear?.811:.819)*(left?1:-1),.356,rear?SLRoadster.back:SLRoadster.front);
  ch.scale.x=(left?1:-1)*(rear?1.083:1);
  if(ch!==this.sourceWheel)this.body.add(ch);
  this.wheels.push({wheel,hub:ch,front:!rear,side:left?1:-1,base:ch.quaternion.clone()})
 }
};
// Share a second wheel profile for compact on-screen tyres. Generate it
// from the same ten spokes, tread, hub and calliper as the near model.
// Only the two reflective alloys share a finish at this size.
SLRoadster.prototype.rollingParts=function(){
 if(this.rolling)return this.rolling;
 const {Form,dye}=VehicleForm;
 const model=Object.create(this);
 const f=model.form=new Form('SL · wheel profile',true);
 model.low=true;model.frame=f.body;
 for(const k of ['chrome','piano'])model[k]=dye(this.alloy,this[k].tint);
 model.wheelset();
 const hub=model.sourceWheel,wheel=hub.children[0];
 f.finish([hub,wheel]);f.compact();
 this.form.owned.push(...f.owned);
 const compact=[];
 const pair=(source,target)=>{
  for(const part of source.children){
   if(!part.isMesh)continue;
   const replacement=target.children.find(t=>t.isMesh&&t.material===part.material);
   // A novel trim must survive even if it has no matching compact part.
   if(replacement||part.material===this.polished)
    compact.push({part,original:part.geometry,small:replacement?.geometry})
  }
 };
 for(const rim of this.wheels){
  pair(rim.hub,hub);pair(rim.wheel,wheel)
 }
 return this.rolling=compact
};
SLRoadster.prototype.previewWheels=function(seconds,lock){
 for(const q of this.wheels){
  q.hub.quaternion.copy(q.base);if(q.front)q.hub.rotateY(lock);
  q.wheel.rotation.x=seconds
 }
};
