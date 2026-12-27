'use strict';
// Teaching rooms in the public NUS Teaching and Learning Facilities
// photographs, April 2023. Furniture and equipment are instanced in the
// building, with a mesh backrest shared by all five classrooms.
const SeminarKit=(()=>{
 const shell=0x26272b,graphite=0x383a40,ivory=0xf5f2eb,slate=0x676b70,oak=0xcdb295;
 function backrest(){
  // Wrap the back around the sitter, rounding and tapering both shoulders.
  const g=new T.BufferGeometry(),pts=[],idx=[],n=7;
  const rungs=[[-.5,.389],[-.475,.437],[-.376,.447],[.414,.493],[.486,.461],[.5,.372]];
  for(const [i,[v,w]]of rungs.entries())for(let j=0;j<n;j++){
   const u=j*2/(n-1)-1,x=w*u,l=i*n+j;
   pts.push(x,v,.31-.762*u*u+.467*v);
   if(i&&j)idx.push(l-n-1,l-n,l,l-n-1,l,l-1,l,l-n,l-n-1,l-1,l,l-n-1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);
  // The front and rear share an edge. Face normals face the audience.
  const norm=[];for(let i=0;i<pts.length;i+=3)norm.push(pts[i]*.611,-.1,.965);
  g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
  return g
 }
 function grain(k){
  if(k==='seatMesh')return `
   vec2 u=vec2(roomPos.x+roomPos.z*.58,roomPos.y)*vec2(133.,153.);
   vec2 q=cos(6.283185*u)*(1.-smoothstep(vec2(.12),vec2(.844),fwidth(u)));
   diffuseColor.rgb*=.88+.225*(q.x+q.y)+.212*texture2D(roomSurface,roomPos.xy*1.92).r;
  `;
  if(k==='baffle')return `
   vec2 st=vec2(roomPos.x+roomPos.z,roomPos.y);
   float c=st.x*19.3;
   float rib=(1.-smoothstep(.05,.14+.51*fwidth(c),abs(fract(c+.5)-.5)))*(1.-smoothstep(.23,.94,fwidth(c)));
   float value=fract(sin(floor(st.x*.961)*23.675)*4316.);
   diffuseColor.rgb*=.859+.088*value+.41*texture2D(roomSurface,st*.34).r-.273*rib;
  `;
  return null
 }
 function chair(r,u,y,v,a,wheel){
  const c=Math.cos(a),s=Math.sin(a);
  const p=(x,h,z)=>[u+c*x-s*z,y+h,v+s*x+c*z];
  r.part('seatMesh',...p(0,.729,.236),.514,.463,.081,wheel?0x37383d:0x404041,-a);
  r.part('fabric',...p(0,.433,0),.457,.079,.398,shell,-a);
  r.box(...p(0,.945,.268),.424,.023,.032,shell,-a);
  r.box(...p(0,.552,.233),.419,.053,.036,shell,-a);
  for(const k of [-1,1]){
   r.beam(p(k*.191,.442,.203),p(k*.239,.917,.217),.021,shell);
   if(!wheel)for(let s of [-1,1])r.beam(p(k*.174,.413,s*.142),p(k*.202,.022,s*.21),.029,graphite)
  }
  if(wheel){
   r.round(...p(0,.257,0),.038,.32,graphite);
   for(let j=0;j<5;j++){
    const t=a+j*tau/5;
    r.box(u+.133*Math.cos(t),y+.092,v+.133*Math.sin(t),.282,.038,.034,shell,-t);
    r.box(u+.251*Math.cos(t),y+.047,v+.251*Math.sin(t),.082,.083,.052,shell,-t)
   }
  }
  r.shade(u,y,v,.461,.49,.529,.314,a)
 }
 // Desk datum is the centre of the writing top. The continuous front
 // skin, cable tray and end cheeks are separate from the flat surface.
 function bent(r,x,y,z,a,span,end,wheel=true){
  const c=Math.cos(a),s=Math.sin(a);
  const p=(u,h,v)=>[x+c*u-s*v,y+h,z+s*u+c*v];
  r.box(...p(0,.754,0),span+.006,.049,.586,0xcacccf,-a);
  r.wood(...p(0,.428,-.292),span+.011,.872,.047,oak,-a);
  r.wood(...p(0,.865,-.291),span+.008,.021,.052,0xf2dfc6,-a);
  r.box(...p(0,.061,-.276),span+.014,.121,.063,0x6e5c4b,-a);
  if(end){
   r.wood(...p(end*(span*.5-.018),.377,-.004),.046,.757,.609,oak,-a);
   r.wood(...p(end*(span*.5-.018),.792,-.084),.045,.124,.428,oak,-a)
  }
  // Raised pop-up mains pod and two rectangular sockets.
  r.part('stone',...p(-span*.313,.808,-.158),.171,.055,.125,ivory,-a,.21);
  for(const k of [0,1])r.part('stone',...p(-span*.313+.074*k-.037,.838,-.151),.039,.009,.035,slate,-a,.21);
  const seat=p(0,0,.657);
  chair(r,...seat,a,wheel);
  return seat
 }
 function place(r,seat,a,id,tag,person=null){
  const [x,y,z]=seat;
  if(person){
   r.npcAt(tag,x,y,z,a,person[1]||'walker',person[0],'旁听研讨课','reading');
   Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.781,bookZ:.525});
   return
  }
  r.action(x-.223*Math.sin(a),y,z+.223*Math.cos(a),1.442,'入座 · '+id,()=>{
   Venues.sit(r.v(x,y+1.24,z),a+r.site.angle);
   Object.assign(Venues.seat,{deskTop:.78,bookZ:.523});pitch=.018
  },.132,.438)
 }
 function projector(r,x,y,z,d=1){
  r.round(x,y-.164,z,.028,.298,slate);
  r.box(x,y-.29,z,.263,.039,.186,graphite);
  r.box(x,y-.382,z,.556,.167,.391,ivory);
  const c=x-.131*d;
  r.box(c,y-.381,z-.198*d,.164,.144,.044,graphite);
  r.lamp(c,y-.378,z-.223*d,.09,.076,.015,0xecfcff);
  for(let j=0;j<5;j++)r.box(x+.123*d,y-.429+j*.022,z-.198*d,.183,.009,.013,slate);
  r.lamp(x-.17*d,y-.467,z+.126*d,.045,.007,.014,0x94e8db)
 }
 function diffuser(r,x,y,z){
  for(let i=0;i<6;i++)r.part('disc',x,y-.008*i,z,.274-i*.043,.024,.274-i*.043,i%2?0xd3cfca:0x82817c)
 }
 function light(r,x,y,z){
  r.round(x,y,z,.118,.021,0xbeaca0);
  r.round(x,y-.012,z,.102,.018,ivory);
  r.lamp(x,y-.021,z,.141,.012,.141,0xfffeee);
  r.part('lamp',x,y-.021,z,.141,.012,.141,0xfffeee,PI/4)
 }
 function monitor(r,x,y,z,d=1){
  r.box(x,y,z-.14*d,2.12,1.212,.1,shell);
  r.part('stone',x,y,z-.203*d,2.035,1.124,.049,0x253238,0,-.034*d);
  r.part('glass',x,y,z-.235*d,2.019,1.094,.028,0x7c878b,0,-.034*d);
  r.lamp(x+.851,y-.577,z-.23*d,.019,.012,.016,0x67efbe);
  r.box(x,y+.639,z-.135*d,.269,.11,.211,graphite);
  r.part('soft',x,y+.734,z-.174*d,.103,.106,.099,shell);
  r.box(x,y+.735,z-.264*d,.063,.068,.039,slate)
 }
 function exit(r,x,y,z,a=0){
  r.box(x,y,z,.694,.193,.094,0x007465,a);
  r.print.sign('EXIT',x+.059*Math.sin(a),y,z+.059*Math.cos(a),.629,.157,a,'#158579','#ebfff7')
 }
 // A close camera looking into a walled classroom cannot see the
 // streets beyond. Render the full campus whenever any aperture can
 // enter the view, including the camera near-plane safety margin.
 function roomBounds(r,left,right,front,end,bottom,top,openings){
  if(!r.classrooms)r.classrooms=[];
  const f=(u,y,v)=>r.v(u,y,v);
  const box=[left,right,front,end,bottom,top];
  const doors=openings.map(([x,z,X,Z,H=2.457])=>{
   const p=f((x+X)*.5,bottom+H*.5,(z+Z)*.5);
   const a=f(X,bottom,Z).sub(f(x,bottom,z)).multiplyScalar(.5);
   return [p,a,H*.5]
  });
  r.classrooms.push({box,doors})
 }
 function sealed(r,at,frustum){
  if(!r?.classrooms||!r.root.visible)return null;
  const {x,y,z}=Venues.local(r.site,at);
  volumes:for(const {box,doors} of r.classrooms){
   if(x<box[0]+.387||x>box[1]-.387||z<box[2]+.387||z>box[3]-.387||y<box[4]+.356||y>box[5]-.316)continue;
   for(const [p,a,h]of doors){
    let visible=true;
    for(const plane of frustum.planes){
     const n=plane.normal;
     if(plane.distanceToPoint(p)<-(.24+Math.abs(n.dot(a))+Math.abs(n.y)*h)){
      visible=false;break
     }
    }
    if(visible)continue volumes
   }
   return box
  }
  return null
 }
 return {roomBounds,sealed,backrest,grain,chair,bent,place,projector,diffuser,light,monitor,exit}
})();
