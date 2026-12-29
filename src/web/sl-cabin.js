'use strict';
SLRoadster.prototype.trim=function(){
 const {PI,sin,cos}=Math,{list,mix,interp,dye}=VehicleForm;
 const B=this.frame,L=this.low;
 const base=(q,t)=>[q*(.79-.135*t),.865+.478*t-(.009+.027*t)*q*q,.717-.831*t-.15*q*q*(1-.52*t)-.021*Math.sin(PI*t)];
 B.patch(this.glass,L?12:24,9,(u,v)=>base(2*u-1,v));
 for(let s of [-1,1]){
  const A=list(10,t=>base(s,t));
  B.wire(this.piano,A,.042,10,11);
  B.oval(this.piano,A[A.length-1],[.043,.041,.045],null,14,7);
  B.oval(this.cloth,[s*.639,1.299,-.194],[.046,.034,.048],null,14,7);
  B.wire(this.chrome,A.map(([x,y,z])=>[x+.028*s,y+.012,z+.013]),.015,7,11);
  B.wire(this.cloth,A.map(([x,y,z])=>[x-.013*s,y-.014,z-.006]),.033,8,11);
  const f=this.form.body;
  const start=[s*.523,.881,.594];
  const mid=[s*.285,.9,.616];
  f.tube(this.piano,start,mid,.008,.006,6);
  f.tube(this.felt,[s*.514,.903,.6],[s*.058,.905,.645],.008,.007,7);
  const d=this.doors[s>0?0:1].part;
  d.box(this.upholstery,[s*.731,.684,-.156],[.052,.263,1.21],.024);
  d.box(this.carbon,[s*.72,.787,-.177],[.062,.073,1.28],.018);
  d.box(this.cloth,[s*.729,.837,-.162],[.072,.043,1.318],.019);
  d.box(this.piano,[s*.689,.566,-.168],[.151,.088,.77],.029);
  d.box(this.upholstery,[s*.677,.602,-.201],[.141,.048,.706],.019);
  d.box(this.steel,[s*.696,.713,.029],[.036,.039,.31],.017,[.196,0,0]);
  d.box(this.chrome,[s*.681,.718,.019],[.024,.022,.19],.01,[.2,0,0]);
  d.wire(this.nickel,[[s*.686,.814,.427],[s*.686,.805,.197],[s*.704,.81,-.319],[s*.726,.817,-.766]],.0052,5,12);
  if(!L){
   const a=s*.688;
   for(const [z,y,r] of [[.289,.583,.068],[.349,.751,.026]]){
    d.tube(this.steel,[a,y,z],[a+.037*s,y,z],r,r,22);
    d.ring(this.chrome,[a-.003*s,y,z],r,.004,[0,PI/2,0],21,5);
    for(let i=-4;i<=4;i++){
     const q=i/5,h=r*Math.sqrt(1-q*q)*.88;
     d.tube(this.carbon,[a-.002*s,y+r*q,z-h],[a-.002*s,y+r*q,z+h],.002,.002,4)
    }
   }
  }
 }
 const wind=list(22,t=>base(t*2-1,1));
 B.wire(this.piano,wind,.038,10,24);
 B.wire(this.cloth,wind.map(([x,y,z])=>[x,y-.007,z-.032]),.033,9,24);
 B.wire(this.nickel,wind.map(([x,y,z])=>[x,y+.023,z+.024]),.0071,6,24);
 B.wire(this.felt,list(20,t=>base(t*2-1,0)),.019,8,19);
 const mirror=B.child('SL · interior rear view',[0,1.201,-.174],[0,-.178,0]);
 mirror.box(this.piano,[0,0,0],[.235,.069,.038],.016);
 mirror.box(this.nickel,[0,0,-.017],[.217,.059,.012],.005);
 mirror.tube(this.carbon,[0,.008,.003],[0,.11,.106],.012,.02,8);
 this.rearMirror=mirror.node;
 for(const s of [-1,1])B.box(this.cloth,[s*.4,1.294,-.137],[.388,.028,.111],.011,[-.302,0,0]);
};
SLRoadster.prototype.cabin=function*(){
 const {PI,sin,cos,abs}=Math,{TAU,list,mix,interp,dye}=VehicleForm;
 const B=this.frame,L=this.low,f=this.form,black=this.felt,red=this.upholstery;
 const dark=this.carbon,bright=this.nickel,leather=this.cloth,chrome=this.chrome;
 const trim=f.material('SL · cabin line',0x6f85de,.34,.31,{emissive:0x4a49ff,emissiveIntensity:.66});
 this.ambient=trim;
 B.box(black,[0,.213,-.162],[1.51,.084,2.043],.028);
 B.box(black,[0,.584,-1.089],[1.507,.726,.234],.05);
 // Two small rear seats, with restraints, and an inset transmission tunnel.
 for(const s of [-1,1]){
  yield;
  const x=.357*s;
  B.box(this.quilt,[x,.416,-.859],[.55,.201,.323],.091);
  B.box(red,[x,.691,-1.017],[.553,.44,.187],.073,[.19,0,0]);
  B.box(this.cloth,[x,.938,-1.092],[.317,.167,.137],.058,[.228,0,0]);
  B.box(red,[x,.946,-1.021],[.242,.146,.069],.034,[.239,0,0]);
  B.box(this.steel,[s*.68,.768,-.942],[.065,.144,.082],.026,[-.226,0,0]);
  this.bucket(B,x)
 }
 B.box(this.cloth,[0,.388,-.192],[.253,.338,1.45],.042);
 B.box(this.upholstery,[0,.534,-.442],[.249,.078,.489],.033);
 B.box(this.piano,[0,.56,-.012],[.251,.032,.471],.015,[-.09,0,0]);
 B.box(this.steel,[0,.591,-.143],[.161,.069,.119],.03);
 for(let s of [1,-1]){
  yield;
  B.tube(chrome,[s*.066,.543,-.007],[s*.066,.582,-.007],.05,.054,17);
  B.tube(black,[s*.066,.58,-.007],[s*.066,.584,-.007],.048,.048,17);
  for(let i=0;i<4;i++)B.box(this.nickel,[s*.104,.573,-.197+.031*i],[.022,.012,.022],.004)
 }
 // The upper dashboard is continuous, without the silhouette of a hard roof.
 B.box(black,[0,.562,.466],[1.531,.411,.681],.06);
 B.box(this.cloth,[0,.798,.396],[1.59,.128,.573],.062,[-.007,0,0],2);
 B.box(this.upholstery,[0,.727,.191],[1.55,.184,.166],.061);
 B.box(this.piano,[0,.748,.122],[1.461,.11,.069],.03);
 B.box(this.nickel,[0,.797,.093],[1.469,.014,.021],.006);
 B.box(trim,[0,.787,.087],[1.446,.005,.007],.0022);
 for(let s of [1,-1]){
  yield;
  B.box(black,[s*.613,.862,.392],[.171,.014,.123],.006);
  for(let j=0;j<6;j++)B.box(dark,[.613*s,.869,.348+.018*j],[.15,.003,.009]);
  B.box(black,[.361*s,.864,.541],[.343,.007,.046],.003);
  B.wire(this.thread,[[s*.018,.857,.234],[s*.244,.862,.218],[s*.523,.861,.206],[s*.723,.85,.194]],.0017,4,14);
  for(let i=0;i<2;i++){
   const vent=B.child('SL · turbine vent',[s*(i?.653:.091),i?.791:.866,i?.124:.107],[.18,i?-.073*s:0,0]);
   const r=i?.058:.045;
   vent.tube(chrome,[0,0,-.044],[0,0,.017],r,r,20);
   vent.tube(black,[0,0,-.051],[0,0,-.044],r*.868,r*.87,20);
   vent.ring(bright,[0,0,-.052],r*.887,.0045,null,24,6);
   vent.ring(trim,[0,0,-.052],r*.693,.0023,null,21,4);
   for(let i=0;i<(L?6:10);i++){
    let a=TAU*i/(L?6:10);
    vent.tube(this.steel,[r*.731*sin(a+.206),r*.731*cos(a+.206),-.053],[r*.14*sin(a),r*.14*cos(a),-.055],.004,.003,5)
   }
   vent.tube(this.chrome,[0,0,-.059],[0,0,-.051],.0104,.0113,10)
  }
 }
 yield;
 // Instrument binnacle and portrait centre screen.
 const hood=B.child('SL · instruments',[.37,.807,.089],[.248,0,0]);
 hood.box(leather,[0,.003,.028],[.367,.136,.193],.042);
 hood.box(this.piano,[0,0,-.049],[.334,.136,.044],.015);
 hood.box(black,[0,.071,-.018],[.356,.031,.139],.014);
 const center=this.console=B.child('SL · centre stack',[0,.696,.041],[.441,-.119,0]);
 center.box(chrome,[0,0,.005],[.207,.276,.038],.015);
 center.box(this.piano,[0,0,-.004],[.202,.27,.031],.013);
 for(const x of [-.073,-.037,0,.037,.073])center.box(this.steel,[x,-.121,-.023],[.029,.014,.007],.003);
 this.screen=f.decal('SL · displays',1024,512,(ctx,w,h)=>{
  ctx.fillStyle='#09121a';ctx.fillRect(0,0,w,h)
 },{basic:true,toneMapped:false,alphaTest:0});
 const display=(parent,w,h,z,left,right)=>{
  const plane=new T.PlaneGeometry(w,h);
  const uv=plane.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setX(i,interp(left,right,uv.getX(i)));
  parent.add(this.screen,plane,[0,0,z],[0,PI,0])
 };
 display(hood,.31,.111,-.073,0,.61);
 display(center,.184,.23,-.021,.615,1);
 this.drawScreen(0,850,1);
 yield;
 // D-shaped double-spoke steering wheel on the same axis as the driver's wrists.
 const wheel=B.child('SL · steering shaft',[.37,.793,-.066],[.3491,0,0]);
 this.steering=wheel.child('steering_wheel').node;
 const steer=f.sets[f.sets.length-1];
 wheel.tube(dark,[0,0,0],[0,0,.228],.038,.051,15);
 const rim=(angle,r=.172)=>[r*cos(angle),Math.max(-.149,r*sin(angle)),0];
 steer.wire(leather,Array.from({length:44},(_,i)=>rim(i*TAU/44)),.0195,10,L?32:56,true);
 steer.wire(this.thread,Array.from({length:44},(_,i)=>rim(i*TAU/44,.16).map((x,k)=>k===2?-.013:x)),.0016,4,48,true);
 steer.wire(red,list(6,t=>rim(PI*.5+(t-.5)*.143)),.0202,9,8);
 for(let s of [1,-1]){
  steer.box(this.steel,[s*.144,-.008,.057],[.034,.123,.012],.005,[0,0,-s*.394]);
  for(let i=0;i<2;i++){
   const y=.004-.026*i;
   steer.box(chrome,[s*.107,y-.006,0],[.123,.02,.026],.008,[0,0,s*(.069+.087*i)]);
   steer.box(this.piano,[s*.109,y-.007,-.01],[.098,.017,.014],.006,[0,0,s*(.069+.087*i)]);
   if(!L)for(let j=0;j<3;j++)steer.box(bright,[s*(.094+j*.018),y-.01+j*.002,-.019],[.008,.003,.002])
  }
  steer.tube(chrome,[s*.026,-.051,0],[s*.012,-.144,.003],.014,.008,8);
  steer.tube(this.piano,[s*.081,-.076,-.012],[s*.081,-.076,.011],.021,.024,15);
  steer.ring(s>0?trim:red,[s*.081,-.076,-.014],.019,.0022,null,15,5)
 }
 steer.tube(leather,[0,0,.023],[0,0,-.019],.075,.068,28);
 steer.ring(bright,[0,0,-.021],.067,.0025,null,28,4);
 this.emblem(steer,[0,0,-.022],.031,[0,PI,0]);
};

