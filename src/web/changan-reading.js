'use strict';
// An explorable interpretation of the ground floor and gallery. The
// reference photographs constrain materials and proportions, not an
// interior survey. All positions share the existing sail's local axes.
Object.assign(NWPU,{
 reading(s,F){
  const t=this.at(s,34.91,F-6.09);
  const r=new RoomKit(t,'长安校区图书馆 · 湖畔阅览厅',93);
  const L=.18,U=4.54,H=7.94;
  const cream=0xeeeae3,ash=0xa3acad,trim=0x405055,oak=0xa56a41,walnut=0x754630;
  r.decks=new T.Vector2(L,U);r.spines=collectionTexture(r,'nwpu');
  r.viewBounds=[0,4,-16.45,16.6,16.9];
  r.contains=p=>p.y>.24&&p.y<8.023&&p.z<.125&&p.z>-33.14&&Math.abs(p.x)<16.51;
  r.geometry=k=>k==='dome'?new T.SphereGeometry(1,12,6,0,tau,0,PI/2):null;
  const surface=r.surface.bind(r);
  r.surface=k=>k==='dome'?new T.MeshStandardMaterial({emissive:0xffecd4,emissiveIntensity:.693,roughness:.403}):surface(k);
  function floor(x,z,w,d,y,thick,color){
   r.part('floor',x,y-thick/2,z,w,thick,d,color);
   r.hit(x,y-thick,z,w,thick,d,true)
  }
  function wall(x,z,w,d,h=H,y=0,color=cream){
   r.box(x,y+h*.5,z,w,h,d,color);r.hit(x,y,z,w,h,d);r.shade(x,Math.max(y,L),z,w,d,.72,.54)
  }
  floor(0,-16.4,32.94,33.48,L,.32,0xb8b3a8);
  floor(0,.88,20.62,1.14,L-.091,.17,0xa7a9a8);
  floor(0,-27.39,32.85,11.35,U,.313,0xa9bbc8);
  r.box(0,7.949,-16.48,33.08,.223,33.52,cream);
  wall(0,-33.09,33.09,.25);
  r.decks.set(L,U);
  for(const s of [-1,1]){
   wall(s*16.47,-16.46,.23,33.05);
   floor(s*12.074,-10.872,8.71,21.78,U,.313,0xb0c2cc);
   r.wood(s*7.733,U-.147,-10.855,.117,.313,21.77,walnut);
   r.wood(s*8.129,U-.059,-21.714,15.41,.158,.14,oak);
   r.wood(s*7.739,U-.351,-10.86,.197,.15,21.67,oak);
   r.lamp(s*7.815,U-.371,-10.85,.065,.034,21.56);
   // An intact glazed screen either side of the moving entrance.
   const left=3.62,wide=16.54-left;
   r.part('glass',s*(left+wide/2),4.02,.012,wide,7.93,.065,0x9ebbc2);
   r.hit(s*(left+wide/2),.06,.012,wide,7.91,.122);
   for(let j=0;j<=6;j++)r.box(s*(left+wide*j/6),4.03,.104,.133,8.01,.176,ash);
   for(let y of [.27,1.176,3.72,4.49,6.27,7.822]){
    r.box(s*(left+wide/2),y,.068,wide,.102,.169,trim);
    if(y<1.3)r.box(s*(left+wide/2),y+.136,.069,wide,.045,.159,0xaccade)
   }
   for(const z of [-4.62,-14.34,-21.87,-28.84]){
    const x=s*(z<-21?7.67:7.97);
    wall(x,z,.657,.672,H,.012);
    r.wood(x,L+.397,z,.688,.789,.701,oak);r.box(x,L+.132,z,.706,.167,.719,trim);
    r.box(x,H-.18,z,.73,.15,.743,ash)
   }
   for(const z of [-6.2,-17.5,-26.65]){
    const x=s*16.324;r.wood(x,3.87,z,.133,7.76,8.1,oak);
    for(let j=-6;j<=6;j++)r.wood(x-s*.077,3.87,z+j*.595,.022,7.67,.012,walnut)
   }
  }
  r.door(0,L,.034,4.396,3.13,1,'阅览厅','READING HALL');
  r.part('glass',0,5.944,0,7.34,3.941,.054,0xb5cbd2);
  for(const x of [-1.82,0,1.82])r.box(x,6.103,.036,.102,3.624,.118,ash);
  r.box(0,7.823,-8.03,15.36,.099,13.99,0xd6d7ce);
  for(let j=-21;j<=21;j++){
   r.wood(j*.352,7.717,-10.84,.128,.196,21.65,0xb6784e);
   if(j%4===0)r.lamp(j*.352+.188,7.698,-10.84,.048,.038,19.169,0xffeed1)
  }
  // Slender suspended cylinders are visible from both floors.
  for(const side of [-1,1])for(const z of [-4.8,-9.6,-14.4,-19.2]){
   const x=side*4.33,y=5.31+.66*r.rand();
   r.round(x,(7.8+y)/2,z,.018,7.8-y,trim);
   r.round(x,y-.19,z,.169,.42,0xbb9977);
   r.lamp(x,y-.44,z,.24,.113,.24,0xffebc6)
  }
  for(const y of [4.14,7.699]){
   for(let z=-2.4;z>=-32.1;z-=3.61)for(const sign of [-1,1])for(let k=0;k<2;k++){
    const x=sign*(9.19+k*4.75);
    r.box(x,y,z,2.34,.097,.34,0x93999b);r.lamp(x,y-.058,z,2.277,.029,.276,0xfdfcf2)
   }
   for(const z of [-23.71,-27.21,-30.71])for(const x of [-5.23,0,5.23]){
    r.box(x,y,z,2.57,.096,.382,ash);r.lamp(x,y-.059,z,2.49,.033,.326,0xfffdf2)
   }
  }
  this.readingFoyer(r,L);
  this.readingGallery(r,L,U);
  this.readingTables(r,L,U);
  r.finish();this.readingFacade(r);
  const view=new T.Box3();
  for(const x of [-16.58,16.58])for(const y of [-.1,8])view.expandByPoint(r.v(x,y,0));
  // A skyward shot through the glazing always retains the entire exterior.
  r.enclosedView=(eye,frustum)=>{
   const here=Venues.local(r.site,eye);
   return r.contains(here)&&here.z< -1&&!frustum.intersectsBox(view)?[-17,17,-34,1,-.55,8.13]:null
  }
 },
 // A closed facade for the same opening when an exterior view has
 // retired the interior. It never participates in picking or collision.
 readingFacade(r){
  const g=new Batch(),v=(x,y,z)=>r.v(x,y,z).toArray();
  const quad=(x,y,w,h,z,col)=>g.quad(v(x,y,z),v(x+w,y,z),v(x+w,y+h,z),v(x,y+h,z),col);
  // A very shallow room with the two oak service bays, book lights and
  // central opening at their real offsets. A blue opaque rectangle at the
  // door would change the building colour abruptly in a passing car.
  const frame=0x4b575e,ash=0xd9d9ce,oak=0x9c7155;
  const floor=(h,x,z,w,d,c)=>g.quad(v(x,h,z),v(x,h,z+d),v(x+w,h,z+d),v(x+w,h,z),c);
  quad(-16.56,0,33.12,8.046,-25.211,0xc8c8bd);
  floor(.18,-16.561,-25.24,33.122,25.482,0xaaa594);
  floor(7.831,-16.561,-25.24,33.122,25.482,0xe2dfd9);
  for(let d of [-1,1]){
   const a=d<0?-16.541:3.62,w=12.921;
   const x=d*16.53;
   g.quad(v(x,0,0),v(x,8,0),v(x,8,-25.341),v(x,0,-25.341),oak);
   for(let z of [-21.2,-11.19]){
    const left=d*10.8-5.44;
    quad(left,.17,10.88,7.69,z,oak);
    quad(left,.876,10.88,.773,z+.372,0xc7bbaa);
    for(let j=0;j<3;j++)quad(left,.88+j*.64,10.88,.081,z+.533,0x916341);
    quad(left,3.529,10.88,.104,z+.498,0xfdf7dd);
    for(let j=1;j<13;j++)quad(left+.834*j,.17,.041,7.69,z+.095,0xcb9870)
   }
   floor(4.3,d<0?-16.54:7.7,-21.74,8.84,21.821,0xbcb7ad);
   for(let j=0;j<=6;j++)quad(d*(3.62+j*12.92/6)-.067,.114,.134,7.89,.11,0xb4bcc1);
   for(let y of [.27,1.176,3.72,4.49,6.27,7.822])quad(a,y,w,.107,.117,frame);
   for(let z of [-4.62,-14.34,-21.87])quad(d*7.843-.332,.12,.664,7.848,z,ash);
   for(let j=0;j<2;j++){
    const r=d*(1.15+1.01*j);
    quad(r-.377,.356,.765,3.12,.031,0x98aaac)
   }
   quad(d*2.17-1.403,3.885,2.806,.083,.254,0xffd593)
  }
  for(let i=-3;i<=3;i++)quad(1.126*i-.057,.175,.114,3.52,.127,0x9aa6aa);
  quad(-3.68,3.397,7.36,.414,.238,0x6e7d7d);
  for(let x of [-1.82,0,1.82])quad(x-.052,4.05,.104,3.809,.11,0xa3acad);
  const o=g.build(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false,false);
  o.name='长安校区图书馆 · 远景门厅';o.visible=false;o.userData.staticBatch=false;
  r.shutterLOD=o
 },
 readingFoyer(r,y){
  // Curved white service desk with walnut panels and a run of open cubbies.
  const oak=0xa7643e,white=0xede7de,dark=0x45464a;
  for(const sign of [-1,1]){
   const x=sign*10.8,z=-11.19;
   r.wood(x,2.212,z,10.88,4.08,.19,oak);
   r.hit(x,y,z,10.88,3.9,.23);
   for(let i=-6;i<=6;i++){
    r.wood(x+i*.809,2.11,z+.129,.027,3.75,.18,0xb6754b);
    for(let j=0;j<3;j++){
     const n=y+.658+j*.653;
     if(i<6){
      r.wood(x+(i+.5)*.809,n,z+.312,.811,.055,.564,0xc49767);
      if(r.rand()<.342)r.part('spines',x+(i+.5)*.809,n+.19,z+.266,.686,.324,.328,0xeeead7)
     }
    }
   }
   r.box(x,3.857,z+.136,9.89,.291,.136,0x757471);
   for(let k=-2;k<=2;k++)r.box(x,3.861+k*.052,z+.218,9.84,.019,.031,dark);
   r.lamp(x,3.52,z+.154,9.69,.046,.095,0xffebb5)
  }
  r.label('读者服务',-9.419,2.991,-10.785,4.02,.693,0,'#fff7dd',null,'READER SERVICES');
  r.label('新书推荐',10.689,2.99,-10.784,3.77,.696,0,'#fff7de',null,'NEW ARRIVALS');
  const x=-7.614,z=-7.148;
  for(let i=-5;i<=5;i++){
   const a=i*.119,l=x+Math.sin(a)*5.54,v=z+(Math.cos(a)-1)*5.54;
   r.box(l,y+.48,v,.704,.957,1.047,white,a);
   r.wood(l,y+.992,v,.763,.073,1.17,oak,a);
   r.box(l,y+.078,v,.744,.146,1.072,dark,a);
   r.hit(l,y,v,.721,1.048,1.053,false,-a);
   r.shade(l,y,v,.787,1.166,.881,.29)
  }
  for(const i of [-1,1]){
   const a=x+i*1.954;
   r.box(a,y+1.269,z-.376,.067,.48,.083,dark);
   r.box(a,y+1.452,z-.373,.652,.406,.073,0x2f373a);
   r.wood(a+.51,y+1.114,z-.189,.31,.148,.232,0xaf7856);
   r.box(a+.51,y+1.187,z-.19,.279,.029,.206,0xf3eeda)
  }
  r.npcAt('changan-desk',x+.517,y,-8.3,PI,'hiker','沈禾','读者服务');
  r.npc.at(-1).face='lin';
  // A small architectural model of the sail and lake sits in a glass case.
  const a=6.022,b=-6.855;
  r.hit(a,y,b,3.582,1.96,2.771);r.shade(a,y,b,3.7,2.792,.849,.777);
  r.box(a,y+.411,b,3.557,.812,2.745,white);
  r.wood(a,y+.816,b,3.642,.052,2.818,0x8b5738);
  r.box(a,y+.856,b,3.478,.044,2.581,0x829b51);
  r.round(a+.118,y+.882,b,.996,.037,0x568e9f);
  r.round(a+.118,y+.903,b,.846,.027,0xc9c3ac);
  r.part('glass',a,y+1.416,b,3.561,1.106,2.708,0xcbdee4);
  for(let j=-6;j<=6;j++){
   const p=a+j*.132+.077,h=.151+(j+6)*.036;
   r.box(p,y+.919+h/2,b-.237,.133,h,.335,0x687985);
   r.box(p,y+.92+h,b-.237,.134,.014,.348,0xece9da);
   for(let k=1;k<h/.062;k++)r.box(p,y+.918+k*.062,b-.061,.136,.014,.021,0xefefdc);
   if(j<0)r.box(p,y+.986,b+.209,.134,.129,.535,0xc2ccd1);
   r.round(p,y+.952,b+1.071,.057,.079,0x4c803f)
  }
  r.label('启真湖与图书馆',a,y+.574,b+1.381,2.163,.374,0,'#37454a',null,'QIZHEN LAKE');
  r.action(a,y,b+1.539,1.848,'看沙盘 · 启真湖',()=>notice('从湖的东南岸回望，屋顶的斜线像一张升起的帆。'));
  r.npcAt('changan-model',a+2.48,y,b+.26,-PI/2,'walker','易然','建筑社同学');r.npc.at(-1).face='jay'
 }
});
