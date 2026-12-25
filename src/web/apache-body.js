'use strict';
// AH-64E silhouette for civilian campus touring. All profiles below are
// hand-authored in metres. Rotor axis is x=z=0, wheel contact is y=0.
class Apache{
 static radius=7.3;
 static mast=3.584;
 static eye=[0,2.614,1.347];
 static frontEye=[0,2.196,2.595];
 static hub=[0,Apache.mast,0];
 static tail=[.274,3.126,-9.165];
 static livery=['橄榄绿','玄武灰','沙漠褐','高山白'];
 static color=[0x555645,0x394656,0xa79172,0xcacfcc];
 constructor(options={}){
  const {Form,dye}=VehicleForm;
  const f=this.form=new Form('AH-64E Apache · Campus Survey',!!options.low);
  this.body=f.root;this.B=f.body;this.low=f.low;this.animated=[];this.pilot=[];
  this.time=this.power=this.rpm=this.yaw=this.angle=this.roll=this.wash=0;
  this.target=0;
  this.metal=f.material('Apache · aluminium',0xffffff,.344,.73,{envMapIntensity:1.21});
  this.matte=f.material('Apache · composites',0xffffff,.672,.093);
  this.lacquer=f.material('Apache · optics',0xffffff,.146,.64,{envMapIntensity:1.74});
  this.black=dye(this.matte,0x14181a);this.cast=dye(this.metal,0x3c4041);
  this.rim=dye(this.metal,0xb1ac99);this.steel=dye(this.metal,0x797d78);
  this.tire=dye(this.matte,0x212528);this.brass=dye(this.metal,0x9e8052);
  this.carbon=dye(this.matte,0x25292b);this.band=dye(this.metal,0x515453);
  this.hose=dye(this.matte,0x313534);this.fabric=dye(this.matte,0x434239);
  this.lens=dye(this.lacquer,0x0d2435);this.sapphire=dye(this.lacquer,0x264362);
  this.amber=dye(this.lacquer,0xa66425);
  this.glass=f.material('Apache · canopy',0x243a4c,.076,.53,{transparent:true,opacity:.308,depthWrite:false,
   envMapIntensity:1.62,forceSinglePass:true});
  this.armor=f.decal('Apache · olive drab',256,256,(ctx,w,h)=>{
   // Small repeatable wrinkle / grain tile. The rivet rows and panel
   // outlines follow the actual hull individually.
   const data=ctx.createImageData(w,h);
   let seed=6464;
   const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
   for(let i=0;i<w*h;i++){
    const u=i%w,v=i>>8;
    const n=239+rand()*14+(Math.sin(u*.09817+Math.sin(v*.14726))+Math.sin(v*.04909+Math.cos(u*.12272)))*2.7;
    data.data.set([n,n,n,255],i*4)
   }
   ctx.putImageData(data,0,0)
  },{metalness:.281,roughness:.569,alphaTest:0});
  this.armor.map.wrapS=this.armor.map.wrapT=T.RepeatWrapping;
  this.armor.map.anisotropy=2;
  this.panel=dye(this.armor,0xd9dbdf);this.accent=dye(this.armor,0xb6b7ba);this.edge=dye(this.armor,0x949797);
  this.tint(options.color||0);
  const light=(n,hex,glow)=>f.material(n,hex,.186,.11,{emissive:hex,emissiveIntensity:glow});
  this.starboard=light('Apache · starboard',0x26fb9c,.12);
  this.port=light('Apache · port',0xff200e,.12);
  this.lamp=light('Apache · searchlight',0xfff6db,.031);
  this.beacon=light('Apache · strobe',0xff1c0c,0);
  this.hull();this.empennage();this.pods();this.fairings();
  this.canopy();this.visor();this.landingGear();this.turret();
  this.cabin();this.crew();
  this.rotor();this.antiTorque();this.markings();
  f.finish(this.animated);
  if(!options.raw)f.compact();
  this.interior(false);this.setRotor(0,0);this.updateLights(false)
 }
 tint(index){
  this.paintIndex=index%Apache.color.length;
  this.armor.color.set(Apache.color[this.paintIndex])
 }
 move(b){this.animated.push(b.node);return b}
 // A ring at a time, interpolate the width, belly, crown and squareness.
 // Bias baked vertex light under the belly and in the wing roots.
 loft(B,m,table,ns=30,nz=23,shading=null,cap=true){
  const {TAU,section,spow,interp}=VehicleForm;
  const lo=table[0][0],hi=table[table.length-1][0];
  const at=(t,z,d=0)=>{
   const a=t*TAU;
   const [r,b,h,k=1,x=0]=section(table,z);
   const co=spow(Math.cos(a),k),si=spow(Math.sin(a),k);
   const y=(b+h)*.5+((h-b)*.5+d)*si;
   return [x+co*(r+d),y,z,(.795+.205*si)*(shading?shading(z,co,si):1)]
  };
  const n=this.low?Math.ceil(ns*.34)*2:ns;
  B.patch(m,n,this.low?Math.max(5,Math.round(nz*.685)):nz,(u,v)=>at(u,interp(lo,hi,v)),false,true);
  if(cap)for(let z of [lo,hi])B.panel(m,VehicleForm.list(n-1,(_,i)=>at(i/n,z)),z===lo);
  return at
 }
 bandLine(g,at,z,half=0,r=.006,mat=this.accent){
  const n=this.low?18:32;
  const path=VehicleForm.list(n-1,(_,i)=>at(i/n,z,.0025));
  g.wire(mat,path,r,5,n,true)
 }
 hull(){
  const B=this.B;
  const {smooth,list,interp}=VehicleForm;
  const form=[
   [-8.755,.193,.623,1.202,.813],[-8.44,.21,.627,1.231,.855],
   [-6.19,.288,.662,1.464,.864],[-4.394,.36,.687,1.648,.875],
   [-3.559,.444,.666,1.901,.796],[-2.84,.528,.622,2.237,.678],[-2.155,.592,.613,2.439,.592],
   [-1.693,.632,.657,2.601,.527],[-.757,.657,.737,2.752,.494],[.096,.667,.795,2.853,.444],
   [.613,.666,.822,2.821,.443],[.868,.664,.831,2.687,.427],
   [1.008,.658,.836,2.338,.458],[1.163,.653,.842,1.967,.439],[1.942,.648,.913,1.884,.413],
   [2.417,.615,.965,1.747,.462],[3.053,.549,1.036,1.617,.495],[3.566,.437,1.136,1.654,.5],
   [3.988,.38,1.181,1.741,.696],[4.181,.267,1.249,1.667,.705]
  ];
  this.loft(B,this.armor,form.slice(0,10),38,49,(z,x,y)=>1-.276*smooth(-4.269,-1.153,z)*smooth(.69,-.15,y));
  this.loft(B,this.armor,form.slice(9),36,41,(z,x,y)=>.91+.09*smooth(.5,2,z));
  const full=(t,z,d=0)=>{
   const {section,spow,TAU}=VehicleForm;
   const [r,b,h,k]=section(form,z),a=t*TAU;
   return [spow(Math.cos(a),k)*(r+d),(b+h)/2+spow(Math.sin(a),k)*((h-b)/2+d),z]
  };
  this.at=full;
  for(let z of [-8.69,-8.287,-7.088,-6.192,-5.306,-4.27,-3.95,-3.317,-2.53,-1.79,.037,1.882,3.746])
   this.bandLine(B,full,z,0,.0056,z< -4?this.panel:this.accent);
  // Armoured aft deck and dorsal driveshaft cover.
  const shaft=[
   [-8.446,.108,1.114,1.338,.768],[-6.511,.119,1.274,1.546,.768],
   [-4.17,.147,1.495,1.757,.751],[-3.565,.212,1.561,1.981,.727],
   [-2.933,.235,1.873,2.401,.62],[-1.921,.273,2.274,2.607,.55],
   [-.981,.413,2.382,2.928,.38],[-.55,.517,2.476,3.02,.398],
   [.67,.52,2.564,3.032,.419],[.985,.499,2.699,2.898,.481]
  ];
  const spine=this.loft(B,this.panel,shaft,24,58);
  for(const z of [-7.093,-6.178,-4.249,-3.403,-2.276,-.729,.616])this.bandLine(B,spine,z,0,.0076,this.accent);
  for(const s of [-1,1]){
   const path=(u,v)=>full((s>0?0:.5)+v*s,-8.64+6.94*u,.004);
   B.wire(this.accent,list(20,t=>path(t,.087)),.0055,5,25);
   B.wire(this.accent,list(21,t=>path(t,-.143)),.0064,5,24);
   if(!this.low){
    // Rivet heads on the two longerons, flat at normal play distances.
    for(const v of [.084,-.15])for(let i=0;i<67;i++){
     const p=path(.015+.0147*i,v);
     B.plane(this.steel,[p[0]+.003*s,p[1],p[2]],.011,.011,[0,s*1.57,v*5*s])
    }
   }
   for(let z of [-7.43,-5.64,-4.164,-3.633,-2.993,-2.577]){
    const [x,y]=full(s>0?0:.5,z,.003);
    const r=z< -3.9?.065:.094;
    B.tube(this.accent,[x,y,z],[x+.018*s,y,z],r,r*.96,16);
    B.tube(this.panel,[x+.019*s,y,z],[x+.022*s,y,z],r*.87,r*.87,16);
   }
  }
  B.box(this.panel,[0,.662,-2.882],[.779,.231,1.283],.083,[.073,0,0]);
  B.box(this.accent,[0,.559,-2.682],[.641,.048,.821],.022);
  B.box(this.carbon,[0,.456,-2.43],[.058,.297,.209],.012);
  B.box(this.accent,[0,.309,-2.529],[.152,.034,.478],.013);
  B.tube(this.cast,[0,1.936,-3.64],[0,2.097,-3.64],.036,.025,9);
  for(let i=0;i<4;i++)B.ring(this.cast,[0,2.109,-3.64],.09,.009,[0,i*.785,0],17,5);
  B.box(this.armor,[0,2.935,-1.514],[.043,.387,.225],.012,[-.069,0,0]);
  B.box(this.accent,[0,3.11,-1.649],[.206,.021,.432],.007);
  B.tube(this.carbon,[0,2.709,-1.516],[0,2.883,-1.516],.036,.028,9)
 }
 foil(B,skin,origin,tip,t1,t2,s){
  const {TAU,interp}=VehicleForm;
  const [xa,ya,za]=origin,[xb,yb,zb]=tip;
  const {sin,cos,abs,pow}=Math;
  const p=(u,v)=>{
   const a=u*TAU;
   const edge=1-.65*(.5-.5*cos(a));
   const chord=interp(t1,t2,v);
   return [s*interp(xa,xb,v),interp(ya,yb,v)+sin(a)*.084*chord*edge,interp(za,zb,v)+cos(a)*.5*chord]
  };
  const N=this.low?12:22;
  B.patch(skin,N,6,p,s>0,true);
  B.panel(this.accent,VehicleForm.list(N-1,(_,i)=>p(i/N,1)),s>0);
  return p
 }
 empennage(){
  const B=this.B,{PI}=Math,{list,mix}=VehicleForm;
  const face=(m,xy,h,delta)=>B.prism(m,[0,0,0],xy,h,[0,-PI/2,0],delta);
  const fin=[[-8.796,.976],[-9.883,3.703],[-9.854,3.769],[-9.083,3.751],[-7.883,1.357],[-7.5,1.155]];
  face(this.armor,fin,.236,.047);
  face(this.panel,[[-9.82,3.736],[-9.177,3.733],[-9.128,3.839],[-9.879,3.839]],.242,.021);
  face(this.accent,[[-9.877,3.684],[-9.666,3.679],[-8.604,1.142],[-8.729,1.097]],.26,.019);
  B.box(this.beacon,[0,3.878,-9.564],[.109,.077,.137],.035);
  B.tube(this.cast,[0,3.809,-9.166],[0,4.421,-9.179],.013,.005,6);
  B.tube(this.black,[-.169,3.142,-9.158],[.26,3.142,-9.158],.194,.152,20);
  B.oval(this.panel,[-.179,3.142,-9.181],[.102,.158,.249],null,20,10);
  for(const s of [-1,1]){
   const x=.121*s;
   const edge=(zy)=>[x,zy[1],zy[0]];
   B.wire(this.accent,[edge([-8.163,1.478]),edge([-9.263,3.741])],.006,5);
   B.wire(this.accent,[edge([-9.436,2.68]),edge([-8.636,2.68])],.0061,5);
   for(let i=0;i<21;i++){
    if(this.low)break;
    const p=mix(edge([-8.197,1.485]),edge([-9.299,3.726]),i/21);
    B.plane(this.steel,p,.013,.013,[0,s*PI/2,0])
   }
   const p=this.foil(B,this.armor,[.098,1.208,-8.334],[1.616,1.184,-8.527],1.091,.841,s);
   B.wire(this.accent,list(13,t=>p(.361,t)),.006,5,14);
   B.tube(this.cast,p(.497,.891),[s*1.449,1.16,-9.197],.013,.008,8);
   B.tube(this.accent,[s*.232,.614,-8.59],[s*.139,.475,-8.946],.027,.026,8)
  }
 }
 pods(){
  const B=this.B,L=this.low,{list,mix,smooth,TAU,dye}=VehicleForm;
  const {cos,sin,PI}=Math;
  // The inlet bell surrounds a dark, deep fan, separated from its starter fairing.
  for(const s of [1,-1]){
   const pod=B.child('Apache · turbine '+(s>0?'L':'R'),[1.052*s,2.381,0],[.048,0,0]);
   const nacelle=[
    [-2.643,.274,-.292,.339,.59],[-2.394,.36,-.358,.378,.541],
    [-1.981,.402,-.389,.391,.489],[-1.702,.41,-.409,.394,.495],
    [-1.219,.402,-.392,.384,.523],[-.739,.383,-.343,.361,.592],[-.321,.363,-.32,.352,.734],
    [.014,.323,-.317,.32,.891],[.148,.293,-.284,.288,.965]
   ];
   const nac=this.loft(pod,this.armor,nacelle,30,23);
   pod.box(this.accent,[-s*.247,-.109,-1.027],[.558,.54,1.718],.112);
   for(let z of [-2.19,-1.943,-1.569,-1.323,-1.191,-.417,.087]){
    this.bandLine(pod,nac,z,0,z===-1.323?.018:.0094,z===-.417?this.accent:this.edge)
   }
   const mouth=(k,z,rad,dr=0)=>{
    const t=k*TAU;return [(rad+dr)*cos(t),(rad+dr)*sin(t),z]
   };
   const intake=(m,a,b)=>pod.patch(m,L?18:34,3,(u,v)=>mouth(u,...mix(a,b,v)),a[0]>=b[0],true);
   intake(this.panel,[.108,.314],[.151,.304]);
   intake(this.steel,[.147,.307],[.195,.288]);
   intake(this.band,[.195,.288],[.198,.267]);
   intake(this.black,[.198,.267],[.158,.245]);
   pod.tube(this.black,[0,0,.149],[0,0,.16],.277,.269,29);
   for(let i=0;i<(L?12:19);i++){
    const k=i/(L?12:19);
    pod.quad(this.cast,mouth(k,.163,.145),mouth(k+.032,.164,.251),mouth(k+.04,.168,.247),mouth(k+.024,.169,.151))
   }
   pod.tube(this.edge,[0,0,.154],[0,0,.316],.171,.149,20);
   pod.oval(this.panel,[0,0,.319],[.15,.147,.107],null,18,10);
   pod.tube(this.cast,[0,0,.421],[0,0,.434],.059,.057,15);
   pod.tube(this.black,[0,0,.433],[0,0,.438],.048,.042,15);
   for(let j=0;j<4;j++){
    const h=j/4+.129;
    pod.tube(this.steel,mouth(h,.171,.15),mouth(h,.173,.262),.014,.016,6)
   }
   // Exhaust exits point up and inwards. The cooling louvers stay open
   // geometrically even when seen from above.
   const hood=[
    [-2.691,.302,-.313,.423,.383],[-2.411,.345,-.397,.414,.454],
    [-2.083,.367,-.411,.399,.471],[-1.969,.367,-.394,.315,.474]
   ];
   this.loft(pod,this.panel,hood,20,8);
   const nozzle=pod.child('Apache · exhaust deflector',[0,.458,-2.319],[.126,0,-s*.048]);
   nozzle.box(this.cast,[0,0,0],[.619,.151,.702],.071);
   nozzle.box(this.black,[0,.068,0],[.572,.073,.63],.034);
   for(let i=-4;i<=4;i++)nozzle.box(this.hose,[0,.102,i*.066],[.512,.041,.024],.003,[-.408,0,.041*s]);
   for(let k=0;k<3;k++){
    const x0=(.28-k*.075)*s;
    pod.box(this.black,[x0,.376-k*.005,-.596],[.048,.034,.312],.007,[.019,0,-s*.08])
   }
   pod.box(this.accent,[.397*s,-.187,-1.37],[.046,.05,.491],.011);
   pod.box(this.cast,[.371*s,.106,-1.727],[.091,.146,.154],.021);
   pod.oval(this.steel,[.383*s,.076,-1.972],[.079,.074,.142],null,14,8);
   pod.oval(s>0?this.port:this.starboard,[.449*s,.079,-1.99],[.044,.048,.064],null,13,8);
   for(let i=0;i<5;i++)pod.box(this.edge,[.343*s,-.032,-2.35-i*.063],[.036,.364,.031],.013,[.074,0,-.033*s]);
   for(let i=0;i<4;i++){
    const h=-.089+i*.047;
    pod.box(this.edge,[.39*s,h,-.582],[.012,.018,.181],.003)
   }
   pod.box(this.edge,[.057*s,-.397,-1.59],[.552,.123,.701],.053);
   if(!L)for(let t of [.028,.984])pod.wire(this.accent,list(15,u=>nac(s>0?t:.5-t,-1.595+1.139*u,.006)),.005,5,15)
  }
 }
 fairings(){
  const B=this.B,L=this.low,{list,loop,section,TAU,mix}=VehicleForm;
  const {PI,sin,cos,abs}=Math;
  this.cheeks=[];
  for(const s of [1,-1]){
   const pod=[
    [-1.918,.114,.992,1.413,.291,.549*s],[-1.719,.196,.946,1.519,.241,.612*s],
    [-1.206,.235,.913,1.582,.219,.671*s],[.01,.242,.893,1.662,.218,.679*s],
    [.862,.244,.907,1.673,.232,.664*s],[1.988,.214,.939,1.617,.228,.627*s],
    [2.882,.159,1.012,1.574,.231,.555*s],[3.34,.125,1.073,1.538,.302,.478*s],
    [3.742,.098,1.162,1.539,.411,.387*s],[3.909,.063,1.23,1.511,.597,.324*s]
   ];
   const hull=this.loft(B,this.armor,pod,32,43,(z,x,y)=>1-.145*(1-abs(y)));
   const edge=(z,y,d=.002)=>{
    const [r,b,h,k,m]=section(pod,z);
    const c=1-Math.min(1,abs((2*y-b-h)/(h-b)))**(2/k);
    return [m+s*(r*c**(k*.5)+d),y,z]
   };
   this.cheeks.push(edge);
   for(const z of [-1.614,-1.276,-.531,.032,.562,1.337,2.519,3.269,3.587]){
    const [r,b,h]=section(pod,z);
    B.wire(this.accent,list(15,u=>edge(z,b+.06+(h-b-.12)*u)),.0054,5,16);
    if(!L)for(let k=0;k<7;k++)B.plane(this.steel,edge(z-.024,b+.068+(h-b-.145)*k/6,.006),.011,.011,[0,s*PI/2,0])
   }
   const panel=(z,y,w,h,r)=>{
    const at=(dz,dy,d=.003)=>edge(z+dz,y+dy,d);
    const outline=loop(-w/2,-h/2,w/2,h/2,r,4);
    B.wire(this.edge,outline.map(a=>at(...a)),.0065,5,27,true);
    for(let k of [-1,1])for(let j of [-1,1]){
     const p=at(k*(w/2-.033),j*(h/2-.033),.007);
     B.plane(this.cast,p,.016,.016,[0,s*PI/2,0])
    }
   };
   panel(-1.427,1.203,.29,.389,.031);panel(-.87,1.285,.587,.492,.032);
   panel(.273,1.314,.431,.508,.034);panel(.946,1.312,.645,.511,.046);
   panel(1.904,1.285,1.001,.464,.049);panel(2.888,1.283,.645,.368,.044);
   for(const z of [-1.436,.246,.792]){
    const y=z<0?1.231:1.136;
    const v=B.child('Apache · plenum',edge(z,y,.008),[0,z>0?-.019*s:.257*s,0]);
    v.box(this.black,[0,0,0],[.031,.163,.214],.013);
    for(let i=0;i<6;i++)v.box(this.band,[s*.019,-.065+.025*i,0],[.023,.009,.197],0,[0,0,s*.217])
   }
   const at=edge(3.409,1.318,.017);
   B.tube(this.edge,at,[at[0]+.022*s,at[1],at[2]],.069,.066,10);
   B.tube(this.lens,[at[0]+.022*s,at[1],at[2]],[at[0]+.03*s,at[1],at[2]],.048,.045,14);
   for(let k=0;k<4;k++){
    const p=edge(.115+k*.926,1.492-k*.014,.015);
    B.box(this.band,p,[.021,.041,.082],.008,[0,-k*.092*s,0])
   }
   const top=this.foil(B,this.armor,[.691,1.706,-.369],[2.561,1.518,-.539],1.385,.709,s);
   for(let t of [.036,.387,.631,.951])B.wire(this.accent,list(14,u=>top(t,u)),.006,5,16);
   for(let v of [.196,.577,.934]){
    B.wire(this.accent,list(19,u=>top(u,v)),.006,5,18,true)
   }
   const tip=[2.58*s,1.519,-.538];
   B.box(this.edge,tip,[.101,.163,.755],.047,[0,0,-s*.078]);
   B.tube(this.accent,[2.583*s,1.529,-.928],[2.583*s,1.529,-.113],.087,.069,16);
   B.oval(this.steel,[2.583*s,1.529,-.114],[.067,.067,.07],null,13,8);
   B.oval(this.black,[2.583*s,1.529,-.08],[.049,.052,.06],null,13,8);
   B.oval(s>0?this.port:this.starboard,[2.658*s,1.524,-.309],[.034,.036,.093],null,12,7);
   // Empty mounts and tiedowns, no stores.
   for(let i=0;i<2;i++){
    const rack=B.child('Apache · wing shoe',[(1.386+.714*i)*s,1.568-.077*i,-.467],[0,0,-.063*s]);
    rack.prism(this.panel,[0,-.061,-.046],[[-.408,.066],[.39,.071],[.51,-.186],[-.291,-.186],[-.467,-.124]],.111,[0,-PI/2,0],.016);
    rack.box(this.band,[0,-.244,.036],[.138,.045,.861],.016);
    for(let z of [.341,-.267]){
     rack.box(this.cast,[0,-.293,z],[.178,.084,.078],.019);
     rack.tube(this.steel,[-.104,-.282,z],[.104,-.282,z],.018,.018,9)
    }
   }
  }
 }
 get count(){return this.form.triangles}
}
