'use strict';
// UTown, north end of Town Green. Fit the lecture theatre to the mapped
// footprint. The recessed ground floor is open to pedestrians. Furniture,
// study lights, timber screens and planting are an interpretation.
const TownGreen=(()=>{
 const porcelain=0xeae5db,white=0xf3f1ea,iron=0x38454b,sill=0x849898,slate=0x2e444d;
 const wood=0xb87545,cream=0xc9b697;
 function rounded(w,d,r,steps=6){
  const p=[];
  for(let i=0;i<4;i++){
   const x=i===0||i===3?w-r:r-w,z=i<2?d-r:r-d;
   for(let j=0;j<=steps;j++){
    const a=(i+j/steps)*PI*.5;
    p.push([x+r*Math.cos(a),z+r*Math.sin(a)])
   }
  }
  return p
 }
 function auditorium(s){
  EducationCentre.auditorium(s);
  s.block(-.21,-5.76,17.118,12.429,-3.85,8.29,2,0xbecfcf,slate,2);
  s.block(-.53,-4.72,20.63,12.1,4.37,1.589,1,0xacc4c2,slate,2);
  for(let side of [-1,1]){
   s.box(side*9.119,2.593,9.211,1.14,7.6,1.44,0xeaeae4);
   s.box(side*9.119,6.161,9.211,1.346,.402,1.59,0xd6d8ca);
   s.post(side*10.174,2.786,2.37,.298,7.252,white);
   for(let j=0;j<4;j++)s.box(side*(1.147+j*2.114),1.483,.513,.103,4.439,.159,iron)
  }
  // Thin, low projecting veranda over the outdoor study tables.
  const lid=rounded(17.14,7.914,2.985,8).map(([x,z])=>[x-1.87,z+10.254]);
  s.mass(lid,3.706,.401,0,0xf0f1e7,0xbfc4bb);
  s.cap(lid,3.685,0xf5f0dc);
  s.belt(lid,lid,3.55,3.732,0xf3efdb);
  const trim=lid.map(([x,z])=>[(x+1.87)*1.004-1.87,(z-10.254)*1.009+10.254]);
  s.belt(trim,trim,4.042,4.159,0x737b73);
  s.belt(trim,trim,4.159,4.227,0xebece3);
  // Lawn-facing strip of the planted canopy. Its inner edge stops at
  // the support piers and keeps clear of the upper lobby glazing.
  const roof=rounded(16.941,7.709,2.865,8).map(([x,z])=>[x-1.87,z+10.254]);
  s.cap(roof,4.233,0x547943);
  s.belt(roof,roof,4.219,4.268,0x45633a);
  for(let x of [-16.26,-10.01,-4.522,4.539,10.013,13.68]){
   s.post(x,1.418,16.041,.126,4.72,white);
   s.post(x,.179,16.041,.161,.27,0x91938f)
  }
  for(let i=0;i<21;i++){
   const x=-17.112+i*1.529;
   s.box(x,3.619,10.246,.053,.087,13.27,0xd3d0c8)
  }
 }
 const shaped=new WeakSet();
 function level(map){
  if(map.k!=='nus'||shaped.has(map))return;
  shaped.add(map);
  // Smooth the elevation model across the lawn and adjoining reading terrace.
  // Blend back to the original ridge levels behind the frontage. Use the same
  // ten-metre sample grid for terrain, collision and the local lighting atlas.
  const n=map.g,d=map.r*2/(n-1);
  for(let j=0;j<n;j++){
   const z=j*d-map.r;
   if(z< -949||z> -676)continue;
   for(let i=0;i<n;i++){
    const x=i*d-map.r;
    if(x< -350||x> -190)continue;
    const a=clamp((x+350)/40,0,1)*clamp((-x-190)/40,0,1);
    const b=clamp((z+875)/35,0,1)*clamp((-z-676)/44,0,1);
    const q=a*b;
    const grade=-9.92+.0047*(z+792)-.0035*(x+271);
    let value=lerp(map.ht[i+j*n],grade*10,q*q*(3-2*q));
    // Bench the ERC into the north slope. Both tree courts are open to
    // daylight. The lower timber court seats face the grade of the lawn.
    const u=(x+294.23)*.98124+(z+837.47)*.19278;
    const v=(z+837.47)*.98124-(x+294.23)*.19278;
    const fade=clamp(Math.min((u+39)/10,(46-u)/14,(v+92)/16,(22-v)/6),0,1);
    const target=-100.92+45.85*clamp((-v-40)/19,0,1);
    map.ht[i+j*n]=Math.round(lerp(value,Math.min(value,target),fade*fade*(3-2*fade)))
   }
  }
 }
 function erc(s){
  const floor=s.base=height(-272,-828);
  const mint=0xf0f1ea;
  const t=setAxis(s,-294.23-s.x,-837.47-s.z,.194);
  t.base=floor;
  const roof=EducationCentre.trim(rounded(21.518,12.583,6.169));
  const course=(p,y,h,c,top,below)=>{
   t.mass(p,y,h,0,c,top);
   t.cap(p,y-.018,below)
  };
  EducationCentre.erc(t,s);
  // Roof garden: an inset deck edged with living foliage and a planted tree.
  course(roof,12.94,1.098,mint,0xa9a694,0xd1d0c7);
  const garden=EducationCentre.trim(rounded(20.357,11.548,5.361));
  t.belt(garden,garden,14.047,14.413,0x718c4d);
  t.cap(garden,14.421,0x84a35d);
  t.mass(EducationCentre.trim(rounded(16.877,8.397,4.545)),14.274,2.401,1,0xb9caca,0xc7cdba,2);
  // EducationCentre.trees supplies the raised tree on the west rim.
  for(let i=0;i<29;i++){
   const x=-15.4+i*1.1;
   t.box(x,14.798,11.533,.059,.971,.077,0xb0b4ac)
  }
  for(let h of [14.697,15.26])t.box(0,h,11.54,30.86,.061,.082,0xc2c7bf);
  // Long, lifted edge of the common roof. It ramps gently towards the
  // higher glass box. The leading edge is cubic, behind the parapet.
  const knee=r=>Math.pow(r,2)*(3-2*r);
  const point=(i,f)=>{const x=-17.982+1.56*i,p=knee(clamp((x+6.43)/26,0,1));
   return [x,16.962+p*2.831,8.096-2.118*p-18.163*f]};
  for(let i=0;i<26;i++){
   const v=(x,z,dh)=>{const [u,h,w]=point(x,z);return t.v(u,h+dh,w)};
   const A=v(i,0,0),B=v(i+1,0,0),C=v(i+1,1,0),D=v(i,1,0),
    E=v(i,0,.534),F=v(i+1,0,.534),G=v(i+1,1,.534),H=v(i,1,.534);
   for(let p of [[A,B,F,E],[E,F,G,H],[D,C,B,A],[D,H,G,C]])s.tops.quad(...p,mint,1,1,s.i);
   if(!i)s.tops.quad(A,E,H,D,porcelain,1,1,s.i);
   if(i===25)s.tops.quad(B,C,G,F,porcelain,1,1,s.i);
   if(!(i%4)){
    const [x,y,z]=point(i,0);t.post(x,(y+14.08)/2,z-.46,.077,y-14.062,0x9a9f96)
   }
  }
 }
 function clear(x,z){
  if(D.k!=='nus')return false;
  if(Riady.clear(x,z))return true;
  if(x> -322&&x< -252&&z> -937&&z< -839)return true;
  if(x> -330&&x< -301&&z>164&&z<195)return true;
  if(x> -313&&x< -234&&z> -839&&z< -803)return true;
  if(x> -309&&x< -229&&z> -821&&z< -732&&Math.hypot(x+248,z+764)<51)return true;
  if(x> -269&&x< -193&&z> -732&&z< -682)return true;
  if(x> -124&&x< -63&&z> -23&&z<16)return true;
  if(x>244&&x<296&&z>19&&z<67&&Math.abs((x-239)*.94924+(z-101)*.31457-10)<22)return true;
  if(x>212&&x<282&&z>135&&z<171&&Math.hypot(x-249,z-153)<20)return true;
  return false
 }
 function trees(){
  // Leave the centre of the grass open. Frame the views of the two
  // entrance buildings with broad canopies at the path bends.
  for(const [x,z,h] of [
   [-311,-801,125],[-317,-784,94],[-300,-762,112],[-282,-743,85],
   [-219,-744,116],[-226,-774,95],[-232,-792,102],[-235,-819,115],
   [-211,-696,94],[-278,-716,81],[-322,-802,86],[-328,-788,102]
  ])planted.push([x,z,h,1])
 }
 function cafe(k,s,x,z,angle,style=0){
  const a=k.siteAt(s,x,z,angle);
  const shade=style===0?0xe5e4db:0xb47c52;
  a.post(0,.41,0,.067,.758,iron);
  a.post(0,.075,0,.261,.062,iron);
  a.box(0,.796,0,1.172,.063,.777,shade);
  a.box(0,.752,0,1.101,.04,.724,slate);
  for(let side of [-1,1]){
   const t=.721*side;
   const tint=style===1?0x65594f:side>0?0x468384:0x3d544e;
   a.box(0,.493,t,.453,.056,.424,tint);
   a.box(0,.661,t+.188*side,.447,.327,.048,tint);
   for(let f of [-1,1])for(let d of [-1,1])a.box(f*.16,.245,t+d*.148,.027,.5,.027,iron)
  }
  // Arrange the open laptop towards the occupied seat. Table two
  // on each aisle is kept clear for books and loose notes.
  const turn=z>9?(Math.abs(x+6.38)<.1||Math.abs(x-3.19)<.1?-1:1):Math.abs(x-.27)<.1?-1:1;
  if(style!==2){
   a.box(.025*turn,.845,.187*turn,.347,.026,.231,sill);
   a.box(.025*turn,.949,.069*turn,.341,.192,.018,slate);
   a.box(.025*turn,.952,.081*turn,.304,.171,.004,0x87afb8);
   for(let i=0;i<4;i++)a.box(.025*turn,.86,(.134+.026*i)*turn,.263,.004,.019,iron);
   for(let i=0;i<5;i++)a.box((-.072+.012*i)*turn,.99-.015*i,.084*turn,.079+.021*i,.005,.003,cream);
   a.box(-.287*turn,.834,.098*turn,.171,.013,.226,0xf3eee3,-.306);
   a.post(.395,.909,.253,.034,.166,.915<k.garden.random()?iron:0xdbd3c4)
  }else{
   a.box(0,.837,.211*turn,.421,.02,.304,0x626e7a);
   a.box(0,.852,.211*turn,.415,.011,.291,0xf7ebd4);
   a.box(0,.859,.211*turn,.01,.006,.289,0xbab3a1)
  }
  k.shadow.add(a,0,0,1.339,1.521,.727,.57)
 }

 function plaza(k){
  const s=k.site(-261.4,-832.7,-.147);
  k.pavement(s,0,12.8,31.9,17.2,0xd1c2ae,.068,1.5);
  k.ink(s,0,12.6,31.9,17.8,'#bdb7a6',1.55);
  for(let x of [-12.9,-9.62,-6.41,-3.2,0,3.2,6.41,9.62,12.9]){
   for(let z of [8.7,13.7]){
    k.strip(s,x,3.531,z,1.75,0,0xffe7bb,.063)
   }
  }
  for(let i of [-2,-1,0,1,2]){
   const x=i*3.19;
   cafe(k,s,x,11.48,0,(i+3)%3);
   cafe(k,s,x+.27,6.49,PI,(i+1)**2%3)
  }
  for(let dir of [-1,1]){
   const a=dir*11.371;
   k.planter(s,a,15.61,3.67,1.522,.457,0x817870,cream);
   k.garden.bed(s,a,15.61,3.53,1.41,.84,'sedge',[0x5e8b45,0x668541,0x89b449],.347);
   k.garden.bed(s,a,15.7,2.98,1.126,1.312,'palm',[0x306b39,0x65883a],.396);
   k.lamp(s,a+dir*1.76,19.45,3.12);
   k.bench(s,dir*8.51,16.14,dir*.35,0x8a5d42,1.74)
  }
  // ERC: the front façade follows the offset between auditorium and lawn.
  const a=k.site(-293.4,-826.93,.204);
  k.pavement(a,0,3.75,34.3,12.31,0xccc7b8,.069,1.1);
  k.ink(a,0,4,34.2,13.5,'#c4bfae',1.98);
  for(let i of [-1,1]){
   k.bench(a,11.891*i,5.312,0,0x9b6341,2.792);
   k.bench(a,8.17*i,5.202,0,0x875a39,2.545)
  }
  const lamp=k.site(-294.23,-837.47,.194);
  lamp.base=height(-272,-828);
  const warm=0xffe3ae;
  for(let i=-8;i<=8;i++)k.strip(lamp,i*1.773,8.194,13.706,1.641,.043,warm);
  k.strip(lamp,0,12.97,12.611,30.752,.047,0xffecc3);
  for(let j=-4;j<=4;j++){
   k.strip(lamp,j*3.686,7.944,8.62,2.688,0,warm,.064);
   k.strip(s,j*3.413,3.561,18.193,2.667,.042,warm)
  }
  // Curved low risers meet the Town Green lawn.
  for(let j=0;j<4;j++){
   const h=.525-.135*j;
   for(let i=0;i<38;i++){
    const seg=f=>[-27.85+f*1.183,21.515+.589*j-2.51*Math.pow((f-18)/22,2)];
    const [x,z]=seg(i),[u,v]=seg(i+1);
    const at=k.siteAt(s,(x+u)*.5,(z+v)*.5,Math.atan2(v-z,u-x));
    const L=Math.hypot(u-x,v-z)+.042;
    at.box(0,(h-.416)/2,0,L,h+.416,.643,0xb6aea1);
    at.box(0,h+.019,.038,L,.068,.637,i%5===3?0xddd4bf:0xe2dccf);
    at.box(0,h-.026,.332,L,.022,.023,0x867c6b);
    const Y=at.base+h+.053;
    addShape(rectangle(0,.035,L,.695).map(p=>at.pt(...p)),Y-.89,Y,()=>Y);
    if(!j){
     const back=17.337;
     const p=s.pt(x,back),q=s.pt(u,back),r=s.pt(x,z),t=s.pt(u,v);
     const y=height(...p)+.082,H=height(...q)+.082;
     const A=[p[0],y,p[1]],B=[q[0],H,q[1]],C=[t[0],Y-.016,t[1]],F=[r[0],Y-.016,r[1]];
     k.areas.tri(A,F,B,0xded8c9,[0,0,0,.82,.26,0]);
     k.areas.tri(B,F,C,0xded8c9,[.26,0,0,.82,.26,.82]);
     addShape([p,q,t,r],Y-1.2,Y,(a,b)=>{
      const l=clamp(((a-p[0])*s.c+(b-p[1])*s.s)/(u-x),0,1);
      return lerp(lerp(y,H,l),Y-.016,clamp((-(a-p[0])*s.s+(b-p[1])*s.c)/(lerp(z,v,l)-back),0,1))
     })
    }
   }
  }
  const entry=k.site(-246.26,-816.61,-.48);
  for(let i=0;i<6;i++){
   k.bench(entry,6.53,-9.7+i*6.37,-PI/2,0xa76345,2.36);
   if(i%2)k.lamp(entry,6.42,-12.29+i*6.37,3.72)
  }
 }
 function signs(k,s,title,names){
  const shade=0x1c3a4c;
  s.box(0,.072,0,2.01,.168,.57,0xb7b1a1);
  s.box(0,1.244,0,1.846,2.33,.227,shade);
  s.box(-.869,1.234,.121,.103,2.263,.04,0xdd752f);
  s.box(0,2.434,0,1.86,.059,.252,sill);
  s.sign('NUS',-.399,2.156,.128,.629,.251,'#fff1dd');
  s.sign('UNIVERSITY TOWN',.338,2.166,.128,.665,.091,'#ffaf60');
  s.sign(title,0,1.75,.128,1.383,.251,'#f4f9f5');
  names.forEach(([txt,dir],i)=>{
   const y=1.27-i*.41;
   s.box(.052,y+.181,.121,1.399,.009,.012,sill);
   s.sign(txt,-.103,y,.129,1.112,.129,'#e3ebe7');
   s.sign(dir,.68,y,.129,.189,.154,'#ffcc73')
  });
  k.shadow.add(s,0,0,2.31,.8,.57,.61)
 }
 function shade(k,a,n,start=0){
  for(let j=0;j<n;j++){
   let x=start+j*3.988;
   const y=k.y(a,x,0);
   const z=1.8,h=3.791;
   a.post(x,y+h*.5,-z,.103,h+.13,sill);a.post(x,y+h*.5,z,.103,h+.13,sill);
   a.box(x,y+h,0,.145,.231,4.33,iron);
   if(j+1<n){
    const x0=x+1.994,b=k.y(a,x+3.988,0);
    // Step the awning gently to bridge the sloping site.
    const top=(b+y)*.5+h;
    a.box(x0,top+.077,0,4.027,.18,4.276,white);
    for(let d of [-1,1]){
     a.box(x0,top+.114,d*2.109,4.018,.253,.082,sill);
     k.strip(a,x0,top-.056,d*1.68,2.43,.056,0xfff4d5)
    }
   }
  }
 }
 // A slim concrete margin follows the surveyed grass polygon. Allow it
 // to disappear below the stairs and keep it flush at the path crossings.
 function lawnEdge(k){
  const ring=D.areas.find(a=>a[4]==='Town Green')?.[1][0];
  if(!ring)return;
  const curve=new T.CatmullRomCurve3(ring.map(([x,z])=>new V(x,0,z)),true);
  const count=Math.ceil(curve.getLength()/1.676);
  let prev;
  for(let i=0;i<=count;i++){
   const u=i/count,{x,z}=curve.getPointAt(u),t=curve.getTangentAt(u);
   const at=(w,h)=>[x+w*t.z,height(x+w*t.z,z-w*t.x)+h,z-w*t.x];
   const now=[at(-.117,-.073),at(-.117,.086),at(.117,.086),at(.117,-.073)];
   if(prev)for(let n=0;n<3;n++)k.areas.quad(prev[n],now[n],now[n+1],prev[n+1],n===1?0xd2c19a:0x857358,.31,.041);
   prev=now
  }
 }
 // Two low turf banks wrap the west bend. The letters are extruded profiles
 // in the existing light batch, readable from the lawn without image assets.
 function westBank(k){
  const s=k.site(-308.25,-815.75,-.30);
  const curb=x=>.024*Math.max(0,Math.abs(x)-3)**2,turf=new Batch();
  const top=(x,z,row)=>k.y(s,x,z)+.31*(2-row);
  const blades=new T.Color().setRGB(.438,1.058,.468);
  for(let row of [0,1])for(let i=-9;i<9;i++){
   const at=(x,f)=>[x,curb(x)-1.038+1.455*(row+f)];
   const points=[at(i,0),at(i,1),at(i+1,1),at(i+1,0)];
   const p=points.map(([x,z])=>s.pt(x,z));
   const [a,b,c,d]=points.map(([x,z])=>s.v(x,top(x,z,row),z));
   const edge=v=>[v[0],v[1]-.36,v[2]];
   // Project the same grass as the main lawn in world metres. The
   // retaining kerb stays stone, with a pale cap and recessed joint.
   const lawn=(a,b,c)=>turf.tri(a,b,c,blades,[a[0]*.314,a[2]*.314,b[0]*.314,b[2]*.314,c[0]*.314,c[2]*.314]);
   lawn(a,b,c);lawn(a,c,d);
   const lip=(x,z,h)=>{const [u,v]=s.pt(x,z);return [u,height(u,v)+.31*(2-row)+h,v]};
   const [,B]=points[1],[,C]=points[2];
   const L=lip(i,B-.112,.018),R=lip(i+1,C-.112,.018),P=lip(i,B+.025,.018),Q=lip(i+1,C+.025,.018);
   k.areas.quad(L,P,Q,R,0xebdfc8,.024,.151);
   k.areas.quad(edge(b),edge(c),Q,P,0xcbbfad,.178,.065);
   k.areas.quad(b,c,R,L,0x968570,.163,.038);
   if(i===-9)k.areas.quad(edge(a),edge(b),b,a,0xb6a58c,.2,.07);
   if(i===8)k.areas.quad(edge(c),edge(d),d,c,0xb6a58c,.2,.07);
   const ys=[a,b,c,d].map(q=>q[1]);
   addShape(p,Math.min(...ys)-.46,Math.max(...ys),(x,z)=>height(x,z)+.31*(2-row))
  }
  const mat=seasonal(new T.MeshLambertMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-.6,polygonOffsetUnits:-1}),'paving');
  mat.userData.turf=true;
  turf.build(mat,false,false).name='Town Green · grass terraces';
  k.garden.bed(s,0,-1.959,18.8,2.487,2.16,'hedge',[0x365e32,0x437534,0x4c7e43]);
  k.garden.bed(s,0,-1.76,16.8,1.456,2.737,'palm',[0x3f7350,0x588c40],.34);
  k.garden.bed(s,0,-1.03,16.7,1.565,1.964,'fern',0x538841,.25);
  // The clipping of the front hedge follows the curved border, while
  // the rear shrubs climb to meet the shade of the gallery.
  for(let i=-4;i<=4;i++){
   const u=i*2.013,d=curb(u)*.64,
    [x,z]=s.pt(u,d-3.153+.22*Math.sin(i*2.6)),y=height(x,z),a=s.angle+.17*Math.sin(i*1.75);
   k.garden.add('hedge',x,y,z,2.4,3.05-.152*i+.573*Math.cos(i*1.85),2.034,i%2?0x476e34:0x396033,a);
   k.garden.add('palm',x-.297,y+1.57,z,2.506,2.027+.613*Math.sin(2.44*i),2.03,0x518a4a,a+2.151*i);
   if(Math.abs(i)>1){
    const [t,v]=s.pt(u,d-.739);
    k.garden.add('fern',t,height(t,v)+.59,v,2.43,1.67+.48*Math.cos(i*4.86),1.477,i%2?0x588742:0x689240,a)
   }
  }
  const base=.734,H=1.54,front=0xff762c,blue=0x143975;
  s.box(0,base-.137,0,5.976,.272,.607,0xa5aaab);
  s.box(0,base-.028,0,5.91,.058,.53,0xd6d8d2);
  addShape(rectangle(0,0,5.95,.62).map(p=>s.pt(...p)),s.base+.47,s.base+base+H);
  for(let i=-8;i<=8;i++)k.strip(s,i*.348,base-.041,.314,.308,.044,0xffda89);
  const glyph=(left,loop,tone=front)=>{
   const face=z=>loop.map(([x,y])=>s.v(left+x*H,base+y*H,z));
   const f=face(.186),b=face(-.186),dark=tone===front?0xb34211:0x0d214c;
   const ring=loop.map(p=>new T.Vector2(...p));
   for(const [i,j,l] of T.ShapeUtils.triangulateShape(ring,[])){
    k.sconces.tri(f[i],f[j],f[l],tone);
    k.sconces.tri(b[l],b[j],b[i],dark)
   }
   for(let i=0;i<loop.length;i++){
    const j=(i+1)%loop.length;
    k.sconces.quad(f[i],b[i],b[j],f[j],dark)
   }
  };
  for(let x of [0,.4])glyph(-2.926+x*H,[[0,0],[.169,0],[.39,1],[.221,1]],blue);
  for(let y of [.264,.599])s.box(-2.14,base+y*H,.003,1.453,.228,.391,blue);
  glyph(-1.291,[[0,0],[0,1],[.293,1],[.684,.334],[.684,1],[.93,1],[.93,0],[.628,0],[.243,.661],[.243,0]]);
  const u=[[0,1],[0,.382]];
  for(let i=1;i<=14;i++){
   const t=PI*i/14;
   u.push([.438-.438*Math.cos(t),.382-.382*Math.sin(t)])
  }
  u.push([.876,1],[.615,1],[.615,.388]);
  for(let i=1;i<=12;i++){
   const t=PI*i/12;
   u.push([.438+.177*Math.cos(t),.388-.186*Math.sin(t)])
  }
  u.push([.261,1]);glyph(.221,u);
  const profile=new T.Shape();
  profile.moveTo(.67,.965);profile.bezierCurveTo(.28,1.076,.024,.957,.024,.71);
  profile.bezierCurveTo(.024,.372,.474,.444,.474,.286);
  profile.bezierCurveTo(.474,.182,.258,.166,.029,.281);
  profile.lineTo(.029,.057);profile.bezierCurveTo(.332,-.064,.743,-.009,.743,.299);
  profile.bezierCurveTo(.743,.633,.29,.581,.29,.72);
  profile.bezierCurveTo(.29,.817,.5,.841,.67,.755);
  glyph(1.661,profile.getPoints(6).map(v=>v.toArray()))
 }
 function grounds(k){
  plaza(k);
  const lane=k.site(-281.46,-728.49,.707);
  k.pavement(lane,0,1.1,69.87,5.8,0xcbbdab,.066);
  for(let j of [-3,-2,-1,0,1,2,3]){
   const x=9.575*j;
   if(j===0)continue;
   k.bench(lane,x,-2.13,PI,0xa06547,2.338);
   k.lamp(lane,x+2.971,-2.23,3.22);
   const stem=x-1.561;
   k.planter(lane,stem,-3.473,5.88,1.46,.267);
   k.garden.bed(lane,stem,-3.473,5.75,1.419,.598,'sedge',[0x9baa3b,0x6c943d,0x556f30],.221);
   k.garden.bed(lane,stem,-3.579,5.53,1.31,.915,'palm',0x467734,.184)
  }
  shade(k,lane,8,-30.44);
  signs(k,k.site(-243.71,-701.28,-2.51),'Town Green',[['CREATE','→'],['Town Plaza','↗'],['Stephen Riady','←']]);
  signs(k,k.site(-279.53,-812.36,-.047),'Town Green',[['ERC','↑'],['Auditorium','→'],['Town Plaza','↓']]);
  CreatePlaza.entry(k);hallGarden(k);
  const patio=k.site(-205.91,-698.04,.589);
  k.pavement(patio,0,-1,46.2,5.8,0xdfd5c3,.063,1.349);
  // The east route continues into the clipped glass canopy at Town Plaza.
  for(let j of [-2,-1,1,2]){
   const x=j*7.987;
   k.bench(patio,x,-2.7,PI,0x8d6040,2.52);
   k.garden.bed(patio,x+2.469,-3.481,2.52,1.37,.739,'sedge',[0x94aa3b,0x8ba73c,0x496e36])
  }
  const state=k.garden.state;
  lawnEdge(k);
  westBank(k);EducationCentre.garden(k);
  const roof=k.site(-294.23,-837.47,.194),y=height(-272,-828)+14.407;
  for(let i=-6;i<=6;i++){
   const [x,z]=roof.pt(i*2.34,9.823);
   k.garden.add('hedge',x,y,z,2.446,.883,1.466,0x658746,roof.angle);
   k.garden.add('palm',x,y+.398,z,2.14,1.243+.7*Math.cos(i*2.1),1.83,0x568347,roof.angle+i)
  }
  const terrace=k.site(-261.4,-832.7,-.147),cap=height(-272,-828)+4.231;
  for(let j=0;j<14;j++){
   const [u,v]=terrace.pt(j*2.087-15.4,17.167);
   k.garden.add('sedge',u,cap,v,2.327,.441+.127*Math.cos(j*3.6),1.32,j%3?0x468446:0x588a39,terrace.angle+j)
  }
  k.garden.state=state
 }
 function study(add){
  const a=-.147,c=Math.cos(a),s=Math.sin(a);
  const sit=(x,z,i,d)=>{
   const u=-261.4+c*x-s*z,v=-832.7+s*x+c*z;
   const actor=add('ut'+i,['Ari','June','Mira','Kian','Jay','Lina'][i],'自习中的同学','walker',u,v,a+(d>0?0:PI),[0x416581,0x438278,0x213965,0xa65646,0x764855,0xcc6533][i],'reading');
   actor.seated=true;actor.face=['jay','ye','maya','ning','shen','lin'][i];actor.shadowHeight=.077;
   actor.desk=i===1?'book':'laptop';
   actor.bookZ=.51;
   const deskX=u+s*d*.721,deskZ=v-c*d*.721;
   actor.y=height(deskX,deskZ)+.024;
   actor.deskTop=.836
  };
  sit(-6.38,10.759,0,-1);sit(-3.19,12.201,1,1);sit(3.19,10.759,2,-1);
  sit(6.38,12.201,3,1);sit(.27,7.211,4,1);sit(-2.92,5.769,5,-1)
 }
 return {trees,rounded,grounds,clear,auditorium,study,level,erc}
})();
