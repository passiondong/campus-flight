'use strict';
// Original gallery mounts. Coordinates are relative to the hips, facing
// local -X. The armatures, articulation and poses are interpretive.
const Sauropods=(()=>{
 const {Cast,path,P,C}=Specimen;
 const bone=0x806e61,shine=0x998372,mid=0x6c5c50,grey=0x75685d,dark=0x493d36,wire=0x2a2624,pale=0xae9680;
 const arr=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 const sides=[-1,1];
 function column(g,nodes,category,count,radius,end,detail){
  const arc=path(nodes),caudal=category===2,cervical=category===0;
  const f=t=>caudal?.6*t+.4*t*t:t;
  const center=t=>arc.getPointAt(f(t));
  const stations=arr(count+1,i=>center(i/count));
  // Taper the brace too, so at the end of the tail individual ossicles
  // can remain extremely small without losing the silhouette.
  g.tube(stations,arr(count+1,i=>lerp(radius,end,i/count)*.43),wire,6);
  let lat=new V(0,0,1);
  for(let i=0;i<count;i++){
   const t=(i+.5)/count,u=stations[i],v=stations[i+1],d=v.clone().sub(u).normalize();
   const w=lat.addScaledVector(d,-lat.dot(d)).normalize(),up=new V().crossVectors(w,d).normalize();
   const r=lerp(radius,end,caudal?1-(1-t)**1.62:cervical?t**.887:t)*(1+g.random()*.078);
   const at=(a,b=0,c=0)=>C(u,v,a).addScaledVector(up,b*r).addScaledVector(w,c*r);
   const size=caudal&&t>.62?4:detail?7:6;
   const shade=[grey,mid,bone,mid,grey][(i+category)%5];
   if(caudal&&t>.64){
    g.tube([at(.00),at(.22),at(.51),at(.93)],[1.08*r,r*.7,r*.6,r*.87],shade,4);
    continue
   }
   g.tube([at(.016),at(.127),at(.37,.1),at(.72,.094),at(.942),at(.998)],[.8*r,1.01*r,.7*r,.62*r,.98*r,.69*r],shade,size,.95,w,.124);
   if(caudal&&t>.458){
    g.rod(at(.18,.52),at(.89,1.69),r*.41,shine,4,.46);continue
   }
   const rise=caudal?lerp(3.27,1.16,t):cervical?1.52+1.693*t*t:3.225+.398*Math.cos(t*PI*2);
   // Hollow neural arch above each centrum, and paired oblique facets.
   g.tube([at(.19,.66),at(.37,1.38),at(.61,1.48),at(.83,.714)],[.46*r,.39*r,.492*r,.54*r],shade,size,.652,w);
   if(cervical&&t>.39||category===1&&t<.69){
    for(const s of sides)g.tube([at(.46,1.233,s*.244),at(.51,1.921,s*.252),at(.632,rise,s*.622)],[.275*r,.244*r,.278*r],shine,5,1.53,w)
   }else{
    g.tube([at(.47,1.32),at(.58,rise*.75),at(.72,rise)],[.493*r,.328*r,.42*r],bone,6,.66,w)
   }
   for(let side of sides){
    const spread=caudal?.93*(1-t*1.931):cervical?.986:1.526;
    g.tube([at(.206,.886,.234*side),at(.294,1.035,side*spread),at(.754,.495,.407*side)],[.343*r,.286*r,.24*r],shade,5);
    if(!caudal){
     g.rod(at(.42,1.14,side*.57),at(-.124,1.335,side*.712),r*.231,shine,5,1.236);
     if(cervical)g.tube([at(.193,.22,.485*side),at(.412,-.72,.973*side),at(1.23,-.837,.942*side)],[r*.219,r*.159,r*.057],shine,5)
    }
   }
   if(caudal&&i>1){
    g.tube([at(.26,-.72),at(.45,-1.236),at(.928,-2.84+2.927*t)],[r*.475,r*.29,r*.141],mid,5,.776,w)
   }
  }
 }
 function head(g,p,turn,tilt){
  const base=g.frame;
  g.frame=base.clone().multiply(new T.Matrix4().makeTranslation(...p)).multiply(new T.Matrix4().makeRotationY(turn)).multiply(new T.Matrix4().makeRotationZ(tilt));
  const line=(ps,r,c=bone,flat=1)=>g.tube(ps,r,c,7,flat);
  // The skull's lateral openings are actual gaps between the cheek,
  // nasal bar, jaw and brow. The lower jaw is open at the tip.
  g.oval([-.075,.055,0],[.178,.139,.162],mid);
  line([[.068,.111,0],[-.185,.211,0],[-.344,.142,0],[-.569,.042,0],[-.667,-.073,0]],[.112,.119,.064,.077,.103],shine,.528);
  for(const s of sides){
   const f=(a,b,c)=>[a,b,s*c];
   line([f(.03,.043,.089),f(-.073,.216,.131),f(-.217,.202,.164),f(-.338,.111,.121),f(-.343,-.028,.168),f(-.193,-.104,.168),f(-.058,-.042,.132),f(-.074,.111,.175)],[.048,.052,.041,.03,.044,.034,.048,.036],bone);
   line([f(-.272,-.078,.156),f(-.412,-.06,.122),f(-.59,-.086,.129),f(-.683,-.107,.093),f(-.706,-.132,0)],[.032,.021,.041,.045,.049],pale);
   line([f(-.297,.102,.143),f(-.44,.043,.122),f(-.643,-.08,.096)],[.035,.021,.047]);
   line([f(.025,.012,.104),f(-.014,-.133,.179),f(-.09,-.168,.155),f(-.243,-.224,.138),f(-.593,-.304,.111),f(-.662,-.295,.042),f(-.661,-.284,0)],[.043,.051,.063,.037,.034,.043,.035],grey,.754);
   line([f(-.068,-.13,.149),f(-.213,-.116,.159),f(-.373,-.248,.13)],[.038,.021,.023],mid);
   for(let j=0;j<10;j++){
    const t=j/9,x=lerp(-.53,-.68,t),z=.122-.05*t*t;
    g.rod(f(x,-.096-.04*t,z),f(x-.014,-.179-.027*t,z),.0085,pale,5,.45);
    g.rod(f(x+.022,-.29,z),f(x-.005,-.243,z),.008,shine,5,.34)
   }
  }
  g.frame=base
 }
 function cage(g){
  for(const s of sides){
   const pt=(x,y,z)=>[x,y,z*s];
   for(let j=0;j<12;j++){
    const t=j/11,x=-2.599+t*2.21,bulge=Math.sin(t*PI),z=.724+bulge*.278-.044*t,top=3.184+.19*bulge+.212*t;
    const end=1.514+.43*t+.782*t**3;
    const a=pt(x,top,.181),b=pt(x+.092,top-.231,z*.834);
    g.tube([pt(x-.052,top-.201,.155),b,pt(x+.148,top-.42,z)],[.062,.045,.038],mid,6);
    g.curve([a,b,pt(x+.214,top-.702,z*1.039),pt(x+.307,lerp(top,end,.724),z*.932),pt(x+.314+.281*t,end,z*.524)],[.059,.054,.059,.047,.029],j%3?bone:shine,7,10,.596,[1,0,0])
   }
   // Scapular blade reaches back over the ribs.
   g.tube([pt(-2.757,1.836,.73),pt(-2.531,2.152,.87),pt(-2.19,2.519,1.025),pt(-1.561,2.954,.878),pt(-1.267,3.102,.783)],[.165,.339,.181,.213,.294],bone,11,.386,[0,1,0]);
   g.tube([pt(-2.759,1.762,.684),pt(-2.87,1.876,.565),pt(-2.856,2.096,.44),pt(-2.661,2.298,.423)],[.192,.229,.176,.103],grey,9,.488,[1,0,0]);
   g.rod(pt(-2.56,2.065,.99),pt(-1.467,3.067,.929),.057,shine,7,.455);
   // Three separate pelvic bones surround the socket.
   g.tube([pt(-.796,3.022,.373),pt(-.547,3.094,.578),pt(-.081,3.146,.673),pt(.394,3.194,.554),pt(.593,3.28,.43)],[.167,.267,.338,.214,.16],grey,11,.53,[0,1,0]);
   g.curve([pt(-.627,3.148,.574),pt(-.194,3.351,.718),pt(.449,3.33,.539)],[.075,.104,.041],shine,7,6);
   g.mould(pt(-.29,2.948,.483),pt(-.743,1.993,.199),.245,bone,9,.393,[1,0,0]);
   g.mould(pt(.274,2.972,.549),pt(.832,2.14,.132),.209,bone,9,.417,[1,0,0]);
   g.rod(pt(.156,3.082,.665),pt(.27,2.807,.671),.173,mid,7,.68)
  }
 }
 function limb(g,side,fore,stride){
  const s=side,a=stride*(fore?-s:s),fx=fore?-2.556:-.013;
  const f=(d,h,z)=>[fx+d,h,s*z];
  const root=fore?f(-.041,1.984,.732):f(.014,2.896,.705);
  const joint=fore?f(.225+.33*a,1.138,.819):f(-.236+.338*a,1.37,.872);
  const end=f(.057+a,.268,fore?.732:.918);
  const w=fore?.177:.24;
  g.mould(root,joint,w,grey,11,1.121,[1,0,0],[[0,.587],[.054,1.116],[.171,.893],[.323,.688],[.64,.553],[.81,.733],[.938,1],[1,.752]]);
  g.rod(C(root,joint,.155),C(root,joint,.352).add(new V(-w*.672,0,s*w*.345)),w*.547,bone,6,.292);
  const n=joint.slice(),e=end.slice();n[0]-=.068;e[0]-=.031;
  g.mould(n,e,w*.776,bone,9,1.086,[1,0,0]);
  const q=joint.slice(),r=end.slice();q[0]+=.113;q[1]+=.082;q[2]+=.072*s;r[0]+=.102;r[2]+=.102*s;
  g.mould(q,r,w*.488,mid,8);
  g.oval(end,[.148,.076,fore?.123:.169],mid,8);
  for(let i=0;i<5;i++){
   const theta=(i-2)*(fore?.704:.52),l=fore?.14:.197;
   const pos=(u,y)=>[end[0]-Math.cos(theta)*u,y,end[2]+Math.sin(theta)*u*s];
   g.mould(pos(l*.717,.246),pos(l,.083),fore?.051:.059,grey,6);
   const m=fore?1:2;
   for(let j=0;j<m;j++)g.mould(pos(l+.094*j,.081-.019*j),pos(l+.094*(j+1),.063-.019*j),.048,shine,6);
   if(i<(fore?1:3))g.curve([pos(l+.081*m,.087),pos(l+.086*m+.069,.084),pos(l+.079*m+.161,.025)],[.053,.052,.012],bone,6)
  }
 }
 function animal(g,pose){
  const {rear,neck,tail,turn,tilt,stance}=pose;
  column(g,neck,0,15,.083,.167,true);
  column(g,[[-2.663,2.994,0],[-1.844,3.231,0],[-.617,3.309,0],[.49,3.166,0]],1,15,.155,.158,true);
  column(g,tail,2,rear,.147,.008,false);
  cage(g);
  for(let s of sides){limb(g,s,false,stance);limb(g,s,true,stance*.827)}
  head(g,neck[0],turn,tilt)
 }
 // Opposed necks, high arcing tail and lower juvenile. No skeletal scan
 // was used. Preserve the open corridor along all four edges of the plinth.
 const poses=[
  {name:'Prince',mount:[6.18,.728,-2.684,-.076,1.049],turn:-.64,tilt:.425,stance:.325,rear:74,
   neck:[[-9.687,5.315,-1.279],[-9.147,5.51,-.975],[-7.895,5.459,-.486],[-6.456,4.959,-.185],[-4.207,3.463,-.015],[-2.663,2.994,0]],
   tail:[[.49,3.166,0],[1.863,2.941,-.015],[4,2.71,-.28],[7.06,2.544,-.871],[9.765,2.81,-1.796],[10.998,3.565,-2.7],[11.477,4.284,-3.739],[11.02,4.77,-4.787],[9.617,5.344,-5.566]]},
  {name:'Apollonia',mount:[8.345,.728,.832,PI-.053,.974],turn:-.773,tilt:.522,stance:-.354,rear:78,
   neck:[[-9.728,5.907,-1.695],[-9.265,6.13,-1.313],[-8.286,6.075,-.718],[-6.178,4.813,-.212],[-4.429,3.523,-.068],[-2.663,2.994,0]],
   tail:[[.49,3.166,0],[2.204,3.146,.022],[4.351,3.883,.203],[5.64,5.758,.381],[6.003,7.71,.291],[5.926,9.056,-.121],[5.345,9.93,-1.067],[4.015,10.21,-1.983],[1.864,10.152,-2.334],[-.39,9.672,-2.145]]},
  {name:'Twinky',mount:[4.385,.731,-.903,PI+.002,.485],turn:.548,tilt:.209,stance:.282,rear:62,
   neck:[[-9.72,5.211,0],[-8.995,5.356,-.092],[-7.867,5.007,-.196],[-5.696,3.785,-.209],[-2.663,2.994,0]],
   tail:[[.49,3.166,0],[1.86,2.841,0],[4.772,1.609,.078],[7.214,.894,.29],[9.762,1.141,1.169],[11.498,1.705,1.658],[12.955,2.303,1.468]]}
 ];
 function mount(r,group){
  const arm=new Cast(19);arm.grit=0;
  const material=Specimen.mineral(r);
  for(const [i,pose] of poses.entries()){
   const g=new Cast(2451+i);
   g.mount(...pose.mount);animal(g,pose);
   const model=g.mesh(material,'LK · '+pose.name,group);
   model.userData.mount=i;
   arm.mount(...pose.mount);
   for(const [x,h]of [[.14,3.128],[-2.36,2.88]]){
    arm.rod([x,0,0],[x,h,0],.059,wire,7);
    arm.rod([x,.022,0],[x,.048,0],.178,dark,8);
    arm.rod([x,h-.365,-.53],[x,h-.365,.53],.037,wire,5)
   }
   if(i<2)for(let v of [pose.neck[1],pose.tail[4],pose.tail[7]]){
    arm.rod(v,[v[0],(11.947-pose.mount[1])/pose.mount[4],v[2]],.005,0x7a7882,4)
   }
  }
  arm.mesh(new T.MeshBasicMaterial({vertexColors:true,color:0x4d4d50}),'LK · mounts',group)
 }
 return {mount,poses}
})();