SLRoadster.prototype.bucket=function(B,x){
 const {PI,sin,cos}=Math,{list,interp}=VehicleForm;
 const L=this.low;
 const seat=B.child('SL · bucket seat',[x,.284,-.362]);
 seat.box(this.carbon,[0,-.055,.032],[.444,.118,.465],.055);
 seat.box(this.upholstery,[0,0,.089],[.462,.111,.501],.052,[-.052,0,0]);
 seat.box(this.quilt,[0,.044,.076],[.322,.041,.413],.019,[-.053,0,0]);
 const back=seat.child('SL · backrest',[0,.093,-.184],[-.204,0,0]);
 back.box(this.carbon,[0,.323,-.024],[.445,.686,.136],.067,null,2);
 back.box(this.upholstery,[0,.336,.018],[.437,.685,.106],.05);
 back.box(this.quilt,[0,.291,.069],[.29,.531,.046],.022);
 for(let side of [-1,1]){
  const pts=[[.16,.69,.041],[.224,.525,.078],[.232,.39,.087],[.217,.17,.133],[.212,.048,.149]];
  back.wire(this.upholstery,pts.map(([a,b,c])=>[side*a,b,c]),.057,10,L?7:13);
  back.wire(this.thread,pts.map(([a,b,c])=>[side*a,b,c+.057]),.0025,5,L?7:13);
  back.box(this.nickel,[side*.076,.605,.044],[.083,.033,.105],.015,[0,0,.18*side]);
  back.box(this.felt,[side*.076,.605,.052],[.069,.022,.098],.01,[0,0,.18*side]);
  seat.box(this.upholstery,[side*.205,.065,.073],[.114,.114,.459],.053,[-.068,0,-.112*side]);
  back.tube(this.steel,[side*.069,.655,-.008],[side*.069,.78,-.008],.014,.014,8)
 }
 back.oval(this.cloth,[0,.776,-.024],[.153,.133,.078],null,18,12);
 back.oval(this.upholstery,[0,.766,.017],[.147,.131,.084],[.071,0,0],20,14);
 back.oval(this.quilt,[0,.763,-.051],[.134,.128,.059],null,16,10);
 for(const s of [-1,1]){
  const arc=list(13,t=>[s*(.093+.056*sin(PI*t)),.684+.177*t,-.003]);
  back.wire(this.thread,arc,.0016,4,13);
  back.wire(this.steel,list(12,t=>[s*(.182+.025*sin(t*PI)),.052+.51*t,-.096]),.0042,5,12)
 }
 back.box(this.cloth,[0,.474,-.093],[.33,.269,.041],.019);
 back.box(this.piano,[0,.581,-.116],[.254,.037,.023],.011);
 back.box(this.nickel,[0,.59,-.127],[.218,.006,.004]);
 if(!L){
  const badge=this.form.stock['SL · seat crest']||this.form.decal('SL · seat crest',224,48,c=>{
   c.fillStyle='#e7b998';c.textAlign='center';c.textBaseline='middle';c.font='italic bold 42px Arial';
   c.fillText('/// AMG',112,26,200)
  });
  back.plane(badge,[0,.788,.101],.102,.022,[.018,0,0]);
  for(let i=-3;i<5;i++)for(let sign of [-1,1]){
   const low=Math.max(-.13,(.044-.214-i*.083)*.73),high=Math.min(.13,(.525-.214-i*.083)*.73);
   if(high-low<.009)continue;
   back.tube(this.upholstery,[low*sign,.214+i*.083+low/.73,.093],[high*sign,.214+i*.083+high/.73,.093],.002,.002,4)
  }
  for(let i=0;i<6;i++)seat.box(this.upholstery,[0,.063-.003*i,.247-.064*i],[.27,.008,.005])
 }
};
SLRoadster.prototype.drawScreen=function(speed,rpm,gear,path=null,nightMode=false){
 const tx=this.screen.map,ctx=tx.image.getContext('2d'),{PI,cos,sin}=Math;
 const ink='#ebf8ff',accent='#4aeaff',warm='#ff6947',dim='#78939e';
 const lab=(text,x,y,size,color=ink,weight='600')=>{
  ctx.fillStyle=color;ctx.font=weight+' '+size+'px "Segoe UI","Microsoft YaHei",sans-serif';ctx.fillText(text,x,y)
 };
 ctx.textAlign='center';ctx.textBaseline='middle';
 const bg=ctx.createLinearGradient(0,0,0,512);
 bg.addColorStop(0,'#021724');bg.addColorStop(.48,'#112933');bg.addColorStop(1,'#08121b');
 ctx.fillStyle=bg;ctx.fillRect(0,0,1024,512);
 ctx.save();ctx.scale(1,2.19);
 for(const [x,range,value,scale] of [[131,220,speed,20],[495,8,rpm*.001,1]]){
  const arc=(radius,stroke,width,fraction=1)=>{
   ctx.beginPath();ctx.lineWidth=width;ctx.strokeStyle=stroke;
   ctx.arc(x,121,radius,PI*.76,PI*(.76+1.48*fraction));ctx.stroke()
  };
  const t=Math.min(1,Math.abs(value/range));
  arc(102,'#617885',3);arc(94,'#253d4c',10);arc(94,x<260?accent:warm,9,t);
  for(let i=0;i<=range;i+=scale){
   const a=PI*(.76+1.48*i/range),q=cos(a),r=sin(a);
   lab(i,x+77*q,121+77*r,14,dim)
  }
  lab(range===220?Math.round(value):value.toFixed(1),x,112,48);
  lab(range===220?'km/h':'×1000',x,151,15,dim);
  const a=PI*(.76+1.48*t);
  ctx.strokeStyle=warm;ctx.lineWidth=4;ctx.beginPath();
  ctx.moveTo(x+42*cos(a),121+42*sin(a));ctx.lineTo(x+88*cos(a),121+88*sin(a));ctx.stroke()
 }
 lab('AMG',312,40,22,ink,'italic bold');lab(gear<0?'R':gear===0?'P':'D'+gear,312,108,51);
 lab(nightMode?'NIGHT':'COMFORT',312,175,17,accent);
 ctx.restore();
 ctx.fillStyle='#142b34';ctx.fillRect(627,0,397,512);
 ctx.save();ctx.beginPath();ctx.rect(628,62,396,375);ctx.clip();
 if(path)path(ctx);
 else{
  for(let k=0;k<11;k++){
   ctx.strokeStyle=k%2?'#2c4a57':'#385454';ctx.lineWidth=k%2?10:6;ctx.beginPath();
   ctx.moveTo(640+k*57,10);ctx.lineTo(462+k*57,500);ctx.stroke();
   ctx.beginPath();ctx.moveTo(585,k*60);ctx.lineTo(1140,k*60+91);ctx.stroke()
  }
  ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(811,369);ctx.lineTo(813,260);ctx.lineTo(749,221);ctx.lineTo(782,108);ctx.lineTo(935,131);ctx.strokeStyle=accent;ctx.lineWidth=12;ctx.stroke()
 }
 ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(814,250);ctx.lineTo(782,315);ctx.lineTo(814,301);ctx.lineTo(845,315);ctx.fill();ctx.restore();
 ctx.fillStyle='#071a20';ctx.fillRect(627,0,397,62);ctx.fillRect(627,435,397,78);
 lab('SL 63',714,33,25);lab('AMG',941,33,24,dim,'italic bold');
 lab('21°',684,478,36);lab('AUTO',824,478,23,accent);lab('21°',967,478,36);
 tx.needsUpdate=true
};
