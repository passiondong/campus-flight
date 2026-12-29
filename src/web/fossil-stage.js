'use strict';
// A low, chamfered island with a continuous glass guard. Keep the case
// outline, plinth and contacts derived from the same eight segments.
const FossilStage=(()=>{
 const stone=0x9e8d7b,edge=0x51483e,bronze=0x63574c;
 const hull=[[-1.782,-3.626],[-.323,-4.921],[14.024,-4.921],[15.409,-3.703],
  [15.409,1.82],[13.883,3.068],[.223,3.068],[-1.782,1.743]];
 function panel(r,x,z,w,ang,y,h,mat,c,d=.03,tilt=0){
  r.part(mat,x,y,z,w,h,d,c,-ang,tilt)
 }
 function island(r){
  const coords=hull.map(([x,z])=>r.pt(x,z));
  addShape(coords,r.site.base,r.site.base+1.72,null);
  const top=new T.Shape(hull.map(([x,z])=>new T.Vector2(x,-z)));
  const face=new T.Mesh(new T.ShapeGeometry(top),new T.MeshBasicMaterial({color:0xb5a89c,side:T.DoubleSide}));
  r.fossilBed=face;face.name='LK · fossil bed';face.rotation.x=-PI/2;face.position.y=.717;r.root.add(face);
  r.shade(6.81,0,-.928,16.716,7.18,.986,.934);
  for(let j=0;j<hull.length;j++){
   let [x,z]=hull[j],[X,Z]=hull[(j+1)%hull.length];
   const a=Math.atan2(Z-z,X-x),w=Math.hypot(X-x,Z-z),n=Math.ceil(w/1.855);
   const segment=(offset,dist=0)=>[lerp(x,X,.5+offset/w)-Math.sin(a)*dist,lerp(z,Z,.5+offset/w)+Math.cos(a)*dist];
   const line=(off,width,inset,...args)=>panel(r,...segment(off,inset),width,a,...args);
   line(0,w+.038,.037,.092,.183,'stone',edge,.099);
   line(0,w+.023,.039,.409,.578,'stone',bronze,.104);
   line(0,w+.04,.065,.682,.127,'stone',stone,.204);
   line(0,w-.05,.155,.594,.363,'stone',0x8e8172,.193,-.805);
   line(0,w-.128,.202,.714,.026,'stone',0x63584c,.063);
   line(0,w-.116,.206,1.725,.012,'stone',0x8ebcc9,.012);
   for(let i=0;i<n;i++){
    const u=w*((i+.5)/n-.5),f=w/n;
    line(u,f-.022,.203,1.219,.989,'glass',0x73a0a9,.011);
    line(u-f/2+.007,.011,.197,1.229,.995,'stone',0x465a59,.014);
    line(u,.251,.376,.729,.017,'lamp',0xf8faff,.064);
    line(u,.102,.376,.756,.023,'lamp',0xffffff,.041)
   }
  }
  for(let [x,z,name,text,rot]of [
   [-1.838,-1.26,'01    PRINCE','DIPLODOCIDAE    /    JURASSIC',-PI/2],
   [5.6,3.124,'02    APOLLONIA','MORRISON FORMATION    /    WYOMING',0],
   [15.468,-.91,'03    TWINKY','SAUROPODA    /    JUVENILE',PI/2],
   [6.25,-4.979,'SAUROPODA','LATE JURASSIC     /     WYOMING',PI]
  ])r.sign(name,text,x,.445,z,2.236,.324,rot,'#625444','#fff9ee');
  // Hold the visible glass on the island and give the glazed corners
  // solid contacts all the way to the knee wall.
  r.collision.push([6.809,-.923,16.15,7.47,0,1.711,0])
 }
 function glow(r){
  r.show.value.set(.034,.202,2.491);
  r.lkMood=0;
  const scenes=[[.029,.237,2.694],[1.26,.155,2.083],[2.321,.316,.064],[.47,.947,1.386]];
  const target=new V();
  r.lightShow=(dt,p)=>{
   if(!r.fossils&&p.x> -36){
    const group=new T.Group();group.name='LK · Mounted specimens';
    r.root.add(group);r.fossils=group;
    Sauropods.mount(r,group);
    Cetacean.mount(r,group);
    FossilLight.cast(r,group);
    MuseumPrint.mount(r,group);
    CaseLife.mount(r,group);
    group.updateMatrixWorld(true)
   }
   if(r.fossils)r.fossils.visible=p.x> -36;
   const i=r.lkMood? r.lkMood-1:Math.floor(r.phase/28)%4;
   target.set(...scenes[i]);
   r.show.value.lerp(target,1-Math.exp(-dt*(r.lkMood?3.61:.77)))
  }
 }
 function build(r){island(r);Cetacean.build(r);glow(r)}
 return {build,hull}
})();
