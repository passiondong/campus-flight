'use strict';
// Roof courts above the clubhouse. The stepped court outline is one
// polygon in the map; it resolves into three separate enclosures in the
// aerial photograph. The gaps line up with a continuous poolside walk.
const GuildTennis=(()=>{
 const {TN:Y}=KentGuild;
 const {axis,shellBox:box}=ArtsLink;
 const green=0x214e43,snow=0xf8f4e5,red=0xad3f37,black=0x282d2f,steel=0x9da3a2,
  silver=0xbac2be,white=0xe3e0d6,metal=0x40463e,light=0xfef1bd;
 const courts=[[-33.461,-20.482,9.273,16.997,1,4.308],[-14.193,-44.491,8.878,17.949,1,3.924],[6.231,-63.327,9.237,17.357,-1,3.992]];
 function cabin(s,r){
  // The steel lift housing is independent of the fences and the
  // setbacks around the photovoltaic arrays.
  const x=-14.008,z=-16.808;
  for(let d of [-1,1])r.wall(x+2.025*d,z,.224,4.738,Y,3.994,0xb3b5b0);
  r.wall(x,-19.093,4.092,.211,Y,4.01,0xafb6b9);
  r.wall(x,-14.513,4.278,.156,Y+3.342,.68,white);
  s.box(x,Y+4.124,z,4.826,.254,5.571,0xc6c9c8);
  for(let i of [-1,1]){
   const u=x+2.187*i;
   r.box(u,Y+1.919,z,.098,2.531,2.574,0x343838);
   for(let j=0;j<18;j++)r.box(u+i*.063,Y+.701+.14*j,z,.143,.061,2.558,steel)
  }
  r.box(x,Y+3.511,-13.302,5.024,.123,2.947,metal);
  r.lamp(x,Y+3.425,-13.267,1.914,.034,.121,light);
  r.print.sign('NUSS    /    ROOFTOP',x,Y+3.451,-11.786,3.336,.327,0,'#263c3a','#f9f6e6');
  r.box(x,Y+3.441,-11.889,3.476,.402,.134,0x314740);
  for(let [u,v,w,d]of [[-19.657,-6.493,4.17,11.822],[-9.014,-6.216,4.891,9.392],[-6.417,-16.141,6.378,6.412],[-8.681,-20.871,3.871,2.536]]){
   const n=Math.round(w/1.029),m=Math.round(d/1.651);
   box(s,u,Y+.409,v,w+.11,.062,d+.134,steel);
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const x1=u-w/2+w*(i+.5)/n,z1=v-d/2+d*(j+.5)/m;
    r.box(x1,Y+.536,z1,w/n-.036,.098,d/m-.056,(i+j)%3?0x222e3d:0x2b3746);
    if(j%2===0)box(s,x1,Y+.211,z1,.072,.436,.263,white)
   }
   r.hit(u,Y,v,w,.639,d,false)
  }
  way(r,-8.974,-12.441,'POOL    →','COURTS   2   /   3');
  way(r,-17.919,-13.726,'←    COURT 1','KENT RIDGE GUILD HOUSE')
 }
 function way(r,x,z,a,b,turn=0){
  r.box(x,Y+1.432,z,1.71,.512,.131,0x2b312b,-turn);
  r.print.sign(a,x-.069*Math.sin(turn),Y+1.433,z+.069*Math.cos(turn),1.622,.481,-turn,'#193937','#f5ead7',b);
  r.round(x,Y+.617,z,.052,1.237,0x313332);
  r.round(x,Y+.076,z,.192,.161,0x42423b)
 }
 function netMaterial(dark){
  const g=canvas(128,128);
  g.clearRect(0,0,128,128);
  g.strokeStyle=dark?'#394441':'#b9d0c2';
  g.lineWidth=dark?1.63:2.19;
  g.beginPath();
  for(let i=-8;i<16;i++){
   if(dark){g.moveTo(i*16,0);g.lineTo(128+i*16,128);g.moveTo(i*16+128,0);g.lineTo(i*16,128)}
   else{g.moveTo(i*16,0);g.lineTo(i*16,128);g.moveTo(0,i*16);g.lineTo(128,i*16)}
  }
  g.stroke();
  return new T.MeshBasicMaterial({map:texture(g,true),side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,opacity:dark?.586:.891})
 }
 function court(s,r,j,nets,screens,cloth){
  const [x,z,w,d,side,gate]=courts[j];
  const patch=(u,v,W,D,y,h,c)=>box(s,u+x,Y+y,v+z,W,h,D,c);
  patch(0,0,w*2,d*2,.011,.019,0x375641);
  patch(0,0,11.575,24.827,.026,.018,red);
  const line=(u,v,W,D)=>patch(u,v,W,D,.042,.012,snow);
  for(let m of [-1,1]){
   line(0,m*11.886,10.977,.073);
   line(0,m*6.403,8.258,.054);
   line(0,m*11.74,.058,.29);
   for(let u of [4.115,5.49])line(m*u,0,.049,23.826);
   r.round(x+m*6.443,Y+.601,z,.048,1.201,black);
   r.round(x+m*6.443,Y+1.223,z,.059,.076,silver)
  }
  line(0,0,.058,12.819);
  const pt=(u,h,v=0)=>s.v(x+u,Y+h,z+v);
  for(let i=0;i<14;i++){
   const u=i*.92-6.44,v=u+.92;
   const sag=x=>.921+.157*(x/6.44)**2;
   nets.quad(pt(u,.091),pt(v,.091),pt(v,sag(v)),pt(u,sag(u)),0x8b9289,3.47,3.49);
   patch((u+v)/2,0,.929,.048,sag((u+v)/2),.068,white)
  }
  r.hit(x,Y,z,12.921,1.117,.091);
  const fence=(u,v,U,V,shade)=>{
   const {w,t,q}=axis(x+u,z+v,x+U,z+V);
   const n=Math.ceil(w/3.51);
   for(let i=0;i<=n;i++){
    r.round(...q(w*i/n,Y+1.914),.05,3.845,green)
   }
   for(let y of [.14,3.769])r.box(...q(w*.5,Y+y),w,.072,.065,0x345240,-t);
   const a=(i,y,shift=0)=>s.v(...q(i,Y+y,shift));
   screens.quad(a(0,.16),a(w,.16),a(w,3.786),a(0,3.786),0xadd9ba,1.601*w,5.313);
   const lip=q(w/2,Y)[2]>z+13||q(w/2,Y)[0]>x+7?1.393:2.472;
   if(shade)cloth.quad(a(0,.446,.041),a(w,.446,.041),a(w,lip,.041),a(0,lip,.041),0x274d40);
   r.hit(...q(w/2,Y),w,3.789,.085,false,t)
  };
  fence(-w,-d,w,-d,true);fence(w,d,-w,d,true);
  fence(-side*w,d,-side*w,-d,j!==1);
  fence(side*w,-d,side*w,gate-1.041,false);fence(side*w,gate+1.041,side*w,d,false);
  const u=x+side*w,v=z+gate;
  r.box(u,Y+2.557,v,.134,.527,1.728,green);
  for(let m of [-1,1])
   r.print.sign('COURT   '+(j+1),u+.076*m,Y+2.558,v,1.677,.476,m*PI/2,'#1b3b37','#fcf5e3','NUSS    /    TENNIS');
  for(let e of [-1,1]){
   const u=x+e*(w-.15),k=x+e*(w-1.029);
   for(let v of [z-11.546,z-2.844,z+11.612]){
    r.round(u,Y+3.435,v,.096,6.865,steel);
    r.round(u,Y+.606,v,.153,1.237,metal);
    r.box(u,Y+6.731,v,.107,.112,1.999,metal);
    for(let t of [-1,0,1]){
     r.part('metal',u,Y+6.946,v+t*.747,.547,.201,.39,black,0,0,.275*e);
     r.part('lamp',u-.033*e,Y+6.846,v+t*.747,.426,.03,.308,0xfffaed,0,0,.275*e)
    }
   }
   const X=k,V=z-6.136;
   for(let j=0;j<5;j++)box(s,X+j*.089-.178,Y+.466,V,.078,.054,2.526,white);
   for(let d of [-1,0,1])r.box(X,Y+.242,V+.946*d,.451,.431,.056,white);
   r.box(X+e*.21,Y+.658,V,.034,.382,2.426,white);
   r.hit(X,Y,V,.491,.873,2.604);
   r.action(X,Y,V,1.522,'在场边长椅休息',()=>Venues.sit(r.v(X,Y+1.251,V),-e*PI/2),.184)
  }
 }
 function build(s,r){
  cabin(s,r);
  const nets=new Batch(),screens=new Batch(),cloth=new Batch();
  for(let j=0;j<3;j++)court(s,r,j,nets,screens,cloth);
  nets.build(netMaterial(false),false,false).name='NUSS · tennis nets';
  screens.build(netMaterial(true),false,false).name='NUSS · wire fence';
  cloth.build(new T.MeshBasicMaterial({vertexColors:true,transparent:true,forceSinglePass:true,opacity:.448,depthWrite:false,side:T.DoubleSide}),false,false).name='NUSS · mesh windscreens'
 }
 return {build,courts}
})();
