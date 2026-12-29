'use strict';
// SL 63 R232. Original parametric surfaces, common to the game, studio and export.
// Dimensions reflect the roadster's proportions. Spline station columns are
// lengthwise position, maximum half-width, centre crown and fender crown.
class SLRoadster{
 static paints=[0x9a0b1b,0xdde5ec,0x074c54,0x161f2f,0x366cb5,0xf2b62c,0x545762,0xe1d6c4];
 static names=['熔岩红','高山银','碧海绿','曜石黑','远洋蓝','日光黄','石墨灰','月光沙'];
 static front=1.369;
 static back=-1.331;
 static arc=.397;
 static cowl=.548;
 static rear=-.903;
 static stations=[
  [-2.35,.765,.801,.799],[-2.238,.848,.863,.838],[-2.056,.896,.921,.88],
  [-1.76,.935,.954,.939],[-1.414,.955,.963,.967],[-1.202,.954,.952,.963],
  [-.912,.931,.927,.942],[-.569,.919,.899,.911],[-.08,.912,.879,.888],
  [.402,.909,.867,.866],[.674,.914,.862,.864],[.967,.926,.838,.878],
  [1.334,.946,.808,.876],[1.582,.94,.787,.838],[1.883,.916,.751,.788],
  [2.084,.884,.704,.72],[2.235,.843,.666,.664],[2.311,.804,.638,.621],[2.35,.76,.603,.569]
 ];
 constructor(opts={}){
  // Studio, export and an explicit vehicle request construct the same mesh
  // synchronously. A spare roadster may be assembled across idle periods.
  const jobs=this.assemble(opts);while(!jobs.next().done){}
 }
 static preview(opts){
  const part=Object.create(SLRoadster.prototype);
  return {part,steps:part.assemble(opts)}
 }
 *assemble(opts){
  const {Form,dye}=VehicleForm;
  const low=this.low=!!opts.low;
  const f=this.form=new Form('Mercedes-AMG SL 63 · Roadster',low);
  this.body=f.root;this.paintIndex=opts.color??0;
  this.roof=this.target=opts.closed?1:0;this.spoiler=0;
  this.paint=f.material('SL · clear lacquer',SLRoadster.paints[this.paintIndex],.224,.56,
   {clearcoat:.98,clearcoatRoughness:.122,envMapIntensity:1.17});
  const black=this.polymer=f.material('SL · satin',0xffffff,.595,.074);
  const bright=this.polished=f.material('SL · polished alloy',0xffffff,.211,.869,{envMapIntensity:1.34});
  const metal=this.alloy=f.material('SL · forged alloy',0xffffff,.317,.705);
  this.piano=dye(bright,0x282b32);
  this.rubber=dye(black,0x191a20);
  this.felt=dye(black,0x0d0f13);
  this.seam=dye(black,0x111014);
  this.chrome=dye(bright,0xd6d9da);
  this.nickel=dye(metal,0xc2c8cd);
  this.steel=dye(metal,0x414953);
  this.carbon=dye(metal,0x21242a);
  this.red=dye(bright,0x7f0013);
  this.glass=f.material('SL · laminated glass',0x244359,.097,.54,
   {transparent:true,opacity:.254,depthWrite:false,envMapIntensity:1.32,forceSinglePass:true});
  this.wrap=f.material('SL · leather',0xffffff,.677,.02);
  this.upholstery=dye(this.wrap,0x933b27);
  this.cloth=dye(this.wrap,0x242127);
  this.quilt=dye(this.wrap,0x622c22);
  this.thread=dye(this.wrap,0xdeb992);
  this.beam=f.material('SL · projector',0xd5e4f5,.165,.238,{emissive:0xa8caff,emissiveIntensity:.2});
  this.drl=f.material('SL · LED outline',0xf6feff,.154,.28,{emissive:0xd6ebff,emissiveIntensity:.72});
  this.stop=f.material('SL · brake',0xac0013,.218,.405,{emissive:0xff0208,emissiveIntensity:.67});
  this.redLed=f.material('SL · light blade',0xad0409,.226,.228,{emissive:0xff0809,emissiveIntensity:1.35});
  this.reverse=f.material('SL · reverse',0xa49198,.31,.51,{emissive:0xefeddf,emissiveIntensity:0});
  this.turn=[-1,1].map(s=>f.material('SL · signal '+s,0x632916,.32,.59,{emissive:0xff5500,emissiveIntensity:0}));
  this.doors=[];this.wheels=[];this.slots=[];
  this.frame=this.form.body;
  this.parts=new Map();
  yield;
  yield* this.makeBody();yield;
  yield* this.face();yield;
  this.decks();yield;
  this.wheelset();yield;
  this.trim();yield;
  yield* this.cabin();yield;
  this.canopy();yield;
  yield* f.flatten([this.steering,this.aero,this.sourceWheel,this.sourceWheel.children[0],
   ...this.doors.map(d=>d.node),...this.leaves,...this.quarters.flatMap(p=>[p.front,p.quarter])]);
  if(!opts.raw)yield* f.compress();
  this.cloneWheels();this.setRoof(this.roof);this.setOpen(0);
  this.light({parked:true})
 }
 get count(){return this.form.triangles}
 changeColor(index){
  this.paintIndex=index%SLRoadster.paints.length;
  this.paint.color.set(SLRoadster.paints[this.paintIndex])
 }
 static profile(z){return VehicleForm.section(this.stations,z)}
 static Z(z,r){
  const g=VehicleForm.smooth;
  return z-r**3.14*(.256*g(1.862,2.427,z)-.221*g(-1.788,-2.428,z))
 }
 static top(z,r,s,dy=0){
  const {interp,smooth}=VehicleForm;
  const [w,a,b]=this.profile(z),q=r;
  const front=smooth(.32,.97,z)*smooth(2.31,1.968,z);
  const rear=smooth(-1.17,-1.91,z);
  const valley=Math.exp(-(((q-.55)*8.9)**2));
  const g=smooth(.27,.906,q);
  const ridge=.0141*Math.exp(-(((q-.254)*12.7)**2));
  const knee=smooth(.861,1.038,q);
  const y=interp(a,b,g)-(.008+.009*front)*valley+ridge*front
    -(.082+.012*rear-.026*smooth(1.85,2.36,z))*knee-.00173*q;
  const r0=q-.024*smooth(.875,1.025,q);
  return [s*w*r0,y+dy,this.Z(z,q)]
 }
 static bottom(z){
  return .154+.08*VehicleForm.smooth(-1.62,-2.35,z)-.013*VehicleForm.smooth(1.76,2.35,z)
 }
 static side(z,y,s,dx=0){
  const {smooth}=VehicleForm;
  const c=this.top(z,1,1);
  const x=c[0],d=c[1]-y;
  const end =this.bottom(z);
  const low=smooth(.335,end,y);
  const bow=1-smooth(.41,.975,Math.abs(z+.034));
  const axle=Math.min(Math.abs(z-this.front),Math.abs(z-this.back));
  const flare=1-smooth(.366,.499,Math.hypot(axle,y-.36));
  const crimp=.012*Math.exp(-(((y-.254-.047*z)*18)**2));
  const v=smooth(0,.093,d);
  let wide=.019*(1-Math.exp(-Math.max(0,d)*19));
  wide+=v*(.016*flare-(.042+.026*bow)*smooth(.74,.245,y)-.008*low);
  wide+=v*bow*(crimp-.017*Math.exp(-(((y-.407+.032*z)*8)**2)));
  // Horizontal shoulder crease, pinched waist and a tucked undercut.
  const fin=(1-smooth(1.43,2.32,Math.abs(z)))*Math.exp(-(((y-.697-z*.013)*28)**2));
  wide+=v*(.006*fin-.016*bow*Math.exp(-(((y-.489-.014*z)*6.4)**2)));
  wide-=v*.086*smooth(-1.85,-2.39,z)*smooth(.81,.19,y);
  wide-=v*smooth(1.788,2.294,z)*(.041*smooth(.49,.18,y)+.021*Math.exp(-(((y-.451)*15)**2)));
  return [(x+wide+dx)*s,y,c[2],.69+.31*smooth(end,.48,y)]
 }
 static port(u,edge){return edge===0?this.rear+.321*(1-u)**1.87-.02*Math.sin(u*Math.PI):this.cowl-.073*(1-u)**1.5}
 static skin(z,l,s,dx=0,low=this.bottom(z)){
  return this.side(z,VehicleForm.interp(low,this.top(z,1,s)[1],l),s,dx)
 }
 static radiusAt(z){
  const g=VehicleForm.smooth;
  return (.846+.014*g(-.85,.6,z))*Math.sqrt(g(-1.407,-1.209,z)*g(.69,.479,z))
 }
 *makeBody(){
  const B=this.frame,A=SLRoadster;
  const {list,smooth,mix,interp}=VehicleForm;
  const low=this.low,p=this.paint;
  const sideSteps=low?9:17;
  const fixed=[[-2.35,-1.728,16],[-.934,-.903,2],[.548,.972,8],[1.766,2.35,16]];
  for(const s of [1,-1]){
   const outline=(a,b,lo=0)=>list(5,t=>A.skin(a,(1-lo)*t+lo,s));
   const hinge=[s*.879,.478,.524],node=this.form.branch(s===1?'door_FL':'door_FR',this.body,hinge);
   const door=node.child('SL · door panel',hinge.map(x=>-x));
   this.doors.push({node:node.node,part:door,side:s});
   const top=(b,fn,n)=>{
    const steps=low?Math.max(2,Math.round(n*.56)):n;
    b.patch(p,steps,low?13:24,(u,v)=>{
     const z=fn(u),r=interp(A.radiusAt(z),1,v);
     return A.top(z,r,s)
    },s<0)
   };
   const patch=(b,l,r,n,warp=false)=>{
    b.patch(p,low?Math.max(2,Math.round(n*.56)):n,sideSteps,(u,v)=>{
     const a=warp?l(v):l,e=warp?r(v):r;
     return A.skin(interp(a,e,u),v,s)
    },s>0);
    const a=warp?l(1):l,e=warp?r(1):r;
    top(b,u=>interp(a,e,u),n)
   };
   yield;
   for(const [a,b,n] of [fixed[0],fixed[3]])patch(B,a,b,n);
   patch(B,v=>-.934,v=>A.port(v,0),4,true);
   patch(door,v=>A.port(v,0),v=>A.port(v,1),24,true);
   patch(B,v=>A.port(v,1),v=>.972,10,true);
   for(const z0 of [A.front,A.back]){
    yield;
    const wheelZ=u=>z0-A.arc*Math.cos(Math.PI*u);
    const row=(u,r,dy=0)=>[z0-r*Math.cos(u*Math.PI),.36+dy+r*.993*Math.sin(u*Math.PI)];
    const arch=(u,r,dx)=>{let [z,y]=row(u,r);return A.side(z,y,s,dx)};
    const N=low?20:40;
    B.patch(p,N,low?5:9,(u,v)=>{
     const [z,y]=row(u,A.arc);
     return A.skin(z,v,s,0,y)
    },s>0);
    top(B,wheelZ,N);
    B.patch(p,N,3,(u,v)=>{
     const [z,y]=row(u,A.arc+.016*v);
     return A.side(z,y,s,.002+.0035*Math.sin(v*Math.PI))
    },s>0);
    B.patch(this.felt,N,2,(u,v)=>{
     const pt=arch(u,A.arc-.0009,.0032);
     pt[0]-=.36*s*v;return pt
    });
    for(let side of [-1,1]){
     const z=z0+side*A.arc;
     const bound=A.bottom(z);
     B.patch(this.felt,1,4,(u,v)=>{
      const pt=A.side(z,interp(bound,.36,v),s,-.36*u);
      return pt
     });
     B.patch(p,1,4,(u,v)=>A.side(z+side*.017*u,interp(bound,.36,v),s,.0027))
    }
    B.oval(this.felt,[s*.593,.395,z0],[.06,.359,.421],null,14,7)
   }
   yield;
   for(const j of [0,1]){
    const points=list(15,u=>A.skin(A.port(u,j),u,s,.001));
    points.push(...list(6,u=>A.top(A.port(1,j),1-u*.141,s,.00155)).slice(1));
    B.wire(this.seam,points,.0034,low?4:6,27);
   }
   // Door returns and weather seals.
   const dz=v=>[A.port(v,0),A.port(v,1)];
   for(const i of [0,1])door.patch(this.carbon,2,11,(a,v)=>{
    const pt=A.skin(dz(v)[i],v,s,-.002-a*.145);
    return pt
   });
   door.patch(this.cloth,15,5,(a,b)=>{
    const z=interp(...dz(b),a),top=A.top(z,A.radiusAt(z),s);
    return [s*(.718+.027*b),interp(.168,top[1],b),z,.45+.48*b]
   });
   door.patch(this.cloth,19,3,(u,v)=>{
    const z=interp(A.rear,A.cowl,u);
    return mix(A.top(z,A.radiusAt(z),s),[s*.746,A.top(z,A.radiusAt(z),s)[1]-.012,z],v)
   });
   const lip=list(23,u=>{
    const z=interp(A.rear,A.cowl,u);return A.top(z,A.radiusAt(z),s,.003)
   });
   door.wire(this.piano,lip,.016,7,20);
   door.wire(this.chrome,lip.map(([x,y,z])=>[x+.011*s,y+.003,z]),.0062,5,20);
   // Sill undercut and polished return.
   B.prism(this.carbon,[s*.881,.17,.019],[[-.922,-.046],[.920,-.042],[.889,.028],[-.713,.054],[-.911,.075]],.095,[0,Math.PI/2,0],.006);
   B.wire(this.steel,[[-.906,.137],[.017,.128],[.835,.125],[.937,.154]].map(([z,y])=>[.927*s,y,z]),.011,6,12);
  }
  B.box(this.felt,[0,.174,0],[1.529,.088,3.864],.025);
  for(const side of [1,-1]){
   yield;
   let zEnd=side*2.35;
   B.patch(this.paint,low?30:54,low?9:17,(u,v)=>{
    const signed=u*2-1,t=Math.abs(signed),s=Math.sign(signed)||1;
    const top=A.top(zEnd,t,s),bottom=A.bottom(zEnd);
    const y=interp(bottom,top[1],v);
    return A.endPoint(side,t,s,y)
   },side<0);
   B.patch(this.felt,low?14:22,2,(u,v)=>{
    let q=u*2-1;
    const pt=A.endPoint(side,Math.abs(q),Math.sign(q)||1,A.bottom(zEnd));
    return [pt[0],pt[1]+.005,pt[2]-v*.385*side]
   })
  }
 }
 static endPoint(direction,r,s,y,distance=0){
  const {smooth}=VehicleForm;
  const z=direction*2.35,front=direction>0;
  const top=this.top(z,r,s),edge=this.top(z,1,s);
  const lower=this.side(z,Math.min(edge[1],y),s);
  const v=smooth(top[1],.177,y),corner=1-r**6;
  let bowl=front?-.043*v+.019*Math.sin(v*5.68):-.022*v-.007*Math.cos(v*6.1)+.007;
  return [top[0]+(lower[0]-edge[0])*r,y,top[2]+direction*(bowl*corner+distance)]
 }
 static facePoint(direction,x,y,d=0){
  const s=x<0?-1:1;
  let r=Math.abs(x)/this.profile(direction*2.35)[0];
  for(let i=0;i<4;i++){
   const p=this.endPoint(direction,r,s,y,d);r+=Math.abs(x-p[0])*(Math.abs(x)>Math.abs(p[0])?1:-1)*1.257
  }
  return [x,y,this.endPoint(direction,r,s,y,d)[2]]
 }
}
