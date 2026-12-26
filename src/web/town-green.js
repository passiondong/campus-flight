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
  // Floating dark frames wrap a warm box. A separate perforated layer
  // gives a parallax effect as the observer moves along the lawn.
  const hull=rounded(12.54,13.89,2.84),edge=rounded(13.63,14.89,3.85);
  const c=canvas(640,512),gradient=c.createLinearGradient(0,0,0,512);
  gradient.addColorStop(0,'#643834');gradient.addColorStop(.16,'#9e4c32');
  gradient.addColorStop(.48,'#c4623a');gradient.addColorStop(.84,'#743b2c');gradient.addColorStop(1,'#34282b');
  c.fillStyle=gradient;c.fillRect(0,0,640,512);
  for(let j=0;j<16;j++){
   const x=40*j;
   const grad=c.createLinearGradient(x,0,x+40,0);
   grad.addColorStop(0,'#331c1e5e');grad.addColorStop(.13,'#88452e2e');
   grad.addColorStop(.65,'#ffa56335');grad.addColorStop(1,'#8b392908');
   c.fillStyle=grad;c.fillRect(x,0,40,512);
   c.fillStyle='#ffb6754d';c.fillRect(x,67,1.4,363)
  }
  const panel=new Batch(),mat=CampusLight.theatre(new T.MeshLambertMaterial({map:texture(c,true),vertexColors:true,side:T.DoubleSide}));
  const lower=7.385,upper=19.666;
  for(let i=0;i<hull.length;i++){
   const [x,z]=hull[i],[u,v]=hull[(i+1)%hull.length],l=Math.hypot(u-x,v-z);
   panel.quad(s.v(x,lower,z),s.v(u,lower,v),s.v(u,upper,v),s.v(x,upper,z),0xffffff,l/9,1)
  }
  const lantern=panel.build(mat,false,false);lantern.name='Ngee Ann Kongsi · glazed auditorium';
  s.mass(rounded(12.43,13.77,2.71),lower-.034,upper-lower+.046,0,0x6f3832,slate);
  const slab=rounded(12.878,14.209,3.205);
  s.mass(slab,6.404,.98,0,0xc2c5bd,0x777f7c);
  s.cap(slab,6.384,0xc1c3b5);
  s.belt(slab,slab,6.326,6.602,0x97a5a3);
  s.mass(edge,upper,.697,0,white,0xddded6);
  s.cap(edge,upper-.014,0xe7e9de);
  s.belt(hull,edge,upper-.147,upper+.011,0xeee7d0);
  s.belt(edge,edge,upper+.655,upper+.787,0xd0cec9);
  s.mass(rounded(12.8,14.01,3.08),upper+.726,.156,0,0xc9c9c4,0xadb6b1);
  const safety=rounded(12.14,13.59,2.916);
  s.belt(safety,safety,upper+.944,upper+1.044,iron);
  for(const y of [lower+.03,10.12,13.21,16.28,upper-.104]){
   const seam=rounded(12.61,13.955,2.896);
   s.belt(seam,seam,y-.026,y+.026,0x303b3d)
  }
  for(let i=0;i<hull.length;i++){
   const [x,z]=hull[i],[u,v]=hull[(i+1)%hull.length];
   const d=Math.hypot(u-x,v-z),angle=Math.atan2(v-z,u-x),n=Math.max(1,Math.round(d/1.535));
   for(let j=0;j<n;j++){
    const a=x+(u-x)*j/n+.11*(v-z)/d,b=z+(v-z)*j/n-.11*(u-x)/d;
    s.box(a,(lower+upper)/2,b,.075,upper-lower+.01,.211,iron,angle);
    if(d>7&&j%4===0)s.box(a,(lower+upper)/2,b,.097,upper-lower+.055,.271,0x6f807c,angle)
   }
  }
  s.block(-.21,-5.76,17.118,12.429,-3.85,8.29,2,0xbecfcf,slate,2);
  s.block(-.53,-4.72,20.63,12.1,4.37,2.01,1,0xacc4c2,slate,2);
  for(let side of [-1,1]){
   s.post(side*9.119,2.593,9.211,.452,7.6,0xc6c9ba);
   s.post(side*10.174,2.786,2.37,.298,7.252,white);
   for(let j=0;j<4;j++)s.box(side*(1.147+j*2.114),1.483,.513,.103,4.439,.159,iron)
  }
  // Thin, low projecting veranda over the outdoor study tables.
  const lid=rounded(17.14,7.914,2.985,8).map(([x,z])=>[x-1.87,z+10.254]);
  s.mass(lid,3.706,.401,0,0xebeade,0xbfc4bb);
  s.cap(lid,3.685,0xf5f0dc);
  s.belt(lid,lid,3.55,3.732,0xf3efdb);
  for(let x of [-16.26,-10.01,-4.522,4.539,10.013,13.68])s.post(x,1.418,16.041,.126,4.72,white);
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
   if(z< -875||z> -676)continue;
   for(let i=0;i<n;i++){
    const x=i*d-map.r;
    if(x< -350||x> -190)continue;
    const a=clamp((x+350)/40,0,1)*clamp((-x-190)/40,0,1);
    const b=clamp((z+875)/35,0,1)*clamp((-z-676)/44,0,1);
    const q=a*b;
    const grade=-9.92+.0047*(z+792)-.0035*(x+271);
    map.ht[i+j*n]=Math.round(lerp(map.ht[i+j*n],grade*10,q*q*(3-2*q)))
   }
  }
 }
 function erc(s){
  const ps=outline(s),floor=height(-272,-828);
  s.base=floor;
  const local=p=>p.map(([x,z])=>[x-s.x,z-s.z]);
  const back=ps.slice(0,15).concat(local([[-312.591,-845.96],[-294.143,-842.137],[-273.717,-845.021]]),ps.slice(23));
  const scale=(loop,f)=>loop.map(([x,z])=>[x*f,z*f]);
  const mint=0xf0f1ea,grey=0xafb3ae,coal=0x384849;
  // North range with characteristic pale ribbon spandrels.
  s.mass(scale(back,.973),-2.61,22.684,4,0xdce7db,0x7d9362,2);
  for(const y of [4.5,8.615,13.077,17.134,20.01]){
   const cap=scale(back,1.009);
   s.belt(back,cap,y-.643,y-.63,0xbfc3be);
   s.belt(cap,cap,y-.633,y+.056,0xf1eee7);
   s.belt(cap,back,y+.054,y+.11,0xf1efe0)
  }
  s.cap(back,20.159,0x7b9659);
  s.block(-3.74,-4.61,25.597,28.463,20.109,1.752,0,0xd8ded9,0xb2b6b2);
  for(let i=-3;i<=3;i++)s.box(1.43+i*2.78,22.007,-4.741,1.932,.394,19.16,0x69905d);
  const t=setAxis(s,-294.23-s.x,-837.47-s.z,.194);
  t.base=floor;
  const inset=rounded(17.51,10.671,3.257),rim=rounded(21.223,12.378,5.807),
   upper=rounded(20.667,11.865,5.304),roof=rounded(21.518,12.583,6.169);
  const course=(p,y,h,c,top,below)=>{
   t.mass(p,y,h,0,c,top);
   t.cap(p,y-.018,below)
  };
  t.mass(inset,-2.416,5.771,1,0xc9dad7,0x7a8583,2);
  for(let i=-8;i<=8;i++){
   const x=i*1.73;
   t.box(x,1.245,10.731,.091,4.116,.166,0x747f7c)
  }
  for(let j of [-1,1]){
   t.box(j*1.932,1.32,10.824,.157,2.937,.169,white);
   t.box(j*.958,.233,10.813,1.822,.414,.114,grey)
  }
  t.box(0,2.628,10.812,3.941,.173,.203,white);
  course(rounded(17.92,11.526,3.69),3.091,1.831,0xaeaca8,0xe5dfcf,0xdbd9cf);
  t.sign('EDUCATION RESOURCE CENTRE',-3.665,4.015,11.568,16.066,.879,'#242827');
  t.belt(rounded(18.04,11.643,3.751),rounded(18.04,11.643,3.751),4.913,5.081,0xd9d7cd);
  t.block(-1,-6,31.7,9.761,4.863,3.662,1,0x9eaca9,grey,2);
  // A cut-through terrace with round columns and a visible internal stair.
  for(let x of [-14.68,-7.36,.247,7.671,14.79]){
   t.post(x,6.611,8.568,.237,3.756,porcelain);
   t.post(x,6.612,-.654,.274,3.789,white)
  }
  for(let c of [0,1]){
   const X=c?-11:5.31;
   for(let j=0;j<21;j++){
    const x=X+j*.284,y=5.037+j*.164;
    t.box(x,y-.075,2.823, .318,.205,2.034,0xc48459);
    for(let side of [-1,1])t.box(x,y-.206,2.842+side*.937,.308,.332,.12,0x9c482c)
   }
   for(let side of [-1,1])brace(t,[X,5.893,2.812+side],[X+5.66,9.113,2.812+side],.049,iron)
  }
  t.box(0,5.662,10.953,28.85,.064,.069,iron);
  for(let i=-11;i<=11;i++)t.box(i*1.295,5.315,10.949,.05,.762,.09,sill);
  course(rim,8.251,1.36,mint,0xd7d3ca,0xe6e6db);
  t.belt(rim,rim,8.023,8.267,0xe0d8c9);
  t.belt(scale(rim,.989),scale(rim,.989),9.603,9.791,0x474f4e);
  t.mass(upper,9.621,3.364,1,0xf3fffe,0x495659,2);
  for(let i=0;i<upper.length;i++){
   const [x,z]=upper[i],[u,v]=upper[(i+1)%upper.length];
   const w=Math.hypot(x-u,z-v),n=Math.ceil(w/1.44);
   for(let j=0;j<n;j++)t.box(1.003*lerp(x,u,j/n),11.296,1.006*lerp(z,v,j/n),.072,3.413,.137,coal,Math.atan2(v-z,u-x))
  }
  // Roof garden: an inset deck edged with living foliage and a planted tree.
  course(roof,12.94,1.098,mint,0xa9a694,0xd1d0c7);
  const garden=rounded(20.357,11.548,5.361);
  t.belt(garden,garden,14.047,14.413,0x718c4d);
  t.cap(garden,14.421,0x84a35d);
  t.mass(rounded(16.877,8.397,4.545),14.274,2.401,1,0xb9caca,0xc7cdba,2);
  const [x,z]=t.pt(-9.619,-1.69);
  planted.push([x,z,145,1,t.base+16.676]);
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
  for(let i=-8;i<=8;i++)k.strip(lamp,i*1.773,8.034,12.402,1.641,.043,warm);
  k.strip(lamp,0,12.97,12.611,30.752,.047,0xffecc3);
  for(let j=-4;j<=4;j++){
   k.strip(lamp,j*3.686,8.191,8.62,2.688,0,warm,.064);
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
    at.box(0,h+.019,.038,L,.068,.637,0xe2dfd5);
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
 return {trees,grounds,clear,auditorium,study,level,erc}
})();
