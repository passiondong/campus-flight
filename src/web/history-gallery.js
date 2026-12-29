'use strict';
// Lee Kong Chian Natural History Museum. Coordinates follow the museum's
// existing street frontage. Y=0 is the top of the entrance stair.
// Visitor spaces, exhibit locations and distances in the game are estimates.
const HistoryGallery=(()=>{
 const H=4.72,cap=12.473,gate=-26.687,taupe=0x98816c,slate=0x3a393a,
  ink=0x262728,soot=0x181922,trim=0x75675d,pearl=0xe8e3d8,floor=0xa4998c,
  bronze=0x90745b,linen=0xd6cbb5;
 const area={x:-210.1,z:-388.9,a:.315,y:-.8594};
 const pos=(x,y,z)=>new V(area.x+x*Math.cos(area.a)-z*Math.sin(area.a),area.y+y,area.z+x*Math.sin(area.a)+z*Math.cos(area.a));
 const live=()=>D.k==='nus'?Venues.rooms.find(v=>v.naturalHistory):null;
 // Floors, side cabinets and the void use the same lighting rig. The
 // deliberately asymmetric wall wash matches the two-height display.
 class Hall extends CollegeSouth.Commons{
  constructor(s){
   super({...s,base:s.base+4.944},'李光前自然历史博物馆',0,0,0,75,H,36);
   this.naturalHistory=true;this.bound=44;this.viewBounds=[-1,4,-.453,35.477,17];
   this.print.density=.622;this.uid=67351;
   this.show={value:new V(.088,.185,1.116)};this.phase=0;
   this.title='LKCNHM · 访客大厅';
   this.contains=p=>p.y>-.345&&p.y<cap+.07&&(p.x<-17.045?
    p.x>-35.914&&p.z>=-5.585&&p.z<13.486&&p.y<3.954:
    p.x<32.854&&p.z>-14.106&&p.z<14.197);
   this.update=(dt,p,inRoom)=>{
    const hide=!inRoom||!walking||mapOpen||!!which;
    if(this.bookButton.hidden!==hide)this.bookButton.hidden=hide;
    const inbound=p.x> -34.39&&p.x< -19.612&&p.z>=13.48&&p.z<18.521&&p.y>.187&&p.y<3.966;
    if(!inRoom&&!inbound){if(this.fossils)this.fossils.visible=false;this.archive.open=false;return}
    this.title=p.x<-17?'LKCNHM · 访客大厅':p.y>H-.6?'LKCNHM · Heritage Gallery':'LKCNHM · Biodiversity Gallery';
    this.phase+=dt;
    this.lightShow(dt,p);CaseLife.tick(this,dt,p)
   }
  }
  recipe(){return 'lkcnhm-gallery-2'}
  geometry(k){
   if(k==='pebble')return new T.SphereGeometry(1,14,8);
   if(k==='lens')return new T.CylinderGeometry(1,1,1,12);
   if(k==='bolt')return new T.CylinderGeometry(1,1,1,7);
   return RoomKit.prototype.geometry?.call(this,k)
  }
  sign(label,sub,x,y,z,w,h,a=0,bg='#292627',fg='#fff6dd',size=1){
   this.print.sign(label,x,y,z,w,h,a,bg,fg,sub,size)
  }
  label(title,x,y,z,w,h,a=0,ink,bg=null,sub=''){
   this.sign(title,sub,x,y,z,w,h,a,bg||'#312e2a',ink||'#fef5df')
  }
  surface(k){
   if(k==='glass')return new T.MeshBasicMaterial({color:0xbdd9df,transparent:true,opacity:.082,depthWrite:false});
   if(k==='lens')return new T.MeshBasicMaterial();
   const m=super.surface(k);
   if(k==='lamp')return m;
   const base=m.onBeforeCompile;
   m.onBeforeCompile=shader=>{
    base(shader);
    shader.uniforms.lkWash=this.show;
    shader.fragmentShader='uniform vec3 lkWash;\n'+shader.fragmentShader
   };
   return m
  }
  grain(k){
   if(k==='floor')return `
    vec2 slab=roomPos.xz*vec2(.848,1.116),aa=fwidth(slab)+.0001;
    vec2 edge=abs(fract(slab+.5)-.5);
    vec2 seams=1.-smoothstep(aa*.25,aa*.78+.0021,edge);
    float flecks=texture2D(roomSurface,vec2(roomPos.x,roomPos.z)*.1887).g;
    diffuseColor.rgb*=clamp(.86+flecks*1.104,.85,1.19)*(1.-.092*max(seams.x,seams.y));`;
   return super.grain(k)
  }
  illuminate(k){return `
   vec3 pp=roomPos;
   vec2 su=vec2(.5)+pp.xz*vec2(.0133333,-.02777778);
   float upper=step(4.47,pp.y),alt=pp.y-upper*4.72;
   float soft=mix(texture2D(shadeLow,su).r,texture2D(shadeHigh,su).r,upper);
   float dim=1.-.86*(1.-soft)*(1.-smoothstep(.03,.658,alt));
   float sx=abs(pp.x-6.55),sz=abs(pp.z+.62);
   float core=(1.-smoothstep(11.732,16.3,sx))*(1.-smoothstep(6.88,10.4,sz));
   float door=1.-smoothstep(-23.,-14.2,pp.x);
   float alcove=smoothstep(9.6,13.32,abs(pp.z));
   float band=smoothstep(14.,19.7,sx);
   vec2 grid=mod(pp.xz+vec2(.83,1.72),vec2(3.592,3.84))-vec2(1.796,1.92);
   float spot=1./(1.+1.96*dot(grid,grid));
   vec2 lo=vec2(max(0.,sx-8.4),max(0.,sz-3.862));
   float nearStage=1./(1.+dot(lo,lo)*.177);
   vec3 lamps=vec3(.98,.727,.498)*(.164+spot*(.733-.26*upper)+.12*alcove+.068*band);
   vec3 white=vec3(.876,.898,.986)*nearStage*1.133;
   vec3 blue=lkWash*(.042+.117*core+.026*upper);
   vec3 hallColor=lamps+white+blue;
   float wash=smoothstep(2.33,7.668,pp.y)*core;
   float panel=1.-.080*pow(abs(sin((pp.x+pp.z)*.782)),15.);
   float floorFall=1.-smoothstep(8.,12.37,pp.y);
   vec3 tint=mix(vec3(.141,.123,.15)+spot*vec3(.461,.335,.224),hallColor,1.-upper*.55);
   tint=mix(tint,vec3(.244)+lkWash*(.578+.463*cos(.873*pp.x+.21*pp.z)),wash)*(.25+.75*floorFall);
   vec3 outputHall=diffuseColor.rgb*tint*panel;
   outputHall*=mix(.67,.98,core);
   outputHall*=mix(1.,.434,upper*smoothstep(7.39,8.993,pp.y));
   vec3 sunlit=outgoingLight*.25+diffuseColor.rgb*(vec3(.56,.493,.412)+spot*.722+max(pp.z-8.,0.)*.06);
   outgoingLight=mix(outputHall+outgoingLight*.046,sunlit,door)*dim;
  `+(k==='floor'?`
   outgoingLight+=vec3(.028,.021,.017)*pow(spot,4.)*dim;
   outgoingLight+=lkWash*core*(.0017+.0095*pow(spot,2.))*dim;`:'')}
  finish(){
   this.print.finish();
   RoomKit.prototype.finish.call(this);
   this.s=null
  }
 }
 function walls(r,x0,x1,z0,z1,base=0,h=3.767,c=slate){
  const w=Math.abs(x1-x0),d=Math.abs(z1-z0);
  r.wall((x1+x0)/2,(z1+z0)/2,w||.165,d||.165,base,h,c)
 }
 function range(r,x0,x1,z0,z1,y,depth=.32,c=floor,key='floor'){
  r.floor((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,depth,c,key)
 }
 function wing(r){
  const pos=gate,Z=13.224;
  range(r,-35.985,-17.02,-5.964,13.287,0,.197,0xb7b0a5);
  walls(r,-35.822,-34.008,Z,Z,0,3.918,pearl);
  walls(r,-19.471,-17.112,Z,Z,0,3.918,pearl);
  walls(r,-35.843,-17.035,-5.732,-5.732,0,3.879,slate);
  walls(r,-35.745,-35.745,-5.774,13.209,0,3.872,linen);
  walls(r,-19.612,-19.612,-5.772,3.871,0,3.894,0x383533);
  walls(r,-19.612,-19.612,9.716,Z,0,3.872,0x383533);
  r.box(-27.19,3.831,3.6,17.754,.148,19.218,0xe8e6dc);
  r.box(pos,3.641,Z,14.819,.458,.29,pearl);
  r.door(pos,0,Z,3.602,2.529,1,'M U S E U M','LEE KONG CHIAN NATURAL HISTORY MUSEUM',true);
  for(let d of [-1,1]){
   const b=pos+d*5.242;
   r.part('glass',b,1.685,Z,4.231,3.42,.032,0x68a7bb);
   r.hit(b,0,Z,4.23,3.425,.066);
   r.box(b,1.178,Z,4.28,.098,.103,0x92a69d);
   r.box(b,3.353,Z,4.31,.063,.115,trim);
   for(let i of [-1,0,1])r.box(b+i*2.122,1.685,Z,.078,3.41,.108,trim)
  }
  // The service wing and the monolithic hall have different alignments.
  r.box(-18.311,3.781,6.766,3.184,.242,6.277,soot);
  for(let z of [3.857,9.707])r.wall(-18.287,z,2.981,.194,0,3.884,ink);
  r.sideDoor(-17.627,0,6.782,3.407,2.694,-1,'B I O D I V E R S I T Y','生物多样性展厅');
  for(let j=0;j<5;j++)for(let k=0;k<4;k++){
   const x=-34.216+4.796*k,z=-3.629+3.474*j;
   r.box(x,3.748,z,1.832,.144,.369,0x555957);
   r.lamp(x,3.671,z,1.737,.024,.298,0xffefce)
  }
 }
 // Dark acoustic ceiling, suspended rail lighting and pale balcony fascia.
 function rail(r,x,z,X,Z,y=H,glass=true,h=1.09){
  const dx=X-x,dz=Z-z,d=Math.hypot(dx,dz),a=Math.atan2(dz,dx),n=Math.max(1,Math.round(d/1.77));
  r.hit((x+X)*.5,y,(z+Z)*.5,d+.032,h,.111,false,a);
  if(glass)r.part('glass',(x+X)*.5,y+h*.5,(z+Z)*.5,d-.02,h,.036,0x8ba4b2,-a);
  r.box((x+X)*.5,y+h,(z+Z)*.5,d+.05,.054,.068,0x8b7d68,-a);
  r.box((x+X)*.5,y+.077,(z+Z)*.5,d+.05,.156,.109,0x514842,-a);
  if(!glass)for(let i of [.36,.67])r.box((x+X)*.5,y+i,(z+Z)*.5,d,.031,.029,trim,-a);
  for(let i=0;i<=n;i++)r.box(lerp(x,X,i/n),y+h*.5,lerp(z,Z,i/n),.043,h,.043,0x796d66)
 }
 function spot(r,x,y,z,a=.19,c=0xfff2da){
  r.part('bolt',x,y,z,.101,.397,.101,0x1d1d20,0,a);
  r.part('lens',x,y-.199*Math.cos(a),z-.199*Math.sin(a),.081,.013,.081,c,0,a)
 }
 function ceiling(r){
  r.box(7.653,cap+.17,-.033,50.57,.374,28.147,0x10101b);
  for(let i=0;i<19;i++)r.box(-5.981+i*1.394,cap-.22,-.972,.043,.188,15.92,0x616673);
  for(let i=0;i<11;i++)r.box(6.673,cap-.384,-8.638+i*1.581,25.783,.146,.054,0x464955);
  for(let z of [-7.67,-3.136,1.837,5.144]){
   r.box(6.52,cap-.55,z,25.496,.093,.169,0x4a4c52);
   for(let i=0;i<12;i++)spot(r,-5.069+i*2.113,cap-.79,z,z<0?-.185:.28,i%4?0xfff4da:0xa2c8ff)
  }
  // Lower galleries have a much tighter ceiling grid.
  for(let y of [4.242,8.417]){
   const strips=[[-17.16,-6.168,-14.031,13.93],[19.409,32.67,-14.031,13.93],[-6.17,19.41,-14.031,-8.462],[-6.17,19.41,6.686,13.931]];
   for(let [x0,x1,z0,z1] of strips){
    const shift=x0===19.409?-1:1;
    for(let i=0,a=x0+.52;a<x1;a+=1.758,i++){
     const high=y>6;
     let lo=z0,hi=z1;
     if(z0>6&&!high&&a<1.88&&a>-5.28)lo=12.08;
     if(!high&&a>27.5&&a<31.7){
      r.box(a,y,(-14.031-.42)/2,.096,.115,13.61,0x413d39);
      lo=11.758
     }
     r.box(a,y,(lo+hi)/2,.088,.102,hi-lo,0x494541);
     if(i%2===0)continue;
     for(let j=0,b=lo+.795;b<hi;b+=2.456,j++)spot(r,a,y-.189,b,(j%2?-.192:.173)*shift)
    }
   }
  }
 }
 function spiral(r){
  // Concentric stair cheeks follow the arc. Each tread has a walkable
  // sector and two side faces instead of one solid collision cylinder.
  const x=-1.702,z=8.372,out=3.357,inn=1.372,T0=PI,T1=2.55*PI,n=30;
  const p=(a,rad)=>[x+Math.cos(a)*rad,z+Math.sin(a)*rad];
  const at=(t,rad)=>p(lerp(T0,T1,t),rad);
  for(let i=0;i<n;i++){
   const t=i/n,u=(i+1)/n,top=H*u,a=lerp(T0,T1,t),b=lerp(T0,T1,u);
   const [kx,kz]=at((t+u)*.5,(inn+out)/2);
   const middle=(a+b)*.5,ang=-(middle);
   for(let j=0;j<4;j++){
    let l=lerp(inn,out,j/4),hi=lerp(inn,out,(j+1)/4);
    const [xx,zz]=at((t+u)*.5,(l+hi)/2);
    r.box(xx,top-.132,zz,hi-l+.017,.264,2*hi*Math.tan((b-a)/2)+.006,0xa78f74,ang)
   }
   const [xx,zz]=at(t,(inn+out)*.5);
   r.box(xx,top+.003,zz,out-inn,.017,.044,0xd6c8ab,-a);
   if(i%3===1)r.part('lamp',xx-.192*Math.cos(a),top-.093,zz-.192*Math.sin(a),.43,.02,.068,0xffd796,-a);
   const shape=[[a,inn],[a,out],[b,out],[b,inn]].map(([q,m])=>r.pt(...p(q,m)));
   const q=r.site;
   addShape(shape,q.base+top-.409,q.base+top,(X,Z)=>{
    const local=Venues.local(q,{x:X,y:0,z:Z}),v=Math.atan2(local.z-z,local.x-x);
    const th=v+tau*Math.round(((a+b)*.5-v)/tau);
    return q.base+clamp((th-T0)/(T1-T0)+.41/n,0,1)*H
   });
   for(let m of [inn,out]){
    let [U,V]=at(t,m),[e,f]=at(u,m);
    const v=Math.atan2(f-V,e-U),ll=Math.hypot(f-V,e-U),xx=(U+e)/2,zz=(V+f)/2;
    r.hit(xx,t*H-.23,zz,ll+.025,1.276,.114,false,v);
    r.part('stone',xx,(t+u)*H*.5+.324,zz,ll+.07,1.29,.124,m===inn?0x844f32:0xac9278,-v,0,Math.atan2(H/n,ll));
    r.beam([U,t*H+1.027,V],[e,u*H+1.027,f],.055,0xd4b280,'bolt');
    r.beam([U,t*H-.199,V],[e,u*H-.199,f],.094,0x514537,'bolt')
   }
  }
  // Flush landing at the last riser. Glazed floor edge around the opening.
  const [a,b]=at(1,(inn+out)*.5);
  range(r,-5.383,a+.296,9.721,12.009,H,.274,0x9a846e);
  rail(r,-5.356,6.765,-5.356,9.76);
  rail(r,-5.36,9.76,a,9.76);
  rail(r,a-.064,b+1.015,1.833,11.788);
  rail(r,1.833,11.788,1.833,6.746);
  const [u,v]=at(1,inn);
  r.part('round',x,.176,z,1.296,.352,1.296,0x63402a);
  r.hit(x,0,z,2.214,.356,2.214);
  r.shade(x,0,z,2.5,2.5,.77,.275)
 }
 function shell(r){
  range(r,-17.216,32.753,-14.188,14.115,0,.299,floor);
  for(let z of [-14.011,13.951])walls(r,-17.26,32.752,z,z,0,8.74,0x443b32);
  walls(r,32.562,32.562,-14.085,14.044,0,8.74,0x302e2e);
  for(const [a,b] of [[-14.134,3.932],[9.633,14.043]])walls(r,-17.132,-17.132,a,b,0,8.672,slate);
  walls(r,-17.132,-17.132,3.908,9.675,3.583,5.196,ink);
  // West and east wings, undercroft and bridge. The two staircase
  // openings remain continuous to prevent the deck catching the camera.
  const spans=[
   [-17.188,-6.193,-14.036,14.032],
   [-6.193,19.429,-14.036,-8.51],
   [-6.193,-5.344,6.725,14.032],
   [-5.344,1.813,11.794,14.032],
   [1.813,19.429,6.725,14.032],
   [19.429,28.17,-14.036,14.032],[31.268,32.696,-14.036,14.032],
   [28.17,31.268,-14.036,.425],[28.17,31.268,11.317,14.032]
  ];
  for(let [a,b,c,d]of spans){
   range(r,a,b,c,d,H,.343,0x9a9187);
   r.box((a+b)/2,H-.365,(c+d)/2,b-a,.08,d-c,0x1b1b1e)
  }
  for(const [a,b,c,d]of [[-17.19,-6.17,-14.034,14.03],[19.404,32.71,-14.034,14.03],[-6.17,19.404,-14.034,-8.451],[-6.17,19.404,6.669,14.03]]){
   r.box((a+b)/2,8.586,(c+d)/2,b-a,.257,d-c,soot)
  }
  // High north wall carries the blue and amber light show.
  r.wall(6.636,-8.633,25.897,.232,3.712,cap-3.68,0xd3cfc3);
  for(let x of [-6.259,19.517]){
   r.box(x,4.04,-.867,.191,1.402,15.377,0xb7b4ab);
   r.box(x,9.963,-.867,.204,5.019,15.497,0xc4bfb7);
   rail(r,x+(x>0?.173:-.173),-8.438,x+(x>0?.173:-.173),6.718);
   for(let f of [-8.296,6.631])r.wall(x,f,.718,.702,0,7.77,0x635e56)
  }
  for(const [a,b]of [[-6.222,-5.304],[1.797,19.528]]){
   rail(r,a,6.814,b,6.814);
   r.box((a+b)/2,4.018,6.698,b-a,1.415,.244,0xb4a999);
   r.box((a+b)/2,H+.037,6.668,b-a,.131,.242,0x534535);
   r.box((a+b)/2,9.977,6.721,b-a,5.038,.294,0xc8c3b9)
  }
  r.box(-1.742,9.977,6.721,7.268,5.038,.294,0xc8c3b9);
  for(let i=0;i<7;i++){
   const x=2.681+i*2.594;
   for(let [off,rad,color]of[[0,.193,0xded8cd],[-.021,.138,0x24242d],[-.043,.074,0x565255]]){
    r.part('round',x,3.984,6.561+off,rad,.051,rad,color,0,PI/2)
   }
  }
  for(let x of [2.243,10.62,18.782])r.wall(x,6.998,.434,.736,0,3.641,0x514b47);
  for(let x of [-2.21,6.234,15.067])r.wall(x,-8.959,.576,.684,0,3.865,0x453d32);
  spiral(r);
  EducationCentre.steps(r,29.73,.414,29.73,11.361,0,H,3.082,29,true,taupe);
  rail(r,28.119,.426,31.293,.426);
  for(let x of [28.15,31.29])rail(r,x,.423,x,11.316);
  ceiling(r)
 }
 function build(s){
  const r=new Hall(s);
  wing(r);shell(r);
  FossilStage.build(r,H);
  NaturalCollections.build(r,H);
  HeritageLoft.build(r,H);
  MuseumNotes.build(r,H);MuseumVisitors.build(r,H);
  r.finish()
 }
 return {build,H,cap,gate,pos,live,walls,rail,range,spot,slate,trim,bronze,linen,pearl,ink,soot,area}
})();
