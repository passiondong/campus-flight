'use strict';
SLRoadster.prototype.emblem=function(node,p,r,rotation=null,disc=true){
 const {PI,cos,sin}=Math;
 const group=node.child('Three-pointed star',p,rotation);
 const chrome=this.chrome;
 if(disc)group.tube(this.piano,[0,0,-r*.116],[0,0,r*.003],r,r,38);
 group.ring(chrome,[0,0,.029*r],r*.935,r*.063,null,36,7);
 for(let k=0;k<3;k++){
  const a=2*k*PI/3,xy=(x,y,z)=>[r*(x*cos(a)-y*sin(a)),r*(y*cos(a)+x*sin(a)),r*z];
  const tip=xy(0,.95,.051),centre=xy(0,0,.187),ll=xy(-.128,-.072,.042),rr=xy(.128,-.072,.042);
  group.panel(chrome,[ll,centre,tip]);group.panel(this.nickel,[centre,rr,tip]);
  group.panel(this.chrome,[ll,rr,centre])
 }
};
SLRoadster.prototype.face=function*(){
 const A=SLRoadster,B=this.frame,L=this.low;
 const {list,loop,mix,cat,interp,smooth,dye}=VehicleForm;
 const {exp,PI,sin,cos,abs}=Math;
 const front=(x,y,d)=>A.facePoint(1,x,y,d);
 const back=(x,y,d)=>A.facePoint(-1,x,y,d);
 const metallic=dye(this.alloy,0x575d61);
 const chrome=this.chrome,black=this.felt,c=this.carbon;
 const oval=(x,y,w,h,n=4)=>loop(x-w*.5,y-h*.5,x+w*.5,y+h*.5,Math.min(w,h)*.33,n);
 const fill=(b,m,fn,top,bottom,depth,n=16,k=4,flip=false)=>{
  b.patch(m,n,k,(u,v)=>{
   const xy=mix(bottom(u),top(u),v);
   return fn(...xy,typeof depth==='function'?depth(u,v):depth)
  },flip)
 };
 const stroke=(m,path,fn,d,r=.005,N=0,closed=false,part=B)=>
  part.wire(m,path.map(([x,y])=>fn(x,y,d)),r,L?5:7,N||path.length,closed,.4);
 const layer=(sign,fn,silhouette,top,bottom,edges,depth)=>{
  fill(B,silhouette,fn,top,bottom,depth,28,6,sign<0);
  const a=list(19,top),b=list(19,bottom).reverse();
  for(const [m,d,r] of edges)stroke(m,[...a,...b],fn,d,r,60,true)
 };
 // The nose carries a deep rounded trapezoid, 14 tapered ribs and
 // a recessed lower splitter. The surfaces wrap with the front bumper.
 const cap=t=>[.514*(2*t-1),.598-.103*Math.abs(2*t-1)**3.69-.061*Math.abs(2*t-1)**14];
 const sill=t=>[.514*(2*t-1),.324+.018*Math.abs(2*t-1)**2+.069*Math.abs(2*t-1)**14];
 layer(1,front,black,cap,sill,[[this.piano,.011,.021],[this.chrome,.022,.0042]],.0057);
 yield;
 for(let j=0;j<5;j++){
  let v=.093+.187*j;
  stroke(this.carbon,list(20,u=>mix(sill(u),cap(u),v)),front,.008,.0027,23)
 }
 for(let side of [-1,1]){
  yield;
  for(let i=0;i<7;i++){
   const angle=.038+.0716*i;
   const upright=(t,w=0)=>{
    const x=(angle*(1.04-.115*t)+w)*side;
    const at=x/1.028+.5;
    const y=interp(sill(at)[1]+.002,cap(at)[1]-.005,t);
    return front(x,y,.015+.015*sin(PI*t))
   };
   B.patch(metallic,2,8,(u,v)=>upright(v,(u-.5)*.0196));
   B.wire(chrome,list(7,t=>{const p=upright(t,.001);p[2]+=.003;return p}),.0046,6,7);
  }
 }
 this.emblem(B,[0,.461,2.391],.122);
 const chin=t=>[.412*(2*t-1),.282-.032*abs(2*t-1)**4];
 const below=t=>[.484*(2*t-1),.163+.004*abs(2*t-1)**5];
 layer(1,front,this.felt,chin,below,[[this.piano,.018,.012]],.006);
 yield;
 for(let i=-3;i<=3;i++){
  const x=.114*i;
  stroke(c,[[x,.16],[x*.935,.278]],front,.011,.005,2)
 }
 const strip=(f,mat,y,dx,dz,a,b,r)=>{
  const q=list(36,t=>{
   const x=interp(a,b,t);
   const p=f(x,typeof y==='function'?y(x):y,dz);
   return p
  });B.wire(mat,q,r,dx,40)
 };
 strip(front,this.piano,x=>.139+.009*abs(x),8,.027,-.697,.697,.0236);
 strip(front,metallic,.135,5,.045,-.676,.676,.0043);
 // Rear valance, body seams, plate pocket and four rhombus exhaust tips.
 const rearVal=t=>[.686*(2*t-1),.416-.024*abs(t-.5)-.062*abs(2*t-1)**6];
 const rearLip=t=>[.672*(2*t-1),.223+.017*abs(t-.5)];
 layer(-1,back,this.carbon,rearVal,rearLip,[[black,.011,.015]],.0076);
 for(let x of [-.315,-.186,-.062,.062,.186,.315]){
  const [a,b,z]=back(x,.226,.02);
  B.prism(c,[x,.244,z+.115],[[-.134,-.014],[.134,-.051],[.155,.039],[-.106,.046]],.016,[0,PI/2,0],.004)
 }
 const binTop=t=>[.243*(2*t-1),.611];
 const binLow=t=>[.313*(2*t-1),.414];
 yield;
 layer(-1,back,this.steel,binTop,binLow,[[this.carbon,.015,.006]],.012);
 this.emblem(B,[0,.744,-2.357],.052,[0,PI,0],false);
 strip(back,this.seam,x=>.644-.031*x*x,5,.007,-.244,.244,.0036);
 for(let s of [1,-1]){
  yield;
  const intakeTop=t=>[s*(.463+.238*t),.295+.126*t+.052*sin(t*PI)-.028*t**10];
  const intakeFloor=t=>[s*(.52+.146*t),.162+.018*t-.003*sin(t*PI)];
  layer(s,front,black,intakeTop,intakeFloor,[[this.piano,.016,.019],[c,.033,.005]],.006);
  for(let i=0;i<3;i++){
   const u=(i+.68)/3.46;
   const a=intakeFloor(u),b=intakeTop(u+.081);
   stroke(this.steel,[a,b],front,.027,.012);
   stroke(this.piano,[a,b],front,.032,.009)
  }
  // A swept air curtain leads into the black sill ahead of the tyre.
  const corner=(z,y,dx=0)=>A.side(z,y,s,dx);
  const fold=(u,t,dx=0)=>corner(2.35-.583*u,interp(A.bottom(2.35-.583*u)+.006,.178+.046*u**2+.026*sin(PI*u),t),dx);
  B.patch(c,16,4,(u,v)=>fold(u,v,.0051),s>0);
  B.wire(this.piano,list(20,t=>fold(t,.062,.004)),.015,6,18);
  B.wire(metallic,list(17,t=>fold(t,.73,.007)),.0034,5,18);
  B.wire(this.piano,[front(s*.668,.148,.021),front(s*.686,.151,.016),fold(.052,.08,.007),fold(.132,.134,.005)],.016,7,10);
  const line=t=>corner(2.35-.183*t,.401+.018*sin(PI*t)-.037*t,.007);
  B.wire(this.seam,[front(s*.62,.428,.009),front(s*.669,.423,.01),...list(9,line)],.0031,5,21);
  B.patch(this.piano,8,12,(u,v)=>corner(2.134+.038*(1-v)+u*.078*(.14+sin(PI*v)**.54),.209+.184*v,.0038),s>0);
  B.wire(this.steel,list(11,v=>corner(2.143+.042*(1-v),.217+.158*v,.005)),.0047,5,11);
  stroke(this.piano,[[s*.413,.265],[s*.458,.275],[s*.51,.207],[s*.491,.164]],front,.036,.016,8);
  stroke(this.red,[[s*.403,.432],[s*.523,.437],[s*.635,.426]],back,.014,.012,10);
  stroke(this.redLed,[[s*.423,.431],[s*.52,.436],[s*.623,.425]],back,.017,.005,11);
  for(let i=0;i<2;i++){
   const x=s*(.424+.144*i),y=.313;
   const outline=loop(-.0605,-.034,.0605,.034,.012,3).map(([u,v])=>[x+u-s*v*.289,y+v]);
   B.panel(black,outline.map(([x,y])=>back(x,y,.031)),true);
   for(const [m,dep,r] of [[this.piano,.023,.017],[this.nickel,.035,.009],[chrome,.042,.003]]){
    stroke(m,outline,back,dep,r,23,true)
   }
   if(!L)for(let j=0;j<3;j++)stroke(c,[[x-s*.045,y-.016+j*.016],[x+s*.045,y-.016+j*.016]],back,.034,.002);
  }
  const end=A.side(-2.238,.342,s,.0026).slice(0,3);
  B.wire(c,[back(.623*s,.462,.007),back(.688*s,.431,.009),back(.701*s,.414,.008),end],.0039,5,12);
  yield;
  // Upper lamp surface rolls from the face around the corners.
  this.lighting(s)
 }
 yield;
 // Small badges are vector drawn so that there are no extra images to load.
 const badge=(name,text,x,w)=>{
  const mat=this.form.decal(name,320,60,(ctx)=>{
   ctx.fillStyle='#e9e7df';ctx.font='italic 900 48px Arial';
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,160,33,310)
  },{metalness:.7,roughness:.31});
  B.plane(mat,[x,.761,back(x,.761,.014)[2]],w,w*.19,[0,PI+x*.688,0])
 };
 badge('SL · series','SL 63',.399,.166);
 badge('SL · signature','/// AMG',-.385,.183);
 const plate=this.plateMaterial=this.form.decal('SL · plate',512,154,(ctx,w,h)=>{
  ctx.fillStyle='#111819';ctx.fillRect(0,0,w,h);
  ctx.fillStyle='#fdfdf9';ctx.strokeStyle='#c6cecf';ctx.lineWidth=4;ctx.strokeRect(6,6,w-12,h-12);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 100px Arial';ctx.fillText('SL   63',w*.5,76,430)
 });
 B.plane(plate,[0,.518,-2.369],.443,.133,[0,PI,0]);
 B.plane(plate,[0,.281,2.391],.379,.104);
 for(let s of [-1,1])B.box(this.beam,[.177*s,.605,-2.349],[.053,.009,.024],.003)
};
SLRoadster.prototype.lighting=function(s){
 const A=SLRoadster,B=this.frame,{PI,sin,cos}=Math;
 const {list,mix,interp,smooth,dye}=VehicleForm;
 // A lamp is a family of nested lens contours projected onto the crown
 // of the fender. Real reflectors and light guides sit above the bezel.
 const lf=(u,v,h=0)=>{
  // In cross section the lens runs across the hood fillet, the leading
  // radius and then the steep surface of the front bumper.
  const sX=.663+.31*u;
  const fromZ=2.33-.235*u-.197*u*u;
  const rimX=Math.min(1,.689+.489*u);
  const rimZ=2.35-.441*Math.max(0,(u-.638)/.362)**.796;
  const k=Math.min(1,(1-v)/.713);
  const z=interp(fromZ,rimZ,k),r=interp(sX,rimX,k);
  const onCrown=A.top(z,r,s);
  const down=(1-v-.713)/.287;
  let pt=onCrown;
  if(down>0){
   const delta=(.002+.033*(1-smooth(.223,.817,u)))*Math.max(0,Math.sin(Math.min(1,u/.942)*PI))**.74;
   const y=onCrown[1]-down*delta;
   pt=r>=.999?A.side(z,y,s):A.endPoint(1,r,s,y)
  }
  const shift=h+.007;
  pt[0]+=s*shift*(.16+.838*smooth(.14,.933,u));
  pt[1]+=shift*(down>0?.29:.86);
  pt[2]+=shift*(1-.8*u);
  return pt.slice(0,3)
 };
 const light=(m,fn,w,n=22,closed=false)=>B.wire(m,list(n,fn),w,6,n,closed);
 const hot=dye(this.polished,0x8c99a3);
 B.patch(this.piano,38,13,(u,v)=>lf(u,v),s>0);
 const a=list(34,t=>lf(t,0)),b=list(34,t=>lf(1-t,1));
 B.wire(this.seam,[...a,...b],.0061,6,82,true,.25);
 B.patch(this.felt,33,9,(u,v)=>lf(.023+.949*u,.064+v*.865,.0023),s>0);
 for(const t of [.209,.39,.554]){
  B.patch(this.steel,7,6,(u,v)=>lf(t+(u-.5)*.151,.286+v*.428,.008));
  B.patch(this.piano,7,5,(u,v)=>lf(t+(u-.5)*.144,.303+v*.375,.012));
  B.patch(this.beam,6,4,(u,v)=>lf(t+(u-.5)*.108,.469+v*.106,.0142));
  if(!this.low)light(hot,u=>lf(t+.074*cos(PI*u),.346+.07*sin(PI*u),.016),.0026,12)
 }
 for(let i=0;i<2;i++)light(this.nickel,u=>lf(.7+.058*i+.056*u,.568-u*.301,.007),.0029,9);
 light(hot,u=>lf(.037+.89*u,.871,.006),.0131,27);
 light(this.drl,u=>lf(.039+.886*u,.887,.016),.0098,28);
 light(this.drl,u=>lf(.019+.161*u,.82-.691*u,.012),.0032,17);
 light(this.drl,u=>lf(.18+.262*u,.129+.013*u,.012),.0024,24);
 light(this.turn[s>0?0:1],u=>lf(.53+.331*u,.185,.012),.0054,18);
 // Slim wrap-around red blades with a three-segment internal signature.
 const rear=(u,v,h=.004)=>{
  const a=.666;
  const k=smooth(a,1,u);
  const y=.66-.011*sin(Math.PI*u*1.52)+.037*u+.104*k;
  const lift=(.007+.072*sin(Math.PI*u)**.849)*(v-.48);
  const y1=y+lift;
  const r=Math.min(1,.334+u);
  if(u<=a)return A.endPoint(-1,r,s,y1,h+.005);
  const z=-2.35+.395*(u-a)/(1-a);
  const point=A.side(z,Math.min(y1,A.top(z,1,s)[1]-.001),s,h+.005);
  return [point[0],point[1],point[2]-.004]
 };
 B.patch(this.seam,44,6,(u,v)=>rear(u,v),s>0);
 B.patch(this.red,42,6,(u,v)=>rear(.021+.947*u,.048+.881*v,.0063),s>0);
 const outline=[...list(44,u=>rear(u,1,.005)),...list(44,u=>rear(1-u,0,.005))];
 B.wire(this.seam,outline,.0041,5,99,true,.346);
 light(this.redLed,t=>rear(.039+.87*t,.799,.011),.0061,51);
 light(this.stop,t=>rear(.07+.768*t,.136,.012),.0053,47);
 for(let k=0;k<4;k++){
  const x=.153+k*.137;
  light(this.stop,t=>rear(x+.124*t,.433+.137*t,.011),.0061,11)
 }
 light(this.turn[s>0?0:1],u=>rear(.477+.341*u,.461,.011),.0051,23);
 light(this.reverse,u=>rear(.099+.172*u,.379,.013),.0041,14)
};
